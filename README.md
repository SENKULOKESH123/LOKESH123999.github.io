<!DOCTYPE html>
<html lang="en" class="dark scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Senku Lokesh // Full-Stack &amp; AI Engineer</title>
  <meta name="description" content="Interactive hacker-terminal &amp; bento-card portfolio of Senku Lokesh — Python, FastAPI, React, PostgreSQL &amp; AI Systems." />

  <!-- Open Graph / Social Platform Meta Tags -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Senku Lokesh // Full-Stack &amp; AI Engineer" />
  <meta property="og:description" content="B.Tech CSE '27 | Python, FastAPI, React, PostgreSQL &amp; Voice AI. Built CampusCare &amp; Infosys Springboard AI Platform." />
  <meta property="og:url" content="https://lokesh123999.github.io/" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Senku Lokesh // Full-Stack &amp; AI Engineer" />
  <meta name="twitter:description" content="Interactive cyber-card portfolio. Open to 6-month SWE internships starting Jan 2027." />

  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
          }
        }
      }
    };
  </script>
  <script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"></script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

    body {
      background-color: #05080f;
      color: #e2e8f0;
      font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
    }

    /* Subtle cyber grid overlay */
    .cyber-grid {
      background-image:
        linear-gradient(to right, rgba(16, 185, 129, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(16, 185, 129, 0.05) 1px, transparent 1px),
        radial-gradient(ellipse at 12% 8%, rgba(16, 185, 129, 0.1), transparent 34rem),
        radial-gradient(ellipse at 88% 38%, rgba(6, 182, 212, 0.07), transparent 30rem);
      background-size: 36px 36px, 36px 36px, auto, auto;
    }

    /* Glowing hacker card */
    .cyber-card {
      background: linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(7, 12, 23, 0.88));
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(148, 163, 184, 0.16);
      box-shadow: inset 0 1px rgba(255, 255, 255, 0.035), 0 18px 45px rgba(0, 0, 0, 0.3);
      transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
    }
    .cyber-card:hover {
      transform: translateY(-2px);
      border-color: rgba(16, 185, 129, 0.48);
      box-shadow: inset 0 1px rgba(255, 255, 255, 0.05), 0 0 26px rgba(16, 185, 129, 0.1), 0 20px 42px rgba(0, 0, 0, 0.4);
    }

    .project-card {
      position: relative;
      overflow: hidden;
      border-color: var(--project-accent-border);
    }
    .project-card::before {
      content: '';
      position: absolute;
      inset: 0 12% auto;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--project-accent), transparent);
      pointer-events: none;
    }
    .project-card:hover {
      border-color: var(--project-accent);
      box-shadow: inset 0 1px rgba(255, 255, 255, 0.05), 0 0 26px var(--project-accent-glow), 0 20px 42px rgba(0, 0, 0, 0.4);
    }
    .project-card[data-accent="emerald"] {
      --project-accent: #34d399;
      --project-accent-border: rgba(52, 211, 153, 0.28);
      --project-accent-glow: rgba(52, 211, 153, 0.12);
    }
    .project-card[data-accent="cyan"] {
      --project-accent: #22d3ee;
      --project-accent-border: rgba(34, 211, 238, 0.28);
      --project-accent-glow: rgba(34, 211, 238, 0.12);
    }
    .project-card[data-accent="purple"] {
      --project-accent: #c084fc;
      --project-accent-border: rgba(192, 132, 252, 0.28);
      --project-accent-glow: rgba(192, 132, 252, 0.12);
    }
    .project-card[data-accent="amber"] {
      --project-accent: #fbbf24;
      --project-accent-border: rgba(251, 191, 36, 0.28);
      --project-accent-glow: rgba(251, 191, 36, 0.12);
    }

    .neon-text {
      text-shadow: 0 0 14px rgba(16, 185, 129, 0.45);
    }

    .cursor-blink {
      animation: blink 1s step-end infinite;
    }
    @keyframes blink {
      50% { opacity: 0; }
    }

    /* Custom scrollbar */
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: #05080f; }
    ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #10b981; }
  </style>
