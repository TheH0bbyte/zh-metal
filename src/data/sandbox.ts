import type { MediaId } from './media';
/**
 * The Sandbox section. Film: put it in public/media/ and give its name, a poster from media.ts and a description.
 * Pictures: two or three ids from media.ts with captions. Until they are here, the page shows only the list, no empty frames.
 */
export interface SandboxMedia { film?: { file: string; poster: MediaId; label: string; caption: string }; shots: { id: MediaId; caption: string }[] }
export const sandbox: SandboxMedia = { shots: [] };
