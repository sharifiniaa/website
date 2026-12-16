import AboutMe from './About';
import Contact from './Contact';
import Introduce from './introduce';
import Resume from './Resume';
import TechStack from './TechStack';

const HomePage = () => {
  return (
    <>
      <Introduce />
      <AboutMe />
      <Resume />
      <TechStack />
      <Contact />
    </>
  );
};

export default HomePage;
