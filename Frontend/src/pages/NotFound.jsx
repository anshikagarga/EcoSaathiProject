import PlaceholderPage from './PlaceholderPage';

const NotFound = () => {
  return (
    <PlaceholderPage
      eyebrow="404 – PAGE NOT FOUND"
      title="This Trail Leads Off the Map"
      description="The page you are looking for does not exist or may have moved. Head back to the EcoSaathi home garden to continue exploring."
      primaryAction={{ label: 'Return to Home', to: '/' }}
      secondaryAction={{ label: 'Explore Nature', to: '/explore-nature' }}
    />
  );
};

export default NotFound;

