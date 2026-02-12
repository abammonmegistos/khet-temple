import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Link2, CheckCircle2, AlertCircle, Save, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

export default function CanvasSync({ user }) {
  const [canvasUrl, setCanvasUrl] = useState('');
  const [canvasToken, setCanvasToken] = useState('');
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState(null);
  const [isLinked, setIsLinked] = useState(false);

  useEffect(() => {
    if (user) {
      setCanvasUrl(user.canvas_api_url || '');
      setCanvasToken(user.canvas_api_token || '');
      setIsLinked(!!(user.canvas_api_url && user.canvas_api_token));
    }
  }, [user]);

  const handleSaveCredentials = async () => {
    if (!canvasUrl || !canvasToken) {
      toast.error('Please enter both your Canvas URL and API token');
      return;
    }
    setSaving(true);
    try {
      await base44.auth.updateMe({
        canvas_api_url: canvasUrl.replace(/\/+$/, ''),
        canvas_api_token: canvasToken
      });
      setIsLinked(true);
      toast.success('Canvas credentials saved');
    } catch (e) {
      toast.error('Failed to save credentials');
    } finally {
      setSaving(false);
    }
  };

  const handleSync = async () => {
    if (!canvasUrl || !canvasToken) {
      toast.error('Please save your Canvas credentials first');
      return;
    }
    setSyncing(true);
    setSyncResult(null);
    try {
      const res = await base44.functions.invoke('syncCanvasData', {
        canvas_api_token: canvasToken,
        canvas_api_url: canvasUrl.replace(/\/+$/, '')
      });
      setSyncResult(res.data);
      toast.success(`Synced ${res.data.courses_synced} courses for ${res.data.students_synced} students`);
    } catch (e) {
      const msg = e?.response?.data?.error || 'Canvas sync failed';
      toast.error(msg);
      setSyncResult({ error: msg });
    } finally {
      setSyncing(false);
    }
  };

  const handleDisconnect = async () => {
    await base44.auth.updateMe({ canvas_api_url: '', canvas_api_token: '' });
    setCanvasUrl('');
    setCanvasToken('');
    setIsLinked(false);
    setSyncResult(null);
    toast.success('Canvas account disconnected');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-serif text-[#2D1B4E]">Canvas LMS Sync</h2>
        <p className="text-sm text-[#4A4A4A] mt-1">
          Link your personal Canvas instructor account to sync your courses and student data into the Student Portal.
        </p>
      </div>

      {/* Connection Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Link2 className="w-5 h-5 text-[#1a3f8f]" />
                Canvas Account
              </CardTitle>
              <CardDescription>
                Enter your Canvas instance URL and a personal API access token
              </CardDescription>
            </div>
            {isLinked && (
              <Badge className="bg-green-100 text-green-800">
                <CheckCircle2 className="w-3 h-3 mr-1" /> Connected
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Canvas URL</Label>
            <Input
              placeholder="https://yourschool.instructure.com"
              value={canvasUrl}
              onChange={(e) => setCanvasUrl(e.target.value)}
            />
            <p className="text-xs text-[#4A4A4A] mt-1">Your Canvas instance URL (e.g. https://yourschool.instructure.com)</p>
          </div>
          <div>
            <Label>API Access Token</Label>
            <Input
              type="password"
              placeholder="Enter your Canvas API token"
              value={canvasToken}
              onChange={(e) => setCanvasToken(e.target.value)}
            />
            <p className="text-xs text-[#4A4A4A] mt-1">
              Generate a token in Canvas: Account → Settings → New Access Token.{' '}
              <a 
                href="https://community.canvaslms.com/t5/Admin-Guide/How-do-I-manage-API-access-tokens-as-an-admin/ta-p/89" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#1a3f8f] underline"
              >
                Learn more <ExternalLink className="w-3 h-3 inline" />
              </a>
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSaveCredentials} disabled={saving}>
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Saving...' : 'Save Credentials'}
            </Button>
            {isLinked && (
              <Button variant="outline" onClick={handleDisconnect} className="text-red-600 hover:text-red-700">
                Disconnect
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Sync Card */}
      {isLinked && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-[#1a3f8f]" />
              Sync Courses & Students
            </CardTitle>
            <CardDescription>
              Pull your Canvas courses and match enrolled students to their Student Portal accounts. 
              Students are matched by their email address.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={handleSync} 
              disabled={syncing}
              className="bg-[#1a3f8f] hover:bg-[#15357a]"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Syncing with Canvas...' : 'Sync Now'}
            </Button>

            {syncResult && !syncResult.error && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 text-green-800 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  Sync Complete
                </div>
                <div className="text-sm text-green-700 space-y-1">
                  <p>Instructor: {syncResult.instructor}</p>
                  <p>Courses synced: {syncResult.courses_synced}</p>
                  <p>Students matched: {syncResult.students_synced}</p>
                  <p>Assignments synced: {syncResult.assignments_synced}</p>
                </div>
                {syncResult.course_details?.length > 0 && (
                  <div className="mt-2">
                    <p className="text-xs font-medium text-green-800 mb-1">Course Details:</p>
                    <ul className="text-xs text-green-700 space-y-0.5">
                      {syncResult.course_details.map((c, i) => (
                        <li key={i}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {syncResult?.error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-red-800 font-medium">
                  <AlertCircle className="w-4 h-4" />
                  Sync Failed
                </div>
                <p className="text-sm text-red-700 mt-1">{syncResult.error}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* How it works */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">How It Works</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-sm text-[#4A4A4A]">
            <li>Save your Canvas URL and API token above</li>
            <li>Click "Sync Now" to pull your courses from Canvas</li>
            <li>The system matches Canvas students to seminary students by email address</li>
            <li>Matched students will see their courses, assignments, and grades in the Student Portal</li>
            <li>Run sync again anytime to refresh grades and assignments</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}