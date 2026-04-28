import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, LifeBuoy, Mail, Shield, Trash2 } from 'lucide-react';
import { Button } from "@/components/ui/button";

const SUPPORT_EMAIL = 'contact@collegeofmagicians.org';

export default function MobileSupport() {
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
        <h1 className="font-serif text-lg text-[var(--mobile-text-primary)]">Support</h1>
      </div>

      <div className="px-5 py-6 max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <LifeBuoy className="w-10 h-10 text-[var(--temple-gold)] mx-auto mb-2" />
          <p className="text-sm text-[var(--mobile-text-muted)]">
            We're here to help. Reach out anytime.
          </p>
        </div>

        <div className="bg-[var(--mobile-card)] rounded-xl p-5 border border-[var(--mobile-border)] mb-4">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[var(--mobile-card-muted)] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-[var(--temple-gold)]" />
            </div>
            <div>
              <h2 className="font-serif text-base text-[var(--mobile-text-primary)] mb-1">Contact Us</h2>
              <p className="text-sm text-[var(--mobile-text-muted)]">
                For general questions, account help, or technical issues, email us at:
              </p>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-[var(--temple-gold)] text-sm break-all underline"
              >
                {SUPPORT_EMAIL}
              </a>
            </div>
          </div>

          <Button
            asChild
            className="w-full bg-[var(--temple-gold)] hover:bg-[var(--temple-gold-hover)] text-white"
          >
            <a href={`mailto:${SUPPORT_EMAIL}`}>
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </a>
          </Button>
        </div>

        <div className="bg-[var(--mobile-card)] rounded-xl p-5 border border-[var(--mobile-border)] mb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--mobile-card-muted)] flex items-center justify-center shrink-0">
              <Trash2 className="w-5 h-5 text-[var(--temple-gold)]" />
            </div>
            <div>
              <h2 className="font-serif text-base text-[var(--mobile-text-primary)] mb-1">
                Account &amp; Data Deletion
              </h2>
              <p className="text-sm text-[var(--mobile-text-muted)]">
                You can permanently delete your account and all associated data from{' '}
                <strong className="text-[var(--mobile-text-primary)]">Account → Delete Account</strong>.
                You can also request deletion by emailing{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[var(--temple-gold)] underline">
                  {SUPPORT_EMAIL}
                </a>.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate('/MobilePrivacyPolicy')}
          className="w-full bg-[var(--mobile-card)] rounded-xl p-5 border border-[var(--mobile-border)] flex items-center gap-3 text-left hover:bg-[var(--mobile-card-muted)] transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-[var(--mobile-card-muted)] flex items-center justify-center shrink-0">
            <Shield className="w-5 h-5 text-[var(--temple-gold)]" />
          </div>
          <div className="flex-1">
            <h2 className="font-serif text-base text-[var(--mobile-text-primary)]">Privacy Policy</h2>
            <p className="text-sm text-[var(--mobile-text-muted)]">
              Read how we handle your data.
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}