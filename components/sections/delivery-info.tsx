import { MapPin, Truck, CreditCard } from "lucide-react"

const deliveryDetails = [
  {
    icon: MapPin,
    title: "Liefergebiet",
    info: "Linz Zentrum + 5km Umkreis",
  },
  {
    icon: Truck,
    title: "Lieferzeit",
    info: "30-45 Min. durchschnittlich",
  },
  {
    icon: CreditCard,
    title: "Zahlung",
    info: "Bar, Karte, PayPal",
  },
]

export function DeliveryInfo() {
  return (
    <section id="delivery" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-center mb-4">
            Lieferung
          </h2>
          <p className="text-center text-muted-foreground mb-10">
            Gratis Lieferung ab €25 Bestellwert
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {deliveryDetails.map((detail) => (
              <div
                key={detail.title}
                className="flex flex-col items-center text-center p-6 bg-card rounded-lg border border-border"
              >
                <detail.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-1">
                  {detail.title}
                </h3>
                <p className="text-sm text-muted-foreground">{detail.info}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-primary/10 rounded-lg text-center">
            <p className="text-sm text-foreground">
              <span className="font-semibold">Mindestbestellwert:</span> €15 |{" "}
              <span className="font-semibold">Liefergebühr:</span> €2.90 (gratis ab €25)
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
