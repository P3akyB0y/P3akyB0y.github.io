import React, { useEffect, useRef, useState, useLayoutEffect } from "react";
import { motion } from "framer-motion";

// TerminalPortfolio.jsx
// Interactive Linux-terminal-style portfolio for Nicholas Broussard.
// React + Tailwind + Framer Motion. Amber CRT theme.

export default function TerminalPortfolio() {
  // === Profile ===
  const PROFILE = {
    name: "Nicholas Broussard",
    handle: "@P3akyB0y",
    role: "Cybersecurity Professional",
    location: "Spring, TX",
    bio:
      "Cybersecurity professional focused on security automation, threat detection, and endpoint hardening. PowerShell scripting, MDR platforms, and blue/red team operations. Actively pursuing OSCP and OSWP.",
    resumeLink: "/NBroussardResume.pdf",
  };

  // === Resume data ===
  const EDUCATION = [
    {
      school: "The University of Tulsa",
      degree: "M.S. Cybersecurity",
      dates: "Est. December 2028",
      location: "Tulsa, OK",
    },
    {
      school: "Sam Houston State University",
      degree: "B.S. Cybersecurity",
      dates: "Sep 2019 – Dec 2024",
      location: "Huntsville, TX",
    },
  ];

  const CERTIFICATIONS = [
    { name: "CompTIA Security+", date: "Mar 28, 2025", id: "COMP001022756901" },
    { name: "CompTIA Network+", date: "Aug 3, 2025", id: "COMP001022756901" },
    { name: "Microsoft Azure AZ-900", date: "Est. February 2026" },
    { name: "OSCP", date: "In progress" },
    { name: "OSWP", date: "In progress" },
  ];

  const COURSEWORK = [
    "Cyber Warfare",
    "Information Security",
    "Malware",
    "Network Security and Cryptography",
    "Digital Forensics I",
    "Digital Forensics II",
    "Software Engineering",
    "Data Mining",
    "Computer Networks",
  ];

  const SKILLS = {
    "Security Tools": [
      "Metasploit",
      "Burp Suite",
      "Nmap",
      "Wireshark",
      "Blackpoint MDR",
      "Splunk",
      "Huntress",
    ],
    "Languages": ["Python", "PowerShell", "Ada", "Java", "SQL", "YAML"],
    "Infrastructure/Monitoring": [
      "Docker",
      "K3s",
      "Helm",
      "Prometheus",
      "Grafana",
      "Active Directory",
    ],
    "Operating Systems": ["Kali Linux", "Debian", "Windows 10/11", "macOS"],
  };

  const TRAINING = [
    { platform: "TryHackMe", url: "https://tryhackme.com/p/nbroussard0710" },
    { platform: "Hack The Box", url: "Student ID: HTB-02DE07775B" },
  ];

  const PROJECTS = [
    {
      title: "Intruwatch — Host-Based Intrusion Detection System",
      desc:
        "Python HIDS using Scapy and Pyshark to monitor files, processes, and network traffic. Matplotlib/NumPy for analytics; simulated triage scenarios for IR.",
      tech: ["Python", "Scapy", "Pyshark", "Matplotlib", "NumPy"],
      url: "https://github.com/P3akyB0y",
    },
    {
      title: "Bearkat Association for Security & Hacking (BASH)",
      desc:
        "Co-founded mentorship program for Digital Forensics students. Competed in CCDC Regionals (AD/ACL focus) and HiveStorm CTFs (forensic analysis of compromised systems).",
      tech: ["CCDC", "HiveStorm", "Active Directory", "Forensics"],
      url: "#",
    },
  ];

  const ONGOING_PROJECTS = [
    {
      title: "Raspberry Pi Kubernetes Cluster",
      desc:
        "3-node K3s cluster on Raspberry Pi simulating secure microservice infrastructure. Docker + Helm deployments; Prometheus/Grafana monitoring.",
      tech: ["K3s", "Docker", "Helm", "Prometheus", "Grafana"],
      url: "#",
    },
    {
      title: "Personal Home Server",
      desc:
        "Self-hosted infrastructure for personal projects, services, and security experimentation.",
      tech: ["Ubuntu", "Docker", "Networking"],
      url: "#",
    },
    {
      title: "This Terminal Portfolio",
      desc:
        "The very site you're using right now. React + Vite + Tailwind SPA with a bash-like command dispatcher.",
      tech: ["React", "Vite", "Tailwind", "Framer Motion"],
      url: "https://github.com/P3akyB0y/P3akyB0y.github.io",
    },
  ];

  const workExperience = [
    {
      company: "Northrock Cybersecurity",
      title: "Field Technician",
      dates: "Aug 2024 – Present",
      location: "Spring, TX",
      bullets: [
        "Developed PowerShell scripts to automate endpoint hardening, security tasks, and system monitoring.",
        "Deployed and managed Huntress and Blackpoint Snap Defense to monitor, detect, and remediate threats.",
        "Participated in incident-response efforts during dealership IT transitions — system rebuilds, workstation reimaging, and network hardening.",
        "Administered Active Directory: GPOs, domain policies, and access control for secure identity management.",
        "Installed and configured next-generation firewalls, switches, and UniFi access points.",
        "Maintained ISO 21007 compliance, customizing frameworks for large automotive dealership environments.",
        "Provided helpdesk and CRM support (CDK, Reynolds & Reynolds), including password resets and account management.",
      ],
    },
  ];

  const CONTACT = {
    email: "NBroussard0710@gmail.com",
    phone: "832-397-0710",
    linkedin: "https://www.linkedin.com/in/nicholas-broussard",
    github: "https://github.com/P3akyB0y",
  };

  // === Terminal state ===
  const [lines, setLines] = useState([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  const headerRef = useRef(null);
  const controlsRef = useRef(null);
  const [terminalHeight, setTerminalHeight] = useState(null);

  // initial welcome
  useEffect(() => {
    const welcome = [
      `Welcome to ${PROFILE.name}'s portfolio terminal.`,
      `Type 'help' to see all commands, or try: about, projects, skills, certs, wexp, neofetch`,
    ];
    setTimeout(() => setLines(welcome), 300);
    inputRef.current && inputRef.current.focus();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  // detect resume file at runtime
  const [resumeLink, setResumeLink] = useState(PROFILE.resumeLink);
  useEffect(() => {
    let cancelled = false;
    const candidates = ["/NBroussardResume.pdf", "/resume.pdf"];
    (async function findResume() {
      for (const p of candidates) {
        try {
          const res = await fetch(p, { method: "HEAD" });
          if (!cancelled && res && res.ok) {
            setResumeLink(p);
            return;
          }
        } catch (e) {
          // ignore
        }
      }
      if (!cancelled) setResumeLink(PROFILE.resumeLink || "/resume.pdf");
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // compute terminal height
  useLayoutEffect(() => {
    let raf = null;
    const buffer = 48;

    function compute() {
      const winH = window.innerHeight || document.documentElement.clientHeight;
      const headerH = headerRef.current?.offsetHeight || 0;
      const controlsH = controlsRef.current?.offsetHeight || 0;
      const height = Math.max(160, winH - headerH - controlsH - buffer);
      setTerminalHeight(height);
    }

    const schedule = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("resize", schedule);
    window.addEventListener("orientationchange", schedule);
    window.addEventListener("focus", schedule);

    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(schedule);
      if (headerRef.current) ro.observe(headerRef.current);
      if (controlsRef.current) ro.observe(controlsRef.current);
      ro.observe(document.body);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("orientationchange", schedule);
      window.removeEventListener("focus", schedule);
      if (ro) ro.disconnect();
    };
  }, [headerRef, controlsRef]);

  // === Commands ===
  const commandList = [
    "help",
    "about",
    "whoami",
    "skills",
    "projects",
    "ongoing",
    "wexp",
    "education",
    "certs",
    "coursework",
    "training",
    "contact",
    "resume",
    "neofetch",
    "ls",
    "sudo",
    "clear",
  ];

  const commands = {
    help: () => [
      "Available commands:",
      "  help          show this help",
      "  about         who I am",
      "  whoami        short identity",
      "  skills        technical skills",
      "  projects      completed projects",
      "  ongoing       ongoing projects",
      "  wexp          work experience",
      "  education     schools and degrees",
      "  certs         certifications (alias: certifications)",
      "  coursework    relevant coursework",
      "  training      online training platforms",
      "  contact       contact information",
      "  resume        open resume PDF in a new tab",
      "  neofetch      system info, sort of",
      "  ls            list available commands",
      "  sudo          try it",
      "  clear         clear the terminal",
    ],

    about: () => [
      `${PROFILE.name} ${PROFILE.handle}`,
      `${PROFILE.role} — ${PROFILE.location}`,
      "",
      PROFILE.bio,
    ],

    whoami: () => ["nicholas"],

    skills: () => {
      const out = ["Technical Skills:"];
      for (const [category, items] of Object.entries(SKILLS)) {
        out.push(`  ${category}:`);
        out.push(`    ${items.join(", ")}`);
      }
      return out;
    },

    projects: () => [
      "Completed Projects:",
      ...PROJECTS.flatMap((p, i) => [
        "",
        `${i + 1}. ${p.title}`,
        `   ${p.desc}`,
        p.url && p.url !== "#" ? `   → ${p.url}` : "",
        `   tech: ${p.tech.join(", ")}`,
      ]).filter(Boolean),
    ],

    ongoing: () => [
      "Ongoing Projects:",
      ...ONGOING_PROJECTS.flatMap((p, i) => [
        "",
        `${i + 1}. ${p.title}`,
        `   ${p.desc}`,
        p.url && p.url !== "#" ? `   → ${p.url}` : "",
        `   tech: ${p.tech.join(", ")}`,
      ]).filter(Boolean),
    ],

    wexp: () => [
      "Work Experience:",
      ...workExperience.flatMap((w) => [
        "",
        `${w.company} — ${w.title}`,
        `${w.dates}  •  ${w.location}`,
        ...w.bullets.map((b) => `  * ${b}`),
      ]),
    ],

    education: () => [
      "Education:",
      ...EDUCATION.flatMap((e) => [
        "",
        `${e.school}`,
        `  ${e.degree}`,
        `  ${e.dates}  •  ${e.location}`,
      ]),
    ],

    certs: () => [
      "Certifications:",
      ...CERTIFICATIONS.map((c) => {
        const idPart = c.id ? `  (ID: ${c.id})` : "";
        return `  • ${c.name} — ${c.date}${idPart}`;
      }),
    ],

    coursework: () => [
      "Relevant Coursework:",
      ...COURSEWORK.map((c) => `  • ${c}`),
    ],

    training: () => [
      "Online Training & Platforms:",
      ...TRAINING.map((t) => `  • ${t.platform}: ${t.url}`),
    ],

    contact: () => [
      "Contact:",
      `  Email    : ${CONTACT.email}`,
      `  Phone    : ${CONTACT.phone}`,
      `  GitHub   : ${CONTACT.github}`,
      `  LinkedIn : ${CONTACT.linkedin}`,
    ],

    resume: () => {
      window.open(resumeLink || PROFILE.resumeLink, "_blank");
      return ["Opening resume..."];
    },

    neofetch: () => [
      "       _,met$$$$$gg.          nicholas@portfolio",
      "    ,g$$$$$$$$$$$$$$$P.       ------------------",
      "  ,g$$P\"     \"\"\"Y$$.\".        OS       : P3akyOS (Portfolio Edition)",
      " ,$$P'              `$$$.     Host     : P3akyB0y.github.io",
      "',$$P       ,ggs.     `$$b:   Kernel   : React 18.2.0",
      "`d$$'     ,$P\"'   .    $$$    Shell    : bash-like (custom)",
      " $$P      d$'     ,    $$P    WM       : Vite + Tailwind",
      " $$:      $$.   -    ,d$$'    Terminal : TerminalPortfolio.jsx",
      " $$;      Y$b._   _,d$P'      CPU      : Cybersecurity",
      " Y$$.    `.`\"Y$$$$P\"'         Memory   : Ada, Python, PowerShell",
      " `$$b      \"-.__              Uptime   : Aug 2024 – Present",
      "  `Y$$b                       Theme    : Amber CRT",
      "   `Y$$.                      ",
      "     `$$b.                    ",
      "       `Y$$b.                 ",
    ],

    ls: () => [
      commandList.filter((c) => c !== "clear").join("  ") + "  clear",
    ],

    sudo: (args) => {
      const target = (args && args.length) ? args.join(" ") : "";
      if (target) {
        return [
          `[sudo] password for nicholas: `,
          `nicholas is not in the sudoers file. This incident will be reported.`,
        ];
      }
      return [
        "usage: sudo <command>",
        "(spoiler: it won't work — nice try though)",
      ];
    },

    certifications: () => commands.certs(),

    clear: () => {
      setLines([]);
      return [];
    },
  };

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    setLines((l) => [...l, `$ ${cmd}`]);
    setHistory((h) => [...h, cmd]);
    setHistoryIndex(-1);

    const [name, ...args] = cmd.split(" ");
    const handler = commands[name.toLowerCase()];

    if (handler) {
      const res = handler(args);
      if (res && res.length) {
        setTimeout(() => setLines((l) => [...l, ...res]), 150);
      }
    } else {
      setTimeout(
        () => setLines((l) => [...l, `Command not found: ${name} — try 'help'`]),
        150
      );
    }
  }

  function onKeyDown(e) {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const idx = historyIndex === -1 ? history.length - 1 : historyIndex - 1;
      if (idx >= 0) {
        setInput(history[idx]);
        setHistoryIndex(idx);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const idx = historyIndex + 1;
      if (idx >= history.length) {
        setInput("");
        setHistoryIndex(-1);
      } else {
        setInput(history[idx]);
        setHistoryIndex(idx);
      }
    }
  }

  function Prompt() {
    return (
      <div className="flex items-center gap-3 text-sm">
        <span className="text-amber-400">{PROFILE.handle}</span>
        <span className="text-amber-700">:~$</span>
      </div>
    );
  }

  return (
    <div className="h-screen bg-black text-amber-300 p-6 flex items-center justify-center font-mono relative overflow-hidden">
      {/* CRT scanline overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-50 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.45) 0px, rgba(0,0,0,0.45) 1px, transparent 1px, transparent 3px)",
        }}
      />
      {/* Soft amber glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,176,0,0.05) 0%, rgba(0,0,0,0) 60%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-screen-xl mx-auto shadow-2xl border border-amber-900 overflow-hidden h-full relative z-10"
        style={{ boxShadow: "0 0 40px rgba(255,176,0,0.15)" }}
      >
        {/* Header */}
        <div
          ref={headerRef}
          className="relative flex items-center justify-between px-4 py-3 bg-black border-b border-amber-900"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-3 h-3 rounded-full bg-amber-700" />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-amber-300" />
          </div>

          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none text-center">
            <div className="text-sm font-mono leading-tight text-amber-300">
              {PROFILE.name} — terminal
            </div>
            <div className="text-xs text-amber-600 font-mono mt-0.5">
              {PROFILE.role}
            </div>
          </div>

          <div className="text-xs text-amber-600">
            Press{" "}
            <kbd className="px-1 py-0.5 bg-amber-950 border border-amber-900 text-amber-300">
              Enter
            </kbd>{" "}
            to run command
          </div>
        </div>

        {/* Body */}
        <div className="flex h-full">
          {/* Left: terminal */}
          <div className="flex-1 min-w-0 p-4 bg-black flex flex-col">
            <div
              ref={scrollRef}
              style={terminalHeight ? { height: `${terminalHeight}px` } : undefined}
              className="w-full min-w-0 overflow-auto font-mono text-sm leading-relaxed text-amber-300 flex-1"
            >
              {lines.length === 0 && (
                <div className="text-amber-700 italic">
                  terminal cleared. type 'help' to see commands.
                </div>
              )}

              {lines.map((line, idx) => (
                <div key={idx} className="whitespace-pre-wrap py-0.5">
                  {line}
                </div>
              ))}
            </div>

            {/* Input controls */}
            <div ref={controlsRef} className="mt-4 flex items-start gap-3">
              <div className="flex-shrink-0">
                <Prompt />
              </div>

              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                className="flex-1 bg-transparent focus:outline-none border-b border-amber-900 pb-1 font-mono text-sm text-amber-300 caret-amber-400 placeholder-amber-800"
                placeholder="Type a command — 'help'"
                autoFocus
                aria-label="terminal-input"
              />

              <button
                onClick={() => {
                  runCommand(input);
                  setInput("");
                  inputRef.current && inputRef.current.focus();
                }}
                className="ml-2 px-3 py-1 text-xs rounded-md bg-amber-950 hover:bg-amber-900 border border-amber-900 text-amber-300"
              >
                Run
              </button>
            </div>

            <div className="mt-4 text-xs text-amber-700">
              Tip: use{" "}
              <span className="text-amber-400">Arrow Up</span>/
              <span className="text-amber-400">Arrow Down</span> to browse command
              history.
            </div>
          </div>

          {/* Right: sidebar */}
          <aside className="w-80 md:w-96 flex-shrink-0 p-4 border-l border-amber-900 bg-black flex flex-col">
            <div className="flex flex-col items-start gap-3 h-full">
              <div className="w-full flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold text-amber-300">
                    {PROFILE.name}
                  </div>
                  <div className="text-xs text-amber-600">{PROFILE.role}</div>
                  <div className="text-xs text-amber-700">{PROFILE.location}</div>
                </div>
              </div>

              <div className="w-full bg-black border border-amber-900 p-3 rounded-lg">
                <div className="text-xs font-mono text-amber-500">
                  Quick Commands
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {[
                    ["about", "about"],
                    ["whoami", "whoami"],
                    ["projects", "projects"],
                    ["ongoing", "ongoing"],
                    ["skills", "skills"],
                    ["education", "education"],
                    ["certs", "certs"],
                    ["wexp", "work exp"],
                    ["training", "training"],
                    ["contact", "contact"],
                    ["neofetch", "neofetch"],
                  ].map(([cmd, label]) => (
                    <button
                      key={cmd}
                      onClick={() => runCommand(cmd)}
                      className="text-left px-2 py-1.5 rounded bg-black border border-amber-900 hover:bg-amber-950 text-xs text-amber-300"
                    >
                      {label}
                    </button>
                  ))}
                  <button
                    onClick={() =>
                      window.open(resumeLink || PROFILE.resumeLink, "_blank")
                    }
                    className="text-left px-2 py-1.5 rounded bg-amber-950 border border-amber-700 hover:bg-amber-900 text-xs text-amber-200 col-span-2"
                  >
                    open resume.pdf →
                  </button>
                </div>
              </div>

              <div className="w-full">
                <div className="text-xs text-amber-600">Social</div>
                <div className="mt-2 flex flex-wrap gap-3">
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-mono underline text-amber-400 hover:text-amber-300"
                  >
                    GitHub
                  </a>
                  <a
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-mono underline text-amber-400 hover:text-amber-300"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-sm font-mono underline text-amber-400 hover:text-amber-300"
                  >
                    Email
                  </a>
                </div>
              </div>

              <div className="mt-auto text-xs text-amber-700">
                Built with React • Tailwind • Framer Motion
              </div>
            </div>
          </aside>
        </div>
      </motion.div>
    </div>
  );
}
