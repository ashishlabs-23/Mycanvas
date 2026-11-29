import { MotionPreferenceProvider } from "./context/MotionPreference";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Journey } from "./components/Journey";
import { Work } from "./components/Work";
import { Skills } from "./components/Skills";
import { Education } from "./components/Education";
import { Beyond } from "./components/Beyond";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <MotionPreferenceProvider>
      <a href="#main" className="skipLink">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Journey />
        <Work />
        <Skills />
        <Education />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </MotionPreferenceProvider>
  );
}
