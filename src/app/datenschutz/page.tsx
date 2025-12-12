import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Datenschutzerklärung | Die Zeitinsel",
  description: "Datenschutzerklärung der Zeitinsel.",
};

export default function Datenschutz() {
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
          Datenschutzerklärung
        </h1>

        <div className="prose prose-invert prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-white text-xl mb-4">
              1. Datenschutz auf einen Blick
            </h2>

            <h3 className="text-white text-lg mb-2">Allgemeine Hinweise</h3>
            <p className="text-white/80 mb-4">
              Die folgenden Hinweise geben einen einfachen Überblick darüber,
              was mit Ihren personenbezogenen Daten passiert, wenn Sie diese
              Website besuchen. Personenbezogene Daten sind alle Daten, mit
              denen Sie persönlich identifiziert werden können.
            </p>

            <h3 className="text-white text-lg mb-2">
              Datenerfassung auf dieser Website
            </h3>
            <p className="text-white/80 mb-4">
              <strong className="text-white">
                Wer ist verantwortlich für die Datenerfassung auf dieser
                Website?
              </strong>
              <br />
              Die Datenverarbeitung auf dieser Website erfolgt durch den
              Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum
              dieser Website entnehmen.
            </p>
            <p className="text-white/80">
              <strong className="text-white">Wie erfassen wir Ihre Daten?</strong>
              <br />
              Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese
              mitteilen. Hierbei kann es sich z.B. um Daten handeln, die Sie in
              ein Kontaktformular eingeben oder per E-Mail oder Telefon
              übermitteln.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">
              2. Verantwortliche Stelle
            </h2>
            <p className="text-white/80">
              Verantwortliche Stelle für die Datenverarbeitung auf dieser
              Website ist:
              <br />
              <br />
              Ruth-Annette Schwendtner
              <br />
              Die Zeitinsel
              <br />
              Im Pfandwasen 25
              <br />
              74572 Blaufelden
              <br />
              <br />
              Telefon: 0151 708 36 557
              <br />
              E-Mail: rasch.kosmetik@gmail.com
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">3. Ihre Rechte</h2>
            <p className="text-white/80">
              Sie haben jederzeit das Recht:
            </p>
            <ul className="text-white/80 list-disc pl-6 space-y-2">
              <li>
                Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten
                zu erhalten
              </li>
              <li>
                auf Berichtigung unrichtiger personenbezogener Daten
              </li>
              <li>auf Löschung Ihrer bei uns gespeicherten Daten</li>
              <li>
                auf Einschränkung der Datenverarbeitung
              </li>
              <li>auf Datenübertragbarkeit</li>
              <li>
                Widerspruch gegen die Verarbeitung Ihrer personenbezogenen Daten
                einzulegen
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">
              4. Datenerfassung auf dieser Website
            </h2>

            <h3 className="text-white text-lg mb-2">Server-Log-Dateien</h3>
            <p className="text-white/80 mb-4">
              Der Provider der Seiten erhebt und speichert automatisch
              Informationen in so genannten Server-Log-Dateien, die Ihr Browser
              automatisch an uns übermittelt. Dies sind:
            </p>
            <ul className="text-white/80 list-disc pl-6 space-y-1 mb-4">
              <li>Browsertyp und Browserversion</li>
              <li>verwendetes Betriebssystem</li>
              <li>Referrer URL</li>
              <li>Hostname des zugreifenden Rechners</li>
              <li>Uhrzeit der Serveranfrage</li>
              <li>IP-Adresse</li>
            </ul>
            <p className="text-white/80">
              Eine Zusammenführung dieser Daten mit anderen Datenquellen wird
              nicht vorgenommen. Die Erfassung dieser Daten erfolgt auf
              Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
            </p>

            <h3 className="text-white text-lg mb-2 mt-6">Kontaktaufnahme</h3>
            <p className="text-white/80">
              Wenn Sie uns per E-Mail, Telefon oder WhatsApp kontaktieren, wird
              Ihre Anfrage inklusive aller daraus hervorgehenden
              personenbezogenen Daten (Name, Anfrage) zum Zwecke der Bearbeitung
              Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten
              geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">
              5. Besondere Hinweise für Gesundheitsdaten
            </h2>
            <p className="text-white/80">
              Bei Buchung von Behandlungen können gesundheitsbezogene Daten
              erhoben werden (z.B. Allergien, Hautbeschaffenheit,
              gesundheitliche Einschränkungen). Diese Daten werden
              ausschließlich zur Durchführung der gebuchten Behandlung verwendet
              und besonders geschützt aufbewahrt. Eine Weitergabe an Dritte
              erfolgt nicht.
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">
              6. Speicherdauer
            </h2>
            <p className="text-white/80">
              Wir speichern Ihre personenbezogenen Daten nur so lange, wie es
              für die Erfüllung der Zwecke, für die sie erhoben wurden,
              erforderlich ist oder soweit dies durch Gesetz vorgeschrieben ist
              (z.B. steuerrechtliche Aufbewahrungspflichten).
            </p>
          </section>

          <section>
            <h2 className="text-white text-xl mb-4">
              7. Änderung dieser Datenschutzerklärung
            </h2>
            <p className="text-white/80">
              Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit
              sie stets den aktuellen rechtlichen Anforderungen entspricht oder
              um Änderungen unserer Leistungen in der Datenschutzerklärung
              umzusetzen.
            </p>
            <p className="text-white/60 mt-4 text-sm">
              Stand: Dezember 2025
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
