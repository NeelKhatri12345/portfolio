import { Hero } from '../components/hero/Hero';
import { FeaturedProjects } from '../components/sections/FeaturedProjects';
import { About } from '../components/sections/About';
import { Experience } from '../components/sections/Experience';
import { Certifications } from '../components/sections/Certifications';
import { Education } from '../components/sections/Education';
import { Exploring } from '../components/sections/Exploring';
import { Contact } from '../components/sections/Contact';
import { homeMeta } from '../lib/seo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Home() {
  useDocumentMeta(homeMeta);

  return (
    <>
      <Hero />
      <FeaturedProjects />
      <About />
      {/* Grouped so the "Experience" nav item stays active across these sections. */}
      <div id="experience" tabIndex={-1} className="scroll-mt-20 focus:outline-none">
        <Experience />
        <Certifications />
        <Education />
        <Exploring />
      </div>
      <Contact />
    </>
  );
}
