export type TournamentStatus =
  | "DRAFT"
  | "UPCOMING"
  | "REGISTRATION_OPEN"
  | "REGISTRATION_CLOSING"
  | "REGISTRATION_CLOSED"
  | "LIVE"
  | "COMPLETED"
  | "CANCELLED";

export type NewsCategory =
  | "Tournament Announcement"
  | "Tournament Result"
  | "Team Announcement"
  | "Player Announcement"
  | "Organization News"
  | "Community News";

export const organization = {
  name: "Night Hawks",
  established: 2019,
  location: "Tamil Nadu, India",
  shortDescription:
    "Established in 2019, Night Hawks is a Tamil Nadu esports organization building a strong, consistent, and competitive future.",
  fullDescription:
    "Night Hawks brings players, teams, and fans together under one crest. We build rosters with purpose, run competitions worth showing up for, and create room for the next generation to rise.",
  mission: "Give ambitious players the structure, competition, and community to bring their best game.",
  vision: "Build a name that stands for discipline, courage, and unforgettable competition.",
  email: "nhktamilnadu@gmail.com",
  phone: "+91 98765 43210",
  discord: "https://discord.gg/fen3pEhAnR",
  instagram: "https://www.instagram.com/nighthawks_ffm?stkn=MXV4Z3Vlc3BwaTc5eg==",
  instagramEsports: "https://www.instagram.com/nhk_esports_ffm?mdxt=MWhvZm80YW4yMjQwaw==",
  whatsapp: "https://whatsapp.com/channel/0029VbA33pRIHph8w4KF633b",
  youtube: "https://youtube.com/@nighthawks_ffm?si=s5fNxQsbeMf7F6au",
};

export const guilds = [
  {
    name: "NHK ESPORTS",
    id: "3039460564",
    logo: "/images/nhk-esports-logo.png",
  },
  {
    name: "Night Hawks",
    id: "1000241423",
    logo: "/images/night-hawks-logo.jpg",
  },
];

export const officialCrew = [
  { name: "Askar", role: "Organization official player" },
  { name: "Gokul", role: "Official player" },
];

export const organizationHistory = [
  {
    year: "2019",
    title: "Night Hawks is established",
    description: "The organization is founded by Nhk Hitman (Rajat Singh).",
  },
  {
    year: "2024",
    title: "Night Hawks TN begins",
    description: 'The organization expands into Tamil Nadu through the "Night Hawks TN" sub-guild, spearheaded by NHK IMBADCOP (Jeeva Srinivasan) and NHK MUTHU (Muthu Kumar).',
  },
  {
    year: "TODAY",
    title: "The primary Night Hawks guild",
    description: "After the original North Indian branch concludes operations, the Tamil Nadu division reclaims the primary Night Hawks title. The organization is now scaling and building a reputation for consistent, competitive esports.",
  },
];

export const leadershipGroups = [
  {
    title: "Original Founder",
    people: [
      {
        handle: "Nhk Hitman",
        name: "Rajat Singh",
        role: "Original Founder",
        instagram: "https://www.instagram.com/nhk_hitman_ff?stkn=Z3dsb3Y2NTI2dzVn",
      },
    ],
  },
  {
    title: "Night Hawks TN Founders & Head Coaches",
    people: [
      {
        handle: "NHK IMBADCOP",
        name: "Jeeva Serinivasan",
        role: "TN Founder & Coach",
        instagram: "https://www.instagram.com/jeeva_cristiano?stkn=MWFscTZjdXhoa2o3",
      },
      {
        handle: "NHK MUTHU",
        name: "Muthu Kumar",
        role: "TN Founder & Coach",
        instagram: "https://www.instagram.com/muthukumar_tn76?stkn=MWU0emxzNng2aG5mYQ==",
      },
      {
        handle: "JK VENKAT COP",
        name: "Venkatsam",
        role: "Shadow Authority & Jallikattu founder",
        instagram: "https://www.instagram.com/venkat_jallikattu?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw==",
      },
    ],
  },
  {
    title: "Administration & Operations Core",
    people: [
      {
        handle: "NHK OP AMEEN",
        name: "Ameen",
        role: "Team maintainer & IGL",
        instagram: "https://www.instagram.com/ameen_aym/?utm_source=ig_web_button_share_sheet",
      },
      {
        handle: "NIRAN HOST",
        name: "Niranjan",
        role: "Editor · Streamer · Esports, guild & social media management",
        instagram: "https://www.instagram.com/host_niran?stkn=cmV6MXZlMnd3ZW5i",
      },
      {
        handle: "NHK ABD",
        name: "Santosh",
        role: "Guild Leader · Player management",
        instagram: "https://www.instagram.com/jk_abd0017?stkn=MXcwYzM2a29lZXNjMg==",
      },
      {
        handle: "NHK JAI",
        name: "Jai",
        role: "Founder & maintainer of NHK ESPORTS · Guild leader · Team management",
        instagram: "https://www.instagram.com/jai_786____?stkn=MThvenI4ajY0c3dpYQ==",
      },
      {
        handle: "NHK VIKRAM JR",
        name: "Vikram",
        role: "Official team member · Coach · Streamer · Guild management",
        instagram: "https://www.instagram.com/vikram._.jr?stkn=MTc1aDB2amdycGs4MA==",
      },
    ],
  },
];

