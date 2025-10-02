import React from "react";

const Skills: React.FC = () => {
  return (
    <section id="skills" className="min-h-auto flex items-center justify-center p-8 scroll-mt-16">
      <div className="max-w-3xl w-full text-left mx-auto text-white">
        <h2 className="text-3xl font-bold mb-6">💻 Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
            <span key="java" className="px-4 py-2 bg-orange-500 text-white rounded-full font-semibold">Java</span>
            <span key="spring" className="px-4 py-2 bg-green-500 text-white rounded-full font-semibold">Spring</span>
            <span key="sql" className="px-4 py-2 bg-gray-500 text-white rounded-full font-semibold">SQL</span>
            <span key="js" className="px-4 py-2 bg-yellow-500 text-white rounded-full font-semibold">JavaScript</span>
            <span key="ts" className="px-4 py-2 bg-blue-600 text-white rounded-full font-semibold">TypeScript</span>
            <span key="react" className="px-4 py-2 bg-blue-400 text-white rounded-full font-semibold">React</span>
        </div>
      </div>
    </section>
  );
};

export default Skills;
