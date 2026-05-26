import Hero from "@/components/sections/Hero";
import Expertise from "@/components/sections/Expertise";
import Projects from "@/components/sections/Projects";
import Education from "@/components/sections/Education";
import Resume from "@/components/sections/Resume";
import Contact from "@/components/sections/Contact";

export default function page() {
  return (
    <>
      <main className="flex-grow flex flex-col">
        <Hero />
        <Expertise />
        <Projects />
        <Education />
        <Resume />
        <Contact />
      </main>
      
    </>
  );
}
