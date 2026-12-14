import portrait from '../about/khel.webp';
import { arcadeProjects } from '../projects/arcadeProjects';

const arcadeArt = import.meta.glob('../projects/arcade-media/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});

let preload;

export function preloadDesktopMedia() {
  const base = import.meta.env.BASE_URL;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const journeyMedia = ['keyboard', 'room'].flatMap(chapter => {
    const stem = `${base}blender-journey/${chapter}-viewport`;
    return reducedMotion ? [`${stem}.webp`] : [`${stem}.webp`, `${stem}.gif`];
  });

  const urls = new Set([
    portrait,
    `${base}icons.svg`,
    ...Object.values(arcadeArt),
    ...arcadeProjects.flatMap(project => project.images.map(image => image.src)),
    ...journeyMedia,
  ]);

  // Keep the decoded images available for the lifetime of this desktop.
  preload ??= Promise.allSettled([...urls].map(async src => {
    const image = new Image();
    image.fetchPriority = 'low';
    image.src = src;
    await image.decode();
    return image;
  }));

  return preload;
}