import Hero from "@/components/sections/Hero";
import Expertise from "@/components/sections/Expertise";
import Projects from "@/components/sections/Projects";

export default function page() {
  return (
    <>
      <main className="flex-grow flex flex-col">
        <Hero />
        <Expertise />
        <Projects />
      </main>
      
    </>
  );
}
