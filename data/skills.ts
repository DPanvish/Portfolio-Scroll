export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  id: string;
  category: string;
  items: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "frontend",
    category: "Frontend Architecture",
    items: [
      { name: "React & Next.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Three.js / Canvas", level: 75 },
      { name: "Redux", level: 80 }
    ]
  },
  {
    id: "backend",
    category: "Backend & Database",
    items: [
      { name: "Node.js & Express", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "Java SpringBoot", level: 65 },
      { name: "Firebase", level: 75 },
      { name: "MySQL", level: 75 }
    ]
  },
  {
    id: "core",
    category: "Core Engineering",
    items: [
      { name: "C / C++", level: 85 },
      { name: "Python", level: 80 },
      { name: "Java", level: 70 },
      { name: "Git & Version Control", level: 90 },
      { name: "API Integration (Postman)", level: 85 }
    ]
  }
];
