import PlaceholderPage from './PlaceholderPage';
import NatureMotion from '../components/nature/NatureMotion';

const Community = () => {
  return (
    <>
      <NatureMotion preset="community" />
      <PlaceholderPage
      eyebrow="OUR COMMUNITY"
      title="EcoSaathi Community"
      description="Connect with neighbors and societies working together toward cleaner, greener surroundings. Full community features will be added in an upcoming stage."
      secondaryAction={{ label: 'Community Highlights', to: '/#community' }}
    />
    </>
  );
};

export default Community;

