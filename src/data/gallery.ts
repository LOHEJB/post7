/**
 * Add photo records here as the gallery grows.
 * Keep image files in public/images/ and use paths such as /images/filename.jpg.
 */
export interface GalleryItem {
  title: string;
  location?: string;
  date?: string;
  image: string;
}

export const gallery: GalleryItem[] = [];
