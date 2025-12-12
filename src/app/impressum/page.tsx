import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Impressum | Die Zeitinsel",
  description: "Impressum und rechtliche Informationen der Zeitinsel.",
};

export default function Impressum() {
  return (
    <main className="min-h-screen bg-[#1a0b2e] py-20">
      <div className="container mx-auto px-6 max-w-3xl">
        <Link
          href="/"
          className="text-[#d4af37] hover:text-[#d4af37]/80 transition-colors mb-8 inline-block"
        >
          &larr; Zurück zur Startseite
        </Link>

        <h1
          className="text-[#d4af37] text-3xl md:text-4xl mb-8"
          style={{ fontFamily: "Cinzel, serif" }}
        >
          Impressum
        </h1>

        <div className="prose prose-invert prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-white text-xl mb-4">Angaben gemäß § 5 TMG</h2>
            <p className="text-white/80">
              Schönheitspflege & Wellnessmassagen Ruth-Annette Schwendtner
              <br />
              <br />
              <strong className="text-white">Die Zeitinsel</strong>
              <br />
              Ruth-Annette Schwendtner
              <br />
              Im Pfandwasen 25
              <br />
              74572 Blaufelden
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">Kontakt</h2>
            <p className="text-white/80">
              Telefon: 0151 708 36 557
              <br />
              E-Mail: rasch.kosmetik@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">Rechtsform</h2>
            <p className="text-white/80">Einzelunternehmen</p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">Umsatzsteuer-ID</h2>
            <p className="text-white/80">
              Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
              <br />
              57367/19510
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">Berufsbezeichnung</h2>
            <p className="text-white/80">
              Kosmetikerin und Wellness-Massagetherapeutin
              <br />
              <br />
              Mitglied der IHK Heilbronn
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">Berufshaftpflichtversicherung</h2>
            <p className="text-white/80">
              Privathaftpflicht R+V-Versicherungen
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">
              Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
            </h2>
            <p className="text-white/80">
              Ruth-Annette Schwendtner
              <br />
              Im Pfandwasen 25
              <br />
              74572 Blaufelden
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">Haftungsausschluss</h2>

            <h3 className="text-white text-lg mb-2">Haftung für Inhalte</h3>
            <p className="text-white/80 mb-4">
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt.
              Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
              können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter
              sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich.
            </p>

            <h3 className="text-white text-lg mb-2">Haftung für Links</h3>
            <p className="text-white/80 mb-4">
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf
              deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
              diese fremden Inhalte auch keine Gewähr übernehmen. Für die
              Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber der Seiten verantwortlich.
            </p>

            <h3 className="text-white text-lg mb-2">Urheberrecht</h3>
            <p className="text-white/80">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Die
              Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
              Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">Hinweis</h2>
            <p className="text-white/80">
              Wellness-Massagebehandlungen sind keine Heilbehandlungen. Die
              angebotenen Massagen dienen ausschließlich der Entspannung und dem
              allgemeinen Wohlbefinden.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
