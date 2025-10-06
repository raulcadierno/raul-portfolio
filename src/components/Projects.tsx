import React from "react";
import { projects } from "../data/projects";

const Projects: React.FC = () => {
  return (
    <section id="projects" className="min-h-auto flex items-center justify-center p-8 scroll-mt-16">
      <div className="max-w-3xl w-full text-left mx-auto text-white">
        <h2 className="text-3xl font-bold text-left mb-8">🪏 Projects</h2>
        <div className="flex flex-col gap-6">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.available ? project.link : undefined}
              target={project.available ? "_blank" : undefined}
              rel={project.available ? "noopener noreferrer" : undefined}
              className={`block w-full p-4 rounded shadow border-2 transition border-transparent
                ${project.available
                  ? "hover:shadow-lg hover:border-amber-400 active:border-green-400"
                  : "hover:border-red-300 hover:cursor-not-allowed active:border-red-600"}
              `}
            >
              <h3 className="text-2xl font-semibold text-amber-400 mb-2">{project.title}</h3>
              <p className="mb-2">{project.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
