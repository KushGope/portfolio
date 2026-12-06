"use client";

import ProjectCard from "../../cards/ProjectCard";
import projects from "../../../data/projects";
import SectionHeading from "../../ui/SectionHeading";

export default function Projects() {
  return (
    <section id="projects" className="flex flex-col gap-8 py-20  sm:gap-10">
      <div className="mx-auto w-full max-w-7xl px-6">
        <SectionHeading
          className="mx-auto max-w-3xl"
          title="Things I've Built"
          // subtitle="A selection of projects showcasing our creativity."
          alignment="center"
        />
      </div>

      <div className="flex flex-col">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex min-h-[60vh] items-center justify-center px-6 "
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              tags={project.tags}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
              className="min-h-80 w-full max-w-md"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
