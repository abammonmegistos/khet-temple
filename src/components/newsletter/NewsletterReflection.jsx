import React from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { base44 } from '@/api/base44Client';
import { Upload } from 'lucide-react';

export default function NewsletterReflection({ data, onChange, editing }) {
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    onChange({ ...data, reflection_image_url: file_url });
  };

  return (
    <div>
      <div className="mb-6">
        <p className="text-[#2697ff] tk-subheading text-xs tracking-widest mb-1 uppercase">Reflections</p>
        <h2 className="text-2xl text-[#1a1a1a] tk-heading">Message from Dr. Stone</h2>
        <div className="h-1 w-12 tk-accent-gradient rounded-full mt-2" />
      </div>

      {editing ? (
        <div className="space-y-4 tk-no-print">
          <Input
            placeholder="Reflection title..."
            value={data.reflection_title || ''}
            onChange={(e) => onChange({ ...data, reflection_title: e.target.value })}
            className="text-lg tk-heading bg-[#f1eee7] border-[#d4cfc5]"
          />
          <Textarea
            placeholder="Write the reflection message here..."
            value={data.reflection_body || ''}
            onChange={(e) => onChange({ ...data, reflection_body: e.target.value })}
            className="min-h-[200px] tk-body bg-[#f1eee7] border-[#d4cfc5]"
          />
          <div className="flex items-center gap-3">
            <Button variant="outline" asChild className="cursor-pointer border-[#d4cfc5]">
              <label>
                <Upload className="w-4 h-4 mr-2" />
                Upload Image
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </Button>
            {data.reflection_image_url && (
              <img src={data.reflection_image_url} alt="" className="h-16 w-16 object-cover rounded" />
            )}
          </div>
        </div>
      ) : (
        <div>
          {data.reflection_title && (
            <h3 className="text-xl text-[#2697ff] tk-subheading mb-4 italic">
              "{data.reflection_title}"
            </h3>
          )}
          {data.reflection_image_url && (
            <img src={data.reflection_image_url} alt="" className="w-full max-h-56 object-cover rounded-lg mb-5" />
          )}
          <p className="text-[#2a2a2a] leading-relaxed tk-body whitespace-pre-wrap">
            {data.reflection_body || 'No reflection added yet.'}
          </p>
        </div>
      )}
    </div>
  );
}