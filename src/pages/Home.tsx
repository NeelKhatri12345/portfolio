import { ProfileIntro } from '../components/sections/ProfileIntro';
import { Skills } from '../components/sections/Skills';
import { Education } from '../components/sections/Education';
import { Exploring } from '../components/sections/Exploring';
import { Contact } from '../components/sections/Contact';
import { homeMeta } from '../lib/seo';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Home() {
  useDocumentMeta(homeMeta);

  return (
    <>
      <ProfileIntro />
      <Skills />
      <Education />
      <Exploring />
      <Contact />
    </>
  );
}
