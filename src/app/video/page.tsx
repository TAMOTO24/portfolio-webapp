import Link from "next/link";
import PortfolioPlayer from "./portfolio-player";
import styles from "./video.module.css";

export default function VideoPage() {
  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          Portfolio / Film
        </div>
        <h1>Portfolio <span>Film.</span></h1>
        <p className={styles.description}>
          A short walkthrough of my portfolio, selected projects, and creative
          digital work.
        </p>
      </div>

      <PortfolioPlayer />

      <div className={styles.details}>
        <div>
          <p className={styles.sectionLabel}>About the film</p>
          <h2>Inside the portfolio</h2>
          <p className={styles.detailText}>
            Explore the home page, case studies, and contact experience in this
            recorded site walkthrough.
          </p>
        </div>
        <dl className={styles.facts}>
          <div><dt>Duration</dt><dd>00:52</dd></div>
          <div><dt>Format</dt><dd>16:9 · 720p</dd></div>
          <div><dt>Category</dt><dd>Site walkthrough</dd></div>
        </dl>
      </div>
      <Link className={styles.backLink} href="/case-studies">
        <span aria-hidden="true">←</span> Explore case studies
      </Link>
    </div>
  );
}
