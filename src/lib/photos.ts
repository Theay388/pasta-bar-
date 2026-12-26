import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import type { PhotoSlot } from '@/content/site';

export type ResolvedPhoto = PhotoSlot & { src: string | null };

/** Returns the slot with `src` set when /public/images/<file> exists, otherwise null (placeholder). */
export function resolvePhoto(slot: PhotoSlot): ResolvedPhoto {
  const p = path.join(process.cwd(), 'public', 'images', slot.file);
  return { ...slot, src: fs.existsSync(p) ? `/images/${slot.file}` : null };
}

export function resolveAll<T extends Record<string, PhotoSlot>>(slots: T): { [K in keyof T]: ResolvedPhoto } {
  return Object.fromEntries(Object.entries(slots).map(([k, v]) => [k, resolvePhoto(v)])) as { [K in keyof T]: ResolvedPhoto };
}
