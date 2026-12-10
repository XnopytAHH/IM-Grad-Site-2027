/**
 * IM Grad Showcase — Student Exporter
 *
 * Reads Google Form responses, creates one folder per student,
 * copies and renames uploaded images, and writes student.json.
 *
 * Run: exportAllStudents()
 */

const CONFIG = {
  SHEET_NAME: "Form Responses 1",
  ROOT_FOLDER_NAME: "IM Grad Showcase",
  JSON_FILENAME: "student.json"
};

function exportAllStudents() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);

  if (!sheet) {
    throw new Error("Response sheet not found: " + CONFIG.SHEET_NAME);
  }

  const values = sheet.getDataRange().getValues();

  if (values.length < 2) {
    Logger.log("No student responses found.");
    return;
  }

  const headers = values[0].map(h => String(h).trim());
  const root = getOrCreateFolder_(CONFIG.ROOT_FOLDER_NAME);

  let exported = 0;

  for (let r = 1; r < values.length; r++) {
    const row = values[r];

    // Skip entirely blank rows.
    if (row.every(v => v === "" || v === null)) continue;

    try {
      exportStudent_(headers, row, root);
      exported++;
    } catch (err) {
      Logger.log(
        "Row " + (r + 1) + " failed: " + err.message
      );
    }
  }

  Logger.log("Finished. Exported " + exported + " student(s).");
}

function exportStudent_(headers, row, root) {
  const data = {};

  headers.forEach((header, i) => {
    data[header] = row[i];
  });

  const name = String(
    getValue_(data, [
      "Name as per Student Card, Capitalised",
      "Name"
    ]) || ""
  ).trim();

  if (!name) {
    throw new Error("Student name is missing.");
  }

  // Preserve the student's readable name for the folder.
  const folder = getOrCreateFolder_(name, root);

  const safeName = name.replace(/[^a-zA-Z0-9]/g, "");

  // Make repeated exports safe: remove only our previously
  // generated files, not other content in the folder.
  removeGeneratedFiles_(folder, safeName);

  const mediaErrors = [];

  const student = {
    name: name,
    classGroup: getClassGroup_(data),
    description: getValue_(data, [
      "Short description of yourself"
    ]) || "",
    skills: splitText_(getValue_(data, [
      "Pick 1 or 2 IM Skills you feel most confident in that will be shown on your profile"
    ])),
    projects: []
  };

  if (!student.classGroup) {
    Logger.log("No class answer for: " + name);
  }

  for (let n = 1; n <= 5; n++) {
    const title = getProjectValue_(data, n, "title");

    const description = getProjectValue_(
      data, n, "description"
    );

    const collaborators = getProjectValue_(
      data, n, "collaborators"
    );

    const posterLinks = getProjectValue_(data, n, "poster");
    const video = getProjectValue_(data, n, "video");
    const photoLinks = getProjectValue_(data, n, "photos");

    // Ignore unused project slots.
    if (
      !String(title || "").trim() &&
      !String(description || "").trim() &&
      !String(posterLinks || "").trim() &&
      !String(video || "").trim() &&
      !String(photoLinks || "").trim()
    ) {
      continue;
    }

    const project = {
      projectNumber: n,
      title: title || "",
      description: description || "",
      collaborators: splitText_(collaborators),
      poster: null,
      videoUrl: video || "",
      photos: []
    };

    if (posterLinks) {
      const links = splitLinks_(posterLinks);

      if (links.length > 0) {
        project.poster = copyImage_(
          links[0],
          safeName + "Poster" + n,
          folder,
          mediaErrors
        );
      }
    }

    const photoUrls = splitLinks_(photoLinks);

    photoUrls.slice(0, 3).forEach((url, i) => {
      const result = copyImage_(
        url,
        safeName + "Photo" + n + "_" + (i + 1),
        folder,
        mediaErrors
      );

      if (result) project.photos.push(result);
    });

    student.projects.push(project);
  }

  student.exportErrors = mediaErrors;

  // removeGeneratedFiles_ already trashed the old JSON, so always write a new one.
  folder.createFile(
    CONFIG.JSON_FILENAME,
    JSON.stringify(student, null, 2),
    MimeType.PLAIN_TEXT
  );

  Logger.log("Exported: " + name);
}

// Matches any question with the word "class" in its title.
// Returns "IM01", "IM02", "IM03", "Other", or "" if unanswered.
function getClassGroup_(data) {
  const key = Object.keys(data).find(k => /\bclass\b/i.test(k));
  const answer = String((key && data[key]) || "").trim();

  if (!answer) return "";

  const upper = answer.toUpperCase();
  return /^IM0[1-3]$/.test(upper) ? upper : "Other";
}

