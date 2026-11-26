"use client";

import Image from "next/image";
import screen1Img from "@/assets/demos/screen-1.png";
import screen2Img from "@/assets/demos/screen-2.png";
import thumbWorkfastImg from "@/assets/demos/thumb-workfast.jpg";
import thumbYogiImg from "@/assets/demos/thumb-yogi.jpg";
import { DEMO_VIDEOS, WORKFLOW_IMAGES } from "@/data/portfolio";
import { useMediaViewer } from "./MediaContext";

const VIDEO_POSTERS = {
  yogi: thumbYogiImg,
  workfast: thumbWorkfastImg,
};

const WORKFLOW_IMAGES_MAP = {
  screen1: screen1Img,
  screen2: screen2Img,
};

/**
 * Showcases 3 video walkthroughs and 2 n8n workflow architecture screenshots.
 */
export default function DemosSection() {
  const { openMedia } = useMediaViewer();

  return (
    <div className="demos-wrap">
      <div className="demos-block">
        <div className="demos-block-head">
          <h3>Video Walkthroughs</h3>
          <span>3 live product demos</span>
        </div>

        <div className="video-grid">
          {DEMO_VIDEOS.map((video) => {
            const poster = VIDEO_POSTERS[video.posterKey];

            return (
              <button
                key={video.id}
                type="button"
                className="media-card"
                onClick={() => openMedia(video.id)}
              >
                <div className="media-thumb">
                  {poster ? (
                    <Image
                      src={poster}
                      alt={`${video.title} preview`}
                      fill
                      sizes="(max-width: 720px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="whatsapp-poster" aria-hidden="true">
                      <span className="poster-badge">n8n + Node.js</span>
                      <div className="poster-flow">
                        <span>WhatsApp</span>
                        <i>→</i>
                        <span>AI Agent</span>
                        <i>→</i>
                        <span>Sheets &amp; Pay</span>
                      </div>
                    </div>
                  )}
                  <div className="media-overlay">
                    <span className="play-circle" aria-hidden="true">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M8 5.14v14l11-7-11-7z" />
                      </svg>
                    </span>
                    <span className="media-action-label">Play video</span>
                  </div>
                </div>
                <div className="media-body">
                  <span className="media-tag">{video.projectTag}</span>
                  <h4>{video.title}</h4>
                  <p>{video.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="demos-block">
        <div className="demos-block-head">
          <h3>n8n Agent Workflows</h3>
          <span>2 system architecture screenshots</span>
        </div>

        <div className="workflow-grid">
          {WORKFLOW_IMAGES.map((workflow) => (
            <button
              key={workflow.id}
              type="button"
              className="media-card media-card-wide"
              onClick={() => openMedia(workflow.id)}
            >
              <div className="media-thumb media-thumb-wide">
                <Image
                  src={WORKFLOW_IMAGES_MAP[workflow.imageKey]}
                  alt={workflow.alt}
                  fill
                  sizes="(max-width: 820px) 100vw, 50vw"
                />
                <div className="media-overlay">
                  <span className="zoom-pill">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="15 3 21 3 21 9" />
                      <polyline points="9 21 3 21 3 15" />
                      <line x1="21" x2="14" y1="3" y2="10" />
                      <line x1="3" x2="10" y1="21" y2="14" />
                    </svg>
                    <span>Inspect workflow</span>
                  </span>
                </div>
              </div>
              <div className="media-body">
                <span className="media-tag">{workflow.projectTag}</span>
                <h4>{workflow.title}</h4>
                <p>{workflow.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
