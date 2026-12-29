import { carWrench, arduino, linux, radioTower, git, python, typescript, reactjs, threejs, bash, cLang, rust, kotlin, gmLogo, aseLogo, hamLogo, dragTree, fencecraft, focusFence, riscvPico, discTracker } from "../assets";
  export const navLinks = [
    { id: "about", title: "About" },
    { id: "projects", title: "Projects" },
    { id: "work", title: "Credentials" },
    { id: "contact", title: "Contact" },
  ];
  export const services = [
    { title: "Automotive Diagnostics", icon: carWrench },
    { title: "Embedded Systems", icon: arduino },
    { title: "Linux & CLI", icon: linux },
    { title: "Extra Class Ham Radio", icon: radioTower },
  ];
  export const technologies = [
    { name: "Linux", icon: linux }, { name: "Git", icon: git },
    { name: "Arduino", icon: arduino }, { name: "Python", icon: python },
    { name: "TypeScript", icon: typescript }, { name: "React", icon: reactjs },
    { name: "Three.js", icon: threejs }, { name: "Bash", icon: bash },
    { name: "C", icon: cLang }, { name: "Rust", icon: rust }, { name: "Kotlin", icon: kotlin },
  ];
  export const experiences = [
    {
      title: "GM ASEP Student",
      company_name: "General Motors — Automotive Service Educational Program",
      icon: gmLogo, iconBg: "#0a1628", date: "2025 – Present",
      points: [
        "Studying GM-specific vehicle systems including powertrain, electrical, HVAC, and advanced diagnostics through a dealer-sponsored cooperative program.",
        "Working hands-on in a GM dealership performing warranty repairs alongside certified technicians.",
        "Proficient with GDS2 and TIS2Web for OEM-level diagnostics and service information.",
      ],
    },
    {
      title: "ASE Certified Technician",
      company_name: "National Institute for Automotive Service Excellence",
      icon: aseLogo, iconBg: "#0a1628", date: "Active",
      badges: [
        { code: "A1", name: "Engine Repair" },
        { code: "A2", name: "Automatic Transmission" },
        { code: "A3", name: "Manual Drive Train & Axles" },
        { code: "A4", name: "Steering & Suspension" },
        { code: "A5", name: "Brakes" },
        { code: "A6", name: "Electrical & Electronics" },
        { code: "A7", name: "Heating & A/C" },
        { code: "A9", name: "Light Vehicle Diesel" },
      ],
    },
    {
      title: "Extra Class Amateur Radio Operator",
      company_name: "Federal Communications Commission (FCC)",
      icon: hamLogo, iconBg: "#0a1628", date: "Active",
      points: [
        "Holds FCC Extra Class license — full access to all amateur frequency privileges.",
        "Hands-on with HF propagation, antenna design, and RF interference diagnosis.",
        "Experiments with SDR, digital modes, and Linux-based signal processing tools.",
      ],
    },
  ];
  export const projects = [
    {
      name: "DragTree",
      description: "NHRA Pro Tree drag strip reaction timer — an Expo React Native app for accurate practice starts at the track.",
      tags: [{ name: "TypeScript", color: "blue-text-gradient" }, { name: "React Native", color: "green-text-gradient" }, { name: "Expo", color: "pink-text-gradient" }],
      image: dragTree,
      source_code_link: "https://github.com/flyboy-byte/drag-tree",
    },
    {
      name: "Fencecraft",
      description: "Open-source design for a virtual-fence GPS collar for cattle: collar firmware, LoRa base station and a ranch app.",
      tags: [{ name: "Python", color: "blue-text-gradient" }, { name: "LoRa", color: "green-text-gradient" }, { name: "Embedded", color: "pink-text-gradient" }],
      image: fencecraft,
      source_code_link: "https://github.com/flyboy-byte/fencecraft",
    },
    {
      name: "Focus Fence",
      description: "Android accountability app that blocks adult sites, with optional on-device screen checks and partners who are told when protection changes.",
      tags: [{ name: "Kotlin", color: "blue-text-gradient" }, { name: "Android", color: "green-text-gradient" }, { name: "On-device AI", color: "pink-text-gradient" }],
      image: focusFence,
      source_code_link: "https://github.com/flyboy-byte/focusfence",
    },
    {
      name: "riscv-pico",
      description: "Real Linux on a Raspberry Pi Pico — the RP2040 emulates a RISC-V CPU in software, with SPI PSRAM as system memory, PS/2 keyboard input, and VGA video output.",
      tags: [{ name: "C", color: "blue-text-gradient" }, { name: "RISC-V", color: "green-text-gradient" }, { name: "Embedded Linux", color: "pink-text-gradient" }],
      image: riscvPico,
      source_code_link: "https://github.com/flyboy-byte/riscv-pico",
    },
    {
      name: "Disc Tracker",
      description: "Self-hosted disc golf bag tracker — multi-user disc library with flight path visualization, stability filters, and CSV import/export.",
      tags: [{ name: "TypeScript", color: "blue-text-gradient" }, { name: "Android", color: "green-text-gradient" }, { name: "Self-hosted", color: "pink-text-gradient" }],
      image: discTracker,
      source_code_link: "https://github.com/flyboy-byte/disc-tracker",
    },
  ];

// Merged pull requests in other people's projects (counted December 2026).
  export const contributions = [
    { name: "tangency-labs", detail: "CAD kernel and app, Rust", count: 30, query: "org:tangency-labs" },
    { name: "bluechetti/solidcraft", detail: "Parametric 3D CAD", count: 5, query: "repo:bluechetti/solidcraft" },
    { name: "tokalot", detail: "Voice typing", count: 2, query: "repo:sidewinderzz/tokalot" },
    { name: "SprayCalc", detail: "", count: 1, query: "repo:sidewinderzz/SprayCalc" },
    { name: "cadcraft", detail: "2D CAD, Rust", count: 1, query: "repo:storytold/cadcraft" },
  ];
