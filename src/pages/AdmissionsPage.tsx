import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileDown,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { usePageMeta, useSite } from '../context/SiteContext';
import {
  OperationType,
  db,
  ensureGoogleSignedIn,
  getStandaloneBrowserUrl,
  handleFirestoreError,
} from '../firebase';

export function AdmissionsPage() {
  const { catalog, myApplications } = useSite();
  const adm = catalog.admissions;
  const org = catalog.organization;
  const schoolCampuses = org.institutions.filter((i) => i.acceptsOnlineAdmission);

  usePageMeta(
    'Admissions, Fees Structure & Online Application | ICAN Inclusive Schools',
    'Admission requirements, UGX termly fees & bursary structure, downloadable prospectus PDFs, and online application form for ICAN inclusive schools.'
  );

  const [campusId, setCampusId] = useState(schoolCampuses[0]?.id || 'imani-ntinda-school');
  const [studentFirstName, setStudentFirstName] = useState('');
  const [studentLastName, setStudentLastName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [applyingClass, setApplyingClass] = useState('Primary One (P.1)');
  const [entryTerm, setEntryTerm] = useState('Term I — 2027');
  const [guardianName, setGuardianName] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [learningSupportNeeds, setLearningSupportNeeds] = useState('');
  const [bursaryRequested, setBursaryRequested] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showOpenInBrowser, setShowOpenInBrowser] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedCampusName =
    schoolCampuses.find((c) => c.id === campusId)?.name || 'ICAN Inclusive School';

  const buildApplicationSummaryText = (refCode?: string) => {
    return [
      `ICAN School Admission Application${refCode ? ` (${refCode})` : ''}`,
      `Campus: ${selectedCampusName}`,
      `Learner Name: ${studentFirstName.trim()} ${studentLastName.trim()}`,
      `Date of Birth: ${dateOfBirth}`,
      `Applying Class: ${applyingClass} (${entryTerm})`,
      `Parent/Guardian: ${guardianName.trim()} | Tel: ${guardianPhone.trim()}`,
      `District/Area: ${district.trim()}`,
      `Bursary Requested: ${bursaryRequested ? 'Yes' : 'No'}`,
      `Special-Needs / Support Notes: ${learningSupportNeeds.trim() || 'None specified'}`,
    ].join('\n');
  };

  const validateFields = (): string | null => {
    if (!studentFirstName.trim() || studentFirstName.trim().length > 80) {
      return "Please enter the learner's first name (1–80 characters).";
    }
    if (!studentLastName.trim() || studentLastName.trim().length > 80) {
      return "Please enter the learner's surname (1–80 characters).";
    }
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(dateOfBirth)) {
      return 'Please select a valid date of birth.';
    }
    if (!guardianName.trim() || guardianName.trim().length > 120) {
      return 'Please enter the parent or legal guardian full name.';
    }
    if (!/^[+0-9 ()-]{7,32}$/.test(guardianPhone.trim())) {
      return 'Please enter a valid Ugandan or international telephone number (e.g. +256 772 000 000).';
    }
    if (!district.trim() || district.trim().length > 100) {
      return 'Please enter your home district or neighborhood.';
    }
    if (learningSupportNeeds.trim().length > 1200) {
      return 'Support notes must be under 1,200 characters.';
    }
    return null;
  };

  const handleOnlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setShowOpenInBrowser(false);

    const validationError = validateFields();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const signInOutcome = await ensureGoogleSignedIn();
      if (!signInOutcome.user) {
        setShowOpenInBrowser(signInOutcome.needsStandaloneWindow);
        setErrorMsg(
          signInOutcome.message ||
            'Please verify with Google Sign-In to submit online, or use the Email / WhatsApp buttons below.'
        );
        setSubmitting(false);
        return;
      }

      const suffix = Math.random().toString(36).substring(2, 7).toUpperCase();
      const referenceCode = `ICAN-2027-${suffix}`;

      try {
        await addDoc(collection(db, 'admission_applications'), {
          ownerId: signInOutcome.user.uid,
          applicantEmail: (signInOutcome.user.email || '').slice(0, 160),
          referenceCode,
          campusId,
          studentFirstName: studentFirstName.trim(),
          studentLastName: studentLastName.trim(),
          dateOfBirth,
          applyingClass,
          entryTerm,
          guardianName: guardianName.trim(),
          guardianPhone: guardianPhone.trim(),
          district: district.trim(),
          learningSupportNeeds: learningSupportNeeds.trim() || 'None reported',
          bursaryRequested,
          status: 'submitted',
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'admission_applications');
      }

      setSubmittedRef(referenceCode);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to save application right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendViaEmail = () => {
    const validationError = validateFields();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }
    setErrorMsg(null);
    const subject = `Admission Application: ${studentFirstName.trim()} ${studentLastName.trim()} - ${applyingClass}`;
    const body = buildApplicationSummaryText(submittedRef || undefined);
    window.location.href = `mailto:${org.contacts.admissionsEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSendViaWhatsApp = () => {
    const validationError = validateFields();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }
    setErrorMsg(null);
    const text = buildApplicationSummaryText(submittedRef || undefined);
    window.open(
      `https://wa.me/${org.contacts.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Module 03 • Enrolment, Bursaries &amp; Downloads</span>
          <h1>Admissions &amp; Online Application</h1>
          <p>{adm.intakeNotice}</p>
        </div>
      </section>

      {/* Referral Clarification for Children's Home */}
      <section className="section" style={{ paddingBottom: '32px' }}>
        <div className="container">
          <div className="notice-callout notice-callout-crimson">
            <AlertCircle size={24} color="var(--crimson-700)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.93rem', color: 'var(--ink-900)' }}>
              {adm.childrensHomePolicy}
            </div>
          </div>
        </div>
      </section>

      {/* Application Steps & Requirements */}
      <section className="section" style={{ paddingTop: '16px' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <span className="eyebrow">How to Apply</span>
              <h2>Four Supportive Steps to Enrol</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '18px' }}>
                {adm.steps.map((s) => (
                  <div key={s.step} className="surface-card surface-card-sand">
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                      <span className="tag tag-green" style={{ fontSize: '0.86rem' }}>
                        {s.step}
                      </span>
                      <div>
                        <h3 style={{ marginBottom: '4px', fontSize: '1.08rem' }}>{s.title}</h3>
                        <p style={{ margin: 0, fontSize: '0.92rem' }}>{s.detail}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="eyebrow">Checklist</span>
              <h2>Admission Requirements</h2>
              <div className="surface-card" style={{ marginBottom: '24px' }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {adm.requirements.map((req) => (
                    <li
                      key={req}
                      style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'flex-start',
                        padding: '10px 0',
                        borderBottom: '1px solid var(--border-subtle)',
                      }}
                    >
                      <CheckCircle2
                        size={18}
                        color="var(--green-700)"
                        style={{ flexShrink: 0, marginTop: '3px' }}
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <h3 style={{ marginBottom: '12px' }}>Downloadable School Documents</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {adm.documents.map((doc) => (
                  <a
                    key={doc.href}
                    href={doc.href}
                    download
                    id={`download-${doc.href.split('/').pop()}`}
                    className="surface-card"
                    style={{
                      padding: '16px 20px',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: '14px',
                    }}
                  >
                    <FileDown size={24} color="var(--green-700)" style={{ flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: 'var(--ink-900)' }}>{doc.title}</div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-500)' }}>
                        {doc.size} — {doc.description}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Termly Fees & Bursary Structure */}
      <section className="section section-sand">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Transparent Contribution &amp; Scholarships</span>
            <h2>Termly Fees &amp; Special-Needs Bursary Structure</h2>
            <p>
              As a nonprofit CBO, ICAN keeps fees accessible and provides partial-to-full donor
              bursaries for vulnerable children and learners with disabilities following social-work
              review.
            </p>
          </div>

          <div className="table-wrap">
            <table className="data-table" id="fees-structure-table">
              <thead>
                <tr>
                  <th>School Section / Unit</th>
                  <th>Termly Contribution (UGX)</th>
                  <th>What Is Included</th>
                </tr>
              </thead>
              <tbody>
                {adm.feesStructure.map((row) => (
                  <tr key={row.section}>
                    <td style={{ fontWeight: 700, color: 'var(--ink-900)' }}>{row.section}</td>
                    <td style={{ fontWeight: 700, color: 'var(--green-800)' }}>{row.tuitionUgx}</td>
                    <td>{row.includes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Online Admission Application Form */}
      <section className="section" id="online-application">
        <div className="container" style={{ maxWidth: '920px' }}>
          <div className="section-header">
            <span className="eyebrow">Apply Online</span>
            <h2>Online School Admission Application Form</h2>
            <p>
              Submit your child&apos;s application online (with instant tracking reference for our
              Admissions Office) or send directly to <strong>{org.contacts.admissionsEmail}</strong>.
            </p>
          </div>

          {submittedRef && (
            <div className="success-banner" role="status" id="application-success-banner">
              <div style={{ fontWeight: 700, fontSize: '1.08rem', marginBottom: '6px' }}>
                Application Received — Reference: {submittedRef}
              </div>
              <p style={{ marginBottom: '12px', fontSize: '0.92rem' }}>
                Thank you! Your admission application for{' '}
                <strong>
                  {studentFirstName} {studentLastName}
                </strong>{' '}
                has been logged for <strong>{selectedCampusName}</strong>. You may also send an
                immediate email copy to the Headteacher below:
              </p>
              <button
                type="button"
                onClick={handleSendViaEmail}
                className="btn btn-primary btn-sm"
                id="email-copy-after-submit-btn"
              >
                <Mail size={15} />
                <span>Send Confirmation Email Copy to Admissions</span>
              </button>
            </div>
          )}

          {errorMsg && (
            <div role="alert" className="alert-banner" id="application-error-alert">
              <div>{errorMsg}</div>
              {showOpenInBrowser && (
                <div style={{ marginTop: '10px' }}>
                  <a
                    href={getStandaloneBrowserUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                    id="admissions-open-in-browser-link"
                  >
                    <span>Open in Browser to Sign In</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleOnlineSubmit} className="form-panel" id="admission-application-form">
            <div className="form-grid">
              <div className="form-field form-field-full">
                <label className="form-label" htmlFor="app-campus">
                  Preferred ICAN Inclusive School Campus *
                </label>
                <select
                  id="app-campus"
                  className="form-select"
                  value={campusId}
                  onChange={(e) => setCampusId(e.target.value)}
                >
                  {schoolCampuses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.formattedAddress})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="app-first-name">
                  Learner First Name *
                </label>
                <input
                  id="app-first-name"
                  type="text"
                  className="form-input"
                  maxLength={80}
                  required
                  placeholder="e.g. Joshua"
                  value={studentFirstName}
                  onChange={(e) => setStudentFirstName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="app-last-name">
                  Learner Surname *
                </label>
                <input
                  id="app-last-name"
                  type="text"
                  className="form-input"
                  maxLength={80}
                  required
                  placeholder="e.g. Mukasa"
                  value={studentLastName}
                  onChange={(e) => setStudentLastName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="app-dob">
                  Date of Birth *
                </label>
                <input
                  id="app-dob"
                  type="date"
                  className="form-input"
                  required
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="app-class">
                  Class / Programme Applying For *
                </label>
                <select
                  id="app-class"
                  className="form-select"
                  value={applyingClass}
                  onChange={(e) => setApplyingClass(e.target.value)}
                >
                  <option>Early Childhood / Nursery (Ages 3–6)</option>
                  <option>Primary One (P.1)</option>
                  <option>Primary Two (P.2)</option>
                  <option>Primary Three (P.3)</option>
                  <option>Primary Four (P.4)</option>
                  <option>Primary Five (P.5)</option>
                  <option>Primary Six (P.6)</option>
                  <option>Inclusive SEN &amp; Functional Support Unit</option>
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="app-term">
                  Target Intake Term *
                </label>
                <select
                  id="app-term"
                  className="form-select"
                  value={entryTerm}
                  onChange={(e) => setEntryTerm(e.target.value)}
                >
                  <option>Term I — 2027</option>
                  <option>Term II — 2027</option>
                  <option>Term III — 2027</option>
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="app-district">
                  Home District / Area *
                </label>
                <input
                  id="app-district"
                  type="text"
                  className="form-input"
                  maxLength={100}
                  required
                  placeholder="e.g. Ntinda, Kampala / Kira, Wakiso"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="app-guardian-name">
                  Parent / Legal Guardian Full Name *
                </label>
                <input
                  id="app-guardian-name"
                  type="text"
                  className="form-input"
                  maxLength={120}
                  required
                  placeholder="e.g. Sarah Namubiru"
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="app-guardian-phone">
                  Parent / Guardian Telephone Number *
                </label>
                <input
                  id="app-guardian-phone"
                  type="tel"
                  className="form-input"
                  maxLength={32}
                  required
                  placeholder="+256 772 000 000"
                  value={guardianPhone}
                  onChange={(e) => setGuardianPhone(e.target.value)}
                />
              </div>

              <div className="form-field form-field-full">
                <label className="form-label" htmlFor="app-support-notes">
                  Special-Needs, Accessibility, or Learning Support Notes (Optional)
                </label>
                <textarea
                  id="app-support-notes"
                  className="form-textarea"
                  maxLength={1200}
                  placeholder="Share any mobility, vision, hearing, speech, or Individualized Education Plan accommodations that will help our team welcome your child."
                  value={learningSupportNeeds}
                  onChange={(e) => setLearningSupportNeeds(e.target.value)}
                />
              </div>

              <div className="form-field form-field-full">
                <label className="checkbox-row" htmlFor="app-bursary">
                  <input
                    id="app-bursary"
                    type="checkbox"
                    checked={bursaryRequested}
                    onChange={(e) => setBursaryRequested(e.target.checked)}
                  />
                  <span>
                    <strong>Request Vulnerability / Special-Needs Bursary Assessment:</strong> Ask
                    an ICAN social worker to contact our family regarding partial or full fee
                    support.
                  </span>
                </label>
              </div>
            </div>

            <div className="form-actions-bar">
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary"
                id="submit-online-application-btn"
              >
                <Send size={16} />
                <span>
                  {submitting ? 'Submitting Application...' : 'Submit Online Application'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleSendViaEmail}
                className="btn btn-outline"
                id="submit-email-application-btn"
              >
                <Mail size={16} />
                <span>Send via Email App</span>
              </button>

              <button
                type="button"
                onClick={handleSendViaWhatsApp}
                className="btn btn-outline"
                id="submit-whatsapp-application-btn"
              >
                <MessageCircle size={16} />
                <span>Send via WhatsApp</span>
              </button>
            </div>
          </form>

          {myApplications.length > 0 && (
            <div style={{ marginTop: '32px' }}>
              <h3>Your Submitted Online Applications</h3>
              <div className="table-wrap">
                <table className="data-table" id="my-submitted-applications-table">
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>Learner</th>
                      <th>Class &amp; Term</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myApplications.map((item) => (
                      <tr key={item.id}>
                        <td style={{ fontWeight: 700 }}>{item.referenceCode}</td>
                        <td>
                          {item.studentFirstName} {item.studentLastName}
                        </td>
                        <td>
                          {item.applyingClass} ({item.entryTerm})
                        </td>
                        <td>
                          <span className="tag tag-green">{item.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
