import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const months = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

export default function NewsletterHeader({ data, onChange, editing }) {
  const currentYear = new Date().getFullYear();
  const years = [currentYear - 1, currentYear, currentYear + 1];

  return (
    <div className="relative overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#0d3b7a]/80 to-[#0d5bbf]/70" />
      
      {/* Decorative elements */}
      <div className="absolute top-6 left-6 w-28 h-28 rounded-full border border-[#fffd7e]/15" />
      <div className="absolute bottom-6 right-6 w-36 h-36 rounded-full border border-[#bdf0bd]/15" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-white/5" />
      
      <div className="relative z-10 text-center py-16 md:py-20 px-6">
        <div className="h-1 w-20 mx-auto tk-accent-gradient rounded-full mb-6" />
        
        <p className="text-[#fffd7e] tk-subheading text-sm tracking-[0.4em] mb-3 uppercase">Temple Khet</p>
        <h1 className="text-5xl md:text-6xl text-white tk-heading mb-3">Monthly Newsletter</h1>
        <div className="h-1 w-20 mx-auto tk-accent-gradient rounded-full my-5" />
        
        {editing ? (
          <div className="flex items-center justify-center gap-3 mt-4 tk-no-print">
            <Select value={data.month} onValueChange={(v) => onChange({ ...data, month: v })}>
              <SelectTrigger className="w-40 bg-white/10 border-white/30 text-white backdrop-blur-sm">
                <SelectValue placeholder="Month" />
              </SelectTrigger>
              <SelectContent>
                {months.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={String(data.year)} onValueChange={(v) => onChange({ ...data, year: Number(v) })}>
              <SelectTrigger className="w-28 bg-white/10 border-white/30 text-white backdrop-blur-sm">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                {years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        ) : (
          <p className="text-2xl text-white/90 tk-body tracking-wide">{data.month} {data.year}</p>
        )}
        
        <div className="h-1 w-20 mx-auto tk-accent-gradient rounded-full mt-6" />
      </div>
    </div>
  );
}