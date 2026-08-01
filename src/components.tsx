import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpLeft, Menu, Volume2, VolumeX, X } from "lucide-react";
import type { MediaItem } from "./media";

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = canvas.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastPaint = 0;
    const pointer = { x: .5, y: .45, tx: .5, ty: .45 };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const onPointer = (event: PointerEvent) => {
      if (reduced) return;
      pointer.tx = event.clientX / Math.max(width, 1);
      pointer.ty = event.clientY / Math.max(height, 1);
      document.documentElement.style.setProperty("--pointer-x", pointer.tx.toFixed(3));
      document.documentElement.style.setProperty("--pointer-y", pointer.ty.toFixed(3));
      document.documentElement.style.setProperty("--pointer-left", `${(pointer.tx * 100).toFixed(2)}%`);
      document.documentElement.style.setProperty("--pointer-top", `${(pointer.ty * 100).toFixed(2)}%`);
      document.documentElement.style.setProperty("--pointer-shift-x", `${((pointer.tx - .5) * -14).toFixed(2)}px`);
      document.documentElement.style.setProperty("--pointer-shift-y", `${((pointer.ty - .5) * -14).toFixed(2)}px`);
    };

    const onScroll = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? window.scrollY / distance : 0;
      document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
      document.documentElement.style.setProperty("--scroll-shift", reduced ? "0px" : `${(progress * -110).toFixed(2)}px`);
    };

    const paint = (time: number) => {
      if (time - lastPaint < 1000 / 30) {
        frame = requestAnimationFrame(paint);
        return;
      }
      lastPaint = time;
      pointer.x += (pointer.tx - pointer.x) * .035;
      pointer.y += (pointer.ty - pointer.y) * .035;
      context.clearRect(0, 0, width, height);

      const t = reduced ? 0 : time * .00008;
      const fields = [
        { x: .12 + Math.sin(t * 1.1) * .08, y: .18 + Math.cos(t) * .09, r: .48, c: "rgba(204,160,127,.23)" },
        { x: .86 + Math.cos(t * .9) * .09, y: .34 + Math.sin(t * 1.3) * .10, r: .42, c: "rgba(235,194,176,.25)" },
        { x: .48 + (pointer.x - .5) * .13, y: .84 + (pointer.y - .5) * .09, r: .52, c: "rgba(207,190,164,.20)" },
      ];

      context.globalCompositeOperation = "multiply";
      fields.forEach((field) => {
        const radius = Math.min(width, height) * field.r;
        const gradient = context.createRadialGradient(width * field.x, height * field.y, 0, width * field.x, height * field.y, radius);
        gradient.addColorStop(0, field.c);
        gradient.addColorStop(1, "rgba(255,255,255,0)");
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
      });
      context.globalCompositeOperation = "source-over";
      if (!reduced) frame = requestAnimationFrame(paint);
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="ambient__grid" />
      <div className="ambient__orbit ambient__orbit--one" />
      <div className="ambient__orbit ambient__orbit--two" />
    </div>
  );
}