export const tournaments = [
  {
    id: "t-1001",
    slug: "night-hawks-championship",
    name: "Night Hawks Championship",
    game: "Example Game",
    status: "REGISTRATION_OPEN" as TournamentStatus,
    registrationUrl: "", // Add this tournament's Google Form URL when it is ready.
    prizePool: "₹50,000",
    entryFee: "₹999",
    platform: "PC",
    region: "Pan-India",
    format: "Team-based Knockout",
    teamSize: 5,
    maxTeams: 32,
    registrationStart: "2026-09-15",
    registrationEnd: "2026-09-30",
    tournamentStart: "2026-10-06",
    tournamentEnd: "2026-10-12",
    featured: true,
    shortDescription: "Elite LAN-style tournament for teams ready to compete for the crown.",
    description:
      "Night Hawks Championship is a premium competitive event featuring a full tournament structure, team check-ins, and a prize pool built for serious contenders.",
    banner: "/images/tournament-banner.jpg",
    logo: "/images/tournament-logo.png",
    rules: [
      { title: "Eligibility", content: "Open to registered rosters with active team captains and full legal compliance." },
      { title: "Registration", content: "All teams must complete registration before 11:59 PM on the deadline." },
      { title: "Match Rules", content: "Matches follow official tournament settings and server rules announced before kickoff." },
    ],
    schedule: [
      { stage: "Registration Opens", date: "2026-09-15", time: "10:00 AM", status: "Open" },
      { stage: "Team Check-in", date: "2026-10-05", time: "5:00 PM", status: "Upcoming" },
      { stage: "Group Stage", date: "2026-10-06", time: "12:00 PM", status: "Scheduled" },
      { stage: "Semi Final", date: "2026-10-10", time: "6:00 PM", status: "Scheduled" },
      { stage: "Grand Final", date: "2026-10-12", time: "7:30 PM", status: "Finale" },
    ],
    prizes: [
      { position: 1, amount: "₹25,000", description: "Champion prize" },
      { position: 2, amount: "₹15,000", description: "Runner-up prize" },
      { position: 3, amount: "₹10,000", description: "Third place prize" },
    ],
    teamCount: 18,
  },
  {
    id: "t-1002",
    slug: "midnight-showdown",
    name: "Midnight Showdown",
    game: "Battle Arena",
    status: "UPCOMING" as TournamentStatus,
    registrationUrl: "", // Add this tournament's Google Form URL when it is ready.
    prizePool: "₹35,000",
    entryFee: "₹799",
    platform: "PC / Console",
    region: "South Asia",
    format: "Double Elimination",
    teamSize: 5,
    maxTeams: 24,
    registrationStart: "2026-10-01",
    registrationEnd: "2026-10-18",
    tournamentStart: "2026-10-25",
    tournamentEnd: "2026-10-31",
    featured: false,
    shortDescription: "Fast, intense action with a late-night tournament focus.",
    description:
      "A structured tournament for ambitious teams aiming to prove their mettle under pressure and strong competition.",
    banner: "/images/tournament-banner-2.jpg",
    logo: "/images/tournament-logo-2.png",
    rules: [
      { title: "Eligibility", content: "Players must be on the active roster on the day of registration." },
      { title: "Conduct", content: "Zero tolerance for toxic behavior or abuse during official matches." },
    ],
    schedule: [
      { stage: "Registration Opens", date: "2026-10-01", time: "9:00 AM", status: "Open" },
      { stage: "Group Stage", date: "2026-10-25", time: "2:00 PM", status: "Scheduled" },
      { stage: "Playoffs", date: "2026-10-29", time: "5:00 PM", status: "Scheduled" },
    ],
    prizes: [
      { position: 1, amount: "₹18,000", description: "Champion" },
      { position: 2, amount: "₹10,000", description: "Runner-up" },
    ],
    teamCount: 14,
  },
  {
    id: "t-1003",
    slug: "night-hawks-open",
    name: "Night Hawks Open",
    game: "Multiplayer FPS",
    status: "LIVE" as TournamentStatus,
    registrationUrl: "", // Add this tournament's Google Form URL when it is ready.
    prizePool: "₹20,000",
    entryFee: "₹499",
    platform: "PC",
    region: "India",
    format: "Round Robin + Playoffs",
    teamSize: 5,
    maxTeams: 16,
    registrationStart: "2026-08-01",
    registrationEnd: "2026-08-15",
    tournamentStart: "2026-08-16",
    tournamentEnd: "2026-08-24",
    featured: false,
    shortDescription: "A live event bringing together the most active squads in the current season.",
    description: "The Night Hawks Open is a live tournament environment built for a competitive, high-energy season.",
    banner: "/images/tournament-banner-3.jpg",
    logo: "/images/tournament-logo-3.png",
    rules: [{ title: "Game Settings", content: "All matches use official setup and map rotation decisions." }],
    schedule: [
      { stage: "Group Stage", date: "2026-08-16", time: "1:00 PM", status: "Live" },
      { stage: "Quarter Final", date: "2026-08-20", time: "6:00 PM", status: "Upcoming" },
      { stage: "Finals", date: "2026-08-24", time: "7:00 PM", status: "Finale" },
    ],
    prizes: [
      { position: 1, amount: "₹10,000", description: "Champion" },
      { position: 2, amount: "₹6,000", description: "Runner up" },
      { position: 3, amount: "₹4,000", description: "Third place" },
    ],
    teamCount: 12,
  },
];

