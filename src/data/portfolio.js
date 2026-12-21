export const PROFILE = {
  name: 'Riffa Yudika Permana',
  brand: 'RiffaYP',
  initials: 'RY',
  email: 'riffa06permana@gmail.com',
  githubUrl: 'https://github.com/RiffaYP',
  githubLabel: 'github.com/RiffaYP',
  linkedinUrl: 'https://www.linkedin.com/in/riffa-yudika',
  linkedinLabel: 'linkedin.com/in/riffa-yudika',
  instagramUrl: 'https://www.instagram.com/riffayudika_/',
  instagramLabel: '@riffayudika_',
  cvUrl: '/Riffa%20Yudika%20Permana_CV.pdf',
  location: 'Bandar Lampung, Indonesia',
  campusAddress: 'Universitas Lampung, Jalan Prof. Dr. Ir. Sumantri Brojonegoro No. 1.',
};

export const NAV_LINKS = [
  { id: 'home', href: '#home', label: { id: 'Beranda', en: 'Home' } },
  { id: 'about', href: '#about', label: { id: 'Tentang', en: 'About' } },
  { id: 'skills', href: '#skills', label: { id: 'Keahlian', en: 'Skills' } },
  { id: 'projects', href: '#projects', label: { id: 'Proyek', en: 'Projects' } },
  { id: 'experience', href: '#experience', label: { id: 'Pengalaman', en: 'Experience' } },
  { id: 'education', href: '#education', label: { id: 'Pendidikan', en: 'Education' } },
  { id: 'contact', href: '#contact', label: { id: 'Kontak', en: 'Contact' } },
];

export const ABOUT_INTERESTS = [
  {
    iconKey: 'code',
    title: { id: 'Pemrograman & Software', en: 'Programming & Software' },
    desc: {
      id: 'Sangat tertarik memecahkan masalah menggunakan algoritma efisien di C++, Java, Python, PHP, dan JavaScript.',
      en: 'Passionate about solving problems with efficient algorithms in C++, Java, Python, PHP, and JavaScript.',
    },
  },
  {
    iconKey: 'database',
    title: { id: 'Basis Data (DBMS)', en: 'Databases (DBMS)' },
    desc: {
      id: 'Memiliki pemahaman dalam perancangan skema relasional, normalisasi data, dan manajemen query menggunakan MySQL/MariaDB.',
      en: 'Experienced in relational schema design, data normalization, and query management with MySQL/MariaDB.',
    },
  },
  {
    iconKey: 'cpu',
    title: { id: 'Sistem Operasi & Komputer', en: 'Operating & Computer Systems' },
    desc: {
      id: 'Terbiasa menggunakan Linux (Ubuntu), mengelola file system, memahami proses, threading, memori, dan otomasi shell script.',
      en: 'Comfortable working with Linux (Ubuntu), file systems, processes, threading, memory management, and shell scripting.',
    },
  },
  {
    iconKey: 'brain',
    title: { id: 'Kecerdasan Buatan (AI)', en: 'Artificial Intelligence (AI)' },
    desc: {
      id: 'Tertarik mempelajari dasar-dasar machine learning, pemrosesan logika komputasi, dan simulasi otomata.',
      en: 'Interested in machine learning fundamentals, computational logic processing, and automata simulation.',
    },
  },
];

