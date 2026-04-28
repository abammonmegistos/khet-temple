import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Trash2, AlertTriangle, Clock } from 'lucide-react';

export default function DeleteAccount() {
  const supportEmail = 'support@collegeofmagicians.org';
  const subject = encodeURIComponent('Account Deletion Request - Temple Khet');
  const body = encodeURIComponent(
    `I am requesting deletion of my Temple Khet account and all associated data.\n\nAccount email: \nReason (optional): \n\nI understand this action is permanent.`
  );

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-50 rounded-full mb-4">
            <Trash2 className="w-8 h-8 text-red-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-3">
            Delete Your Account
          </h1>
          <p className="text-[#4A4A4A]">
            Temple Khet · The Adept's College of Magicians
          </p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6 md:p-8">
            <h2 className="font-serif text-xl text-[#2D1B4E] mb-3">
              How to request deletion
            </h2>
            <p className="text-[#4A4A4A] mb-5 text-sm leading-relaxed">
              To permanently delete your account and all associated personal data from Temple Khet,
              send an email to our support team using the address below. Your request will be
              processed within 30 days.
            </p>

            <a
              href={`mailto:${supportEmail}?subject=${subject}&body=${body}`}
              className="flex items-center gap-3 bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white px-5 py-4 rounded-lg transition-colors"
            >
              <Mail className="w-5 h-5 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-xs text-white/70">Email us at</div>
                <div className="font-medium truncate">{supportEmail}</div>
              </div>
            </a>

            <div className="mt-5 text-xs text-[#4A4A4A]/70">
              Please include the email address associated with your Temple Khet account so we can
              verify your identity.
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardContent className="p-6 md:p-8">
            <h2 className="font-serif text-xl text-[#2D1B4E] mb-4">
              What gets deleted
            </h2>
            <ul className="space-y-2 text-sm text-[#4A4A4A]">
              <li className="flex gap-2"><span className="text-red-600">✕</span> Your user account and login credentials</li>
              <li className="flex gap-2"><span className="text-red-600">✕</span> Your membership profile and application data</li>
              <li className="flex gap-2"><span className="text-red-600">✕</span> Your full name, username, location, and personal answers</li>
              <li className="flex gap-2"><span className="text-red-600">✕</span> Your event RSVPs and notification history</li>
              <li className="flex gap-2"><span className="text-red-600">✕</span> Any seminary student records linked to your account</li>
            </ul>

            <h3 className="font-serif text-base text-[#2D1B4E] mt-6 mb-3">
              What may be retained
            </h3>
            <ul className="space-y-2 text-sm text-[#4A4A4A]">
              <li className="flex gap-2"><Clock className="w-4 h-4 text-[#C9A227] flex-shrink-0 mt-0.5" /> Anonymized financial transaction records (required by law for tax/accounting purposes)</li>
              <li className="flex gap-2"><Clock className="w-4 h-4 text-[#C9A227] flex-shrink-0 mt-0.5" /> Backup data may persist for up to 90 days before being permanently purged</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50/50">
          <CardContent className="p-6 md:p-8">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-[#2D1B4E] mb-2">This action is permanent</h3>
                <p className="text-sm text-[#4A4A4A]">
                  Once your account is deleted, your data cannot be recovered. If you have an active
                  patron subscription, please cancel it before requesting deletion to avoid further charges.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-[#4A4A4A]/60 mt-8">
          © 2025 The Adept's College of Magicians · Religious Non-Profit Organization
        </p>
      </div>
    </div>
  );
}