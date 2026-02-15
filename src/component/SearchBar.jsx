/* eslint-disable react/prop-types */
import { Search } from "lucide-react";
export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative max-w-md">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <input type="text" placeholder="Search country..." value={value} onChange={(e) => onChange(e.target.value)} className="pl-12 w-full dark:bg-card dark:border-border/50 focus:border-primary/50 dark:text-foreground placeholder:text-muted-foreground h-11 rounded-lg border border-gray-300" />
    </div>
  );
}