export function BackgroundAudio({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [enabled, setEnabled] = useState(true);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = .28;

    const start = () => {
      if (userPaused.current) return;
      void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    };
    const unlock = () => {
      start();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };

    start();
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      audio.pause();
    };
  }, [src]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!enabled) {
      userPaused.current = false;
      setEnabled(true);
      void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      userPaused.current = true;
      setEnabled(false);
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} autoPlay loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        className={`sound-control ${enabled ? "sound-control--playing" : ""} ${playing ? "sound-control--audible" : ""}`}
        type="button"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={toggle}
        aria-label={enabled ? "قطع موسیقی پس‌زمینه" : "پخش موسیقی پس‌زمینه"}
        aria-pressed={enabled}
      >
        <span className="sound-control__icon">{enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}</span>
        <span className="sound-control__label" dir="ltr">{enabled ? "SOUND ON" : "SOUND OFF"}</span>
        <span className="sound-control__bars" aria-hidden="true"><i /><i /><i /></span>
      </button>
    </>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand-lockup ${compact ? "brand-lockup--compact" : ""}`} href="#home" aria-label="KAI Coffee، صفحه اصلی">
      <span className="brand-mark" aria-hidden="true">&amp;</span>
      <span><b>KAI</b><small>COFFEE</small></span>
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const navId = useId();
  const links = [["خانه", "#home"], ["هویت بصری", "#identity"], ["کمپین‌ها", "#campaigns"], ["محصولات", "#products"], ["درباره KAI", "#about"]];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "Tab") {
        const nodes = document.querySelectorAll<HTMLElement>(`#${CSS.escape(navId)} button, #${CSS.escape(navId)} a`);
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [open, navId]);

  return (
    <>
      <div className="page-progress" aria-hidden="true" />
      <header className={`navbar ${scrolled || open ? "navbar--scrolled" : ""}`}>
        <BrandLockup compact />
        <nav className="desktop-nav" aria-label="پیمایش اصلی">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="button button--dark nav-cta" href="#campaigns">مشاهده پروژه‌ها</a>
        <button ref={triggerRef} className="icon-button menu-trigger" onClick={() => setOpen(true)} aria-expanded={open} aria-controls={navId} aria-label="باز کردن منو">
          <Menu size={23} />
        </button>
      </header>
      <div id={navId} className={`mobile-menu ${open ? "mobile-menu--open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu__top">
          <BrandLockup />
          <button ref={closeRef} className="icon-button" onClick={() => setOpen(false)} aria-label="بستن منو"><X size={25} /></button>
        </div>
        <nav aria-label="پیمایش موبایل">
          {links.map(([label, href], index) => (
            <a key={href} href={href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{label}<ArrowUpLeft size={20} /></a>
          ))}
        </nav>
        <p className="display" dir="ltr">Less, Better.</p>
      </div>
    </>
  );
}

export function SectionHeading({ eyebrow, title, intro, align = "start" }: { eyebrow: string; title: string; intro?: string; align?: "start" | "center" }) {
  return (
    <header className={`section-heading section-heading--${align} reveal`}>
      <p className="eyebrow" dir="ltr">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  );
}

export function MediaCard({ item, className = "", eager = false }: { item: MediaItem; className?: string; eager?: boolean }) {
  return (
    <figure className={`media-card motion-card ${className} reveal`} onPointerMove={moveCard} onPointerLeave={resetCard}>
      <img src={item.src} alt={item.alt} loading={eager ? "eager" : "lazy"} decoding="async" style={{ objectPosition: item.position }} />
    </figure>
  );
}

const playingVideos: HTMLVideoElement[] = [];

function activateVideo(video: HTMLVideoElement) {
  const existing = playingVideos.indexOf(video);
  if (existing >= 0) playingVideos.splice(existing, 1);
  playingVideos.push(video);
  while (playingVideos.length > 2) playingVideos.shift()?.pause();
  void video.play().catch(() => undefined);
}

function deactivateVideo(video: HTMLVideoElement) {
  const index = playingVideos.indexOf(video);
  if (index >= 0) playingVideos.splice(index, 1);
  video.pause();
}

export function VideoCard({ item, className = "", label }: { item: MediaItem; className?: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.18) activateVideo(video);
      else deactivateVideo(video);
    }, { threshold: [0, 0.18, 0.45] });
    observer.observe(video);
    return () => { observer.disconnect(); deactivateVideo(video); };
  }, []);
  return (
    <figure className={`video-card motion-card ${className} reveal`} onPointerMove={moveCard} onPointerLeave={resetCard}>
      <video ref={ref} muted playsInline loop preload="metadata" poster={item.poster} aria-label={item.alt} style={{ objectPosition: item.position }}>
        <source src={item.src} />
      </video>
      {label && <figcaption><span>{label}</span><ArrowUpLeft size={16} /></figcaption>}
    </figure>
  );
}

type VideoFrameCallbackMetadata = { mediaTime: number };
type FrameVideo = HTMLVideoElement & {
  requestVideoFrameCallback?: (callback: (now: number, metadata: VideoFrameCallbackMetadata) => void) => number;
  cancelVideoFrameCallback?: (handle: number) => void;
};

export function HeroMotionBackground({ video, poster }: { video: string; poster: string }) {
  const videoRef = useRef<FrameVideo>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const source = videoRef.current;
    const display = canvasRef.current;
    if (!source || !display) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 767px)").matches) {
      source.loop = true;
      void source.play().catch(() => undefined);
      return () => source.pause();
    }

    const frames: HTMLCanvasElement[] = [];
    let captureHandle = 0;
    let animationHandle = 0;
    let cancelled = false;
    let lastCaptured = -1;
    let captureEvery = 1 / 24;
    const maxFrames = 96;

    const capture = (_now: number, metadata: VideoFrameCallbackMetadata) => {
      if (cancelled) return;
      if (metadata.mediaTime - lastCaptured >= captureEvery && source.videoWidth) {
        const width = Math.min(960, source.videoWidth);
        const height = Math.round(width * source.videoHeight / source.videoWidth);
        const frame = document.createElement("canvas");
        frame.width = width;
        frame.height = height;
        frame.getContext("2d", { alpha: false })?.drawImage(source, 0, 0, width, height);
        frames.push(frame);
        lastCaptured = metadata.mediaTime;
        if (frames.length >= maxFrames) {
          for (let index = frames.length - 2; index >= 0; index -= 2) frames.splice(index, 1);
          captureEvery *= 2;
        }
      }
      if (!source.ended && source.requestVideoFrameCallback) captureHandle = source.requestVideoFrameCallback(capture);
    };

    const beginBoomerang = () => {
      if (cancelled || frames.length < 3) { source.loop = true; void source.play().catch(() => undefined); return; }
      const first = frames[0];
      display.width = first.width;
      display.height = first.height;
      const ctx = display.getContext("2d", { alpha: false });
      if (!ctx) return;
      let index = frames.length - 1;
      let direction = -1;
      let previous = 0;
      setCanvasReady(true);
      const draw = (time: number) => {
        if (cancelled) return;
        if (document.hidden || time - previous < 1000 / 24) { animationHandle = requestAnimationFrame(draw); return; }
        previous = time;
        ctx.drawImage(frames[index], 0, 0);
        index += direction;
        if (index <= 0) { index = 0; direction = 1; }
        if (index >= frames.length - 1) { index = frames.length - 1; direction = -1; }
        animationHandle = requestAnimationFrame(draw);
      };
      animationHandle = requestAnimationFrame(draw);
    };

    const onPlay = () => {
      if (source.requestVideoFrameCallback) captureHandle = source.requestVideoFrameCallback(capture);
      else source.loop = true;
    };
    const onVisibility = () => {
      if (!document.hidden && !source.ended) void source.play().catch(() => undefined);
      if (document.hidden) source.pause();
    };
    source.addEventListener("play", onPlay, { once: true });
    source.addEventListener("ended", beginBoomerang, { once: true });
    document.addEventListener("visibilitychange", onVisibility);
    void source.play().catch(() => { source.loop = true; });

    return () => {
      cancelled = true;
      if (captureHandle && source.cancelVideoFrameCallback) source.cancelVideoFrameCallback(captureHandle);
      cancelAnimationFrame(animationHandle);
      document.removeEventListener("visibilitychange", onVisibility);
      frames.length = 0;
    };
  }, [video]);

  return (
    <div className="hero-motion" aria-hidden="true">
      <img className="hero-poster" src={poster} alt="" />
      <video ref={videoRef} className={canvasReady ? "is-hidden" : ""} muted playsInline preload="auto" poster={poster}>
        <source src={video} type="video/mp4" />
      </video>
      <canvas ref={canvasRef} className={canvasReady ? "is-ready" : ""} />
      <div className="hero-kinetic" aria-hidden="true"><i /><i /><i /></div>
      <div className="hero-glow" />
      <div className="hero-wash" />
    </div>
  );
}

function moveCard(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--card-x", `${((event.clientX - rect.left) / rect.width * 100).toFixed(1)}%`);
  event.currentTarget.style.setProperty("--card-y", `${((event.clientY - rect.top) / rect.height * 100).toFixed(1)}%`);
  event.currentTarget.style.setProperty("--card-rx", `${(((event.clientY - rect.top) / rect.height - .5) * -2.1).toFixed(2)}deg`);
  event.currentTarget.style.setProperty("--card-ry", `${(((event.clientX - rect.left) / rect.width - .5) * 2.1).toFixed(2)}deg`);
}

function resetCard(event: React.PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--card-rx", "0deg");
  event.currentTarget.style.setProperty("--card-ry", "0deg");
}

export function TextLink({ children, href }: { children: ReactNode; href: string }) {
  return <a className="text-link" href={href}>{children}<ArrowLeft size={18} /></a>;
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <BrandLockup />
        <p className="display" dir="ltr">Less, Better.</p>
        <nav aria-label="پیمایش پایین صفحه">
          <a href="#identity">هویت بصری</a><a href="#campaigns">کمپین‌ها</a><a href="#products">محصولات</a>
          <a href="https://instagram.com/barwiix" target="_blank" rel="noreferrer">Instagram</a>
        </nav>
      </div>
      <div className="footer__bottom"><span>© {new Date().getFullYear()} KAI Coffee</span><span>هویت، محصول، تجربه.</span></div>
    </footer>
  );
}
