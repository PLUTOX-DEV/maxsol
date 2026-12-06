export const X_URL = "https://x.com/Morgan_marvi";
export const TG_URL = "https://t.me/ShadowSyndicate00";

export const ticker = [
  "Alpha Academy",
  "KOL",
  "Community builder",
  "Shadow Syndicate",
  "Entering DeFi",
  "AI prompt engineer",
  "Prompt archive",
  "Attention to traction",
];

export const crafts = [
  {
    id: "community",
    index: "01",
    title: "Community rooms",
    body: "Telegram first. Roles, rituals, and a room that is still talking after launch week. Shadow Syndicate is the frequency.",
  },
  {
    id: "kol",
    index: "02",
    title: "KOL & narrative",
    body: "Posts with a point of view. Not a pasted shill — a voice a project can stand next to. Attention, then traction.",
  },
  {
    id: "academy",
    index: "03",
    title: "Alpha Academy",
    body: "The house I own. Signal over noise. A room for people learning the game in public instead of lurking it.",
  },
  {
    id: "prompts",
    index: "04",
    title: "Prompt craft",
    body: "AI prompt engineering for campaign voice, character, and content you can run twice. The machine should sound like the brand.",
  },
] as const;

export const needs = ["Community", "KOL", "Prompts", "Academy"] as const;
export type Need = (typeof needs)[number];

export const chapters = [
  {
    id: "academy",
    index: "01",
    title: "Alpha Academy",
    role: "Owner",
    summary:
      "The long game. An academy for operators who want the playbook: how a community is built, how a narrative holds, and how attention actually compounds.",
    points: [
      "House voice and a standard for what gets posted",
      "Operators in the room, not spectators in the replies",
      "Built to outlast a single candle",
    ],
  },
  {
    id: "xverse",
    index: "02",
    title: "Xverse",
    role: "Co-founder",
    summary:
      "Publicly stepped in as co-founder of Xverse — a push to empower communities, amplify projects, and put real visibility back into Web3.",
    points: [
      "Community at the center, not as an afterthought",
      "Amplification with a point of view",
      "Built beside @xverse_oficial",
    ],
  },
  {
    id: "syndicate",
    index: "03",
    title: "Shadow Syndicate",
    role: "Telegram",
    summary:
      "The room behind the timeline. Collabs, calls, and the people who actually show up. This is the door.",
    points: [
      "t.me/ShadowSyndicate00",
      "Less broadcast, more table",
      "Where a serious builder starts the conversation",
    ],
  },
  {
    id: "field",
    index: "04",
    title: "Field work",
    role: "Community lead",
    summary:
      "For products that already have a pulse. Stand up the Telegram, bring people who talk back, and keep the story tight while it tries to scale.",
    points: [
      "TG setup and a daily pulse",
      "Narrative that matches what is actually shipping",
      "Retention over a one-day raid",
    ],
  },
] as const;

export const workKinds = ["All", "Film", "Codex", "Campaign", "Figure"] as const;
export type WorkKind = (typeof workKinds)[number];

export type Work = {
  id: string;
  index: string;
  title: string;
  kind: Exclude<WorkKind, "All">;
  line: string;
  alt: string;
  src: string;
  video?: string;
  span?: "wide";
  fit?: "contain";
};

