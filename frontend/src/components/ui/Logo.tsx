export default function Logo({ className = "w-8 h-8", animate = false }: { className?: string, animate?: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full ${animate ? "animate-spin-slow" : ""}`}
        style={animate ? { animationDuration: "20s" } : {}}
      >
        <defs>
          <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" /> {/* Indigo */}
            <stop offset="100%" stopColor="#8B5CF6" /> {/* Violet */}
          </linearGradient>
        </defs>
        
        {/* Orbits */}
        <circle cx="50" cy="50" r="35" stroke="url(#logo-gradient)" strokeWidth="4" strokeDasharray="12 12" className="opacity-30" />
        <circle cx="50" cy="50" r="20" stroke="url(#logo-gradient)" strokeWidth="2" className="opacity-50" />
        
        {/* Core Node */}
        <circle cx="50" cy="50" r="12" fill="url(#logo-gradient)" />
        
        {/* Orbiting Nodes */}
        <circle cx="15" cy="50" r="6" fill="url(#logo-gradient)" />
        <circle cx="75" cy="25" r="5" fill="url(#logo-gradient)" />
        <circle cx="65" cy="80" r="7" fill="url(#logo-gradient)" />
        
        {/* Connecting Lines */}
        <path d="M50 50 L15 50" stroke="url(#logo-gradient)" strokeWidth="2" className="opacity-60" />
        <path d="M50 50 L75 25" stroke="url(#logo-gradient)" strokeWidth="2" className="opacity-60" />
        <path d="M50 50 L65 80" stroke="url(#logo-gradient)" strokeWidth="2" className="opacity-60" />
      </svg>
    </div>
  );
}
