import React from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { base44 } from '@/api/base44Client';
import { Upload } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NewsletterReflection({ data, onChange, editing }) {
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const { file_url } = await base44.integrations.Core.UploadFile({ file });
    onChange({ ...data, reflection_image_url: file_url });
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: 0.1 }}
      className="py-10 px-6"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-[var(--tk-blue)] tk-subheading text-sm tracking-widest mb-1">REFLECTIONS</p>
          <h2 className="text-3xl text-[var(--tk-blue)] tk-heading">Message from Dr. Stone</h2>
          <div className="h-1 w-16 mx-auto tk-accent-gradient rounded-full mt-3" />
        </div>

        {editing ? (
          <div className="space-y-4 tk-no-print">
            <Input
              placeholder="Reflection title..."
              value={data.reflection_title || ''}
              onChange={(e) => onChange({ ...data, reflection_title: e.target.value })}
              className="text-lg tk-heading"
            />
            <Textarea
              placeholder="Write the reflection message here..."
              value={data.reflection_body || ''}
              onChange={(e) => onChange({ ...data, reflection_body: e.target.value })}
              className="min-h-[200px] tk-body"
            />
            <div className="flex items-center gap-3">
              <Button variant="outline" asChild className="cursor-pointer">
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
              <h3 className="text-xl text-[var(--tk-blue)] tk-subheading mb-4 text-center italic">
                "{data.reflection_title}"
              </h3>
            )}
            {data.reflection_image_url && (
              <img src={data.reflection_image_url} alt="" className="w-full max-h-64 object-cover rounded-lg mb-6" />
            )}
            <p className="text-gray-700 leading-relaxed tk-body whitespace-pre-wrap">
              {data.reflection_body || 'No reflection added yet.'}
            </p>
          </div>
        )}
      </div>
    </motion.section>
  );
}