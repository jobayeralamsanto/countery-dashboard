/* eslint-disable react/prop-types */
import { MapPin, Users, Clock, DollarSign, Cloud } from "lucide-react";
export default function CountryCards({ country, weather }) {
  if (!weather) return null;
  return (
    <div>
      <div className="dark:bg-gradient-to-br from-card to-card/50 rounded-lg border border-primary/40 overflow-hidden mb-10">
        <div className="p-8 flex items-start justify-between">
          <div className="flex flex-wrap items-start gap-6">
            <img src={country.flags.svg} className="h-20 object-cover rounded-md" />
            <div>
              <h2 className="text-4xl font-bold text-black dark:text-foreground mb-3">{country.name.common}</h2>
              <p className="text-muted-foreground text-sm">
                <MapPin className="inline w-4 h-4 mr-1" />
                Capital: {country.capital[0]}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="dark:bg-gradient-to-br from-card to-card/50 rounded-lg border border-primary/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-black dark:text-muted-foreground uppercase tracking-wider">Population</h3>
              <Users className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-black dark:text-foreground">{(country.population / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-black dark:text-muted-foreground mt-2">{country.population.toLocaleString()}</p>
          </div>
        </div>

        <div className="dark:bg-gradient-to-br from-card to-card/50 rounded-lg border border-primary/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-black dark:text-muted-foreground uppercase tracking-wider">Currency</h3>
              <DollarSign className="w-5 h-5 text-secondary" />
            </div>
            <p className="text-2xl font-bold text-black dark:text-foreground">{Object.values(country.currencies)[0].name}</p>
            <p className="text-xs text-black dark:text-muted-foreground mt-2">Official currency</p>
          </div>
        </div>

        <div className="dark:bg-gradient-to-br from-card to-card/50 rounded-lg border border-primary/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-black dark:text-muted-foreground uppercase tracking-wider">Timezone</h3>
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <p className="text-2xl font-bold text-black dark:text-foreground">{country.timezones[0]}</p>
            <p className="text-xs text-black dark:text-muted-foreground mt-2">GMT offset</p>
          </div>
        </div>

        <div className="dark:bg-gradient-to-br from-card to-card/50 rounded-lg border border-primary/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-black dark:text-muted-foreground uppercase tracking-wider">Temperature</h3>
              <Cloud className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-3xl font-bold text-black dark:text-foreground">{weather.temperature}°C</p>
            <p className="text-xs text-black dark:text-muted-foreground mt-2">Current weather</p>
          </div>
        </div>
      </div>
    </div>
  );
}