export const SKILL_CATEGORIES = [
  {
    title: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    iconKey: 'code',
    colorClass: 'border-emerald-500/20 dark:border-emerald-500/10 hover:border-emerald-500/40',
    iconBgClass: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    itemBorderClass: 'border-emerald-500/20 hover:border-emerald-500/50 hover:shadow-emerald-500/5',
    chevronColorClass: 'text-emerald-500 dark:text-emerald-400',
    skills: [
      {
        name: 'C++ (C++17)',
        desc: {
          id: 'Pemrograman Dasar, Struktur Data & Game 3D',
          en: 'Core Programming, Data Structures & 3D Games',
        },
      },
      {
        name: 'Java',
        desc: {
          id: 'Pemrograman Berorientasi Objek (OOP)',
          en: 'Object-Oriented Programming (OOP)',
        },
      },
      {
        name: 'Python',
        desc: {
          id: 'Analisis Data & Dasar AI/Scripting',
          en: 'Data Analysis & AI/Scripting Basics',
        },
      },
      {
        name: 'PHP',
        desc: {
          id: 'Pengembangan Aplikasi Web Dinamis',
          en: 'Dynamic Web Application Development',
        },
      },
      {
        name: 'JavaScript (ES6+)',
        desc: {
          id: 'Web Interaktif, Canvas 2D/3D & SPA Modern',
          en: 'Interactive Web, 2D/3D Canvas & Modern SPAs',
        },
      },
    ],
  },
  {
    title: { id: 'Framework & Library', en: 'Frameworks & Libraries' },
    iconKey: 'wrench',
    colorClass: 'border-cyan-500/20 dark:border-cyan-500/10 hover:border-cyan-500/40',
    iconBgClass: 'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
    itemBorderClass: 'border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-cyan-500/5',
    chevronColorClass: 'text-cyan-500 dark:text-cyan-400',
    skills: [
      {
        name: 'React & Vite',
        desc: {
          id: 'Pengembangan Web SPA Modern & Build Tooling',
          en: 'Modern SPA Development & Build Tooling',
        },
      },
      {
        name: 'Tailwind CSS',
        desc: {
          id: 'Styling Utility-First & UI Responsif',
          en: 'Utility-First Styling & Responsive UI',
        },
      },
      {
        name: 'Laravel',
        desc: {
          id: 'Framework PHP Backend & Aplikasi Web Full-Stack',
          en: 'PHP Backend Framework & Full-Stack Web Apps',
        },
      },
      {
        name: 'Flutter',
        desc: {
          id: 'Framework UI Mobile Cross-Platform',
          en: 'Cross-Platform Mobile UI Framework',
        },
      },
      {
        name: 'Three.js & HTML5 Canvas',
        desc: {
          id: 'Grafis 2D/3D Browser & Web Audio API',
          en: 'Browser 2D/3D Graphics & Web Audio API',
        },
      },
      {
        name: 'raylib',
        desc: {
          id: 'Render 3D Prosedural & Pengembangan Game C++',
          en: 'Procedural 3D Rendering & C++ Game Dev',
        },
      },
    ],
  },
  {
    title: { id: 'Kompetensi Mata Kuliah', en: 'Coursework Competencies' },
    iconKey: 'book',
    colorClass: 'border-emerald-500/20 dark:border-emerald-500/10 hover:border-emerald-500/40',
    iconBgClass: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    itemBorderClass: 'border-emerald-500/20 hover:border-emerald-500/50 hover:shadow-emerald-500/5',
    chevronColorClass: 'text-emerald-500 dark:text-emerald-400',
    skills: [
      {
        name: 'Algoritma & Pemrograman',
        desc: {
          id: 'Logika, flowchart, percabangan, perulangan, fungsi',
          en: 'Logic, flowcharts, branching, loops, functions',
        },
      },
      {
        name: 'Struktur Data',
        desc: {
          id: 'Array, Linked List, Stack, Queue, Tree, Graph',
          en: 'Arrays, Linked Lists, Stacks, Queues, Trees, Graphs',
        },
      },
      {
        name: 'Rekayasa Perangkat Lunak',
        desc: {
          id: 'Metodologi SDLC, perancangan UML, analisa sistem',
          en: 'SDLC methodology, UML modeling, system analysis',
        },
      },
      {
        name: 'Sistem Operasi',
        desc: {
          id: 'Manajemen memori, proses penjadwalan, virtualisasi',
          en: 'Memory management, process scheduling, virtualization',
        },
      },
      {
        name: 'Sistem Basis Data',
        desc: {
          id: 'Perancangan ERD, normalisasi 1NF-3NF, sintaks DDL & DML',
          en: 'ERD design, 1NF–3NF normalization, DDL & DML SQL',
        },
      },
    ],
  },
];

export const SKILL_TOOLS = [
  'MySQL',
  'Git & GitHub',
  'Ubuntu / Linux',
  'VS Code',
  'Vercel',
  'BlueJ',
  'WordPress',
  'OJS',
];