export const works: readonly Work[] = [
  {
    id: "codex",
    index: "01",
    title: "Heavenly Codex",
    kind: "Codex",
    line: "All powers are written. None are forgotten. The book, chained, under an eclipse.",
    alt: "A chained black book titled Heavenly Codex under a solar eclipse, with a raven above it",
    src: "/media/work/codex.jpg",
    span: "wide",
  },
  {
    id: "origin",
    index: "02",
    title: "Origin",
    kind: "Film",
    line: "A dead channel, then a kingdom. Lions, a throne, and a voice that starts at the beginning.",
    alt: "Still from the origin film: a crowned lion on the stairs of a floating golden kingdom",
    src: "/media/work/origin.jpg",
    video: "/media/work/origin.mp4",
  },
  {
    id: "sin",
    index: "03",
    title: "The Sin Collector",
    kind: "Codex",
    line: "No power is ever lost. It only changes its master.",
    alt: "Poster of the Heavenly Codex floating under a raven, titled The Sin Collector",
    src: "/media/work/sin.jpg",
  },
  {
    id: "xix",
    index: "04",
    title: "Card XIX",
    kind: "Codex",
    line: "Harvester of powers. Consumer of souls. The raven seals what the book keeps.",
    alt: "Ornate card XIX, The Sin Collector, a chained figure over a chained book",
    src: "/media/work/sin-card.jpg",
  },
  {
    id: "sovereign",
    index: "05",
    title: "The Invisible Sovereign",
    kind: "Codex",
    line: "Seen by none. Feared by all. Stone face, cracked crown, card XXI.",
    alt: "Card XXI, a cracked stone king in profile titled The Invisible Sovereign",
    src: "/media/work/sovereign.jpg",
  },
  {
    id: "horn",
    index: "06",
    title: "The Primordial Horn",
    kind: "Codex",
    line: "Before kings. Before gods. Before names. A mythic signed Pillions.",
    alt: "Mythic card of a crowned black ram titled The Primordial Horn",
    src: "/media/work/horn.jpg",
  },
  {
    id: "chaos",
    index: "07",
    title: "CHAOS",
    kind: "Campaign",
    line: "One jacket, four empty chairs, a room that watches the back.",
    alt: "A person from behind in a white jacket painted CHAOS with an eye, standing among empty chairs",
    src: "/media/work/chaos.jpg",
  },
  {
    id: "static",
    index: "08",
    title: "Static",
    kind: "Campaign",
    line: "Newsprint on the floor. A channel that never locks. White leather, grey light.",
    alt: "Morgan in a white leather jacket sitting beside a television full of static, on a floor of newspapers",
    src: "/media/work/static.jpg",
  },
  {
    id: "genuine",
    index: "09",
    title: "Genuine",
    kind: "Campaign",
    line: "Same room, different weather. A bat between the knees.",
    alt: "Morgan sitting with a black baseball bat, head down, beside a static television on newspaper",
    src: "/media/work/bat.jpg",
  },
  {
    id: "leather",
    index: "10",
    title: "Leather",
    kind: "Campaign",
    line: "Studio light. One jacket. The portrait the rest of the site is built on.",
    alt: "Studio portrait of Morgan in a black leather jacket and a cross earring",
    src: "/media/portrait.jpg",
    fit: "contain",
  },
  {
    id: "halo",
    index: "11",
    title: "Halo",
    kind: "Figure",
    line: "The face, redrawn. Curls, a cross, a ring of light held in both hands.",
    alt: "Stylized 3D figure with curly hair and a cross earring holding a glowing halo on red",
    src: "/media/work/halo.jpg",
  },
  {
    id: "drip",
    index: "12",
    title: "Drip",
    kind: "Figure",
    line: "Same figure, before the hair. The halo still holds.",
    alt: "Smooth 3D figure with dripping forms holding a glowing halo against a red field",
    src: "/media/work/drip.jpg",
  },
  {
    id: "signal",
    index: "13",
    title: "Night signal",
    kind: "Figure",
    line: "Purple field. A crescent. An arrow pointed down.",
    alt: "A small 3D figure with a halo standing in purple light beside a glowing arrow",
    src: "/media/work/signal.jpg",
  },
  {
    id: "door",
    index: "14",
    title: "The door",
    kind: "Campaign",
    line: "Football prediction. A cleat, a blue slit, and a room that is not open yet.",
    alt: "A black football boot in front of a door cracked open onto a blue stadium, text reading Football prediction coming soon",
    src: "/media/work/door.jpg",
  },
];
