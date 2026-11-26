// Aufgabenpool „Das Menschenbild um 1900“ (30 Aufgaben, je 10 pro Themenbereich; AFB I/II/III = 6/3/1 pro Bereich)
// Grundlage: Material „Menschenbild um 1900“ (Gesamtschaubild, Blätter zu Bahr, Freud, Nietzsche, Ergebnisse der Stationen).
// kap = Themenbereich: 1 = Hermann Bahr · 2 = Sigmund Freud · 3 = Nietzsche und die Krisen der Jahrhundertwende
// typ: kprim = 4 Aussagen richtig/falsch · mr = Mehrfachauswahl · reihe = Reihenfolge · zuordnung = Aussage → Kategorie
// Die App zeigt bei kprim/mr automatisch an, wie viele Antworten richtig sind, und bei Zuordnungen, wie oft jede Antwort vorkommt.
// Diese Datei liegt nur auf dem Server und wird nie vollständig an Schülergeräte geschickt.
'use strict';
module.exports = [
  // ================= Bereich 1: Hermann Bahr =================
  {
    id: 'B1-01', kap: 1, afb: 1, typ: 'kprim', text: 'Bahr: Das unrettbare Ich',
    frage: 'Hermann Bahr, „Das unrettbare Ich“ (1904): Welche Aussagen gehören zur überholten Vorstellung vom Ich (A1)?',
    items: [
      { t: 'Der Mensch ist eine unwandelbare Substanz mit festem Zentrum.', ok: true, why: '„Der Mensch ist eine unwandelbare Substanz mit festem Zentrum.“ (Bahr-Blatt, A1)' },
      { t: 'Geist und Materie (innere und äußere Welt) sind klar voneinander getrennt.', ok: true, why: '„Geist und Materie (innere und äußere Welt) sind klar voneinander getrennt.“ (Bahr-Blatt, A1)' },
      { t: 'Innere und äußere Welt sind „eine wogende zähe Masse“.', ok: false, why: 'Das ist die neue Vorstellung: „Innere und äußere Welt beeinflussen sich gegenseitig, sie sind ‚eine wogende zähe Masse‘.“ (Bahr-Blatt, A2)' },
      { t: 'Gefühle und Wahrnehmungen sind nur Stimmungen und Momentaufnahmen.', ok: false, why: 'Auch das gehört zur neuen Vorstellung: „Gefühle und Wahrnehmungen sind Stimmungen und Momentaufnahmen.“ (Bahr-Blatt, A2)' },
    ],
  },
  {
    id: 'B1-02', kap: 1, afb: 1, typ: 'mr', text: 'Bahr: Das unrettbare Ich',
    frage: 'Welche Aussagen gehören zu Bahrs neuer, moderner Vorstellung vom Ich (A2)?',
    items: [
      { t: 'Ein „fassbares“ Ich gibt es nicht: Es ist nur ein Name, eine Illusion, ein Behelf.', ok: true, why: '„Ein ‚fassbares‘ Ich gibt es nicht: Es ist nur ein Name, eine Illusion, ein Behelf.“ (Bahr-Blatt, A2)' },
      { t: 'Alles ist in stetiger Veränderung und Wandlung.', ok: true, why: '„Keine Kontinuität der Materie: Alles ist in stetiger Veränderung und Wandlung.“ (Bahr-Blatt, A2)' },
      { t: 'Das Ich ist eine unwandelbare Substanz.', ok: false, why: 'Das ist die überholte Vorstellung: „Der Mensch ist eine unwandelbare Substanz mit festem Zentrum.“ (Bahr-Blatt, A1)' },
      { t: 'Nicht die Wahrheit, sondern die Illusion ist das Element unseres Lebens.', ok: true, why: '„Nicht die Wahrheit, sondern die Illusion ist das Element unseres Lebens.“ (Bahr-Blatt, A2)' },
      { t: 'Das erkennende Ich steht den Dingen getrennt gegenüber.', ok: false, why: 'Das ist die überholte „Subjekt-Objekt-Trennung“ (Bahr-Blatt, A1).' },
    ],
  },
  {
    id: 'B1-03', kap: 1, afb: 1, typ: 'zuordnung', text: 'Bahr: Das unrettbare Ich',
    frage: 'Gehört die Aussage zur überholten oder zur neuen Vorstellung vom Ich?',
    kategorien: ['überholte Vorstellung (A1)', 'neue Vorstellung (A2)'],
    items: [
      { t: 'Es gibt eine klar erkennbare, wahre Wirklichkeit, die alle gleich wahrnehmen.', ok: 'überholte Vorstellung (A1)', why: '„Es gibt eine klar erkennbare, wahre Wirklichkeit, die von allen Subjekten gleich wahrgenommen werden kann.“ (A1)' },
      { t: 'Subjekt und Objekt sind getrennt.', ok: 'überholte Vorstellung (A1)', why: '„Das erkennende Ich (Subjekt) steht den Dingen (Objekten) getrennt gegenüber: Subjekt-Objekt-Trennung.“ (A1)' },
      { t: 'Der Mensch hat ein festes Zentrum.', ok: 'überholte Vorstellung (A1)', why: '„Der Mensch ist eine unwandelbare Substanz mit festem Zentrum.“ (A1)' },
      { t: 'Es gibt keine Kontinuität der Materie.', ok: 'neue Vorstellung (A2)', why: '„Keine Kontinuität der Materie: Alles ist in stetiger Veränderung und Wandlung.“ (A2)' },
      { t: 'Die Vorstellung vom Ich dient nur noch als Orientierungshilfe.', ok: 'neue Vorstellung (A2)', why: '„Die Vorstellung vom Ich dient nur noch als Orientierungshilfe in der Flüchtigkeit der Wirklichkeit.“ (A2)' },
      { t: 'Innere und äußere Welt beeinflussen sich gegenseitig.', ok: 'neue Vorstellung (A2)', why: '„Innere und äußere Welt beeinflussen sich gegenseitig, sie sind ‚eine wogende zähe Masse‘.“ (A2)' },
    ],
  },
  {
    id: 'B1-04', kap: 1, afb: 1, typ: 'kprim', text: 'Bahr: Folgen für die Kunst',
    frage: 'Welche Folgen hat Bahrs Sicht für Kunst und Literatur (A3)?',
    items: [
      { t: 'Kunst kann nur noch die subjektive Wirklichkeit (die „innere Welt“) wiedergeben.', ok: true, why: '„bloße Wiedergabe subjektiver Wirklichkeit (vgl. ‚innere Welt‘)“ (Bahr-Blatt, A3)' },
      { t: 'Kunst bildet die objektive Wirklichkeit genau und für alle gleich ab.', ok: false, why: 'Eine für alle gleiche, wahre Wirklichkeit gibt es nach Bahr nicht mehr (A1 ist „überholt“). Kunst gibt „subjektive Wirklichkeit“ wieder (A3).' },
      { t: 'Literatur zeigt den Strom von Wahrnehmungen im Inneren einer Figur (innerer Monolog).', ok: true, why: '„Wahrnehmungsstrom im Inneren einer Figur (innerer Monolog)“ (Bahr-Blatt, A3)' },
      { t: 'Verschiedene Sinneseindrücke verschmelzen und wechseln (Synästhesie).', ok: true, why: '„Verschmelzung und Wechsel der Sinneseindrücke (Synästhesie)“ (Bahr-Blatt, A3)' },
    ],
  },
  {
    id: 'B1-05', kap: 1, afb: 1, typ: 'mr', text: 'Bahr: Das unrettbare Ich',
    frage: 'Was weißt du über Hermann Bahr und seinen Text?',
    items: [
      { t: 'Sein Text heißt „Das unrettbare Ich“ und erschien 1904.', ok: true, why: 'Überschrift: „Hermann Bahr, ‚Das unrettbare Ich‘ (1904)“ (Bahr-Blatt).' },
      { t: 'Im Gesamtschaubild wird er dem Bereich „Philosophie / Erkenntnistheorie“ zugeordnet.', ok: true, why: 'Gesamtschaubild: „Hermann Bahr – Philosophie / Erkenntnistheorie“.' },
      { t: 'Sein Kernsatz lautet: „Gott ist tot.“', ok: false, why: '„Gott ist tot“ ist Nietzsches Kernsatz. Bahrs Kernsatz: „Das Ich ist unrettbar.“ (Gesamtschaubild)' },
      { t: 'Er hat das Drei-Instanzen-Modell der Psyche entwickelt.', ok: false, why: 'Das Drei-Instanzen-Modell stammt von Sigmund Freud („Das Ich und das Es“, 1923).' },
      { t: 'Er gilt als Begründer der Psychoanalyse.', ok: false, why: 'Psychologie / Psychoanalyse ist im Gesamtschaubild Freud zugeordnet.' },
    ],
  },
  {
    id: 'B1-06', kap: 1, afb: 1, typ: 'kprim', text: 'Bahr: Begriffe',
    frage: 'Begriffe aus der Station zu Bahr. Welche Erklärungen stimmen?',
    items: [
      { t: 'Synästhesie: Verschiedene Sinneseindrücke (Hören, Sehen, Fühlen) verschmelzen und wechseln.', ok: true, why: '„Verschiedene Sinneseindrücke (Hören, Sehen, Fühlen) verschmelzen und wechseln (Synästhesie).“ (Ergebnisse Station 1, A3)' },
      { t: 'Innerer Monolog: Eine Figur hält vor anderen Figuren eine laute Rede.', ok: false, why: 'Der innere Monolog zeigt den „Strom von Wahrnehmungen und Gedanken im Inneren einer Figur“ (Ergebnisse Station 1, A3), nicht eine Rede.' },
      { t: 'Subjekt ist das erkennende Ich, Objekte sind die Dinge.', ok: true, why: '„Das erkennende Ich (Subjekt) steht den Dingen (Objekten) getrennt gegenüber“ (Bahr-Blatt, A1).' },
      { t: 'Eine Momentaufnahme ist ein dauerhafter, fester Zustand.', ok: false, why: 'Gefühle und Wahrnehmungen sind „Stimmungen und Momentaufnahmen“ (A2), also flüchtig und „stets im Wandel“ (A3).' },
    ],
  },
  {
    id: 'B1-07', kap: 1, afb: 2, typ: 'kprim', text: 'Bahr: Schaubild',
    frage: 'Das Schaubild zu Bahr zeigt innere und äußere Welt in einer großen Ellipse „Wirklichkeit“. Was drückt es aus?',
    items: [
      { t: 'Der Doppelpfeil zeigt: Innere und äußere Welt beeinflussen sich gegenseitig.', ok: true, why: '„Innere und äußere Welt beeinflussen sich gegenseitig“ (A2), im Schaubild als Pfeil in beide Richtungen.' },
      { t: 'Die gestrichelten Linien zeigen: Zwischen Ich und Welt gibt es keine feste Grenze.', ok: true, why: 'Sie sind „eine wogende zähe Masse“ (A2), die alte Trennung von „Geist und Materie“ (A1) gilt nicht mehr.' },
      { t: 'Die Wirklichkeit besteht hier aus Wahrnehmung, Eindrücken und Stimmungen.', ok: true, why: 'Beschriftung der Ellipse: „Wahrnehmung, Eindrücke, Stimmungen“ (Bahr-Schaubild).' },
      { t: 'Die innere Welt ist von der äußeren Welt sicher abgeschottet.', ok: false, why: 'Genau das ist die „überholte Vorstellung“: „Geist und Materie (innere und äußere Welt) sind klar voneinander getrennt.“ (A1)' },
    ],
  },
  {
    id: 'B1-08', kap: 1, afb: 2, typ: 'mr', text: 'Bahr: Das unrettbare Ich',
    frage: 'Warum ist das Ich für Bahr „unrettbar“? Welche Begründungen passen zu Bahr?',
    items: [
      { t: 'Weil es nur ein Bündel wechselnder Empfindungen ist, keine feste Einheit.', ok: true, why: 'Gesamtschaubild, Ichkrise: „Es ist nur ein Bündel wechselnder Empfindungen (Bahr)“.' },
      { t: 'Weil alles in stetiger Veränderung und Wandlung ist.', ok: true, why: '„Keine Kontinuität der Materie: Alles ist in stetiger Veränderung und Wandlung.“ (A2)' },
      { t: 'Weil die Triebe des Es das Ich beherrschen.', ok: false, why: 'Das ist Freuds Begründung: „Triebe und Unbewusstes bestimmen den Menschen“ (Station 2).' },
      { t: 'Weil Gott tot ist.', ok: false, why: 'Das ist Nietzsches Gedanke („Gott ist tot“), nicht Bahrs.' },
      { t: 'Weil innere und äußere Welt ineinanderfließen.', ok: true, why: 'Sie sind „eine wogende zähe Masse“ (A2), ein abgegrenztes Ich lässt sich nicht mehr festhalten.' },
    ],
  },
  {
    id: 'B1-09', kap: 1, afb: 2, typ: 'zuordnung', text: 'Bahr: Folgen für die Kunst',
    frage: 'Ordne jedem Beispiel die Folge für die Kunst zu, die es zeigt (A3).',
    kategorien: ['subjektive Wirklichkeit', 'Stimmung / Momentaufnahme', 'Synästhesie', 'innerer Monolog'],
    items: [
      { t: 'Ein Maler malt eine Landschaft nicht, wie sie ist, sondern wie er sie empfindet.', ok: 'subjektive Wirklichkeit', why: '„bloße Wiedergabe subjektiver Wirklichkeit (vgl. ‚innere Welt‘)“ (A3)' },
      { t: 'Ein Gedicht hält den flüchtigen Eindruck eines Abends fest, der gleich vergeht.', ok: 'Stimmung / Momentaufnahme', why: '„Wiedergabe von Sinneseindrücken, die stets im Wandel sind (Stimmungen, Momentaufnahmen)“ (A3)' },
      { t: 'In einem Gedicht „klingen“ die Farben und die Musik „leuchtet“.', ok: 'Synästhesie', why: '„Verschmelzung und Wechsel der Sinneseindrücke (Synästhesie)“ (A3): Hören und Sehen vermischen sich.' },
      { t: 'Ein Erzähltext gibt ungeordnet wieder, was einer Figur gerade durch den Kopf geht.', ok: 'innerer Monolog', why: '„Wahrnehmungsstrom im Inneren einer Figur (innerer Monolog)“ (A3)' },
    ],
  },
  {
    id: 'B1-10', kap: 1, afb: 3, typ: 'kprim', text: 'Bahr: Das unrettbare Ich',
    frage: 'Beurteile die folgenden Aussagen zu Bahrs Text. Welche sind gut begründet?',
    items: [
      { t: 'Wenn es keine für alle gleiche Wirklichkeit gibt, kann ein Kunstwerk nicht mehr beanspruchen, die Welt „richtig“ abzubilden.', ok: true, why: 'Die „klar erkennbare, wahre Wirklichkeit“ ist überholt (A1). Darum bleibt der Kunst nur die „Wiedergabe subjektiver Wirklichkeit“ (A3).' },
      { t: 'Der Satz, die Illusion sei „das Element unseres Lebens“, bedeutet: Menschen lügen absichtlich.', ok: false, why: 'Gemeint ist keine Lüge: Unser Bild von Ich und Welt ist nur „ein Name, eine Illusion, ein Behelf“ (A2), weil sich alles wandelt.' },
      { t: 'Bahrs Sicht passt zur „Ichkrise“ im Gesamtschaubild.', ok: true, why: 'Ichkrise: „Das Ich verliert Einheit und Souveränität: Es ist nur ein Bündel wechselnder Empfindungen (Bahr)“ (Gesamtschaubild).' },
      { t: 'Nach Bahr sollte man die Vorstellung vom Ich ganz aufgeben, weil sie zu nichts mehr nützt.', ok: false, why: 'Sie hat noch einen Nutzen: „Die Vorstellung vom Ich dient nur noch als Orientierungshilfe in der Flüchtigkeit der Wirklichkeit.“ (A2)' },
    ],
  },

  // ================= Bereich 2: Sigmund Freud =================
  {
    id: 'B2-01', kap: 2, afb: 1, typ: 'zuordnung', text: 'Freud: Drei-Instanzen-Modell',
    frage: 'Freuds Drei-Instanzen-Modell der Psyche: Ordne jeder Beschreibung den passenden Begriff zu.',
    kategorien: ['Über-Ich', 'Ich', 'Es', 'Außenwelt'],
    items: [
      { t: 'Stimme des Gewissens, Resultat verinnerlichter sozialer Normen', ok: 'Über-Ich', why: '„Über-Ich = Stimme des Gewissens, Resultat verinnerlichter sozialer Normen“ (Freud-Schaubild)' },
      { t: 'Vermittlungsinstanz zwischen den Anforderungen der anderen drei', ok: 'Ich', why: '„Ich = Vermittlungsinstanz zwischen den Anforderungen aus Über-Ich, Es und Außenwelt“ (Freud-Schaubild)' },
      { t: 'Triebe, unbewusste Wünsche', ok: 'Es', why: '„Es = Triebe, unbewusste Wünsche“ (Freud-Schaubild)' },
      { t: 'Realität außerhalb der Psyche, z. B. physikalische Gesetze', ok: 'Außenwelt', why: '„[Außenwelt] Realität außerhalb der Psyche, z. B. physikalische Gesetze“ (Freud-Schaubild)' },
    ],
  },
  {
    id: 'B2-02', kap: 2, afb: 1, typ: 'kprim', text: 'Freud: Drei-Instanzen-Modell',
    frage: 'Was weißt du über Freud und sein Modell?',
    items: [
      { t: 'Das Modell stammt aus Freuds Schrift „Das Ich und das Es“ (1923).', ok: true, why: '„Quelle: ‚Das Ich und das Es‘ (1923)“ (Freud-Schaubild)' },
      { t: 'Freud wird dem Bereich „Philosophie / Religionskritik“ zugeordnet.', ok: false, why: 'Das ist Nietzsche. Freud steht für „Psychologie / Psychoanalyse“ (Gesamtschaubild).' },
      { t: 'Freud teilt die Psyche in zwei Instanzen ein: Körper und Geist.', ok: false, why: 'Es ist ein „Drei-Instanzen-Modell der Psyche“: Über-Ich, Ich und Es (Freud-Schaubild).' },
      { t: 'Die Außenwelt ist ein Teil der Psyche.', ok: false, why: 'Die Außenwelt ist „Realität außerhalb der Psyche“; im Schaubild trennt sie eine gestrichelte Linie von der „Psyche (Innenwelt)“.' },
    ],
  },
  {
    id: 'B2-03', kap: 2, afb: 1, typ: 'mr', text: 'Freud: Reiter-Gleichnis',
    frage: 'Freuds Reiter-Gleichnis: Welche Aussagen stimmen?',
    items: [
      { t: 'Das Ich gleicht einem Reiter.', ok: true, why: '„Das Ich gleicht einem Reiter, das Es einem Pferd mit überlegener Kraft.“ (Ergebnisse Station 2, Reiter-Gleichnis)' },
      { t: 'Das Es gleicht einem Pferd mit überlegener Kraft.', ok: true, why: '„… das Es einem Pferd mit überlegener Kraft.“ (Station 2, Reiter-Gleichnis)' },
      { t: 'Das Über-Ich gleicht dem Pferd.', ok: false, why: 'Das Pferd ist das Es, nicht das Über-Ich (Station 2, Reiter-Gleichnis).' },
      { t: 'Das Ich arbeitet mit „geborgten“ Kräften: Seine Energie stammt aus dem Es.', ok: true, why: '„Das Ich arbeitet mit ‚geborgten‘ Kräften: Seine Energie stammt eigentlich aus dem Es.“ (Station 2)' },
      { t: 'Der Reiter hat das Pferd immer fest im Griff.', ok: false, why: 'Im Gegenteil: „Oft setzt das Ich den Willen des Es um, ‚als ob es der eigene wäre‘.“ (Station 2)' },
    ],
  },
  {
    id: 'B2-04', kap: 2, afb: 1, typ: 'mr', text: 'Freud: Das bedrohte Ich',
    frage: 'Das bedrohte Ich: Von welchen Seiten droht dem Ich nach Freud Gefahr?',
    items: [
      { t: 'von der Außenwelt', ok: true, why: '„Das bedrohte Ich: drei Gefahren – von der Außenwelt“ (Station 2)' },
      { t: 'von der Libido (Triebenergie) des Es', ok: true, why: '„von der Libido (Triebenergie) des Es“ (Station 2)' },
      { t: 'von der Strenge des Über-Ichs', ok: true, why: '„von der Strenge des Über-Ichs“ (Station 2)' },
      { t: 'von Gott', ok: false, why: 'Gott kommt in Freuds Modell nicht vor. Die drei Gefahren sind Außenwelt, Es und Über-Ich (Station 2).' },
      { t: 'von der Sprache', ok: false, why: 'Die Sprache gehört nicht zu den drei Gefahren. Die Sprachkrise steht im Gesamtschaubild (Hofmannsthal).' },
      { t: 'von den Ichs anderer Menschen', ok: false, why: 'Nicht genannt. Die drei Gefahren sind Außenwelt, Libido des Es und Strenge des Über-Ichs (Station 2).' },
    ],
  },
  {
    id: 'B2-05', kap: 2, afb: 1, typ: 'zuordnung', text: 'Freud: Die drei Kränkungen',
    frage: 'Die drei Kränkungen der Menschheit: Wer steht hinter welcher Erkenntnis?',
    kategorien: ['Kopernikus (kosmologische Kränkung)', 'Darwin (biologische Kränkung)', 'Freud (psychologische Kränkung)'],
    items: [
      { t: 'Die Erde und mit ihr der Mensch ist nicht der Mittelpunkt des Universums.', ok: 'Kopernikus (kosmologische Kränkung)', why: '„1. kosmologische Kränkung: Nikolaus Kopernikus – Die Erde und mit ihr der Mensch ist nicht der Mittelpunkt des Universums.“ (Station 2)' },
      { t: 'Der Mensch ist kein besonderes Geschöpf Gottes, sondern stammt von affenähnlichen Vorfahren ab.', ok: 'Darwin (biologische Kränkung)', why: '„2. biologische Kränkung: Charles Darwin – Der Mensch ist kein besonderes Geschöpf Gottes …“ (Station 2)' },
      { t: 'Das Ich ist nicht Herr in seinem eigenen Haus: Triebe und Unbewusstes bestimmen den Menschen.', ok: 'Freud (psychologische Kränkung)', why: '„3. psychologische Kränkung: Sigmund Freud – Das Ich ist nicht Herr in seinem eigenen Haus“ (Station 2)' },
    ],
  },
  {
    id: 'B2-06', kap: 2, afb: 1, typ: 'kprim', text: 'Freud: Folgen für das Selbstbild',
    frage: 'Welche Folgen hat Freuds Modell für das Selbstbild des Menschen?',
    items: [
      { t: 'Verlust der Gewissheit über das eigene Sein', ok: true, why: '„Verlust der Gewissheit über das eigene Sein“ (Freud-Blatt, Folgen für das Selbstbild)' },
      { t: 'Kontrollverlust, Verlust der Selbstbestimmtheit', ok: true, why: '„Kontrollverlust, Verlust der Selbstbestimmtheit“ (Freud-Blatt)' },
      { t: 'Die Seele wird zum Gegenstand der Forschung.', ok: true, why: '„Berechenbarkeit der Psyche im Sinne der Naturwissenschaften: Die Seele wird zum Gegenstand der Forschung.“ (Freud-Blatt)' },
      { t: 'Der Mensch fühlt sich sicherer, weil er sich nun ganz beherrschen kann.', ok: false, why: 'Das Gegenteil folgt: „Kontrollverlust, Verlust der Selbstbestimmtheit“ (Freud-Blatt).' },
    ],
  },
  {
    id: 'B2-07', kap: 2, afb: 2, typ: 'kprim', text: 'Freud: Das bedrohte Ich',
    frage: 'Das Schaubild heißt „Das bedrohte Ich“. Welche Aussagen erklären den Titel richtig?',
    items: [
      { t: 'Die Pfeile von Über-Ich, Es und Außenwelt zeigen alle auf das Ich.', ok: true, why: 'Im Freud-Schaubild laufen drei Pfeile auf das Ich zu: vom Über-Ich, vom Es und von der Außenwelt.' },
      { t: 'Das Ich muss die Forderungen von drei Seiten ausgleichen und gerät dadurch unter Druck.', ok: true, why: 'Ich = „Vermittlungsinstanz zwischen den Anforderungen aus Über-Ich, Es und Außenwelt“; daher „drei Gefahren“ (Station 2).' },
      { t: 'Das Ich steht über Es und Über-Ich und gibt ihnen Befehle.', ok: false, why: 'Das Ich vermittelt nur; es arbeitet sogar mit „geborgten“ Kräften aus dem Es (Station 2, Reiter-Gleichnis).' },
      { t: 'Bedroht ist das Ich vor allem durch Krankheiten des Körpers.', ok: false, why: 'Genannt werden Außenwelt, „Libido (Triebenergie) des Es“ und „Strenge des Über-Ichs“ (Station 2), keine Krankheiten.' },
    ],
  },
  {
    id: 'B2-08', kap: 2, afb: 2, typ: 'zuordnung', text: 'Freud: Drei-Instanzen-Modell',
    frage: 'Beispiel Schokolade: Welche Instanz „spricht“ hier?',
    kategorien: ['Es', 'Über-Ich', 'Außenwelt', 'Ich'],
    items: [
      { t: '„Ich will sofort die ganze Tafel Schokolade essen!“', ok: 'Es', why: 'Es = „Triebe, unbewusste Wünsche“ (Freud-Schaubild): sofortige Befriedigung.' },
      { t: '„Das darfst du nicht, die Schokolade gehört deiner Schwester.“', ok: 'Über-Ich', why: 'Über-Ich = „Stimme des Gewissens, Resultat verinnerlichter sozialer Normen“ (Freud-Schaubild).' },
      { t: 'Der Laden hat schon geschlossen, es gibt keine Schokolade mehr zu kaufen.', ok: 'Außenwelt', why: 'Außenwelt = „Realität außerhalb der Psyche“ (Freud-Schaubild).' },
      { t: '„Ich frage meine Schwester, ob ich ein Stück haben darf.“', ok: 'Ich', why: 'Ich = „Vermittlungsinstanz zwischen den Anforderungen aus Über-Ich, Es und Außenwelt“ (Freud-Schaubild): Es findet einen Ausgleich.' },
    ],
  },
  {
    id: 'B2-09', kap: 2, afb: 2, typ: 'mr', text: 'Freud: Nicht Herr im eigenen Haus',
    frage: 'Freuds Kernsatz lautet: „Das Ich ist nicht Herr in seinem eigenen Haus.“ Welche Erklärungen passen?',
    items: [
      { t: 'Mit dem „Haus“ ist die eigene Psyche gemeint.', ok: true, why: 'Es geht um das Innere des Menschen: „Triebe und Unbewusstes bestimmen den Menschen“ (Station 2, psychologische Kränkung).' },
      { t: 'Das Ich setzt oft den Willen des Es um, als ob es der eigene wäre.', ok: true, why: '„Oft setzt das Ich den Willen des Es um, ‚als ob es der eigene wäre‘.“ (Station 2, Reiter-Gleichnis)' },
      { t: 'Gemeint ist, dass andere Menschen über unsere Wohnung bestimmen.', ok: false, why: 'Das „Haus“ ist bildlich gemeint: die Psyche, nicht eine Wohnung.' },
      { t: 'Das Ich ist der unumschränkte Herrscher über die Psyche.', ok: false, why: 'Das widerspricht dem Kernsatz: Es kommt zu „Kontrollverlust, Verlust der Selbstbestimmtheit“ (Freud-Blatt).' },
      { t: 'Der Mensch wird nach Freud nur von Gott gelenkt.', ok: false, why: 'Bei Freud bestimmen „Triebe und Unbewusstes“ den Menschen (Station 2), nicht Gott.' },
    ],
  },
  {
    id: 'B2-10', kap: 2, afb: 3, typ: 'kprim', text: 'Freud: Die drei Kränkungen',
    frage: 'Warum gilt Freuds Kränkung als die „empfindlichste“? Beurteile die Aussagen.',
    items: [
      { t: 'Kopernikus und Darwin betreffen die Stellung des Menschen in der Welt, Freud betrifft sein eigenes Inneres.', ok: true, why: 'Kopernikus: nicht „Mittelpunkt des Universums“; Darwin: kein „besonderes Geschöpf Gottes“; Freud: „nicht Herr in seinem eigenen Haus“ (Station 2).' },
      { t: 'Nach Freud kann sich der Mensch nicht einmal mehr seiner selbst sicher sein.', ok: true, why: 'Folge: „Verlust der Gewissheit über das eigene Sein“ (Freud-Blatt).' },
      { t: 'Freuds Kränkung ist die harmloseste, weil sie nur Fachleute betrifft.', ok: false, why: 'Sie betrifft jeden Menschen ganz persönlich: „Kontrollverlust, Verlust der Selbstbestimmtheit“ (Freud-Blatt).' },
      { t: 'Freuds Modell gibt dem Menschen die Herrschaft über sich zurück, die Kopernikus und Darwin ihm genommen haben.', ok: false, why: 'Freud nimmt dem Menschen auch noch die Herrschaft über sich selbst: „Das Ich ist nicht Herr in seinem eigenen Haus“ (Station 2).' },
    ],
  },

  // ================= Bereich 3: Nietzsche und die Krisen der Jahrhundertwende =================
  {
    id: 'B3-01', kap: 3, afb: 1, typ: 'reihe', text: 'Nietzsche: Gott ist tot',
    frage: 'Bring Nietzsches Gedankenschritte in die richtige Reihenfolge (oben = zuerst).',
    items: [
      'Wissenschaft, Aufklärung und Fortschritt untergraben den Glauben.',
      '„Gott ist tot“: Der christlich-metaphysische Glaube geht verloren.',
      'Es gibt keine absoluten Werte und Wahrheiten mehr (Nihilismus).',
      'Orientierungslosigkeit: Der Mensch weiß nicht mehr, wozu er leben soll.',
      'Der Mensch muss selbst neue Werte schaffen („Übermensch“).',
    ],
    erkl: 'Nietzsche-Schaubild: „Wissenschaft (Kopernikus, Darwin), Aufklärung und Fortschritt untergraben den Glauben.“ → „‚Gott ist tot‘: Die christliche Gottesvorstellung ist überholt …“ → „Es gibt keine absoluten Werte und Wahrheiten mehr (Nihilismus).“ → „Orientierungslosigkeit: Der Mensch weiß nicht mehr, woran er sich halten und wozu er leben soll.“ → „Nietzsches Antwort: Der Mensch muss selbst neue Werte schaffen (‚Umwertung aller Werte‘, ‚Übermensch‘).“',
  },
  {
    id: 'B3-02', kap: 3, afb: 1, typ: 'kprim', text: 'Nietzsche: Gott ist tot',
    frage: 'Was weißt du über Friedrich Nietzsche?',
    items: [
      { t: 'Sein Kernsatz lautet: „Gott ist tot.“', ok: true, why: 'Gesamtschaubild: „Friedrich Nietzsche – ‚Gott ist tot.‘“' },
      { t: 'Nihilismus heißt: Es gibt keine absoluten Werte und Wahrheiten mehr.', ok: true, why: '„Es gibt keine absoluten Werte und Wahrheiten mehr (Nihilismus).“ (Nietzsche-Schaubild)' },
      { t: 'Er wird dem Bereich „Philosophie / Religionskritik“ zugeordnet.', ok: true, why: 'Gesamtschaubild: „Friedrich Nietzsche – Philosophie / Religionskritik“.' },
      { t: 'Seine Antwort: Der Mensch soll zum christlichen Glauben zurückkehren.', ok: false, why: 'Nein: „Der Mensch muss selbst neue Werte schaffen (‚Umwertung aller Werte‘, ‚Übermensch‘).“ (Nietzsche-Schaubild)' },
    ],
  },
  {
    id: 'B3-03', kap: 3, afb: 1, typ: 'mr', text: 'Nietzsche: Gott ist tot',
    frage: 'Was untergräbt nach Nietzsche den Glauben an Gott?',
    items: [
      { t: 'die Wissenschaft (Kopernikus, Darwin)', ok: true, why: '„Wissenschaft (Kopernikus, Darwin), Aufklärung und Fortschritt untergraben den Glauben.“ (Nietzsche-Schaubild)' },
      { t: 'die Aufklärung', ok: true, why: '„… Aufklärung und Fortschritt untergraben den Glauben.“ (Nietzsche-Schaubild)' },
      { t: 'der Fortschritt', ok: true, why: '„… Aufklärung und Fortschritt untergraben den Glauben.“ (Nietzsche-Schaubild)' },
      { t: 'die Kirche selbst', ok: false, why: 'Nicht genannt. Genannt werden Wissenschaft, Aufklärung und Fortschritt (Nietzsche-Schaubild).' },
      { t: 'der Expressionismus', ok: false, why: 'Der Expressionismus kommt erst danach, im „Ausblick“ des Gesamtschaubilds.' },
      { t: 'Freuds Psychoanalyse', ok: false, why: 'Im Nietzsche-Schaubild stehen als Beispiele nur „Kopernikus, Darwin“.' },
    ],
  },
  {
    id: 'B3-04', kap: 3, afb: 1, typ: 'zuordnung', text: 'Gesamtschaubild: Krisen',
    frage: 'Die Krisen der Jahrhundertwende: Ordne jeder Beschreibung die passende Krise zu.',
    kategorien: ['Ichkrise', 'Identitätskrise', 'Sinnkrise', 'Orientierungskrise', 'Sprachkrise'],
    items: [
      { t: 'Das Ich verliert Einheit und Souveränität.', ok: 'Ichkrise', why: '„Ichkrise: Das Ich verliert Einheit und Souveränität“ (Gesamtschaubild)' },
      { t: 'Der Einzelne weiß nicht mehr, wer er ist: kein fester Platz in Familie, Gesellschaft und Glauben.', ok: 'Identitätskrise', why: '„Identitätskrise: Der Einzelne weiß nicht mehr, wer er ist …“ (Gesamtschaubild)' },
      { t: 'Ohne Gott und Jenseits fehlt die Antwort auf das „Warum?“.', ok: 'Sinnkrise', why: '„Sinnkrise: Ohne Gott und Jenseits fehlt die Antwort auf das ‚Warum?‘“ (Gesamtschaubild)' },
      { t: 'Es gibt keine absoluten Werte mehr, an denen man sein Handeln ausrichten kann.', ok: 'Orientierungskrise', why: '„Orientierungskrise: Es gibt keine absoluten Werte und Wahrheiten mehr …“ (Gesamtschaubild)' },
      { t: 'Die vertrauten Worte „zerfallen“ (Hofmannsthal).', ok: 'Sprachkrise', why: '„Sprachkrise: … die Worte ‚zerfallen‘ (Hofmannsthal).“ (Gesamtschaubild)' },
    ],
  },
  {
    id: 'B3-05', kap: 3, afb: 1, typ: 'mr', text: 'Gesamtschaubild: Umbrüche',
    frage: 'Welche Umbrüche um 1900 nennt das Gesamtschaubild?',
    items: [
      { t: 'Wissenschaft und Technik', ok: true, why: '„Umbrüche um 1900: Wissenschaft und Technik · Beschleunigung · …“ (Gesamtschaubild)' },
      { t: 'Beschleunigung', ok: true, why: '„Beschleunigung“ (Gesamtschaubild, Umbrüche um 1900)' },
      { t: 'Ablösung von Traditionen', ok: true, why: '„Ablösung von Traditionen“ (Gesamtschaubild, Umbrüche um 1900)' },
      { t: 'Verlust von Fixpunkten (Universum, Gott und christliche Moral, Familienbild)', ok: true, why: '„Verlust von Fixpunkten (Universum, Gott und christliche Moral, Familienbild)“ (Gesamtschaubild)' },
      { t: 'Rückkehr zu alten Traditionen', ok: false, why: 'Im Gegenteil: „Ablösung von Traditionen“ (Gesamtschaubild).' },
      { t: 'wachsende Sicherheit', ok: false, why: 'Im Gegenteil: „Unsicherheit“ (Gesamtschaubild, Umbrüche um 1900).' },
    ],
  },
  {
    id: 'B3-06', kap: 3, afb: 1, typ: 'kprim', text: 'Gesamtschaubild',
    frage: 'Der Aufbau des Gesamtschaubilds „Das Menschenbild um 1900“: Welche Aussagen stimmen?',
    items: [
      { t: 'Bahr, Freud und Nietzsche führen gemeinsam zum „Zerfall eines ganzheitlichen Menschenbildes“.', ok: true, why: 'Die Pfeile von allen drei Kästen führen zu „Zerfall eines ganzheitlichen Menschenbildes“ (Gesamtschaubild).' },
      { t: 'Am Ende des Schaubilds steht ein neues, festes und sicheres Menschenbild.', ok: false, why: 'Am Ende stehen „Krisenzeit“, die „Sprachkrise“ und der „Ausblick: Expressionismus“ (Gesamtschaubild).' },
      { t: 'In der Sprachkrise „zerfallen“ die Worte (Hofmannsthal).', ok: true, why: '„Die Leere und Zersplitterung lässt sich mit der vertrauten Sprache kaum noch ausdrücken; die Worte ‚zerfallen‘ (Hofmannsthal).“' },
      { t: 'Der Expressionismus kehrt zur vertrauten, ruhigen Sprache zurück.', ok: false, why: 'Ausblick: „Neue, ausdrucksstarke Sprache und Kunst“ (Gesamtschaubild).' },
    ],
  },
  {
    id: 'B3-07', kap: 3, afb: 2, typ: 'zuordnung', text: 'Gesamtschaubild: Krisen',
    frage: 'Ein Mensch um 1900 sagt … Zu welcher Krise passt die Aussage am besten?',
    kategorien: ['Ichkrise', 'Identitätskrise', 'Sinnkrise', 'Orientierungskrise', 'Sprachkrise'],
    items: [
      { t: '„Ich bin heute ein anderer als gestern. Was ist überhaupt mein Ich?“', ok: 'Ichkrise', why: 'Das Ich ist „nur ein Bündel wechselnder Empfindungen“ (Ichkrise, Gesamtschaubild).' },
      { t: '„In meiner Familie und im Dorf habe ich keinen festen Platz mehr.“', ok: 'Identitätskrise', why: '„kein fester Platz in Familie, Gesellschaft und Glauben“ (Identitätskrise, Gesamtschaubild)' },
      { t: '„Wozu lebe ich eigentlich, wenn es kein Jenseits gibt?“', ok: 'Sinnkrise', why: '„Ohne Gott und Jenseits fehlt die Antwort auf das ‚Warum?‘“ (Sinnkrise, Gesamtschaubild)' },
      { t: '„Niemand kann mir mehr sagen, was richtig und was falsch ist.“', ok: 'Orientierungskrise', why: '„keine absoluten Werte und Wahrheiten mehr, an denen man sein Handeln ausrichten kann“ (Orientierungskrise)' },
      { t: '„Mir fehlen die Worte. Alles, was ich sage, klingt leer.“', ok: 'Sprachkrise', why: '„Die Leere und Zersplitterung lässt sich mit der vertrauten Sprache kaum noch ausdrücken“ (Sprachkrise)' },
    ],
  },
  {
    id: 'B3-08', kap: 3, afb: 2, typ: 'kprim', text: 'Nietzsche · Gesamtschaubild',
    frage: 'Wie hängen Nietzsches Gedanken mit den Krisen im Gesamtschaubild zusammen?',
    items: [
      { t: 'Ohne absolute Werte fehlt der Maßstab für das Handeln: Das führt zur Orientierungskrise.', ok: true, why: 'Orientierungskrise: „keine absoluten Werte und Wahrheiten mehr … (Nihilismus, Verlust der Fixpunkte)“ (Gesamtschaubild).' },
      { t: 'Ohne Gott und Jenseits fehlt die Antwort auf das „Warum?“: Das führt zur Sinnkrise.', ok: true, why: 'Sinnkrise: „Das Leben hat keinen vorgegebenen Sinn mehr (Nietzsche).“ (Gesamtschaubild)' },
      { t: 'Im Gesamtschaubild wird die Ichkrise vor allem mit Nietzsche begründet.', ok: false, why: 'Die Ichkrise wird mit Bahr („Bündel wechselnder Empfindungen“) und Freud („nicht Herr im eigenen Haus“) begründet.' },
      { t: '„Umwertung aller Werte“ heißt: Der Mensch muss selbst neue Werte schaffen.', ok: true, why: '„Nietzsches Antwort: Der Mensch muss selbst neue Werte schaffen (‚Umwertung aller Werte‘, ‚Übermensch‘).“' },
    ],
  },
  {
    id: 'B3-09', kap: 3, afb: 2, typ: 'mr', text: 'Bahr · Freud · Nietzsche',
    frage: 'Was haben Bahr, Freud und Nietzsche gemeinsam?',
    items: [
      { t: 'Alle drei tragen zum „Zerfall eines ganzheitlichen Menschenbildes“ bei.', ok: true, why: 'Alle drei Kästen führen im Gesamtschaubild zum „Zerfall eines ganzheitlichen Menschenbildes“.' },
      { t: 'Alle drei beantworten die Frage: „Wie sieht sich der Mensch selbst?“', ok: true, why: 'Die Leitfrage „Wie sieht sich der Mensch selbst?“ verzweigt im Gesamtschaubild zu Bahr, Freud und Nietzsche.' },
      { t: 'Alle drei sind Psychoanalytiker.', ok: false, why: 'Nur Freud: Bahr steht für „Philosophie / Erkenntnistheorie“, Nietzsche für „Philosophie / Religionskritik“.' },
      { t: 'Alle drei finden im christlichen Glauben einen sicheren Halt.', ok: false, why: 'Bei Nietzsche geht „der christlich-metaphysische Glaube … verloren“. Insgesamt führen alle drei zum „Verlust von Fixpunkten (Universum, Gott und christliche Moral, Familienbild)“ (Gesamtschaubild).' },
      { t: 'Alle drei stärken das Bild vom Menschen als freiem, souveränem Ich.', ok: false, why: 'Im Gegenteil: „Das Ich verliert Einheit und Souveränität“ (Ichkrise), Werte und Sinn gehen verloren.' },
    ],
  },
  {
    id: 'B3-10', kap: 3, afb: 3, typ: 'kprim', text: 'Nietzsche · Gesamtschaubild',
    frage: 'Beurteile die Aussagen. Welche sind mit dem Material gut begründet?',
    items: [
      { t: '„Gott ist tot“ kann man als weitere Kränkung sehen: Der Mensch verliert den Halt im Glauben.', ok: true, why: 'Wie die drei Kränkungen nimmt auch Nietzsches Gedanke dem Menschen einen Fixpunkt: „Der Mensch weiß nicht mehr, woran er sich halten und wozu er leben soll.“' },
      { t: 'Die Sprachkrise folgt aus den anderen Krisen: Was zerfällt, lässt sich kaum noch ausdrücken.', ok: true, why: 'Im Gesamtschaubild führen alle vier Krisen per Pfeil zur Sprachkrise: „Die Leere und Zersplitterung lässt sich mit der vertrauten Sprache kaum noch ausdrücken“.' },
      { t: 'Nietzsche nimmt den Nihilismus als Endpunkt hin und sieht keinen Ausweg.', ok: false, why: 'Er gibt eine Antwort: „Der Mensch muss selbst neue Werte schaffen (‚Umwertung aller Werte‘, ‚Übermensch‘).“' },
      { t: 'Das Gesamtschaubild zeigt die Krisen als voneinander unabhängige Probleme.', ok: false, why: 'Alle Krisen gehen aus dem „Zerfall eines ganzheitlichen Menschenbildes“ hervor und münden in die Sprachkrise.' },
    ],
  },
];
