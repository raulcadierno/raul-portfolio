import React from "react";

const Contact: React.FC = () => {
  return (
    <section id="contact" className="h-fit bg-transparent text-white p-8 scroll-mt-16">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <p className="mb-4">You can contact me through <a href="mailto:cadiernoraul@gmail.com" className="text-blue-500 hover:underline">cadiernoraul@gmail.com</a></p>
        <div className="flex justify-center gap-4">
          <a href="https://github.com/raulcadierno" target="_blank" className="text-white hover:text-black">GitHub</a>
          <a href="https://www.linkedin.com/in/raul-cadierno-developer/" target="_blank" className="text-white hover:text-amber-500">LinkedIn</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;