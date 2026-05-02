export interface SocialMediaLink {
  name: string;
  url: string;
}

export interface PersonalInfo {
  name: string;
  profilePicture?: string;
  role: string;
  university: string;
  universityWebsite: string;
  socialMedia: SocialMediaLink[];
}

export interface WebsiteInfo {
  title: string;
  description: string;
}

export interface NavigationItem {
  name: string;
  route: string;
}

export interface HomepageSection {
  AboutSection?: boolean;
  NewsSection?: boolean;
  SelectedPublicationsSection?: boolean;
}

export type FontStyle = "sans" | "serif" | "mono";

export const personalInfo: PersonalInfo = {
  name: "Zeyu Jiang",
  profilePicture: "/profile.jpg",
  role: "PhD Student",
  university: "HKUST(GZ)",
  universityWebsite: "https://www.hkust-gz.edu.cn/",
  socialMedia: [
    { name: "Email", url: "mailto:zjiang739@gmail.com" },
    { name: "GitHub", url: "https://github.com/the-masses" },
    {
      name: "Google Scholar",
      url: "https://scholar.google.com/citations?user=i3Lr8_8AAAAJ&hl=zh-CN",
    },
  ],
};

export const websiteInfo: WebsiteInfo = {
  title: "Jiang Zeyu's Homepage",
  description:
    "Academic homepage of Zeyu Jiang, PhD student at HKUST(GZ).",
};

export const navigations: NavigationItem[] = [
  { name: "News", route: "/news" },
  { name: "Publications", route: "/publications" },
  { name: "Services", route: "/services" },
];

export const homepageSection: HomepageSection = {
  AboutSection: true,
  NewsSection: true,
  SelectedPublicationsSection: true,
};

export const fontStyle: FontStyle = "sans"; // "sans" | "serif" | "mono"
