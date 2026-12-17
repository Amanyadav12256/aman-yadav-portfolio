import Header from "@/components/Header";
import ScrollPortrait from "@/components/ScrollPortrait";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Credentials from "@/components/sections/Credentials";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";

export default function Home() {
  return (
    <>
      <ScrollPortrait />
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}
