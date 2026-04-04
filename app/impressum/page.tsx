import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Impressum & AGB | Pizzeria Da Luca",
  description:
    "Impressum und Allgemeine Geschäftsbedingungen der Pizzeria Da Luca in Linz.",
}

export default function ImpressumPage() {
  return (
    <>
      <Header />
      <main className="pb-20 pt-16 md:pt-20">
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl space-y-10">
              <div className="space-y-3">
                <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
                  Impressum & AGB
                </h1>
                <p className="text-muted-foreground">
                  Rechtliche Informationen der Pizzeria Da Luca Linz.
                </p>
              </div>

              <section className="rounded-lg border border-border bg-card p-6 md:p-8">
                <h2 className="font-serif text-3xl font-bold text-foreground">
                  Impressum
                </h2>
                <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    <span className="font-semibold text-foreground">
                      Für den Inhalt verantwortlich:
                    </span>
                    <br />
                    Pizzeria Da Luca Linz
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">
                      Adresse:
                    </span>
                    <br />
                    Werndlstrasse 21, 4020 Linz
                    <br />
                    Österreich
                  </p>
                  <p>
                    <a
                      href="mailto:dalucalinz4020@gmail.com"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      dalucalinz4020@gmail.com
                    </a>
                    {" | "}
                    <a
                      href="https://pizzeriadaluca.orderboy.at"
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      https://pizzeriadaluca.orderboy.at
                    </a>
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Telefon:</span>
                    <br />
                    0732 330104
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">
                      Geschäftsführer:
                    </span>
                    <br />
                    Mustafa Uzun
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">
                      Firmenbuchnummer:
                    </span>
                    <br />-
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">UID:</span>
                    <br />-
                  </p>
                  <p>
                    (Informationspflicht lt. §5 E-Commerce Gesetz, §14
                    Unternehmensgesetzbuch bzw. §63 Gewerbeordnung und
                    Offenlegungspflicht lt. §25 Mediengesetz) Eintrag in der
                    Firmendatenbank der WKO:
                  </p>
                </div>
              </section>

              <section className="rounded-lg border border-border bg-card p-6 md:p-8">
                <h2 className="font-serif text-3xl font-bold text-foreground">
                  Quellenangabe der Bilder
                </h2>
                <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Die Website verwendet unter anderem auch Bilder von
                    Shutterstock, Inc. Bilder und Grafiken von Shutterstock
                    unterliegen dem Urheberrecht. Unerlaubte Verwendung,
                    Reproduktion oder Weitergabe einzelner Inhalte oder
                    kompletter Seiten werden sowohl straf- als auch zivilrechtlich
                    verfolgt. (siehe Shutterstock - Allgemeine
                    Geschäftsbedingungen{" "}
                    <a
                      href="https://www.shutterstock.com/licensing"
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      www.shutterstock.com/licensing
                    </a>
                    ) Bei den verwendeten Bildern / Grafiken handelt es sich um
                    Shutterstock Bilder, die im Rahmen der bestehenden
                    Lizenzvereinbarung genutzt werden.
                  </p>
                  <p>Alle Rechte vorbehalten.</p>
                  <p>
                    Jede Verwertung von Daten dieser Website ohne Zustimmung ist
                    untersagt.
                  </p>
                  <p>
                    Idee, Inhalt und Gestaltung des Angebotes und seiner
                    einzelnen Teile sind urheberrechtlich geschützt, soweit sie
                    nicht in der Verantwortung von Dritten liegen.
                  </p>
                </div>
              </section>

              <section className="rounded-lg border border-border bg-card p-6 md:p-8">
                <h2 className="font-serif text-3xl font-bold text-foreground">
                  AGB
                </h2>
                <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Gegenstand und Bestellablauf
                    </h3>
                    <p className="mt-1">
                      Verkauf von Speisen und Getränke für Privatpersonen, Firmen
                      und Veranstaltungen. Bitte geben Sie Ihren Bestellwunsch
                      per Internet auf den dafür vorgesehenen Seiten bekannt.
                      Bestellungen können auch telefonisch erfolgen. Die
                      bestellten Speisen und Getränke werden durch unsere
                      Botenfahrer zuverlässig zugestellt.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Zahlung</h3>
                    <p className="mt-1">
                      Die Bezahlung kann bei Zustellung nur in Bar oder mit
                      vorgegebenen Zahlungsarten (siehe Bestellungsseite für die
                      Zahlungsarten) erfolgen.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Qualität</h3>
                    <p className="mt-1">
                      Mustafa Uzun ist sehr darum bemüht, nur Produkte von
                      bester Qualität zu liefern und die Zusteller sorgen deshalb
                      auch für den bestmöglichen Transport von Speisen und
                      Getränken. Die Speisen werden nach Eingang der Bestellung
                      zubereitet und in geeigneter, warmhaltender Verpackung
                      durch die Zusteller zu Ihnen gebracht. Sollten Sie dennoch
                      einmal mit der Qualität eines Produktes nicht zufrieden
                      sein, geben Sie uns dies bitte telefonisch bekannt. Bitte
                      prüfen Sie die Lieferung unmittelbar beim Erhalt auf
                      Ordnungsmäßigkeit und Vollständigkeit. Beanstandungen sind
                      vom Zusteller zu bestätigen und uns umgehend mitzuteilen.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Lieferadresse
                    </h3>
                    <p className="mt-1">
                      Optimale Frische und beste Qualität können nur
                      gewährleistet werden, wenn auch die Übergabe reibungslos
                      erfolgen kann. Bitte sorgen Sie dafür, daß Ihre Bestellung,
                      bei der von Ihnen angegebenen Lieferadresse, bei Eintreffen
                      des Zustellers übernommen werden kann.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Nutzung</h3>
                    <p className="mt-1">
                      Die Nutzung von Mustafa Uzun gilt als Ihre Zustimmung zur
                      Speicherung und Nutzung von Daten durch Mustafa Uzun.
                      Eventuelle Änderungen dieser Geschäftsbedingungen werden an
                      dieser Stelle bekanntgegeben und können jederzeit von Ihnen
                      eingesehen werden. Die Benutzung von Mustafa Uzun wird ohne
                      Garantie in Bezug auf Verfügbarkeit gewährt. Bei etwaigen
                      Ausfällen des Service, insbesondere bei Ausfall von
                      Internetverbindungen oder sonstigen technischen Problemen,
                      die die Weiterleitung Ihrer Online-Bestellung an Mustafa
                      Uzun verhindern oder verzögern besteht kein, wie auch immer
                      gearteter, Rechtsanspruch. Die Verwendung von Seiten oder
                      Teilen dieser ist, egal in welcher Form, nur mit
                      ausdrücklicher schriftlicher Genehmigung von Mustafa Uzun
                      gestattet.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Privatsphäre und Datenschutz
                    </h3>
                    <p className="mt-1">
                      Persönliche Daten werden vertraulich behandelt und
                      ausschließlich für die Geschäftsabwicklung von Mustafa Uzun
                      benutzt. Die Daten werden von uns mit grosser Sorgfalt auf
                      entsprechend gesicherter Internet-Infrastruktur verwaltet.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Vorbehalte</h3>
                    <p className="mt-1">
                      Gerichtsstand und Erfüllungsort ist Linz. Wir behalten uns
                      das Recht vor, die Seiten von Mustafa Uzun jederzeit und
                      ohne Nennung von Gründen zu verändern oder den Service
                      einzustellen.
                    </p>
                  </div>
                </div>
              </section>

              <div className="text-sm text-muted-foreground">
                Zurück zur{" "}
                <Link href="/" className="text-primary underline-offset-4 hover:underline">
                  Startseite
                </Link>
                .
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