export const PROJECT_BANNER_THEMES = {
  emerald:
    'bg-gradient-to-br from-emerald-50 via-teal-50/70 to-white dark:from-emerald-950/50 dark:via-slate-900/80 dark:to-slate-900/60 border-emerald-200/70 dark:border-emerald-500/20',
  cyan:
    'bg-gradient-to-br from-cyan-50 via-sky-50/70 to-white dark:from-cyan-950/50 dark:via-slate-900/80 dark:to-slate-900/60 border-cyan-200/70 dark:border-cyan-500/20',
  indigo:
    'bg-gradient-to-br from-indigo-50 via-violet-50/70 to-white dark:from-indigo-950/50 dark:via-slate-900/80 dark:to-slate-900/60 border-indigo-200/70 dark:border-indigo-500/20',
  blue:
    'bg-gradient-to-br from-blue-50 via-sky-50/70 to-white dark:from-blue-950/50 dark:via-slate-900/80 dark:to-slate-900/60 border-blue-200/70 dark:border-blue-500/20',
};

export const PROJECT_CATEGORIES = [
  { key: 'all', label: { id: 'Semua', en: 'All' } },
  { key: 'Web', label: { id: 'Web', en: 'Web' } },
  { key: 'Game', label: { id: 'Game', en: 'Game' } },
  { key: 'Tools', label: { id: 'Tools', en: 'Tools' } },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Vector Siege',
    category: 'Game',
    theme: 'emerald',
    featured: true,
    desc: {
      id: 'Game tower defense 3D sci-fi berbasis C++17 dan raylib dengan render primitif prosedural murni tanpa aset eksternal, sintesis audio PCM real-time, dan 50 wave musuh.',
      en: 'A sci-fi 3D tower defense game built with C++17 and raylib featuring purely procedural primitive rendering with zero external assets, real-time PCM audio synthesis, and 50 enemy waves.',
    },
    role: {
      id: 'Pengembang Tunggal (Proyek Mandiri)',
      en: 'Solo Developer (Personal Project)',
    },
    features: {
      id: [
        '3 tipe turret (Sentry, Pulse, Mortar) dengan 3 level upgrade dan 4 mode penargetan (First, Last, Strongest, Closest).',
        '50 wave utama ditambah mode endless dengan 4 tipe musuh termasuk boss setiap 5 wave.',
        'Kontrol kecepatan 1X/2X/3X, sistem crit (15% peluang damage ×2), dan undo penempatan tower (Z) dengan refund penuh.',
        'Save/Load berbasis JSON (F5/F9), pengaturan volume terpisah (Master/SFX/Music), high score otomatis, serta pilihan resolusi 720p–1440p & fullscreen dengan letterbox scaling.',
      ],
      en: [
        '3 turret types (Sentry, Pulse, Mortar) with 3 upgrade levels and 4 targeting modes (First, Last, Strongest, Closest).',
        '50 main waves plus endless mode featuring 4 enemy types including a boss every 5 waves.',
        '1X/2X/3X game speed control, crit system (15% chance for ×2 damage), and last-tower placement undo (Z) with full refund.',
        'JSON-based Save/Load (F5/F9), separate volume controls (Master/SFX/Music), automatic high score saving, and 720p–1440p resolution & native fullscreen with letterbox scaling.',
      ],
    },
    highlights: {
      id: 'Nol aset eksternal — seluruh visual 3D (terrain, turret, musuh, portal, benteng) dirender prosedural dengan primitif raylib, dan semua audio disintesis saat runtime melalui PCM generator. Dilengkapi sky dinamis pagi-ke-malam serta efek juice (particle burst, shockwave, floating text, slow-motion impact, hit-pause).',
      en: 'Zero external assets — all 3D visuals (terrain, turrets, enemies, portal, fortress) are rendered procedurally using raylib primitives, and all audio is synthesized at runtime via a PCM generator. Includes a dynamic morning-to-night sky and game feel effects (particle bursts, shockwaves, floating text, slow-motion impact, hit-pause).',
    },
    tech: ['C++17', 'raylib', 'Procedural 3D', 'Audio Synthesis'],
    repo: 'https://github.com/RiffaYP/Vector-Siege',
    iconKey: 'crosshair',
    glowClass: 'glow-card-emerald',
  },
  {
    id: 2,
    title: 'Cyber Runner',
    category: 'Game',
    theme: 'cyan',
    featured: true,
    desc: {
      id: 'Game ritme 3D bergaya Guitar Hero berbasis Three.js dan Vite dengan sinkronisasi audio-clock, deteksi beat drum otomatis, dan efek visual bloom neon.',
      en: 'A Guitar Hero-inspired 3D rhythm game built with Three.js and Vite featuring audio-clock synchronization, automatic drum beat detection, and neon bloom visuals.',
    },
    role: {
      id: 'Pengembang Tunggal (Proyek Mandiri)',
      en: 'Solo Developer (Personal Project)',
    },
    features: {
      id: [
        'Chart drum hybrid (HPSS + multi-band Spectral Flux) untuk lagu bawaan maupun unggah MP3 sendiri (maks 30 MB).',
        'Sinkronisasi berbasis audio clock (currentTime) dengan penilaian PERFECT (≤55 ms), GOOD (≤110 ms), OK (≤200 ms), BAD, dan MISS.',
        'Wizard kalibrasi latency interaktif (120 BPM) untuk headphone Bluetooth, preset keybind 1234/DFJK, dukungan Gamepad API, dan kontrol sentuh mobile (100dvh + safe-area).',
        'Efek bloom neon (EffectComposer + UnrealBloomPass), SFX sintetis Web Audio API, serta penyimpanan rekor terbaik (score, combo, grade, accuracy) di localStorage.',
      ],
      en: [
        'Hybrid drum charting (HPSS + multi-band Spectral Flux) for built-in songs and custom MP3 uploads (max 30 MB).',
        'Audio-clock synchronization (currentTime) with PERFECT (≤55 ms), GOOD (≤110 ms), OK (≤200 ms), BAD, and MISS grading.',
        'Interactive latency calibration wizard (120 BPM) for Bluetooth headphones, 1234/DFJK keybind presets, Gamepad API support, and mobile touch controls (100dvh + safe-area).',
        'Neon bloom (EffectComposer + UnrealBloomPass), synthesized Web Audio API SFX, and localStorage persistence for best score, combo, grade, and accuracy.',
      ],
    },
    highlights: {
      id: 'Pemetaan 4 jalur deterministik berbasis instrumen drum (kick, snare, hat, serta crash dengan chord 2 tombol di mode HARD) dan fallback beat-grid otomatis bila dekode audio gagal.',
      en: 'Deterministic 4-lane mapping driven by drum stems (kick, snare, hat, and crash with 2-key chords on HARD mode) plus an automatic beat-grid fallback if audio decoding fails.',
    },
    tech: ['Three.js', 'Vite', 'JavaScript', 'Web Audio API'],
    repo: 'https://github.com/RiffaYP/cyber-runner',
    live: 'https://RiffaYP.github.io/cyber-runner/',
    iconKey: 'gamepad',
    glowClass: 'glow-card-cyan',
  },
  {
    id: 3,
    title: 'Stickman Fighting HTML',
    category: 'Game',
    theme: 'indigo',
    desc: {
      id: 'Game tarung 2D browser (Neon Fighter) berbasis HTML5 Canvas dan JavaScript murni dengan 6 karakter petarung, sistem guard crush, combo air juggle, dan dual gamepad support.',
      en: 'A browser-based 2D fighting game (Neon Fighter) built with vanilla HTML5 Canvas and JavaScript featuring 6 fighters, guard crush, air juggles, and dual gamepad support.',
    },
    role: {
      id: 'Pengembang Tunggal (Proyek Mandiri)',
      en: 'Solo Developer (Personal Project)',
    },
    features: {
      id: [
        '6 karakter unik (Striker, Titan, Shadow, Mage, Wrestler, Assassin) dan 4 stage parallax (Neon City, Ancient Dojo, Void Arena, Sunset Rooftop).',
        'Pertarungan Best of 3 berbasis fisika dengan air juggle (maks 3 hit), Guard Crush (tahan block >3 detik), Dash, dan EX Skill khusus per kelas (30 EX).',
        'Mode 1P melawan AI adaptif & lokal 2P dengan dukungan Keyboard, Dual Gamepad (Gamepad API), dan kontrol sentuh mobile.',
        'SFX & 16-step synthwave BGM sintetis via Web Audio API, overlay debug hitbox (F1), serta persistensi pengaturan dan pilihan karakter di localStorage.',
      ],
      en: [
        '6 unique characters (Striker, Titan, Shadow, Mage, Wrestler, Assassin) and 4 parallax stages (Neon City, Ancient Dojo, Void Arena, Sunset Rooftop).',
        'Physics-based Best of 3 combat with air juggles (max 3 hits), Guard Crush (holding block >3s), double-tap Dash, and class-specific EX Skills (30 EX).',
        '1P vs adaptive AI and local 2P mode supporting Keyboard, Dual Gamepad (Gamepad API), and mobile touch controls.',
        'Synthesized Web Audio API SFX & 16-step synthwave BGM loop, hitbox debug overlay (F1), and localStorage persistence for settings and selections.',
      ],
    },
    highlights: {
      id: 'Dibangun menggunakan HTML5 Canvas, CSS3, dan native ES Modules murni tanpa framework atau build step; seluruh petarung vektor dan model senjata dirender secara prosedural saat runtime.',
      en: 'Built with vanilla HTML5 Canvas, CSS3, and native ES Modules with no frameworks or build step; all vector fighters and weapon models are rendered procedurally at runtime.',
    },
    tech: ['HTML5 Canvas', 'JavaScript', 'Web Audio API', 'Gamepad API'],
    repo: 'https://github.com/RiffaYP/Stickman-Fighting-HTML',
    live: 'https://RiffaYP.github.io/Stickman-Fighting-HTML/',
    iconKey: 'swords',
    glowClass: 'glow-card-indigo',
  },
  {
    id: 4,
    title: 'Gym Membership Management',
    category: 'Web',
    theme: 'emerald',
    desc: {
      id: 'Aplikasi web berbasis Laravel 12 dan Tailwind CSS untuk mengelola data member, paket keanggotaan, transaksi pembayaran, dan dashboard analitik gym.',
      en: 'A web application built with Laravel 12 and Tailwind CSS to manage gym members, membership packages, payment transactions, and analytics dashboards.',
    },
    role: {
      id: 'Pengembang Full-Stack',
      en: 'Full-Stack Developer',
    },
    features: {
      id: [
        'Member Management: CRUD member, pencarian & filter, validasi nomor telepon unik, dan riwayat transaksi per member.',
        'Package & Transaction Management: CRUD paket multi-durasi, kalkulasi otomatis tanggal mulai & berakhir, serta filter Active / Expired / Expired Soon.',
        'Dashboard Analitik: ringkasan statistik (member, paket, transaksi), transaksi & pendapatan hari ini, serta grafik transaksi bulanan dengan Chart.js.',
        'Autentikasi & Keamanan: Laravel Breeze, validasi Form Request, auth middleware, serta proteksi CSRF dan mass assignment.',
      ],
      en: [
        'Member Management: member CRUD, search & filtering, unique phone validation, and per-member transaction history.',
        'Package & Transaction Management: multi-duration package CRUD, automatic start & end date calculation, and Active / Expired / Expired Soon filters.',
        'Analytics Dashboard: total statistics (members, packages, transactions), today’s revenue and transactions, and monthly transaction charts using Chart.js.',
        'Authentication & Security: Laravel Breeze auth, Form Request validation, auth middleware, CSRF protection, and mass assignment protection.',
      ],
    },
    highlights: {
      id: 'Menggunakan stack Laravel 12, PHP 8.2+, Alpine.js 3, Tailwind CSS 3, Chart.js 4, dan Vite dengan SQLite untuk development serta MySQL/MariaDB untuk produksi.',
      en: 'Built on Laravel 12, PHP 8.2+, Alpine.js 3, Tailwind CSS 3, Chart.js 4, and Vite, supporting SQLite for development and MySQL/MariaDB for production.',
    },
    tech: ['Laravel 12', 'PHP 8.2+', 'Tailwind CSS', 'MySQL', 'Chart.js'],
    repo: 'https://github.com/RiffaYP/project_gym-laravel',
    live: 'https://gym-app.freedev.app/',
    iconKey: 'dumbbell',
    glowClass: 'glow-card-emerald',
  },
  {
    id: 5,
    title: 'Dungeons & Dragons Project',
    category: 'Game',
    theme: 'cyan',
    desc: {
      id: 'Prototipe RPG konsol fantasi bergaya D&D berbasis C# dan .NET 8 yang dikembangkan bersama 3 kontributor (kode tugas OOP Java sebelumnya diarsipkan di branch archive).',
      en: 'A C# and .NET 8 console prototype for a D&D-inspired fantasy RPG built with 3 contributors (previous Java OOP coursework is archived on the archive branch).',
    },
    role: {
      id: 'Kontributor (Proyek Kolaboratif — 3 Orang)',
      en: 'Contributor (Collaborative Project — 3 Members)',
    },
    features: {
      id: [
        'Pembuatan karakter (nama, ras, kelas) dengan distribusi standar 6 ability score, bonus ras, dan aksi skill khusus kelas.',
        'Pertarungan turn-based dengan pemilihan target, defend, class ability, item heal/mana, lemparan dadu, EXP, dan sistem level.',
        'Katalog equipment (senjata & armor), eksplorasi hutan dengan random encounter, serta quest Goblin King.',
        'Save/Load progres karakter berbasis JSON lokal dan automated unit test menggunakan xUnit.',
      ],
      en: [
        'Character creation (name, race, class) with a standard array of 6 ability scores, race bonuses, and class-specific ability actions.',
        'Turn-based combat featuring target selection, defend, class abilities, healing/mana consumables, dice rolling, EXP, and leveling.',
        'Equipment catalog (weapons & armor), forest exploration with random encounters, and the Goblin King quest.',
        'Local JSON save/load for character progression and automated unit tests using xUnit.',
      ],
    },
    highlights: {
      id: 'Proyek kolaboratif 3 kontributor (Dwinanda, Rifki Yudika, Riffa) pada branch main menggunakan C# dan .NET 8, sementara kode tugas mata kuliah OOP sebelumnya tersimpan di branch archive.',
      en: 'A 3-contributor collaborative project (Dwinanda, Rifki Yudika, Riffa) on the main branch using C# and .NET 8, while the previous OOP assignment code is kept on the archive branch.',
    },
    tech: ['C#', '.NET 8', 'xUnit', 'OOP'],
    repo: 'https://github.com/Ryper29/DND-Project',
    iconKey: 'joystick',
    glowClass: 'glow-card-cyan',
  },
  {
    id: 6,
    title: 'DIVA AC Company Profile Website',
    category: 'Web',
    theme: 'blue',
    desc: {
      id: 'Proyek kelompok mata kuliah Sistem Operasi berupa instalasi dan konfigurasi website company profile berbasis WordPress untuk usaha DIVA AC menggunakan Ubuntu.',
      en: 'An Operating Systems course team project involving the installation and configuration of a WordPress company profile website for DIVA AC on Ubuntu Linux.',
    },
    role: {
      id: 'Anggota Tim (Proyek Kelompok Sistem Operasi)',
      en: 'Team Member (Operating Systems Team Project)',
    },
    features: {
      id: [
        'Instalasi dan konfigurasi web server serta CMS WordPress pada sistem operasi Ubuntu Linux.',
        'Penyajian informasi profil usaha, layanan, dan identitas bisnis DIVA AC secara terstruktur.',
        'Pengelolaan konten halaman secara mandiri melalui CMS WordPress.',
      ],
      en: [
        'Installation and configuration of a web server and WordPress CMS on Ubuntu Linux.',
        'Structured presentation of DIVA AC’s business profile, services, and company information.',
        'Self-managed page content updates through the WordPress CMS.',
      ],
    },
    highlights: {
      id: 'Proyek kelompok mata kuliah Sistem Operasi yang berfokus pada administrasi lingkungan Ubuntu Linux, konfigurasi web server, dan deployment CMS.',
      en: 'An Operating Systems group project focused on Ubuntu Linux administration, web server configuration, and CMS deployment.',
    },
    tech: ['Ubuntu', 'WordPress', 'Linux', 'CMS', 'Web Server'],
    label: { id: 'Proyek Kelompok', en: 'Team Project' },
    iconKey: 'wind',
    glowClass: 'glow-card-blue',
  },
  {
    id: 7,
    title: 'JIPI OJS Platform',
    category: 'Tools',
    theme: 'indigo',
    desc: {
      id: 'Proyek kelompok mata kuliah Sistem Operasi berupa instalasi dan konfigurasi Open Journal Systems (OJS) menggunakan Ubuntu untuk platform jurnal JIPI.',
      en: 'An Operating Systems course team project involving the installation and configuration of Open Journal Systems (OJS) on Ubuntu Linux for the JIPI journal platform.',
    },
    role: {
      id: 'Anggota Tim (Proyek Kelompok Sistem Operasi)',
      en: 'Team Member (Operating Systems Team Project)',
    },
    features: {
      id: [
        'Instalasi dan konfigurasi Open Journal Systems (OJS) pada sistem operasi Ubuntu Linux.',
        'Platform pengelolaan jurnal, artikel, dan referensi bidang informatika (Jurnal Inovasi dan Pengembangan Informatika).',
        'Dokumentasi konfigurasi dan demonstrasi platform melalui video presentasi.',
      ],
      en: [
        'Installation and configuration of Open Journal Systems (OJS) on Ubuntu Linux.',
        'A platform for managing informatics journals, articles, and references (JIPI — Jurnal Inovasi dan Pengembangan Informatika).',
        'Configuration walkthrough and platform demonstration recorded as a presentation video.',
      ],
    },
    highlights: {
      id: 'Proyek kelompok mata kuliah Sistem Operasi yang berfokus pada setup web server Linux dan deployment sistem manajemen jurnal akademik (OJS).',
      en: 'An Operating Systems group project focused on Linux web server setup and academic journal management deployment (OJS).',
    },
    tech: ['Ubuntu', 'OJS', 'Linux', 'Web Server', 'Journal Management System'],
    label: { id: 'Proyek Kelompok', en: 'Team Project' },
    video: 'https://youtu.be/a11Ttekbh2g',
    iconKey: 'book',
    glowClass: 'glow-card-indigo',
  },
];

