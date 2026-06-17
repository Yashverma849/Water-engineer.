export function smoothstepEase(t: number): number {
  return t * t * (3 - 2 * t);
}

export function expoOut(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

export function preloadHeroImages(images: string[]): Promise<void> {
  return Promise.all(images.map((src) => loadImage(src).catch(() => undefined))).then(
    () => undefined,
  );
}
