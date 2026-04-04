import { getAllergenLegend, getMenuStats } from "@/lib/menu-data";

interface AllergenEntry {
  id: string;
  code: string;
  title: string;
  examples?: string;
  note?: string;
}

const allergenEntries: AllergenEntry[] = [
  {
    id: "allergen-code-a",
    code: "A",
    title: "GLUTENHALTIGES GETREIDE",
    examples:
      "z.B. Brot und Gebäck, Kuchen, Nudeln, Teigwaren, Suppen, Soßen, Paniermehl, Panade, Semmelbrösel, Wurstwaren, Kartoffel-Fertiggerichte, Backerbsen, Frischkornbreie, Desserts, Schokolade",
    note:
      "Zöliakie: Gluten aus allen nebenstehenden Getreidesorten und Erzeugnissen daraus müssen gemieden werden. Allergie: hauptsächlich Weizenallergie ist relevant.",
  },
  {
    id: "allergen-code-b",
    code: "B",
    title: "KREBSTIERE",
    examples:
      "z.B. Feinkostsalate, Suppen, Soßen, Paella, Bouillabaisse, Sashimi, Surimi",
    note:
      "Krebstiere und Weichtiere enthalten den gleichen Allergieauslöser und sind daher zu meiden. Achtung: bei asiatischen Gerichten.",
  },
  {
    id: "allergen-code-c",
    code: "C",
    title: "EI",
    examples:
      "z.B. Eierteigwaren, panierte Speisen, Mayonnaise, Palatschinken, Omelette, Kuchen, Gebäck, Brot, Nudeln, Croutons, Faschierter Braten, Burger, Produkte mit Teigmantel oder Panade, Kartoffelfertigprodukte, Feinkostsalate, Pasteten, Quiches, Soßen, Dressings, Desserts (z.B. Mousse, Eis, Pudding, Cremespeisen, Meringue, Baiser, Wein, Likör, Ovomaltine, Simplesse)",
    note: "Achtung: bei glasierten Backwaren.",
  },
  {
    id: "allergen-code-d",
    code: "D",
    title: "FISCH",
    examples:
      "z.B. Kräcker, Soßen (z.B. Worcestersauce), Fonds, Suppen, Würzpasteten, Würste, Surimi, Sardellenwurst, Brotaufstriche, Feinkostsalate, Pasteten, Vitello tonnato",
    note:
      "Auch Fischgeruch und -dämpfe können im Einzelfall bei hochgradigen Allergikern zu Beschwerden führen, daher ggf. Fischallergiker nicht in die Nähe zur Küche platzieren. Kontamination z.B. durch gleiches Frittierfett vermeiden.",
  },
  {
    id: "allergen-code-e",
    code: "E",
    title: "ERDNUSS",
    examples:
      "z.B. Margarine, Brot, Kuchen, Gebäck, Schokocreme, vegetarische Brotaufstriche, Cerealien, Müsli, Frühstücksflocken, Schokolade, Feinkostsalate, Marinaden, Satésauße, Eis, aromatisierter Kaffee, Likör, in Erdnussöl frittierte Speisen (Pommes Frites)",
    note:
      "Kontaminationsgefahr bei kalt gepressten Ölen, bei Verwendung von gleichem Frittierfett, bei asiatischen und vegetarischen Gerichten. Achtung: Erdnüsse haben ein sehr hohes allergisches Potential, allergische Reaktionen sind hier am gefährlichsten.",
  },
  {
    id: "allergen-code-f",
    code: "F",
    title: "SOJA",
    examples:
      "z.B. Brot, Kuchen, Gebäck, Feinkostsalate, Margarine, Schokocreme, vegetarische Brotaufstriche, Müsli, Schokolade, Kekse, Kaugummi, Soßen, Dressings, Marinaden, Mayonnaise, Eis, Sportlernahrung, eiweißangereicherte Erfrischungsgetränke, Diätdrinks, Kaffeeweißer, Fertiggerichte aller Art",
    note:
      "Unbedenklich: raffiniertes Sojaöl, E 497b thermooxidiertes Sojaöl. Achtung: bei asiatischen Gerichten.",
  },
  {
    id: "allergen-code-g",
    code: "G",
    title: "MILCH ODER LAKTOSE",
    examples:
      "z.B. Brot, Kuchen, Gebäck, Brüh-, Koch-, Roh-, Bratwurst, Feinkostsalate, Margarine, Nussnougatcreme, Müsli, Schokolade, Karamell, Aufläufe, Gratin, Kartoffelpürree, Kroketten, Pommes Frites, Chips, Suppen, Soßen, Dressing, Marinaden, Desserts, Kakao, Wein, Molken-/ Frucht-/ Instantdrink, Trinkschokolade, Simplesse",
    note: "Unbedenklich: Milchsäure, Lacitit, Laktat.",
  },
  {
    id: "allergen-code-h",
    code: "H",
    title: "SCHALENFRÜCHTE",
    examples:
      "z.B. Brot, Kuchen, Gebäck, Brühwürste (Pistazien), Rohwürste (Walnüsse), Pasteten, Feinkostsalate (Waldorf), Joghurt, Käse, Nuss-/Nougatcreme, vegetarische Aufstriche, Müsli, Schokolade, Marzipan, Müsliriegel, Kekse, Dressings, Curry, Pesto, Desserts, Likör, aromatisierter Kaffee",
    note:
      "Achtung: Erdnüsse sind keine Nüsse, sondern Hülsenfrüchte. Selten allergieauslösend und nicht deklarationspflichtig: Muskatnuss, Kokosnuss, Pinienkerne.",
  },
  {
    id: "allergen-code-l",
    code: "L",
    title: "SELLERIE",
    examples:
      "z.B. Suppengrün, Gewürzbrot, Wurst, Fleischerzeugnisse, Fleischzubereitungen, Kräuterkäse, Fertiggerichte, Feinkostsalate, Brühe, Suppen, Eintopf, Marinaden, Gewürzmischungen, Curry, salzige Snacks (Chips)",
    note:
      "Sellerie ist als Gewürz weit verbreitet. Ersatz für Knollensellerie: Petersilienwurzel, für Selleriegewürz: Liebstöckel.",
  },
  {
    id: "allergen-code-m",
    code: "M",
    title: "SENF",
    examples:
      "z.B. Fleischerzeugnisse, Fleischzubereitungen, Fertiggerichte, Feinkostsalate, Suppen, Soßen, Dressing, Mayonnaise, Ketchup, eingelegtes Gemüse und Gewürzmischungen, Käse, Essiggurken",
  },
  {
    id: "allergen-code-n",
    code: "N",
    title: "SESAM",
    examples:
      "z.B. Brot, Knäckebrot, Gebäck (süß und salzig), Müsli, vegetarische Gerichte, Falafel, Salate, Humus, Feinkostsalate, Marinaden, Desserts",
    note:
      "Achtung: bei asiatischen, türkischen, orientalischen und vegetarischen Gerichten.",
  },
  {
    id: "allergen-code-p",
    code: "P",
    title: "LUPINEN",
    examples:
      "z.B. Brot, Gebäck, Pizza, Nudeln, Snacks, fettreduzierte Fleischerzeugnisse, Fleischersatz/ vegetarische Produkte, glutenfreie Produkte, Desserts, milchfreier Eierersatz, Kaffeeersatz, Flüssiggewürze",
    note:
      "Achtung: Lupine wird als Ersatz für Soja eingesetzt und kommt häufig in diätetischen Nahrungsmitteln (z.B. glutenfreien Brot vor).",
  },
  {
    id: "allergen-code-o",
    code: "O",
    title: "SULFITE",
    examples:
      "z.B. Fruchtzubereitungen, Müsli, Brot, Fleischerzeugnisse und -zubereitungen, Feinkostsalate, Suppen, Soßen, Sauerkraut, Fruchtsaft, Chips und andere getrocknete Kartoffelerzeugnisse, gesalzener Trockenfisch",
  },
  {
    id: "allergen-code-r",
    code: "R",
    title: "WEICHTIERE",
    examples:
      "z.B. (asiatische) Würzpasten, Paella, Suppen (Bouillabaisse), Soßen, Marinaden, Feinkostsalate, Wein, Essig",
  },
];

