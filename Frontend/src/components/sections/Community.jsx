
import {
  Share2,
  Users,
  Sprout,
  Leaf,
  Heart,
  Sparkles,
} from 'lucide-react';

import Card from '../ui/Card';
import SectionHeader from '../ui/SectionHeader';
import NatureMotion from '../nature/NatureMotion';

import './Community.css';

const COMMUNITY_FEATURES = [
  {
    number: '01',
    title: 'Share Your Impact',
    description:
      'Share your sustainable actions and inspire others to make a positive difference.',
    Icon: Share2,
    theme: 'impact',
  },
  {
    number: '02',
    title: 'Grow Together',
    description:
      'Connect with like-minded people who care about nature and a sustainable future.',
    Icon: Users,
    theme: 'together',
  },
  {
    number: '03',
    title: 'Create Change',
    description:
      'Turn small individual efforts into meaningful collective environmental impact.',
    Icon: Sprout,
    theme: 'change',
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
        {/* Decorative Background */}
        <div className="community-decoration" aria-hidden="true">
          <span className="community-orb community-orb-one" />
          <span className="community-orb community-orb-two" />
          <span className="community-orb community-orb-three" />

          <Leaf className="community-bg-leaf leaf-one" />
          <Leaf className="community-bg-leaf leaf-two" />
          <Sprout className="community-bg-leaf leaf-three" />
        </div>

        <div className="community-container">

          {/* LEFT CONTENT */}
          <div className="community-content">

            <div className="community-heading">
              <SectionHeader
                align="left"
                subtitle="OUR COMMUNITY"
                title="Together, We Can Make a Difference."
                description="Join a growing community of people taking small steps towards a cleaner, greener and more sustainable future."
              />
            </div>

            {/* Feature Cards */}
            <div className="community-features">
              {COMMUNITY_FEATURES.map(
                ({ number, title, description, Icon, theme }, index) => (
                  <Card
                    key={title}
                    hoverable
                    padding="md"
                    className={`community-card community-card-${theme}`}
                  >
                    <div className="community-card-inner">

                      <div className="community-icon-wrapper">
                        <div className="community-icon">
                          <Icon size={23} strokeWidth={1.9} />
                        </div>

                        <span className="community-icon-glow" />
                      </div>

                      <div className="community-card-body">

                        <div className="community-card-title-row">
                          <h3>{title}</h3>

                          <span className="community-number">
                            {number}
                          </span>
                        </div>

                        <p>{description}</p>
                      </div>

                      <div
                        className="community-card-decoration"
                        aria-hidden="true"
                      >
                        <Sparkles size={18} />
                      </div>

                    </div>
                  </Card>
                )
              )}
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="community-visual">

            <div className="community-visual-decoration">
              <span className="visual-circle visual-circle-one" />
              <span className="visual-circle visual-circle-two" />
            </div>

            <div className="community-image-frame">

              <img
                src="/images/CommunityImage.jpg"
                alt="EcoSaathi community members collaborating for a greener environment"
                loading="lazy"
              />

              <div className="community-image-overlay" />

              {/* Floating Top Badge */}
              <div className="community-floating-badge community-badge-top">
                <span className="badge-icon">
                  <Leaf size={17} />
                </span>

                <div>
                  <strong>Growing Together</strong>
                  <span>One step at a time</span>
                </div>
              </div>

              {/* Floating Bottom Badge */}
              <div className="community-floating-badge community-badge-bottom">
                <div className="community-heart-icon">
                  <Heart size={17} fill="currentColor" />
                </div>

                <div>
                  <strong>Small Actions</strong>
                  <span>Meaningful Change</span>
                </div>
              </div>

              {/* Decorative Leaf */}
              <Leaf
                className="community-image-leaf"
                size={46}
                aria-hidden="true"
              />

            </div>

            <div className="community-visual-caption">
              <span className="caption-line" />
              <p>Better together. Greener forever.</p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Community;
