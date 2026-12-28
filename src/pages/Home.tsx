import Hero from "../components/Home/Hero";
import Motion from "../components/Home/Motion";
import About from "../components/Home/About";
import Skills from "../components/Home/Skills";
import Projects from "../components/Home/Projects";
import Achievements from "../components/Home/Achievements";
import Publication from "../components/Home/Publication";
import Timeline from "../components/Home/Timeline";
import Contact from "../components/Home/Contact";
export default function Home() {
  return (
    <>
      <Motion />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Publication />
      <Timeline />
      <Contact />
    </>
  );
}
