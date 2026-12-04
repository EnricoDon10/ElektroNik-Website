import type { Metadata } from "next";
import Link from "next/link";
import { siteContact } from "../data/site-content";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung von ElektroNIK in Wattenscheid.",
  alternates: { canonical: "/datenschutz/" },
};

const ionosHostingUrl =
  "https://www.ionos.de/hilfe/datenschutz/datenverarbeitung-durch-ihr-ionos-produktes/datenverarbeitung-durch-webhosting-produkte/";
const ionosAnalyticsUrl =
  "https://www.ionos.de/hilfe/datenschutz/datenverarbeitung-durch-ihr-ionos-produktes/webanalytics/";
const googlePrivacyUrl = "https://policies.google.com/privacy?hl=de";
const googleTransferUrl = "https://policies.google.com/privacy/frameworks?hl=de";
const whatsappPrivacyUrl = "https://www.whatsapp.com/legal/privacy-policy-eea";

export default function DatenschutzPage() {
  return (
    <main className="legal-page">
      <article className="legal-inner">
        <Link className="legal-back" href="/">← Zurück zur Startseite</Link>
        <p className="chapter">Rechtliches</p>
        <h1>Datenschutzerklärung</h1>
        <p className="legal-updated">Stand: 4. Dezember 2026</p>

        <section>
          <h2>1. Verantwortlicher</h2>
          <p>
            {siteContact.businessName}<br />
            Inhaber: {siteContact.ownerName}<br />
            {siteContact.street}<br />
            {siteContact.postalCode} {siteContact.city}<br />
            Deutschland
          </p>
          <p>
            Telefon: <a href={siteContact.phoneHref}>{siteContact.phoneDisplay}</a><br />
            E-Mail: <a href={siteContact.emailHref}>{siteContact.email}</a>
          </p>
        </section>

        <section>
          <h2>2. Website-Hosting und technische Betreuung</h2>
          <p>
            Die Website wird als statischer Export im IONOS-Webhosting-Plus-Tarif betrieben. Beim
            Seitenaufruf verarbeitet IONOS technische Zugriffs- und Fehlerdaten, etwa die angeforderte
            Seite oder Datei, Zeitpunkt, Referrer, Browser- und Geräteinformationen sowie IP- und
            Proxy-Informationen. Das dient der Auslieferung, Sicherheit und Stabilität der Website.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
          </p>
          <p>
            IONOS-WebAnalytics (Standardtarif) wertet Zugriffsdaten statistisch und zur technischen Optimierung aus.
            Laut IONOS werden dafür keine Cookies verwendet und IP-Adressen direkt bei der Erhebung
            anonymisiert. Die Website enthält keinen eigenen Analytics- oder Trackingcode. IONOS
            verarbeitet Daten im Rahmen des Hostingvertrags und der Vereinbarung zur
            Auftragsverarbeitung. Die Speicherdauer für Zugriffs- und Logdaten beträgt acht Wochen.
          </p>
          <p>
            Die technische Betreuung übernimmt {siteContact.websiteAdministrator}. ME Digitale hat
            technischen Zugriff auf den Webspace und kann im Rahmen der Wartung auch auf technische
            Protokolldaten zugreifen. Die Website übermittelt eingegebene WhatsApp-Anfrageinhalte nicht
            an ein eigenes Anfrage-Backend oder an ME Digitale.
          </p>
          <p className="legal-source-links">
            <a href={ionosHostingUrl} rel="noreferrer" target="_blank">IONOS: Datenverarbeitung im Webhosting</a>
            <a href={ionosAnalyticsUrl} rel="noreferrer" target="_blank">IONOS: Datenverarbeitung durch WebAnalytics</a>
          </p>
        </section>

        <section>
          <h2>3. Datenschutzauswahl und Google Maps</h2>
          <p>
            Ihre Auswahl zu externen Medien wird im Local Storage Ihres Browsers unter dem Schlüssel{" "}
            <code>elektro-nik-consent</code> gespeichert und 180 Tage berücksichtigt. Nach Ablauf
            fragen wir Sie erneut; der Eintrag wird beim nächsten Besuch nicht mehr als gültige Auswahl
            verwendet. Er wird nicht an den Website-Server übermittelt. Die Speicherung der
            Auswahl ist erforderlich, um Ihre Entscheidung zu merken (§ 25 Abs. 2 Nr. 2 TDDDG;
            Art. 6 Abs. 1 lit. f DSGVO). Die Website setzt selbst keine Consent-Cookies.
          </p>
          <p>
            Die Google-Maps-Karte wird erst geladen, wenn Sie externe Medien erlauben oder gezielt
            „Karte laden“ auswählen. Dann wird eine Verbindung zu Google hergestellt; dabei können
            insbesondere IP-Adresse sowie Browser- und Geräteinformationen übermittelt werden. Google
            Ireland Limited ist Anbieter im Europäischen Wirtschaftsraum. Eine Verarbeitung außerhalb
            des Europäischen Wirtschaftsraums ist möglich; Google nennt dafür unter anderem
            Angemessenheitsbeschlüsse und Standardvertragsklauseln. Google kann im eingebetteten Inhalt
            außerdem Cookies oder vergleichbare Technologien einsetzen. Rechtsgrundlage für das Laden der Karte ist
            Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG). Sie können diese
            jederzeit über die Datenschutzeinstellungen widerrufen; bereits übermittelte Daten können
            dadurch nicht zurückgeholt werden. Auch wenn Sie den Link „In Maps öffnen“ anklicken,
            wird eine Verbindung zu Google hergestellt.
          </p>
          <p className="legal-source-links">
            <a href={googlePrivacyUrl} rel="noreferrer" target="_blank">Datenschutzerklärung von Google</a>
            <a href={googleTransferUrl} rel="noreferrer" target="_blank">Google: Informationen zu internationalen Datenübermittlungen</a>
          </p>
        </section>

        <section>
          <h2>4. Kontakt über WhatsApp, Telefon und E-Mail</h2>
          <p>
            Die WhatsApp-Anfrage wird zunächst nur im Browser vorbereitet. Erst wenn Sie den
            WhatsApp-Button anklicken, werden die eingegebenen Angaben als Nachrichtentext an WhatsApp
            übergeben und dort ein Chat geöffnet. Die Website sendet diese Angaben nicht an IONOS oder
            an einen eigenen Server. Erst wenn Sie die Nachricht in WhatsApp selbst absenden, erhält
            ElektroNIK Ihre Anfrage. Anbieter im Europäischen Wirtschaftsraum ist WhatsApp Ireland
            Limited. WhatsApp verarbeitet Daten nach eigener Verantwortung; dabei sind auch
            Übermittlungen außerhalb des Europäischen Wirtschaftsraums möglich. WhatsApp nennt dafür
            unter anderem Angemessenheitsbeschlüsse, das EU-US Data Privacy Framework und
            Standardvertragsklauseln.
          </p>
          <p>
            Die Telefon- und E-Mail-Links öffnen die entsprechende Funktion auf Ihrem Gerät. Wenn Sie
            ElektroNIK anschließend kontaktieren, werden Ihre übermittelten Daten zur Beantwortung der
            Anfrage und gegebenenfalls zur Vertragsanbahnung verarbeitet. Rechtsgrundlage ist Art. 6
            Abs. 1 lit. b DSGVO für vorvertragliche oder vertragliche Anliegen, sonst Art. 6 Abs. 1
            lit. f DSGVO. Kommunikationsdienstleister können die für die Übermittlung erforderlichen
            Daten erhalten. Anfragen werden gelöscht, sobald sie für den Zweck nicht mehr erforderlich
            sind, soweit keine gesetzlichen Aufbewahrungspflichten oder berechtigten Gründe
            entgegenstehen.
          </p>
          <p className="legal-source-links">
            <a href={whatsappPrivacyUrl} rel="noreferrer" target="_blank">Datenschutzerklärung von WhatsApp für die Europäische Region</a>
          </p>
        </section>

        <section>
          <h2>5. Ihre Rechte und Datenschutzaufsicht</h2>
          <p>
            Sie haben im gesetzlichen Umfang das Recht auf Auskunft, Berichtigung, Löschung,
            Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine Einwilligung
            können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Außerdem können Sie sich bei
            einer Datenschutzaufsichtsbehörde beschweren. Datenschutzanfragen richten Sie bitte an die
            Kontaktdaten in Abschnitt 1.
          </p>
          <p>
            Zuständige Aufsichtsbehörde ist die Landesbeauftragte für Datenschutz und Informationsfreiheit
            Nordrhein-Westfalen: <a href="https://www.ldi.nrw.de/" rel="noreferrer" target="_blank">www.ldi.nrw.de</a>.
          </p>
        </section>

        <section>
          <h2>6. Pflicht zur Bereitstellung und automatisierte Entscheidungen</h2>
          <p>
            Für den Besuch der Website müssen Sie keine Angaben machen. Kontaktangaben sind freiwillig,
            können aber erforderlich sein, um Ihre Anfrage zu beantworten. ElektroNIK setzt keine
            automatisierte Entscheidungsfindung und kein Profiling ein.
          </p>
        </section>
      </article>
    </main>
  );
}
