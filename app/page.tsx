"use client";

import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Camera,
  Check,
  Download,
  GraduationCap,
  Heart,
  HeartPulse,
  Flashlight,
  Laptop,
  Monitor,
  Plane,
  Ruler,
  Shuffle,
  Sparkles,
  Sprout,
  Smartphone,
  Tablet,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { toPng } from "html-to-image";

function createHandle(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function LandingScreen({ onBegin, onNameChange, started, name }: { onBegin: (name: string) => void; onNameChange: (name: string) => void; started: boolean; name: string }) {
  const handle = name.trim() ? createHandle(name) : "";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onBegin(name.trim());
  }

  return (
    <main className="landing-shell" data-started={started || undefined} data-person-name={name || undefined}>
      <div className="landing-grid">
        <section className="intro-panel" aria-labelledby="landing-title">
          <header className="brand-lockup">
            <span className="brand-name">NEW YEAR, NEW ME.</span>
            <span className="brand-rule" aria-hidden="true" />
            <span className="brand-edition">2027 EDITION</span>
          </header>

          <div className="intro-copy">
            <h1 id="landing-title">Make 2027 a year worth <em>remembering.</em></h1>
            <p className="supporting-copy">Create a personalized wallpaper that reflects your goals, dreams, and vision for 2027.</p>
          </div>

          <form className="name-form" onSubmit={submit} noValidate>
            <div className="name-label-row">
              <label htmlFor="name">What should we call you?</label>
            </div>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="given-name"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => {
                onNameChange(event.target.value);
              }}
            />
            {handle && <div className="handle-preview" id="handle-preview" aria-live="polite"><span className="handle-caption">YOUR PERSONAL HANDLE</span><span>@{handle}</span></div>}
            <button className="begin-button" type="submit">
              <span>Create</span><ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </form>

        </section>

        <aside className="preview-panel" aria-label="Wallpaper preview">
          <div className="phone-wrap">
          <div className="phone" aria-label="Minimalist wallpaper preview">
              <div className="phone-island" aria-hidden="true" />
              <div className="wallpaper landing-wallpaper">
                <div className="wallpaper-grain" aria-hidden="true" />
              <div className="wallpaper-topline"><span>MY 2027 VISION</span></div>
                <div className="wallpaper-quote">DISCIPLINE<br />TODAY.<br /><span>FREEDOM</span><br />TOMORROW.</div>
                <div className="wallpaper-year">2027</div>
                {handle && <div className="wallpaper-handle" aria-live="polite">@{handle}</div>}
              </div>
              <div className="phone-home" aria-hidden="true" />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

const categories: { label: string; icon: LucideIcon }[] = [
  { label: "Health", icon: HeartPulse },
  { label: "Career", icon: Briefcase },
  { label: "Money", icon: Wallet },
  { label: "Love", icon: Heart },
  { label: "Family", icon: Users },
  { label: "Study", icon: GraduationCap },
  { label: "Travel", icon: Plane },
  { label: "Growth", icon: Sprout },
];

type Quote = { text: string; author?: string };

const quoteLibrary: Record<string, Quote[]> = {
  Health: [
    { text: "SHOW UP FOR YOURSELF." },
    { text: "YOUR WELLBEING IS WORTH THE WORK." },
    { text: "SMALL HABITS. STRONG BODY." },
    { text: "TAKE CARE OF YOUR BODY. IT IS THE ONLY PLACE YOU HAVE TO LIVE.", author: "Jim Rohn" },
    { text: "HEALTH IS THE GREATEST POSSESSION.", author: "Lao Tzu" },
    { text: "NO PAIN, NO GAIN." },
    { text: "SUFFER NOW AND LIVE THE REST OF YOUR LIFE AS A CHAMPION.", author: "Muhammad Ali" },
  ],
  Career: [
    { text: "BUILD THE LIFE YOU KEEP DREAMING ABOUT." },
    { text: "DO WORK THAT MATTERS." },
    { text: "MAKE IT HAPPEN." },
    { text: "THE BEST WAY TO PREDICT THE FUTURE IS TO CREATE IT.", author: "Peter Drucker" },
    { text: "WHETHER YOU THINK YOU CAN OR YOU THINK YOU CAN'T, YOU'RE RIGHT.", author: "Henry Ford" },
    { text: "SEE YOU AT THE TOP.", author: "Zig Ziglar" },
    { text: "HARD WORK BEATS TALENT WHEN TALENT DOESN'T WORK HARD.", author: "Tim Notke" },
    { text: "WINNERS NEVER QUIT AND QUITTERS NEVER WIN.", author: "Vince Lombardi" },
  ],
  Money: [
    { text: "DISCIPLINE TODAY. FREEDOM TOMORROW." },
    { text: "SAVE FIRST. SPEND WISELY." },
    { text: "SPEND WHAT IS LEFT AFTER SAVING.", author: "Warren Buffett" },
    { text: "A PENNY SAVED IS A PENNY EARNED.", author: "Benjamin Franklin" },
    { text: "PRICE IS WHAT YOU PAY, VALUE IS WHAT YOU GET.", author: "Warren Buffett" },
    { text: "THE FIRST RULE OF COMPOUNDING: NEVER INTERRUPT IT UNNECESSARILY.", author: "Charlie Munger" },
    { text: "KNOW WHAT YOU OWN, AND KNOW WHY YOU OWN IT.", author: "Peter Lynch" },
    { text: "SEEK WEALTH, NOT MONEY OR STATUS.", author: "Naval Ravikant" },
  ],
  Love: [
    { text: "MAKE ROOM FOR WHAT MATTERS." },
    { text: "LOVE WELL. LIVE FULLY." },
    { text: "CHOOSE EACH OTHER, EVERY DAY." },
    { text: "WHERE THERE IS LOVE THERE IS LIFE.", author: "Mahatma Gandhi" },
    { text: "THE BEST THING TO HOLD ONTO IN LIFE IS EACH OTHER.", author: "Audrey Hepburn" },
    { text: "WHATEVER OUR SOULS ARE MADE OF, YOURS AND MINE ARE THE SAME.", author: "Emily Brontë" },
    { text: "GIVE LOVE THE ROOM TO GROW." },
  ],
  Family: [
    { text: "HOME IS WHERE YOUR PEOPLE ARE." },
    { text: "TIME TOGETHER IS THE REAL WEALTH." },
    { text: "BE PRESENT. THEY REMEMBER THAT." },
    { text: "FAMILY IS NOT AN IMPORTANT THING. IT'S EVERYTHING.", author: "Michael J. Fox" },
    { text: "TIME TOGETHER IS NEVER WASTED." },
    { text: "FAMILY MEANS NO ONE GETS LEFT BEHIND." },
    { text: "SHOW UP FOR YOUR PEOPLE." },
  ],
  Study: [
    { text: "EVERY DAY IS A CHANCE TO GROW." },
    { text: "STAY CURIOUS." },
    { text: "LEARN SOMETHING NEW TODAY." },
    { text: "EDUCATION IS THE MOST POWERFUL WEAPON TO CHANGE THE WORLD.", author: "Nelson Mandela" },
    { text: "LEARN AS IF YOU WERE TO LIVE FOREVER.", author: "Mahatma Gandhi" },
    { text: "THE MORE THAT YOU READ, THE MORE THINGS YOU WILL KNOW.", author: "Dr. Seuss" },
    { text: "EDUCATION IS THE PASSPORT TO THE FUTURE.", author: "Malcolm X" },
  ],
  Travel: [
    { text: "THE WORLD IS WIDER THAN YOUR ROUTINE." },
    { text: "COLLECT MOMENTS, NOT THINGS." },
    { text: "GO SEE IT FOR YOURSELF." },
    { text: "NOT ALL THOSE WHO WANDER ARE LOST.", author: "J.R.R. Tolkien" },
    { text: "SEE MORE. WORRY LESS." },
    { text: "THE WORLD IS A BOOK, AND THOSE WHO DO NOT TRAVEL READ ONLY ONE PAGE.", author: "Saint Augustine" },
    { text: "THE BEST STORIES BEGIN OUTSIDE." },
  ],
  Growth: [
    { text: "BECOME WHO YOU ARE MEANT TO BE." },
    { text: "ONE PERCENT BETTER EVERY DAY." },
    { text: "MAKE IT EASY TO START." },
    { text: "YOU FALL TO THE LEVEL OF YOUR SYSTEMS.", author: "James Clear" },
    { text: "SMALL STEPS, EVERY DAY." },
    { text: "WHAT DOESN'T KILL YOU MAKES YOU STRONGER.", author: "Friedrich Nietzsche" },
    { text: "IT ALWAYS SEEMS IMPOSSIBLE UNTIL IT'S DONE.", author: "Nelson Mandela" },
    { text: "THE BEST TIME TO PLANT A TREE WAS 20 YEARS AGO. THE SECOND BEST TIME IS NOW." },
  ],
};

type WallpaperStyle = "Minimalist" | "Cinematic" | "Goals Checklist";
type MinimalistTheme = "Light" | "Dark";
type ChecklistTheme = "Light" | "Dark";
type BackgroundGenre = "Nature" | "City" | "Gym" | "Workspace" | "Abstract" | "Travel" | "Upload";
type BackgroundOption = { id: string; genre: BackgroundGenre; label: string; type: "photo" | "css" | "upload"; src: string };

const wallpaperStyles: WallpaperStyle[] = ["Minimalist", "Cinematic", "Goals Checklist"];
const backgrounds: BackgroundOption[] = [
  { id: "ocean-dawn", genre: "Nature", label: "Ocean Dawn", type: "photo", src: "/wallpapers/ocean-dawn.jpg" },
  { id: "misty-forest", genre: "Nature", label: "Misty Forest", type: "photo", src: "/wallpapers/misty-forest.jpg" },
  { id: "mountain-lake", genre: "Nature", label: "Mountain Lake", type: "photo", src: "/wallpapers/mountain-lake.jpg" },
  { id: "desert-dunes", genre: "Nature", label: "Desert Dunes", type: "photo", src: "/wallpapers/desert-dunes.jpg" },
  { id: "city-skyline-night", genre: "City", label: "City Skyline Night", type: "photo", src: "/wallpapers/city-skyline-night.jpg" },
  { id: "modern-architecture", genre: "City", label: "Modern Architecture", type: "photo", src: "/wallpapers/modern-architecture.jpg" },
  { id: "tokyo-street-night", genre: "City", label: "City Night Motion", type: "photo", src: "/wallpapers/tokyo-street-night.jpg" },
  { id: "bridge-fog", genre: "City", label: "Bridge Fog", type: "photo", src: "/wallpapers/bridge-fog.jpg" },
  { id: "dark-dumbbells", genre: "Gym", label: "Dark Weights", type: "photo", src: "/wallpapers/dark-dumbbells.jpg" },
  { id: "sunrise-running", genre: "Gym", label: "Sunrise Running", type: "photo", src: "/wallpapers/sunrise-running.jpg" },
  { id: "yoga-silhouette", genre: "Gym", label: "Yoga Silhouette", type: "photo", src: "/wallpapers/yoga-silhouette.jpg" },
  { id: "boxing-gym", genre: "Gym", label: "Boxing Gym", type: "photo", src: "/wallpapers/boxing-gym.jpg" },
  { id: "minimal-desk", genre: "Workspace", label: "Minimal Desk", type: "photo", src: "/wallpapers/minimal-desk.jpg" },
  { id: "laptop-coffee", genre: "Workspace", label: "Laptop & Coffee", type: "photo", src: "/wallpapers/laptop-coffee.jpg" },
  { id: "desk-plant", genre: "Workspace", label: "Desk Plant", type: "photo", src: "/wallpapers/desk-plant.jpg" },
  { id: "notebook-flatlay", genre: "Workspace", label: "Notebook Flatlay", type: "photo", src: "/wallpapers/notebook-flatlay.jpg" },
  { id: "gradient-waves", genre: "Abstract", label: "Gradient Waves", type: "photo", src: "/wallpapers/gradient-waves.jpg" },
  { id: "marble-texture", genre: "Abstract", label: "Marble Texture", type: "photo", src: "/wallpapers/marble-texture.jpg" },
  { id: "geometric-shadows", genre: "Abstract", label: "Geometric Shadows", type: "photo", src: "/wallpapers/geometric-shadows.jpg" },
  { id: "neon-gradient", genre: "Abstract", label: "Neon Gradient", type: "photo", src: "/wallpapers/neon-gradient.jpg" },
  { id: "airplane-window", genre: "Travel", label: "Airplane Window", type: "photo", src: "/wallpapers/airplane-window.jpg" },
  { id: "tropical-beach", genre: "Travel", label: "Tropical Beach Aerial", type: "photo", src: "/wallpapers/tropical-beach.jpg" },
  { id: "mountain-road", genre: "Travel", label: "Mountain Road", type: "photo", src: "/wallpapers/mountain-road.jpg" },
  { id: "hot-air-balloons", genre: "Travel", label: "Hot Air Balloons", type: "photo", src: "/wallpapers/hot-air-balloons.jpg" },
  { id: "abstract-waves", genre: "Abstract", label: "Abstract Waves", type: "css", src: "radial-gradient(ellipse at 15% 72%, #e4572e 0 18%, transparent 18.5%), radial-gradient(ellipse at 78% 25%, #e4572e 0 16%, transparent 16.5%), linear-gradient(145deg, #20263a, #39415e 58%, #20263a)" },
  { id: "abstract-arches", genre: "Abstract", label: "Abstract Arches", type: "css", src: "repeating-radial-gradient(ellipse at 50% 100%, transparent 0 9%, #c9a227 9.4% 9.8%, transparent 10.2% 18%), linear-gradient(160deg, #dce6f2, #b8c6da)" },
  { id: "dot-grid", genre: "Abstract", label: "Dot Grid", type: "css", src: "radial-gradient(#5b6478 1px, transparent 1.2px), linear-gradient(#f7f8fa, #dce6f2)" },
  { id: "line-grid", genre: "Abstract", label: "Line Grid", type: "css", src: "linear-gradient(90deg, rgb(32 38 58 / 18%) 1px, transparent 1px), linear-gradient(rgb(32 38 58 / 18%) 1px, transparent 1px), linear-gradient(#f7f8fa, #dce6f2)" },
  { id: "dawn-gradient", genre: "Abstract", label: "Dawn Gradient", type: "css", src: "linear-gradient(155deg, #20263a 0%, #783b48 54%, #c98b53 100%)" },
  { id: "midnight-gradient", genre: "Abstract", label: "Midnight Gradient", type: "css", src: "linear-gradient(145deg, #111827 0%, #20263a 54%, #424d70 100%)" },
];

type ResolutionPreset = { id: string; width: number; height: number; icon: LucideIcon };

const resolutionPresets: ResolutionPreset[] = [
  { id: "android", width: 1080, height: 2400, icon: Smartphone },
  { id: "iphone", width: 1290, height: 2796, icon: Smartphone },
  { id: "ipad", width: 2048, height: 2732, icon: Tablet },
  { id: "mac", width: 2560, height: 1600, icon: Laptop },
  { id: "imac", width: 4480, height: 2520, icon: Monitor },
  { id: "full-hd", width: 1920, height: 1080, icon: Monitor },
  { id: "windows", width: 2560, height: 1440, icon: Monitor },
  { id: "4k", width: 3840, height: 2160, icon: Monitor },
];

function ResolutionScreen({
  selectedPresetId,
  onPresetChange,
  customSelected,
  onCustomSelect,
  customWidth,
  customHeight,
  onCustomWidthChange,
  onCustomHeightChange,
  onBack,
  onContinue,
}: {
  selectedPresetId: string;
  onPresetChange: (id: string) => void;
  customSelected: boolean;
  onCustomSelect: () => void;
  customWidth: string;
  customHeight: string;
  onCustomWidthChange: (value: string) => void;
  onCustomHeightChange: (value: string) => void;
  onBack: () => void;
  onContinue: (width: number, height: number) => void;
}) {
  const parsedWidth = Number(customWidth);
  const parsedHeight = Number(customHeight);
  const validCustomSize = Number.isInteger(parsedWidth) && Number.isInteger(parsedHeight)
    && parsedWidth >= 320 && parsedWidth <= 4000 && parsedHeight >= 320 && parsedHeight <= 4000;
  const selectedPreset = resolutionPresets.find((preset) => preset.id === selectedPresetId) ?? resolutionPresets[0];
  const outputWidth = customSelected ? parsedWidth : selectedPreset.width;
  const outputHeight = customSelected ? parsedHeight : selectedPreset.height;
  return (
    <main className="device-shell">
      <div className="device-content">
        <button className="back-button" type="button" onClick={onBack}>
          <ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" /> Back
        </button>

        <div className="step-progress" role="progressbar" aria-label="Selection steps" aria-valuemin={1} aria-valuemax={4} aria-valuenow={3} aria-valuetext="Step 3 of 4">
          <span className="step-progress-label">Steps <b>3/4</b></span>
          <div className="step-progress-track" aria-hidden="true">
            <span className="is-complete" /><span className="is-complete" /><span className="is-current" /><span />
          </div>
        </div>

        <section className="device-intro" aria-labelledby="resolution-title">
          <p className="eyebrow"><Sparkles size={14} strokeWidth={1.6} aria-hidden="true" /> STEP 03 · YOUR SCREEN</p>
          <h1 id="resolution-title">Made for your screen.</h1>
          <p className="supporting-copy">Pick a resolution so your wallpaper fits perfectly.</p>
        </section>

        <div className="resolution-grid" role="group" aria-label="Resolution presets">
          {resolutionPresets.map((preset) => {
            const isSelected = !customSelected && selectedPresetId === preset.id;
            const Icon = preset.icon;
            return (
              <button className={`resolution-card${isSelected ? " is-selected" : ""}`} type="button" key={preset.id} aria-label={`${preset.width} by ${preset.height} pixels`} aria-pressed={isSelected} onClick={() => onPresetChange(preset.id)}>
                <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                <span className="resolution-card-copy"><span>{preset.width} × {preset.height}</span></span>
                <span className="device-check" aria-hidden="true"><Check size={13} strokeWidth={2.6} /></span>
              </button>
            );
          })}
        </div>

        <section className="custom-device-section" aria-label="Custom resolution">
          <button className={`resolution-card custom-resolution-card${customSelected ? " is-selected" : ""}`} type="button" aria-pressed={customSelected} onClick={onCustomSelect}>
            <Ruler size={20} strokeWidth={1.7} aria-hidden="true" />
            <span className="resolution-card-copy"><span>Custom</span></span>
            <span className="device-check" aria-hidden="true"><Check size={13} strokeWidth={2.6} /></span>
          </button>

          {customSelected && (
            <div className="custom-size-fields">
              <div className="custom-size-field">
                <label htmlFor="custom-width">Width (px)</label>
                <input id="custom-width" type="number" min="320" max="4000" step="1" inputMode="numeric" value={customWidth} onChange={(event) => onCustomWidthChange(event.target.value)} aria-invalid={!validCustomSize} aria-describedby="custom-size-error" />
              </div>
              <span className="dimension-separator" aria-hidden="true">×</span>
              <div className="custom-size-field">
                <label htmlFor="custom-height">Height (px)</label>
                <input id="custom-height" type="number" min="320" max="4000" step="1" inputMode="numeric" value={customHeight} onChange={(event) => onCustomHeightChange(event.target.value)} aria-invalid={!validCustomSize} aria-describedby="custom-size-error" />
              </div>
              <p className="custom-size-error" id="custom-size-error" role="status">{validCustomSize ? " " : "Enter a width and height from 320 to 4,000 px."}</p>
            </div>
          )}
        </section>

        <div className="device-footer">
          <p className="device-summary">Your wallpaper: <strong>{customSelected && !validCustomSize ? "Enter a valid custom size" : `${outputWidth} × ${outputHeight} px PNG`}</strong></p>
          <button className="begin-button continue-button" type="button" disabled={customSelected && !validCustomSize} onClick={() => onContinue(outputWidth, outputHeight)}>
            <span>Continue</span><ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}

const uploadFilters = ["Original", "Vivid", "Warm", "Mono", "Navy Duotone", "Coral Duotone"] as const;
type UploadFilter = typeof uploadFilters[number];
type ImagePosition = { x: number; y: number };

function filterCss(filter: UploadFilter) {
  const filters: Record<UploadFilter, string> = {
    Original: "",
    Vivid: "saturate(1.45) contrast(1.06)",
    Warm: "sepia(.22) saturate(1.18)",
    Mono: "grayscale(1)",
    "Navy Duotone": "grayscale(.55) sepia(.15) hue-rotate(180deg) saturate(.75)",
    "Coral Duotone": "grayscale(.6) sepia(.78) hue-rotate(335deg) saturate(1.25)",
  };
  return filters[filter];
}

function preloadWallpaperImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    if (!src.startsWith("blob:") && !src.startsWith("data:")) image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Wallpaper background could not be loaded."));
    image.src = src;
    if (image.complete && image.naturalWidth > 0) resolve(image);
  });
}

