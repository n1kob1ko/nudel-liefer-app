import type { Guide } from "./types";

/**
 * The German guide, the source of truth (NUD-217). It describes the app as it is after NUD-216
 * (2026-11-27): one tab per standing route in the day plan, "Rechnung"/"Kühlschrank" per day or
 * "immer", cash customers with an amount, the debts tab, the driver sees only today and only
 * symbols. A change to a flow the office uses belongs in this file in the same pull request, in all
 * three languages.
 */
export const guideDe: Guide = {
  chapters: [
    {
      id: "start",
      title: "Einstieg",
      intro:
        "Der Routenplanner hat zwei Eingänge: das Büro am PC oder Handy und die Fahrer-App am Handy. Der Tag läuft so: Bestellungen kommen herein, du trägst die Mengen in der Tagesplanung ein, sendest die zwei Routen an die Fahrer, die Fahrer liefern, und am Ende wird abgerechnet.",
      sections: [
        {
          id: "start-login",
          title: "Anmelden im Büro",
          steps: [
            "Auf der Startseite „Büro“ wählen.",
            "E-Mail und Passwort eintragen.",
            "„Anmelden“ drücken. Du landest auf der Übersicht.",
          ],
          hint: "Die Fahrer melden sich auf der Startseite unter „Fahrer“ mit Benutzername und PIN an.",
        },
        {
          id: "start-menu",
          title: "Das Menü",
          text: "Links steht alles, was es gibt. „Betrieb“ ist die tägliche Arbeit: Übersicht, Tagesplanung, Bestellungen, Zahlungen. Darunter „Stammdaten“ (Kunden, Produkte, Fahrzeuge, Fahrer) und „System“ (Auslastung, Einstellungen, Anleitung).",
          hint: "Oben rechts wählst du hell oder dunkel, die Sprache (Deutsch, Englisch, Chinesisch) und meldest dich über dein Konto ab.",
        },
        {
          id: "start-search",
          title: "Schnell zu jeder Seite springen",
          steps: [
            "Strg und K drücken (am Mac Cmd und K).",
            "Ein Wort tippen, zum Beispiel „Kunden“.",
            "Enter drücken.",
          ],
        },
        {
          id: "start-phone",
          title: "Das Büro am Handy",
          text: "Alle Büro-Seiten gehen auch am Handy. Unten liegt eine Leiste mit Übersicht, Tagesplanung, Bestellungen und Kunden. Alles andere findest du unter „Mehr“.",
        },
        {
          id: "start-help",
          title: "Diese Anleitung und die Hilfe",
          text: "Diese Seite findest du im Menü unter „Anleitung“. Oben kannst du eine Frage in eigenen Worten stellen. Die Antwort kommt aus dieser Anleitung und zeigt dir, wo es genauer steht.",
          href: "/admin/help",
        },
      ],
    },
    {
      id: "customers",
      title: "Kunden",
      intro:
        "Jeder Kunde hat Adresse, Ort auf der Karte, Parkplatz, Schlüssel, Fotos und feste Einstellungen für den Fahrer.",
      sections: [
        {
          id: "customers-list",
          title: "Kundenliste",
          steps: [
            "Im Menü „Kunden“ öffnen.",
            "Oben nach Nummer, Name, Straße oder Ort suchen.",
            "Mit den Filtern nur Kunden zeigen, bei denen Fotos fehlen oder die keinen Parkplatz haben. Unter „Anzeigen“ auch archivierte Kunden.",
            "Auf den Namen klicken, um den Kunden zu öffnen.",
          ],
          href: "/admin/customers",
        },
        {
          id: "customers-new",
          title: "Neuen Kunden anlegen",
          steps: [
            "In der Kundenliste „Neuer Kunde“ drücken.",
            "Die Kundennummer schlägt die App vor.",
            "Name so eintragen, wie er am Geschäft steht, dann Straße, PLZ und Ort.",
            "„Auf Karte suchen“ setzt den Punkt auf der Karte. Prüfen, ob er stimmt.",
            "Weiter unten: Lieferzeiten, Hinweise für den Fahrer und ob es einen Schlüssel gibt (mit Nummer).",
            "Ganz unten „Kunde anlegen“ drücken.",
          ],
          hint: "Ohne Punkt auf der Karte fährt ein Kunde nicht mit. Neue Kunden gehören noch zu keiner Stammtour (siehe „Stammtouren bearbeiten“).",
          href: "/admin/customers/new",
        },
        {
          id: "customers-detail",
          title: "Einen Kunden ansehen und ändern",
          text: "Die Kundenseite zeigt Lieferadresse, Schlüssel, Parkplätze, Dauerbestellungen und Fotos.",
          steps: ["Kunden öffnen.", "„Bearbeiten“ drücken, ändern, „Speichern“."],
        },
        {
          id: "customers-switches",
          title: "Immer Rechnung, immer Kühlschrank, zahlt bar",
          text: "Drei Schalter, die an jedem Liefertag gelten.",
          steps: [
            "Kunden öffnen, „Bearbeiten“ und etwas nach unten scrollen.",
            "„Immer Rechnung mitgeben“: Der Fahrer sieht bei jedem Stopp das „R“.",
            "„Immer in den Kühlschrank“: Der Fahrer sieht bei jedem Stopp die Schneeflocke.",
            "„Zahlt immer bar“: In der Tagesplanung bekommt der Kunde ein Feld für den Betrag, und der Fahrer muss kassieren, bevor er „Geliefert“ drücken kann.",
            "„Speichern“ drücken.",
          ],
          hint: "Nur für einen Tag? Rechnung und Kühlschrank lassen sich direkt in der Tagesplanung für diesen Liefertag setzen.",
        },
        {
          id: "customers-parking",
          title: "Parkplatz",
          steps: [
            "Auf der Kundenseite „Parkplatz hinzufügen“.",
            "Den Punkt auf der Karte setzen und speichern.",
          ],
          hint: "Der erste Parkplatz ist der Standard: Die Navigation führt den Fahrer dorthin. Der Fahrer kann einen Parkplatz auch selbst am Handy festlegen.",
        },
        {
          id: "customers-photos",
          title: "Fotos für den Fahrer",
          text: "Ein Foto vom Eingang und eines vom Parkplatz helfen neuen Fahrern. Der Fahrer sieht sie beim Stopp und kann sie dort auch selbst aufnehmen.",
          steps: [
            "Auf der Kundenseite bei „Eingang“ oder „Parkplatz“ ein Foto hochladen.",
            "Mit „Foto ersetzen“ ein altes Foto austauschen.",
          ],
        },
        {
          id: "customers-archive",
          title: "Kunden archivieren",
          steps: ["Kunden öffnen.", "„Archivieren“ drücken und bestätigen."],
          hint: "Der Kunde verschwindet aus den Listen, seine Daten bleiben. Unter „Anzeigen“, „Archivierte“ findest du ihn wieder und kannst ihn jederzeit zurückholen.",
        },
      ],
    },
    {
      id: "masterdata",
      title: "Produkte, Fahrzeuge und Fahrer",
      intro: "Das legst du einmal an und änderst es selten.",
      sections: [
        {
          id: "products",
          title: "Produkte",
          steps: [
            "Im Menü „Produkte“ öffnen.",
            "„Neues Produkt“ legt eines an.",
            "Mit dem Schalter ein Produkt aktiv oder inaktiv stellen. Nur aktive Produkte kann man bestellen.",
            "Über das Menü der Zeile ein Produkt bearbeiten oder die Reihenfolge in den Listen ändern.",
          ],
          href: "/admin/products",
        },
        {
          id: "vehicles",
          title: "Fahrzeuge",
          steps: [
            "Im Menü „Fahrzeuge“ öffnen.",
            "„Neues Fahrzeug“ legt eines an: Name, Kennzeichen, wie viel es trägt.",
            "Mit dem Schalter aktiv oder inaktiv stellen, mit „Bearbeiten“ ändern.",
          ],
          hint: "Jede Stammtour braucht ein eigenes aktives Fahrzeug. Bei zwei Routen müssen also zwei Fahrzeuge aktiv sein.",
          href: "/admin/vehicles",
        },
        {
          id: "drivers",
          title: "Fahrer",
          text: "Pro Fahrer gibt es direkte Knöpfe: Neue PIN, Sprache, Arbeitszeit, Deaktivieren, Löschen. Am PC sind es kleine Symbole, am Handy steht das Wort dabei.",
          href: "/admin/drivers",
        },
        {
          id: "drivers-new",
          title: "Fahrer anlegen und PIN",
          steps: [
            "Bei „Fahrer“ „Fahrer anlegen“ drücken.",
            "Anzeigename, Benutzername für die Anmeldung und Sprache der Fahrer-App eintragen.",
            "„Anlegen“ drücken. Die App zeigt eine PIN mit 6 Ziffern.",
            "PIN kopieren oder den PIN-Zettel drucken und dem Fahrer geben.",
          ],
          hint: "Die PIN steht nur dieses eine Mal da. Vergessen? Beim Fahrer „Neue PIN“ drücken: Die alte gilt sofort nicht mehr.",
        },
        {
          id: "drivers-schedule",
          title: "Arbeitszeit",
          steps: [
            "Beim Fahrer „Arbeitszeit“ drücken.",
            "Tage ankreuzen, Zeiten eintragen, speichern.",
          ],
          hint: "Die Seite „Auslastung“ rechnet mit dieser Arbeitszeit.",
        },
        {
          id: "drivers-remove",
          title: "Fahrer deaktivieren oder löschen",
          text: "„Deaktivieren“: Der Fahrer kann sich nicht mehr anmelden, alles bleibt erhalten. „Löschen“ entfernt das Konto, erledigte Touren bleiben.",
          hint: "Löschen geht erst, wenn der Fahrer keine gesendete Route ab heute mehr hat. Stell vorher bei der Stammtour einen anderen Fahrer ein.",
        },
        {
          id: "drivers-office",
          title: "Weiteres Konto fürs Büro",
          text: "Auf der Seite „Fahrer“ gibt es den Bereich „Administratoren“. Mit „Admin anlegen“ bekommt eine weitere Person im Büro ein Konto mit E-Mail und Passwort (mindestens 10 Zeichen).",
        },
      ],
    },
    {
      id: "orders",
      title: "Bestellungen",
      intro:
        "Eine Bestellung sagt: welcher Kunde, welche Ware, an welchem Tag. Für die Stammkunden geht es meist schneller direkt in der Tagesplanung.",
      sections: [
        {
          id: "orders-list",
          title: "Bestellliste",
          steps: [
            "Im Menü „Bestellungen“ öffnen.",
            "Oben den Tag wählen: nächster Liefertag, heute, diese Woche oder ein Zeitraum. Daneben ein Kunde.",
            "„Filter“ zeigt weitere Filter.",
            "Oben steht die Summe aller Produkte für den gewählten Tag.",
            "Die drei Punkte in einer Zeile öffnen Details, Bearbeiten oder den Kunden.",
          ],
          href: "/admin/orders",
        },
        {
          id: "orders-new",
          title: "Neue Bestellung",
          steps: [
            "Bei „Bestellungen“ „Neue Bestellung“ drücken.",
            "Kunde wählen. Tippen genügt, die App sucht mit.",
            "Produkt und Menge eintragen, mit „Produkt hinzufügen“ weitere.",
            "Fester Liefertag: Bleibt das Feld leer, nimmt die App den nächsten Liefertag.",
            "Zahlungsart wählen: Monatsrechnung oder bar bei Lieferung.",
            "Bestätigt speichern. Erst eine bestätigte Bestellung fährt mit.",
          ],
          hint: "Bei „Bar bei Lieferung“ muss ein Betrag über 0 € drinstehen, sonst lässt sich die Bestellung nicht speichern. Den Betrag kassiert der Fahrer.",
          href: "/admin/orders/new",
        },
        {
          id: "orders-recurring",
          title: "Dauerbestellung",
          text: "Der Kunde bekommt regelmäßig dieselbe Ware. Die App legt die Bestellungen von selbst an, so viele Tage im Voraus wie in den Einstellungen steht.",
          steps: [
            "In „Neue Bestellung“ Kunde, Produkte und Mengen eintragen.",
            "„Dauerbestellung anlegen“ drücken.",
            "Liefertage ankreuzen, zum Beispiel zweimal pro Woche.",
            "„Dauerbestellung anlegen“ bestätigen.",
          ],
          hint: "In der Tagesplanung stehen solche Zeilen als „aus Dauerbestellung“. Sie werden erst mit „Mengen speichern“ zu Bestellungen.",
        },
        {
          id: "orders-detail",
          title: "Eine Bestellung ansehen",
          text: "Die Bestellung zeigt Ware, Zahlungsart, Betrag, in welcher Route sie liegt und den Verlauf: wer hat wann was geändert. Kam sie von einem Foto, steht das Foto dabei.",
          steps: [
            "„Bearbeiten“ ändert sie.",
            "„Auf anderes Datum kopieren“ legt sie für einen anderen Tag noch einmal an, als Entwurf.",
          ],
        },
        {
          id: "orders-cancel",
          title: "Bestellung stornieren",
          steps: ["Bestellung öffnen.", "„Stornieren“ drücken und bestätigen."],
          hint: "Danach zählt sie nicht mehr mit und fährt nicht mit. Das geht auch nach der Lieferung. Ist die Route schon beim Fahrer, danach in der Tagesplanung „Änderungen senden“.",
        },
      ],
    },
    {
      id: "photos",
      title: "Bestellfotos automatisch auslesen",
      intro:
        "Kunden schicken Bestellungen als Foto oder Nachricht. Die App liest sie und füllt die Bestellung vor. Eine Bestellung entsteht erst, wenn du sie bestätigst. Die App rät nie: Was sie nicht sicher erkennt, lässt sie offen.",
      sections: [
        {
          id: "photos-inbox",
          title: "Foto-Eingang: viele Fotos auf einmal",
          steps: [
            "Bei „Bestellungen“ den Knopf „Foto-Eingang“ drücken.",
            "Fotos hochladen. Es gehen viele auf einmal.",
            "Die App liest jedes Foto und zeigt den vorgeschlagenen Kunden und die erkannten Produkte. „1 unklar“ heißt: Ein Produkt wurde nicht erkannt.",
            "„Prüfen“ starten: Die App zeigt ein Foto nach dem anderen.",
          ],
          href: "/admin/orders/inbox",
        },
        {
          id: "photos-review",
          title: "Ein Foto prüfen",
          text: "Links das Foto, rechts die vorbereitete Bestellung. Mit dem Mausrad wird das Foto größer.",
          steps: [
            "Kunden prüfen. Er ist nur ein Vorschlag, stimmt er nicht, einen anderen wählen.",
            "Produkte und Mengen mit dem Foto vergleichen.",
            "„Bestätigen und weiter“: Die Bestellung ist gespeichert, das nächste Foto kommt.",
            "„Überspringen“: Das Foto bleibt im Eingang. „Verwerfen“: Das Foto ist keine Bestellung.",
          ],
          hint: "„Nicht zugeordnet“ heißt: Dieses Produkt gibt es nicht im Sortiment. Von Hand ergänzen oder weglassen. Kennt die App den Absender nicht, wählst du den Kunden selbst.",
        },
        {
          id: "photos-single",
          title: "Eine einzelne Nachricht auslesen",
          steps: [
            "„Neue Bestellung“ öffnen.",
            "Rechts den Text der Kundennachricht einfügen oder ein Bild hineinziehen.",
            "„Automatisch auslesen“ drücken. Die App füllt Produkte, Mengen und Liefertag aus.",
            "Kunden selbst wählen, prüfen und speichern.",
          ],
        },
      ],
    },
    {
      id: "planning",
      title: "Tagesplanung: die Routen des Tages",
      intro:
        "Es gibt zwei feste Stammtouren mit zwei Fahrern. Die Route eines Tages ist die Stammtour in ihrer festen Reihenfolge, nur mit den Kunden, die etwas bestellt haben. Mengen, Rechnung, Kühlschrank, Barbetrag und das Senden an die Fahrer passieren alle auf dieser einen Seite.",
      sections: [
        {
          id: "planning-overview",
          title: "Aufbau der Seite",
          text: "Oben wählst du den Liefertag. Jede Route hat einen eigenen Reiter (zum Beispiel „Stammtour 1“, „Stammtour 2“), die Zahl daneben sagt, wie viele Stopps sie heute hat. Der Reiter „Weitere Kunden“ enthält alle, die in keiner Stammtour sind.",
          steps: [
            "Im Menü „Tagesplanung“ öffnen.",
            "Liefertag wählen. Samstag und Sonntag sind keine Liefertage, die Seite springt dann auf Montag.",
            "Bei jeder Route Fahrer und Fahrzeug wählen. Das bleibt so, bis du es änderst.",
          ],
          hint: "Der Stand der Route steht oben: „Nicht gesendet“ (Fahrer sieht sie noch nicht), „Beim Fahrer“, „Änderungen nicht gesendet“, „Unterwegs“, „Fertig“.",
          href: "/admin/planning",
        },
        {
          id: "planning-quantities",
          title: "Mengen eintragen",
          steps: [
            "Den Reiter der Route öffnen.",
            "Beim Kunden die Mengen eintragen: Sackerl, Kisten, Wantan-Teig. Ein Kunde mit Menge ist ein Stopp und bekommt eine Nummer.",
            "Ohne Menge fährt der Kunde an diesem Tag nicht mit.",
            "„Mengen speichern“ drücken.",
          ],
          hint: "Die Reihenfolge ist immer die der Stammtour. Die App sortiert nichts um.",
        },
        {
          id: "planning-marks",
          title: "Rechnung und Kühlschrank: heute oder immer",
          text: "In der Spalte „Für den Fahrer“ stehen pro Kunde zwei Knöpfe: Rechnung und Kühlschrank.",
          steps: [
            "Einmal klicken setzt den Haken nur für diesen Liefertag. Das ist sofort gespeichert.",
            "Noch einmal klicken nimmt ihn wieder weg.",
            "Ein Schloss heißt: beim Kunden auf „immer“ eingestellt. Hier lässt es sich nicht ausschalten, nur beim Kunden.",
          ],
          hint: "Ein Haken „nur heute“ ist am nächsten Liefertag wieder aus.",
        },
        {
          id: "planning-cash",
          title: "Bar-Kunden: Betrag eintragen",
          text: "Kunden mit „Zahlt immer bar“ haben in der Tagesplanung ein Feld „Bar“.",
          steps: [
            "Den Betrag eintragen, den der Fahrer an diesem Tag kassieren soll.",
            "„Mengen speichern“ drücken.",
          ],
          hint: "Fehlt der Betrag, kommt die Meldung „Bei … fehlt der Betrag“. Speichern und Senden gehen erst, wenn er drinsteht.",
        },
        {
          id: "planning-extra",
          title: "Kunde ohne Stammtour dazunehmen",
          steps: [
            "Reiter „Weitere Kunden“ öffnen.",
            "Den Kunden suchen (Name, Nummer, Ort).",
            "„Hinzufügen“ drücken und die Menge eintragen.",
            "„Mengen speichern“ drücken.",
          ],
          hint: "Der Kunde steht danach in der passenden Route an der Stelle mit dem kleinsten Umweg, mit „Zusatz“. Er fährt nur an diesem Tag mit, die Stammtour bleibt gleich. Das gilt auch für Bestellungen aus dem Formular oder vom Foto.",
        },
        {
          id: "planning-move",
          title: "Route ändern",
          text: "Jeder Kunde mit Menge hat den Knopf „Route ändern“, auch Stammkunden.",
          steps: [
            "„Route ändern“ beim Kunden drücken.",
            "Wählen, in welche Route er soll und nach welchem Kunden er drankommt. „Automatisch“ nimmt die Stelle mit dem kleinsten Umweg.",
            "Schalter „Immer auf dieser Route“: aus heißt nur an diesem Liefertag, ein heißt für immer in diese Stammtour.",
            "„Verschieben“ drücken.",
          ],
          hint: "Nur heute verschoben steht beim Kunden „Nur heute“. Am nächsten Tag ist er wieder in seiner Stammtour. Ist die Route schon beim Fahrer, danach „Änderungen senden“.",
        },
        {
          id: "planning-send",
          title: "An Fahrer senden",
          steps: [
            "Prüfen, dass jede Route einen Fahrer und ein Fahrzeug hat.",
            "„An Fahrer senden“ drücken. Ein Klick sendet alle Routen des Tages.",
            "Danach steht bei der Route „Beim Fahrer“. Erst jetzt sieht der Fahrer seine Tour am Handy.",
          ],
          hint: "Ist eine Route schwerer als das Fahrzeug trägt, fragt die App vorher nach. „Alles beim Fahrer“ heißt: Es gibt nichts Neues zu senden.",
        },
        {
          id: "planning-changes",
          title: "Änderungen nachsenden",
          text: "Ruft ein Kunde an, während der Fahrer schon unterwegs ist, trägst du die neue Menge ein und speicherst. Bei dieser Route steht dann „Änderungen nicht gesendet“, die andere bleibt, wie sie ist.",
          steps: [
            "Menge ändern, „Mengen speichern“.",
            "„Änderungen senden“ drücken. Der Fahrer bekommt den neuen Stand.",
          ],
          hint: "Schon gelieferte Stopps lassen sich nicht mehr ändern. Die Übersicht erinnert dich unter „Zu erledigen“, wenn etwas noch nicht gesendet ist.",
        },
        {
          id: "planning-driver-change",
          title: "Ein Fahrer fällt aus",
          steps: [
            "Bei der Route einen anderen Fahrer wählen.",
            "„Änderungen senden“ drücken (oder „An Fahrer senden“, wenn noch nichts gesendet war).",
          ],
          hint: "Der Wechsel bleibt bei der Stammtour, bis du ihn zurückstellst.",
        },
        {
          id: "planning-map",
          title: "Karte und Ladeliste",
          steps: [
            "Nach dem Senden steht bei der Route „Karte“: Sie zeigt die Stopps in der Reihenfolge der Route. Grün ist schon geliefert.",
            "„Ladeliste“ daneben zeigt, was ins Auto muss. Die Stopps sind von 1 bis zum letzten nummeriert, in der Reihenfolge der Fahrt.",
            "Die Ladeliste lässt sich drucken.",
          ],
        },
        {
          id: "planning-standing",
          title: "Stammtouren bearbeiten",
          steps: [
            "Oben in der Tagesplanung „Stammtouren bearbeiten“ drücken.",
            "„+ Stammtour“ legt eine neue an.",
            "Namen und festen Fahrer wählen.",
            "Kunden ankreuzen. Jeder Kunde gehört zu genau einer Stammtour.",
            "„Speichern“ drücken.",
          ],
          hint: "Neue Kunden kommen so in eine Stammtour. Einzelne Kunden lassen sich auch über „Route ändern“ mit „Immer auf dieser Route“ verschieben.",
        },
      ],
    },
    {
      id: "driver",
      title: "Die Fahrer-App am Handy",
      intro:
        "Der Fahrer meldet sich mit Benutzername und PIN an und hakt einen Stopp nach dem anderen ab. Er sieht nur die Tour von heute, nur die offenen Stopps und nur beim aktuellen Stopp, was der Kunde bekommt.",
      sections: [
        {
          id: "driver-login",
          title: "Anmelden",
          steps: [
            "Oben die Sprache wählen: Deutsch, Englisch, Serbisch, Tschechisch oder Chinesisch.",
            "Benutzername und PIN mit 6 Ziffern eintragen.",
            "„Anmelden“ drücken.",
          ],
        },
        {
          id: "driver-today",
          title: "Die Tour von heute",
          text: "Oben stehen Fortschritt und voraussichtliches Ende, darunter der nächste Stopp und alle offenen Stopps in der Reihenfolge der Stammtour. Oben rechts im Menü: Nachtmodus und Abmelden.",
          hint: "Erst wenn das Büro die Route gesendet hat, sieht der Fahrer sie. Kommende Tage sieht er nicht.",
        },
        {
          id: "driver-symbols",
          title: "Die Symbole",
          text: "„R“ im Kreis heißt: Rechnung mitgeben. Die Schneeflocke heißt: in den Kühlschrank. Ein Tipp auf ein Symbol erklärt es in Worten.",
        },
        {
          id: "driver-departure",
          title: "Abfahrt vorbereiten",
          text: "Freiwillig. Die Checkliste fragt die Schlüssel der Tour und die eigenen Punkte aus den Einstellungen ab.",
          steps: ["„Abfahrt vorbereiten“ antippen.", "Punkte abhaken.", "„Losfahren“ drücken."],
        },
        {
          id: "driver-stop",
          title: "Ein Stopp",
          steps: [
            "Beim nächsten Stopp stehen Adresse, Schlüsselnummer, Symbole und was abgegeben wird.",
            "„Navigation starten“ öffnet die Navigation zum Parkplatz.",
            "„Details“ zeigt alles: Parkplatz, Fotos vom Eingang und Parkplatz, Hinweise. Fotos kann der Fahrer dort selbst aufnehmen.",
            "Nach der Abgabe „Geliefert“ drücken.",
          ],
        },
        {
          id: "driver-delivered",
          title: "Geliefert und Rückgängig",
          text: "Nach „Geliefert“ verschwindet der Stopp aus der Liste und der nächste rückt nach. Etwa 10 Sekunden lang steht unten „Rückgängig“.",
          hint: "Danach kann das Büro den Stopp nicht mehr in der Menge ändern.",
        },
        {
          id: "driver-cash",
          title: "Bar kassieren",
          steps: [
            "Beim Bar-Kunden steht der Betrag, den der Fahrer kassieren soll.",
            "„Geliefert“ öffnet zuerst das Kassieren.",
            "Den wirklich bekommenen Betrag eintragen und „Kassiert und geliefert“ drücken.",
          ],
          hint: "Mit 0 € gilt der Stopp nicht als geliefert. Bekommt der Fahrer weniger, landet der Rest im Büro unter „Schulden“. Zahlt der Kunde mehr, wird es automatisch mit seinen Schulden verrechnet.",
        },
        {
          id: "driver-problem",
          title: "Problem: anrufen",
          steps: [
            "Im Stopp über „Details“ „Problem“ drücken.",
            "Die App zeigt die Nummer aus den Einstellungen.",
            "„Anrufen“ wählt sie direkt.",
          ],
          hint: "Zahlt ein Bar-Kunde nicht, ist auch das ein Fall für „Problem“ und einen Anruf.",
        },
        {
          id: "driver-map",
          title: "Karte",
          text: "Statt der Liste lässt sich die Tour auf der Karte zeigen.",
        },
      ],
    },
    {
      id: "control",
      title: "Kontrolle im Büro",
      intro: "Während die Fahrer unterwegs sind, siehst du im Büro alles mit.",
      sections: [
        {
          id: "control-dashboard",
          title: "Übersicht",
          text: "Oben die Zahlen von heute: erledigte Stopps, Fahrer unterwegs, Probleme, Rückkehr. Ein Problem steht sofort ganz oben, „Ansehen“ springt zur Route. Darunter eine Zeile pro Fahrer, jeder Punkt ist ein Stopp: grün geliefert, rot Problem. Die Karte zeigt, wo jeder Fahrer zuletzt abgehakt hat.",
          href: "/admin",
        },
        {
          id: "control-route",
          title: "Die Route unterwegs",
          text: "In der Tagesplanung siehst du bei jeder Route „Unterwegs“, wie viele Stopps geliefert sind und ob es ein Problem gibt. Jeder Stopp zeigt „geliefert“ oder „Problem“.",
          href: "/admin/planning",
        },
        {
          id: "control-todo",
          title: "Zu erledigen",
          text: "Die Übersicht erinnert dich unter „Zu erledigen“ an gemeldete Probleme, an Routen mit Änderungen, die der Fahrer noch nicht hat, und an Kunden ohne Fotos.",
        },
      ],
    },
    {
      id: "payments",
      title: "Zahlungen",
      intro:
        "Zwei Arten: bar bei Lieferung oder Monatsrechnung. Die Seite „Zahlungen“ hat zwei Reiter: „Schulden“ und „Monatsrechnungen“. Offene Beträge siehst nur du im Büro, nicht der Fahrer.",
      sections: [
        {
          id: "payments-debts",
          title: "Schulden",
          text: "Rote „!!!“ heißen: Es ist etwas offen. Oben steht, wer am meisten offen hat, darunter je Lieferung: fällig, kassiert und was noch offen ist.",
          href: "/admin/payments",
        },
        {
          id: "payments-receive",
          title: "Bargeld im Büro erhalten",
          steps: [
            "Bei „Schulden“ in der Zeile „Erhalten“ drücken.",
            "Eintragen, wie viel jetzt gekommen ist. Weniger geht auch, dann bleibt der Rest offen.",
            "„Erhalten“ bestätigen.",
          ],
        },
        {
          id: "payments-offset",
          title: "Automatisch verrechnet",
          text: "Zahlt ein Kunde beim Fahrer mehr als fällig, rechnet die App den Rest mit seinen alten Schulden auf. Ist alles bezahlt, verschwinden die „!!!“.",
        },
        {
          id: "payments-monthly",
          title: "Monatsrechnung",
          text: "Alle gelieferten Bestellungen eines Kunden in einem Monat stehen auf einer Rechnung. Nicht Geliefertes kommt nicht darauf.",
          steps: [
            "Reiter „Monatsrechnungen“ öffnen und den Kunden wählen.",
            "Unten lässt sich eine Korrektur eintragen, zum Beispiel ein Rabatt oder ein Aufschlag.",
            "„Drucken“ oder als PDF oder CSV speichern.",
            "Ist sie bezahlt, „Als bezahlt markieren“.",
          ],
          hint: "Bezahlte Bestellungen, Touren und Monatsrechnungen löscht die App 30 Tage nach der Bezahlung. Unbezahltes bleibt. Darum nur echte Zahlungen als bezahlt markieren.",
        },
        {
          id: "payments-export",
          title: "Export für die Buchhaltung",
          steps: [
            "Auf der Seite „Zahlungen“ ganz nach unten.",
            "Monat wählen.",
            "CSV herunterladen.",
          ],
        },
      ],
    },
    {
      id: "system",
      title: "Auslastung und Einstellungen",
      intro: "Selten gebraucht, aber wichtig, dass es stimmt.",
      sections: [
        {
          id: "utilization",
          title: "Auslastung",
          text: "Zeigt pro Fahrer, wie viel seiner Arbeitszeit verplant ist, für Tag, Woche oder Monat. Dafür braucht jeder Fahrer eine Arbeitszeit.",
          href: "/admin/utilization",
        },
        {
          id: "settings",
          title: "Einstellungen",
          text: "Hier stehen der Standort der Fabrik (dort starten alle Routen), die Liefertage, die Abfahrtszeit, die Minuten pro Stopp und wie viele Tage im Voraus Dauerbestellungen angelegt werden.",
          steps: ["Im Menü „Einstellungen“ öffnen.", "Ändern.", "„Speichern“ drücken."],
          href: "/admin/settings",
        },
        {
          id: "settings-checklist",
          title: "Abfahrts-Checkliste",
          text: "Eigene Punkte, die der Fahrer vor der Abfahrt abhakt, zum Beispiel Lieferscheine. Die Schlüssel der Tour kommen von selbst dazu.",
        },
        {
          id: "settings-problem",
          title: "Telefonnummer für „Problem“",
          text: "Diese Nummer ruft der Fahrer an, wenn er auf „Problem“ tippt. Steht dort noch ein Platzhalter wie +43 1 000 00 00, die echte Nummer eintragen und speichern.",
        },
      ],
    },
    {
      id: "faq",
      title: "Wenn etwas nicht klappt",
      intro: "Die häufigsten Fälle und was zu tun ist.",
      sections: [
        {
          id: "faq-not-sending",
          title: "„An Fahrer senden“ geht nicht",
          steps: [
            "Hat jede Route einen Fahrer und ein Fahrzeug? Ohne beides lässt sie sich nicht senden.",
            "Ist das Fahrzeug aktiv und hat jede Route ein eigenes?",
            "Fehlt bei einem Bar-Kunden der Betrag?",
            "Ist der Standort der Fabrik in den Einstellungen gesetzt?",
            "Hat an diesem Tag überhaupt jemand etwas bestellt?",
          ],
        },
        {
          id: "faq-driver-sees-nothing",
          title: "Der Fahrer sieht seine Tour nicht",
          steps: [
            "Wurde die Route gesendet? Bei der Route muss „Beim Fahrer“ stehen.",
            "Ist der richtige Fahrer bei der Route eingetragen?",
            "Stimmt das Datum? Der Fahrer sieht nur heute.",
            "Sonst in der Fahrer-App abmelden und neu anmelden.",
          ],
        },
        {
          id: "faq-customer-missing",
          title: "Ein Kunde fehlt in der Route",
          steps: [
            "Hat er eine Menge? Ohne Menge fährt er nicht mit.",
            "Ist die Bestellung bestätigt und nicht storniert?",
            "Hat er einen Punkt auf der Karte? Sonst kommt beim Senden ein Hinweis, und er fährt nicht mit.",
            "Gehört er zu keiner Stammtour, steht er im Reiter „Weitere Kunden“.",
          ],
        },
        {
          id: "faq-forgot-pin",
          title: "Ein Fahrer hat die PIN vergessen",
          steps: [
            "Im Büro bei „Fahrer“ beim Fahrer „Neue PIN“ drücken.",
            "Die neue PIN weitergeben. Die alte gilt nicht mehr.",
          ],
        },
        {
          id: "faq-wrong-delivered",
          title: "Ein Stopp wurde falsch abgehakt",
          text: "Gleich danach kann der Fahrer „Rückgängig“ drücken. Später lässt sich die Menge eines gelieferten Stopps nicht mehr ändern. Ist etwas mehr geliefert worden, eine neue Bestellung anlegen, bei weniger die Bestellung bearbeiten oder stornieren und mit der Rechnung korrigieren.",
        },
      ],
    },
  ],
};
