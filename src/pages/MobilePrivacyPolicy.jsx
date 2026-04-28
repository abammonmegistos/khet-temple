import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Shield } from 'lucide-react';

export default function MobilePrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--mobile-bg)] safe-area-top safe-area-bottom">
      <div className="sticky top-0 z-10 bg-[var(--mobile-bg)] border-b border-[var(--mobile-border)] px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="p-1 -ml-1 text-[var(--mobile-text-primary)]"
          aria-label="Back"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="font-serif text-lg text-[var(--mobile-text-primary)]">Privacy Policy</h1>
      </div>

      <div className="px-5 py-6 max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <Shield className="w-10 h-10 text-[var(--temple-gold)] mx-auto mb-2" />
          <p className="text-xs text-[var(--mobile-text-muted)]">Last updated: April 28, 2026</p>
        </div>

        <div className="bg-[var(--mobile-card)] rounded-xl p-5 space-y-5 text-sm text-[var(--mobile-text-primary)] leading-relaxed border border-[var(--mobile-border)]">
          <p>
            The Adept's College of Magicians ("we", "us", "our") operates the Temple Khet website
            and mobile application (the "Service"). This page informs you of our policies regarding
            the collection, use, and disclosure of personal data when you use our Service.
          </p>

          <section>
            <h2 className="font-serif text-base mb-2">Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1 text-[var(--mobile-text-muted)]">
              <li><strong className="text-[var(--mobile-text-primary)]">Account information:</strong> name, email address, username, location.</li>
              <li><strong className="text-[var(--mobile-text-primary)]">Membership application:</strong> responses you provide in the Acolyte and Initiation applications.</li>
              <li><strong className="text-[var(--mobile-text-primary)]">Usage data:</strong> pages viewed, events RSVP'd, documents downloaded, notification preferences.</li>
              <li><strong className="text-[var(--mobile-text-primary)]">Donations &amp; payments:</strong> processed by Stripe and Zeffy. We do not store full payment card information on our servers.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-base mb-2">Device Permissions</h2>
            <p className="text-[var(--mobile-text-muted)] mb-2">
              The mobile application may request the following device permissions, only when you
              actively choose to use a feature that needs them:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-[var(--mobile-text-muted)]">
              <li><strong className="text-[var(--mobile-text-primary)]">Camera:</strong> to capture and upload a profile picture or attach a photo to a community post or initiation submission.</li>
              <li><strong className="text-[var(--mobile-text-primary)]">Photo Library / Storage:</strong> to select existing photos to upload for the same purposes.</li>
              <li><strong className="text-[var(--mobile-text-primary)]">Notifications:</strong> to send the alerts you have enabled in Account Settings. You can disable these at any time.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-base mb-2">How We Use Information</h2>
            <ul className="list-disc pl-5 space-y-1 text-[var(--mobile-text-muted)]">
              <li>To provide and maintain the Service.</li>
              <li>To verify your identity and process your membership application.</li>
              <li>To deliver newsletters, ritual materials, and event information.</li>
              <li>To send administrative communications and the push notifications you opt in to.</li>
              <li>To process donations and patronage tier benefits.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-base mb-2">Sharing of Information</h2>
            <p className="text-[var(--mobile-text-muted)]">
              We do not sell your personal information. We share data only with the service
              providers needed to operate the platform (Base44 hosting, Stripe/Zeffy for payments,
              Canvas LMS for seminary students) and only as required to deliver the requested feature.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-base mb-2">Data Retention &amp; Deletion</h2>
            <p className="text-[var(--mobile-text-muted)]">
              You may delete your account at any time from <em>Account → Delete Account</em>. This
              permanently removes your user record, membership, and associated data.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-base mb-2">Children's Privacy</h2>
            <p className="text-[var(--mobile-text-muted)]">
              The Service is not directed to anyone under 18. We do not knowingly collect personal
              information from children.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-base mb-2">Contact</h2>
            <p className="text-[var(--mobile-text-muted)]">
              For privacy questions or data deletion requests, contact us at{' '}
              <a href="mailto:contact@collegeofmagicians.org" className="text-[var(--temple-gold)] underline">
                contact@collegeofmagicians.org
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}