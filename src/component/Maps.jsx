export default function Maps({ country }) {
  if (!country?.latlng) return null;

  const [lat, lng] = country.latlng;

  const mapUrl = `https://www.google.com/maps?q=${lat},${lng}&z=5&output=embed`;

  return (
    <div className="map p-8 dark:bg-gradient-to-br from-card to-card/50 rounded-lg border border-primary/40 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
      <h2 className="text-sm font-semibold text-black dark:text-muted-foreground uppercase tracking-wider mb-4">Location of {country.name.common}</h2>

      <div className="w-full h-64 rounded-md overflow-hidden">
        <iframe src={mapUrl} className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </div>
  );
}
