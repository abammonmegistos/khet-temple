import React from 'react';
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const months = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

export default function NewsletterHeader({ data, onChange, editing }) {
  const currentYear = new Date().getFullYear();
  const years = [currentYear - 1, currentYear, currentYear + 1];

  return (
    <div className="text-center py-12 px-6 tk-gradient relative overflow-hidden">
      <div className="absolute inset-0 bg-black/5" />
      <div className="absolute top-4 left-4 w-24 h-24 rounded-full border border-[var(--tk-yellow)]/20" />
      <div className="absolute bottom-4 right-4 w-32 h-32 rounded-full border border-[var(--tk-green)]/20" />
      
      <div className="relative z-10">
        <p className="text-[var(--tk-yellow)] tk-subheading text-sm tracking-[0.3em] mb-2">TEMPLE KHET</p>
        <h1 className="text-4xl md:text-5xl text-white tk-heading mb-2">Monthly Newsletter</h1>
        <div className="h-1 w-20 mx-auto tk-accent-gradient rounded-full my-4" />
        
        {editing ? (
          <div className="flex items-center justify-center gap-3 mt-4">
            <Select value={data.month} onValueChange={(v) => onChange({ ...data, month: v })}>
              <SelectTrigger className="w-40 bg-white/10 border-white/30 text-white">
                <SelectValue placeholder="Month" />
              </SelectTrigger>
              <SelectContent>
                {months.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={String(data.year)} onValueChange={(v) => onChange({ ...data, year: Number(v) })}>
              <SelectTrigger className="w-28 bg-white/10 border-white/30 text-white">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                {years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        ) : (
          <p className="text-xl text-white/80 tk-body">{data.month} {data.year}</p>
        )}
      </div>
    </div>
  );
}