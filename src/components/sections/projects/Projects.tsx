"use client";

import ProjectCard from "../../cards/ProjectCard";
import projects from "../../../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="flex flex-col gap-12 py-20">
      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex min-h-[80vh] items-center justify-center px-6 "
          >
            <ProjectCard
              number={project.number}
              title={project.title}
              description={project.description}
              tags={project.tags}
              category={project.category}
              //   delay={0.2}
              className="min-h-80 w-full max-w-md"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
