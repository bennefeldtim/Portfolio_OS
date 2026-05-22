import {Navbar, Welcome, Dock} from "#components";
import { Contact, Finder, Gallery, Safari, Terminal, Trash } from "#windows";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
      <Navbar />
      <Welcome />
      <Dock />
      <Terminal />
      <Safari />
      <Contact />
      <Gallery />
      <Finder />
      <Trash />
    </main>
  );
};

export default App