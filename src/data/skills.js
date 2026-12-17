import {
  Code2,
  Layers,
  Wrench,
  BookOpen,
  GitBranch,
  Globe,
  KeyRound,
} from "lucide-react";

import { FaJava, FaPython, FaJs, FaReact, FaNodeJs } from "react-icons/fa";

import {
  SiGithub,
  SiGithubactions,
  SiCplusplus,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiSupabase,
  SiVercel,
  SiRender,
  SiVitest,
  SiLeaflet,
} from "react-icons/si";

export const skillCategories = [
  {
    title: "Languages",
    icon: Code2,
    skills: [
      { name: "C" },
      { name: "C++", icon: SiCplusplus },
      { name: "Java", icon: FaJava },
      { name: "Python", icon: FaPython },
      { name: "JavaScript", icon: FaJs },
    ],
  },
  {
    title: "Full Stack & Cloud",
    icon: Layers,
    skills: [
      { name: "React.js", icon: FaReact },
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "RESTful APIs", icon: Globe },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "JWT", icon: KeyRound },
      { name: "Supabase", icon: SiSupabase },
      { name: "Vercel", icon: SiVercel },
      { name: "Render", icon: SiRender },
    ],
  },
  {
    title: "Tools & Testing",
    icon: Wrench,
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: SiGithub },
      { name: "GitHub Actions", icon: SiGithubactions },
      { name: "Vitest", icon: SiVitest },
      { name: "Leaflet", icon: SiLeaflet },
    ],
  },
  {
    title: "Core CS",
    icon: BookOpen,
    isList: true,
    skills: [
      { name: "Data Structures & Algorithms" },
      { name: "DBMS" },
      { name: "Operating Systems" },
      { name: "Computer Networks" },
      { name: "OOP" },
      { name: "Software Testing" },
    ],
  },
];
