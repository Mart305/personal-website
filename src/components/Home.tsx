import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import { links, skills, experience, projects, demos, education } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const Section: React.FC<{
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}> = ({ id, label, title, children }) => (
  <section id={id} className="scroll-mt-24 py-20 border-t border-edge">
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.p variants={fadeUp} className="section-label mb-2">
        {label}
      </motion.p>
      <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-white mb-10">
        {title}
      </motion.h2>
      {children}
    </motion.div>
  </section>
);

const ExternalIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5h5m0 0v5m0-5L10 14M19 14v4a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h4" />
  </svg>
);

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-ink relative">
      {/* Ambient color washes — plain radial gradients, cheap to paint on mobile */}
      <div
        className="pointer-events-none fixed -top-40 -right-40 w-[42rem] h-[42rem] z-0"
        style={{ background: 'radial-gradient(circle, rgba(52, 211, 153, 0.13), transparent 65%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -bottom-56 -left-56 w-[46rem] h-[46rem] z-0"
        style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.11), transparent 65%)' }}
        aria-hidden="true"
      />

      <Navbar />

      <div className="relative z-10 max-w-site mx-auto px-5 sm:px-8">
        {/* ===== Hero ===== */}
        <section className="relative min-h-[88svh] flex flex-col justify-center pt-24 pb-12">
          <div className="hero-grid absolute -inset-x-8 top-0 h-full pointer-events-none" aria-hidden="true" />
          <motion.div variants={stagger} initial="hidden" animate="visible" className="relative">
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent-dim font-mono text-xs text-accent">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                open to internships &amp; new-grad roles
              </span>
            </motion.div>
            <motion.p variants={fadeUp} className="font-mono text-sm text-mist mb-5">
              <span className="text-accent">~</span>/martin-rivera <span className="text-gray-600">$</span> whoami
              <span className="cursor-blink" aria-hidden="true" />
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-white via-white to-gray-500 bg-clip-text text-transparent"
            >
              Martin Rivera<span className="text-accent">.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-mist mb-3">
              Software engineer in progress — CS + Finance at{' '}
              <span className="text-white">Washington University in St. Louis</span>.
            </motion.p>
            <motion.p variants={fadeUp} className="text-mist max-w-2xl mb-9 leading-relaxed">
              I build across web, mobile, and data: most recently freelance client sites, including
              live booking for a Dallas–Fort Worth detailing business, and before that a React
              Native indoor navigation app at Parkland Hospital with GeoJSON mapping and A*
              routing. Fluent in Spanish and English. Graduating May 2026.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
              <a href={links.resume} target="_blank" rel="noopener noreferrer" className="btn-accent">
                Resume
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                GitHub
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
                LinkedIn
              </a>
              <a href={`mailto:${links.email}`} className="btn-outline">
                {links.email}
              </a>
            </motion.div>
          </motion.div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-mist hover:text-accent transition-colors"
            aria-label="Scroll to about section"
          >
            <motion.svg
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </motion.svg>
          </motion.a>
        </section>

        {/* ===== About / Skills ===== */}
        <Section id="about" label="about" title="A quick read">
          <div className="grid md:grid-cols-[240px_1fr] gap-10 items-start">
            <motion.div variants={fadeUp} className="relative w-56">
              <div
                className="absolute -inset-3 rounded-2xl"
                style={{ background: 'radial-gradient(circle, rgba(52, 211, 153, 0.25), transparent 70%)' }}
                aria-hidden="true"
              />
              <img
                src="/headshot.jpg"
                alt="Martin Rivera"
                className="relative w-56 h-56 object-cover rounded-2xl border border-accent/20"
              />
            </motion.div>
            <div>
              <motion.p variants={fadeUp} className="text-mist leading-relaxed mb-8 max-w-3xl">
                I'm a computer science student with a finance minor, a freelance web developer, a
                former Teaching Assistant Section Lead for WashU's Intro to Computer Science (where
                I helped coordinate 50+ TAs), and a recent software engineering intern at Parkland
                Hospital in Dallas. I like problems that sit between engineering and people:
                navigation in confusing buildings, tools that teach, products that ship.
              </motion.p>
              <div className="grid sm:grid-cols-3 gap-4">
                {skills.map((group) => (
                  <motion.div key={group.title} variants={fadeUp} className="card p-5">
                    <h3 className="font-mono text-sm text-accent mb-3">{group.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* ===== Experience ===== */}
        <Section id="experience" label="experience" title="Where I've worked">
          <div className="relative border-l border-accent/20 ml-2 space-y-10">
            {experience.map((job) => (
              <motion.article key={job.role + job.period} variants={fadeUp} className="relative pl-8">
                <span
                  className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-accent"
                  style={{ boxShadow: '0 0 12px rgba(52, 211, 153, 0.8)' }}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                  <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                  <span className="font-mono text-xs text-mist">{job.period}</span>
                </div>
                <p className="text-accent text-sm mb-3">
                  {job.org} · {job.location}
                </p>
                <ul className="space-y-2 max-w-3xl">
                  {job.points.map((p) => (
                    <li key={p} className="text-mist text-sm leading-relaxed flex gap-2">
                      <span className="text-accent mt-1 shrink-0">–</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </Section>

        {/* ===== Projects ===== */}
        <Section id="projects" label="projects" title="Things I've built">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
            {projects.map((p, i) => {
              const body = (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-accent/50">0{i + 1}</span>
                    {p.href && (
                      <span className="text-mist group-hover:text-accent transition-colors">
                        <ExternalIcon />
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors mb-2">
                    {p.title}
                  </h3>
                  <p className="text-mist text-sm leading-relaxed flex-grow mb-4">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </>
              );
              const className = 'card group p-6 flex flex-col hover:-translate-y-1';
              return p.href ? (
                <motion.a
                  key={p.title}
                  variants={fadeUp}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {body}
                </motion.a>
              ) : (
                <motion.div key={p.title} variants={fadeUp} className={className}>
                  {body}
                </motion.div>
              );
            })}
          </div>

          <motion.p variants={fadeUp} className="section-label mb-6">
            interactive demos — built into this site
          </motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {demos.map((d) => (
              <motion.div key={d.path} variants={fadeUp}>
                <Link
                  to={d.path}
                  className="card group p-5 flex flex-col h-full hover:-translate-y-1"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                    <h3 className="font-semibold text-white group-hover:text-accent transition-colors">
                      {d.title}
                    </h3>
                  </div>
                  <p className="text-mist text-sm flex-grow mb-3">{d.description}</p>
                  <span className="font-mono text-xs text-gray-500 group-hover:text-accent transition-colors">
                    run demo →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ===== Education ===== */}
        <Section id="education" label="education" title="Where I've studied">
          <div className="grid md:grid-cols-2 gap-4">
            {education.map((school) => (
              <motion.div key={school.school} variants={fadeUp} className="card p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-white">{school.school}</h3>
                  <p className="text-accent text-sm">{school.degree}</p>
                  <p className="font-mono text-xs text-mist mt-1">{school.period}</p>
                </div>
                {school.detailGroups.map((group) => (
                  <div key={group.label} className="mb-3 last:mb-0">
                    <p className="font-mono text-xs text-gray-500 mb-2">{group.label}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span key={item} className="chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ===== Contact ===== */}
        <Section id="contact" label="contact" title="Get in touch">
          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden rounded-2xl border border-accent/20 bg-panel p-8 md:p-12 mb-20"
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 70% 90% at 85% 10%, rgba(52, 211, 153, 0.12), transparent 60%)',
              }}
              aria-hidden="true"
            />
            <div className="relative">
              <p className="text-mist max-w-xl mb-8 leading-relaxed">
                I'm open to software engineering internships and new-grad roles. The fastest way to
                reach me is email — I usually reply within a day.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={`mailto:${links.email}`} className="btn-accent">
                  {links.email}
                </a>
                <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  LinkedIn
                </a>
                <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </Section>
      </div>

      <footer className="relative z-10 border-t border-edge py-8">
        <div className="max-w-site mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-gray-500">
            © {new Date().getFullYear()} Martin Rivera — built with React, TypeScript &amp; Tailwind
          </p>
          <a
            href="https://github.com/Mart305/personal-website"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-gray-500 hover:text-accent transition-colors"
          >
            view source →
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
