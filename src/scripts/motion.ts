// Site-wide motion layer. Everything here is progressive enhancement:
// - The inline script in Base.astro adds `html.motion` only when JS runs AND the visitor
//   hasn't asked for reduced motion. Without that class, every element renders in its final state.
// - [data-reveal]      → gets `.is-in` once it scrolls into view (CSS in global.css does the animation).
// - [data-stagger]     → its direct children get --i (0,1,2…) so CSS can delay each one.
// - [data-read]        → text is split into words that light up as the block scrolls through the viewport.

const root = document.documentElement;

if (root.classList.contains("motion")) {
  // Stagger indexes
  document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) => {
    Array.from(parent.children).forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(i)));
  });

  // Reveal on scroll
  const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    targets.forEach((t) => io.observe(t));
  } else {
    targets.forEach((t) => t.classList.add("is-in"));
  }

  // Scroll-linked "reading" highlight
  const reads = Array.from(document.querySelectorAll<HTMLElement>("[data-read]"));
  const groups = reads.map((el) => {
    const text = el.textContent ?? "";
    el.setAttribute("aria-label", text.trim());
    el.textContent = "";
    const words = text.split(/(\s+)/).map((w) => {
      if (/^\s+$/.test(w)) return document.createTextNode(w);
      const s = document.createElement("span");
      s.className = "read-word";
      s.setAttribute("aria-hidden", "true");
      s.textContent = w;
      return s;
    });
    words.forEach((n) => el.appendChild(n));
    return { el, words: words.filter((n): n is HTMLSpanElement => n instanceof HTMLSpanElement) };
  });

  if (groups.length) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      for (const g of groups) {
        const r = g.el.getBoundingClientRect();
        // 0 when the block's top hits 85% of the viewport, 1 when its bottom reaches 45%.
        const start = vh * 0.85;
        const end = vh * 0.45;
        const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
        const lit = Math.round(p * g.words.length);
        g.words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  // Header: add a shadow once the page has scrolled
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (header) {
    const set = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", set, { passive: true });
    set();
  }
}
