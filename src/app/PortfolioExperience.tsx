'use client';

import React, { useState } from 'react';
import ContactForm from './ContactForm';

interface Profile {
  full_name?: string;
  title?: string;
  bio?: string;
  location?: string;
  degree?: string;
  college?: string;
  availability_status?: string;
  avatar_url?: string;
}

interface Project {
  id: string | number;
  title: string;
  tagline?: string;
  summary?: string;
  what_i_learned?: string;
  tech_stack?: string[];
}

interface Skill {
  id: string | number;
  name: string;
  category?: string;
}

interface TimelineItem {
  id: string | number;
  year?: string;
  period?: string;
  title: string;
  organization?: string;
  description?: string;
}

function Tilt3DCard({
  children,
  className = '',
  maxTilt = 11,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const [t, setT] = useState({ rx: 0, ry: 0, mx: 50, my: 50, on: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
    const y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
    setT({
      rx: (0.5 - y) * maxTilt * 2,
      ry: (x - 0.5) * maxTilt * 2,
      mx: Math.round(x * 100),
      my: Math.round(y * 100),
      on: true,
    });
  };

  const handleLeave = () => setT({ rx: 0, ry: 0, mx: 50, my: 50, on: false });

  const transformVal = `perspective(1200px) rotateX(${t.rx.toFixed(2)}deg) rotateY(${t.ry.toFixed(2)}deg) translateZ(${t.on ? '18px' : '0px'}) scale3d(${t.on ? 1.025 : 1}, ${t.on ? 1.025 : 1}, 1)`;
  const glowVal = `radial-gradient(480px circle at ${t.mx}% ${t.my}%, rgba(99, 102, 241, 0.28), rgba(34, 211, 238, 0.1) 42%, transparent 72%)`;
  const sheenVal = `linear-gradient(${110 + (t.mx - 50) * 0.9}deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.03) 45%, transparent 75%)`;
  const shadowVal = t.on
    ? '0 32px 80px -16px rgba(79, 70, 229, 0.45), 0 14px 32px -12px rgba(0, 0, 0, 0.85), inset 0 1px 0 0 rgba(255, 255, 255, 0.22)'
    : '0 16px 40px -20px rgba(0, 0, 0, 0.8), inset 0 1px 0 0 rgba(255, 255, 255, 0.09)';

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group relative overflow-hidden transition-all duration-300 ease-out will-change-transform ${className}`}
      style={{ transform: transformVal, transformStyle: 'preserve-3d', boxShadow: shadowVal }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{ opacity: t.on ? 1 : 0, background: glowVal }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{ opacity: t.on ? 0.95 : 0.22, background: sheenVal }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function PortfolioExperience({
  profile,
  projects,
  skills,
  timeline,
}: {
  profile: Profile | null;
  projects: Project[];
  skills: Skill[];
  timeline: TimelineItem[];
}) {
  const [doorOpen, setDoorOpen] = useState(false);
  const [openingAnim, setOpeningAnim] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const coreSkills = skills.filter((s) => s.category === 'core');
  const exploringSkills = skills.filter((s) => s.category === 'exploring');
  const displayName = profile?.full_name || 'Alok Kushwaha';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleEnterDoor = () => {
    if (openingAnim) return;
    setOpeningAnim(true);
    setTimeout(() => {
      setDoorOpen(true);
      setOpeningAnim(false);
    }, 850);
  };

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 24;
    const ny = (e.clientY / window.innerHeight - 0.5) * 24;
    setMouse({ x: nx, y: ny });
  };

  const floorGrid: React.CSSProperties = {
    backgroundImage:
      'linear-gradient(to right, rgba(99, 102, 241, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(99, 102, 241, 0.16) 1px, transparent 1px)',
    backgroundSize: '54px 54px',
    transform: `perspective(900px) rotateX(68deg) translateY(120px) translateX(${(-mouse.x * 0.6).toFixed(1)}px)`,
  };

  return (
    <div
      onMouseMove={handleStageMove}
      className="relative min-h-screen bg-[#050509] text-zinc-100 selection:bg-indigo-500 selection:text-white overflow-x-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-0 h-[55vh] opacity-35"
        style={floorGrid}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/4 z-0 h-[28rem] w-[28rem] rounded-full bg-indigo-600/20 blur-[150px]"
        style={{ transform: `translate3d(${mouse.x * 1.1}px, ${mouse.y * 1.1}px, 0)` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 right-10 z-0 h-[24rem] w-[24rem] rounded-full bg-cyan-500/15 blur-[150px]"
        style={{ transform: `translate3d(${-mouse.x * 0.9}px, ${-mouse.y * 0.9}px, 0)` }}
      />

      {!doorOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050509]/95 px-6 backdrop-blur-2xl"
          style={{ perspective: '1500px' }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute h-96 w-96 rounded-full bg-indigo-600/25 blur-[140px]" />

          <div className="relative z-10 mb-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400">3D Spatial Portfolio</p>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">{displayName}</h2>
            <p className="mt-1 text-sm text-zinc-400">Click the 3D portal door to enter the workspace</p>
          </div>

          <button
            type="button"
            onClick={handleEnterDoor}
            className="group relative h-80 w-52 cursor-pointer rounded-t-2xl border-4 border-indigo-400/50 bg-gradient-to-b from-zinc-900 to-black p-2 shadow-[0_0_90px_rgba(79,70,229,0.45)] sm:h-96 sm:w-60"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-2 flex flex-col items-center justify-center rounded-t-xl bg-gradient-to-b from-indigo-500/45 via-cyan-500/25 to-emerald-500/25">
              <span className="text-xs font-bold tracking-widest text-white uppercase animate-pulse">Entering 3D Space...</span>
            </div>

            <div
              className="relative flex h-full w-full flex-col justify-between rounded-t-xl border border-white/20 bg-gradient-to-br from-zinc-800 via-zinc-900 to-[#090912] p-5 shadow-2xl transition-all duration-700 ease-in-out group-hover:[transform:rotateY(-26deg)]"
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                transform: openingAnim ? 'rotateY(-110deg)' : undefined,
              }}
            >
              <div className="h-28 w-full rounded-lg border border-white/10 bg-white/[0.04] shadow-inner" />
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-mono tracking-widest text-indigo-300">STUDIO 3D</span>
                <span className="h-3 w-8 rounded-full bg-gradient-to-r from-cyan-300 to-indigo-400 shadow-lg" />
              </div>
              <div className="h-28 w-full rounded-lg border border-white/10 bg-white/[0.04] shadow-inner" />
            </div>
          </button>

          <div className="relative z-10 mt-7 flex items-center gap-4">
            <button
              type="button"
              onClick={handleEnterDoor}
              className="rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/35 hover:brightness-110 transition cursor-pointer"
            >
              Enter 3D Studio -&gt;
            </button>
            <button
              type="button"
              onClick={() => setDoorOpen(true)}
              className="text-xs text-zinc-400 underline underline-offset-4 hover:text-white transition cursor-pointer"
            >
              Skip intro
            </button>
          </div>
        </div>
      )}

      <main className="relative z-10">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07070d]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a href="#" className="text-lg font-extrabold tracking-tight text-white">
              {displayName}
              <span className="text-cyan-400">.</span>
            </a>
            <nav className="flex items-center gap-5 text-sm text-zinc-400">
              <a href="#projects" className="hidden hover:text-white transition md:inline">Projects</a>
              <a href="#skills" className="hidden hover:text-white transition md:inline">Skills</a>
              <a href="#journey" className="hidden hover:text-white transition md:inline">Journey</a>
              <a href="#contact" className="hidden hover:text-white transition md:inline">Contact</a>
              <button
                type="button"
                onClick={() => setDoorOpen(false)}
                className="rounded-md border border-cyan-400/35 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition cursor-pointer"
              >
                3D Portal
              </button>
            </nav>
          </div>
        </header>

        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300 shadow-[0_0_25px_rgba(16,185,129,0.2)]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              {profile?.availability_status || 'Open to Internships & Collaborations'}
            </div>

            <h1 className="mt-6 bg-gradient-to-r from-white via-indigo-100 to-cyan-300 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl">
              {displayName}
            </h1>
            <p className="mt-3 text-xl font-semibold text-indigo-400 sm:text-2xl">
              {profile?.title || 'Aspiring Full-Stack Developer | AI & ML Enthusiast'}
            </p>
            {profile?.bio && (
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {profile.bio}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3 text-xs text-zinc-300">
              {profile?.location && (
                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                  Location: {profile.location}
                </span>
              )}
              {(profile?.degree || profile?.college) && (
                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
                  {profile?.degree}{profile?.college ? ` - ${profile.college}` : ''}
                </span>
              )}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_35px_rgba(79,70,229,0.4)] hover:-translate-y-0.5 hover:brightness-110 transition"
              >
                Explore 3D Projects
              </a>
              <a
                href="#contact"
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md hover:-translate-y-0.5 hover:bg-white/10 transition"
              >
                Get in Touch
              </a>
            </div>
          </div>

          <div className="flex justify-center md:col-span-5">
            <Tilt3DCard
              maxTilt={13}
              className="w-72 rounded-3xl border border-indigo-400/40 bg-gradient-to-b from-indigo-500/25 via-zinc-900/95 to-zinc-950 p-4 sm:w-80"
            >
              <div className="aspect-square w-full overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 shadow-inner">
                {!imgError ? (
                  <img
                    src={profile?.avatar_url || '/images/avatar.jpg'}
                    alt={displayName}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-indigo-400/40 bg-indigo-600/20 text-3xl font-bold text-indigo-300">
                      {initials}
                    </div>
                    <p className="mt-4 text-xs text-zinc-400">
                      Photo path: <code className="text-cyan-300">public/images/avatar.jpg</code>
                    </p>
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-sm font-bold text-white">{displayName}</p>
                  <p className="text-xs text-cyan-300">3D Spatial Card</p>
                </div>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  Live
                </span>
              </div>
            </Tilt3DCard>
          </div>
        </section>

        <section id="projects" className="border-t border-white/10 bg-zinc-950/65 py-20 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-extrabold text-white">Featured Projects</h2>
            <p className="mt-2 text-zinc-400">Hover over any card to experience 3D depth, specular glass sheen &amp; dynamic lighting.</p>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <Tilt3DCard
                  key={project.id}
                  maxTilt={10}
                  className="rounded-2xl border border-white/15 bg-gradient-to-b from-zinc-900/90 to-zinc-950/95 p-7 hover:border-cyan-400/50"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white">{project.title}</h3>
                      {project.tagline && <p className="mt-1 text-sm font-medium text-cyan-400">{project.tagline}</p>}
                      {project.summary && <p className="mt-4 text-sm leading-relaxed text-zinc-300">{project.summary}</p>}
                      {project.what_i_learned && (
                        <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs text-zinc-300">
                          <strong className="text-white">Key Takeaway:</strong> {project.what_i_learned}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tech_stack?.map((tech: string) => (
                        <span
                          key={tech}
                          className="rounded-md border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="border-t border-white/10 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-extrabold text-white">Tech Stack &amp; Skills</h2>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <Tilt3DCard
                maxTilt={8}
                className="rounded-2xl border border-white/15 bg-gradient-to-b from-zinc-900/85 to-zinc-950/95 p-6 hover:border-indigo-400/45"
              >
                <h3 className="text-lg font-bold text-white">Core Foundations</h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {coreSkills.map((skill) => (
                    <span
                      key={skill.id}
                      className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-500/10"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>

              <Tilt3DCard
                maxTilt={8}
                className="rounded-2xl border border-white/15 bg-gradient-to-b from-zinc-900/85 to-zinc-950/95 p-6 hover:border-cyan-400/45"
              >
                <h3 className="text-lg font-bold text-cyan-400">Currently Building &amp; Exploring</h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {exploringSkills.map((skill) => (
                    <span
                      key={skill.id}
                      className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-sm text-cyan-200 transition hover:-translate-y-0.5 hover:border-cyan-300/70 hover:bg-cyan-500/20"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        <section id="journey" className="border-t border-white/10 bg-zinc-950/65 py-20 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-extrabold text-white">Education &amp; Journey</h2>

            <div className="mt-10 space-y-6 border-l-2 border-cyan-400/40 pl-6">
              {timeline.map((item) => (
                <Tilt3DCard
                  key={item.id}
                  maxTilt={6}
                  className="rounded-xl border border-white/15 bg-gradient-to-r from-zinc-900/90 to-zinc-950/95 p-6 hover:border-cyan-400/50"
                >
                  <span className="inline-block rounded bg-cyan-500/15 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
                    {item.year}
                    {item.period ? ` | ${item.period}` : ''}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-white">{item.title}</h3>
                  {item.organization && <p className="text-sm font-medium text-zinc-400">{item.organization}</p>}
                  {item.description && <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.description}</p>}
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 py-20">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="text-3xl font-extrabold text-white">Send a Message</h2>
            <p className="mt-2 text-zinc-400">
              Messages go straight into your Supabase <code className="text-cyan-400">contact_submissions</code> table.
            </p>
            <ContactForm />
          </div>
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-500">
          (c) {new Date().getFullYear()} {displayName}. Built with Next.js &amp; Supabase.
        </footer>
      </main>
    </div>
  );
}