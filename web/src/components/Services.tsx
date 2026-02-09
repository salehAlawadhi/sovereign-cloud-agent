import { Umbrella, Shield, Home, Warehouse, Hammer, Thermometer, PaintBucket, Waves, Grid } from 'lucide-react'

const icons = {
  umbrellas: Umbrella,
  screens: Shield,
  pergolas: Home,
  hangars: Warehouse,
  renovation: Hammer,
  insulation: Thermometer,
  paints: PaintBucket,
  pipes: Waves,
  mesh: Grid,
}

export default function Services({ dict }: { dict: any }) {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{dict.services.title}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{dict.services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(dict.services).map(([key, service]: [string, any]) => {
                if (key === 'title' || key === 'subtitle') return null
                const Icon = icons[key as keyof typeof icons] || Home

                return (
                    <div key={key} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 group">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition">
                            <Icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{service.description}</p>
                    </div>
                )
            })}
        </div>
      </div>
    </section>
  )
}