export const teams = [
  {
    slug: "night-hawks-elite",
    name: "Night Hawks Elite",
    game: "Example Game",
    region: "India",
    description: "Our flagship roster for high-level competitive play and team strategy.",
    logo: "/images/team-logo-1.png",
    banner: "/images/team-banner-1.jpg",
    status: "Active",
    players: [
      { name: "Aarav Chawla", role: "IGL", ign: "Aarav", image: "/images/player-1.png" },
      { name: "Rohit Nair", role: "Entry Fragger", ign: "Rook", image: "/images/player-2.png" },
      { name: "Suhail Khan", role: "Support", ign: "Mako", image: "/images/player-3.png" },
    ],
  },
  {
    slug: "midnight-wolves",
    name: "Midnight Wolves",
    game: "Battle Arena",
    region: "South Asia",
    description: "An agile competitive unit built for quick adaptation and explosive play.",
    logo: "/images/team-logo-2.png",
    banner: "/images/team-banner-2.jpg",
    status: "Active",
    players: [
      { name: "Kabir Mehta", role: "Controller", ign: "Vanta", image: "/images/player-4.png" },
      { name: "Zayan Ali", role: "Duelist", ign: "Jolt", image: "/images/player-5.png" },
    ],
  },
  {
    slug: "shadow-assemblage",
    name: "Shadow Assemblage",
    game: "Multiplayer FPS",
    region: "India",
    description: "A growing roster invested in tactical execution and disciplined teamwork.",
    logo: "/images/team-logo-3.png",
    banner: "/images/team-banner-3.jpg",
    status: "Development",
    players: [
      { name: "Ishaan Rao", role: "Sniper", ign: "Ghost", image: "/images/player-6.png" },
    ],
  },
];

export const newsItems = [
  {
    slug: "night-hawks-championship-announced",
    title: "Night Hawks Championship announced",
    category: "Tournament Announcement" as NewsCategory,
    shortDescription: "The first major Night Hawks season event is now open for registration.",
    content: "Night Hawks has opened registration for the first major event of the season.",
    author: "Night Hawks Team",
    publishedDate: "2026-09-12",
    featured: true,
  },
  {
    slug: "new-roster-signings",
    title: "New roster signings strengthen the 2026 campaign",
    category: "Team Announcement" as NewsCategory,
    shortDescription: "Our latest additions bring depth and experience to the competitive roster.",
    content: "Night Hawks has added new players to strengthen the competitive core for the upcoming season.",
    author: "Night Hawks Team",
    publishedDate: "2026-09-05",
    featured: false,
  },
  {
    slug: "community-giveaway",
    title: "Community giveaway and watch-party highlights",
    category: "Community News" as NewsCategory,
    shortDescription: "The community drops in for exclusive rewards and match-day experiences.",
    content: "Fans can join the Night Hawks watch party and share in the excitement of the next live event.",
    author: "Night Hawks Team",
    publishedDate: "2026-08-28",
    featured: false,
  },
];

export const partners = [
  { name: "Frostbyte", website: "https://example.com", description: "Hardware partner", displayOrder: 1, featured: true },
  { name: "Signal Labs", website: "https://example.com", description: "Performance tech partner", displayOrder: 2, featured: true },
  { name: "Astra Energy", website: "https://example.com", description: "Energy sponsor", displayOrder: 3, featured: false },
  { name: "Apex Gear", website: "https://example.com", description: "Equipment partner", displayOrder: 4, featured: false },
];

