import { getProject } from '@theatre/core';
import type { ISheet } from '@theatre/core';

let studioInitialized = false;

export async function initTheatreStudio(): Promise<void> {
  if (!import.meta.env.DEV || studioInitialized) return;
  studioInitialized = true;

  const [{ default: studio }, { default: extension }] = await Promise.all([
    import('@theatre/studio'),
    import('@theatre/r3f/dist/extension'),
  ]);

  studio.initialize();
  studio.extend(extension);
}

export const portfolioProject = getProject('AmandeepPortfolio');
export const mainSheet: ISheet = portfolioProject.sheet('MainScene');
