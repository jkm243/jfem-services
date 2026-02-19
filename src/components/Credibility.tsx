import { Award, Globe2, Users, CheckCircle } from 'lucide-react';

const stats = [
  {
    icon: Globe2,
    value: '50+',
    label: 'Pays Couverts',
    description: 'Présence internationale'
  },
  {
    icon: Users,
    value: '1000+',
    label: 'Clients Satisfaits',
    description: 'Entreprises et particuliers'
  },
  {
    icon: Award,
    value: '15+',
    label: 'Années d\'Expérience',
    description: 'Excellence et expertise'
  },
  {
    icon: CheckCircle,
    value: '99%',
    label: 'Taux de Satisfaction',
    description: 'Service de qualité'
  }
];

const features = [
  'Expertise reconnue internationalement',
  'Réseau de partenaires fiables',
  'Service client disponible 24/7',
  'Solutions personnalisées',
  'Engagement qualité et sécurité',
  'Transparence et professionnalisme'
];

export default function Credibility() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pourquoi Choisir JFEM Services?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une expertise internationale reconnue et un engagement sans faille envers l'excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-600 transition-all duration-300">
                <stat.icon className="text-emerald-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</div>
              <div className="text-sm text-gray-600">{stat.description}</div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Notre Engagement envers l'Excellence
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Depuis plus de 15 ans, JFEM Services accompagne les entreprises et les particuliers dans leurs projets internationaux avec professionnalisme et expertise.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Notre mission est de fournir des solutions intégrées de haute qualité qui répondent aux exigences les plus strictes de nos clients à travers le monde.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-2 bg-white p-4 rounded-lg shadow-sm"
                >
                  <CheckCircle className="text-emerald-600 flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-sm text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
