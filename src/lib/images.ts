/** Build-time optimized image passed from .astro frontmatter into React islands. */
export interface OptimizedImage {
	src: string;
	srcset: string;
	width: number;
	height: number;
}

/** Image rendered as <picture> with an extra AVIF source. */
export interface PictureImage extends OptimizedImage {
	avifSrcset: string;
}
