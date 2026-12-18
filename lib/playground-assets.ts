export type PlaygroundAsset = {
  id: string;
  type: "image" | "video" | "gif" | "youtube" | "tiktok";
  src: string;       // file path for image/gif/video; embed ID for youtube/tiktok
  x: number;
  y: number;
  rotation: number;
  width: number;
  height?: number;   // required for youtube / tiktok embeds
};

export const playgroundAssets: PlaygroundAsset[] = [
  // ── existing keepers ──────────────────────────────────────────────────────
  {
    id: "annie-gif",
    type: "video",
    src: "/projects/annie-dirusso/youtube-version.mp4",
    x: 1200, y: 90, rotation: -2, width: 320,
  },
  {
    id: "tk-1",
    type: "image",
    src: "/projects/time kills/done_01.png",
    x: 1350, y: 440, rotation: 4, width: 200,
  },

  // ── playground assets ─────────────────────────────────────────────────────
  {
    id: "snake-eyes",
    type: "image",
    src: "/projects/plyground/SNAKE EYES ARIES.webp",
    x: 50, y: 120, rotation: -3, width: 250,
  },
  {
    id: "long-face",
    type: "image",
    src: "/projects/plyground/why the long face.webp",
    x: 330, y: 75, rotation: 5, width: 220,
  },
  {
    id: "train",
    type: "image",
    src: "/projects/plyground/train of thought 1.webp",
    x: 600, y: 140, rotation: -2, width: 240,
  },
  {
    id: "clouds",
    type: "image",
    src: "/projects/plyground/CLOUDS.webp",
    x: 900, y: 55, rotation: 4, width: 230,
  },
  {
    id: "bite",
    type: "image",
    src: "/projects/plyground/BITE.webp",
    x: 1160, y: 300, rotation: -6, width: 220,
  },
  {
    id: "ascend",
    type: "image",
    src: "/projects/plyground/ASCEND .webp",
    x: 75, y: 390, rotation: 3, width: 240,
  },
  {
    id: "hanging",
    type: "image",
    src: "/projects/plyground/HANGING.webp",
    x: 345, y: 360, rotation: -4, width: 220,
  },
  {
    id: "shine",
    type: "image",
    src: "/projects/plyground/SHINE new.webp",
    x: 630, y: 370, rotation: 6, width: 230,
  },
  {
    id: "final-project",
    type: "video",
    src: "/projects/plyground/final-project.mp4",
    x: 890, y: 320, rotation: -2, width: 280,
  },
  {
    id: "poster-3",
    type: "image",
    src: "/projects/plyground/poster _3.webp",
    x: 1170, y: 560, rotation: 4, width: 210,
  },
  {
    id: "poster-1",
    type: "image",
    src: "/projects/plyground/poster no 1 the self.webp",
    x: 140, y: 620, rotation: -5, width: 220,
  },
  {
    id: "poster-2",
    type: "image",
    src: "/projects/plyground/poster no 2 the public.webp",
    x: 420, y: 640, rotation: 3, width: 220,
  },
  {
    id: "artboard-1",
    type: "image",
    src: "/projects/plyground/Artboard 1.webp",
    x: 680, y: 590, rotation: -3, width: 255,
  },
  {
    id: "artboard-2",
    type: "image",
    src: "/projects/plyground/Artboard 2.webp",
    x: 960, y: 560, rotation: 5, width: 245,
  },

  // ── video embeds ──────────────────────────────────────────────────────────
  {
    id: "yt-ZKxuQWqZ81M",
    type: "youtube",
    src: "ZKxuQWqZ81M",
    x: 200, y: 820, rotation: -2, width: 340, height: 191,
  },
  {
    id: "tt-7287051922769710382",
    type: "tiktok",
    src: "7287051922769710382",
    x: 700, y: 740, rotation: 3, width: 260, height: 560,
  },
];
