import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Maria S.",
    text: "Beste Pizza in Linz. Die Margherita schmeckt wie in Neapel.",
    rating: 5,
  },
  {
    name: "Thomas K.",
    text: "Schnelle Lieferung, immer heiß. Unsere erste Wahl für Freitagabende.",
    rating: 5,
  },
  {
    name: "Anna M.",
    text: "Frische Zutaten machen den Unterschied. Die Diavola ist fantastisch!",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          Was unsere Gäste sagen
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="p-6 bg-background rounded-lg border border-border"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-primary text-primary"
                  />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-4">
                &quot;{testimonial.text}&quot;
              </p>
              <p className="text-sm font-medium text-muted-foreground">
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
