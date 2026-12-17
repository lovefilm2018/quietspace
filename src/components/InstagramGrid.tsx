import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Instagram, Layers, Play, X } from "lucide-react";
import { assetUrl } from "@/lib/assets";

export type InstagramMediaItem = {
  type: "IMAGE" | "VIDEO";
  src: string;
  poster?: string;
  width?: number;
  height?: number;
  externalOnly?: boolean;
};

export type InstagramPost = {
  id: string;
  timestamp: string;
  dateLabel: string;
  mediaType: "IMAGE" | "CAROUSEL_ALBUM" | "VIDEO";
  caption: string;
  alt: string;
  permalink: string;
  thumb: string;
  width: number;
  height: number;
  items: InstagramMediaItem[];
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatPostDate(timestamp: string, fallback: string): string {
  const d = new Date(timestamp);
  if (Number.isNaN(d.getTime())) return fallback;
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function CaptionWithHashtags({ text }: { text: string }) {
  if (!text) return null;
  const parts = text.split(/(#[\w\u00C0-\u024F]+)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("#") ? (
          <span key={i} className="qs-ig-hashtag">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

export function InstagramGrid({ posts, username }: { posts: InstagramPost[]; username: string }) {
  const visiblePosts = posts.slice(0, 24);
  const [activePostIdx, setActivePostIdx] = useState<number | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const activePost = activePostIdx !== null ? visiblePosts[activePostIdx] : null;
  const slides = activePost?.items ?? [];
  const activeSlide = slides[slideIdx] ?? slides[0];

  function openPost(idx: number, trigger: HTMLElement | null) {
    lastTriggerRef.current = trigger;
    setActivePostIdx(idx);
    setSlideIdx(0);
  }

  function closeModal() {
    setActivePostIdx(null);
    setSlideIdx(0);
    setTimeout(() => lastTriggerRef.current?.focus(), 0);
  }

  useEffect(() => {
    if (activePostIdx === null) return;
    closeBtnRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "ArrowRight") {
        if (slides.length > 1 && slideIdx < slides.length - 1) {
          setSlideIdx((s) => s + 1);
        } else if (activePostIdx !== null && activePostIdx < visiblePosts.length - 1) {
          setActivePostIdx(activePostIdx + 1);
          setSlideIdx(0);
        }
      } else if (e.key === "ArrowLeft") {
        if (slides.length > 1 && slideIdx > 0) {
          setSlideIdx((s) => s - 1);
        } else if (activePostIdx !== null && activePostIdx > 0) {
          setActivePostIdx(activePostIdx - 1);
          setSlideIdx(0);
        }
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activePostIdx, slideIdx, slides.length, visiblePosts.length]);

  return (
    <>
      <section className="qs-ig-section" aria-label="Instagram work gallery">
        <div className={`qs-ig-grid ${visiblePosts.length <= 3 ? "qs-ig-grid-compact" : ""}`}>
          {visiblePosts.map((post, idx) => {
            const dateStr = formatPostDate(post.timestamp, post.dateLabel);
            const isVideo = post.mediaType === "VIDEO";
            const isCarousel = post.mediaType === "CAROUSEL_ALBUM";
            return (
              <article key={post.id} className="qs-ig-card">
                <button
                  type="button"
                  className="qs-ig-media-btn"
                  onClick={(e) => openPost(idx, e.currentTarget)}
                  aria-label={`Open Instagram post from ${dateStr}`}
                >
                  <img
                    src={assetUrl(post.thumb)}
                    alt={post.alt}
                    width={post.width}
                    height={post.height}
                    loading={idx < 3 ? "eager" : "lazy"}
                  />
                  <span className="qs-ig-badges" aria-hidden="true">
                    {isVideo && (
                      <span className="qs-ig-badge">
                        <Play size={14} fill="currentColor" />
                      </span>
                    )}
                    {isCarousel && (
                      <span className="qs-ig-badge">
                        <Layers size={14} />
                      </span>
                    )}
                    <span className="qs-ig-badge">
                      <Instagram size={14} />
                    </span>
                  </span>
                </button>

                <div className="qs-ig-card-body">
                  <div className="qs-ig-meta">
                    <span className="qs-ig-handle">
                      <Instagram size={13} aria-hidden="true" /> @{username}
                    </span>
                    <time dateTime={post.timestamp}>{dateStr}</time>
                  </div>

                  {post.caption && (
                    <p className="qs-ig-caption">
                      <CaptionWithHashtags text={post.caption} />
                    </p>
                  )}

                  <div className="qs-ig-card-actions">
                    <button
                      type="button"
                      className="qs-ig-open-link"
                      onClick={(e) => openPost(idx, e.currentTarget)}
                    >
                      View post
                    </button>
                    <a
                      href={post.permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="qs-ig-ext-link"
                    >
                      View on Instagram <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {activePost && activeSlide && (
        <div
          className="qs-ig-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Instagram post from ${formatPostDate(activePost.timestamp, activePost.dateLabel)}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="qs-ig-dialog">
            <button
              ref={closeBtnRef}
              type="button"
              className="qs-ig-close"
              onClick={closeModal}
              aria-label="Close post"
            >
              <X size={20} />
            </button>

            <div className="qs-ig-dialog-media">
              {activeSlide.type === "VIDEO" && !activeSlide.externalOnly ? (
                <video
                  key={activeSlide.src}
                  src={assetUrl(activeSlide.src)}
                  poster={activeSlide.poster ? assetUrl(activeSlide.poster) : assetUrl(activePost.thumb)}
                  controls
                  playsInline
                  preload="none"
                />
              ) : (
                <img
                  key={activeSlide.src}
                  src={assetUrl(activeSlide.src)}
                  alt={activePost.alt}
                  width={activeSlide.width ?? activePost.width}
                  height={activeSlide.height ?? activePost.height}
                />
              )}

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    className="qs-ig-slide-nav qs-ig-slide-prev"
                    onClick={() => setSlideIdx((s) => (s > 0 ? s - 1 : slides.length - 1))}
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="qs-ig-slide-nav qs-ig-slide-next"
                    onClick={() => setSlideIdx((s) => (s < slides.length - 1 ? s + 1 : 0))}
                    aria-label="Next slide"
                  >
                    <ChevronRight size={20} />
                  </button>
                  <div className="qs-ig-slide-dots" aria-hidden="true">
                    {slides.map((_, i) => (
                      <span key={i} className={i === slideIdx ? "is-active" : ""} />
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="qs-ig-dialog-info">
              <div className="qs-ig-meta">
                <span className="qs-ig-handle">
                  <Instagram size={14} aria-hidden="true" /> @{username}
                </span>
                <time dateTime={activePost.timestamp}>
                  {formatPostDate(activePost.timestamp, activePost.dateLabel)}
                </time>
              </div>

              {activePost.caption && (
                <p className="qs-ig-dialog-caption">
                  <CaptionWithHashtags text={activePost.caption} />
                </p>
              )}

              {activeSlide.externalOnly && (
                <p className="qs-ig-video-note">
                  This reel uses licensed Instagram audio — tap below to watch with sound on Instagram.
                </p>
              )}

              <div className="qs-ig-dialog-footer">
                <a
                  href={activePost.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="qs-button qs-button-outline"
                >
                  View on Instagram <ExternalLink size={16} />
                </a>
                <div className="qs-ig-post-pager">
                  <button
                    type="button"
                    disabled={activePostIdx === 0}
                    onClick={() => {
                      setActivePostIdx((i) => (i !== null && i > 0 ? i - 1 : i));
                      setSlideIdx(0);
                    }}
                    aria-label="Newer post"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    disabled={activePostIdx === visiblePosts.length - 1}
                    onClick={() => {
                      setActivePostIdx((i) =>
                        i !== null && i < visiblePosts.length - 1 ? i + 1 : i
                      );
                      setSlideIdx(0);
                    }}
                    aria-label="Older post"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
