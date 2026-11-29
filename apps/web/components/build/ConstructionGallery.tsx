import Image from "next/image";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/Icons";
import type { GalleryItem } from "@/lib/api/types";
import { CONSTRUCTION, PAGES } from "@/lib/content";

import styles from "./ConstructionTimeline.module.css";

const APPROVED_PHOTOS = [1, 2, 3].map((number) => ({
  id: `construction-photo-${number}`,
  url: `/landing/construction-${number}.webp`,
  alt: `Фото со стройки мечети «Шамиль», кадр ${number}`,
}));

export function ConstructionGallery({ gallery }: { readonly gallery: readonly GalleryItem[] }) {
  const publishedPhotos = gallery.flatMap((item) => {
    const url = item.thumbUrl ?? item.url;
    return url === null ? [] : [{ id: item.id, url, alt: item.alt ?? item.caption }];
  });
  const fallbacks = APPROVED_PHOTOS.filter(photo => !publishedPhotos.some(item => item.url === photo.url));
  const previews = [...publishedPhotos, ...fallbacks].slice(0, 3);

  return (
    <section aria-labelledby="gallery-title">
      <div className={styles.sectionHeading}>
        <h2 id="gallery-title">Фото со стройки</h2>
        <Link className={styles.galleryLink} href={PAGES.gallery.href}>
          {CONSTRUCTION.galleryLink} <ArrowRightIcon />
        </Link>
      </div>
      <ul className={styles.previews}>
        {previews.map((item) => (
          <li className={styles.preview} key={item.id}>
            <Image src={item.url} alt={item.alt} fill sizes="(max-width: 767px) 30vw, 420px" />
          </li>
        ))}
      </ul>
    </section>
  );
}
