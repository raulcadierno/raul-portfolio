import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProfesionalExp from "./components/ProfesionalExp";
import ShortDesc from "./components/ShortDesc";
import Education from "./components/Education";

function App() {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-gradient-to-br from-gray-950 to-gray-800 via-85%">
      <Header />
      <main>
        <ShortDesc />
        <ProfesionalExp/>
        <Education/>
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
