import Hero from "../components/Home/Hero";
import Motion from "../components/Home/Motion";
import Projects from "../components/Home/Projects";
import About from "../components/Home/About";
import Contact from "../components/Home/Contact";
import Publication from "../components/Home/Publication";
import Achievements from "../components/Home/Achievements";

export default function Home() {
  return (
    <>
      <Motion />
      <Hero />
      <Projects />
      <Achievements />
      <Publication />
      <About />
      <Contact />
    </>
  );
}
