import React from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpenCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { usePageMeta, useSite } from '../context/SiteContext';

export function AcademicsPage() {
  const { catalog } = useSite();
  const acad = catalog.academics;

  usePageMeta(
    'Academic Performance & Inclusive Outcomes | ICAN Uganda',
    'UNEB Primary Leaving Examination results, Individualized Education Plan milestones, and academic achievements across ICAN inclusive schools.'
  );

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Module 02 • Academic Excellence &amp; Inclusion</span>
          <h1>Academic Performance</h1>
          <p>{acad.overview}</p>
        </div>
      </section>

      {/* IEP & Inclusive Academic Pillars */}
      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: '54px' }}>
            {acad.iepMilestones.map((m) => (
              <div key={m.title} className="surface-card">
                <div>
                  <div className="stat-value" style={{ marginBottom: '10px' }}>
                    {m.metric}
                  </div>
                  <h3>{m.title}</h3>
                  <p style={{ marginBottom: 0, fontSize: '0.93rem' }}>{m.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="section-header">
            <span className="eyebrow">National Examinations (UNEB PLE)</span>
            <h2>Primary Leaving Examination Performance</h2>
            <p>
              Combined candidate performance across Imani Inclusive Nursery &amp; Primary School
              (Ntinda) and Imani Abilities Academy (Wakiso), including learners utilizing assistive
              UNEB accommodations.
            </p>
          </div>

          <div className="table-wrap">
            <table className="data-table" id="ple-results-table">
              <thead>
                <tr>
                  <th>Academic Year</th>
                  <th>Registered Candidates</th>
                  <th>Division I</th>
                  <th>Division II</th>
                  <th>Division III</th>
                  <th>Overall Pass Rate</th>
                  <th>Key Milestone</th>
                </tr>
              </thead>
              <tbody>
                {acad.pleResults.map((row) => (
                  <tr key={row.year}>
                    <td style={{ fontWeight: 700, color: 'var(--green-800)' }}>{row.year}</td>
                    <td>{row.candidates}</td>
                    <td style={{ fontWeight: 700 }}>{row.div1}</td>
                    <td>{row.div2}</td>
                    <td>{row.div3}</td>
                    <td>
                      <span className="tag tag-green">{row.passRate}</span>
                    </td>
                    <td>{row.highlight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Subject Mastery & Learner Achievements */}
      <section className="section section-sand">
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="eyebrow">Curriculum &amp; Accommodations</span>
              <h2>Subject Distinction &amp; Credit Rates</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '18px' }}>
                {acad.subjectPerformance.map((sub) => (
                  <div key={sub.subject} className="surface-card">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '6px',
                      }}
                    >
                      <strong style={{ color: 'var(--ink-900)' }}>{sub.subject}</strong>
                      <span className="tag tag-green">{sub.distinctionAndCredit}</span>
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--ink-500)' }}>
                      <BookOpenCheck
                        size={14}
                        style={{ verticalAlign: 'text-bottom', marginRight: '6px' }}
                      />
                      {sub.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">Learner Spotlights</span>
              <h2>Recent Academic &amp; Talent Highlights</h2>
              <p style={{ fontSize: '0.92rem' }}>
                In keeping with ICAN&apos;s child-safeguarding standards, learner highlights use
                first names and surname initials.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '16px' }}>
                {acad.studentHighlights.map((st) => (
                  <div key={st.learner} className="surface-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <Award size={20} color="var(--gold-600)" />
                      <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{st.learner}</h3>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.92rem' }}>{st.achievement}</p>
                  </div>
                ))}
              </div>

              <div
                className="notice-callout"
                style={{ marginTop: '20px', background: 'var(--surface-white)' }}
              >
                <Sparkles size={20} color="var(--green-700)" style={{ flexShrink: 0 }} />
                <div style={{ fontSize: '0.9rem' }}>
                  <strong>Looking for inclusive placement for your child?</strong> Book an
                  encouraging functional and academic readiness session via our{' '}
                  <Link
                    to="/admissions"
                    id="academics-to-admissions-link"
                    style={{ color: 'var(--green-700)', fontWeight: 700, textDecoration: 'underline' }}
                  >
                    Admissions page
                  </Link>
                  .
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Classroom Visual Strip */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <img
            src="/images/library-mentorship.jpg"
            alt="ICAN mentor supporting students with reading and hands-on science models"
            style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}
          />
          <div>
            <span className="eyebrow">Holistic Assessment</span>
            <h2>Beyond Exam Scores: Confidence &amp; Life Readiness</h2>
            <p>
              At ICAN, academic performance means both strong national examination outcomes and
              tangible growth in communication, assistive-technology independence, social skills,
              and practical mentorship.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 24px' }}>
              {[
                'Braille, tactile diagrams, and large-print learning materials',
                'Uganda Sign Language (USL) bilingual classroom assistants',
                'Termly parent-teacher-therapist IEP review conferences',
              ].map((item) => (
                <li
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '10px',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={17} color="var(--green-700)" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/admissions" className="btn btn-primary" id="academics-apply-btn">
              Apply for 2027 Intake
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
