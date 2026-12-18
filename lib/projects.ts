export type Stat = { value: string; label: string };

export type Video = { youtubeId: string; views: string; title: string };
export type Section = { label: string; images: string[]; whiteBg?: boolean; layout?: "grid" | "pair" | "masonry" | "tall" };

export type CaseStudy = {
  name: string;
  subtitle: string;
  description: string;
  beforeStats: Stat[];
  afterStats: Stat[];
  analyticsImages: string[];
  period: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  tag: string;
  year: string;
  description: string;
  tools: string[];
  thumbnail: string | null;
  images: string[];
  placeholder: boolean;
  stats?: Stat[];
  services?: string[];
  creatorImages?: string[];
  workSampleVideos?: Video[];
  caseStudies?: CaseStudy[];
  featuredMedia?: string;
  featuredVideo?: string;   // YouTube video ID shown above featuredMedia
  sections?: Section[];
};

export const projects: Project[] = [
  {
    slug: "annie-dirusso-good-ass-movie",
    title: "Good Ass Movie",
    client: "Annie DiRusso",
    category: "Motion Graphics · Animation",
    tag: "Music Video",
    year: "2024",
    description:
      "Animated title card created for Annie DiRusso's 'Good Ass Movie.' The concept centered on a raw, kinetic typographic treatment that matched the energy of the track — built entirely in After Effects with frame-by-frame motion and textural overlays.",
    tools: ["After Effects", "Photoshop", "Premiere Pro"],
    thumbnail: "/projects/thumbs/good-ass-movie.webp",
    images: [],
    placeholder: false,
    featuredVideo: "5iZjvCWjLIw",
    featuredMedia: "/projects/annie-dirusso/title-card.gif",
    sections: [
      {
        label: "Variations",
        images: [
          "/projects/annie-dirusso/layer-2.png",
          "/projects/annie-dirusso/layer-3.png",
          "/projects/annie-dirusso/layer-4.png",
        ],
        whiteBg: true,
      },
      {
        label: "Working Versions",
        images: [
          "/projects/annie-dirusso/title-card.gif",
          "/projects/annie-dirusso/frame-1.png",
          "/projects/annie-dirusso/frame-2.png",
        ],
        whiteBg: true,
      },
    ],
  },
  {
    slug: "ad-social-media-design",
    title: "Ad & Social Media Design",
    client: "Various Brands",
    category: "Graphic Design · Art Direction",
    tag: "Social Media",
    year: "2023–2025",
    description:
      "Visual campaigns and ad creative spanning Instagram, TikTok, and digital placements — balancing brand consistency with scroll-stopping design.",
    tools: ["Photoshop", "Illustrator", "After Effects"],
    thumbnail: "/projects/thumbs/ad-social.webp",
    images: [
      "/projects/ad-design/artboard-1.jpg",
      "/projects/ad-design/artboard-1b.png",
      "/projects/ad-design/artboard-2.jpg",
      "/projects/ad-design/artboard-3.jpg",
      "/projects/ad-design/artboard-3b.png",
      "/projects/ad-design/artboard-4.jpg",
      "/projects/ad-design/artboard-5.jpg",
      "/projects/ad-design/artboard-6.jpg",
      "/projects/ad-design/artboard-6b.png",
      "/projects/ad-design/creative-1.jpg",
      "/projects/ad-design/jerry-intro.jpg",
      "/projects/ad-design/nara-intro.png",
      "/projects/ad-design/prosper-intro.jpg",
      "/projects/ad-design/viet-intro.png",
    ],
    placeholder: false,
  },
  {
    slug: "program-council",
    title: "Program Council",
    client: "Program Council",
    category: "Graphic Design",
    tag: "Graphic Design",
    year: "2024",
    description:
      "Graphic design work created for Program Council — producing event materials, promotional assets, and visual identity pieces for film screenings, concerts, and campus events.",
    tools: ["Photoshop", "Illustrator"],
    thumbnail: "/projects/program-council/cover.webp",
    images: [
      "/projects/program-council/PCFILM_INTHEMOODFORLOVE_INSTA_R.jpg",
      "/projects/program-council/PCFILM_KIKI_INSTA_FINAL.jpg",
      "/projects/program-council/PCXSUNDANCE_INSTA_FINAL_R.w.jpg",
      "/projects/program-council/PC_28YEARSLATER_INSTA_FINAL.png",
      "/projects/program-council/PC_FILMFESTIVAL_INSTA_FINAL_R.jpg",
      "/projects/program-council/PC_HC_CHARLIE_WOOD_INSTA_FINAL_5.jpg",
      "/projects/program-council/PC_MAGICSHOW_INSTA_FINAL.png",
      "/projects/program-council/PC_STREET_TEAM_INSTA_1.png",
    ],
    placeholder: false,
  },
  {
    slug: "email-designs",
    title: "Email Designs",
    client: "Various Brands",
    category: "Graphic Design · Email Marketing",
    tag: "Email",
    year: "—",
    description:
      "Campaign and lifecycle email design — a full drop sequence from a text-based teaser a week out to the 24-hour reminder and launch day, plus welcome and Black Friday redesigns.",
    tools: ["Photoshop", "Figma"],
    thumbnail: "/projects/email/web/cover.webp",
    images: [],
    placeholder: false,
    sections: [
      {
        label: "Drop sequence",
        layout: "tall",
        images: [
          "/projects/email/web/pre-drop-1-text-based-engagement-a-week-out.webp",
          "/projects/email/web/pre-drop-24-hrs.webp",
          "/projects/email/web/drop.webp",
        ],
      },
      {
        label: "Welcome & promo redesigns",
        layout: "tall",
        images: [
          "/projects/email/web/collogium-welcome-email-redesign.webp",
          "/projects/email/web/double-standards-welcome-email-redesign.webp",
          "/projects/email/web/elysian-revised-welcome-email.webp",
          "/projects/email/web/fine-culture-revised-welcome-email.webp",
          "/projects/email/web/hours-black-friday-email-redesign.webp",
        ],
      },
    ],
  },
  {
    slug: "roam-boulder",
    title: "Roam Boulder",
    client: "Roam Boulder",
    category: "Graphic Design · Editorial",
    tag: "Senior Graphic Designer",
    year: "2023–2025",
    description:
      "Senior Graphic Designer at Roam Boulder. Layout, typography and art direction across the magazine's issues — covers, editor's notes, feature spreads and photo stories.",
    tools: ["InDesign", "Photoshop", "Illustrator"],
    thumbnail: "/projects/roam-boulder/web/cover.webp",
    images: [],
    placeholder: false,
    sections: [
      {
        label: "Reverie · March 2025",
        layout: "masonry",
        images: [
          "/projects/roam-boulder/web/rev-cover-fix.webp",
          "/projects/roam-boulder/web/rev-1.webp",
          "/projects/roam-boulder/web/rev-article.webp",
          "/projects/roam-boulder/web/more.webp",
          "/projects/roam-boulder/web/more-2.webp",
          "/projects/roam-boulder/web/more-1.webp",
          "/projects/roam-boulder/web/artboard-2-2.webp",
          "/projects/roam-boulder/web/back-cover.webp",
        ],
      },
      {
        label: "Rocket · November 2024",
        layout: "masonry",
        images: [
          "/projects/roam-boulder/web/rocket-cover.webp",
          "/projects/roam-boulder/web/editor-s-note-rocket.webp",
          "/projects/roam-boulder/web/rocket-photo-spread.webp",
          "/projects/roam-boulder/web/rocket-photo-spread-2.webp",
          "/projects/roam-boulder/web/rocket-photo-spread-3.webp",
          "/projects/roam-boulder/web/rocket-ps-2.webp",
          "/projects/roam-boulder/web/velveteers-1.webp",
          "/projects/roam-boulder/web/velveteers-2.webp",
          "/projects/roam-boulder/web/velveteers-3.webp",
          "/projects/roam-boulder/web/credits-final.webp",
        ],
      },
      {
        label: "Rapture · December 2024",
        layout: "masonry",
        images: [
          "/projects/roam-boulder/web/gabo-rapture-photo-2.webp",
          "/projects/roam-boulder/web/gabo-rapture-photo-3.webp",
          "/projects/roam-boulder/web/gabo-rapture-spread.webp",
        ],
      },
      {
        label: "Revelation · October 2024",
        layout: "masonry",
        images: [
          "/projects/roam-boulder/web/revelation-editor-note.webp",
          "/projects/roam-boulder/web/revelation-ps-1.webp",
          "/projects/roam-boulder/web/revelation-ps-2.webp",
        ],
      },
      {
        label: "Reality · 2023",
        layout: "masonry",
        images: [
          "/projects/roam-boulder/web/article-spread-cover.webp",
          "/projects/roam-boulder/web/article-spread-1.webp",
          "/projects/roam-boulder/web/reality-1.webp",
          "/projects/roam-boulder/web/reality-3.webp",
          "/projects/roam-boulder/web/reality-5.webp",
          "/projects/roam-boulder/web/tv-spread.webp",
          "/projects/roam-boulder/web/actual-legs.webp",
        ],
      },
      {
        label: "More layouts · 2024",
        layout: "masonry",
        images: [
          "/projects/roam-boulder/web/fixed-spread.webp",
          "/projects/roam-boulder/web/1.webp",
          "/projects/roam-boulder/web/2.webp",
          "/projects/roam-boulder/web/3.webp",
          "/projects/roam-boulder/web/artboard-1.webp",
          "/projects/roam-boulder/web/artboard-2.webp",
          "/projects/roam-boulder/web/artboard-3.webp",
        ],
      },
    ],
  },
  {
    slug: "time-kills",
    title: "Time Kills",
    client: "Personal Project",
    category: "Art Direction · Visual Design",
    tag: "Art Direction",
    year: "2024",
    description:
      "A personal art direction concept exploring the tension between urgency and stillness. The visual system was built around deteriorating type, muted film tones, and a deliberately restrained color palette.",
    tools: ["Photoshop", "Lightroom", "Illustrator"],
    thumbnail: "/projects/thumbs/time-kills.webp",
    images: [],
    placeholder: false,
    sections: [
      {
        label: "Posters",
        layout: "pair",
        images: [
          "/projects/time kills/done_01.png",
          "/projects/time kills/done_03.png",
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
