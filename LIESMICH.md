# Menschenbild-Check: Bahr · Freud · Nietzsche

Web-App mit 30 Multiple-Choice-Aufgaben zum Material „Das Menschenbild um 1900“ (Gesamtschaubild, Blätter zu Hermann Bahr, Sigmund Freud und Friedrich Nietzsche, Ergebnisse der Stationen). Sie funktioniert genau wie die Apps zur „Verwandlung“ und zum Expressionismus:

- **Üben:** „Durchmischen“ stellt 12 Aufgaben aus allen Themen zusammen (oder 6 aus einem Themenbereich). Nach dem Auswerten gibt es Notenpunkte und zu jedem Fehler eine Erklärung mit Beleg aus dem Material.
- **Prüfung:** Die Lehrkraft legt eine Prüfung an (Standard 12 Aufgaben) und nennt den Code. Jede Person bekommt eine **Prüfungsnummer** statt eines Namens. Mit Warteraum, Zeitlimit, Notenpunkten 0–15, Korrektur nach der Abgabe und CSV-Export.

**Neu in dieser App:** Die Fragen sind etwas einfacher formuliert, und bei jeder Aufgabe steht, wie viele Antworten richtig sind („Genau 2 von 4 Aussagen sind richtig, 2 sind falsch.“). Bei Zuordnungen steht, dass jede Antwort genau einmal passt bzw. wie oft sie vorkommt.

## Aufgabenpool

| Themenbereich | Material | AFB I | AFB II | AFB III |
|---|---|---|---|---|
| 1 Das unrettbare Ich | Bahr, „Das unrettbare Ich“ (1904): alte/neue Vorstellung, Folgen für die Kunst | 6 | 3 | 1 |
| 2 Das bedrohte Ich | Freud: Drei-Instanzen-Modell, Reiter-Gleichnis, drei Gefahren, drei Kränkungen | 6 | 3 | 1 |
| 3 Gott ist tot und die Krisen | Nietzsche: Gedankenschritte, Nihilismus; Gesamtschaubild: Umbrüche, fünf Krisen, Ausblick | 6 | 3 | 1 |

Jede Ziehung hält das Verhältnis 60/30/10 ein: bei 12 Aufgaben 7 × AFB I, 4 × AFB II, 1 × AFB III, je 4 pro Themenbereich. Formate: Kprim, Mehrfachauswahl, Reihenfolge und Zuordnung.

Alle Aufgaben mit Lösungen stehen in `Aufgabenpool_mit_Loesungen.html` (im Browser öffnen, druckbar) und in der App unter „Aufgabenpool“.

## Online stellen (GitHub + Render)

1. Den Inhalt dieses Ordners in ein **eigenes** GitHub-Repository hochladen (nicht in das Repository einer anderen App).
2. Auf render.com „New“ → „Web Service“ → Repository wählen.
3. Build Command: `npm install`, Start Command: `node server.js`, Plan „Free“. Unter „Environment“ die Variable `LEHRER_PASSWORT` anlegen.
4. Nach ca. 2 Minuten ist die App unter einer Adresse wie `https://menschenbild-xyz.onrender.com` erreichbar.

Der Gratis-Dienst schläft nach 15 Minuten ein (vor der Stunde einmal aufrufen), und nach einem Neustart sind gespeicherte Prüfungen weg. Deshalb die Ergebnisse direkt nach der Prüfung als CSV herunterladen.

Lokal: `node server.js` im Ordner starten und `http://localhost:3000` öffnen (Node.js ab Version 18, keine Pakete nötig).

## Anpassen

Aufgaben stehen in `fragen.js` (Felder `kap` = Themenbereich 1–3, `afb`, `typ`, `text` = Material, `frage`, `items` mit `t`/`ok`/`why`). Die Anzahl richtiger Antworten berechnet die App selbst aus den `ok`-Feldern. Ablauf einer Prüfung, Datenschutz und Technik sind identisch mit der App zur „Verwandlung“; Details stehen in deren LIESMICH.
