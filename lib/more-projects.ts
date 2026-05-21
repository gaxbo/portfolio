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
};

export const moreProjects: MoreProject[] = [
  {
    slug: "program-council",
    title: "Program Council",
    client: "Program Council",
    role: "Graphic Designer",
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
  },
];

export function getMoreProject(slug: string): MoreProject | undefined {
  return moreProjects.find((p) => p.slug === slug);
}