async function inlineWallpaperImagesForExport(node: HTMLElement): Promise<() => void> {
  const swaps: Array<{ image: HTMLImageElement; originalSrc: string | null }> = [];

  try {
    for (const image of Array.from(node.querySelectorAll<HTMLImageElement>(".wallpaper-background-image"))) {
      const originalSrc = image.getAttribute("src");
      if (!originalSrc) continue;

      const loadedImage = await preloadWallpaperImage(image.currentSrc || image.src);
      await loadedImage.decode();

      const canvas = document.createElement("canvas");
      canvas.width = loadedImage.naturalWidth;
      canvas.height = loadedImage.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Wallpaper background could not be prepared for export.");
      context.drawImage(loadedImage, 0, 0);

      const dataUrl = canvas.toDataURL("image/png");
      if (!dataUrl.startsWith("data:image/png;base64,")) {
        throw new Error("Wallpaper background could not be converted for export.");
      }

      swaps.push({ image, originalSrc });
      image.src = dataUrl;
      await image.decode();
    }
  } catch (error) {
    for (const { image, originalSrc } of swaps) {
      if (originalSrc) image.setAttribute("src", originalSrc);
      else image.removeAttribute("src");
    }
    throw error;
  }

  return () => {
    for (const { image, originalSrc } of swaps) {
      if (originalSrc) image.setAttribute("src", originalSrc);
      else image.removeAttribute("src");
    }
  };
}

