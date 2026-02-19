export default function Partners() {
  const partners = [
    { name: 'Partner 1', logo: 'https://via.placeholder.com/150x60/059669/FFFFFF?text=Partner+1' },
    { name: 'Partner 2', logo: 'https://via.placeholder.com/150x60/059669/FFFFFF?text=Partner+2' },
    { name: 'Partner 3', logo: 'https://via.placeholder.com/150x60/059669/FFFFFF?text=Partner+3' },
    { name: 'Partner 4', logo: 'https://via.placeholder.com/150x60/059669/FFFFFF?text=Partner+4' },
    { name: 'Partner 5', logo: 'https://via.placeholder.com/150x60/059669/FFFFFF?text=Partner+5' },
    { name: 'Partner 6', logo: 'https://via.placeholder.com/150x60/059669/FFFFFF?text=Partner+6' },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nos Partenaires de Confiance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nous collaborons avec les leaders mondiaux pour vous offrir le meilleur service
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition grayscale hover:grayscale-0"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-full h-auto object-contain opacity-60 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Intéressé par un partenariat avec JFEM Services?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition"
          >
            Devenir partenaire →
          </a>
        </div>
      </div>
    </section>
  );
}
