export type TournamentStatus =
  | "DRAFT"
  | "UPCOMING"
  | "REGISTRATION_OPEN"
  | "REGISTRATION_CLOSING"
  | "REGISTRATION_CLOSED"
  | "LIVE"
  | "COMPLETED"
  | "CANCELLED";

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

export type Tournament = {
  id: string;
  slug: string;
  name: string;
  game: string;
  status: TournamentStatus;
  registrationUrl: string;
  prizePool: string;
  entryFee: string;
  platform: string;
  region: string;
  format: string;
  teamSize: number;
  maxTeams: number;
  registrationStart: string;
  registrationEnd: string;
  tournamentStart: string;
  tournamentEnd: string;
  featured: boolean;
  shortDescription: string;
  description: string;
  banner: string;
  logo: string;
  rules: { title: string; content: string }[];
  schedule: { stage: string; date: string; time: string; status: string }[];
  prizes: { position: number; amount: string; description: string }[];
  teamCount: number;
};

// Keep this empty until Night Hawks confirms real event details and a real registration form.
// Never publish sample tournaments or made-up dates, fees, prizes, or team counts.
export const tournaments: Tournament[] = [];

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
    teamLogo: "/images/champions/pvs-gaming.svg",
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
    teamLogo: "/images/champions/n3s-esports.svg",
    prize: "",
    prizePool: "₹1,000",
    slots: 192,
    mode: null,
    score: "",
    notes: "Managed by Night Hawks",
  },
];


  { title: "Featured Tournament", enabled: true, order: 1 },
  { title: "Upcoming Tournaments", enabled: true, order: 2 },
  { title: "Results", enabled: true, order: 3 },
  { title: "Teams", enabled: true, order: 4 },
  { title: "News", enabled: true, order: 5 },
  { title: "Partners", enabled: true, order: 6 },
];
