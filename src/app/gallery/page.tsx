import { pageMetadata, PageSchema } from "@/utils/seo";
import GalleryView from "@/components/gallery/GalleryView";
import { gallery } from "@/resources";

export const metadata = pageMetadata(gallery);

export default function Gallery() {
  return (
    <div className="gallery-index">
      <PageSchema page={gallery} type="ImageGallery" />
      <h1 className="broadcast-title">Gallery.</h1>
      <p className="index-intro">A few moments from the TC Together stage, the Neural Voice stand and Westminster.</p>
      <GalleryView />
    </div>
  );
}
