import { Plane, Ship, Shield, Building2, TrendingUp, Wheat, Package, Palmtree } from 'lucide-react';

const services = [
  {
    icon: Palmtree,
    title: 'Voyage & Tourisme',
    description: 'Voyages organisés haut de gamme, réservations d\'hôtels de luxe et expériences VIP sur mesure.',
    link: '/voyage-tourisme',
    color: 'bg-blue-500'
  },
  {
    icon: Ship,
    title: 'Fret International',
    description: 'Transport maritime et aérien de marchandises avec suivi en temps réel et dédouanement complet.',
    link: '/fret-international',
    color: 'bg-indigo-500'
  },
  {
    icon: Plane,
    title: 'Aviation & Charter',
    description: 'Location d\'avions privés, vols charter et leasing d\'aéronefs pour vos déplacements professionnels.',
    link: '/aviation-charter',
    color: 'bg-sky-500'
  },
  {
    icon: Shield,
    title: 'Véhicules Blindés & VIP',
    description: 'Vente et location de véhicules blindés, transferts sécurisés et mobilité VIP haut de gamme.',
    link: '/vehicules-blindes',
    color: 'bg-slate-500'
  },
  {
    icon: Building2,
    title: 'Consulting International',
    description: 'Conseil stratégique, études de marché, développement commercial et accompagnement à l\'export.',
    link: '/consulting',
    color: 'bg-violet-500'
  },
  {
    icon: Wheat,
    title: 'Projets Agricoles',
    description: 'Développement de projets agricoles, agro-industrie et solutions durables pour l\'agriculture.',
    link: '/projets-agricoles',
    color: 'bg-green-600'
  },
  {
    icon: Package,
    title: 'Import / Export',
    description: 'Commerce international, sourcing de produits et gestion complète de vos opérations d\'import-export.',
    link: '/import-export',
    color: 'bg-orange-500'
  },
  {
    icon: TrendingUp,
    title: 'Solutions sur Mesure',
    description: 'Des solutions personnalisées adaptées à vos besoins spécifiques et à votre secteur d\'activité.',
    link: '/contact',
    color: 'bg-emerald-500'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos Pôles d'Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions intégrées et professionnelles pour répondre à tous vos besoins internationaux
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <a
              key={index}
              href={service.link}
              className="group bg-white rounded-xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-14 h-14 ${service.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <service.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <span className="text-emerald-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                En savoir plus
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