export const results = [
  {
    tournament: "Hawks Verse Battle League",
    position: 1 as const,
    team: "Ruthless Esports",
    teamLogo: "/images/champions/ruthless-hawks-verse.png",
    prize: "",
    prizePool: "₹1,200",
    slots: 24,
    mode: null,
    score: "",
    notes: "",
  },
  {
    tournament: "Clash of Legends",
    position: 1 as const,
    team: "Taz Esports",
    teamLogo: "/images/champions/taz-esports.jpg",
    prize: "",
    prizePool: "₹1,000",
    slots: 24,
    mode: null,
    score: "",
    notes: "",
  },
  {
    tournament: "We Are One Championship",
    position: 1 as const,
    team: "Nox Vipers",
    teamLogo: "/images/champions/nox-vipers.jpg",
    prize: "",
    prizePool: "₹2,000",
    slots: 48,
    mode: null,
    score: "",
    notes: "",
  },
  {
    tournament: "NHK Crown Fight",
    position: 1 as const,
    team: "Newday Esports",
    teamLogo: "/images/champions/newday-esports.jpg",
    prize: "",
    prizePool: "₹1,000",
    slots: null,
    mode: "Squad · CS",
    score: "",
    notes: "",
  },
  {
    tournament: "NHK Winter Cup Season 2",
    position: 1 as const,
    team: "RBZ HS Esports",
    teamLogo: "/images/champions/rbz-hs-esports.png",
    prize: "",
    prizePool: "₹2,000",
    slots: 48,
    mode: "Squad · BR",
    score: "",
    notes: "",
  },
  {
    tournament: "Real Guild War",
    position: 1 as const,
    team: "Ruthless Esports",
    teamLogo: "/images/champions/vj-ruthless.jpeg",
    prize: "",
    prizePool: "₹1,000",
    slots: 24,
    mode: "Squad · BR",
    score: "",
    notes: "",
  },
  {
    tournament: "Diwali Championship",
    position: 1 as const,
    team: "NG Esports",
    teamLogo: "/images/champions/ng-esports.jpg",
    prize: "",
    prizePool: "₹1,500",
    slots: 36,
    mode: "Squad · BR",
    score: "",
    notes: "",
  },
  {
    tournament: "Pongal Dhamaka",
    position: 1 as const,
    team: "Deceptions",
    teamLogo: "/images/champions/deceptions.jpg",
    prize: "",
    prizePool: "₹2,000",
    slots: 48,
    mode: "Squad · BR",
    score: "",
    notes: "",
  },
  {
    tournament: "NHK WINTER CHARITY TOURNAMENT",
    position: 1 as const,
    team: "NHK Invaders",
    teamLogo: "/images/champions/nhk-invaders-emblem.png",
    prize: "",
    prizePool: "₹1,000",
    slots: 24,
    mode: "Squad · BR",
    score: "",
    notes: "",
  },
  {
    tournament: "JALLIKATTU KARNA CHAMPIONSHIP",
    position: 1 as const,
    team: "HIDDEN LEAF",
    teamLogo: "/images/champions/hidden-leaf-official.svg",
    prize: "",
    prizePool: "₹2,000",
    slots: 48,
    mode: null,
    score: "",
    notes: "Managed by Night Hawks",
  },
  {
    tournament: "JALLIKATTU STAR CHAMPIONSHIP",
    position: 1 as const,
    team: "PVS GAMING",
    teamLogo: "",
    prize: "",
    prizePool: "₹800",
    slots: 24,
    mode: null,
    score: "",
    notes: "Managed by Night Hawks",
  },
  {
    tournament: "TNFFM ESPORTS S1",
    position: 1 as const,
    team: "N3S ESPORTS",
    teamLogo: "",
    prize: "",
    prizePool: "₹1,000",
    slots: 192,
    mode: null,
    score: "",
    notes: "Managed by Night Hawks",
  },
];

export const homepageSections = [
  { title: "Featured Tournament", enabled: true, order: 1 },
  { title: "Upcoming Tournaments", enabled: true, order: 2 },
  { title: "Results", enabled: true, order: 3 },
  { title: "Teams", enabled: true, order: 4 },
  { title: "News", enabled: true, order: 5 },
  { title: "Partners", enabled: true, order: 6 },
];

export const adminStats = [
  { label: "Active Tournaments", value: "08" },
  { label: "Registrations", value: "186" },
  { label: "Teams", value: "14" },
  { label: "Players", value: "72" },
  { label: "News Articles", value: "27" },
  { label: "Partners", value: "12" },
];
