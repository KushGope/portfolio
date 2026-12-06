import { Project } from "../types/project";

const projects: Project[] = [
  {
    id: 1,
     title: "Coffee & Chai",
    description:
      "Your café, but running like a perfectly orchestrated system. A full-stack management experience with secure access, seamless ordering, and effortless control over the entire café operation.",
    tags: ["Nextjs","Spring Boot", "Spring Cloud"],
    //  githubUrl: "https://github.com/KushGope/cafe", 
     liveUrl: "https://kushgope.github.io/cafe/"
  },
 
  //  {
  //   id: 2,
  //    title: "Samsung+Salesforce: AI AI AI",
  //   description:
  //     "Giving support tickets a brain of their own. An AI-powered case routing engine that combines Retrieval-Augmented Generation with semantic search to understand context, retrieve relevant knowledge, and intelligently route Salesforce cases.",
  //   tags: ["Kotlin", "RAG", "Vector DB", "OAuth 2.0"],
  //    githubUrl: "https://github.com/KushGope/Salesforce_Org",
  // },
  {
  id: 2,
  title: "Digital School: Kami Sama",
  description:
    "Bringing the school experience online. A responsive digital campus featuring academics, admissions, interactive galleries, and secure authentication, backed by a Spring Boot API for seamless communication between frontend and backend.",
  tags: [
    "React",
    "Spring Boot",
    "Spring Security",
  ],
  // githubUrl: "https://github.com/KushGope/School",
  liveUrl: "https://kushgope.github.io/School/",
},
  // {
  //   id: 4,
  //    title: "B2B Intelligence: Big Big Data",
  //   description:
  //     "Turning a sea of device data into competitive intelligence. A high-performance analytics platform powered by optimized queries, smart caching, and Java Streams to make finding insights feel instantaneous.",
  //   tags: ["Spring Boot", "PostgreSQL", "Redis"],
  // },
];

export default projects;