import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import hero from "@/assets/hero.jpg";
import books from "@/assets/books.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Folio Nocturne — A Book Club for Night Readers" },
      { name: "description", content: "Candlelit salons, rare editions and one extraordinary book a month. Join Folio Nocturne." },
      { property: "og:title", content: "Folio Nocturne — A Book Club for Night Readers" },
      { property: "og:description", content: "Candlelit salons, rare editions and one extraordinary book a month." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMBERS = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 0.73) % 9,
  dur: 9 + ((i * 13) % 8),
  size: 2 + (i % 3),
  dx: ((i % 7) - 3) * 24,
}));

function Logo() {
  return (
    <svg viewBox="0 0 64 64" className="size-6" aria-hidden>
      <path d="M14 20c7-3 13-2 18 2v26c-5-4-11-5-18-2zM50 20c-7-3-13-2-18 2v26c5-4 11-5 18-2z" className="fill-gold" />
    </svg>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setOn(true), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

function Hero() {
  const [p, setP] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const line1 = ["Stories", "that", "glow"];
  const line2 = ["long", "after", "midnight"];
  return (
    <section
      className="relative h-[100svh] min-h-[720px] overflow-hidden bg-background"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setP({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
    >
      <div
        className="absolute inset-x-0 -bottom-[4%] h-[62%] transition-transform duration-700 ease-out will-change-transform"
        style={{ transform: `translate3d(${p.x * -30}px, ${p.y * -16 + scroll * 0.25}px, 0) scale(1.08)` }}
      >
        <img src={hero} alt="An open book glowing with golden light amid cobalt ink clouds" fetchPriority="high" className="size-full object-cover object-bottom" />
        <div className="absolute inset-0 bg-linear-to-b from-background via-transparent to-transparent" />
      </div>
      <div
        className="pointer-events-none absolute left-1/2 top-[72%] size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/25 blur-[120px] animate-breathe"
        style={{ marginLeft: p.x * 60 }}
      />
      <div className="pointer-events-none absolute inset-0">
        {EMBERS.map((e, i) => (
          <span
            key={i}
            className="absolute bottom-[18%] rounded-full bg-gold animate-drift shadow-[0_0_8px_var(--gold)]"
            style={{ left: `${e.left}%`, width: e.size, height: e.size, animationDelay: `${e.delay}s`, animationDuration: `${e.dur}s`, "--dx": `${e.dx}px` } as CSSProperties}
          />
        ))}
      </div>

      <div
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pt-[14vh] text-center"
        style={{ transform: `translate3d(${p.x * 10}px, ${p.y * 6 - scroll * 0.15}px, 0)`, opacity: Math.max(0, 1 - scroll / 500) }}
      >
        <p className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-gold" /> Season VII · The Gothic Revival
        </p>
        <h1 className="font-serif text-5xl font-light leading-[0.95] tracking-tight text-foreground sm:text-7xl lg:text-[6.5rem]">
          {[line1, line2].map((line, li) => (
            <span key={li} className="block">
              {line.map((w, wi) => (
                <span key={w} className="inline-block overflow-hidden pb-2 align-bottom">
                  <span
                    className={`inline-block animate-rise px-[0.12em] ${li === 1 && wi === 2 ? "italic text-gold" : ""}`}
                    style={{ animationDelay: `${0.15 + (li * 3 + wi) * 0.09}s` }}
                  >
                    {w}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="animate-fade-up mt-6 max-w-md text-base text-muted-foreground [animation-delay:.9s]">
          One extraordinary book a month, a hand-bound edition at your door, and candlelit salons with readers who stay up too late.
        </p>
        <div className="animate-fade-up mt-9 flex gap-3 [animation-delay:1.05s]">
          <a href="#join" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:shadow-[0_0_40px_var(--gold)]">
            Start reading
          </a>
          <a href="#shelf" className="rounded-full border border-foreground/30 px-6 py-3 text-sm text-foreground backdrop-blur-sm transition hover:border-gold hover:text-gold">
            This month's book
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-6 z-10 hidden text-xs uppercase tracking-[0.25em] text-muted-foreground md:block">Est. 2019 · Edinburgh</div>
      <div className="absolute bottom-8 right-6 z-10 hidden text-xs uppercase tracking-[0.25em] text-muted-foreground md:block">4,812 night readers</div>
    </section>
  );
}

function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "border-b border-border bg-background/70 backdrop-blur-xl" : ""}`}>
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-5 md:grid-cols-3">
        <a href="#" className="flex items-center gap-2 text-foreground">
          <Logo /> <span className="font-serif text-lg">Folio Nocturne</span>
        </a>
        <nav className="hidden justify-center gap-8 text-sm text-muted-foreground md:flex">
          {[["Shelf", "#shelf"], ["Salons", "#salons"], ["Membership", "#join"], ["Journal", "#journal"]].map(([l, h]) => (
            <a key={l} href={h} className="transition hover:text-foreground">{l}</a>
          ))}
        </nav>
        <div className="flex justify-end gap-2">
          <a href="#join" className="hidden rounded-full border border-border px-4 py-2 text-sm text-foreground transition hover:border-foreground sm:inline-block">Sign in</a>
          <a href="#join" className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Join the club</a>
        </div>
      </div>
    </header>
  );
}

const MARQUEE = ["Shirley Jackson", "Mary Shelley", "Kazuo Ishiguro", "Susanna Clarke", "Bram Stoker", "Donna Tartt", "Carmen Maria Machado", "Daphne du Maurier"];

const SHELF = [
  { m: "December", t: "The Haunting of Hill House", a: "Shirley Jackson", tone: "bg-ink" },
  { m: "January", t: "Piranesi", a: "Susanna Clarke", tone: "bg-gold" },
  { m: "February", t: "Rebecca", a: "Daphne du Maurier", tone: "bg-destructive" },
  { m: "March", t: "The Secret History", a: "Donna Tartt", tone: "bg-secondary" },
];

function Shelf() {
  return (
    <section id="shelf" className="mx-auto max-w-7xl px-6 py-32">
      <Reveal className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-gold">The Season Shelf</p>
          <h2 className="mt-4 max-w-xl font-serif text-4xl font-light leading-tight md:text-6xl">Four books. Four long, <em className="text-gold">beautiful</em> nights.</h2>
        </div>
        <p className="max-w-sm text-muted-foreground">Every title arrives as a numbered, cloth-bound edition with a reader's companion, pressed bookmark and a letter from our curator.</p>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SHELF.map((b, i) => (
          <Reveal key={b.t} className="[transition-delay:var(--d)]">
            <article style={{ "--d": `${i * 100}ms` } as CSSProperties} className="group cursor-pointer [perspective:1000px]">
              <div className={`relative aspect-[2/3] overflow-hidden rounded-r-xl rounded-l-sm ${b.tone} shadow-2xl transition-transform duration-700 group-hover:[transform:rotateY(-14deg)_translateX(6px)]`}>
                <div className="absolute inset-y-0 left-0 w-3 bg-linear-to-r from-background/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-6 text-primary">
                  <span className="text-xs uppercase tracking-[0.25em] opacity-80 mix-blend-difference">No. {String(i + 25).padStart(3, "0")}</span>
                  <div className="mix-blend-difference">
                    <h3 className="font-serif text-3xl leading-tight">{b.t}</h3>
                    <p className="mt-2 text-sm opacity-80">{b.a}</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">{b.m}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Salons() {
  return (
    <section id="salons" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-32 lg:grid-cols-2">
        <Reveal>
          <img src={books} alt="Clothbound books beside a lit candle" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
        </Reveal>
        <Reveal>
          <p className="text-xs uppercase tracking-[0.25em] text-gold">The Salons</p>
          <h2 className="mt-4 font-serif text-4xl font-light leading-tight md:text-6xl">Read alone. <br />Talk <em className="text-gold">together.</em></h2>
          <p className="mt-6 max-w-md text-muted-foreground">On the last Thursday of each month we gather by candlelight in libraries, chapels and back rooms across twelve cities — or online, by the glow of your own lamp.</p>
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {[["12", "Cities"], ["140+", "Salons a year"], ["9pm", "Always"]].map(([n, l]) => (
              <div key={l}>
                <dt className="font-serif text-4xl text-foreground">{n}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

const PLANS = [
  { n: "Lamplighter", p: "£14", d: "Digital companion, online salons, member forum.", f: ["Monthly reading guide", "Online salons", "Members' forum"] },
  { n: "Nocturne", p: "£32", d: "The full ritual: a hand-bound edition every month.", f: ["Numbered cloth edition", "In-person salons", "Curator's letter", "Everything in Lamplighter"], hi: true },
  { n: "Patron", p: "£85", d: "For collectors of the rare and the signed.", f: ["Signed first editions", "Private author dinners", "Archive access", "Everything in Nocturne"] },
];

function Join() {
  return (
    <section id="join" className="mx-auto max-w-7xl px-6 py-32">
      <Reveal className="mx-auto mb-16 max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Membership</p>
        <h2 className="mt-4 font-serif text-4xl font-light md:text-6xl">Choose your <em className="text-gold">candle.</em></h2>
      </Reveal>
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((p) => (
          <Reveal key={p.n}>
            <div className={`flex h-full flex-col rounded-3xl border p-8 transition hover:-translate-y-1 ${p.hi ? "border-gold bg-secondary shadow-[0_30px_80px_-30px_var(--gold)]" : "border-border"}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-2xl">{p.n}</h3>
                {p.hi && <span className="rounded-full bg-gold px-3 py-1 text-xs font-medium text-primary-foreground">Most loved</span>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              <p className="mt-8 font-serif text-5xl">{p.p}<span className="text-base text-muted-foreground"> / month</span></p>
              <ul className="mt-8 flex-1 space-y-3 text-sm">
                {p.f.map((f) => (
                  <li key={f} className="flex gap-3"><span className="text-gold">✦</span>{f}</li>
                ))}
              </ul>
              <button className={`mt-10 rounded-full py-3 text-sm font-medium transition ${p.hi ? "bg-primary text-primary-foreground" : "border border-border hover:border-foreground"}`}>Become a {p.n}</button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Journal() {
  const posts = [
    ["Essay", "Why we read ghost stories in winter", "6 min"],
    ["Interview", "Susanna Clarke on labyrinths and solitude", "12 min"],
    ["Guide", "Building a reading nook worth staying up for", "4 min"],
  ];
  return (
    <section id="journal" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-32">
        <Reveal><h2 className="mb-12 font-serif text-4xl font-light md:text-5xl">From the Journal</h2></Reveal>
        <div className="divide-y divide-border border-y border-border">
          {posts.map(([c, t, r]) => (
            <a key={t} href="#journal" className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-8 md:grid-cols-[140px_minmax(0,1fr)_auto]">
              <span className="hidden text-xs uppercase tracking-[0.2em] text-gold md:block">{c}</span>
              <span className="min-w-0 font-serif text-2xl transition group-hover:translate-x-2 group-hover:text-gold md:text-3xl">{t}</span>
              <span className="shrink-0 text-sm text-muted-foreground">{r} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <div className="overflow-hidden border-y border-border py-6">
        <div className="flex w-max animate-marquee gap-12 font-serif text-3xl italic text-muted-foreground">
          {[...MARQUEE, ...MARQUEE].map((n, i) => (
            <span key={i} className="flex items-center gap-12">{n}<span className="text-gold not-italic">✦</span></span>
          ))}
        </div>
      </div>
      <Shelf />
      <Salons />
      <Join />
      <Journal />
      <section className="relative overflow-hidden border-t border-border py-40 text-center">
        <div className="absolute left-1/2 top-1/2 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/40 blur-[140px]" />
        <Reveal className="relative px-6">
          <h2 className="font-serif text-5xl font-light md:text-8xl">The night is <em className="text-gold">young.</em></h2>
          <a href="#join" className="mt-10 inline-block rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground">Start reading tonight</a>
        </Reveal>
      </section>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-10 text-sm text-muted-foreground md:flex-row">
          <span className="flex items-center gap-2 text-foreground"><Logo /> Folio Nocturne</span>
          <span>© 2026 Folio Nocturne Reading Society. Read responsibly — by lamplight.</span>
        </div>
      </footer>
    </main>
  );
}
