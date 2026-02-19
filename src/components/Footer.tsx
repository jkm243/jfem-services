import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">
                JF
              </div>
              <div>
                <div className="font-bold text-white">JFEM SERVICES</div>
                <div className="text-xs">Solutions Globales</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Votre partenaire global pour des solutions intégrées dans le transport, l'aviation, le consulting et bien plus.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-700 transition">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-700 transition">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-700 transition">
                <Linkedin size={16} />
              </a>
              <a href="#" className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-700 transition">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/voyage-tourisme" className="hover:text-emerald-400 transition">Voyage & Tourisme</a></li>
              <li><a href="/fret-international" className="hover:text-emerald-400 transition">Fret International</a></li>
              <li><a href="/aviation-charter" className="hover:text-emerald-400 transition">Aviation & Charter</a></li>
              <li><a href="/vehicules-blindes" className="hover:text-emerald-400 transition">Véhicules Blindés</a></li>
              <li><a href="/consulting" className="hover:text-emerald-400 transition">Consulting</a></li>
              <li><a href="/projets-agricoles" className="hover:text-emerald-400 transition">Projets Agricoles</a></li>
              <li><a href="/import-export" className="hover:text-emerald-400 transition">Import / Export</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Entreprise</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/a-propos" className="hover:text-emerald-400 transition">À Propos</a></li>
              <li><a href="/contact" className="hover:text-emerald-400 transition">Contact</a></li>
              <li><a href="/espace-client" className="hover:text-emerald-400 transition">Espace Client</a></li>
              <li><a href="/mentions-legales" className="hover:text-emerald-400 transition">Mentions Légales</a></li>
              <li><a href="/confidentialite" className="hover:text-emerald-400 transition">Politique de Confidentialité</a></li>
              <li><a href="/cgv" className="hover:text-emerald-400 transition">CGV</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 text-emerald-400 flex-shrink-0" />
                <span>123 Avenue des Champs-Élysées<br />75008 Paris, France</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-emerald-400 flex-shrink-0" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-emerald-400 flex-shrink-0" />
                <span>contact@jfemservices.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-center md:text-left">
            © 2026 JFEM SERVICES. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <span>Langues:</span>
            <button className="hover:text-emerald-400 transition font-medium">Français</button>
            <span className="text-gray-600">|</span>
            <button className="hover:text-emerald-400 transition">English</button>
            <span className="text-gray-600">|</span>
            <button className="hover:text-emerald-400 transition">Português</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
