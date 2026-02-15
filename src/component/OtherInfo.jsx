/* eslint-disable react/prop-types */
import { MapPin, MapPinned, LandPlot, Languages } from "lucide-react";

export default function OtherInfo({ country }) {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-black dark:text-muted-foreground uppercase tracking-wider">Capital</h3>
            <MapPin className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-black dark:text-white">{country.capital[0]}</p>
        </div>
        <div className="p-8 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-black dark:text-muted-foreground uppercase tracking-wider">Region</h3>
            <MapPinned className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-black dark:text-white">{country.region}</p>
        </div>
        <div className="p-8 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-black dark:text-muted-foreground uppercase tracking-wider">Language</h3>
            <Languages className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-black dark:text-white">{Object.values(country.languages)[0]}</p>
        </div>
        <div className="p-8 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-black dark:text-muted-foreground uppercase tracking-wider">independent</h3>
            <LandPlot className="w-5 h-5 text-primary" />
          </div>
          <p className="text-3xl font-bold text-black dark:text-white">{country.independent ? "Yes" : "No"}</p>
        </div>
      </div>
    </div>
  );
}
