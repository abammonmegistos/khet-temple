import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skull, Loader2, CheckCircle2, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';

export default function InitiationApplication() {
  const [user, setUser] = useState(null);
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    affiliated_with_orders: '',
    which_orders: '',
    prior_initiation: '',
    initiation_source: '',
    initiation_who: '',
    current_obligations: '',
    daily_substances: '',
    mental_health_history: '',
    why_seek_initiation: '',
    capable_ascetic_practices: '',
    medical_conditions: '',
    religious_background: '',
    spiritual_path: '',
  });

  useEffect(() => {
    const init = async () => {
      const currentUser = await base44.auth.me();
      if (!currentUser) {
        base44.auth.redirectToLogin(createPageUrl('InitiationApplication'));
        return;
      }
      setUser(currentUser);

      const results = await base44.entities.Membership.filter({ user_email: currentUser.email });
      let active = results.find(m => m.status === 'active');
      if (!active) {
        // Fallback: case-insensitive search
        const allMemberships = await base44.entities.Membership.list();
        active = allMemberships.find(
          m => m.user_email?.toLowerCase() === currentUser.email.toLowerCase() && m.status === 'active'
        );
      }
      setMembership(active || null);
      setLoading(false);
    };
    init();
  }, []);

  const { data: existingApp } = useQuery({
    queryKey: ['initiation-app', user?.email],
    queryFn: () => base44.entities.InitiationApplication.filter({ user_email: user.email }),
    enabled: !!user,
  });

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const isFormValid = form.affiliated_with_orders && form.prior_initiation &&
    form.current_obligations && form.daily_substances && form.mental_health_history &&
    form.why_seek_initiation && form.capable_ascetic_practices && form.medical_conditions &&
    form.religious_background && form.spiritual_path &&
    (form.affiliated_with_orders === 'no' || form.which_orders) &&
    (form.prior_initiation === 'no' || (form.initiation_source && form.initiation_who));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setSubmitting(true);

    const data = {
      user_email: user.email,
      full_name: user.full_name,
      affiliated_with_orders: form.affiliated_with_orders,
      prior_initiation: form.prior_initiation,
      current_obligations: form.current_obligations,
      daily_substances: form.daily_substances,
      mental_health_history: form.mental_health_history,
      why_seek_initiation: form.why_seek_initiation,
      capable_ascetic_practices: form.capable_ascetic_practices,
      medical_conditions: form.medical_conditions,
      religious_background: form.religious_background,
      spiritual_path: form.spiritual_path,
      status: 'pending',
    };
    if (form.affiliated_with_orders === 'yes') data.which_orders = form.which_orders;
    if (form.prior_initiation === 'yes') {
      data.initiation_source = form.initiation_source;
      data.initiation_who = form.initiation_who;
    }

    await base44.entities.InitiationApplication.create(data);
    toast.success('Initiation application submitted!');
    setSubmitting(false);
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-[#C9A227] animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  if (!membership) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            <Skull className="w-12 h-12 text-[#2D1B4E] mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Members Only</h2>
            <p className="text-[#4A4A4A] mb-6">
              You must be an active Acolyte member to apply for initiation.
            </p>
            <Button asChild className="bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white">
              <Link to={createPageUrl('AcolyteApplication')}>Apply for Membership</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const existing = existingApp?.[0];

  if (existing) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6">
        <Card className="max-w-md">
          <CardContent className="p-8 text-center">
            {existing.status === 'approved' ? (
              <>
                <Skull className="w-16 h-16 text-[#2D1B4E] mx-auto mb-4" />
                <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Nigredo</h2>
                <p className="text-[#4A4A4A] mb-6">
                  Your initiation application has been approved. Welcome to the path of transformation.
                </p>
              </>
            ) : existing.status === 'denied' ? (
              <>
                <Skull className="w-16 h-16 text-red-400 mx-auto mb-4" />
                <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Application Denied</h2>
                <p className="text-[#4A4A4A] mb-6">
                  Your initiation application was not approved at this time. Contact us for more information.
                </p>
              </>
            ) : (
              <>
                <Clock className="w-16 h-16 text-[#C9A227] mx-auto mb-4" />
                <h2 className="text-2xl font-serif text-[#2D1B4E] mb-2">Application Pending</h2>
                <p className="text-[#4A4A4A] mb-6">
                  Your initiation application is under review. You will be notified when a decision is made.
                </p>
              </>
            )}
            <Button asChild variant="outline" className="border-[#2D1B4E] text-[#2D1B4E]">
              <Link to={createPageUrl('AcolyteDashboard')}>Back to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Skull className="w-12 h-12 text-[#2D1B4E] mx-auto mb-4" />
          <Badge className="bg-[#2D1B4E] text-white mb-4">Initiation Cycle Application</Badge>
          <h1 className="text-3xl md:text-4xl font-serif text-[#2D1B4E] mb-4">Nigredo</h1>
          <p className="text-[#4A4A4A]">
            The first stage of the Great Work. Apply to enter the Initiation Cycle.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Initiation Application</CardTitle>
            <CardDescription>
              All fields are required. Your name and email are automatically attached from your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-[#2D1B4E]/5 rounded-lg p-4 mb-6">
              <p className="text-sm text-[#2D1B4E]"><strong>Applicant:</strong> {user.full_name}</p>
              <p className="text-sm text-[#4A4A4A]"><strong>Email:</strong> {user.email}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Q2 */}
              <div className="space-y-3">
                <Label className="text-base">Are you affiliated with any magical orders, lodges, or covens? *</Label>
                <RadioGroup value={form.affiliated_with_orders} onValueChange={(v) => update('affiliated_with_orders', v)}>
                  <div className="flex items-center gap-2"><RadioGroupItem value="yes" id="aff-yes" /><Label htmlFor="aff-yes">Yes</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="no" id="aff-no" /><Label htmlFor="aff-no">No</Label></div>
                </RadioGroup>
                {form.affiliated_with_orders === 'yes' && (
                  <div className="ml-6">
                    <Label>Which one/ones? *</Label>
                    <Textarea value={form.which_orders} onChange={(e) => update('which_orders', e.target.value)} placeholder="List your affiliations..." rows={2} />
                  </div>
                )}
              </div>

              {/* Q3 */}
              <div className="space-y-3">
                <Label className="text-base">Have you received an initiation or empowerment before? *</Label>
                <RadioGroup value={form.prior_initiation} onValueChange={(v) => update('prior_initiation', v)}>
                  <div className="flex items-center gap-2"><RadioGroupItem value="yes" id="init-yes" /><Label htmlFor="init-yes">Yes</Label></div>
                  <div className="flex items-center gap-2"><RadioGroupItem value="no" id="init-no" /><Label htmlFor="init-no">No</Label></div>
                </RadioGroup>
                {form.prior_initiation === 'yes' && (
                  <div className="ml-6 space-y-3">
                    <div>
                      <Label>By a teacher, master, deity, or self? *</Label>
                      <Textarea value={form.initiation_source} onChange={(e) => update('initiation_source', e.target.value)} placeholder="Teacher, master, deity, or self..." rows={2} />
                    </div>
                    <div>
                      <Label>Who or what? *</Label>
                      <Textarea value={form.initiation_who} onChange={(e) => update('initiation_who', e.target.value)} placeholder="Describe who or what..." rows={2} />
                    </div>
                  </div>
                )}
              </div>

              {/* Q4 */}
              <div>
                <Label className="text-base">Do you currently maintain school, employment, training, or have children? *</Label>
                <Textarea value={form.current_obligations} onChange={(e) => update('current_obligations', e.target.value)} placeholder="Describe your current obligations..." rows={3} className="mt-2" />
              </div>

              {/* Q5 */}
              <div>
                <Label className="text-base">Do you consume alcohol or narcotics daily? *</Label>
                <Textarea value={form.daily_substances} onChange={(e) => update('daily_substances', e.target.value)} placeholder="Your answer..." rows={2} className="mt-2" />
              </div>

              {/* Q6 */}
              <div>
                <Label className="text-base">Without disclosing what; do you have a history of suffering from schizophrenia, delusional psychosis, paranoid delusions, or hallucinations that are not triggered by psychoactives? *</Label>
                <Textarea value={form.mental_health_history} onChange={(e) => update('mental_health_history', e.target.value)} placeholder="Your answer..." rows={2} className="mt-2" />
              </div>

              {/* Q7 */}
              <div>
                <Label className="text-base">Why do you seek initiation? *</Label>
                <Textarea value={form.why_seek_initiation} onChange={(e) => update('why_seek_initiation', e.target.value)} placeholder="Describe your motivations..." rows={4} className="mt-2" />
              </div>

              {/* Q8 */}
              <div>
                <Label className="text-base">Are you capable of light ascetic practices such as light fasting, abstinence from drugs/sex/alcohol, or dietary restrictions? *</Label>
                <Textarea value={form.capable_ascetic_practices} onChange={(e) => update('capable_ascetic_practices', e.target.value)} placeholder="Your answer..." rows={3} className="mt-2" />
              </div>

              {/* Q9 */}
              <div>
                <Label className="text-base">Are there any medical conditions or psychiatric conditions that you feel need to be disclosed to your Initiator? Things that might be exacerbated by interrupted sleep or changes to routine? *</Label>
                <Textarea value={form.medical_conditions} onChange={(e) => update('medical_conditions', e.target.value)} placeholder="Your answer..." rows={3} className="mt-2" />
              </div>

              {/* Q10 */}
              <div>
                <Label className="text-base">What is your religious background? (How were you raised?) *</Label>
                <Textarea value={form.religious_background} onChange={(e) => update('religious_background', e.target.value)} placeholder="Describe your religious upbringing..." rows={3} className="mt-2" />
              </div>

              {/* Q11 */}
              <div>
                <Label className="text-base">How would you describe yourself on your current spiritual path? *</Label>
                <Textarea value={form.spiritual_path} onChange={(e) => update('spiritual_path', e.target.value)} placeholder="Describe your current spiritual path..." rows={4} className="mt-2" />
              </div>

              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> Your application will be reviewed by an administrator. 
                  You will be notified when a decision is made. All information is kept confidential.
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#2D1B4E] hover:bg-[#1E3A5F] text-white"
                disabled={submitting || !isFormValid}
              >
                {submitting ? (
                  <><Loader2 className="w-4 h-4 animate-spin mr-2" />Submitting...</>
                ) : (
                  <><Skull className="w-4 h-4 mr-2" />Submit Initiation Application</>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}