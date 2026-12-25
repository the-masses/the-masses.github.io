export interface NewsItem {
  date: string;
  title: string;
  description?: string;
  url?: string;
}

export const news: NewsItem[] = [
  {
    date: "2026-12-17",
    title: "Two papers were accepted to ICLR 2027! 🎉",
  },
  {
    date: "2026-07-10",
    title: "One paper was accepted to MM 2026! 🎉",
  },
  {
    date: "2026-06-17",
    title: "One paper was accepted to IROS 2026! 🎉",
  },
  {
    date: "2026-06-06",
    title: "CVPR 2026 was selected as Award Candidate! 🚀",
  },
  {
    date: "2026-04-27",
    title: "One paper was accepted to RSS 2026! 🎉",
  },
  {
    date: "2026-03-03",
    title: "One paper was accepted to CVPR 2026! 🎉",
  },
  {
    date: "2026-01-31",
    title: "Two papers were accepted to ICRA 2026! 🎉",
  },
  {
    date: "2025-09-01",
    title: "Started my PhD at HKUST(GZ)!",
  },
];
