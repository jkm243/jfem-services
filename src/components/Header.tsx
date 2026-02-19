import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('FR');

  const languages = [
    { code: 'FR', label: 'Français' },
    { code: 'EN', label: 'English' },
    { code: 'PT', label: 'Português' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="bg-emerald-700 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <span>contact@jfemservices.com</span>
            <span>+33 1 23 45 67 89</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            <select
              value={currentLang}
              onChange={(e) => setCurrentLang(e.target.value)}
              className="bg-transparent border-none outline-none cursor-pointer"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code} className="text-gray-900">
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              JF
            </div>
            <div>
              <div className="font-bold text-xl text-gray-900">JFEM SERVICES</div>
              <div className="text-xs text-gray-600">Solutions Globales Intégrées</div>
            </div>
          </div>

          <button
            className="lg:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <ul className="hidden lg:flex gap-8 items-center">
            <li><a href="/" className="text-gray-700 hover:text-emerald-600 font-medium transition">Accueil</a></li>
            <li><a href="/a-propos" className="text-gray-700 hover:text-emerald-600 font-medium transition">À Propos</a></li>
            <li className="relative group">
              <button className="text-gray-700 hover:text-emerald-600 font-medium transition">
                Nos Services
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <ul className="py-2">
                  <li><a href="/voyage-tourisme" className="block px-4 py-2 hover:bg-emerald-50 text-gray-700">Voyage & Tourisme</a></li>
                  <li><a href="/fret-international" className="block px-4 py-2 hover:bg-emerald-50 text-gray-700">Fret International</a></li>
                  <li><a href="/aviation-charter" className="block px-4 py-2 hover:bg-emerald-50 text-gray-700">Aviation & Charter</a></li>
                  <li><a href="/vehicules-blindes" className="block px-4 py-2 hover:bg-emerald-50 text-gray-700">Véhicules Blindés</a></li>
                  <li><a href="/consulting" className="block px-4 py-2 hover:bg-emerald-50 text-gray-700">Consulting</a></li>
                  <li><a href="/projets-agricoles" className="block px-4 py-2 hover:bg-emerald-50 text-gray-700">Projets Agricoles</a></li>
                  <li><a href="/import-export" className="block px-4 py-2 hover:bg-emerald-50 text-gray-700">Import / Export</a></li>
                </ul>
              </div>
            </li>
            <li><a href="/contact" className="text-gray-700 hover:text-emerald-600 font-medium transition">Contact</a></li>
            <li>
              <a
                href="/espace-client"
                className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition font-medium"
              >
                Espace Client
              </a>
            </li>
          </ul>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t pt-4">
            <ul className="space-y-3">
              <li><a href="/" className="block text-gray-700 hover:text-emerald-600 font-medium">Accueil</a></li>
              <li><a href="/a-propos" className="block text-gray-700 hover:text-emerald-600 font-medium">À Propos</a></li>
              <li className="text-gray-900 font-semibold">Nos Services</li>
              <li><a href="/voyage-tourisme" className="block pl-4 text-gray-600 hover:text-emerald-600">Voyage & Tourisme</a></li>
              <li><a href="/fret-international" className="block pl-4 text-gray-600 hover:text-emerald-600">Fret International</a></li>
              <li><a href="/aviation-charter" className="block pl-4 text-gray-600 hover:text-emerald-600">Aviation & Charter</a></li>
              <li><a href="/vehicules-blindes" className="block pl-4 text-gray-600 hover:text-emerald-600">Véhicules Blindés</a></li>
              <li><a href="/consulting" className="block pl-4 text-gray-600 hover:text-emerald-600">Consulting</a></li>
              <li><a href="/projets-agricoles" className="block pl-4 text-gray-600 hover:text-emerald-600">Projets Agricoles</a></li>
              <li><a href="/import-export" className="block pl-4 text-gray-600 hover:text-emerald-600">Import / Export</a></li>
              <li><a href="/contact" className="block text-gray-700 hover:text-emerald-600 font-medium">Contact</a></li>
              <li>
                <a
                  href="/espace-client"
                  className="block bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition font-medium text-center"
                >
                  Espace Client
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
