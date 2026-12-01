import { MotionPreferenceProvider } from "./context/MotionPreference";
import { AppearanceProvider } from "./context/Appearance";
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
import { Cursor } from "./components/Cursor";
import { Marquee } from "./components/Marquee";

export default function App() {
  return (
    <AppearanceProvider>
      <MotionPreferenceProvider>
      <a href="#main" className="skipLink">
        Skip to content
      </a>
      <Cursor />
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Journey />
        <Work />
        <Marquee
          items={[
            "SplitSpace",
            "BTCognitive",
            "Excerpt",
            "React",
            "TypeScript",
            "Next.js",
            "Firebase",
            "Python",
          ]}
        />
        <Skills />
        <Education />
        <Beyond />
        <Contact />
      </main>
      <Footer />
      </MotionPreferenceProvider>
    </AppearanceProvider>
  );
}