function cloneWallpaperForExport(source: HTMLElement, width: number, height: number): { stage: HTMLDivElement; wallpaper: HTMLElement } {
  const stage = document.createElement("div");
  stage.className = "export-stage";
  stage.setAttribute("aria-hidden", "true");

  const canvas = document.createElement("div");
  canvas.className = "export-wallpaper";
  Object.assign(canvas.style, {
    width: `${width}px`,
    height: `${height}px`,
    containerName: "wallpaper-preview",
    containerType: "size",
  });

  const clone = source.cloneNode(true) as HTMLElement;
  canvas.appendChild(clone);
  stage.appendChild(canvas);
  document.body.appendChild(stage);
  return { stage, wallpaper: clone };
}

function WallpaperPreview({ style, scene, quote, categories: selectedCategories, handle, minimalistTheme, checklistTheme, dim, blur, zoom, position, uploadFilter }: {
  style: WallpaperStyle;
  scene: BackgroundOption | null;
  quote: Quote;
  categories: string[];
  handle: string;
  minimalistTheme: MinimalistTheme;
  checklistTheme: ChecklistTheme;
  dim: number;
  blur: number;
  zoom: number;
  position: ImagePosition;
  uploadFilter: UploadFilter;
}) {
  const words = quote.text.split(" ");
  const accentIndex = Math.max(0, words.length - 2);
  const quoteContent = words.map((word, index) => (
    <span className={index === accentIndex ? "wallpaper-accent-word" : undefined} key={`${word}-${index}`}>{word}{index < words.length - 1 ? " " : ""}</span>
  ));
  const headline = style === "Goals Checklist" ? "MY 2027 GOALS" : "MY 2027 VISION";
  const themeClass = style === "Minimalist" ? ` minimal-${minimalistTheme.toLowerCase()}` : "";
  const checklistThemeClass = style === "Goals Checklist" ? ` checklist-${checklistTheme.toLowerCase()}` : "";
  const sceneClass = scene ? ` background-${scene.id}` : "";
  const wallpaperClass = `wallpaper-art wallpaper-${style.toLowerCase().replace(/ /g, "-")}${themeClass}${checklistThemeClass}${sceneClass}`;
  const maxQuoteSize = style === "Goals Checklist" ? 5 : style === "Cinematic" ? 6 : 6;
  const quoteScale = style === "Goals Checklist" ? 190 : quote.author ? 190 : 210;
  const quoteFontSize = `${Math.min(maxQuoteSize, quoteScale / Math.max(quote.text.length, 1))}cqi`;
  const categoryLine = selectedCategories.join(" · ");
  const categoryFontSize = `${Math.min(4.8, 110 / Math.max(categoryLine.length, 1))}cqi`;
  const treatment = style === "Minimalist"
    ? minimalistTheme === "Light" ? "rgb(247 248 250 / 88%)" : "rgb(32 38 58 / 88%)"
    : style === "Cinematic"
      ? "linear-gradient(180deg, transparent 0%, transparent 40%, rgb(32 38 58 / 22%) 54%, rgb(32 38 58 / 70%) 76%, rgb(32 38 58 / 62%) 100%)"
      : "transparent";
  const source = scene?.type === "css" ? scene.src : "none";
  const isPhoto = scene?.type === "photo" || scene?.type === "upload";
  const uploadFilterCss = scene?.type === "upload" ? filterCss(uploadFilter) : "none";
  const photoFilter = isPhoto
    ? `${scene?.type === "upload" ? uploadFilterCss : "saturate(.88)"} brightness(${1 - dim / 100}) blur(${blur}px)`.trim()
    : "none";
  const wallpaperVars = {
    "--wallpaper-image": source,
    "--wallpaper-treatment": treatment,
    "--photo-filter": photoFilter,
    "--photo-position": `${position.x}% ${position.y}%`,
    "--photo-size": "cover",
    "--photo-zoom": scene?.type === "upload" ? String(zoom / 100) : "1",
    "--quote-fit-size": quoteFontSize,
    "--category-fit-size": categoryFontSize,
  } as CSSProperties;
  const author = quote.author && <div className="art-author">— {quote.author}</div>;

  return (
    <div className={`${wallpaperClass}${scene ? " has-background" : ""}`} style={wallpaperVars}>
      {isPhoto && scene && <img className="wallpaper-background-image" src={scene.src} crossOrigin={scene.type === "photo" ? "anonymous" : undefined} alt="" draggable={false} aria-hidden="true" style={{ objectPosition: `${position.x}% ${position.y}%`, transform: `scale(${zoom / 100})`, filter: photoFilter }} />}
      <div className={`art-composition${style === "Goals Checklist" ? " art-checklist" : ""}`}>
        <div className="art-headline">{headline}</div>
        {style === "Cinematic" && (
          <div className="art-categories" aria-label={`Selected categories: ${selectedCategories.join(", ")}`}>
            {selectedCategories.map((category, index) => <span key={category}>{category}{index < selectedCategories.length - 1 && <i aria-hidden="true"> · </i>}</span>)}
          </div>
        )}
        {style === "Goals Checklist" && (
          <div className="art-category-list">{selectedCategories.map((category) => <div className="art-category" key={category}><i aria-hidden="true" /><span>{category}</span></div>)}</div>
        )}
        <div className="art-quote">{quoteContent}</div>
        {author}
        <div className="art-year">2027</div>
        {handle && <div className="art-handle">@{handle}</div>}
      </div>
    </div>
  );
}

