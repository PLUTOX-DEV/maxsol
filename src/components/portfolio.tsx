import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { chapters, crafts, needs, ticker, TG_URL, workKinds, works, X_URL, type Need, type WorkKind } from "@/lib/morgan";

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add("in");
    if (!("IntersectionObserver" in window)) {
      show();
      return;
    }
    // Any visible pixel is enough. A 0.16 ratio never fires on a section
    // taller than the screen, which left the archive invisible on phones.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          show();
          io.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const move = (event: PointerEvent) => {
      el.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      const target = event.target;
      const hot =
        target instanceof Element && Boolean(target.closest("a, button, input, textarea"));
      el.classList.toggle("hot", hot);
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return <div ref={ref} className="cursor-ring" aria-hidden="true" />;
}

function WorkArchive() {
  const ref = useReveal<HTMLElement>();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [kind, setKind] = useState<WorkKind>("All");
  const [id, setId] = useState(works[0].id);
  const [viewer, setViewer] = useState(false);
  const filtered = useMemo(
    () => works.filter((item) => kind === "All" || item.kind === kind),
    [kind],
  );
  const current = filtered.find((item) => item.id === id) ?? filtered[0];

  const step = (dir: number) => {
    const index = filtered.findIndex((item) => item.id === current.id);
    const next = filtered[(index + dir + filtered.length) % filtered.length];
    if (next) setId(next.id);
  };

  const openPiece = (pieceId: string) => {
    setId(pieceId);
    setViewer(true);
    document.documentElement.style.overflow = "hidden";
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (viewer && !dialog.open) dialog.showModal();
  }, [viewer]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!dialogRef.current?.open) return;
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const index = filtered.findIndex((item) => item.id === current.id);
      const dir = event.key === "ArrowRight" ? 1 : -1;
      const next = filtered[(index + dir + filtered.length) % filtered.length];
      if (next) setId(next.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered, current.id]);

  return (
    <section id="work" className="section reveal" ref={ref}>
      <div className="section-head">
        <p className="section-index">03 — Prompt archive</p>
        <h2>Past work. It started as a prompt.</h2>
        <p className="deck">
          Fourteen AI prompts, kept as pictures. Codex cards, campaign stills, figures, and one
          short film — each pushed until it held.
        </p>
      </div>
      <div className="pills archive-filters" role="group" aria-label="Filter past work">
        {workKinds.map((item) => (
          <button
            key={item}
            className="pill"
            type="button"
            data-on={item === kind}
            aria-pressed={item === kind}
            onClick={() => setKind(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="wall">
        {filtered.map((item, index) => (
          <button
            key={item.id}
            className="wall-card"
            type="button"
            data-span={item.span ?? "tile"}
            data-fit={item.fit ?? "cover"}
            onClick={() => openPiece(item.id)}
          >
            <img
              src={item.src}
              alt={item.alt}
              width={900}
              height={1200}
              loading={index < 2 ? "eager" : "lazy"}
            />
            <span className="wall-cap">
              <span>
                {item.kind} · {item.index}
                {item.video ? " · Play" : ""}
              </span>
              <strong>{item.title}</strong>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label={current.title}
        onClose={() => {
          setViewer(false);
          document.documentElement.style.overflow = "";
        }}
      >
        <div className="viewer-bar">
          <p>
            {current.index} — {current.title}
          </p>
          <div className="viewer-actions">
            <button className="ghost-btn" type="button" onClick={() => step(-1)}>
              Prev
            </button>
            <button className="ghost-btn" type="button" onClick={() => step(1)}>
              Next
            </button>
            <button className="icon-btn" type="button" aria-label="Close" onClick={() => dialogRef.current?.close()}>
              <X size={18} />
            </button>
          </div>
        </div>
        {viewer && current.video ? (
          <video className="viewer-video" controls playsInline autoPlay poster={current.src}>
            <source src={current.video} type="video/mp4" />
          </video>
        ) : null}
        {viewer && !current.video ? <img src={current.src} alt={current.alt} /> : null}
        <p className="viewer-line">{current.line}</p>
      </dialog>
    </section>
  );
}

export function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [chapterId, setChapterId] = useState<(typeof chapters)[number]["id"]>("academy");
  const [need, setNeed] = useState<Need>("Community");
  const [project, setProject] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");
  const craftRef = useReveal<HTMLElement>();
  const chapterRef = useReveal<HTMLElement>();
  const briefRef = useReveal<HTMLElement>();
  const quoteRef = useReveal<HTMLElement>();

  const chapter = chapters.find((item) => item.id === chapterId) ?? chapters[0];

  const brief = useMemo(() => {
    const lines = [
      `Morgan — collab`,
      `Project: ${project.trim() || "untitled"}`,
      `Need: ${need}`,
      note.trim() ? `Note: ${note.trim()}` : "Note: let's talk scope.",
    ];
    return lines.join("\n");
  }, [need, note, project]);

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - root.clientHeight;
      const progress = max > 0 ? root.scrollTop / max : 0;
      root.style.setProperty("--scroll", String(progress));
      setScrolled(root.scrollTop > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id: string) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(`${brief}\n\n${X_URL}`);
      setStatus("Brief copied. Paste it in the chat.");
    } catch {
      setStatus("Copy blocked in this view — the brief is on screen. Screenshot it or select it.");
    }
  };

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Cursor />

      <header className={scrolled ? "nav-bar scrolled" : "nav-bar"}>
        <button className="brand-lockup" type="button" onClick={() => go("top")}>
          <img className="brand-mark" src="/media/portrait.jpg" alt="" width={400} height={400} />
          <span className="brand-name">MORGAN</span>
        </button>
        <nav className="nav-links" aria-label="Primary">
          <a href="#craft" onClick={(event) => { event.preventDefault(); go("craft"); }}>
            Craft
          </a>
          <a href="#chapters" onClick={(event) => { event.preventDefault(); go("chapters"); }}>
            Chapters
          </a>
          <a href="#still" onClick={(event) => { event.preventDefault(); go("still"); }}>
            Still
          </a>
          <a href="#work" onClick={(event) => { event.preventDefault(); go("work"); }}>
            Work
          </a>
          <a href="#brief" onClick={(event) => { event.preventDefault(); go("brief"); }}>
            Collab
          </a>
        </nav>
        <div className="nav-actions">
          <a className="ghost-btn" href={X_URL} target="_blank" rel="noreferrer">
            X
          </a>
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-expanded={menu}
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((open) => !open)}
          >
            {menu ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <div className={menu ? "menu open" : "menu"} aria-hidden={!menu}>
        <button className="icon-btn menu-close" type="button" aria-label="Close menu" onClick={() => setMenu(false)}>
          <X size={18} />
        </button>
        <button className="menu-link" type="button" onClick={() => go("craft")}>
          Craft
        </button>
        <button className="menu-link" type="button" onClick={() => go("chapters")}>
          Chapters
        </button>
        <button className="menu-link" type="button" onClick={() => go("still")}>
          Still
        </button>
        <button className="menu-link" type="button" onClick={() => go("work")}>
          Work
        </button>
        <button className="menu-link" type="button" onClick={() => go("brief")}>
          Collab
        </button>
        <a className="menu-link" href={TG_URL} target="_blank" rel="noreferrer">
          Telegram
        </a>
      </div>

      <main id="top">
        <section className="hero" aria-label="Intro"
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
            event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
          }}
        >
          <div className="hero-spot" aria-hidden="true" />
          <div className="pool" aria-hidden="true" />
          <div>
            <p className="kicker">
              <span className="pulse" aria-hidden="true" />
              Open for collabs
            </p>
            <h1 className="wordmark">
              {"MORGAN".split("").map((letter, index) => (
                <span key={letter} className="letter" style={{ animationDelay: `${80 + index * 70}ms` }}>
                  {letter}
                </span>
              ))}
              <span className="sheen" aria-hidden="true" />
            </h1>
            <p className="lede">
              Alpha Academy owner. KOL. Community builder. I turn attention into a room people
              stay in — narrative, Telegram, and a voice that does not sound like a brief.
            </p>
            <div className="cta-row">
              <a className="solid-btn" href={TG_URL} target="_blank" rel="noreferrer">
                Shadow Syndicate
              </a>
              <a className="ghost-btn" href="#brief" onClick={(event) => { event.preventDefault(); go("brief"); }}>
                Draft a collab
              </a>
            </div>
            <p className="meta-row">
              <span>KOL</span>
              <span>Community</span>
              <span>Entering DeFi</span>
              <span>Prompt engineer</span>
            </p>
          </div>
          <div>
            <div className="pfp-stage">
              <svg className="orbit" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="48.5" />
              </svg>
              <img
                className="pfp"
                src="/media/portrait.jpg"
                alt="Morgan in a black leather jacket, studio portrait"
                width={400}
                height={400}
              />
            </div>
            <p className="orbit-note">Fig. 01 — leather, light, no noise</p>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((copy) => (
              <div className="ticker-group" key={copy}>
                {ticker.map((item) => (
                  <span key={`${copy}-${item}`}>
                  {item}
                  <span className="dot" />
                </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="craft" className="section reveal" ref={craftRef}>
          <div className="section-head">
            <p className="section-index">01 — What I do in the space</p>
            <h2>Four ways the work actually moves.</h2>
          </div>
          <div className="craft-grid">
            {crafts.map((craft) => (
              <article className="craft-card" key={craft.id}>
                <div className="craft-top">
                  <span>{craft.index}</span>
                  <span>MORGAN</span>
                </div>
                <h3>{craft.title}</h3>
                <p>{craft.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="chapters" className="section reveal" ref={chapterRef}>
          <div className="section-head">
            <p className="section-index">02 — Chapters</p>
            <h2>The rooms, the house, the field.</h2>
          </div>
          <div className="chapters">
            <div className="chapter-list" role="tablist" aria-label="Chapters">
              {chapters.map((item) => (
                <button
                  key={item.id}
                  className="chapter-tab"
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={item.id === chapter.id}
                  aria-controls="chapter-panel"
                  onClick={() => setChapterId(item.id)}
                >
                  <span>{item.index}</span>
                  <strong>{item.title}</strong>
                  <span>{item.role}</span>
                </button>
              ))}
            </div>
            <article
              className="chapter-panel"
              key={chapter.id}
              id="chapter-panel"
              role="tabpanel"
              aria-labelledby={`tab-${chapter.id}`}
            >
              <span className="ghost-index" aria-hidden="true">{chapter.index}</span>
              <p className="role-tag">{chapter.role}</p>
              <h3>{chapter.title}</h3>
              <p className="lede flush">{chapter.summary}</p>
              <ul className="points">
                {chapter.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section id="still" className="banner-wrap reveal" ref={quoteRef}>
          <div className="banner-frame">
            <img
              className="banner-still"
              src="/media/banner.jpg"
              alt="Campaign still: MORGAN in white light, figure against concrete"
              width={1500}
              height={502}
            />
          </div>
          <div className="banner-cap">
            <span>Campaign still</span>
            <span>Black. Leather. One name.</span>
          </div>
          <blockquote className="quote">
            <p>“It’s been a while, but I’m back. Time to build again.”</p>
            <footer>Morgan · on the timeline</footer>
          </blockquote>
        </section>

        <WorkArchive />

        <section id="brief" className="section reveal" ref={briefRef}>
          <div className="section-head">
            <p className="section-index">04 — Collab</p>
            <h2>Tell me the project. I’ll meet you in the room.</h2>
          </div>
          <div className="brief-grid">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void copyBrief();
              }}
            >
              <label className="field-label" htmlFor="project">
                Project
              </label>
              <input
                id="project"
                className="field"
                value={project}
                placeholder="Name it"
                maxLength={80}
                onChange={(event) => setProject(event.target.value)}
              />
              <p className="field-label">Need</p>
              <div className="pills" role="group" aria-label="What you need">
                {needs.map((item) => (
                  <button
                    key={item}
                    className="pill"
                    type="button"
                    data-on={item === need}
                    aria-pressed={item === need}
                    onClick={() => setNeed(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <label className="field-label" htmlFor="note">
                One line
              </label>
              <textarea
                id="note"
                className="field"
                rows={3}
                value={note}
                maxLength={240}
                placeholder="What should move this week?"
                onChange={(event) => setNote(event.target.value)}
              />
              <div className="form-actions">
                <button className="solid-btn" type="submit">
                  Copy brief
                </button>
                <a className="ghost-btn" href={TG_URL} target="_blank" rel="noreferrer">
                  Open Telegram
                </a>
                <a
                  className="ghost-btn"
                  href={`https://x.com/intent/post?text=${encodeURIComponent(`@Morgan_marvi\n${brief}`)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Post on X
                </a>
              </div>
              <p className="copied" role="status">{status}</p>
            </form>
            <div className="wire" aria-live="polite">
              <p className="role-tag">Live wire</p>
              <pre>{brief}</pre>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>MORGAN · Alpha Academy</span>
        <span>Narratives, not financial advice.</span>
        <a href={X_URL} target="_blank" rel="noreferrer">
          @Morgan_marvi
        </a>
      </footer>
    </>
  );
}
