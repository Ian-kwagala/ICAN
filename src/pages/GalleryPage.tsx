import React, { useEffect, useState } from 'react';
import { Pause, Play, SkipForward, X } from 'lucide-react';
import { usePageMeta, useSite } from '../context/SiteContext';

export function GalleryPage() {
  const { catalog } = useSite();
  const photos = catalog.gallery.photos;
  const reels = catalog.gallery.videoStories;

  usePageMeta(
    'Photo & Video Gallery | ICAN Inclusive Schools & Children’s Home',
    'Explore photographs and guided campus story reels showcasing inclusive classrooms, barrier-free facilities, arts, sports, and community outreach at ICAN Uganda.'
  );

  const categories = ['All', ...Array.from(new Set(photos.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxPhoto, setLightboxPhoto] = useState<(typeof photos)[number] | null>(null);

  const [selectedReelIdx, setSelectedReelIdx] = useState(0);
  const [chapterIdx, setChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const currentReel = reels[selectedReelIdx] ?? reels[0];
  const currentChapter = currentReel?.chapters[chapterIdx] ?? currentReel?.chapters[0];

  useEffect(() => {
    setChapterIdx(0);
  }, [selectedReelIdx]);

  useEffect(() => {
    if (!playing || !currentReel) return;
    const timer = setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % currentReel.chapters.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [playing, currentReel]);

  const filteredPhotos =
    activeCategory === 'All' ? photos : photos.filter((p) => p.category === activeCategory);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Module 05 • Campus Life in Pictures &amp; Motion</span>
          <h1>Photo &amp; Video Gallery</h1>
          <p>
            Sample demonstration visuals celebrating barrier-free learning spaces, creative talents,
            and community family strengthening across ICAN&apos;s institutions.
          </p>
        </div>
      </section>

      {/* Guided Campus Video Story Reels */}
      <section className="section section-sand">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Guided Campus Video Stories</span>
            <h2>Interactive Visual Walkthroughs</h2>
            <p>
              Select a campus story reel below to watch an automated chapter walkthrough of our
              inclusive schools and outreach programmes.
            </p>
          </div>

          <div className="filter-bar">
            {reels.map((reel, idx) => (
              <button
                key={reel.id}
                type="button"
                id={`reel-select-${reel.id}`}
                className={`filter-chip${selectedReelIdx === idx ? ' active' : ''}`}
                onClick={() => {
                  setSelectedReelIdx(idx);
                  setPlaying(true);
                }}
              >
                {reel.title} ({reel.duration})
              </button>
            ))}
          </div>

          {currentReel && currentChapter && (
            <div className="story-reel-player" id="campus-story-player">
              <div className="story-reel-stage">
                <img
                  key={`${currentReel.id}-${chapterIdx}`}
                  src={currentChapter.image}
                  alt={currentChapter.heading}
                  className={playing ? 'playing' : ''}
                />
                <div className="story-reel-overlay">
                  <span className="tag tag-gold" style={{ marginBottom: '8px' }}>
                    Chapter {chapterIdx + 1} of {currentReel.chapters.length}
                  </span>
                  <h3>{currentChapter.heading}</h3>
                  <p>{currentChapter.caption}</p>
                </div>
              </div>

              <div className="story-reel-controls">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    type="button"
                    className="btn btn-gold btn-sm"
                    id="reel-play-pause-btn"
                    onClick={() => setPlaying((p) => !p)}
                  >
                    {playing ? <Pause size={15} /> : <Play size={15} />}
                    <span>{playing ? 'Pause Story' : 'Play Story'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    id="reel-next-chapter-btn"
                    onClick={() =>
                      setChapterIdx((prev) => (prev + 1) % currentReel.chapters.length)
                    }
                  >
                    <SkipForward size={15} />
                    <span>Next Scene</span>
                  </button>
                </div>

                <div className="story-dots" role="tablist" aria-label="Story Chapters">
                  {currentReel.chapters.map((ch, idx) => (
                    <button
                      key={ch.heading}
                      type="button"
                      aria-label={`Jump to ${ch.heading}`}
                      id={`reel-dot-${idx}`}
                      className={`story-dot${chapterIdx === idx ? ' active' : ''}`}
                      onClick={() => setChapterIdx(idx)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Filterable Photo Gallery */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Photographs</span>
            <h2>Classrooms, Facilities &amp; Community Moments</h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter gallery photos">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                id={`gallery-filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className={`filter-chip${activeCategory === cat ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filteredPhotos.map((photo) => (
              <article
                key={photo.id}
                className="gallery-card"
                id={`gallery-item-${photo.id}`}
                onClick={() => setLightboxPhoto(photo)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxPhoto(photo);
                  }
                }}
              >
                <img src={photo.image} alt={photo.title} />
                <div className="gallery-card-body">
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span className="tag tag-green">{photo.category}</span>
                    <span className="tag tag-gold">{photo.campus}</span>
                  </div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>{photo.title}</h3>
                  <p style={{ margin: 0, fontSize: '0.88rem' }}>{photo.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxPhoto(null);
          }}
        >
          <div className="modal-dialog" style={{ maxWidth: '880px' }}>
            <div className="modal-header">
              <div>
                <span className="tag tag-green" style={{ marginBottom: '6px' }}>
                  {lightboxPhoto.category} • {lightboxPhoto.campus}
                </span>
                <h2 id="lightbox-title" style={{ marginBottom: 0, fontSize: '1.45rem' }}>
                  {lightboxPhoto.title}
                </h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                id="close-lightbox-btn"
                aria-label="Close photo preview"
                onClick={() => setLightboxPhoto(null)}
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={lightboxPhoto.image}
              alt={lightboxPhoto.title}
              style={{
                width: '100%',
                borderRadius: 'var(--radius-md)',
                marginBottom: '16px',
                maxHeight: '520px',
                objectFit: 'cover',
              }}
            />
            <p style={{ marginBottom: 0 }}>{lightboxPhoto.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
