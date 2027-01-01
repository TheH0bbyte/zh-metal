import type { MediaId } from './media';
/**
 * The Sandbox section. Film: put it in public/media/ and give its name, a poster from media.ts and a description.
 * Pictures: two or three ids from media.ts with captions. Until they are here, the page shows only the list, no empty frames.
 */
export interface SandboxMedia { film?: { file: string; poster: MediaId; label: string; caption: string }; shots: { id: MediaId; caption: string }[] }
export const sandbox: SandboxMedia = {
  film: { file: 'sandbox.mp4', poster: 'sandbox-film', label: 'The Sandbox in use, 15 seconds, no sound', caption: 'Fifteen seconds in the Sandbox: add a War Factory and two rows of tanks, turn noon into a rainy night, then let the clock run.' },
  shots: [
    { id: 'sandbox-place', caption: 'Four Paladins, three Overlords and noon on the clock.' },
    { id: 'sandbox-rain', caption: 'The same scene at midnight, in the rain.' },
    { id: 'sandbox-photo', caption: 'A picture from photo mode, with the panels out of the way.' },
  ],
};
