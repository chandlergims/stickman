export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-center items-center h-12">
          <a href="/" className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 40 40" className="text-gray-900">
              {/* Head */}
              <circle cx="20" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
              {/* Body */}
              <line x1="20" y1="12" x2="20" y2="24" stroke="currentColor" strokeWidth="2"/>
              {/* Arms */}
              <line x1="20" y1="16" x2="14" y2="20" stroke="currentColor" strokeWidth="2"/>
              <line x1="20" y1="16" x2="26" y2="20" stroke="currentColor" strokeWidth="2"/>
              {/* Legs */}
              <line x1="20" y1="24" x2="14" y2="32" stroke="currentColor" strokeWidth="2"/>
              <line x1="20" y1="24" x2="26" y2="32" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span className="text-lg font-bold text-gray-900">Stickman</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