function getProjectValue_(data, n, field) {
  const candidates = {
    title: [
      `Project ${n} — Title`,
      `Project ${n} - Title`
    ],
    description: [
      `Project ${n} — Short Description`,
      `Project ${n} - Short Description`
    ],
    collaborators: [
      `Project ${n} — Other People Who Worked on the Project`,
      `Project ${n} - Other People Who Worked on the Project`
    ],
    poster: [
      `Project ${n} —   1080 x 1920 Portrait - Cover Poster (PNG ONLY PLEASE)`,
      `Project ${n} — 1080 x 1920 Portrait - Cover Poster (PNG ONLY PLEASE)`
    ],
    video: [
      `Project ${n} —   1920 x 1080 - Trailer/Gameplay video (YOUTUBE LINKS ONLY PLEASE)`,
      `Project ${n} — 1920 x 1080 - Trailer/Gameplay video (YOUTUBE LINKS ONLY PLEASE)`,
      `1920 x 1080 - Trailer/Gameplay video (YOUTUBE LINKS ONLY PLEASE)` +
        (n === 3 ? "" : n === 4 ? " 2" : n === 5 ? " 3" : "")
    ],
    photos: [
      `Project ${n} —   1920 x 1080 Landscape - Up to 3 additional project photos (Optional, PNG ONLY PLEASE)`,
      `Project ${n} — 1920 x 1080 Landscape - Up to 3 additional project photos (Optional, PNG ONLY PLEASE)`
    ]
  };

  // Exact match first.
  for (const candidate of candidates[field]) {
    if (Object.prototype.hasOwnProperty.call(data, candidate)) {
      return data[candidate];
    }
  }

  // Fallback tolerates differences in spacing and dash characters.
  const normalize = s => String(s)
    .replace(/[—–-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

  const wanted = candidates[field].map(normalize);

  for (const key in data) {
    if (wanted.includes(normalize(key))) return data[key];
  }

  return "";
}

function copyImage_(url, filename, folder, errors) {
  const id = getDriveFileId_(url);

  if (!id) {
    errors.push({
      file: filename,
      url: url,
      error: "Could not find a Google Drive file ID."
    });
    return null;
  }

  try {
    const source = DriveApp.getFileById(id);
    const mime = source.getMimeType();

    if (!mime.startsWith("image/")) {
      throw new Error("File is not an image: " + mime);
    }

    const extension = getImageExtension_(source, mime);
    source.makeCopy(filename + extension, folder);

    return {
      filename: filename + extension
    };
  } catch (err) {
    errors.push({
      file: filename,
      url: url,
      error: err.message
    });

    Logger.log("Image copy failed for " + filename + ": " + err);
    return null;
  }
}

function getDriveFileId_(url) {
  const text = String(url || "").trim();

  // Supports /file/d/ID, ?id=ID, and /uc?id=ID links.
  const patterns = [
    /drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/,
    /[?&]id=([a-zA-Z0-9_-]+)/,
    /drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return match[1];
  }

  return null;
}

function getImageExtension_(file, mime) {
  const original = file.getName();
  const match = original.match(/\.(png|jpe?g|webp|gif)$/i);

  if (match) return "." + match[1].toLowerCase();

  const extensions = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "image/gif": ".gif"
  };

  return extensions[mime] || ".png";
}

function splitLinks_(value) {
  if (!value) return [];

  return String(value)
    .split(/[\n,]+/)
    .map(s => s.trim())
    .filter(Boolean);
}

function splitText_(value) {
  if (!value) return [];

  return String(value)
    .split(/[,;\n]+/)
    .map(s => s.trim())
    .filter(Boolean);
}

function getValue_(data, prefixes) {
  for (const key in data) {
    for (const prefix of prefixes) {
      if (key.startsWith(prefix)) {
        return data[key];
      }
    }
  }

  return "";
}

function getOrCreateFolder_(name, parent) {
  const folders = parent
    ? parent.getFoldersByName(name)
    : DriveApp.getFoldersByName(name);

  if (folders.hasNext()) return folders.next();

  return parent
    ? parent.createFolder(name)
    : DriveApp.createFolder(name);
}

function removeGeneratedFiles_(folder, safeName) {
  const files = folder.getFiles();

  const generatedPattern = new RegExp(
    "^" + escapeRegex_(safeName) +
    "(?:Poster[1-5]|Photo[1-5]_[1-3])\\.(?:png|jpe?g|webp|gif)$",
    "i"
  );

  while (files.hasNext()) {
    const file = files.next();
    const name = file.getName();

    if (
      name === CONFIG.JSON_FILENAME ||
      generatedPattern.test(name)
    ) {
      file.setTrashed(true);
    }
  }
}

function escapeRegex_(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
