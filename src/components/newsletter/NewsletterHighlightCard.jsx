import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { ImagePlus, X, Sparkles } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { base44 } from '@/api/base44Client';

export default function NewsletterHighlightCard({ highlight, index, onUpdate, onRemove, editable }) {
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    onUpdate(index, { ...highlight, image_url: file_url });
  };

  if (!editable) {
    return (
      <Card className="border-none shadow-md overflow-hidden">
        <CardContent className="p-6">
          <div className="flex gap-4">
            {highlight.image_url && (
              <img src={highlight.image_url} alt="" className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
            )}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-[#C9A227]" />
                <h4 className="font-serif text-[#2D1B4E]">{highlight.title}</h4>
              </div>
              <p className="text-sm text-[#4A4A4A] leading-relaxed">{highlight.body}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-dashed border-[#C9A227]/40 bg-white">
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <span className="text-xs font-medium text-[#C9A227]">Highlight {index + 1}</span>
          <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => onRemove(index)}>
            <X className="w-4 h-4 text-red-400" />
          </Button>
        </div>
        <Input placeholder="Highlight title" value={highlight.title || ''} onChange={(e) => onUpdate(index, { ...highlight, title: e.target.value })} />
        <Textarea placeholder="Details" value={highlight.body || ''} onChange={(e) => onUpdate(index, { ...highlight, body: e.target.value })} className="h-20" />
        <div>
          {highlight.image_url ? (
            <div className="relative">
              <img src={highlight.image_url} alt="" className="w-full h-32 object-cover rounded-lg" />
              <Button size="icon" variant="destructive" className="absolute top-1 right-1 h-6 w-6" onClick={() => onUpdate(index, { ...highlight, image_url: '' })}>
                <X className="w-3 h-3" />
              </Button>
            </div>
          ) : (
            <label className="flex items-center gap-2 cursor-pointer text-sm text-[#4A4A4A] hover:text-[#C9A227] transition-colors">
              <ImagePlus className="w-4 h-4" />
              Upload image
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          )}
        </div>
      </CardContent>
    </Card>
  );
}