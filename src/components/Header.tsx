import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // iconos (npm install lucide-react)

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black/60 text-white p-4 fixed w-full top-0 shadow-md z-50 backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo / Nombre */}
        <h2 className="text-xl font-bold">Raúl Cadierno Fraile</h2>

        {/* Botón hamburguesa en móvil */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Menú Desktop */}
        <nav className="hidden md:block">
          <ul className="flex gap-6">
            <li>
              <a href="#experience" className="transition duration-200 text-gray-400 hover:text-amber-400" >Experience</a>
            </li>
            <li>
              <a href="#education" className="transition duration-200 text-gray-400 hover:text-amber-400">Education</a>
            </li>
            <li>
              <a href="#projects" className="transition duration-200 text-gray-400 hover:text-amber-400">Projects</a>
            </li>
            <li>
              <a href="#skills" className="transition duration-200 text-gray-400 hover:text-amber-400">Skills</a>
            </li>
            <li>
              <a href="#about" className="transition duration-200 text-gray-400 hover:text-amber-400">About me</a>
            </li>
            <li>
              <a href="#contact" className="transition duration-200 text-gray-400 hover:text-amber-400">Contact me</a>
            </li>
          </ul>
        </nav>
      </div>

      {/* Menú móvil desplegable */}
      {isOpen && (
        <nav className="md:hidden bg-black/90 mt-4 rounded-lg shadow-lg">
          <ul className="flex flex-col items-center gap-4 p-6">
            <li>
              <a href="#experience" className="block text-gray-300 hover:text-amber-400" onClick={() => setIsOpen(false)}>Experience</a>
            </li>
            <li>
              <a href="#education" className="block text-gray-300 hover:text-amber-400" onClick={() => setIsOpen(false)}>Education</a>
            </li>
            <li>
              <a href="#projects" className="block text-gray-300 hover:text-amber-400" onClick={() => setIsOpen(false)}>Projects</a>
            </li>
            <li>
              <a href="#skills" className="block text-gray-300 hover:text-amber-400" onClick={() => setIsOpen(false)}>Skills</a>
            </li>
            <li>
              <a href="#about" className="block text-gray-300 hover:text-amber-400" onClick={() => setIsOpen(false)}>About me</a>
            </li>
            <li>
              <a href="#contact" className="block text-gray-300 hover:text-amber-400" onClick={() => setIsOpen(false)}>Contact me</a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Header;
