export interface ServiceSection {
  title: string;
  items: string[];
}

export const services: ServiceSection[] = [
  {
    title: "Conference Reviewer",
    items: [
      "Robotics: Science and Systems (RSS)",
      "International Conference on Learning Representations (ICLR)",
      "Conference on Robot Learning (CoRL)",
      "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
      "IEEE International Conference on Robotics and Automation (ICRA)",
      "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)",
    ],
  },
  {
    title: "Journal Reviewer",
    items: [
      "IEEE Transactions on Image Processing (TIP)",
      "IEEE Robotics and Automation Letters (RA-L)",
    ],
  },
  {
    title: "Teaching Assistant",
    items: [
      "HKUST-GZ, 2026 Spring, UCUG 1001 - Behavioral Foundations of University Education: Habits, Mindsets, and Wellness.",
      "HKUST-GZ, 2026 Fall, INTR 6000P - Visual Navigation for Intelligent Vehicles.",
    ],
  },
];
