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

        {/* Layout responsivo */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-8">
          {/* Texto */}
          <p className="flex-1 text-gray-300 leading-relaxed">
            Cupidatat aliquip veniam qui proident deserunt minim. Veniam
            consequat mollit adipisicing dolor incididunt tempor cillum. Duis
            ullamco id reprehenderit culpa commodo. Excepteur excepteur do do
            Lorem dolor id sit officia. Ea consequat officia nisi id officia
            laboris duis exercitation est ex elit fugiat reprehenderit. Fugiat
            magna deserunt cupidatat cupidatat occaecat. Minim laborum mollit
            laboris elit nisi esse velit occaecat mollit cillum velit excepteur.
            <br />
            <br />
            Ipsum sint reprehenderit eiusmod fugiat Lorem exercitation quis
            consequat culpa ex do et nisi anim. Ad cillum dolore consectetur
            deserunt exercitation ex magna enim pariatur ex nostrud laboris
            amet. Ea esse in elit culpa voluptate deserunt adipisicing tempor
            qui dolore mollit esse magna. Adipisicing excepteur officia commodo
            duis non dolore proident cupidatat deserunt.
          </p>

          {/* Imagen */}
          <img src={profilePic} alt="Joseadora" className="w-full max-w-xs md:max-w-sm lg:max-w-md rounded-2xl object-cover mb-6 md:mb-0"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
