"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  MapPin,
  Play,
  RotateCw,
} from "lucide-react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import styles from "./Hero.module.css";
import { useLanguage } from "../i18n";

const stats = [
  { value: "5000+", label: ["Learners", "enrolled"] },
  { value: "100+", label: ["Talks", "delivered"] },
  { value: "200M+", label: ["Professional", "reach"], link: true },
];

const cursors: { x: number; y: number; c: string; d: number }[] = [
  { x: 24.8, y: 3.5, c: "#ffffff", d: 0 },
  { x: 16.3, y: 8.3, c: "#ff5a6e", d: 1.2 },
  { x: 14.8, y: 14, c: "#ff8a9a", d: 2.1 },
  { x: 8.2, y: 27.7, c: "#ff8a9a", d: 0.6 },
  { x: 29.3, y: 27.4, c: "#ffffff", d: 1.7 },
  { x: 32.5, y: 25.3, c: "#ffffff", d: 2.6 },
  { x: 37.6, y: 32.3, c: "#ffffff", d: 0.9 },
  { x: 85.4, y: 7.5, c: "#ff8a9a", d: 1.4 },
  { x: 97.1, y: 4.7, c: "#ff5a6e", d: 2.3 },
  { x: 76.2, y: 17.2, c: "#ffffff", d: 0.3 },
  { x: 84.7, y: 17.5, c: "#ffffff", d: 1.9 },
  { x: 71.4, y: 29, c: "#ff8a9a", d: 2.8 },
  { x: 48, y: 43.5, c: "#ffffff", d: 1.1 },
  { x: 61, y: 53.4, c: "#ffffff", d: 0.4 },
  { x: 48.5, y: 58.7, c: "#ffffff", d: 2.4 },
  { x: 57.6, y: 73.7, c: "#ff5a6e", d: 1.6 },
  { x: 61.3, y: 77.7, c: "#ff3d5a", d: 0.8 },
];

const embers = [
  { x: 34, d: 0, s: 3, t: 9 },
  { x: 41, d: 2.4, s: 2, t: 11 },
  { x: 47, d: 5.1, s: 4, t: 8 },
  { x: 53, d: 1.2, s: 2, t: 12 },
  { x: 58, d: 3.8, s: 3, t: 10 },
  { x: 63, d: 6.3, s: 2, t: 9 },
  { x: 67, d: 0.8, s: 3, t: 13 },
  { x: 44, d: 7.2, s: 2, t: 10 },
  { x: 71, d: 4.5, s: 2, t: 11 },
  { x: 38, d: 8.6, s: 3, t: 12 },
];

const avatars = [
  "/images/avatar-datta.png",
  "/images/avatar-rishikesh.png",
  "/images/avatar-vanita.png",
  "/images/sagar-portrait.png",
];