</head>
<body class="min-h-screen cyber-grid antialiased selection:bg-emerald-500 selection:text-slate-950 relative overflow-x-hidden">

  <!-- Dynamic Matrix / Cyber Rain Canvas -->
  <canvas id="matrix-canvas" class="fixed inset-0 z-0 pointer-events-none opacity-35"></canvas>

  <!-- Sticky Cyber Navbar -->
  <header class="sticky top-0 z-40 border-b border-emerald-500/20 bg-slate-950/80 backdrop-blur-md">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
      <a href="#top" class="flex items-center gap-2.5 font-mono font-bold text-emerald-400 shrink-0">
        <span class="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/50 flex items-center justify-center text-xs tracking-wider shadow-[0_0_12px_rgba(16,185,129,0.3)]">
          &gt;_
        </span>
        <span class="text-sm sm:text-base tracking-tight text-slate-100">senku<span class="text-emerald-400">.lokesh</span></span>
      </a>

      <nav class="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-wider text-slate-400">
        <a href="#bento" class="hover:text-emerald-400 transition-colors">01.Overview</a>
        <a href="#projects" class="hover:text-emerald-400 transition-colors">02.Projects</a>
        <a href="#skills" class="hover:text-emerald-400 transition-colors">03.Stack</a>
        <a href="#contact" class="hover:text-emerald-400 transition-colors">04.Connect</a>
      </nav>

      <div class="flex items-center gap-2">
        <button id="fx-toggle" type="button" aria-pressed="true" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-mono text-[11px] font-semibold border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-colors">
          <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
          <span id="fx-label">FX: ON</span>
        </button>
        <button id="open-kit-btn" type="button" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors shadow-[0_0_14px_rgba(16,185,129,0.35)]">
          <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
          Deploy &amp; Bio
        </button>
        <button id="mobile-menu-btn" type="button" aria-label="Menu" class="md:hidden p-2 rounded-lg border border-slate-800 text-slate-300 hover:border-emerald-500/50">
          <i data-lucide="menu" class="w-4 h-4"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Nav -->
    <div id="mobile-menu" class="hidden md:hidden border-t border-emerald-500/20 bg-slate-950/95 px-4 py-3 space-y-2 font-mono text-xs">
      <a href="#bento" class="mobile-nav-link block py-1.5 text-slate-300 hover:text-emerald-400">01.Overview</a>
      <a href="#projects" class="mobile-nav-link block py-1.5 text-slate-300 hover:text-emerald-400">02.Projects</a>
      <a href="#skills" class="mobile-nav-link block py-1.5 text-slate-300 hover:text-emerald-400">03.Stack</a>
      <a href="#contact" class="mobile-nav-link block py-1.5 text-slate-300 hover:text-emerald-400">04.Connect</a>
      <button id="mobile-kit-btn" type="button" class="w-full text-left py-1.5 text-emerald-400 font-semibold">Deploy &amp; Social Bio Kit</button>
    </div>
  </header>

  <main id="top" class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">

    <!-- Bento Hero Section -->
    <section id="bento" class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">

      <!-- Main Identity Card (7 cols) -->
      <div class="lg:col-span-7 cyber-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
        <div class="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 mb-5">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            SYS.STATUS: ONLINE // OPEN FOR JAN 2027 SWE INTERNSHIP
          </div>

          <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Senku <span class="text-emerald-400 neon-text">Lokesh</span>
          </h1>

          <div class="mt-2 font-mono text-sm sm:text-base text-cyan-300 flex items-center gap-2">
            <span>&gt;</span>
            <span id="dynamic-role">Full-Stack &amp; AI Software Engineer</span><span class="cursor-blink text-emerald-400">_</span>
          </div>

          <p class="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            7th-semester B.Tech CSE builder at <span class="text-white font-medium">The ICFAI University, Raipur</span>. I engineer high-throughput <span class="text-emerald-300 font-mono text-xs sm:text-sm">Python / FastAPI</span> backends, reactive <span class="text-cyan-300 font-mono text-xs sm:text-sm">React</span> interfaces, and voice-first AI systems.
          </p>
        </div>

        <div class="mt-7 flex flex-wrap items-center gap-3">
          <a href="#projects" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-all shadow-[0_0_18px_rgba(16,185,129,0.35)]">
            <i data-lucide="terminal" class="w-4 h-4"></i>
            EXPLORE_PROJECTS
          </a>
          <button id="copy-email-hero" type="button" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-semibold border border-slate-700 bg-slate-900/80 text-slate-200 hover:border-emerald-400/60 hover:text-emerald-300 transition-colors">
            <i data-lucide="copy" class="w-4 h-4"></i>
            COPY_EMAIL
          </button>
          <a href="https://github.com/LOKESH123999" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-semibold border border-slate-700 bg-slate-900/80 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors">
            <i data-lucide="github" class="w-4 h-4"></i>
            GITHUB
          </a>
          <a href="https://builder.aws.com/community/@lokeshsenku33" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-semibold border border-slate-700 bg-slate-900/80 text-slate-200 hover:border-amber-400/60 hover:text-amber-300 transition-colors">
            <i data-lucide="cloud" class="w-4 h-4 text-amber-400"></i>
            AWS
          </a>
        </div>
      </div>

      <!-- Interactive Live Terminal Card (5 cols) -->
      <div class="lg:col-span-5 cyber-card rounded-2xl flex flex-col overflow-hidden">
        <div class="px-4 py-2.5 bg-slate-900/95 border-b border-emerald-500/20 flex items-center justify-between">
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
          </div>
          <span class="font-mono text-[11px] text-slate-400">senku@dev-shell: ~</span>
          <button id="clear-term-btn" type="button" class="font-mono text-[10px] text-slate-500 hover:text-emerald-400">CLEAR</button>
        </div>

        <div id="terminal-output" class="p-4 font-mono text-xs space-y-2 flex-1 overflow-y-auto max-h-64 text-slate-300">
          <div class="text-emerald-400">$ ./boot_portfolio.sh --user="Senku Lokesh"</div>
          <div class="text-slate-400">[OK] Loaded 4 flagship builds &amp; 14+ core technologies.</div>
          <div class="text-cyan-300">Type a command below or click a quick-run chip:</div>
        </div>

        <div class="px-3 py-2 border-t border-slate-800/80 bg-slate-950/60 flex flex-wrap gap-1.5">
          <button type="button" data-cmd="whoami" class="term-chip px-2 py-1 rounded bg-slate-900 border border-slate-700 font-mono text-[10px] text-emerald-300 hover:border-emerald-400">whoami</button>
          <button type="button" data-cmd="projects" class="term-chip px-2 py-1 rounded bg-slate-900 border border-slate-700 font-mono text-[10px] text-cyan-300 hover:border-cyan-400">ls projects</button>
          <button type="button" data-cmd="awards" class="term-chip px-2 py-1 rounded bg-slate-900 border border-slate-700 font-mono text-[10px] text-purple-300 hover:border-purple-400">cat awards</button>
          <button type="button" data-cmd="hire" class="term-chip px-2 py-1 rounded bg-slate-900 border border-slate-700 font-mono text-[10px] text-amber-300 hover:border-amber-400">sudo hire</button>
        </div>

        <form id="terminal-form" class="px-3 py-2.5 bg-slate-950 border-t border-emerald-500/20 flex items-center gap-2 font-mono text-xs">
          <span class="text-emerald-400 font-bold">$</span>
          <input id="terminal-input" type="text" autocomplete="off" placeholder="try 'help', 'whoami', 'projects'..." class="w-full bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none" />
        </form>
      </div>

      <!-- 4 Mini Bento Metric Cards (12 cols total) -->
      <div class="lg:col-span-3 cyber-card rounded-2xl p-4 flex items-center gap-3.5">
        <div class="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
          <i data-lucide="cpu" class="w-5 h-5"></i>
        </div>
        <div>
          <div class="font-mono text-[11px] text-slate-400">PRIMARY_STACK</div>
          <div class="text-sm font-bold text-white">Python · FastAPI · React</div>
        </div>
      </div>

      <div class="lg:col-span-3 cyber-card rounded-2xl p-4 flex items-center gap-3.5">
        <div class="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
          <i data-lucide="mic" class="w-5 h-5"></i>
        </div>
        <div>
          <div class="font-mono text-[11px] text-slate-400">HACKATHON_BUILD</div>
          <div class="text-sm font-bold text-white">India Runs on Voice</div>
        </div>
      </div>

      <div class="lg:col-span-3 cyber-card rounded-2xl p-4 flex items-center gap-3.5">
        <div class="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
          <i data-lucide="award" class="w-5 h-5"></i>
        </div>
        <div>
          <div class="font-mono text-[11px] text-slate-400">RECOGNITION</div>
          <div class="text-sm font-bold text-white">Top 14 · Startup CG</div>
        </div>
      </div>

      <div class="lg:col-span-3 cyber-card rounded-2xl p-4 flex items-center gap-3.5">
        <div class="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
          <i data-lucide="graduation-cap" class="w-5 h-5"></i>
        </div>
        <div>
          <div class="font-mono text-[11px] text-slate-400">DEGREE_TARGET</div>
          <div class="text-sm font-bold text-white">B.Tech CSE · 2027</div>
        </div>
      </div>
    </section>

    <!-- Dynamic Project Cards Section -->
    <section id="projects" class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div class="font-mono text-xs text-emerald-400 uppercase tracking-widest">// 02. DEPLOYED_MODULES</div>
          <h2 class="mt-1 text-2xl sm:text-3xl font-extrabold text-white">Interactive Project Cards</h2>
        </div>

        <div id="project-filters" class="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-emerald-500/25">
          <button type="button" data-filter="all" class="filter-btn px-3 py-1.5 rounded-lg font-mono text-xs font-semibold bg-emerald-500 text-slate-950 transition-all">ALL [4]</button>
          <button type="button" data-filter="ai" class="filter-btn px-3 py-1.5 rounded-lg font-mono text-xs font-semibold text-slate-400 hover:text-emerald-300 transition-all">AI_&_VOICE</button>
          <button type="button" data-filter="fullstack" class="filter-btn px-3 py-1.5 rounded-lg font-mono text-xs font-semibold text-slate-400 hover:text-emerald-300 transition-all">FULL_STACK</button>
        </div>
      </div>

      <div id="active-skill-banner" class="hidden items-center justify-between px-4 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 font-mono text-xs text-cyan-300">
        <span>Filtering by stack: <strong id="active-skill-name"></strong></span>
        <button id="clear-skill-filter" type="button" class="text-rose-400 hover:underline font-semibold">Reset</button>
      </div>

      <div id="projects-grid" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Populated dynamically -->
      </div>
    </section>

    <!-- Interactive Tech Stack & Timeline Grid -->
    <section id="skills" class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <!-- Skills Matrix (7 cols) -->
      <div class="lg:col-span-7 cyber-card rounded-2xl p-6 space-y-5">
        <div>
          <div class="font-mono text-xs text-emerald-400 uppercase tracking-widest">// 03. CAPABILITY_MATRIX</div>
          <h2 class="mt-1 text-xl sm:text-2xl font-bold text-white">Tech Stack &amp; Interactive Filter</h2>
          <p class="mt-1 text-xs text-slate-400">Click any technology chip below to filter matching projects above.</p>
        </div>

        <div class="space-y-4">
          <div>
            <div class="flex justify-between font-mono text-xs mb-1.5">
              <span class="text-slate-300">Python · FastAPI · REST APIs</span>
              <span class="text-emerald-400">92%</span>
            </div>
            <div class="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full" style="width: 92%"></div>
            </div>
          </div>

          <div>
            <div class="flex justify-between font-mono text-xs mb-1.5">
              <span class="text-slate-300">React.js · Tailwind CSS · JavaScript</span>
              <span class="text-cyan-400">86%</span>
            </div>
            <div class="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-cyan-500 to-indigo-400 rounded-full" style="width: 86%"></div>
            </div>
          </div>

          <div>
            <div class="flex justify-between font-mono text-xs mb-1.5">
              <span class="text-slate-300">PostgreSQL · MySQL · SQLite · JWT/RBAC</span>
              <span class="text-purple-400">84%</span>
            </div>
            <div class="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div class="h-full bg-gradient-to-r from-purple-500 to-pink-400 rounded-full" style="width: 84%"></div>
            </div>
          </div>
        </div>

        <div id="skill-chips" class="pt-2 flex flex-wrap gap-2">
          <!-- Populated dynamically -->
        </div>
      </div>

      <!-- Milestones Card (5 cols) -->
      <div class="lg:col-span-5 cyber-card rounded-2xl p-6 space-y-5">
        <div>
          <div class="font-mono text-xs text-cyan-400 uppercase tracking-widest">// EXECUTION_LOG</div>
          <h2 class="mt-1 text-xl sm:text-2xl font-bold text-white">Milestones</h2>
        </div>

        <div class="space-y-4 text-sm">
          <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-white">India Runs on Voice</span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">2026</span>
            </div>
            <p class="mt-1 text-xs text-slate-400">Round 2 Builder (Scaler × Wispr Flow). Built CampusCare voice-first healthcare app.</p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-white">Infosys Springboard</span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300">INTERN</span>
            </div>
            <p class="mt-1 text-xs text-slate-400">Shipped 11-module AI Research &amp; Innovation Platform (React 18 + FastAPI + PostgreSQL).</p>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
            <div class="flex items-center justify-between gap-2">
              <span class="font-bold text-white">Startup Chhattisgarh</span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-purple-500/15 text-purple-300">TOP 14</span>
            </div>
            <p class="mt-1 text-xs text-slate-400">Finalist for Blood Donation &amp; Emergency Matching Platform with Twilio SMS alerts.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Card Section -->
    <section id="contact" class="cyber-card rounded-2xl p-6 sm:p-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <div class="font-mono text-xs text-emerald-400 uppercase tracking-widest">// 04. ESTABLISH_UPLINK</div>
          <h2 class="mt-1 text-2xl sm:text-3xl font-extrabold text-white">Ping Me for 2027 Roles</h2>
          <p class="mt-2 text-sm text-slate-300">
            Available for a 6-month Software Engineering Internship starting January 2027. Reach out directly or open the Deploy Kit to host this on GitHub Pages.
          </p>

          <div class="mt-6 space-y-3 font-mono text-xs">
            <div class="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 border border-slate-800">
              <span class="text-slate-200 truncate">lokeshsenku@gmail.com</span>
              <button type="button" data-copy="lokeshsenku@gmail.com" class="copy-btn text-emerald-400 hover:underline font-semibold ml-2 shrink-0">COPY</button>
            </div>
            <div class="flex items-center justify-between p-3 rounded-xl bg-slate-900/90 border border-slate-800">
              <span class="text-slate-200 truncate">+91 6303645747</span>
              <button type="button" data-copy="+91 6303645747" class="copy-btn text-emerald-400 hover:underline font-semibold ml-2 shrink-0">COPY</button>
            </div>
          </div>
        </div>

        <form id="contact-form" class="space-y-3.5">
          <input id="sender-name" type="text" required placeholder="Your Name / Handle" class="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-950/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
          <input id="sender-email" type="email" required placeholder="you@company.com" class="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-950/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500" />
          <textarea id="sender-message" rows="3" required placeholder="Message payload..." class="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-950/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"></textarea>
          <button type="submit" class="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors">
            <i data-lucide="send" class="w-4 h-4"></i>
            TRANSMIT_MESSAGE
          </button>
        </form>
      </div>
    </section>
  </main>

  <footer class="relative z-10 border-t border-emerald-500/15 py-6 text-center font-mono text-xs text-slate-500">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p>SENKU LOKESH // BUILT FOR GITHUB PAGES &amp; SOCIAL PLATFORMS</p>
      <button id="footer-kit-btn" type="button" class="text-emerald-400 hover:underline font-semibold">Open GitHub Pack Deploy &amp; Bio Kit</button>
    </div>
  </footer>

  <!-- Project Inspector Modal -->
  <div id="project-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
    <div class="w-full max-w-lg cyber-card rounded-2xl overflow-hidden">
      <div class="p-5 border-b border-emerald-500/20 flex items-start justify-between gap-4">
        <div>
          <span id="modal-badge" class="inline-block px-2.5 py-0.5 rounded font-mono text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 mb-2"></span>
          <h3 id="modal-title" class="text-lg sm:text-xl font-bold text-white"></h3>
        </div>
        <button id="close-project-modal" type="button" aria-label="Close" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div class="p-5 space-y-4 text-sm text-slate-300">
        <p id="modal-summary" class="leading-relaxed"></p>
        <div>
          <h4 class="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-2">Architecture &amp; Highlights</h4>
          <ul id="modal-highlights" class="space-y-1.5 list-disc pl-5 text-slate-300"></ul>
        </div>
        <div>
          <h4 class="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-2">Modules / Stack</h4>
          <div id="modal-stack" class="flex flex-wrap gap-1.5"></div>
        </div>
      </div>
      <div class="px-5 py-4 bg-slate-950/80 border-t border-emerald-500/20 flex justify-end">
        <a href="https://github.com/LOKESH123999" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-mono text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400">
          <i data-lucide="github" class="w-3.5 h-3.5"></i>
          VIEW_REPO
        </a>
      </div>
    </div>
  </div>

  <!-- Deploy & Social Bio Kit Modal -->
  <div id="kit-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
    <div class="w-full max-w-xl cyber-card rounded-2xl overflow-hidden max-h-[90vh] flex flex-col">
      <div class="p-5 border-b border-emerald-500/20 flex items-center justify-between">
        <h3 class="font-mono text-sm sm:text-base font-bold text-emerald-400">GITHUB_PACK_DEPLOY &amp; SOCIAL_KIT</h3>
        <button id="close-kit-modal" type="button" aria-label="Close" class="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div class="p-5 space-y-5 overflow-y-auto text-sm text-slate-300">
        <div>
          <div class="flex items-center justify-between mb-1.5">
            <span class="font-mono text-xs uppercase text-cyan-400">Social Bio (LinkedIn / X / GitHub)</span>
            <button id="copy-bio-btn" type="button" class="font-mono text-xs text-emerald-400 hover:underline font-semibold">COPY_BIO</button>
          </div>
          <p id="social-bio-text" class="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-200">
            B.Tech CSE '27 | Full-Stack &amp; AI Engineer (Python, FastAPI, React, PostgreSQL). Built CampusCare (India Runs on Voice) &amp; Infosys Springboard AI Platform. Open to Jan 2027 SWE Internships.
          </p>
        </div>

        <div class="space-y-2">
          <h4 class="font-mono text-xs uppercase text-emerald-400">Host Free with GitHub Student Developer Pack</h4>
          <ol class="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
            <li>Create repo <code class="px-1.5 py-0.5 rounded bg-slate-900 text-emerald-300">LOKESH123999.github.io</code> on GitHub and upload this file as <code class="px-1.5 py-0.5 rounded bg-slate-900 text-emerald-300">index.html</code>.</li>
            <li>Enable <span class="text-white font-semibold">Settings &rarr; Pages &rarr; Deploy from main branch</span>.</li>
            <li>Claim your free 1-year <code class="px-1.5 py-0.5 rounded bg-slate-900 text-cyan-300">.me</code> (Namecheap) or <code class="px-1.5 py-0.5 rounded bg-slate-900 text-cyan-300">.tech</code> / <code class="px-1.5 py-0.5 rounded bg-slate-900 text-cyan-300">.dev</code> domain from your GitHub Student Developer Pack and point its <code class="px-1.5 py-0.5 rounded bg-slate-900 text-emerald-300">CNAME</code> to <code class="px-1.5 py-0.5 rounded bg-slate-900 text-emerald-300">lokesh123999.github.io</code>.</li>
          </ol>
        </div>
      </div>
    </div>
  </div>

  <!-- Toast -->
  <div id="toast" class="pointer-events-none fixed bottom-5 right-5 z-50 translate-y-4 opacity-0 transition-all duration-200 px-4 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-mono text-xs font-bold shadow-lg">
    COPIED
  </div>

  <script>
    const PROJECTS = [
      {
        id: 'campuscare',
        title: 'CampusCare // Voice-First Healthcare',
        badge: 'ROUND_2 // INDIA_RUNS_ON_VOICE',
        categories: ['ai', 'fullstack'],
        accent: 'emerald',
        summary: 'Voice-first React + FastAPI web prototype helping Indian college hostel students locate nearby affordable clinics in Hinglish, English, Telugu, or Odia.',
        highlights: [
          'Built with React (Tailwind CSS) frontend and Python FastAPI backend on Docker Compose.',
          'Includes noisy-environment fallback controls and automated emergency keyword routing.',
          'Advanced to Round 2 (The Build) in Scaler × Wispr Flow Track 02: Healthcare.'
        ],
        stack: ['React', 'Tailwind CSS', 'FastAPI', 'Docker Compose', 'Voice AI']
      },
      {
        id: 'research-intel',
        title: 'AI Research & Innovation Intelligence',
        badge: 'ENTERPRISE // INFOSYS_SPRINGBOARD',
        categories: ['ai', 'fullstack'],
        accent: 'cyan',
        summary: '11-module intelligence platform surfacing research paper insights, funding opportunities, patent clustering, and TRL scoring.',
        highlights: [
          'Secured with JWT authentication and Role-Based Access Control (RBAC).',
          'Normalized PostgreSQL database paired with FastAPI REST endpoints.',
          'Built with React 18 across 11–12 integrated analytics modules.'
        ],
        stack: ['React 18', 'Python', 'FastAPI', 'PostgreSQL', 'JWT / RBAC']
      },
      {
        id: 'blood-donation',
        title: 'Blood Donation & Emergency Matching',
        badge: 'TOP_14 // STARTUP_CHHATTISGARH',
        categories: ['fullstack'],
        accent: 'purple',
        summary: 'Full-stack emergency matching platform connecting blood donors and recipients with automated SMS dispatch.',
        highlights: [
          'Real-time donor-recipient compatibility and location matching via REST APIs.',
          'Automated emergency SMS alerts integrated with Twilio.',
          'Recognized Top 14 in Startup Chhattisgarh state-level innovation.'
        ],
        stack: ['Python', 'REST APIs', 'MySQL', 'Twilio SMS']
      },
      {
        id: 'career-rag',
        title: 'AI Career Assistant & JD Matcher',
        badge: 'OPEN_SOURCE // GITHUB_RAG',
        categories: ['ai'],
        accent: 'amber',
        summary: 'NLP and RAG-powered career tool that scores resume alignment against job descriptions and highlights skill gaps.',
        highlights: [
          'Uses vector embeddings and Retrieval-Augmented Generation (RAG) in Python.',
          'Interactive Streamlit UI for instant resume parsing and JD comparison.',
          'Publicly hosted on GitHub (LOKESH123999).'
        ],
        stack: ['Python', 'Streamlit', 'NLP', 'RAG']
      }
    ];

    const SKILLS = ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Docker Compose', 'JWT / RBAC', 'Tailwind CSS', 'Twilio SMS', 'RAG', 'REST APIs'];
    const ROLES = [
      'Full-Stack & AI Software Engineer',
      'Python · FastAPI · React Architect',
      'Voice-First & RAG Systems Builder'
    ];

    let activeFilter = 'all';
    let activeSkill = null;
    let fxEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let toastTimer = null;
    let matrixInterval = null;

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('translate-y-4', 'opacity-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.add('translate-y-4', 'opacity-0'), 2200);
    }

    function copyText(text, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(label + ' COPIED')).catch(() => fallbackCopy(text, label));
      } else {
        fallbackCopy(text, label);
      }
    }

    function fallbackCopy(text, label) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        showToast(document.execCommand('copy') ? label + ' COPIED' : 'COPY FAILED');
      } catch (e) {
        showToast('COPY FAILED');
      } finally {
        document.body.removeChild(ta);
      }
    }

    function renderProjects() {
      const grid = document.getElementById('projects-grid');
      const banner = document.getElementById('active-skill-banner');
      if (activeSkill) {
        banner.classList.remove('hidden');
        banner.classList.add('flex');
        document.getElementById('active-skill-name').textContent = activeSkill;
      } else {
        banner.classList.add('hidden');
        banner.classList.remove('flex');
      }

      const filtered = PROJECTS.filter(p => {
        const catOk = activeFilter === 'all' || p.categories.includes(activeFilter);
        const skillOk = !activeSkill || p.stack.some(s => s.toLowerCase().includes(activeSkill.toLowerCase()));
        return catOk && skillOk;
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="md:col-span-2 cyber-card rounded-2xl p-8 text-center font-mono text-sm text-slate-400">No modules match current filter. Click Reset to view all 4 projects.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(p => `
        <article class="cyber-card project-card rounded-2xl p-6 flex flex-col justify-between" data-accent="${p.accent}">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-2.5 py-0.5 rounded font-mono text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">${p.badge}</span>
              <span class="font-mono text-[10px] text-slate-500">ID: ${p.id.toUpperCase()}</span>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white">${p.title}</h3>
            <p class="mt-2 text-sm text-slate-300 leading-relaxed">${p.summary}</p>
          </div>
          <div class="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
            <div class="flex flex-wrap gap-1.5">
              ${p.stack.slice(0, 3).map(s => `<span class="px-2 py-0.5 rounded font-mono text-[10px] bg-slate-900 border border-slate-700 text-slate-300">${s}</span>`).join('')}
            </div>
            <button type="button" data-project-id="${p.id}" class="open-project-btn shrink-0 inline-flex items-center gap-1 font-mono text-xs font-bold text-emerald-400 hover:text-emerald-300">
              INSPECT
              <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </article>
      `).join('');

      if (window.lucide) window.lucide.createIcons();
    }

    function renderSkillChips() {
      const container = document.getElementById('skill-chips');
      container.innerHTML = SKILLS.map(s => {
        const selected = activeSkill === s;
        return `<button type="button" data-skill="${s}" class="skill-chip px-2.5 py-1 rounded-lg font-mono text-xs border transition-all ${selected ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold' : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-cyan-400/60'}">${s}</button>`;
      }).join('');
    }

    function openProjectModal(id) {
      const p = PROJECTS.find(item => item.id === id);
      if (!p) return;
      document.getElementById('modal-badge').textContent = p.badge;
      document.getElementById('modal-title').textContent = p.title;
      document.getElementById('modal-summary').textContent = p.summary;
      document.getElementById('modal-highlights').innerHTML = p.highlights.map(h => `<li>${h}</li>`).join('');
      document.getElementById('modal-stack').innerHTML = p.stack.map(s => `<span class="px-2.5 py-1 rounded font-mono text-xs bg-slate-900 border border-slate-700 text-emerald-300">${s}</span>`).join('');
      document.getElementById('project-modal').classList.remove('hidden');
    }

    function runTerminalCommand(raw) {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      const out = document.getElementById('terminal-output');
      const line = document.createElement('div');
      line.className = 'text-emerald-400';
      line.textContent = '$ ' + raw;
      out.appendChild(line);

      const resp = document.createElement('div');
      resp.className = 'text-slate-300';

      if (cmd === 'clear') {
        out.innerHTML = '';
        return;
      } else if (cmd === 'help') {
        resp.textContent = 'Commands: whoami, projects, awards, skills, hire, clear';
      } else if (cmd === 'whoami') {
        resp.textContent = 'Senku Lokesh | 7th-Sem B.Tech CSE @ ICFAI Raipur | Python, FastAPI, React, PostgreSQL';
      } else if (cmd === 'projects' || cmd === 'ls projects') {
        resp.textContent = '1) CampusCare (Voice AI)  2) AI Research Platform (11 modules)  3) Blood Donation Matching  4) AI Career RAG';
      } else if (cmd === 'awards' || cmd === 'cat awards') {
        resp.textContent = 'Top 14 Finalist @ Startup Chhattisgarh | Round 2 Builder @ India Runs on Voice (Scaler x Wispr Flow)';
      } else if (cmd === 'skills') {
        resp.textContent = SKILLS.join(' · ');
      } else if (cmd === 'hire' || cmd === 'sudo hire') {
        resp.className = 'text-cyan-300';
        resp.textContent = 'Access granted! Email: lokeshsenku@gmail.com | Open for Jan 2027 6-month SWE Internship.';
      } else {
        resp.className = 'text-rose-400';
        resp.textContent = `Command not found: ${raw}. Type 'help' for available commands.`;
      }

      out.appendChild(resp);
      out.scrollTop = out.scrollHeight;
    }

    function startMatrix() {
      const canvas = document.getElementById('matrix-canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const chars = '01アイウエオカキクケコPYTHONFASTAPIREACT';
      const fontSize = 14;
      const columns = Math.floor(canvas.width / fontSize);
      const drops = Array(columns).fill(1);

      if (matrixInterval) clearInterval(matrixInterval);
      matrixInterval = setInterval(() => {
        if (!fxEnabled) return;
        ctx.fillStyle = 'rgba(5, 8, 15, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#10b981';
        ctx.font = fontSize + 'px JetBrains Mono, monospace';
        for (let i = 0; i < drops.length; i++) {
          const text = chars[Math.floor(Math.random() * chars.length)];
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);
          if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      }, 55);
    }

    document.addEventListener('DOMContentLoaded', () => {
      renderProjects();
      renderSkillChips();
      document.getElementById('fx-label').textContent = fxEnabled ? 'FX: ON' : 'FX: OFF';
      document.getElementById('fx-toggle').setAttribute('aria-pressed', String(fxEnabled));
      document.getElementById('matrix-canvas').style.opacity = fxEnabled ? '0.35' : '0';
      if (fxEnabled) startMatrix();
      if (window.lucide) window.lucide.createIcons();

      window.addEventListener('resize', () => {
        if (fxEnabled) startMatrix();
      });

      // Role cycler
      let roleIdx = 0;
      setInterval(() => {
        roleIdx = (roleIdx + 1) % ROLES.length;
        document.getElementById('dynamic-role').textContent = ROLES[roleIdx];
      }, 3400);

      // FX Toggle
      document.getElementById('fx-toggle').addEventListener('click', () => {
        fxEnabled = !fxEnabled;
        document.getElementById('fx-label').textContent = fxEnabled ? 'FX: ON' : 'FX: OFF';
        document.getElementById('fx-toggle').setAttribute('aria-pressed', String(fxEnabled));
        document.getElementById('matrix-canvas').style.opacity = fxEnabled ? '0.35' : '0';
        if (fxEnabled) {
          startMatrix();
        } else {
          clearInterval(matrixInterval);
          matrixInterval = null;
        }
      });

      // Mobile Menu
      const mobileMenu = document.getElementById('mobile-menu');
      document.getElementById('mobile-menu-btn').addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
      document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', () => mobileMenu.classList.add('hidden')));

      // Terminal
      document.getElementById('terminal-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('terminal-input');
        runTerminalCommand(input.value);
        input.value = '';
      });
      document.querySelectorAll('.term-chip').forEach(chip => {
        chip.addEventListener('click', () => runTerminalCommand(chip.dataset.cmd));
      });
      document.getElementById('clear-term-btn').addEventListener('click', () => runTerminalCommand('clear'));

      // Project Filters
      document.getElementById('project-filters').addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach(b => {
          b.classList.remove('bg-emerald-500', 'text-slate-950');
          b.classList.add('text-slate-400');
        });
        btn.classList.add('bg-emerald-500', 'text-slate-950');
        btn.classList.remove('text-slate-400');
        renderProjects();
      });

      // Skill Chip Filter
      document.getElementById('skill-chips').addEventListener('click', (e) => {
        const chip = e.target.closest('.skill-chip');
        if (!chip) return;
        const skill = chip.dataset.skill;
        activeSkill = activeSkill === skill ? null : skill;
        renderSkillChips();
        renderProjects();
      });
      document.getElementById('clear-skill-filter').addEventListener('click', () => {
        activeSkill = null;
        renderSkillChips();
        renderProjects();
      });

      // Modals
      const projectModal = document.getElementById('project-modal');
      document.getElementById('projects-grid').addEventListener('click', (e) => {
        const btn = e.target.closest('.open-project-btn');
        if (btn) openProjectModal(btn.dataset.projectId);
      });
      document.getElementById('close-project-modal').addEventListener('click', () => projectModal.classList.add('hidden'));
      projectModal.addEventListener('click', (e) => { if (e.target === projectModal) projectModal.classList.add('hidden'); });

      const kitModal = document.getElementById('kit-modal');
      const openKit = () => { mobileMenu.classList.add('hidden'); kitModal.classList.remove('hidden'); };
      document.getElementById('open-kit-btn').addEventListener('click', openKit);
      document.getElementById('mobile-kit-btn').addEventListener('click', openKit);
      document.getElementById('footer-kit-btn').addEventListener('click', openKit);
      document.getElementById('close-kit-modal').addEventListener('click', () => kitModal.classList.add('hidden'));
      kitModal.addEventListener('click', (e) => { if (e.target === kitModal) kitModal.classList.add('hidden'); });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          projectModal.classList.add('hidden');
          kitModal.classList.add('hidden');
        }
      });

      // Copy & Contact
      document.getElementById('copy-email-hero').addEventListener('click', () => copyText('lokeshsenku@gmail.com', 'EMAIL'));
      document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => copyText(btn.dataset.copy, 'CONTACT'));
      });
      document.getElementById('copy-bio-btn').addEventListener('click', () => {
        copyText(document.getElementById('social-bio-text').textContent.trim(), 'SOCIAL BIO');
      });

      document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('sender-name').value.trim();
        const email = document.getElementById('sender-email').value.trim();
        const msg = document.getElementById('sender-message').value.trim();
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
        window.open(`mailto:lokeshsenku@gmail.com?subject=${subject}&body=${body}`, '_blank');
        showToast('OPENING EMAIL COMPOSER...');
        e.target.reset();
      });
    });
  </script>
</body>
</html>