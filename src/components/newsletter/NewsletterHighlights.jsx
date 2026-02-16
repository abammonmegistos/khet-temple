import React from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { base44 } from '@/api/base44Client';
import { Plus, Trash2, Upload } from 'lucide-react';

export default function NewsletterHighlights({ data, onChange, editing }) {
  const highlights = data.community_highlights || [];

  const addHighlight = () => {
    onChange({ ...data, community_highlights: [...highlights, { title: '', body: '', image_url: '' }] });
  };

  const updateHighlight = (index, field, value) => {
    const updated = [...highlights];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, community_highlights: updated });
  };

  const removeHighlight = (index) => {
    onChange({ ...data, community_highlights: highlights.filter((_, i) => i !== index) });
  };

  const handleImageUpload = async (index, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    updateHighlight(index, 'image_url', file_url);
  };

  return (
    <div>
      <div className="mb-6">
        <p className="text-[#2697ff] tk-subheading text-xs tracking-widest mb-1 uppercase">Community</p>
        <h2 className="text-2xl text-[#1a1a1a] tk-heading">Highlights</h2>
        <div className="h-1 w-12 tk-accent-gradient rounded-full mt-2" />
      </div>

      {editing ? (
        <div className="space-y-4 tk-no-print">
          {highlights.map((h, i) => (
            <div key={i} className="p-4 border border-[#d4cfc5] rounded-lg bg-[#e8e4dc] space-y-2">
              <div className="flex items-center gap-2">
                <Input placeholder="Highlight title" value={h.title} onChange={(e) => updateHighlight(i, 'title', e.target.value)} className="tk-subheading bg-[#f1eee7] border-[#d4cfc5]" />
                <Button variant="ghost" size="icon" onClick={() => removeHighlight(i)} className="text-red-500 hover:text-red-700 flex-shrink-0">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
              <Textarea placeholder="Highlight details..." value={h.body} onChange={(e) => updateHighlight(i, 'body', e.target.value)} className="tk-body bg-[#f1eee7] border-[#d4cfc5]" />
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" asChild className="cursor-pointer border-[#d4cfc5]">
                  <label>
                    <Upload className="w-4 h-4 mr-2" />
                    Image
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(i, e)} className="hidden" />
                  </label>
                </Button>
                {h.image_url && <img src={h.image_url} alt="" className="h-12 w-12 object-cover rounded" />}
              </div>
            </div>
          ))}
          <Button variant="outline" onClick={addHighlight} className="w-full border-dashed border-[#d4cfc5]">
            <Plus className="w-4 h-4 mr-2" /> Add Highlight
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {highlights.length === 0 ? (
            <p className="text-[#6b6b6b] tk-body">No community highlights this month.</p>
          ) : highlights.map((h, i) => (
            <div key={i} className="rounded-lg overflow-hidden border border-[#d4cfc5] bg-[#e8e4dc]">
              {h.image_url && <img src={h.image_url} alt="" className="w-full h-36 object-cover" />}
              <div className="p-4">
                <h3 className="text-base text-[#2697ff] tk-subheading font-semibold">{h.title}</h3>
                <p className="text-[#2a2a2a] tk-body mt-1 whitespace-pre-wrap text-sm">{h.body}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}