function CountUp({ value, delay }: { value: string; delay: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!el || !match || reduce) return;
    const target = parseFloat(match[1]);
    const decimals = match[1].includes(".") ? 1 : 0;
    const controls = animate(0, target, {
      duration: 1.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = v.toFixed(decimals) + match[2];
      },
    });
    return () => controls.stop();
  }, [value, delay, reduce]);

  return <strong ref={ref}>{value}</strong>;
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { t } = useLanguage();

  // Devanagari must be split per grapheme (not code unit) or the matras break apart
  const name = t("Sagar");
  const nameChars =
    "Segmenter" in Intl
      ? Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(name), (s) => s.segment)
      : name === "Sagar"
        ? name.split("")
        : [name];
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const k = reduce ? 0 : 1;
  const wordY = useTransform(scrollYProgress, [0, 1], [0, 240 * k]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.25]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 130 * k]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1 + 0.06 * k]);
  const leftY = useTransform(scrollYProgress, [0, 1], [0, -90 * k]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -140 * k]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, reduce ? 1 : 0]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.2]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 70, damping: 20 });
  const py = useSpring(my, { stiffness: 70, damping: 20 });
  const wordX = useTransform(px, [-1, 1], [-28, 28]);
  const portraitX = useTransform(px, [-1, 1], [16, -16]);
  const portraitRotY = useTransform(px, [-1, 1], [-5, 5]);
  const portraitRotX = useTransform(py, [-1, 1], [3, -3]);
  const glowX = useTransform(px, [-1, 1], [-40, 40]);
  const glowY = useTransform(py, [-1, 1], [-25, 25]);
  const spotX = useMotionValue(-1000);
  const spotY = useMotionValue(-1000);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgba(229, 19, 43, 0.16), transparent 65%)`;

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };
  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
    spotX.set(-1000);
    spotY.set(-1000);
  };

  return (
    <section
      ref={ref}
      className={styles.hero}
      aria-label="Introduction"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.div className={styles.spotlight} style={{ background: spotlight }} aria-hidden />
      <div className={styles.stage}>
        <motion.div
          className={styles.glow}
          style={{ opacity: glowOpacity, x: glowX, y: glowY }}
          aria-hidden
        />

        <div className={styles.embers} aria-hidden>
          {embers.map((e, i) => (
            <span
              key={i}
              style={{
                left: `${e.x}%`,
                width: e.s,
                height: e.s,
                animationDelay: `${e.d}s`,
                animationDuration: `${e.t}s`,
              }}
            />
          ))}
        </div>

        <motion.svg
          style={{ y: wordY, x: wordX, opacity: wordOpacity }}
          className={styles.bigWord}
          viewBox="0 0 1430 420"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="heroWordFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff3d5a" />
              <stop offset="0.45" stopColor="#e5132b" />
              <stop offset="1" stopColor="#6e0d1d" />
            </linearGradient>
            <linearGradient id="heroWordShine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.42" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#ffd6d6" stopOpacity="0.55" />
              <stop offset="0.58" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
              {!reduce && (
                <animateTransform
                  attributeName="gradientTransform"
                  type="translate"
                  values="-1 0; 1 0; 1 0"
                  keyTimes="0; 0.45; 1"
                  dur="6s"
                  begin="1.6s"
                  repeatCount="indefinite"
                />
              )}
            </linearGradient>
          </defs>
          {/* <text
            x="0"
            y="420"
            textLength="1430"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#heroWordFill)"
          >
            PORTFÓLIO
          </text>
          <text
            x="0"
            y="420"
            textLength="1430"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#heroWordShine)"
            className={styles.wordShine}
          >
            PORTFÓLIO
          </text> */}
        </motion.svg>

        <div className={styles.portrait} aria-hidden>
          <motion.div
            style={{
              y: portraitY,
              scale: portraitScale,
              x: portraitX,
              rotateY: portraitRotY,
              rotateX: portraitRotX,
              transformPerspective: 1400,
            }}
          >
          <div className={styles.portraitIn}>
          <Image
            src="/images/sagar-blazer.png"
            alt=""
            width={1134}
            height={1387}
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className={styles.portraitImg}
          />
          <span className={styles.portraitTint} />
          </div>
          </motion.div>
        </div>

        <motion.div className={styles.left} style={{ y: leftY, opacity: textOpacity }}>
          <div className={`${styles.tags} ${styles.reveal}`} style={{ "--d": "0.15s" } as CSSProperties}>
            <p className={styles.tagRed}>{t("Marathi SME Business Coach")}</p>
            <p className={styles.tagWhite}>
              {t("Entrepreneur")} <i /> {t("Educator")} <i /> {t("Speaker")}
            </p>
          </div>

          <div className={styles.intro}>
            <p className={`${styles.hi} ${styles.reveal}`} style={{ "--d": "0.4s" } as CSSProperties}>{t("Hi, I'm")}</p>
            <h1 className={`${styles.name} ${styles.reveal}`} style={{ "--d": "0.5s" } as CSSProperties}>
              <span aria-hidden>
                {nameChars.map((ch, i) => (
                  <span key={i} className={styles.char} style={{ "--i": i } as CSSProperties}>
                    {ch}
                  </span>
                ))}
              </span>
              <span className={styles.dot} aria-hidden />
              <span className="sr-only">{t("Sagar")}</span>
              <span className="sr-only"> {t("Babar")}</span>
            </h1>
            <p className={`${styles.role} ${styles.reveal}`} style={{ "--d": "0.62s" } as CSSProperties}>
              {t("Business Coach &")}
              <br />
              {t("Chief AI Officer")}
            </p>
            <p className={`${styles.lead} ${styles.reveal}`} style={{ "--d": "0.7s" } as CSSProperties}>
              {t("I help entrepreneurs build businesses that last through clarity, systems, and disciplined execution, taught in simple Marathi.")}
            </p>
            <Link href="/all-courses" className={`${styles.cta} ${styles.ctaFx} ${styles.reveal}`} style={{ "--d": "0.8s" } as CSSProperties}>
              {t("Explore Courses")}
              <ArrowRight className={styles.ctaIcon} strokeWidth={2.2} />
            </Link>
            <p className={`${styles.location} ${styles.reveal}`} style={{ "--d": "0.88s" } as CSSProperties}>
              <MapPin className={styles.pin} strokeWidth={2} />
              {t("Online")} <i /> {t("Courses in Marathi")}
            </p>
          </div>
        </motion.div>

        <motion.div
          className={styles.right}
          style={{ y: rightY, opacity: textOpacity }}
        >
          <p className={`${styles.available} ${styles.reveal}`} style={{ "--d": "0.2s" } as CSSProperties}>
            <span className={styles.liveDot} />
            {t("Top 100 Impact Leader · 2021")}
          </p>

          <div className={styles.rightBody}>
            <div className={`${styles.tagline} ${styles.reveal}`} style={{ "--d": "0.6s" } as CSSProperties}>
              <span className={`${styles.taglineIcon} ${styles.spin}`}>
                <Asterisk strokeWidth={2.2} />
              </span>
              <p>{t("Building businesses that last.")}</p>
            </div>

            <ul className={`${styles.stats} ${styles.statsFx}`}>
              {stats.map((s, i) => (
                <li
                  key={s.value}
                  className={styles.reveal}
                  style={{ "--d": `${0.72 + i * 0.1}s` } as CSSProperties}
                >
                  <CountUp value={s.value} delay={0.8 + i * 0.1} />
                  <span>
                    {t(s.label[0])}
                    {t(s.label[1])}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      <div className={`${styles.bar} ${styles.reveal}`} style={{ "--d": "1s" } as CSSProperties}>
        <Link href="/mentorship" className={styles.watch}>
          <span className={`${styles.playRing} ${styles.ripple}`}>
            <Play className={styles.playIcon} />
          </span>
          <span className={styles.watchText}>{t("1-on-1 Mentorship")}</span>
          <span className={styles.crumbs}>
            {t("Business 1.0")} <em>/</em> {t("Sales & Marketing")}
          </span>
        </Link>

        <div className={styles.player}>
          <div className={styles.avatars}>
            {avatars.map((src) => (
              <Image key={src} src={src} alt="" width={36} height={36} />
            ))}
          </div>
          <p className={styles.playerStats}>
            {t("5000+ Learners")} <span>|</span> {t("200M+ Reach")}
          </p>
          <span className={`${styles.progress} ${styles.progressFx}`} />
          <span className={styles.sep} />
          <span className={styles.action}>{t("Join Now")}</span>
          <span className={styles.speed}>1×</span>
          <RotateCw className={styles.replay} strokeWidth={2} />
        </div>

        <p className={styles.selected}>{t("Courses / Mentorship / Community")}</p>
      </div>
    </section>
  );
}
