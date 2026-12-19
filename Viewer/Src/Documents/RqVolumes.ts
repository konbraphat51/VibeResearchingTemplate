/** Finds the previous and next RQ volume (`Rq001to010.md`, …) of a document, for volume-to-volume navigation. */
import { languageOfPath, pickVariantPath, type DocumentGroup, type DocumentLanguage } from "./LanguageVariants.ts";

/** The neighbouring volumes of an RQ volume; `null` where there is none. */
export interface AdjacentVolumes {
  previous: DocumentGroup | null;
  next: DocumentGroup | null;
}

const VOLUME_TITLE = /^Rq(\d+)to(\d+)$/i;

function firstRqNumber(group: DocumentGroup): number | null {
  const match = VOLUME_TITLE.exec(group.title);
  return match === null ? null : Number(match[1]);
}

/** Returns true when the group is an RQ volume file. */
export function isRqVolume(group: DocumentGroup): boolean {
  return firstRqNumber(group) !== null;
}

/** Returns the volumes before and after the group in the same folder, or null when the group is not an RQ volume. */
export function findAdjacentVolumes(groups: DocumentGroup[], current: DocumentGroup): AdjacentVolumes | null {
  if (!isRqVolume(current)) {
    return null;
  }
  const volumes = groups.filter((group) => group.folder === current.folder && isRqVolume(group)).sort((a, b) => (firstRqNumber(a) ?? 0) - (firstRqNumber(b) ?? 0));
  const index = volumes.findIndex((group) => group.key === current.key);
  return { previous: volumes[index - 1] ?? null, next: volumes[index + 1] ?? null };
}

/** Returns the path of a volume in the language of the document being read, or the preferred one when it is missing. */
export function volumePath(volume: DocumentGroup, currentPath: string, preferred: DocumentLanguage): string {
  return volume.variants[languageOfPath(currentPath)] ?? pickVariantPath(volume, preferred);
}
