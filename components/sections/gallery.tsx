import Image from "next/image"

const galleryImages = [
  { src: "/images/pizza-margherita.jpg", alt: "Margherita Pizza" },
  { src: "/images/pizza-diavola.jpg", alt: "Diavola Pizza" },
  { src: "/images/pasta-carbonara.jpg", alt: "Pasta Carbonara" },
  { src: "/images/pizza-prosciutto.jpg", alt: "Prosciutto Pizza" },
  { src: "/images/salad-caprese.jpg", alt: "Caprese Salad" },
  { src: "/images/tiramisu.jpg", alt: "Tiramisu" },
]

export function Gallery() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
          Frisch aus unserer Küche
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-lg group"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
