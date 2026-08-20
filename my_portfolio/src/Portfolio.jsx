import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Menu, X, Mail, ExternalLink, MapPin,
  ChevronDown, ChevronRight, Terminal, Send, CheckCircle2
} from "lucide-react";

/* lucide-react dropped brand/logo icons (Github, Linkedin) in newer versions,
   so these are small inline replacements — same size/stroke API. */
function Github({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.48A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}
function Linkedin({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M6.94 5a2 2 0 1 1-4-.02 2 2 0 0 1 4 .02ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-3.96 4.77 0V21H22v-7.93c0-6.17-7.06-5.95-8.68-2.91V8.48Z" />
    </svg>
  );
}

/* ---------- data ---------- */

const NAV = [
  { id: "about", label: "about", idx: "01" },
  { id: "skills", label: "skills", idx: "02" },
  { id: "projects", label: "projects", idx: "03" },
  { id: "experience", label: "experience", idx: "04" },
  { id: "education", label: "education", idx: "05" },
  { id: "contact", label: "contact", idx: "06" },
];

const SKILLS = {
  Languages: [
    { name: "Python", level: 80 },
    { name: "Java", level: 75 },
    { name: "JavaScript", level: 85 },
  ],
  Web: [
    { name: "HTML5", level: 90 },
    { name: "CSS3", level: 85 },
    { name: "React", level: 78 },
  ],
  Tools: [
    { name: "Git", level: 80 },
    { name: "GitHub", level: 82 },
    { name: "VS Code", level: 90 },
    { name: "Postman", level: 75 },
  ],
};

const PROJECTS = [
  {
    id: 1,
    name: "Film Find",
    category: "Frontend",
    tag: "Live on Netlify",
    short: "A movie search web app with a clean, responsive results interface.",
    long: "Film Find lets users search for movies and browse results in a fast, responsive interface built entirely with vanilla front-end tools. Focused on clean state handling, layout, and a distraction-free search experience — built solo end to end.",
    stack: ["HTML", "CSS", "JavaScript"],
    demo: "https://film-find.netlify.app/",
    source: "#",
  },
  {
    id: 2,
    name: "Doctor-Portal",
    category: "Full-stack",
    tag: "Live on Vercel",
    short: "A full-stack MERN app with auth and role-based access control.",
    long: "A full-stack MERN application for a doctor–patient workflow. Implements user authentication and role-based access control, separating what patients and admins can see and do. Covers the full stack: schema design, API routes, and a React front end.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    demo: "doctor-portal-react-project.vercel.app",
    source: "https://github.com/DHARSHINI-2-2/doctor-portal.git",
  },
];

const EXPERIENCE = [
  {
    role: "Web Development Intern",
    meta: "CodSoft · 4 weeks",
    points: [
      "Built a personal portfolio site, a landing page, and a working calculator app",
      "Practiced core front-end fundamentals in a real project-delivery setting",
    ],
  },
  {
    role: "Red Hat Certified System Administrator — Training",
    meta: "1-month coursework",
    points: [
      "Hands-on Linux system administration: users, permissions, services, networking basics",
    ],
  },
];

const STATS = [
  { label: "CGPA", value: 7.99, suffix: "", decimals: 2 },
  { label: "12th standard", value: 83.5, suffix: "%", decimals: 1 },
  { label: "10th standard", value: 84.2, suffix: "%", decimals: 1 },
  { label: "Projects shipped", value: 2, suffix: "", decimals: 0 },
];

/* ---------- helpers ---------- */

function useOnScreen(ref, rootMargin = "-80px") {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, rootMargin]);
  return visible;
}

