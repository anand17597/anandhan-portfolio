"use client";

import Image from "next/image";
import { useEffect } from "react";
import screen1Img from "@/assets/demos/screen-1.png";
import screen2Img from "@/assets/demos/screen-2.png";
import { ALL_MEDIA_ITEMS } from "@/data/portfolio";
import { useMediaViewer } from "./MediaContext";

const IMAGE_MAP = {
  screen1: screen1Img,
  screen2: screen2Img,
};

/**
 * Lightbox modal for streaming demo videos and inspecting workflow diagrams.
 */
export default function MediaModal() {
  const { activeId, openMedia, closeMedia } = useMediaViewer();

  const currentIndex = ALL_MEDIA_ITEMS.findIndex(
    (item) => item.id === activeId,
  );
  const currentItem = currentIndex >= 0 ? ALL_MEDIA_ITEMS[currentIndex] : null;

  useEffect(() => {
    if (!currentItem) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeMedia();
      } else if (event.key === "ArrowRight") {
        const nextIndex = (currentIndex + 1) % ALL_MEDIA_ITEMS.length;
        openMedia(ALL_MEDIA_ITEMS[nextIndex].id);
      } else if (event.key === "ArrowLeft") {
        const prevIndex =
          (currentIndex - 1 + ALL_MEDIA_ITEMS.length) % ALL_MEDIA_ITEMS.length;
        openMedia(ALL_MEDIA_ITEMS[prevIndex].id);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentItem, currentIndex, openMedia, closeMedia]);

  if (!currentItem) return null;

  const prevItem =
    ALL_MEDIA_ITEMS[
      (currentIndex - 1 + ALL_MEDIA_ITEMS.length) % ALL_MEDIA_ITEMS.length
    ];
  const nextItem =
    ALL_MEDIA_ITEMS[(currentIndex + 1) % ALL_MEDIA_ITEMS.length];

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeMedia();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-head">
          <div>
            <span className="modal-tag">{currentItem.projectTag}</span>
            <h3>{currentItem.title}</h3>
            <p>{currentItem.subtitle}</p>
          </div>
          <div className="modal-actions">
            <a
              href={currentItem.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-ext"
            >
              Open in Drive ↗
            </a>
            <button
              type="button"
              className="modal-close"
              onClick={closeMedia}
              aria-label="Close viewer"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="modal-stage">
          {currentItem.type === "video" ? (
            <iframe
              key={currentItem.id}
              src={currentItem.embedUrl}
              title={currentItem.title}
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          ) : (
            <div className="modal-image-wrap">
              <Image
                src={IMAGE_MAP[currentItem.imageKey]}
                alt={currentItem.alt}
                sizes="(max-width: 1100px) 92vw, 960px"
                priority
              />
            </div>
          )}
        </div>

        <div className="modal-foot">
          <button
            type="button"
            className="modal-nav"
            onClick={() => openMedia(prevItem.id)}
          >
            ← Previous
          </button>
          <span className="modal-counter">
            {currentIndex + 1} / {ALL_MEDIA_ITEMS.length}
          </span>
          <button
            type="button"
            className="modal-nav"
            onClick={() => openMedia(nextItem.id)}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
