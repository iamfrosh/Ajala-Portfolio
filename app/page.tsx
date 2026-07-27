"use client";

import { useEffect, useRef } from "react";

type Project = {
  idx: string;
  title: string;
  type: string;
  desc: string;
  url: string;
};

const projects: Project[] = [
  {
    idx: "01",
    title: "FroshAI",
    type: "AI Voice Product · Next.js, Vapi AI",
    desc: "A voice-driven medical AI assistant built on Next.js with Vapi for real-time conversational interaction — designed to make health guidance feel like a conversation, not a form.",
    url: "https://froshai.vercel.app/",
  },
  {
    idx: "02",
    title: "School Management System",
    type: "Full-Stack Web App · React, Node.js, MongoDB",
    desc: "An operations system for secondary schools — role-based access for admins, teachers and students, attendance tracking, result management and lesson-note uploads.",
    url: "https://froshschoolmanagement.vercel.app/",
  },
  {
    idx: "03",
    title: "FixNaija",
    type: "Service Marketplace · React, Node.js, Express, MongoDB",
    desc: "A platform connecting verified service providers with people who need them — built around trust, with user verification and a ratings system at its core.",
    url: "https://fixnaija.vercel.app/",
  },
  {
    idx: "04",
    title: "GNF",
    type: "E-commerce · React, Node.js",
    desc: "A clothing brand storefront designed to sell — a clean, product-first browsing experience built for a fashion label's identity.",
    url: "https://gnf-nine.vercel.app/",
  },
  {
    idx: "05",
    title: "XOX",
    type: "E-commerce · React, Node.js",
    desc: "A second clothing brand build, taking a different visual direction while keeping the same commerce fundamentals: catalog, detail views, checkout flow.",
    url: "https://xox-sand.vercel.app/",
  },
];

function ProjectCard({ p }: { p: Project }) {
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-1 sm:grid-cols-[100px_1fr_180px] gap-5 items-start py-7 border-b border-line first:border-t transition-all hover:pl-2"
    >
      <div className="font-mono text-[12px] text-faint pt-1">{p.idx}</div>

      <div>
        <span className="block font-mono text-[10px] uppercase tracking-wider text-accent mb-2">
          {p.type}
        </span>
        <h3 className="font-serif text-[19px] font-medium text-ink mb-1.5">
          {p.title}
        </h3>
        <p className="text-[13.5px] text-muted max-w-[52ch] leading-relaxed">
          {p.desc}
        </p>
        <span className="inline-block mt-3 font-mono text-[11px] text-faint group-hover:text-accent transition-colors">
          Visit site ↗
        </span>
      </div>

      <div className="relative w-full h-[110px] overflow-hidden border border-line bg-paper rounded-sm">
        <div className="preview-frame absolute inset-0 pointer-events-none">
          <iframe
            src={p.url}
            loading="lazy"
            tabIndex={-1}
            title={`${p.title} preview`}
            className="w-full h-full border-0"
          />
        </div>
        <div className="absolute inset-0 bg-transparent group-hover:bg-ink/5 transition-colors" />
      </div>
    </a>
  );
}

