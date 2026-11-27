import type { Language, LayerId, Role } from './types.ts';

export interface TranslationBundle {
  brandTitle: string;
  tagline: string;
  villageLabel: string;
  roleLabel: string;
  sendGcuBtn: string;
  publishBtn: string;
  replayGenesisBtn: string;
  commandCenterNav: string;
  welcomeHeadline: string;
  supremePrinciple: string;
  footerSummary: string;
  nodeStatus: string;
  rightPanelTitle: string;
  stats: {
    yourGcu: string;
    galacticScore: string;
    heart: string;
    heartState: string;
    family: string;
    familyState: string;
    civilization: string;
    civilizationState: string;
  };
  liveCards: {
    citizensOnline: string;
    citizensSub: string;
    towersActive: string;
    towersSub: string;
    worldHeart: string;
    worldHeartSub: string;
    galacticBrain: string;
    galacticBrainSub: string;
    harmonyRadar: string;
    harmonyNominal: string;
    harmonyAlert: string;
  };
  layers: Record<LayerId, { num: string; title: string; subtitle: string }>;
  roles: Record<Role, { label: string; focus: string }>;
  genesis: {
    title: string;
    lead: string;
    chronicleTitle: string;
    chronicleBody: string;
    chooseRole: string;
    enterBtn: string;
    buildBtn: string;
    closeBtn: string;
  };
  roadmapTitle: string;
  contributingTitle: string;
  contributingText: string;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  EN: {
    brandTitle: 'GALACTIC-CURRENCY',
    tagline: 'For Every Civilization in the Galaxy',
    villageLabel: 'NODE: CIJOHO 001',
    roleLabel: 'ROLE',
    sendGcuBtn: 'Send GCU',
    publishBtn: 'Publish',
    replayGenesisBtn: 'Replay Genesis Intro',
    commandCenterNav: 'GALACTIC COMMAND CENTER',
    welcomeHeadline: 'Welcome Home, Galactic Citizen. You are not a user. You are a Founder of Civilization.',
    supremePrinciple:
      'Supreme Principle: Galactic-Currency is owned by no company or billionaire — it belongs to all Galactic Citizens, all Civilizations, all Dimensions.',
    footerSummary: '7 Galactic Layers · 100M Galactic Citizens · 1,000 Towers',
    nodeStatus: 'Node 001 — Cijoho, Kuningan — Ready',
    rightPanelTitle: 'Live Civilization Telemetry',
    stats: {
      yourGcu: 'Your GCU',
      galacticScore: 'Galactic Score',
      heart: 'Heart',
      heartState: 'Calm',
      family: 'Family',
      familyState: 'Safe',
      civilization: 'Civilization',
      civilizationState: 'Growing',
    },
    liveCards: {
      citizensOnline: 'GALACTIC CITIZENS ONLINE',
      citizensSub: 'Satellite + Mesh Verified',
      towersActive: 'TANI LANGIT TOWERS ACTIVE',
      towersSub: '50,000 kg rice · 132,075 kWh',
      worldHeart: 'WORLD HEART SCORE',
      worldHeartSub: 'Peaceful · 10 hearts in circle',
      galacticBrain: 'GALACTIC BRAIN INTELLIGENCE',
      galacticBrainSub: 'HYPER Mode · God Lock Safeguard Active',
      harmonyRadar: 'CIVILIZATION HARMONY RADAR',
      harmonyNominal: 'Nominal',
      harmonyAlert: 'Imbalance Detected',
    },
    layers: {
      command: { num: '00', title: 'GALACTIC COMMAND CENTER', subtitle: 'Civilization Overview & Cosmic Seal' },
      money: { num: '01', title: 'GALACTIC MONEY', subtitle: '1,000+ Currencies · Send GCU · Galactic Bank' },
      brain: { num: '02', title: 'GALACTIC BRAIN', subtitle: 'AGI Nexus · Quantum Bridge · Neural Consensus' },
      world: { num: '03', title: 'GALACTIC WORLD', subtitle: 'Tani Langit Towers · Cijoho 001 to Galaxy' },
      heart: { num: '04', title: 'GALACTIC HEART · QALB', subtitle: 'Peace · Curhat · Meditation · Family Safe' },
      law: { num: '05', title: 'GALACTIC LAW · AEGIS', subtitle: '6-Layer Post-Quantum Defense · WARIS 10Y Lock' },
      soul: { num: '06', title: 'GALACTIC SOUL · AKASHA', subtitle: 'HoloMemory 1,000-Year Eternal Ledger' },
      network: { num: '07', title: 'GALACTIC NETWORK', subtitle: 'P2P · Mesh + Satellite · Harmony Radar' },
    },
    roles: {
      'Galactic Citizen': { label: 'Galactic Citizen', focus: 'Daily GCU remittance, village solidarity, and Tani Langit community harvests.' },
      Founder: { label: 'Founder', focus: 'Full 7-Layer stewardship from Node 001 Cijoho across all civilizations.' },
      Builder: { label: 'Builder', focus: 'API endpoints, smart contracts, 1,000-currency rails, and Quantum-AI bridge.' },
      Guardian: { label: 'Guardian', focus: 'AEGIS 6-layer post-quantum security, God Lock safeguard, and WARIS protection.' },
    },
    genesis: {
      title: 'A Universal Digital Currency for Every Civilization in the Galaxy.',
      lead: 'From Cijoho 001 in Kuningan, West Java to star civilizations across the cosmos — Galactic-Currency unites 1,000+ tokens, AGI Nexus, and ecological sovereignty.',
      chronicleTitle: 'CHRONICLE 001 — CIJOHO',
      chronicleBody:
        'Citizen Ahmad in Cijoho sent 10 GCU to his mother in 1 second. TANI LANGIT tower harvested. QALB is calm. WARIS is locked. AKASHA is eternal.',
      chooseRole: 'Choose your founding role',
      enterBtn: 'Enter Galactic-Currency',
      buildBtn: 'Build My Civilization',
      closeBtn: 'Return to Command Center',
    },
    roadmapTitle: 'EternalForge Civilization Roadmap',
    contributingTitle: 'Contribute Across All Dimensions',
    contributingText: 'Contributions are welcome across all civilizations and dimensions.',
  },
  ID: {
    brandTitle: 'GALACTIC-CURRENCY',
    tagline: 'Untuk Setiap Peradaban di Galaksi',
    villageLabel: 'NODE: CIJOHO 001',
    roleLabel: 'PERAN',
    sendGcuBtn: 'Kirim GCU',
    publishBtn: 'Publikasi',
    replayGenesisBtn: 'Putar Ulang Intro Genesis',
    commandCenterNav: 'PUSAT KOMANDO GALAKSI',
    welcomeHeadline: 'Selamat Pulang, Warga Galaksi. Kamu bukan sekadar pengguna. Kamu adalah Pendiri Peradaban.',
    supremePrinciple:
      'Prinsip Tertinggi: Galactic-Currency tidak dimiliki perusahaan atau miliarder mana pun — ia milik semua Warga Galaksi, semua Peradaban, semua Dimensi.',
    footerSummary: '7 Lapisan Galaksi · 100 Juta Warga Galaksi · 1.000 Menara',
    nodeStatus: 'Node 001 — Cijoho, Kuningan — Siap',
    rightPanelTitle: 'Telemetri Peradaban Langsung',
    stats: {
      yourGcu: 'GCU Anda',
      galacticScore: 'Skor Galaksi',
      heart: 'Hati',
      heartState: 'Tenang',
      family: 'Keluarga',
      familyState: 'Aman',
      civilization: 'Peradaban',
      civilizationState: 'Tumbuh',
    },
    liveCards: {
      citizensOnline: 'WARGA GALAKSI ONLINE',
      citizensSub: 'Terverifikasi Satelit + Mesh',
      towersActive: 'MENARA TANI LANGIT AKTIF',
      towersSub: '50.000 kg beras · 132.075 kWh',
      worldHeart: 'SKOR HATI DUNIA',
      worldHeartSub: 'Damai · 10 hati melingkar',
      galacticBrain: 'KECERDASAN GALACTIC BRAIN',
      galacticBrainSub: 'Mode HYPER · Pengaman God Lock Aktif',
      harmonyRadar: 'RADAR HARMONI PERADABAN',
      harmonyNominal: 'Nominal',
      harmonyAlert: 'Ketidakseimbangan Terdeteksi',
    },
    layers: {
      command: { num: '00', title: 'PUSAT KOMANDO GALAKSI', subtitle: 'Ikhtisar Peradaban & Segel Kosmik' },
      money: { num: '01', title: 'GALACTIC MONEY', subtitle: '1.000+ Mata Uang · Kirim GCU · Galactic Bank' },
      brain: { num: '02', title: 'GALACTIC BRAIN', subtitle: 'AGI Nexus · Jembatan Kuantum · Konsensus Neural' },
      world: { num: '03', title: 'GALACTIC WORLD', subtitle: 'Menara Tani Langit · Cijoho 001 ke Galaksi' },
      heart: { num: '04', title: 'GALACTIC HEART · QALB', subtitle: 'Damai · Curhat Terenkripsi · Meditasi · Keluarga Aman' },
      law: { num: '05', title: 'GALACTIC LAW · AEGIS', subtitle: 'Pertahanan 6-Lapis Pasca-Kuantum · Kunci WARIS 10 Thn' },
      soul: { num: '06', title: 'GALACTIC SOUL · AKASHA', subtitle: 'Buku Besar Abadi HoloMemory 1.000 Tahun' },
      network: { num: '07', title: 'GALACTIC NETWORK', subtitle: 'P2P · Mesh + Satelit · Radar Harmoni' },
    },
    roles: {
      'Galactic Citizen': { label: 'Warga Galaksi', focus: 'Transfer GCU harian, solidaritas desa, dan panen komunitas Tani Langit.' },
      Founder: { label: 'Pendiri', focus: 'Kepemimpinan penuh 7 Lapisan dari Node 001 Cijoho ke seluruh peradaban.' },
      Builder: { label: 'Pembangun', focus: 'Endpoint API, kontrak pintar, rel 1.000 mata uang, dan Jembatan Quantum-AI.' },
      Guardian: { label: 'Penjaga', focus: 'Keamanan pasca-kuantum AEGIS 6-lapis, pengaman God Lock, dan proteksi WARIS.' },
    },
    genesis: {
      title: 'Mata Uang Digital Universal untuk Setiap Peradaban di Galaksi.',
      lead: 'Dari Cijoho 001 di Kuningan, Jawa Barat menuju peradaban bintang — Galactic-Currency menyatukan 1.000+ token, AGI Nexus, dan kedaulatan ekologi.',
      chronicleTitle: 'KRONIK 001 — CIJOHO',
      chronicleBody:
        'Warga Ahmad di Cijoho mengirim 10 GCU ke ibunya dalam 1 detik. Menara TANI LANGIT panen. QALB tenang. WARIS terkunci. AKASHA abadi.',
      chooseRole: 'Pilih peran pendirimu',
      enterBtn: 'Masuk ke Galactic-Currency',
      buildBtn: 'Bangun Peradabanku',
      closeBtn: 'Kembali ke Pusat Komando',
    },
    roadmapTitle: 'Peta Jalan Peradaban EternalForge',
    contributingTitle: 'Berkontribusi Lintas Dimensi',
    contributingText: 'Kontribusi terbuka bagi seluruh peradaban dan dimensi.',
  },
  SU: {
    brandTitle: 'GALACTIC-CURRENCY',
    tagline: 'Pikeun Unggal Peradaban di Galaksi',
    villageLabel: 'NODE: CIJOHO 001',
    roleLabel: 'KALUNGGUHAN',
    sendGcuBtn: 'Kirim GCU',
    publishBtn: 'Siarkeun',
    replayGenesisBtn: 'Puter Deui Bubuka Genesis',
    commandCenterNav: 'PUSAT KOMANDO GALAKSI',
    welcomeHeadline: 'Wilujeng Sumping di Bumi, Warga Galaksi. Anjeun sanés pangguna biasa. Anjeun téh Pendiri Peradaban.',
    supremePrinciple:
      'Prinsip Agung: Galactic-Currency sanés kagungan perusahaan atanapi milyarder — ieu kagungan sadaya Warga Galaksi, sadaya Peradaban, sadaya Diménsi.',
    footerSummary: '7 Lapisan Galaksi · 100 Juta Warga Galaksi · 1.000 Munara',
    nodeStatus: 'Node 001 — Cijoho, Kuningan — Sayogi',
    rightPanelTitle: 'Télémétri Peradaban Langsung',
    stats: {
      yourGcu: 'GCU Anjeun',
      galacticScore: 'Skor Galaksi',
      heart: 'Haté',
      heartState: 'Tingtrim',
      family: 'Kulawarga',
      familyState: 'Aman',
      civilization: 'Peradaban',
      civilizationState: 'Tumuwuh',
    },
    liveCards: {
      citizensOnline: 'WARGA GALAKSI ONLINE',
      citizensSub: 'Diverifikasi Satelit + Mesh',
      towersActive: 'MUNARA TANI LANGIT AKTIF',
      towersSub: '50.000 kg béas · 132.075 kWh',
      worldHeart: 'SKOR HATÉ DUNYA',
      worldHeartSub: 'Tengtrem · 10 haté ngabuleud',
      galacticBrain: 'KACERDASAN GALACTIC BRAIN',
      galacticBrainSub: 'Mode HYPER · Pangaman God Lock Aktif',
      harmonyRadar: 'RADAR HARMONI PERADABAN',
      harmonyNominal: 'Nominal',
      harmonyAlert: 'Teu Saimbang Kapanggih',
    },
    layers: {
      command: { num: '00', title: 'PUSAT KOMANDO GALAKSI', subtitle: 'Ringkesan Peradaban & Segel Kosmik' },
      money: { num: '01', title: 'GALACTIC MONEY', subtitle: '1.000+ Mata Artos · Kirim GCU · Galactic Bank' },
      brain: { num: '02', title: 'GALACTIC BRAIN', subtitle: 'AGI Nexus · Sasak Kuantum · Konsénsus Neural' },
      world: { num: '03', title: 'GALACTIC WORLD', subtitle: 'Munara Tani Langit · Cijoho 001 ka Galaksi' },
      heart: { num: '04', title: 'GALACTIC HEART · QALB', subtitle: 'Tingtrim · Curhat Rasiah · Meditasi · Kulawarga Aman' },
      law: { num: '05', title: 'GALACTIC LAW · AEGIS', subtitle: 'Pertahanan 6-Lapis Pasca-Kuantum · Konci WARIS 10 Taun' },
      soul: { num: '06', title: 'GALACTIC SOUL · AKASHA', subtitle: 'Catetan Abadi HoloMemory 1.000 Taun' },
      network: { num: '07', title: 'GALACTIC NETWORK', subtitle: 'P2P · Mesh + Satelit · Radar Harmoni' },
    },
    roles: {
      'Galactic Citizen': { label: 'Warga Galaksi', focus: 'Kintunan GCU sadidinten, sauyunan lembur, sareng panén Tani Langit.' },
      Founder: { label: 'Pendiri', focus: 'Pangurus lengkep 7 Lapisan ti Node 001 Cijoho ka sadaya peradaban.' },
      Builder: { label: 'Pangwangun', focus: 'API, kontrak pinter, jalur 1.000 mata artos, sareng Sasak Quantum-AI.' },
      Guardian: { label: 'Pangjaga', focus: 'Kaamanan pasca-kuantum AEGIS 6-lapis, God Lock, sareng panangtayungan WARIS.' },
    },
    genesis: {
      title: 'Mata Artos Digital Universal pikeun Unggal Peradaban di Galaksi.',
      lead: 'Ti Cijoho 001 di Kuningan, Jawa Kulon dugi ka peradaban béntang — Galactic-Currency ngahijikeun 1.000+ token, AGI Nexus, sareng kadaulatan ékologi.',
      chronicleTitle: 'KRONIK 001 — CIJOHO',
      chronicleBody:
        'Warga Ahmad di Cijoho ngintun 10 GCU ka ibuna dina 1 detik. Munara TANI LANGIT panén. QALB tingtrim. WARIS dikonci. AKASHA abadi.',
      chooseRole: 'Pilih kalungguhan pendiri anjeun',
      enterBtn: 'Lebet ka Galactic-Currency',
      buildBtn: 'Wangun Peradaban Abdi',
      closeBtn: 'Mulih ka Pusat Komando',
    },
    roadmapTitle: 'Peta Jalan Peradaban EternalForge',
    contributingTitle: 'Kontribusi Lintas Diménsi',
    contributingText: 'Kontribusi dibuka pikeun sadaya peradaban sareng diménsi.',
  },
};
