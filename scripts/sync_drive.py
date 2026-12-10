"""Download graduate submissions from the shared Google Drive folder.

Each student folder in Drive (photos, posters, student.json) is saved to
`src/graduates/<Student Name>/`, which is where `src/content/nominees.js`
picks them up. Top-level non-folder items (e.g. the Google Form) are skipped.

Setup (once):
    python -m venv .venv
    .venv\\Scripts\\activate
    pip install -r scripts/requirements.txt

Usage:
    python scripts/sync_drive.py                 # new files + latest student.json
    python scripts/sync_drive.py --force         # overwrite existing files
    python scripts/sync_drive.py --duplicates keep
    python scripts/sync_drive.py --dry-run

The Drive folder must be shared as "Anyone with the link".
"""

import argparse
import json
import re
import sys
from pathlib import Path

import gdown
import gdown.download_folder  # noqa: F401  (loads the submodule used below)
import requests

DEFAULT_FOLDER_ID = "171to1HFyuCfff6I8klnmLQDtp0VVFX9t"
DEFAULT_DEST = Path(__file__).resolve().parent.parent / "src" / "graduates"
FOLDER_USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/98.0.4758.102 Safari/537.36"
)


def list_folder(folder_id):
    # gdown has no public API for listing a folder without downloading it.
    module = sys.modules["gdown.download_folder"]
    session = requests.Session()
    session.headers["User-Agent"] = FOLDER_USER_AGENT
    try:
        return module._download_and_parse_google_drive_link(
            sess=session, folder_id=folder_id, quiet=True, verify=True, timeout=None
        )
    finally:
        session.close()


def safe_name(name):
    return re.sub(r'[<>:"/\\|?*]', "_", name).strip().rstrip(".")


def numbered(path, n):
    return path.with_name(f"{path.stem}({n}){path.suffix}")


def keep_class(old_text, target):
    """Keep a locally added classGroup when the new student.json has none."""
    try:
        old = json.loads(old_text).get("classGroup")
        new = json.loads(target.read_text(encoding="utf-8"))
    except ValueError:
        return
    if old and not new.get("classGroup"):
        new["classGroup"] = old
        target.write_text(json.dumps(new, indent=2, ensure_ascii=False), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description="Sync graduate files from Google Drive.")
    parser.add_argument("--folder-id", default=DEFAULT_FOLDER_ID)
    parser.add_argument("--dest", type=Path, default=DEFAULT_DEST)
    parser.add_argument("--force", action="store_true", help="overwrite existing files")
    parser.add_argument(
        "--duplicates",
        choices=["skip", "keep"],
        default="skip",
        help="files with the same name in one folder: keep only the first (skip, "
        "default) or save extras as name(1).ext, name(2).ext (keep)",
    )
    parser.add_argument("--dry-run", action="store_true", help="list only")
    args = parser.parse_args()

    root = list_folder(args.folder_id)
    students = [c for c in root.children if c.is_folder()]
    if not students:
        sys.exit("No student folders found. Is the Drive folder shared publicly?")

    downloaded = skipped = failed = 0
    for student in students:
        folder = args.dest / safe_name(student.name)
        seen = {}
        for item in student.children:
            if item.is_folder() or item.is_google_native():
                continue
            name = safe_name(item.name)
            count = seen.get(name, 0)
            seen[name] = count + 1
            target = folder / name
            if count:
                if args.duplicates == "skip":
                    print(f"duplicate skipped: {student.name}/{name}")
                    skipped += 1
                    continue
                target = numbered(target, count)

            # student.json is always refreshed so edited answers (e.g. class) arrive.
            is_info = target.name == "student.json"
            if target.exists() and not args.force and not is_info:
                skipped += 1
                continue

            print(f"{'would download' if args.dry_run else 'downloading'}: "
                  f"{target.relative_to(args.dest)}")
            if args.dry_run:
                continue
            folder.mkdir(parents=True, exist_ok=True)
            old_text = target.read_text(encoding="utf-8") if is_info and target.exists() else None
            if gdown.download(id=item.id, output=str(target), quiet=True):
                downloaded += 1
                if old_text:
                    keep_class(old_text, target)
            else:
                failed += 1
                print(f"  FAILED: {target.name}", file=sys.stderr)

    print(f"\n{len(students)} students | downloaded {downloaded}, "
          f"skipped {skipped}, failed {failed}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
