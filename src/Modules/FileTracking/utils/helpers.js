/** Shared helpers for the File Tracking module. */

export function convertDate(date) {
  const d = new Date(date);
  return d.toLocaleString();
}

export function generateFileId(file) {
  if (!file?.upload_date) return "";
  const branch = file.branch || "";
  return `${branch}-${new Date(file.upload_date).getFullYear()}-${(new Date(file.upload_date).getMonth() + 1).toString().padStart(2, "0")}-#${file.id}`;
}
