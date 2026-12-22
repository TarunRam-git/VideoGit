import type { VideoGitApi } from './contracts';

declare global {
  interface Window {
    videogit: VideoGitApi;
  }
}

export {};