function UploadCropper({ scene, zoom, position, onPositionChange, onSelect, selected }: { scene: BackgroundOption; zoom: number; position: ImagePosition; onPositionChange: (position: ImagePosition) => void; onSelect: () => void; selected: boolean }) {
  const dragStart = useRef<{ pointerId: number; x: number; y: number; position: ImagePosition } | null>(null);

  function movePosition(deltaX: number, deltaY: number, width: number, height: number) {
    onPositionChange({
      x: Math.max(0, Math.min(100, position.x - deltaX / width * 100)),
      y: Math.max(0, Math.min(100, position.y - deltaY / height * 100)),
    });
  }

  return (
    <div
      className="upload-crop-preview"
      role="button"
      aria-pressed={selected}
      aria-label="Use uploaded photo. Drag to position it or use arrow keys for fine adjustment"
      tabIndex={0}
      onClick={onSelect}
      style={{ backgroundPosition: `${position.x}% ${position.y}%` }}
      onPointerDown={(event) => {
        dragStart.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, position };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const start = dragStart.current;
        if (!start || start.pointerId !== event.pointerId) return;
        const rect = event.currentTarget.getBoundingClientRect();
        onPositionChange({
          x: Math.max(0, Math.min(100, start.position.x - (event.clientX - start.x) / rect.width * 100)),
          y: Math.max(0, Math.min(100, start.position.y - (event.clientY - start.y) / rect.height * 100)),
        });
      }}
      onPointerUp={() => { dragStart.current = null; }}
      onPointerCancel={() => { dragStart.current = null; }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
          return;
        }
        const amount = event.shiftKey ? 5 : 1;
        if (event.key === "ArrowLeft") movePosition(amount, 0, 100, 100);
        else if (event.key === "ArrowRight") movePosition(-amount, 0, 100, 100);
        else if (event.key === "ArrowUp") movePosition(0, amount, 100, 100);
        else if (event.key === "ArrowDown") movePosition(0, -amount, 100, 100);
        else return;
        event.preventDefault();
      }}
    ><img src={scene.src} alt="" draggable={false} style={{ objectPosition: `${position.x}% ${position.y}%`, transform: `scale(${zoom / 100})` }} /></div>
  );
}

