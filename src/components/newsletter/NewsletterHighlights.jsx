import React from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { base44 } from '@/api/base44Client';
import { Plus, Trash2, Upload } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { motion } from 'framer-motion';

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
    <motion.section 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: 0.4 }}
      className="py-10 px-6 bg-[var(--tk-green)]/15"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-[var(--tk-blue)] tk-subheading text-sm tracking-widest mb-1">COMMUNITY</p>
          <h2 className="text-3xl text-[var(--tk-blue)] tk-heading">Highlights</h2>
          <div className="h-1 w-16 mx-auto tk-accent-gradient rounded-full mt-3" />
        </div>

        {editing ? (
          <div className="space-y-4 tk-no-print">
            {highlights.map((h, i) => (
              <div key={i} className="p-4 border border-[var(--tk-blue)]/20 rounded-lg bg-white space-y-2">
                <div className="flex items-center gap-2">
                  <Input placeholder="Highlight title" value={h.title} onChange={(e) => updateHighlight(i, 'title', e.target.value)} className="tk-subheading" />
                  <Button variant="ghost" size="icon" onClick={() => removeHighlight(i)} className="text-red-500 hover:text-red-700 flex-shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <Textarea placeholder="Highlight details..." value={h.body} onChange={(e) => updateHighlight(i, 'body', e.target.value)} className="tk-body" />
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" asChild className="cursor-pointer">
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
            <Button variant="outline" onClick={addHighlight} className="w-full border-dashed border-[var(--tk-blue)]/30">
              <Plus className="w-4 h-4 mr-2" /> Add Highlight
            </Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-5">
            {highlights.length === 0 ? (
              <p className="col-span-2 text-center text-gray-500 tk-body">No community highlights this month.</p>
            ) : highlights.map((h, i) => (
              <Card key={i} className="border-none shadow-md hover:shadow-lg transition-all overflow-hidden">
                {h.image_url && <img src={h.image_url} alt="" className="w-full h-40 object-cover" />}
                <CardContent className="p-5">
                  <h3 className="text-lg text-[var(--tk-blue)] tk-subheading font-semibold">{h.title}</h3>
                  <p className="text-gray-700 tk-body mt-1 whitespace-pre-wrap">{h.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}