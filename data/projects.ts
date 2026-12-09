export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  thumbnailUrl: string; 
  githubUrl?: string;
  liveUrl?: string;
}

export const projectsData: Project[] = [
  {
    id: "1",
    title: "Pulse-Stream",
    description: "MERN stack web application engineered with real-time Socket.io features.",
    techStack: ["JavaScript", "React", "Node.js", "Socket.io"],
    thumbnailUrl: "/assets/pulsestream.jpg", 
    githubUrl: "https://github.com/DPanvish/Pulse-Stream",
    liveUrl: "https://pulse-stream.vercel.app"
  },
  {
    id: "2",
    title: "Tree-VisualizerAI",
    description: "AI-powered visualization tool for tree data structures and algorithms.",
    techStack: ["JavaScript", "AI", "Visualization"],
    thumbnailUrl: "/assets/tree-visualizer.jpg",
    githubUrl: "https://github.com/DPanvish/Tree-VisualizerAI",
    liveUrl: "http://16.16.211.73/"
  },
  {
    id: "3",
    title: "HQC-Securechain",
    description: "Secure blockchain-based solution for data integrity and healthcare chains.",
    techStack: ["JavaScript", "Blockchain", "Security"],
    thumbnailUrl: "/assets/securechain.jpg",
    githubUrl: "https://github.com/DPanvish/HQC-Securechain",
  },
  {
    id: "4",
    title: "Resume-Analyzer",
    description: "Smart tool to parse and analyze resumes for ATS optimization and feedback.",
    techStack: ["JavaScript", "React", "Parsing API"],
    thumbnailUrl: "/assets/resume-analyzer.jpg",
    githubUrl: "https://github.com/DPanvish/Resume-Analyzer",
    liveUrl: "https://resumlyzer.netlify.app/"
  }
];
