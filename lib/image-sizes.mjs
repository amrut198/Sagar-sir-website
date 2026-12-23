/** Widths made for every photo in public/images. */
export const widths = [384, 828, 1200, 1600];
/** Most photos are about this wide, so only the others are listed in image-widths.json. */
export const usualWidth = 1600;
/** The widest size worth making for a photo. */
export const largestFor = (width) => widths.findLast((w, i) => i === 0 || width > widths[i - 1] * 1.1);
/** Where a size is stored, for example /_img/women/cake-640.webp. */
export const sizedPath = (src, width) => src.replace(/^\/images\//, "/_img/").replace(/\.\w+$/, `-${width}.webp`);
