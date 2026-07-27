import * as DocumentPicker from "expo-document-picker";

export type RunFileFormat = "gpx" | "fit";

export type PickedRunFile = {
  name: string;
  uri: string;
  format: RunFileFormat;
  mimeType: string | null;
  sizeBytes: number | null;
};

const ALLOWED_EXTENSIONS: ReadonlySet<RunFileFormat> =
  new Set(["gpx", "fit"]);

function getFileExtension(
  fileName: string,
): string | null {
  const normalizedName = fileName.trim().toLowerCase();
  const lastDotIndex = normalizedName.lastIndexOf(".");

  if (
    lastDotIndex < 0 ||
    lastDotIndex === normalizedName.length - 1
  ) {
    return null;
  }

  return normalizedName.slice(lastDotIndex + 1);
}

function getRunFileFormat(
  fileName: string,
): RunFileFormat | null {
  const extension = getFileExtension(fileName);

  if (
    extension === null ||
    !ALLOWED_EXTENSIONS.has(extension as RunFileFormat)
  ) {
    return null;
  }

  return extension as RunFileFormat;
}

export async function pickRunFile(): Promise<
  PickedRunFile | null
> {
  const result = await DocumentPicker.getDocumentAsync({
    type: "*/*",
    multiple: false,
    copyToCacheDirectory: true,
  });

  if (result.canceled) {
    return null;
  }

  const asset = result.assets[0];

  if (!asset) {
    throw new Error(
      "Il selettore non ha restituito alcun file.",
    );
  }

  const format = getRunFileFormat(asset.name);

  if (!format) {
    throw new Error(
      "Formato non supportato. Seleziona un file GPX o FIT.",
    );
  }

  if (!asset.uri) {
    throw new Error(
      "Non è stato possibile leggere il file selezionato.",
    );
  }

  return {
    name: asset.name,
    uri: asset.uri,
    format,
    mimeType: asset.mimeType ?? null,
    sizeBytes: asset.size ?? null,
  };
}
