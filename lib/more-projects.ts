import type { Stat, Video, CaseStudy } from "./projects";

export type MoreProject = {
  slug: string;
  title: string;
  client: string;
  role: string;
  category: string;
  tag: string;
  year: string;
  description: string;
  tools: string[];
  thumbnail: string | null;
  images?: string[];
  stats?: Stat[];
  services?: string[];
  creatorImages?: string[];
  workSampleVideos?: Video[];
  caseStudies?: CaseStudy[];
};

export const moreProjects: MoreProject[] = [
  {
    slug: "youtube-editor-channel-manager",
    title: "YouTube Editor & Channel Manager",
    client: "Various Creators",
    role: "Video Editor · Channel Manager",
    category: "Video Editing · Strategy",
    tag: "YouTube",
    year: "2023–2025",
    description:
      "End-to-end creative and strategic management across YouTube channels. From editing and color grading to thumbnail design, upload scheduling, and analytics-informed content strategy — everything needed to grow an audience and keep it engaged.",
    tools: ["Premiere Pro", "After Effects", "Photoshop", "Notion"],
    thumbnail: "/projects/thumbs/youtube.webp",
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
];

export function getMoreProject(slug: string): MoreProject | undefined {
  return moreProjects.find((p) => p.slug === slug);
}
