import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Heart, Search, Sparkles, X } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SectionHeader from '../components/ui/SectionHeader';
import NatureMotion from '../components/nature/NatureMotion';
import {
  NATURE_CATEGORIES,
  NATURE_CATEGORY_GROUPS,
} from '../data/natureCategories';
import { useNatureFavourites } from '../hooks/useNatureFavourites';
import './ExploreNature.css';

const ExploreNature = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [failedImages, setFailedImages] = useState({});
  const { favourites, isFavourite, toggleFavourite } = useNatureFavourites();

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return NATURE_CATEGORIES.filter((category) => {
      const matchesGroup =
        selectedGroup === 'All' ||
        (selectedGroup === 'Favourites'
          ? favourites.includes(category.slug)
          : category.group === selectedGroup);

      if (!matchesGroup) return false;
      if (!query) return true;

      return (
        category.title.toLowerCase().includes(query) ||
        category.tagline.toLowerCase().includes(query) ||
        category.description.toLowerCase().includes(query) ||
        category.group.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, selectedGroup, favourites]);

  const hasActiveFilters = searchQuery.trim() !== '' || selectedGroup !== 'All';

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedGroup('All');
  };

  const handleImageError = (slug) => {
    setFailedImages((prev) => ({ ...prev, [slug]: true }));
  };

  return (
    <div className="explore-page">
      <NatureMotion preset="explore" />
      {/* Immersive Hero */}
      <section className="explore-hero" aria-labelledby="explore-hero-heading">
        <div className="explore-hero-inner">
          <Badge variant="success" className="explore-hero-badge">
            <Compass size={14} aria-hidden="true" />
            EXPLORE NATURE &amp; ECOSYSTEMS
          </Badge>

          <h1 id="explore-hero-heading">
            Discover the Living Systems That Sustain <span>Our Planet.</span>
          </h1>

          <p className="explore-hero-subtitle">
            Journey across mountains, rivers, forests, oceans, and local biodiversity.
            Learn how every ecosystem works, why it matters, and how everyday habits help
            protect it.
          </p>

          <div className="explore-hero-actions">
            <a href="#explore-catalog" className="explore-hero-cta">
              <Button variant="primary" size="lg">
                Browse Ecosystems
              </Button>
            </a>
            <Link to="/daily-habits">
              <Button variant="outline" size="lg">
                Connect to Daily Habits
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Search, Filter & Catalog */}
      <section id="explore-catalog" className="explore-catalog container">
        <SectionHeader
          subtitle="8 NATURE CATEGORIES"
          title="Explore Earth’s Ecosystems"
          description="Search topics, filter by landscape or living world, and bookmark your favourite ecosystems to revisit anytime."
        />

        {/* Search & Filter Controls */}
        <div className="explore-controls" role="search" aria-label="Search nature categories">
          <div className="explore-search-box">
            <Search size={18} className="explore-search-icon" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mountains, rivers, wildlife, conservation..."
              aria-label="Search nature categories"
            />
            {searchQuery && (
              <button
                type="button"
                className="explore-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search text"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="explore-filter-pills" role="group" aria-label="Filter by category group">
            {[...NATURE_CATEGORY_GROUPS, 'Favourites'].map((group) => {
              const isActive = selectedGroup === group;
              const label =
                group === 'Favourites'
                  ? `Favourites (${favourites.length})`
                  : group;

              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  aria-pressed={isActive}
                  className={`explore-filter-pill ${isActive ? 'is-active' : ''}`}
                >
                  {group === 'Favourites' && <Heart size={14} aria-hidden="true" />}
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="explore-results-meta">
          <p>
            Showing <strong>{filteredCategories.length}</strong> of{' '}
            <strong>{NATURE_CATEGORIES.length}</strong> nature categories
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              className="explore-reset-link"
              onClick={handleClearFilters}
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Empty State or Grid */}
        {filteredCategories.length === 0 ? (
          <Card padding="lg" className="explore-empty-state">
            <Sparkles size={32} className="explore-empty-icon" aria-hidden="true" />
            <h3>No matching ecosystems found</h3>
            <p>
              {selectedGroup === 'Favourites'
                ? 'You have not bookmarked any nature categories yet. Tap the heart icon on any card to save it here.'
                : 'Try adjusting your search keywords or clearing your active category filter.'}
            </p>
            <Button variant="secondary" onClick={handleClearFilters}>
              Show All Categories
            </Button>
          </Card>
        ) : (
          <div className="explore-grid">
            {filteredCategories.map((category) => {
              const saved = isFavourite(category.slug);
              const imgFailed = Boolean(failedImages[category.slug]);

              return (
                <Card
                  key={category.slug}
                  hoverable
                  padding="sm"
                  className={`explore-card explore-card--${category.theme}`}
                >
                  <div className="explore-card-media">
                    {imgFailed ? (
                      <div
                        className={`explore-card-fallback explore-card-fallback--${category.theme}`}
                        aria-hidden="true"
                      >
                        <span>{category.title}</span>
                      </div>
                    ) : (
                      <img
                        src={category.image}
                        alt={category.title}
                        loading="lazy"
                        onError={() => handleImageError(category.slug)}
                      />
                    )}

                    <button
                      type="button"
                      className={`explore-fav-btn ${saved ? 'is-saved' : ''}`}
                      onClick={() => toggleFavourite(category.slug)}
                      aria-pressed={saved}
                      aria-label={
                        saved
                          ? `Remove ${category.title} from favourites`
                          : `Save ${category.title} to favourites`
                      }
                    >
                      <Heart
                        size={18}
                        fill={saved ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="explore-card-body">
                    <div className="explore-card-top">
                      <Badge variant="neutral" className={`explore-theme-badge explore-theme-badge--${category.theme}`}>
                        {category.group}
                      </Badge>
                    </div>

                    <h3>{category.title}</h3>
                    <p className="explore-card-tagline">{category.tagline}</p>
                    <p className="explore-card-desc">{category.description}</p>

                    <Link
                      to={`/explore-nature/${category.slug}`}
                      className="explore-card-link"
                    >
                      <span>Explore {category.title}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default ExploreNature;
