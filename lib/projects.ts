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
  sections?: Section[];
};

export const projects: Project[] = [
  {
    slug: "annie-dirusso-good-fucking-movie",
    title: "Good Fucking Movie",
    client: "Annie DiRusso",
    category: "Motion Graphics · Animation",
    tag: "Music Video",
    year: "2024",
    description:
      "Animated title card created for Annie DiRusso's 'Good Fucking Movie.' The concept centered on a raw, kinetic typographic treatment that matched the energy of the track — built entirely in After Effects with frame-by-frame motion and textural overlays.",
    tools: ["After Effects", "Photoshop", "Premiere Pro"],
    thumbnail: "/projects/1.png",
    images: [],
    placeholder: false,
    featuredMedia: "/projects/annie-dirusso/youtube-version.gif",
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
    slug: "youtube-editor-channel-manager",
    title: "YouTube Editor & Channel Manager",
    client: "Various Creators",
    category: "Video Editing · Strategy",
    tag: "YouTube",
    year: "2023–2025",
    description:
      "End-to-end creative and strategic management across YouTube channels. From editing and color grading to thumbnail design, upload scheduling, and analytics-informed content strategy — everything needed to grow an audience and keep it engaged.",
    tools: ["Premiere Pro", "After Effects", "Photoshop", "Notion"],
    thumbnail: "/projects/youtube-editor.jpg",
    images: [],
    placeholder: false,
    stats: [
      { value: "1",     label: "Channel Managed" },
      { value: "1+ M",  label: "Views Generated" },
      { value: "1+ yrs", label: "Years Worked" },
    ],
    services: [
      "Long-form & short-form video editing",
      "Color grading & audio cleanup",
      "Thumbnail design & A/B testing",
      "Upload scheduling & SEO titling",
      "Analytics review & content strategy",
      "Channel branding & identity",
    ],
    creatorImages: [
      "/clients/creator-1.jpg",
      "/clients/creator-2.jpg",
      "/clients/creator-3.jpg",
      "/clients/creator-4.jpg",
    ],
    workSampleVideos: [
      { youtubeId: "VJt8N-I2UlQ", views: "", title: "" },
      { youtubeId: "NF985M_NH1E", views: "", title: "" },
      { youtubeId: "",            views: "", title: "" }, // add ID when ready
    ],
    caseStudies: [
      {
        name: "Jimmy Zhang World",
        subtitle: "Livestream VOD Channel",
        description:
          "Took over editing and channel management for Jimmy Zhang World, a livestream VOD channel. Over two months, optimized upload cadence, improved thumbnail strategy, and refined editing to increase watch time — growing the channel from barely breaking 35K monthly views to over 322K.",
        period: "Mar – May 2025",
        beforeStats: [
          { value: "35.0K",  label: "Monthly Views" },
          { value: "440.8K", label: "Impressions" },
          { value: "5.4%",   label: "Click-through Rate" },
          { value: "6:04",   label: "Avg. View Duration" },
        ],
        afterStats: [
          { value: "322K",  label: "Monthly Views" },
          { value: "3.3M",  label: "Impressions" },
          { value: "6.5%",  label: "Click-through Rate" },
          { value: "4:47",  label: "Avg. View Duration" },
        ],
        analyticsImages: [
          "/projects/jimmy-zhang-before.webp",
          "/projects/jimmy-zhang-after.webp",
        ],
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
