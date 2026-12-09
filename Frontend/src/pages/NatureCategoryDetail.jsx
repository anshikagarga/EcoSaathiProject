import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sprout,
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import NatureMotion from '../components/nature/NatureMotion';
import { getCategoryBySlug, NATURE_CATEGORIES } from '../data/natureCategories';
import { useNatureFavourites } from '../hooks/useNatureFavourites';
import './NatureCategoryDetail.css';

const NatureCategoryDetail = () => {
  const { slug } = useParams();
  const category = getCategoryBySlug(slug);
  const { isFavourite, toggleFavourite } = useNatureFavourites();
  const [imgError, setImgError] = useState(false);

  if (!category) {
    return (
      <div className="nature-detail-not-found container">
        <Card padding="lg" className="nature-detail-missing-card">
          <Badge variant="warning">CATEGORY NOT FOUND</Badge>
          <h1>We couldn’t find that nature category</h1>
          <p>
            The ecosystem you’re looking for may have moved or the URL may be
            incorrect.
          </p>
          <Link to="/explore-nature">
            <Button variant="primary">Back to Explore Nature</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const saved = isFavourite(category.slug);
  const relatedCategories = category.relatedSlugs
    .map((relSlug) => NATURE_CATEGORIES.find((item) => item.slug === relSlug))
    .filter(Boolean);

  return (
    <article className="nature-detail-page">
      <NatureMotion preset={category.slug} />
      {/* Top Hero */}
      <header className={`nature-detail-hero nature-detail-hero--${category.theme}`}>
        <div className="container nature-detail-hero-inner">
          <Link to="/explore-nature" className="nature-detail-back">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Explore Nature</span>
          </Link>

          <div className="nature-detail-hero-grid">
            <div className="nature-detail-hero-copy">
              <Badge variant="success">{category.group}</Badge>
              <h1>{category.title}</h1>
              <p className="nature-detail-tagline">{category.tagline}</p>
              <p className="nature-detail-overview">{category.description}</p>

              <div className="nature-detail-actions">
                <Button
                  variant={saved ? 'secondary' : 'outline'}
                  onClick={() => toggleFavourite(category.slug)}
                  aria-pressed={saved}
                >
                  <Heart
                    size={16}
                    fill={saved ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>{saved ? 'Saved to Favourites' : 'Save to Favourites'}</span>
                </Button>

                <Link to="/daily-habits">
                  <Button variant="primary">Practice Daily Habits</Button>
                </Link>
              </div>
            </div>

            <div className="nature-detail-media">
              {imgError ? (
                <div className="nature-detail-media-fallback" aria-hidden="true">
                  <span>{category.title}</span>
                </div>
              ) : (
                <img
                  src={category.image}
                  alt={category.title}
                  onError={() => setImgError(true)}
                />
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container nature-detail-body">
        <div className="nature-detail-grid">
          <Card padding="lg" className="nature-detail-section">
            <div className="nature-detail-section-head">
              <Leaf size={20} aria-hidden="true" />
              <h2>Ecological Importance</h2>
            </div>
            <p>{category.ecologicalImportance}</p>
          </Card>

          <Card padding="lg" className="nature-detail-section">
            <div className="nature-detail-section-head">
              <Sprout size={20} aria-hidden="true" />
              <h2>Benefits to Humans &amp; Environment</h2>
            </div>
            <p>{category.humanBenefits}</p>
          </Card>

          <Card padding="lg" className="nature-detail-section">
            <div className="nature-detail-section-head">
              <AlertTriangle size={20} aria-hidden="true" />
              <h2>Threats &amp; Environmental Challenges</h2>
            </div>
            <ul className="nature-detail-list">
              {category.challenges.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>

          <Card padding="lg" className="nature-detail-section">
            <div className="nature-detail-section-head">
              <ShieldCheck size={20} aria-hidden="true" />
              <h2>Conservation &amp; Protection Tips</h2>
            </div>
            <ul className="nature-detail-list">
              {category.conservationTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Interesting Facts */}
        <Card padding="lg" className="nature-detail-facts">
          <div className="nature-detail-section-head">
            <Sparkles size={20} aria-hidden="true" />
            <h2>Did You Know?</h2>
          </div>
          <ul className="nature-detail-list">
            {category.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </Card>

        {/* Related Categories */}
        {relatedCategories.length > 0 && (
          <section className="nature-detail-related" aria-labelledby="related-heading">
            <h2 id="related-heading">Related Nature Categories</h2>
            <div className="nature-detail-related-grid">
              {relatedCategories.map((rel) => (
                <Card key={rel.slug} hoverable padding="md" className="nature-related-card">
                  <Badge variant="neutral">{rel.group}</Badge>
                  <h3>{rel.title}</h3>
                  <p>{rel.tagline}</p>
                  <Link to={`/explore-nature/${rel.slug}`} className="nature-related-link">
                    <span>Explore {rel.title}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};

export default NatureCategoryDetail;
