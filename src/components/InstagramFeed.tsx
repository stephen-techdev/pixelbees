import { useRef, useState } from "react";
import { instagramItems, site, type InstagramItem } from "../data";
import { ArrowUpRight, Instagram as InstagramIcon, Pause, Play } from "./Icons";
import { Reveal } from "./Reveal";

type FeedTileProps = {
  item: InstagramItem;
  delay: number;
};

function FeedTile({ item, delay }: FeedTileProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const isVideo = item.kind === "video";

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <Reveal className="ig__cell" delay={delay}>
      <div className={`ig__tile${isVideo ? " ig__tile--video" : ""}${playing ? " is-playing" : ""}`}>
        {isVideo ? (
          <video
            ref={videoRef}
            className="ig__video"
            src={item.video}
            poster={item.image}
            aria-label={item.alt}
            preload="none"
            muted
            loop
            playsInline
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        ) : (
          <img
            src={item.image}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
          />
        )}
        <span className="ig__veil" aria-hidden="true" />
        {isVideo && (
          <button
            type="button"
            className="ig__play"
            onClick={toggle}
            aria-label={`${playing ? "Pause" : "Play"} ${item.title}`}
          >
            {playing ? <Pause /> : <Play />}
          </button>
        )}
        <span className="ig__meta">
          <span className="ig__kind">{isVideo ? "Reel" : "Photograph"}</span>
          <span className="ig__name">{item.title}</span>
        </span>
        <a
          className={`ig__open${isVideo ? " ig__open--corner" : ""}`}
          href={item.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Open ${item.title} on Instagram`}
        >
          {isVideo ? <ArrowUpRight /> : null}
        </a>
      </div>
    </Reveal>
  );
}

/**
 * "From the feed" — photographs and reels from the studio's Instagram.
 * Reels play inline; every tile also links back to the original post.
 */
export function InstagramFeed() {
  return (
    <section id="instagram" className="ig section section--light" aria-labelledby="ig-title">
      <div className="shell">
        <Reveal>
          <p className="ig__eyebrow">
            <span className="ig__eyebrow-rule" aria-hidden="true" />
            Instagram <i>·</i> {site.instagramHandle}
          </p>
        </Reveal>

        <div className="ig__head">
          <h2 id="ig-title" className="display ig__title">
            From the <em>feed.</em>
          </h2>
          <Reveal className="ig__headright" delay={0.12}>
            <p>
              Selected photographs and films from the studio. New work is shared
              first on Instagram.
            </p>
            <a
              className="ig__follow"
              href={site.instagram}
              target="_blank"
              rel="noreferrer noopener"
            >
              <InstagramIcon className="ig__follow-icon" />
              Follow the studio
              <ArrowUpRight className="ig__follow-arrow" />
            </a>
          </Reveal>
        </div>

        <div className="ig__grid">
          {instagramItems.map((item, i) => (
            <FeedTile key={item.id} item={item} delay={Math.min(i * 0.04, 0.24)} />
          ))}
        </div>

        <Reveal className="ig__foot" delay={0.1}>
          <p>Ten photographs and two films, straight from the feed.</p>
          <a
            className="ig__all"
            href={site.instagram}
            target="_blank"
            rel="noreferrer noopener"
          >
            View the full feed
            <ArrowUpRight className="ig__all-icon" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
