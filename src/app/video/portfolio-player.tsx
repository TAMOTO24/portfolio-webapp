"use client";

import { useRef, useState } from "react";
import styles from "./video.module.css";

export default function PortfolioPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  async function playVideo() {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
    } catch {
      setFailed(true);
    }
  }

  return (
    <section className={styles.player} aria-label="Portfolio film player">
      <div className={styles.playerBar} aria-hidden="true">
        <div className={styles.dots}><i /><i /><i /></div>
        <span>Portfolio Film</span>
        <span className={styles.barFormat}>HD</span>
      </div>
      <div className={styles.screen}>
        <video
          ref={videoRef}
          src="/videos/portfolio-demo.mp4"
          poster="/images/portfolio-preview.jpg"
          controls={started || failed}
          playsInline
          preload="metadata"
          onPlay={() => setStarted(true)}
          onError={() => setFailed(true)}
          aria-label="Portfolio Film"
        >
          Your browser does not support video playback.
        </video>
        {!started && !failed && (
          <button className={styles.playButton} onClick={playVideo} type="button" aria-label="Play portfolio film">
            <svg viewBox="0 0 24 24" width="27" height="27" aria-hidden="true">
              <path fill="currentColor" d="M8 4.8v14.4L20 12z" />
            </svg>
          </button>
        )}
      </div>
      {failed && (
        <p className={styles.error} role="status">
          Playback could not start. <a href="/videos/portfolio-demo.mp4">Open the video file</a>
        </p>
      )}
    </section>
  );
}
