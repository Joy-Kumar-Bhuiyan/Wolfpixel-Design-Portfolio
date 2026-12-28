import Hero from "../components/Home/Hero";
import Projects from "../components/Home/Projects";
import About from "../components/Home/About";
import Contact from "../components/Home/Contact";
import Achievements from "../components/Home/Achievements";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Achievements />
      <About />
      <Contact />
    </>
  );
}
