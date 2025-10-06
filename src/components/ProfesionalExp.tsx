import React from "react";
import { experiences } from "../data/experiences";

const ProfesionalExp: React.FC = () => {
  return (
    <section id="experience" className="min-h-auto flex items-center justify-center p-8 scroll-mt-16">
        <div className="mx-auto text-white max-w-3xl w-full text-left">
            <h2 className="text-3xl font-bold text-left mb-8">💼 Professional Experience</h2>

            {/* Timeline wrapper con línea */}
            <div className="relative border-l border-gray-700 pl-6">
            {experiences.map((project, index) => (
               
                <div key={index} className="mb-10 ml-4 relative">
                {/* Punto amarillo */}
                <span className="absolute -left-[48px] top-6 flex items-center justify-center w-4 h-4 bg-amber-400 rounded-full"></span>

                {/* Card con contenido */}
                <div className="p-4 rounded-2xl shadow transition border border-transparent">
                    <h3 className="text-2xl text-amber-300 font-semibold mb-2">
                    {project.title}
                    </h3>
                    <p className="text-xl mb-2">{project.company}</p>
                    <p className="text-gray-400 mb-2">{project.dates}</p>
                    
                    <ul className="list-disc pl-5 space-y-1">
                      {project.desc.split("\n").map((line, i) => (
                        <li key={i} className="text-sm leading-relaxed">
                          {line.trim()}
                        </li>
                      ))}
                    </ul>
                </div>
                </div>
            ))}
            </div>
        </div>
    </section>

  );
};

export default ProfesionalExp;