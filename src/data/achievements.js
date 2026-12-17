import { Award, ShieldCheck, Flame } from "lucide-react";

export const stats = [
  {
    value: "Rank 1",
    title: "SIH Internal Hackathon",
    subtitle: "2024",
  },
  {
    value: "1500+",
    title: "LeetCode Rating",
    subtitle: "Coding Contests",
  },
  {
    value: "800+",
    title: "Codeforces Rating",
    subtitle: "Competitive Programming",
  },
  {
    value: "500+",
    title: "DSA Problems Solved",
    subtitle: "Competitive & Practice",
  },
];

export const recognitions = [
  {
    icon: Award,
    category: "Certification",
    issuer: "IIT Kharagpur • NPTEL",
    year: "2026",
    title: "Elite NPTEL Certification in Software Testing",
    description:
      "Completed IIT Kharagpur's Software Testing course with Elite standing, covering black-box, white-box, and automated test design.",
    featured: true,
  },
  {
    icon: ShieldCheck,
    category: "Virtual Internship",
    issuer: "Palo Alto Networks / EduSkills",
    year: "2026",
    title: "Cybersecurity Virtual Internship",
    description:
      "Trained on network security architecture, perimeter defense, and threat prevention fundamentals through Palo Alto Networks and EduSkills.",
    featured: true,
  },
  {
    icon: Flame,
    category: "Consistency",
    issuer: "LeetCode",
    year: "2024–Present",
    title: "100-Day LeetCode Consistency Badge",
    description:
      "Maintained a 100-day continuous problem-solving streak across data structures, dynamic programming, and graph challenges.",
    featured: false,
  },
];