export const EXPERIENCES = [
  {
    id: 1,
    role: { id: 'Panitia Divisi Kesekretariatan', en: 'Secretariat Division Committee' },
    organization: {
      id: 'Musyawarah Besar (MUBES) Himpunan Mahasiswa',
      en: 'General Assembly (MUBES) of Student Association',
    },
    period: '2025',
    type: { id: 'Kepanitiaan', en: 'Committee' },
    iconKey: 'clipboard',
    bullets: {
      id: [
        'Mengelola surat-menyurat resmi internal dan eksternal organisasi.',
        'Menyusun proposal dan laporan pertanggungjawaban (LPJ) kegiatan MUBES.',
        'Mendokumentasikan presensi peserta sidang secara digital dan mencatat notulensi jalannya rapat pleno.',
      ],
      en: [
        'Managed official internal and external organizational correspondence.',
        'Prepared event proposals and accountability reports (LPJ) for MUBES.',
        'Recorded digital session attendance and took minutes during plenary meetings.',
      ],
    },
    alignment: {
      id: 'Melatih saya dalam mengelola berkas secara rapi dan terstruktur.',
      en: 'Trained me to manage documentation neatly and systematically.',
    },
  },
  {
    id: 2,
    role: { id: 'Panitia Divisi Kesekretariatan', en: 'Secretariat Division Committee' },
    organization: {
      id: 'Pemilihan Raya (PEMIRA) Himpunan Mahasiswa',
      en: 'Student Association General Election (PEMIRA)',
    },
    period: '2024',
    type: { id: 'Kepanitiaan', en: 'Committee' },
    iconKey: 'clipboard',
    bullets: {
      id: [
        'Mengorganisasi formulir pendaftaran dan memverifikasi kelengkapan dokumen administratif para calon ketua.',
        'Mengarsipkan berkas berita acara rekapitulasi perolehan suara secara teratur.',
        'Berkoordinasi dengan seluruh divisi kepanitiaan untuk memastikan timeline kegiatan berjalan tepat waktu.',
      ],
      en: [
        'Organized registration forms and verified administrative documents for student association candidates.',
        'Archived official vote-tallying reports in an orderly manner.',
        'Coordinated across committee divisions to keep the event timeline on schedule.',
      ],
    },
    alignment: {
      id: 'Mengasah ketelitian dan manajemen waktu dalam menangani dokumen serta jadwal kegiatan.',
      en: 'Sharpened attention to detail and time management when handling documents and event schedules.',
    },
  },
  {
    id: 3,
    role: { id: 'Peserta Pelatihan Flutter', en: 'Flutter Training Participant' },
    organization: {
      id: 'Pelatihan Pengembangan Aplikasi Mobile',
      en: 'Mobile Application Development Training',
    },
    period: '2024',
    type: { id: 'Pelatihan & Sertifikasi', en: 'Training & Certification' },
    iconKey: 'award',
    bullets: {
      id: [
        'Mempelajari arsitektur dasar mobile development berbasis Flutter dan bahasa pemrograman Dart.',
        'Membangun interface UI yang responsif menggunakan widget-widget Flutter.',
        'Menerapkan konsep state management dasar dan penanganan input user.',
      ],
      en: [
        'Learned foundational mobile development architecture with Flutter and Dart.',
        'Built responsive user interfaces using Flutter widgets.',
        'Applied basic state management and user input handling concepts.',
      ],
    },
    alignment: {
      id: 'Menunjukkan inisiatif belajar mandiri untuk menguasai teknologi baru di luar kelas perkuliahan.',
      en: 'Demonstrates self-driven initiative to learn new technologies beyond the classroom.',
    },
  },
];

