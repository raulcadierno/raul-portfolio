import React from "react";
import { projects } from "../data/projects";

const Projects: React.FC = () => {
  return (
    <section id="projects" className="min-h-auto flex items-center justify-center p-8 scroll-mt-16">
      <div className="max-w-3xl w-full text-left mx-auto text-white">
        <h2 className="text-3xl font-bold text-left mb-8">🪏 Projects</h2>
        <div className="flex flex-col gap-6">
          {projects.map((project, index) => (
            <div key={index} className="w-full p-4 rounded shadow hover:shadow-lg border-0 border-amber-400 hover:border-2 transition">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="mb-2">{project.description}</p>
              <a href={project.link} target="_blank" className="text-blue-500 hover:underline">Ver proyecto</a>
              <div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