function Counter({ target, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const visible = useOnScreen(ref, "-40px");
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const visible = useOnScreen(ref);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- main component ---------- */

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [filter, setFilter] = useState("All");
  const [expandedProject, setExpandedProject] = useState(null);
  const [expandedExp, setExpandedExp] = useState(0);
  const [skillTab, setSkillTab] = useState("Languages");
  const [typed, setTyped] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const fullCmd = "whoami";

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(fullCmd.slice(0, i));
      if (i >= fullCmd.length) clearInterval(t);
    }, 130);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const scrollTo = useCallback((id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const filteredProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-mono">
      <style>{`
        @keyframes blink { 50% { opacity: 0; } }
        .cursor-blink { animation: blink 1s step-start infinite; }
        .grid-bg {
          background-image:
            linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px);
          background-size: 34px 34px;
        }
        .skill-fill { transition: width 1s ease-out; }
      `}</style>

      {/* ---- top nav ---- */}
      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollTo("hero")}
            className="text-amber-400 font-bold text-lg flex items-center gap-2"
          >
            <Terminal size={18} />
            <span>
              D<span className="text-neutral-500">SM</span>_
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1 text-sm">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                className={`px-3 py-2 rounded-md flex items-center gap-2 transition-colors ${
                  active === n.id
                    ? "bg-neutral-800 text-neutral-50"
                    : "text-neutral-400 hover:text-neutral-100 hover:bg-neutral-900"
                }`}
              >
                <span className="text-amber-400/70 text-xs">{n.idx}</span>
                {n.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4 text-neutral-400">
            <a href="https://github.com/DHARSHINI-2-2" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/in/DharshiniSM22" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-300 transition-colors">
              <Linkedin size={18} />
            </a>
          </div>

          <button className="md:hidden text-neutral-300" onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-neutral-800 px-5 py-3 flex flex-col gap-1 text-sm bg-neutral-950">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => scrollTo(n.id)}
                className={`text-left px-3 py-2 rounded-md ${
                  active === n.id ? "bg-neutral-800 text-neutral-50" : "text-neutral-400"
                }`}
              >
                <span className="text-amber-400/70 text-xs mr-2">{n.idx}</span>
                {n.label}
              </button>
            ))}
            <div className="flex gap-4 pt-2 mt-2 border-t border-neutral-800 text-neutral-400">
              <a href="https://github.com/DHARSHINI-2-2" target="_blank" rel="noopener noreferrer"><Github size={18} /></a>
              <a href="https://linkedin.com/in/DharshiniSM22" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /></a>
            </div>
          </div>
        )}
      </header>

      {/* ---- hero ---- */}
      <section id="hero" className="grid-bg border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="text-amber-400 text-xs mb-4 flex items-center gap-2">
            <span className="text-neutral-500">//</span> portfolio.init
          </div>

          <div className="max-w-xl rounded-lg border border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800 bg-neutral-900/80">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
              <span className="ml-2 text-xs text-neutral-500">dharshini@portfolio: ~</span>
            </div>
            <div className="px-5 py-6 text-sm">
              <div className="text-emerald-300">
                $ <span className="text-neutral-100">{typed}</span>
                {typed.length < fullCmd.length && <span className="cursor-blink">▍</span>}
              </div>
              {typed.length === fullCmd.length && (
                <div className="mt-3">
                  <div className="text-3xl font-bold text-amber-400">Dharshini S M</div>
                  <div className="text-neutral-400 mt-1 text-sm">
                    B.Sc. Computer Science student
                    <span className="cursor-blink">▍</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className="max-w-lg mt-7 text-neutral-400 text-sm sm:text-base leading-relaxed">
            I build small, working things — a movie search app, a hospital portal with real
            authentication — while finishing my degree in Coimbatore. Fresher, curious, and
            looking for my first full-time role.
          </p>

          <div className="flex flex-wrap gap-3 mt-7">
            <button
              onClick={() => scrollTo("projects")}
              className="px-5 py-2.5 rounded-md bg-amber-400 text-neutral-950 text-sm font-semibold hover:-translate-y-0.5 transition-transform"
            >
              view projects
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="px-5 py-2.5 rounded-md border border-neutral-700 text-sm hover:border-emerald-300 hover:text-emerald-300 transition-colors"
            >
              get in touch
            </button>
          </div>

          <button
            onClick={() => scrollTo("about")}
            className="mt-14 text-neutral-500 hover:text-neutral-300 flex items-center gap-1 text-xs"
          >
            scroll <ChevronDown size={14} className="animate-bounce" />
          </button>
        </div>
      </section>

      {/* ---- about ---- */}
      <section id="about" className="border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <Reveal>
            <div className="text-amber-400 text-xs mb-3">
              <span className="text-neutral-500">//</span> about
            </div>
            <h2 className="text-2xl font-semibold mb-10">01 · About</h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-10 mb-14">
            <Reveal>
              <div className="text-neutral-400 text-sm leading-relaxed space-y-4">
                <p>
                  I'm a final year <span className="text-neutral-100 font-semibold">B.Sc. Computer Science</span>{" "}
                  student at KG College of Arts and Science, based in Coimbatore, Tamil Nadu. Most of
                  what I know I learned by building — pairing coursework with projects that forced me
                  to actually ship something, from a search UI to a full-stack app with role-based
                  access.
                </p>
                <p>
                  I've also spent time outside the classroom: a short web development internship, and
                  a month of hands-on Linux administration training. I'm now looking for a developer
                  role where I can keep learning by doing.
                </p>
                <div className="flex items-center gap-2 text-neutral-500 text-xs pt-2">
                  <MapPin size={14} /> Coimbatore, Tamil Nadu
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-5 text-sm text-neutral-400">
                <div className="text-emerald-300 text-xs mb-2">$ cat status.txt</div>
                <div className="text-neutral-100 font-semibold">Fresher, open to work</div>
                <div className="mt-1">B.Sc. Computer Science, 2024–Present</div>
                <div className="mt-4 text-emerald-300 text-xs">$ echo $FOCUS</div>
                <div className="mt-1 text-neutral-100">Front-end &amp; full-stack (MERN)</div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <Reveal key={s.label}>
                <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-5 text-center">
                  <div className="text-2xl font-bold text-amber-400">
                    <Counter target={s.value} decimals={s.decimals} suffix={s.suffix} />
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- skills ---- */}
      <section id="skills" className="border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <Reveal>
            <div className="text-amber-400 text-xs mb-3">
              <span className="text-neutral-500">//</span> stack
            </div>
            <h2 className="text-2xl font-semibold mb-8">02 · Skills</h2>
          </Reveal>

          <Reveal>
            <div className="flex gap-2 mb-8 flex-wrap">
              {Object.keys(SKILLS).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSkillTab(cat)}
                  className={`px-4 py-2 rounded-md text-sm border transition-colors ${
                    skillTab === cat
                      ? "bg-neutral-800 border-neutral-700 text-neutral-50"
                      : "border-neutral-800 text-neutral-500 hover:text-neutral-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-5">
            {SKILLS[skillTab].map((s) => (
              <SkillBar key={skillTab + s.name} skill={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ---- projects ---- */}
      <section id="projects" className="border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <Reveal>
            <div className="text-amber-400 text-xs mb-3">
              <span className="text-neutral-500">//</span> selected work
            </div>
            <h2 className="text-2xl font-semibold mb-8">03 · Projects</h2>
          </Reveal>

          <Reveal>
            <div className="flex gap-2 mb-8 flex-wrap">
              {["All", "Frontend", "Full-stack"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-md text-sm border transition-colors ${
                    filter === f
                      ? "bg-amber-400 text-neutral-950 border-amber-400 font-semibold"
                      : "border-neutral-800 text-neutral-500 hover:text-neutral-200"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="space-y-5">
            {filteredProjects.map((p) => {
              const open = expandedProject === p.id;
              return (
                <Reveal key={p.id}>
                  <div className="rounded-lg border border-neutral-800 bg-neutral-900 overflow-hidden">
                    <button
                      onClick={() => setExpandedProject(open ? null : p.id)}
                      className="w-full flex items-center justify-between px-5 py-4 bg-neutral-900 hover:bg-neutral-800/60 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <ChevronRight
                          size={16}
                          className={`text-neutral-500 transition-transform ${open ? "rotate-90" : ""}`}
                        />
                        <span className="font-semibold text-neutral-100">{p.name}</span>
                        <span className="text-xs text-emerald-300 border border-neutral-700 rounded-full px-2 py-0.5">
                          {p.tag}
                        </span>
                      </div>
                      <span className="text-xs text-neutral-500 hidden sm:block">{p.category}</span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                      style={{ display: "grid" }}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 pt-1 text-sm text-neutral-400 border-t border-neutral-800">
                          <p className="mt-4 leading-relaxed">{p.long}</p>
                          <div className="flex flex-wrap gap-2 mt-4">
                            {p.stack.map((s) => (
                              <span
                                key={s}
                                className="text-xs text-neutral-400 bg-neutral-950 border border-neutral-800 rounded px-2 py-1"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-5 mt-5">
                            <a
                              href={p.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-amber-400 text-sm flex items-center gap-1 hover:underline"
                            >
                              Live demo <ExternalLink size={13} />
                            </a>
                            <a
                              href={p.source}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-amber-400 text-sm flex items-center gap-1 hover:underline"
                            >
                              Source <ExternalLink size={13} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    {!open && (
                      <div className="px-5 pb-4 text-sm text-neutral-500">{p.short}</div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---- experience ---- */}
      <section id="experience" className="border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <Reveal>
            <div className="text-amber-400 text-xs mb-3">
              <span className="text-neutral-500">//</span> where I've worked
            </div>
            <h2 className="text-2xl font-semibold mb-10">04 · Experience</h2>
          </Reveal>

          <div className="space-y-3">
            {EXPERIENCE.map((e, i) => {
              const open = expandedExp === i;
              return (
                <Reveal key={e.role}>
                  <div className="border border-neutral-800 rounded-lg bg-neutral-900 overflow-hidden">
                    <button
                      onClick={() => setExpandedExp(open ? -1 : i)}
                      className="w-full flex items-center justify-between px-5 py-4 hover:bg-neutral-800/50 transition-colors text-left"
                    >
                      <div>
                        <div className="font-semibold text-neutral-100 text-sm">{e.role}</div>
                        <div className="text-emerald-300 text-xs mt-1">{e.meta}</div>
                      </div>
                      <ChevronDown
                        size={16}
                        className={`text-neutral-500 transition-transform shrink-0 ml-3 ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                      style={{ display: "grid" }}
                    >
                      <div className="overflow-hidden">
                        <ul className="px-5 pb-5 pt-1 border-t border-neutral-800 text-sm text-neutral-400 space-y-2 list-disc list-inside">
                          {e.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---- education ---- */}
      <section id="education" className="border-b border-neutral-800">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <Reveal>
            <div className="text-amber-400 text-xs mb-3">
              <span className="text-neutral-500">//</span> credentials
            </div>
            <h2 className="text-2xl font-semibold mb-10">05 · Education &amp; Certifications</h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">
            <Reveal>
              <div className="space-y-4">
                <MiniCard title="B.Sc. Computer Science" sub="KG College of Arts and Science · 2024–Present" extra="CGPA: 7.99" />
                <MiniCard title="Higher Secondary (12th)" extra="83.5%" />
                <MiniCard title="Secondary (10th)" extra="84.2%" />
              </div>
            </Reveal>
            <Reveal>
              <div className="space-y-4">
                <MiniCard title="Red Hat Certified System Administrator (RHCSA)" sub="Training coursework · 1 month" />
                <MiniCard title="Web Development Internship Certificate" sub="CodSoft · 4 weeks" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---- contact ---- */}
      <section id="contact">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <Reveal>
            <div className="text-amber-400 text-xs mb-3">
              <span className="text-neutral-500">//</span> say hello
            </div>
            <h2 className="text-2xl font-semibold mb-10">06 · Contact</h2>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">
            <Reveal>
              <div className="rounded-lg border border-neutral-800 bg-neutral-900 overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span className="ml-2 text-xs text-neutral-500">contact.sh</span>
                </div>
                <div className="px-5 py-5 text-sm space-y-2">
                  <div className="text-emerald-300">$ cat contact.txt</div>
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Mail size={14} /> smdharshini22@gmail.com
                  </div>
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Github size={14} /> github.com/DHARSHINI-2-2
                  </div>
                  <div className="flex items-center gap-2 text-neutral-400">
                    <Linkedin size={14} /> linkedin.com/in/DharshiniSM22
                  </div>
                  <div className="flex items-center gap-2 text-neutral-400">
                    <MapPin size={14} /> Coimbatore, Tamil Nadu
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <form onSubmit={handleSubmit} className="rounded-lg border border-neutral-800 bg-neutral-900 p-5 space-y-3">
                <input
                  required
                  placeholder="your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3 py-2 text-sm text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-amber-400"
                />
                <input
                  required
                  type="email"
                  placeholder="your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3 py-2 text-sm text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-amber-400"
                />
                <textarea
                  required
                  placeholder="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3 py-2 text-sm text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-amber-400 resize-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-amber-400 text-neutral-950 text-sm font-semibold rounded-md py-2.5 hover:-translate-y-0.5 transition-transform"
                >
                  {sent ? <CheckCircle2 size={16} /> : <Send size={16} />}
                  {sent ? "Opening your mail app…" : "Send message"}
                </button>
                <p className="text-xs text-neutral-600 pt-1">
                  Opens your email client with this pre-filled — swap in Formspree or a backend
                  route to collect messages directly.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="text-center text-neutral-600 text-xs py-8 border-t border-neutral-800">
        © 2026 Dharshini S M — built with React
      </footer>
    </div>
  );
}

function SkillBar({ skill }) {
  const ref = useRef(null);
  const visible = useOnScreen(ref, "-20px");
  return (
    <div ref={ref} className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      <div className="flex justify-between text-sm mb-2">
        <span className="text-neutral-100">{skill.name}</span>
        <span className="text-neutral-500">{skill.level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
        <div
          className="skill-fill h-full rounded-full bg-emerald-300"
          style={{ width: visible ? `${skill.level}%` : "0%" }}
        />
      </div>
    </div>
  );
}

function MiniCard({ title, sub, extra }) {
  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      <div className="text-sm font-semibold text-neutral-100">{title}</div>
      {sub && <div className="text-xs text-emerald-300 mt-1">{sub}</div>}
      {extra && <div className="text-xs text-neutral-500 mt-1">{extra}</div>}
    </div>
  );
}


