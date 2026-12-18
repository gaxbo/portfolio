export type Stat = { value: string; label: string };

export type Video = { youtubeId: string; views: string; title: string };
export type Section = { label: string; images: string[]; whiteBg?: boolean; layout?: "grid" | "pair" };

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
    thumbnail: "/projects/1.png",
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
    thumbnail: "/projects/ad-design/artboard-1.jpg",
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
    thumbnail: "/projects/program-council/Asset 4@1x.png",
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
      "Campaign and lifecycle email design — layouts built to hold up across inboxes and keep a brand's voice consistent from subject line to click.",
    tools: ["Photoshop", "Figma"],
    thumbnail: null, // add "/projects/email-design/<file>" when ready
    images: [], // drop exports into public/projects/email-design/ and list them here
    placeholder: true,
  },
  {
    slug: "roam-boulder",
    title: "Roam Boulder",
    client: "Roam Boulder",
    category: "Graphic Design · Brand",
    tag: "Senior Graphic Designer",
    year: "—",
    description:
      "Senior Graphic Designer at Roam Boulder. Add the story of the role, the work you shipped and the results here.",
    tools: ["Photoshop", "Illustrator"],
    thumbnail: null, // add "/projects/roam-boulder/<file>" when ready
    images: [], // drop exports into public/projects/roam-boulder/ and list them here
    placeholder: true,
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
    thumbnail: "/projects/image 3.png",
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
