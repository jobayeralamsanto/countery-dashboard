import { Wind, Cloud } from "lucide-react";
export default function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <div className="rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30">
      <div className="p-8">
        <h3 className="text-xl font-bold text-black dark:text-foreground mb-6">Current Weather</h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-[#a59d9d29] dark:bg-card/90 rounded-lg border border-border/20">
            <div className="flex items-center gap-3">
              <Cloud className="w-6 h-6 text-blue-400" />
              <span className="text-black dark:text-muted-foreground">Temperature</span>
            </div>
            <span className="text-2xl font-bold text-black dark:text-foreground">{weather.temperature}°C</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-[#a59d9d29] dark:bg-card/90 rounded-lg border border-border/20">
            <div className="flex items-center gap-3">
              <Wind className="w-6 h-6 text-cyan-400" />
              <span className="text-black dark:text-muted-foreground">Wind Speed</span>
            </div>
            <span className="text-2xl font-bold text-black dark:text-foreground">{weather.windspeed} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
}
