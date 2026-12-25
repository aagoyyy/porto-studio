import { useEffect } from "react";
import Navbar from "../components/Navbar";
import { getMeta } from "../lib/meta";
import About from "../sections/About";
import Compare from "../sections/Compare";
import Contact from "../sections/Contact";
import Hero from "../sections/Hero";
import Process from "../sections/Process";
import Work from "../sections/Work";

function Home() {
  useEffect(() => {
    document.title = getMeta("/").title;
  }, []);

  return (
    <main>
      <Navbar />
      <Hero />
      <Work />
      <Compare />
      <Process />
      <About />
      <Contact />
    </main>
  );
}

export default Home;
