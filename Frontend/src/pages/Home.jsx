import Hero from '../components/sections/Hero';
import Mission from '../components/sections/Mission';
import HowItWorks from '../components/sections/HowItWorks';
import DailyHabits from '../components/sections/DailyHabits';
import Community from '../components/sections/Community';
import NatureMotion from '../components/nature/NatureMotion';

const Home = () => {
  return (
    <>
      <NatureMotion preset="home" />
      <Hero />
      <Mission />
      <HowItWorks />
      <DailyHabits />
      <Community />
    </>
  );
};

export default Home;

