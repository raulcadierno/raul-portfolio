import React from "react";
import profilePic from "../assets/profile.jpeg";

const ShortDesc: React.FC = () => {
  return (
    <section id="shortDesc" className="min-h-auto flex items-center justify-center p-8 scroll-mt-16">
      <div className="pt-12 pb-8 max-w-3xl text-white flex flex-col md:flex-row items-center md:items-start">
      <img src={profilePic} alt="Joseadora" className="w-32 h-32 md:w-40 md:h-40 rounded-full mb-4 md:mb-0 md:mr-8" />
      <div className="flex flex-col items-center md:items-start text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Hello, I am Raul</h2>
        <p className="text-base md:text-xl">
        +3 years of experience.{" "}
        <strong className="text-amber-400">Software Developer based in Amsterdam 🇳🇱 </strong>
        <br />
        Specialized in Java development <br />
        Looking for new opportunities to work!
        </p>
      </div>
      </div>
    </section>
  );
};

export default ShortDesc;