const menuStats = getMenuStats();
const allergenLegend = getAllergenLegend();

export function AllergenInformation() {
  return (
    <section
      id="allergene"
      className="mt-16 rounded-2xl border border-border/70 bg-card/70 p-5 md:p-7"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/90">
        Allergene Informationen
      </p>
      <h2 className="mt-2 font-serif text-2xl font-bold text-foreground md:text-3xl">
        ALLERGENKENNZEICHNUNG UND ALLERGENE-INFORMATIONEN
      </h2>
      <p className="mt-2 text-sm font-medium text-foreground/90">
        Allergeninformation gemäß Codex-Empfehlung
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        <a
          href="/AllergenePlakat.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex font-medium text-primary underline-offset-4 hover:underline"
        >
          » Allergenkennzeichnung-Plakat von WKO herunterladen [AllergenePlakat.pdf]
        </a>
        <span>Stand der Quelle: {menuStats.standDerAllergenQuelle}</span>
      </div>

      <div className="mt-5 rounded-xl border border-border/60 bg-background/50 p-4">
        <p className="text-sm font-semibold text-foreground">
          Offizieller Buchstabencode (14 Hauptallergene)
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {allergenLegend.map((entry) => (
            <a
              key={entry.code}
              href={`#${entry.anchorId}`}
              className="inline-flex items-center gap-2 rounded-md border border-border/70 bg-card px-3 py-2 text-sm transition hover:border-primary/60"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                {entry.code}
              </span>
              <span className="text-foreground">{entry.title}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-border/60 bg-background/45 p-4 text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">Wichtige Info zu Allergenen:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            Eine Nennung erfolgt, wenn die bezeichneten Stoffe oder daraus
            hergestellte Erzeugnisse als Zutat im Endprodukt enthalten sind.
          </li>
          <li>
            Die Kennzeichnung der 14 Hauptallergene erfolgt entsprechend den
            gesetzlichen Vorschriften (EU-Lebensmittelinformationsverordnung
            1169/2011). Es gibt darüber hinaus auch noch andere Stoffe, die
            Lebensmittelallergien oder Unverträglichkeiten auslösen können.
          </li>
          <li>
            Trotz sorgfältiger Herstellung unserer Gerichte können neben den
            gekennzeichneten Zutaten auch Spuren anderer Stoffe enthalten sein,
            die im Produktionsprozess der Küche verwendet werden.
          </li>
        </ul>
      </div>

      <div className="mt-3 rounded-xl border border-border/60 bg-background/45 p-4 text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">
          Information über Süßungsmittel
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            Bei Lebensmitteln mit Aspartam bzw. Aspartam-Acesulfamsalz:{" "}
            <span className="font-medium text-foreground">
              Enthält eine Phenylalaninquelle
            </span>
            .
          </li>
          <li>
            Bei über 10% zugesetztem mehrwertigem Alkohol:{" "}
            <span className="font-medium text-foreground">
              Kann bei übermäßigem Verzehr abführend wirken
            </span>
            .
          </li>
        </ul>
      </div>

      <div className="mt-6 grid gap-3">
        {allergenEntries.map((entry) => (
          <details
            key={entry.id}
            id={entry.id}
            className="group rounded-xl border border-border/60 bg-background/50 p-0 open:bg-background/70"
          >
            <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-foreground marker:content-none">
              <span className="inline-flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                  {entry.code}
                </span>
                <span>{entry.title}</span>
              </span>
            </summary>
            <div className="space-y-2 border-t border-border/60 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
              {entry.examples && <p>{entry.examples}</p>}
              {entry.note && <p className="text-foreground/85">{entry.note}</p>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
