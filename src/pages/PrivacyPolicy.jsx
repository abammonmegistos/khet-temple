import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Shield } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <Shield className="w-12 h-12 text-[#C9A227] mx-auto mb-3" />
          <h1 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-2">Privacy Policy</h1>
          <p className="text-sm text-[#4A4A4A]">Last updated: April 28, 2026</p>
        </div>

        <Card>
          <CardContent className="p-6 md:p-8 prose prose-slate max-w-none">
            <p>
              The Adept's College of Magicians ("we", "us", "our") operates the Temple Khet website
              and mobile application (the "Service"). This page informs you of our policies regarding
              the collection, use, and disclosure of personal data when you use our Service.
            </p>

            <h2>Information We Collect</h2>
            <ul>
              <li><strong>Account information:</strong> name, email address, username, location.</li>
              <li><strong>Membership application:</strong> responses you provide in the Acolyte and
                Initiation applications (magical practice, goals, background, etc.).</li>
              <li><strong>Usage data:</strong> pages viewed, events RSVP'd, documents downloaded,
                notification preferences.</li>
              <li><strong>Donations &amp; payments:</strong> processed by Stripe and Zeffy. We do not
                store full payment card information on our servers.</li>
            </ul>

            <h2>Device Permissions</h2>
            <p>
              The mobile application may request the following device permissions. Each permission
              is only used for the explicit purpose described below, and only when you actively
              choose to use that feature:
            </p>
            <ul>
              <li>
                <strong>Camera:</strong> used solely so you can capture and upload a profile picture
                or attach a photo to a community post or initiation submission. Photos are sent
                directly to our secure storage and are not shared with third parties. We never
                access your camera in the background.
              </li>
              <li>
                <strong>Photo Library / Storage:</strong> used to select existing photos to upload
                for the same purposes as above.
              </li>
              <li>
                <strong>Notifications:</strong> used to send you the alerts you have enabled in
                Account Settings (new documents, newsletters, events, and event reminders). You can
                disable these at any time from your device settings or in‑app settings.
              </li>
            </ul>

            <h2>How We Use Information</h2>
            <ul>
              <li>To provide and maintain the Service.</li>
              <li>To verify your identity and process your membership application.</li>
              <li>To deliver newsletters, ritual materials, and event information you have access to.</li>
              <li>To send administrative communications and the push notifications you opt in to.</li>
              <li>To process donations and patronage tier benefits.</li>
            </ul>

            <h2>Sharing of Information</h2>
            <p>
              We do not sell your personal information. We share data only with the service
              providers needed to operate the platform (Base44 hosting, Stripe/Zeffy for payments,
              Canvas LMS for seminary students) and only as required to deliver the requested
              feature.
            </p>

            <h2>Data Retention &amp; Deletion</h2>
            <p>
              You may delete your account at any time from <em>Account → Delete Account</em> in the
              mobile app. This permanently removes your user record, membership, and associated data.
            </p>

            <h2>Children's Privacy</h2>
            <p>
              The Service is not directed to anyone under 18. We do not knowingly collect personal
              information from children.
            </p>

            <h2>Contact</h2>
            <p>
              For privacy questions or data deletion requests, contact us at{' '}
              <a href="mailto:contact@collegeofmagicians.org">contact@collegeofmagicians.org</a>.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}