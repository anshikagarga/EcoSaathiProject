
import { Share2, Users, Sprout } from 'lucide-react';
import Card from '../ui/Card';
import SectionHeader from '../ui/SectionHeader';
import NatureMotion from '../nature/NatureMotion';
import './Community.css';

const COMMUNITY_FEATURES = [
  {
    number: '01',
    title: 'Share Your Impact',
    description: 'Share your sustainable actions and inspire others.',
    Icon: Share2,
  },
  {
    number: '02',
    title: 'Grow Together',
    description: 'Connect with people who care about the environment.',
    Icon: Users,
  },
  {
    number: '03',
    title: 'Create Change',
    description: 'Turn individual efforts into collective environmental impact.',
    Icon: Sprout,
  },
];

const Community = () => {
  return (
    <>
      <NatureMotion preset="community" />

      <section
        id="community"
        className="community-section"
        aria-labelledby="community-heading"
      >
        <div className="community-container">
          <div className="community-content">
            <SectionHeader
              align="left"
              subtitle="OUR COMMUNITY"
              title="Together, We Can Make a Difference."
              description="Join a growing community of people taking small steps towards a cleaner, greener and more sustainable future."
            />

            <div className="community-features">
              {COMMUNITY_FEATURES.map(
                ({ number, title, description, Icon }) => (
                  <Card
                    key={title}
                    hoverable
                    padding="md"
                    className="community-card"
                  >
                    <div className="community-icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={2} />
                    </div>

                    <div className="community-card-body">
                      <div className="community-card-title-row">
                        <h3>{title}</h3>
                        <span className="community-number">{number}</span>
                      </div>
                      <p>{description}</p>
                    </div>
                  </Card>
                )
              )}
            </div>
          </div>

          <div className="community-visual">
            <div className="community-image-frame">
              <img
                src="/images/CommunityImage.jpg"
                alt="EcoSaathi community members collaborating for a greener environment"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Community;
