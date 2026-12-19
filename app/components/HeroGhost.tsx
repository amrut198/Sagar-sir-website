import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import styles from "./HeroGhost.module.css";

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="11" fill="#ff0000" />
      <rect x="10" y="14" width="28" height="20" rx="6" fill="#fff" />
      <path d="M21 19.5v9l7.5-4.5z" fill="#ff0000" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="11" fill="#1877f2" />
      <path
        d="M26.6 46V30.6h5.2l.8-6.1h-6v-3.9c0-1.8.5-3 3-3h3.2v-5.4c-.6-.1-2.5-.2-4.7-.2-4.6 0-7.8 2.8-7.8 8v4.5h-5.2v6.1h5.2V46z"
        fill="#fff"
      />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <radialGradient id="ig-grad" cx="0.3" cy="1.05" r="1.2">
          <stop offset="0" stopColor="#fdd65b" />
          <stop offset="0.25" stopColor="#fd8a32" />
          <stop offset="0.5" stopColor="#e1306c" />
          <stop offset="0.8" stopColor="#c13584" />
          <stop offset="1" stopColor="#5b51d8" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill="url(#ig-grad)" />
      <rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="24" cy="24" r="6.2" fill="none" stroke="#fff" strokeWidth="3" />
      <circle cx="31.4" cy="16.6" r="1.8" fill="#fff" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="11" fill="#0a66c2" />
      <circle cx="15.5" cy="15" r="3.4" fill="#fff" />
      <rect x="12.5" y="20.5" width="6" height="16" rx="1" fill="#fff" />
      <path
        d="M22.5 20.5h5.7v2.3c.9-1.6 2.9-2.8 5.6-2.8 4.8 0 5.7 3.1 5.7 7.2v9.3h-6v-8.2c0-2-.1-4.4-2.7-4.4-2.7 0-3.1 2.1-3.1 4.3v8.3h-5.2z"
        fill="#fff"
      />
    </svg>
  );
}

const stats = [
  { value: "5,000+", label: "Mentored" },
  { value: "200M+", label: "Reach" },
  { value: "100+", label: "Talks" },
];

export default function HeroGhost() {
  return (
    <section className={styles.hero}>
      <div className={styles.canvas}>
        <h1 className={styles.name}>
          <span className={styles.first}>Sagar</span>{" "}
          <span className={styles.last}>Babar</span>
        </h1>

        <div className={styles.portrait}>
          <Image
            src="/sagar-coach.png"
            alt="Sagar Babar in a navy blazer and white shirt"
            width={1134}
            height={1387}
            priority
            sizes="(min-width: 1024px) 42vw, 90vw"
          />
        </div>

        <div
          className={styles.credBadge}
          role="img"
          aria-label="World Economic Forum Top 100 Impact Leader"
        >
          <svg className={styles.credRing} viewBox="0 0 120 120" aria-hidden>
            <defs>
              <path
                id="cred-circle"
                d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                fill="none"
              />
            </defs>
            <text className={styles.credText}>
              <textPath href="#cred-circle">
                Top 100 Impact Leader • World Economic Forum •
              </textPath>
            </text>
          </svg>
          <span className={styles.credIcon} aria-hidden>
            <Award strokeWidth={2} />
          </span>
        </div>

        <div className={styles.pitch}>
          <p className={styles.pitchLine}>Build a Business That Lasts.</p>
          <p className={styles.pitchSub}>
            The only Marathi SME Business Coach — practical coaching for
            founders &amp; entrepreneurs.
          </p>
          <ul className={styles.stats}>
            {stats.map(({ value, label }) => (
              <li key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <Link href="/all-courses" className={styles.ctaBtn}>
            Explore Courses
              <ArrowRight strokeWidth={1} className="mr-2"/>
          </Link>
        </div>
      </div>
    </section>
  );
}