export const EDUCATIONS = [
  {
    id: 1,
    institution: 'Universitas Lampung',
    degree: {
      id: 'Sarjana Teknik (S.T.) - Teknik Informatika',
      en: 'Bachelor of Engineering (S.T.) - Informatics Engineering',
    },
    period: { id: '2024 - 2028 (Perkiraan)', en: '2024 - 2028 (Expected)' },
    location: 'Bandar Lampung, Indonesia',
    iconKey: 'graduation',
    tag: { id: 'Pendidikan Tinggi', en: 'Higher Education' },
    badgeClass: 'border-emerald-500/20 hover:border-emerald-500/50',
    accentColorClass: 'text-emerald-500',
    coursesLabel: { id: 'Mata Kuliah / Fokus Utama', en: 'Core Coursework / Focus' },
    details: {
      id: [
        'Fokus perkuliahan pada logika komputasi, algoritma dan pemrograman, struktur data, rekayasa perangkat lunak, sistem operasi, serta sistem basis data.',
        'Mengembangkan kemampuan pemrograman melalui tugas kuliah dan proyek mandiri.',
        'Memiliki ketertarikan pada pengembangan web, basis data, dan sistem komputer.',
      ],
      en: [
        'Focusing on computational logic, algorithms and programming, data structures, software engineering, operating systems, and database systems.',
        'Strengthening programming skills through coursework and independent projects.',
        'Particularly interested in web development, databases, and computer systems.',
      ],
    },
    courses: {
      id: [
        'Algoritma dan Pemrograman',
        'Struktur Data',
        'Sistem Basis Data',
        'Sistem Operasi',
        'Rekayasa Perangkat Lunak',
      ],
      en: [
        'Algorithms & Programming',
        'Data Structures',
        'Database Systems',
        'Operating Systems',
        'Software Engineering',
      ],
    },
  },
  {
    id: 2,
    institution: 'SMA Al-Azhar 3 Bandar Lampung',
    degree: {
      id: 'IPA (Ilmu Pengetahuan Alam)',
      en: 'Natural Sciences (IPA)',
    },
    period: { id: '2021 - 2024', en: '2021 - 2024' },
    location: 'Bandar Lampung, Indonesia',
    iconKey: 'school',
    tag: { id: 'Pendidikan Menengah', en: 'High School' },
    badgeClass: 'border-cyan-500/20 hover:border-cyan-500/50',
    accentColorClass: 'text-cyan-500',
    coursesLabel: { id: 'Mata Pelajaran / Kegiatan', en: 'Subjects / Activities' },
    details: {
      id: [
        'Mendalami ilmu matematika peminatan, fisika, dan TIK (Teknologi Informasi dan Komunikasi).',
        'Aktif mengikuti kegiatan ekstrakurikuler Taekwondo.',
        'Lulus dengan nilai baik dan diterima di Universitas Lampung melalui jalur UTBK/SNBT.',
      ],
      en: [
        'Studied advanced mathematics, physics, and information & communication technology (ICT).',
        'Actively participated in the Taekwondo extracurricular club.',
        'Graduated with strong results and was admitted to Universitas Lampung via UTBK/SNBT.',
      ],
    },
    courses: {
      id: [
        'Matematika Peminatan',
        'Fisika',
        'Teknologi Informasi dan Komunikasi',
      ],
      en: [
        'Advanced Mathematics',
        'Physics',
        'Information & Communication Technology',
      ],
    },
  },
];
