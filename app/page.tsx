"use client";

import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  GraduationCap,
  Heart,
  HeartPulse,
  Plane,
  Sparkles,
  Sprout,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useState, type FormEvent } from "react";

function createHandle(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function LandingScreen({ onBegin, onNameChange, started, name }: { onBegin: (name: string) => void; onNameChange: (name: string) => void; started: boolean; name: string }) {
  const [error, setError] = useState("");
  const handle = createHandle(name);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name to continue.");
      return;
    }
    setError("");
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
            <p className="eyebrow"><Sparkles size={14} strokeWidth={1.6} aria-hidden="true" /> A fresh page, written by you</p>
            <h1 id="landing-title">Make 2027 a year worth <em>remembering.</em></h1>
            <p className="supporting-copy">Create a personalized wallpaper that reflects your goals, dreams, and vision for 2027.</p>
            <p className="intention-line">Choose what matters. Set your intention. Make it your wallpaper.</p>
          </div>

          <form className="name-form" onSubmit={submit} noValidate>
            <label htmlFor="name">What should we call you?</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="given-name"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => {
                onNameChange(event.target.value);
                if (error) setError("");
              }}
              aria-describedby="handle-preview name-error"
              aria-invalid={Boolean(error)}
            />
            <div className={`handle-preview${handle ? "" : " is-placeholder"}`} id="handle-preview" aria-live="polite">
              <span className="handle-caption">YOUR PERSONAL HANDLE</span>
              <span>@{handle || "yourhandle"}</span>
            </div>
            <p className="form-error" id="name-error" role="alert">{error}</p>
            <button className="begin-button" type="submit">
              <span>Let&apos;s Begin</span><ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </form>

          <footer className="landing-footer"><span className="footer-dot" aria-hidden="true" />Free to create <span aria-hidden="true">·</span> No account needed</footer>
        </section>

        <aside className="preview-panel" aria-label="Wallpaper preview">
          <div className="preview-heading">
            <span>YOUR YEAR, IN VIEW</span>
            <span className="preview-index">01 <i /> 01</span>
          </div>
          <div className="phone-wrap">
            <div className="phone" aria-label="Dark motivation wallpaper preview">
              <div className="phone-island" aria-hidden="true" />
              <div className="wallpaper">
                <div className="wallpaper-grain" aria-hidden="true" />
                <div className="wallpaper-topline"><span>MY 2027 VISION</span><span className="wallpaper-star" aria-hidden="true">✳</span></div>
                <div className="wallpaper-quote">DISCIPLINE<br />TODAY.<br /><span>FREEDOM</span><br />TOMORROW.</div>
                <div className="wallpaper-year">2027</div>
                <div className={`wallpaper-handle${handle ? "" : " is-placeholder"}`} aria-live="polite">@{handle || "yourhandle"}</div>
              </div>
              <div className="phone-home" aria-hidden="true" />
            </div>
          </div>
          <p className="preview-caption">A daily reminder of the life you&apos;re building.</p>
          <div className="preview-corner" aria-hidden="true">N<span>.</span>N</div>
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
          <span className="step-progress-label">SELECTION STEPS <b>01 / 04</b></span>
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
            const isSelected = selected.includes(label);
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

export default function Home() {
  const [screen, setScreen] = useState<"landing" | "categories">("landing");
  const [name, setName] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [galleryReady, setGalleryReady] = useState(false);

  function toggleCategory(category: string) {
    setSelectedCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : current.length < 3 ? [...current, category] : current);
  }

  if (screen === "categories") {
    return (
      <div data-gallery-ready={galleryReady || undefined}>
        <CategoriesScreen
          selected={selectedCategories}
          onToggle={toggleCategory}
          onBack={() => setScreen("landing")}
          onContinue={() => setGalleryReady(true)}
        />
      </div>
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
