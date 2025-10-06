import React from "react";
import profilePic from "../assets/me.jpeg";

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="min-h-auto flex items-center justify-center p-8 scroll-mt-16"
    >
      <div className="max-w-3xl w-full mx-auto text-left text-white">
        <h2 className="text-3xl font-bold mb-8">✱ About me</h2>

        <div className="flex flex-col-reverse md:flex-row items-center gap-8">
          <p className="flex-1 text-gray-300 leading-relaxed">
            I am a <strong className="text-amber-400">Java developer</strong>  with 3 years of experience in backend development, 
            specializing in creating efficient and scalable solutions. 
            Currently, I am expanding my skills in frontend development with React, 
            which opens up new opportunities and allows me to tackle more comprehensive and versatile projects.

            <br /><br />

            I consider myself a friendly and cooperative person who enjoys teamwork 
            and the exchange of ideas to achieve common goals. 
            I highly value collaboration and always strive to contribute constructively.

            <br /><br />

            Experienced traveler, with only one target: try food from all over the world.
            <br />I also enjoy spending time with friends and family, and I really value those moments.
            <br />I used to be a scout before moving to the Netherlands.
            <br />Coffee lover ☕️
          </p>

          {/* Imagen */}
          <img
            src={profilePic}
            alt="Joseadora"
            className="w-44 md:w-56 lg:w-64 rounded-2xl object-cover mb-6 md:mb-0"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
