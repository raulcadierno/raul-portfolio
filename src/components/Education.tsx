import React from "react";
import { education } from "../data/education";

const Education: React.FC = () => {
  return (
    <section id="education" className="min-h-auto flex justify-center p-8 scroll-mt-16">
        <div className="mx-auto text-white max-w-3xl w-full text-left">
            <h2 className="text-3xl font-bold text-left mb-8">📗 Education</h2>
            <div className="relative pl-6">
            
            {education.map((project, index) => (
               
                <div key={index} className="mb-10 ml-4 relative">

                    {/* Card con contenido */}
                    <div className="p-4 rounded-2xl shadow transition border border-transparent">
                        <h3 className="text-2xl text-amber-300 font-semibold mb-2">
                        {project.title}
                        </h3>
                        <p className="text-xl mb-2">{project.institution}</p>
                        <p className="text-gray-400 mb-2">{project.dates}</p>
                        
                    </div>
                </div>
            ))}
            </div>
        </div>
    </section>

  );
};

export default Education;