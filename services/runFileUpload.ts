import { File } from "expo-file-system";

import { supabase } from "../lib/supabase/client";
import type {
  PickedRunFile,
  RunFileFormat,
} from "./runFilePicker";

const RUN_FILES_BUCKET = "run-files";
const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024;

export type UploadedRunFile = {
  bucket: typeof RUN_FILES_BUCKET;
  path: string;
  originalName: string;
  format: RunFileFormat;
  mimeType: string;
  sizeBytes: number;
};

function getContentType(format: RunFileFormat): string {
  switch (format) {
    case "gpx":
      return "application/gpx+xml";

    case "fit":
      return "application/octet-stream";
  }
}

function sanitizeFileName(fileName: string): string {
  const normalizedName = fileName
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^\.+/, "");

  return normalizedName || "run-file";
}

function createUniqueFileName(
  originalName: string,
  format: RunFileFormat,
): string {
  const safeName = sanitizeFileName(originalName);
  const extension = `.${format}`;

  const baseName = safeName.endsWith(extension)
    ? safeName.slice(0, -extension.length)
    : safeName;

  const randomPart = Math.random()
    .toString(36)
    .slice(2, 10);

  return [
    Date.now(),
    randomPart,
    baseName || "run",
  ].join("-") + extension;
}

function validateUserId(userId: string): string {
  const normalizedUserId = userId.trim();

  if (!normalizedUserId) {
    throw new Error(
      "Utente non valido per il caricamento del file.",
    );
  }

  if (normalizedUserId.includes("/")) {
    throw new Error(
      "Identificativo utente non valido.",
    );
  }

  return normalizedUserId;
}

function validateFileSize(sizeBytes: number): void {
  if (sizeBytes <= 0) {
    throw new Error(
      "Il file selezionato è vuoto o non leggibile.",
    );
  }

  if (sizeBytes > MAX_FILE_SIZE_BYTES) {
    throw new Error(
      "Il file supera il limite massimo di 15 MB.",
    );
  }
}

export async function uploadRunFile(
  userId: string,
  pickedFile: PickedRunFile,
): Promise<UploadedRunFile> {
  const normalizedUserId = validateUserId(userId);
  const localFile = new File(pickedFile.uri);

  if (!localFile.exists) {
    throw new Error(
      "Il file selezionato non è più disponibile.",
    );
  }

  const sizeBytes = localFile.size;

  validateFileSize(sizeBytes);

  const contentType = getContentType(pickedFile.format);
  const uniqueFileName = createUniqueFileName(
    pickedFile.name,
    pickedFile.format,
  );
  const storagePath =
    `${normalizedUserId}/${uniqueFileName}`;

  let fileData: ArrayBuffer;

  try {
    fileData = await localFile.arrayBuffer();
  } catch {
    throw new Error(
      "Non è stato possibile leggere il file selezionato.",
    );
  }

  const { data, error } = await supabase.storage
    .from(RUN_FILES_BUCKET)
    .upload(storagePath, fileData, {
      contentType,
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    throw new Error(
      `Caricamento del file non riuscito: ${error.message}`,
    );
  }

  if (!data?.path) {
    throw new Error(
      "Supabase non ha restituito il percorso del file.",
    );
  }

  return {
    bucket: RUN_FILES_BUCKET,
    path: data.path,
    originalName: pickedFile.name,
    format: pickedFile.format,
    mimeType: contentType,
    sizeBytes,
  };
}