export default function Home() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = (e: PointerEvent) => {
      spotRef.current?.style.setProperty("--x", `${e.clientX}px`);
      spotRef.current?.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", handle);
    return () => window.removeEventListener("pointermove", handle);
  }, []);

  return (
    <main className="bg-paper text-ink">
      <div
        ref={spotRef}
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(500px circle at var(--x, 50%) var(--y, 10%), rgba(156,122,69,0.06), transparent 60%)",
        }}
      />

      <header className="fixed top-0 left-0 right-0 z-20 flex justify-between items-center px-6 sm:px-10 py-5 bg-paper/90 backdrop-blur-sm border-b border-line">
        <a href="#" className="font-serif text-[15px] font-medium">
          E.A.O.
        </a>
        <nav className="hidden sm:flex gap-7 font-mono text-[11px] tracking-wide text-muted">
          <a href="#about" className="hover:text-accent transition-colors">About</a>
          <a href="#work" className="hover:text-accent transition-colors">Work</a>
          <a href="#experience" className="hover:text-accent transition-colors">Experience</a>
          <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative max-w-wrap mx-auto px-6 sm:px-10 pt-32 pb-16">
        <span className="font-mono text-[11px] tracking-widest uppercase text-accent block mb-5">
          Full-Stack Developer · CS Graduate, FUK
        </span>
        <h1 className="font-serif text-[40px] sm:text-[56px] leading-[1.02] tracking-tight max-w-[13ch]">
          Ajala Emmanuel Olushola
        </h1>
        <p className="mt-6 max-w-[440px] text-[15px] text-muted leading-relaxed">
          I build <b className="text-ink font-medium">scalable web systems and applied AI products</b> —
          quietly, and to a standard I&rsquo;d stand behind. Founder of{" "}
          <b className="text-ink font-medium">FroshX</b>. Based in Nigeria, working with teams anywhere.
        </p>
        <div className="flex gap-3 mt-8 flex-wrap">
          <a
            href="#work"
            className="font-mono text-[11px] px-5 py-3 bg-ink text-paper border border-ink hover:bg-accent hover:border-accent transition-colors"
          >
            View Selected Work
          </a>
          <a
            href="/Ajala_Emmanuel_Resume.pdf"
            target="_blank"
            className="font-mono text-[11px] px-5 py-3 border border-line hover:border-accent hover:text-accent transition-colors"
          >
            Download Résumé
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-wrap mx-auto px-6 sm:px-10 py-16 border-t border-line">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent block mb-6">
          About
        </span>
        <div className="grid sm:grid-cols-[1.3fr_1fr] gap-10">
          <div className="space-y-4 text-[14.5px] text-muted leading-relaxed max-w-[54ch]">
            <p>
              I&rsquo;m a <b className="text-ink font-medium">Computer Science graduate of Federal University of Kashere</b>,
              Gombe State, with a practical focus on scalable web systems, cloud computing, and applied AI/ML.
              I like problems with real constraints — a school that needs a working attendance system, a
              marketplace that needs trust between strangers, a brand that needs a site as sharp as its product.
            </p>
            <p>
              Outside client and personal work, I founded and lead <b className="text-ink font-medium">FroshX</b>,
              a software and technology services studio — but the work here is mine, built end to end.
            </p>
            <p>
              My stack spans <b className="text-ink font-medium">React, Next.js, TypeScript and Node.js</b> on the
              frontend and backend, with <b className="text-ink font-medium">Python, Flask, MongoDB and PostgreSQL</b>{" "}
              for data-heavy and ML-driven systems.
            </p>
          </div>
          <div className="border-l border-line pl-6 space-y-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-faint mb-1">Education</div>
              <div className="text-[13.5px]">BSc. (Hons) Computer Science<br />Federal University of Kashere, 2026</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-faint mb-1">Focus</div>
              <div className="text-[13.5px]">Scalable Web Systems, Cloud Computing, Applied AI/ML</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-faint mb-1">Languages</div>
              <div className="text-[13.5px]">English, Yoruba, Hausa — French (beginner)</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-faint mb-1">Based in</div>
              <div className="text-[13.5px]">Nigeria — open to remote work</div>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="max-w-wrap mx-auto px-6 sm:px-10 py-16 border-t border-line">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent block mb-3">
          Selected Work
        </span>
        <h2 className="font-serif text-[28px] sm:text-[34px] mb-8">Products, not prototypes.</h2>
        <div>
          {projects.map((p) => (
            <ProjectCard key={p.idx} p={p} />
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-wrap mx-auto px-6 sm:px-10 py-16 border-t border-line">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent block mb-3">
          Experience
        </span>
        <h2 className="font-serif text-[28px] sm:text-[34px] mb-10">Where the work happened.</h2>
        <div className="border-l border-line">
          {[
            {
              when: "2026 — Present",
              role: "Founder",
              org: "FroshX",
              desc: "Leading a software and technology services studio — delivering web platforms and applied AI products for clients while continuing independent product work.",
            },
            {
              when: "Jan – Jul 2025",
              role: "Project Manager",
              org: "FroshX",
              desc: "Led a cross-functional team of developers and designers, managing timelines, task allocation and stakeholder communication to deliver projects on scope.",
            },
            {
              when: "Jun – Aug 2025",
              role: "Full Stack Developer Intern",
              org: "Educify",
              desc: "Built full-stack features end to end, integrated RESTful APIs, and applied foundational security practices to improve application reliability.",
            },
            {
              when: "Feb – Dec 2023",
              role: "Contract Frontend Developer",
              org: "Brietek Computers, Gombe",
              desc: "Built and maintained responsive React applications, optimized API integrations with backend teams, and worked within agile delivery cycles.",
            },
            {
              when: "Prior",
              role: "Web Development Tutor & Data Analyst",
              org: "DigiSoft, Gombe · Da'a General Enterprise",
              desc: "Trained students in HTML, CSS, JavaScript and frameworks; separately analyzed datasets and built dashboards to support data-driven decisions.",
            },
          ].map((t, i) => (
            <div key={i} className="pl-6 pb-9 relative">
              <div className="absolute -left-[4.5px] top-1.5 w-[8px] h-[8px] bg-paper border border-accent rounded-full" />
              <div className="font-mono text-[10px] text-faint tracking-wide mb-1">{t.when}</div>
              <h4 className="font-serif text-[16.5px] font-medium">{t.role}</h4>
              <span className="text-accent text-[12.5px] block mb-1.5">{t.org}</span>
              <p className="text-[13px] text-muted max-w-[58ch] leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-wrap mx-auto px-6 sm:px-10 py-16 border-t border-line">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent block mb-3">
          Capabilities
        </span>
        <h2 className="font-serif text-[28px] sm:text-[34px] mb-8">The toolkit.</h2>
        <div className="grid sm:grid-cols-2 gap-8">
          {[
            {
              k: "Programming & Development",
              tags: ["JavaScript (ES6+)", "TypeScript", "Python", "React.js", "Next.js", "Node.js", "Express.js", "Redux", "REST APIs"],
            },
            {
              k: "Data & Databases",
              tags: ["MongoDB", "PostgreSQL", "MySQL", "Power BI", "Data Cleaning", "EDA"],
            },
            {
              k: "Design & Product",
              tags: ["Figma", "CorelDRAW", "Responsive Design", "UI/UX Principles"],
            },
            {
              k: "Tools & Platforms",
              tags: ["Git & GitHub", "AWS S3", "Postman", "VS Code"],
            },
          ].map((cat) => (
            <div key={cat.k}>
              <div className="font-mono text-[10px] uppercase tracking-wider text-faint mb-2.5">{cat.k}</div>
              <div className="flex flex-wrap gap-2">
                {cat.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[12px] text-muted border border-line px-2.5 py-1.5 hover:text-accent hover:border-accent transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-wrap mx-auto px-6 sm:px-10 py-16 border-t border-line">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent block mb-5">
          Contact
        </span>
        <h2 className="font-serif text-[28px] sm:text-[42px] leading-tight max-w-[13ch] mb-7">
          Let&rsquo;s build something worth being quiet about.
        </h2>
        <div className="flex gap-6 flex-wrap font-mono text-[12px]">
          <a href="mailto:ajalaemmanueloluwashola@gmail.com" className="border-b border-line hover:text-accent hover:border-accent pb-0.5 transition-colors">
            Email ↗
          </a>
          <a href="https://www.linkedin.com/in/ajalaemmanueloluwashola" target="_blank" className="border-b border-line hover:text-accent hover:border-accent pb-0.5 transition-colors">
            LinkedIn ↗
          </a>
          <a href="https://github.com/iamfrosh" target="_blank" className="border-b border-line hover:text-accent hover:border-accent pb-0.5 transition-colors">
            GitHub ↗
          </a>
        </div>
      </section>

      <footer className="px-6 sm:px-10 py-6 border-t border-line flex flex-col sm:flex-row justify-between gap-2 font-mono text-[10px] text-faint tracking-wide">
        <span>© 2026 Ajala Emmanuel Olushola</span>
        <span>Rarely Seen</span>
      </footer>
    </main>
  );
}