function GalleryScreen({
  selectedCategories,
  handle,
  selectedStyle,
  onStyleChange,
  minimalistTheme,
  onMinimalistThemeChange,
  checklistTheme,
  onChecklistThemeChange,
  scene,
  onSceneChange,
  uploadedBackground,
  onUpload,
  backgroundFilter,
  onBackgroundFilterChange,
  quote,
  onShuffle,
  dim,
  blur,
  zoom,
  position,
  uploadFilter,
  onDimChange,
  onBlurChange,
  onZoomChange,
  onPositionChange,
  onUploadFilterChange,
  onBack,
  onContinue,
}: {
  selectedCategories: string[];
  handle: string;
  selectedStyle: WallpaperStyle;
  onStyleChange: (style: WallpaperStyle) => void;
  minimalistTheme: MinimalistTheme;
  onMinimalistThemeChange: (theme: MinimalistTheme) => void;
  checklistTheme: ChecklistTheme;
  onChecklistThemeChange: (theme: ChecklistTheme) => void;
  scene: BackgroundOption | null;
  onSceneChange: (scene: BackgroundOption | null) => void;
  uploadedBackground: BackgroundOption | null;
  onUpload: (file: File) => void;
  backgroundFilter: "All" | BackgroundGenre;
  onBackgroundFilterChange: (genre: "All" | BackgroundGenre) => void;
  quote: Quote;
  onShuffle: () => void;
  dim: number;
  blur: number;
  zoom: number;
  position: ImagePosition;
  uploadFilter: UploadFilter;
  onDimChange: (value: number) => void;
  onBlurChange: (value: number) => void;
  onZoomChange: (value: number) => void;
  onPositionChange: (position: ImagePosition) => void;
  onUploadFilterChange: (filter: UploadFilter) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  const genres: ("All" | BackgroundGenre)[] = ["All", "Nature", "City", "Gym", "Workspace", "Abstract", "Travel", "Upload"];
  const backgroundOptions = backgrounds;
  const visibleBackgrounds = backgroundFilter === "All" ? backgroundOptions : backgroundOptions.filter((option) => option.genre === backgroundFilter);
  const showPhotoControls = scene?.type === "photo" || scene?.type === "upload";

  return (
    <main className="gallery-shell">
      <div className="gallery-content">
        <button className="back-button" type="button" onClick={onBack}><ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" /> Back</button>
        <div className="step-progress" role="progressbar" aria-label="Selection steps" aria-valuemin={1} aria-valuemax={4} aria-valuenow={2} aria-valuetext="Step 2 of 4">
          <span className="step-progress-label">Steps <b>2/4</b></span>
          <div className="step-progress-track" aria-hidden="true"><span className="is-complete" /><span className="is-current" /><span /><span /></div>
        </div>

        <section className="gallery-intro" aria-labelledby="gallery-title">
          <p className="eyebrow"><Sparkles size={14} strokeWidth={1.6} aria-hidden="true" /> STEP 02 · YOUR STYLE</p>
          <h1 id="gallery-title">Choose your style.</h1>
          <p className="supporting-copy">Three ways to carry your 2027 vision.</p>
        </section>

        <div className="gallery-quote-control">
          <div><span className="quote-category-label">YOUR QUOTE</span><p className="gallery-quote-text">{quote.text}</p></div>
          <button className="shuffle-button" type="button" onClick={onShuffle} aria-label="Shuffle quote"><Shuffle size={17} strokeWidth={1.8} aria-hidden="true" /></button>
        </div>

        <div className="wallpaper-grid" aria-label="Wallpaper styles">
          {wallpaperStyles.map((style) => {
            const isSelected = style === selectedStyle;
            return (
              <button className={`wallpaper-card${isSelected ? " is-selected" : ""}`} type="button" key={style} aria-pressed={isSelected} onClick={() => onStyleChange(style)}>
                <span className="wallpaper-card-preview"><WallpaperPreview style={style} scene={scene} quote={quote} categories={selectedCategories} handle={handle} minimalistTheme={minimalistTheme} checklistTheme={checklistTheme} dim={dim} blur={blur} zoom={zoom} position={position} uploadFilter={uploadFilter} /></span>
                <span className="wallpaper-style-name">{style}</span>
                <span className="wallpaper-card-check" aria-hidden="true"><Check size={13} strokeWidth={2.6} /></span>
              </button>
            );
          })}
        </div>

        {selectedStyle === "Minimalist" && (
          <div className="theme-toggle-row" role="group" aria-label="Minimalist color theme">
            <span>MINIMALIST</span>
            {(["Light", "Dark"] as MinimalistTheme[]).map((theme) => <button className={`background-tab${minimalistTheme === theme ? " is-active" : ""}`} type="button" key={theme} aria-pressed={minimalistTheme === theme} onClick={() => onMinimalistThemeChange(theme)}>{theme}</button>)}
          </div>
        )}
        {selectedStyle === "Goals Checklist" && (
          <div className="theme-toggle-row" role="group" aria-label="Goals Checklist color theme">
            <span>GOALS CHECKLIST</span>
            {(["Light", "Dark"] as ChecklistTheme[]).map((theme) => <button className={`background-tab${checklistTheme === theme ? " is-active" : ""}`} type="button" key={theme} aria-pressed={checklistTheme === theme} onClick={() => onChecklistThemeChange(theme)}>{theme}</button>)}
          </div>
        )}

        <section className="scene-picker" aria-label="Choose a wallpaper background">
          <h2>BACKGROUND</h2>
          <div className="background-tabs" role="group" aria-label="Background genres">
            {genres.map((genre) => <button className={`background-tab${backgroundFilter === genre ? " is-active" : ""}`} type="button" key={genre} aria-pressed={backgroundFilter === genre} onClick={() => onBackgroundFilterChange(genre)}>{genre}</button>)}
          </div>
          {backgroundFilter === "Upload" && (
            <div className="upload-control">
              <div className="upload-pick-row">
                <label className="upload-button">Upload photo<input type="file" accept="image/*" onChange={(event) => { const file = event.currentTarget.files?.[0]; if (file) onUpload(file); event.currentTarget.value = ""; }} /></label>
                {uploadedBackground && <UploadCropper scene={uploadedBackground} zoom={zoom} position={position} selected={scene?.id === uploadedBackground.id} onSelect={() => onSceneChange(uploadedBackground)} onPositionChange={onPositionChange} />}
              </div>
              <p>Your photo never leaves your device.</p>
            </div>
          )}
          <div className="scene-list">
            <button className={`scene-option solid-option${scene === null ? " is-selected" : ""}`} type="button" aria-pressed={scene === null} onClick={() => onSceneChange(null)}><span className="scene-thumbnail solid-thumbnail" aria-hidden="true" /><span>Solid</span></button>
            {visibleBackgrounds.map((option) => (
              <button className={`scene-option${scene?.id === option.id ? " is-selected" : ""}`} type="button" key={option.id} aria-pressed={scene?.id === option.id} onClick={() => onSceneChange(option)}>
                <span className={`scene-thumbnail${option.type === "css" ? ` background-${option.id}` : ""}`} style={{ backgroundImage: option.type === "css" ? option.src : `url("${option.src}")` }} aria-hidden="true" />
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </section>

        {showPhotoControls && (
          <section className={`photo-controls${scene?.type === "upload" ? " is-upload" : ""}`} aria-label="Photo adjustments">
            {scene?.type === "upload" && <label className="range-control">Zoom <input type="range" min="100" max="250" value={zoom} onChange={(event) => onZoomChange(Number(event.target.value))} /><span>{zoom}%</span></label>}
            <label className="range-control">Dim <input type="range" min="0" max="80" value={dim} onChange={(event) => onDimChange(Number(event.target.value))} /><span>{dim}%</span></label>
            <label className="range-control">Blur <input type="range" min="0" max="8" value={blur} onChange={(event) => onBlurChange(Number(event.target.value))} /><span>{blur}px</span></label>
            {scene?.type === "upload" && <div className="filter-presets" role="group" aria-label="Photo filter">
              {uploadFilters.map((filter) => <button className={`background-tab${uploadFilter === filter ? " is-active" : ""}`} type="button" key={filter} aria-pressed={uploadFilter === filter} onClick={() => onUploadFilterChange(filter)}>{filter}</button>)}
            </div>}
          </section>
        )}

        <div className="gallery-actions"><button className="begin-button continue-button" type="button" onClick={onContinue}><span>Continue</span><ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" /></button></div>
      </div>
    </main>
  );
}

function CategoriesScreen({
  selected,
  onToggle,
  onBack,
  onContinue,
}: {
  selected: string[];
  onToggle: (category: string) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  const [showLimitHint, setShowLimitHint] = useState(false);

  function toggleCategory(category: string) {
    const isSelected = selected.includes(category);
    if (!isSelected && selected.length === 3) {
      setShowLimitHint(true);
      return;
    }
    setShowLimitHint(false);
    onToggle(category);
  }

  return (
    <main className="categories-shell">
      <div className="categories-content">
        <button className="back-button" type="button" onClick={onBack}>
          <ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" /> Back
        </button>

        <div className="step-progress" role="progressbar" aria-label="Selection steps" aria-valuemin={1} aria-valuemax={4} aria-valuenow={1} aria-valuetext="Step 1 of 4">
          <span className="step-progress-label">Steps <b>1/4</b></span>
          <div className="step-progress-track" aria-hidden="true">
            <span className="is-current" /><span /><span /><span />
          </div>
        </div>

        <section className="categories-intro" aria-labelledby="categories-title">
          <p className="eyebrow"><Sparkles size={14} strokeWidth={1.6} aria-hidden="true" /> STEP 01 · YOUR PRIORITIES</p>
          <h1 id="categories-title">What matters to you in 2027?</h1>
          <p className="supporting-copy">Choose up to 3 areas you want to focus on.</p>
        </section>

        <div className="category-grid" aria-label="Life categories">
          {categories.map(({ label, icon: Icon }) => {
            const selectedIndex = selected.indexOf(label);
            const isSelected = selectedIndex !== -1;
            return (
              <button
                className={`category-card${isSelected ? " is-selected" : ""}`}
                type="button"
                key={label}
                aria-pressed={isSelected}
                onClick={() => toggleCategory(label)}
              >
                <span className="category-icon"><Icon size={22} strokeWidth={1.65} aria-hidden="true" /></span>
                <span className="category-label">{label}</span>
                <span className="category-order" aria-hidden="true">{isSelected ? selectedIndex + 1 : ""}</span>
                <span className="category-check" aria-hidden="true"><Check size={13} strokeWidth={2.6} /></span>
              </button>
            );
          })}
        </div>

        <div className="category-actions">
          <div className="selection-status">
            <span className="selection-count">{selected.length} of 3 selected</span>
            <span className="selection-hint" aria-live="polite">{showLimitHint ? "You can choose up to 3." : " "}</span>
          </div>
          <button className="begin-button continue-button" type="button" disabled={selected.length === 0} onClick={onContinue}>
            <span>Continue</span><ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
}

function PreviewOSChrome({ kind }: { kind: string }) {
  if (kind === "android" || kind === "iphone") {
    return (
      <div className={`device-os-chrome os-phone os-${kind}`} role="img" aria-label={`${kind} lockscreen preview`}>
        {kind === "android" && <div className="os-date">FRIDAY, JANUARY 1</div>}
        {kind === "iphone" && <div className="os-date">FRIDAY, JANUARY 1</div>}
        <div className="os-clock">9:41</div>
        <div className="os-shortcuts"><span aria-label="Flashlight"><Flashlight size={15} strokeWidth={1.7} aria-hidden="true" /></span><span aria-label="Camera"><Camera size={15} strokeWidth={1.7} aria-hidden="true" /></span></div>
        <i className="os-gesture" aria-hidden="true" />
      </div>
    );
  }
  if (kind === "ipad") {
    return <div className="device-os-chrome os-ipad" role="img" aria-label="iPad screen preview"><div className="os-ipad-time">Friday, January 1 <span>9:41</span></div><div className="os-dock"><i /><i /><i /><i /><b /></div></div>;
  }
  if (kind === "mac" || kind === "imac") {
    return <div className={`device-os-chrome os-desktop os-${kind}`} role="img" aria-label={`${kind} screen preview`}><div className="os-menu"><b>●</b><span>Finder</span><span>File</span><span>Edit</span><span>View</span><span>Window</span><span>Help</span><i /> <small>Fri Jan 1&nbsp; 9:41 AM</small></div><div className="os-dock"><i /><i /><i /><i /><i /><b /></div></div>;
  }
  if (kind === "windows") {
    return <div className="device-os-chrome os-windows" role="img" aria-label="Windows screen preview"><div className="os-taskbar"><div className="os-windows-icons"><i /><i /><i /><i /></div><span>9:41 AM<br />1/1/2027</span></div></div>;
  }
  return null;
}

function PreviewDownloadScreen({
  selected,
  resolution,
  handle,
  minimalistTheme,
  checklistTheme,
  dim,
  blur,
  zoom,
  position,
  uploadFilter,
  onBack,
  onChangeDesign,
  onCreateAnother,
}: {
  selected: { style: WallpaperStyle; scene: BackgroundOption | null; quote: Quote; categories: string[] };
  resolution: { id: string; width: number; height: number };
  handle: string;
  minimalistTheme: MinimalistTheme;
  checklistTheme: ChecklistTheme;
  dim: number;
  blur: number;
  zoom: number;
  position: ImagePosition;
  uploadFilter: UploadFilter;
  onBack: () => void;
  onChangeDesign: () => void;
  onCreateAnother: () => void;
}) {
  const [showLockscreen, setShowLockscreen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");
  const isPortrait = resolution.height >= resolution.width;
  const isPhone = resolution.id === "android" || resolution.id === "iphone";
  const hasOSChrome = isPhone || ["ipad", "mac", "imac", "windows"].includes(resolution.id);
  const frameKind = resolution.id === "android" ? "android"
    : resolution.id === "iphone" ? "iphone"
      : resolution.id === "ipad" ? "ipad"
        : resolution.id === "mac" ? "mac"
          : resolution.id === "imac" ? "imac"
          : resolution.id === "windows" ? "windows"
      : resolution.id === "4k" || resolution.id === "full-hd" ? "monitor" : "custom";
  const wallpaperHandle = handle;
  const artProps = {
    style: selected.style,
    scene: selected.scene,
    quote: selected.quote,
    categories: selected.categories,
    handle: wallpaperHandle,
    minimalistTheme,
    checklistTheme,
    dim,
    blur,
    zoom,
    position,
    uploadFilter,
  };

  async function downloadWallpaper() {
    const previewWallpaper = document.querySelector<HTMLElement>(".final-preview-layout .device-screen > .wallpaper-art");
    if (!previewWallpaper || isDownloading) return;
    setDownloadError("");
    setIsDownloading(true);
    let restoreBackgroundImages = () => {};
    let exportStage: HTMLDivElement | null = null;
    try {
      const clone = cloneWallpaperForExport(previewWallpaper, resolution.width, resolution.height);
      exportStage = clone.stage;
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      restoreBackgroundImages = await inlineWallpaperImagesForExport(clone.wallpaper);
      await document.fonts.ready;
      const dataUrl = await toPng(clone.wallpaper, {
        width: resolution.width,
        height: resolution.height,
        canvasWidth: resolution.width,
        canvasHeight: resolution.height,
        pixelRatio: 1,
        cacheBust: false,
      });
      const anchor = document.createElement("a");
      anchor.download = `new-year-new-me-2027-${resolution.width}x${resolution.height}.png`;
      anchor.href = dataUrl;
      anchor.click();
    } catch {
      setDownloadError(selected.scene?.type === "photo" || selected.scene?.type === "upload"
        ? "We couldn’t prepare this background for export. Please try another background or upload a different photo."
        : "We couldn’t create your wallpaper. Please try again.");
    } finally {
      restoreBackgroundImages();
      exportStage?.remove();
      setIsDownloading(false);
    }
  }

  return (
    <main className="device-shell final-shell">
      <div className="device-content final-content">
        <button className="back-button" type="button" onClick={onBack}><ArrowLeft size={17} strokeWidth={1.8} aria-hidden="true" /> Back</button>
        <div className="step-progress" role="progressbar" aria-label="Selection steps" aria-valuemin={1} aria-valuemax={4} aria-valuenow={4} aria-valuetext="Step 4 of 4">
          <span className="step-progress-label">Steps <b>4/4</b></span>
          <div className="step-progress-track" aria-hidden="true"><span className="is-complete" /><span className="is-complete" /><span className="is-complete" /><span className="is-current" /></div>
        </div>
        <section className="device-intro" aria-labelledby="final-title">
          <p className="eyebrow"><Sparkles size={14} strokeWidth={1.6} aria-hidden="true" /> STEP 04 · YOUR WALLPAPER</p>
          <h1 id="final-title">Your 2027, ready.</h1>
          <p className="supporting-copy">Preview it, check the lockscreen, then download.</p>
        </section>

        <div className={`final-preview-layout${isPortrait ? " is-portrait" : " is-landscape"}`}>
          <div className="final-preview-column">
            <div className={`device-frame device-frame-${frameKind}`}>
              <div className="device-screen" style={{ aspectRatio: `${resolution.width} / ${resolution.height}` }}>
                <WallpaperPreview {...artProps} />
                {frameKind === "android" && <span className="device-punch-hole" aria-hidden="true" />}
                {frameKind === "iphone" && <span className="device-dynamic-island" aria-hidden="true" />}
                {frameKind === "mac" && <span className="device-notch" aria-hidden="true" />}
                {hasOSChrome && showLockscreen && <PreviewOSChrome kind={frameKind} />}
            </div>
              {frameKind === "ipad" && <span className="device-camera-ipad" aria-hidden="true" />}
              {(frameKind === "mac" || frameKind === "windows") && <div className={`device-base device-base-${frameKind}`} aria-hidden="true"><i /></div>}
              {frameKind === "imac" && <div className="device-chin" aria-hidden="true" />}
              {(frameKind === "monitor" || frameKind === "imac") && <div className={`device-stand${frameKind === "imac" ? " device-stand-imac" : ""}`} aria-hidden="true"><i /></div>}
            </div>
            {hasOSChrome && <label className="lockscreen-toggle"><input type="checkbox" checked={showLockscreen} onChange={(event) => setShowLockscreen(event.target.checked)} /><span>{isPhone ? "Preview as lockscreen" : "Preview with OS chrome"}</span></label>}
            <div className="final-actions">
            <p className="download-error" role="status" aria-live="polite">{downloadError || " "}</p>
            <button className="begin-button download-button" type="button" onClick={downloadWallpaper} disabled={isDownloading}>
              <span>{isDownloading ? "Preparing wallpaper…" : "Download Wallpaper"}</span><Download size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <div className="final-links"><button className="text-button change-design-button" type="button" onClick={onChangeDesign}>Change Design</button><button className="text-button create-another-button" type="button" onClick={onCreateAnother}>Create Another</button></div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<"landing" | "categories" | "gallery" | "resolution" | "preview">("landing");
  const [name, setName] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<WallpaperStyle>("Minimalist");
  const [minimalistTheme, setMinimalistTheme] = useState<MinimalistTheme>("Light");
  const [checklistTheme, setChecklistTheme] = useState<ChecklistTheme>("Light");
  const [selectedScene, setSelectedScene] = useState<BackgroundOption | null>(null);
  const [uploadedBackground, setUploadedBackground] = useState<BackgroundOption | null>(null);
  const [dim, setDim] = useState(18);
  const [blur, setBlur] = useState(0);
  const [zoom, setZoom] = useState(125);
  const [position, setPosition] = useState<ImagePosition>({ x: 50, y: 50 });
  const [uploadFilter, setUploadFilter] = useState<UploadFilter>("Original");
  const [backgroundFilter, setBackgroundFilter] = useState<"All" | BackgroundGenre>("All");
  const [backgroundChosen, setBackgroundChosen] = useState(false);
  const [quoteIndexes, setQuoteIndexes] = useState<Record<string, number>>({});
  const [finalStepReady, setFinalStepReady] = useState(false);
  const [wallpaperSelection, setWallpaperSelection] = useState<{ style: WallpaperStyle; scene: BackgroundOption | null; quote: Quote; categories: string[] } | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState("android");
  const [customSelected, setCustomSelected] = useState(false);
  const [customWidth, setCustomWidth] = useState("");
  const [customHeight, setCustomHeight] = useState("");
  const [resolutionChoice, setResolutionChoice] = useState<{ id: string; width: number; height: number } | null>(null);

  useEffect(() => {
    return () => {
      if (uploadedBackground?.src.startsWith("blob:")) URL.revokeObjectURL(uploadedBackground.src);
    };
  }, [uploadedBackground]);

  const primaryCategory = selectedCategories[0] ?? "Health";
  useEffect(() => {
    setQuoteIndexes((current) => current[primaryCategory] === 0 ? current : { ...current, [primaryCategory]: 0 });
  }, [primaryCategory]);

  function handleUpload(file: File) {
    if (!file.type.startsWith("image/")) return;
    const uploaded: BackgroundOption = { id: "uploaded-photo", genre: "Upload", label: file.name, type: "upload", src: URL.createObjectURL(file) };
    setUploadedBackground(uploaded);
    setSelectedScene(uploaded);
    setBackgroundFilter("Upload");
    setBackgroundChosen(true);
    setZoom(125);
    setPosition({ x: 50, y: 50 });
  }

  function toggleCategory(category: string) {
    setSelectedCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : current.length < 3 ? [...current, category] : current);
  }

  if (screen === "categories") {
    return (
      <div>
        <CategoriesScreen
          selected={selectedCategories}
          onToggle={toggleCategory}
          onBack={() => setScreen("landing")}
          onContinue={() => setScreen("gallery")}
        />
      </div>
    );
  }

  if (screen === "gallery") {
    const categoryQuotes = quoteLibrary[primaryCategory] ?? quoteLibrary.Health;
    const quote = categoryQuotes[quoteIndexes[primaryCategory] ?? 0];

    return (
      <div
        data-device-ready={finalStepReady || undefined}
        data-selected-style={wallpaperSelection?.style}
        data-selected-scene={wallpaperSelection?.scene?.label}
        data-selected-quote={wallpaperSelection?.quote.text}
        data-selected-categories={wallpaperSelection?.categories.join(",")}
      >
        <GalleryScreen
          selectedCategories={selectedCategories}
          handle={name.trim() ? createHandle(name) : ""}
          selectedStyle={selectedStyle}
          onStyleChange={(style) => {
            if (style === "Cinematic" && !backgroundChosen) {
              setSelectedScene(backgrounds[0]);
              setBackgroundChosen(true);
            }
            setSelectedStyle(style);
            const defaults: Record<WallpaperStyle, { dim: number; blur: number }> = {
              Minimalist: { dim: 8, blur: 0 },
              Cinematic: { dim: 28, blur: 0 },
              "Goals Checklist": { dim: 14, blur: 0 },
            };
            setDim(defaults[style].dim);
            setBlur(defaults[style].blur);
          }}
          minimalistTheme={minimalistTheme}
          onMinimalistThemeChange={setMinimalistTheme}
          checklistTheme={checklistTheme}
          onChecklistThemeChange={setChecklistTheme}
          scene={selectedScene}
          onSceneChange={(scene) => { setSelectedScene(scene); setBackgroundChosen(true); }}
          uploadedBackground={uploadedBackground}
          onUpload={handleUpload}
          backgroundFilter={backgroundFilter}
          onBackgroundFilterChange={setBackgroundFilter}
          dim={dim}
          blur={blur}
          zoom={zoom}
          position={position}
          uploadFilter={uploadFilter}
          onDimChange={setDim}
          onBlurChange={setBlur}
          onZoomChange={setZoom}
          onPositionChange={setPosition}
          onUploadFilterChange={setUploadFilter}
          quote={quote}
          onShuffle={() => setQuoteIndexes((current) => ({ ...current, [primaryCategory]: ((current[primaryCategory] ?? 0) + 1) % categoryQuotes.length }))}
          onBack={() => setScreen("categories")}
          onContinue={() => {
            setWallpaperSelection({ style: selectedStyle, scene: selectedScene, quote, categories: [...selectedCategories] });
            setScreen("resolution");
          }}
        />
      </div>
    );
  }

  if (screen === "resolution") {
    return (
      <div
        data-final-step-ready={finalStepReady || undefined}
        data-resolution-id={resolutionChoice?.id}
        data-resolution-width={resolutionChoice?.width}
        data-resolution-height={resolutionChoice?.height}
      >
        <ResolutionScreen
          selectedPresetId={selectedPresetId}
          onPresetChange={(id) => { setSelectedPresetId(id); setCustomSelected(false); }}
          customSelected={customSelected}
          onCustomSelect={() => setCustomSelected(true)}
          customWidth={customWidth}
          customHeight={customHeight}
          onCustomWidthChange={setCustomWidth}
          onCustomHeightChange={setCustomHeight}
          onBack={() => setScreen("gallery")}
          onContinue={(width, height) => {
            setResolutionChoice({ id: customSelected ? "custom" : selectedPresetId, width, height });
            setFinalStepReady(true);
            setScreen("preview");
          }}
        />
      </div>
    );
  }

  if (screen === "preview" && wallpaperSelection && resolutionChoice) {
    return (
      <PreviewDownloadScreen
        selected={wallpaperSelection}
        resolution={resolutionChoice}
        handle={name.trim() ? createHandle(name) : ""}
        minimalistTheme={minimalistTheme}
        checklistTheme={checklistTheme}
        dim={dim}
        blur={blur}
        zoom={zoom}
        position={position}
        uploadFilter={uploadFilter}
        onBack={() => setScreen("resolution")}
        onChangeDesign={() => setScreen("gallery")}
        onCreateAnother={() => {
          setName("");
          setSelectedCategories([]);
          setSelectedStyle("Minimalist");
          setMinimalistTheme("Light");
          setChecklistTheme("Light");
          setSelectedScene(null);
          setBackgroundChosen(false);
          setBackgroundFilter("All");
          setQuoteIndexes({});
          setFinalStepReady(false);
          setWallpaperSelection(null);
          setSelectedPresetId("android");
          setCustomSelected(false);
          setCustomWidth("");
          setCustomHeight("");
          setResolutionChoice(null);
          setUploadedBackground(null);
          setDim(18);
          setBlur(0);
          setZoom(125);
          setPosition({ x: 50, y: 50 });
          setUploadFilter("Original");
          setScreen("landing");
        }}
      />
    );
  }

  return (
    <LandingScreen
      name={name}
      started={screen !== "landing"}
      onNameChange={setName}
      onBegin={(nextName) => { setName(nextName); setScreen("categories"); }}
    />
  );
}
