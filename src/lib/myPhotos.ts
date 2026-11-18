// "Snap yours": the baker's own progress photos, stored as Blobs in
// IndexedDB (never uploaded anywhere). Photos are downscaled on the device
// first so a full bake's worth of pictures stays small.

import { useEffect, useState, useSyncExternalStore } from 'react';
import { del, get, set } from 'idb-keyval';

export interface MyPhoto {
  id: string;
  recipeId: string;
  /** Step index, or -1 for "finished cake". */
  step: number;
  takenAt: number;
  blob: Blob;
}

const key = (recipeId: string) => `myphotos:${recipeId}`;
const MAX_SIDE = 1400;

// Simple change notification so every view of a recipe's photos stays in sync.
let version = 0;
const subs = new Set<() => void>();
const bump = () => {
  version++;
  subs.forEach((f) => f());
};
const subscribe = (cb: () => void) => {
  subs.add(cb);
  return () => {
    subs.delete(cb);
  };
};

async function readAll(recipeId: string): Promise<MyPhoto[]> {
  try {
    return (await get<MyPhoto[]>(key(recipeId))) ?? [];
  } catch {
    return [];
  }
}

/** Resize to at most MAX_SIDE px and re-encode as JPEG. Falls back to the original file. */
async function shrink(file: File): Promise<Blob> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const w = Math.round(bitmap.width * scale);
    const h = Math.round(bitmap.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, w, h);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.82));
    return blob ?? file;
  } catch {
    return file;
  }
}

export async function addMyPhoto(recipeId: string, step: number, file: File): Promise<void> {
  const blob = await shrink(file);
  const list = await readAll(recipeId);
  const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  list.push({ id, recipeId, step, takenAt: Date.now(), blob });
  await set(key(recipeId), list);
  bump();
}

export async function deleteMyPhoto(recipeId: string, id: string): Promise<void> {
  const list = (await readAll(recipeId)).filter((p) => p.id !== id);
  if (list.length) await set(key(recipeId), list);
  else await del(key(recipeId));
  bump();
}

export interface MyPhotoView extends Omit<MyPhoto, 'blob'> {
  url: string;
}

/** All of the baker's photos for a recipe, newest first, as object URLs. */
export function useMyPhotos(recipeId: string): MyPhotoView[] {
  const v = useSyncExternalStore(subscribe, () => version, () => 0);
  const [photos, setPhotos] = useState<MyPhotoView[]>([]);

  useEffect(() => {
    let cancelled = false;
    let urls: string[] = [];
    void readAll(recipeId).then((list) => {
      if (cancelled) return;
      const views = list
        .slice()
        .sort((a, b) => b.takenAt - a.takenAt)
        .map(({ blob, ...rest }) => ({ ...rest, url: URL.createObjectURL(blob) }));
      urls = views.map((p) => p.url);
      setPhotos(views);
    });
    return () => {
      cancelled = true;
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [recipeId, v]);

  return photos;
}
