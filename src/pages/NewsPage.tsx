import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Calendar, X } from 'lucide-react';
import { usePageMeta, useSite } from '../context/SiteContext';

export function NewsPage() {
  const { catalog } = useSite();
  const news = catalog.news;

  usePageMeta(
    'News, Important Notices & Upcoming Events | ICAN Uganda',
    'Stay updated with official school notices, term dates, rehabilitation camp announcements, and inclusive academic milestones from ICAN.'
  );

  const categories = ['All', ...Array.from(new Set(news.map((n) => n.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openArticle, setOpenArticle] = useState<(typeof news)[number] | null>(null);

  const visibleNews =
    selectedCategory === 'All' ? news : news.filter((n) => n.category === selectedCategory);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Module 08 • Official Notices &amp; Updates</span>
          <h1>News &amp; Announcements</h1>
          <p>
            Official updates on admissions intakes, national examination milestones, paediatric
            rehabilitation camps, and community family-strengthening initiatives.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Filter announcements">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                id={`news-filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className={`filter-chip${selectedCategory === cat ? ' active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {visibleNews.map((item) => (
              <article key={item.id} className="surface-card">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                      flexWrap: 'wrap',
                      marginBottom: '12px',
                    }}
                  >
                    <span className={`tag ${item.urgent ? 'tag-crimson' : 'tag-green'}`}>
                      {item.urgent && <Bell size={12} />}
                      <span>{item.category}</span>
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '0.82rem',
                        color: 'var(--ink-500)',
                        fontWeight: 600,
                      }}
                    >
                      <Calendar size={13} />
                      <span>{item.date}</span>
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p style={{ fontSize: '0.94rem' }}>{item.summary}</p>
                </div>

                <div style={{ marginTop: '14px' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    id={`read-news-${item.id}`}
                    onClick={() => setOpenArticle(item)}
                  >
                    <span>Read Full Notice</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Modal */}
      {openArticle && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenArticle(null);
          }}
        >
          <div className="modal-dialog">
            <div className="modal-header">
              <div>
                <span className={`tag ${openArticle.urgent ? 'tag-crimson' : 'tag-green'}`}>
                  {openArticle.category} • {openArticle.date}
                </span>
                <h2 id="news-modal-title" style={{ marginTop: '10px', marginBottom: 0 }}>
                  {openArticle.title}
                </h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                id="close-news-modal-btn"
                aria-label="Close announcement"
                onClick={() => setOpenArticle(null)}
              >
                <X size={18} />
              </button>
            </div>
            <p style={{ fontWeight: 600, color: 'var(--ink-900)' }}>{openArticle.summary}</p>
            <p>{openArticle.body}</p>
            <div
              style={{
                marginTop: '22px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <Link
                to="/admissions"
                onClick={() => setOpenArticle(null)}
                className="btn btn-primary btn-sm"
                id="news-modal-admissions-btn"
              >
                Go to Admissions
              </Link>
              <Link
                to="/contact"
                onClick={() => setOpenArticle(null)}
                className="btn btn-outline btn-sm"
                id="news-modal-contact-btn"
              >
                Contact Administration
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
