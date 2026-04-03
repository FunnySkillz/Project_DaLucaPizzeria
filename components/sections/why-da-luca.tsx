import { Flame, Leaf, Clock } from "lucide-react"

const features = [
  {
    icon: Flame,
    title: "Holzofen",
    description: "Traditioneller Steinofen bei 450°C für die perfekte Kruste",
  },
  {
    icon: Leaf,
    title: "Frische Zutaten",
    description: "Importiertes italienisches Mehl, San Marzano Tomaten, Büffelmozzarella",
  },
  {
    icon: Clock,
    title: "Schnelle Lieferung",
    description: "Heiße Pizza in 30 Minuten oder weniger bei dir",
  },
]

export function WhyDaLuca() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          Warum Da Luca?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-5">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
