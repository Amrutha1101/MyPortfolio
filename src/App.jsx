import Hero from "./sections/Hero";
import Navbar from "./sections/Navbar";
import About from "./sections/About";
import Projects from "./sections/Projects";
import WorkExperience from "./sections/Experience";
const App = () => {
  return (
    <div>
      <Navbar 
      />,
      <Hero />
      <About />
      <Projects/>
      <WorkExperience/>
      {/* <Contact/> */}
    </div>
  );
};

export default App;
