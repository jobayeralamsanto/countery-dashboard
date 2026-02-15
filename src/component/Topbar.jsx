export default function Topbar({ toggle, dark }) {
  return (
    <header className="border-b dark:border-border/30 backdrop-blur-sm sticky top-0 z-50 dark:bg-background/80">
      <div className="container mx-auto px-6 py-6 flex flex-wrap gap-5 items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-4xl h-14 font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Country Intelligence</h1>
          <p className="text-md text-black dark:text-muted-foreground">Explore global data and insights</p>
        </div>
        <button onClick={toggle} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 border bg-primary/10 hover:text-black h-10 px-4 py-2 border-primary/30 hover:bg-primary/30 text-black dark:text-white">
          {dark ? "☀️ Light Mode" : " 🌙 Dark Mode"}
        </button>
      </div>
    </header>
  );
}
