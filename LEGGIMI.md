# Il mio sito

Questo file non compare sul sito: è solo un promemoria per me.

## Com'è fatto

```
_posts/            gli articoli, un file per ognuno
_data/books.yml    tutti i libri
images/            le foto
  home.jpg           la foto della Home
  about-1.jpg        prima foto dell'About
  about-2.jpg        seconda foto dell'About
  selected/          le foto della pagina Photos
about.html         il testo dell'About
_config.yml        nome del sito, link, email
```

Le cartelle `_layouts`, `_includes` e `assets` contengono la grafica: di solito non si toccano.

## Scrivere un articolo

1. Entra nella cartella `_posts` e crea un file nuovo (Add file → Create new file).
2. Il nome deve essere: data, trattino, titolo senza spazi né accenti, `.md`.
   Esempio: `2026-12-12-perche-ho-aperto-questo-sito.md`
3. Scrivi in cima al file:

```
---
title: Perché ho aperto questo sito
---
```

   Se il titolo contiene i due punti, mettilo tra virgolette: `title: "Economia: due idee"`.
4. Sotto, scrivi l'articolo. Una riga vuota separa i paragrafi.
5. Clicca Commit changes. Dopo un paio di minuti l'articolo è online.

Qualche formattazione utile:

```
*corsivo*
**grassetto**
[testo del link](https://indirizzo.com)
[le mie foto](/photos/)
## Un sottotitolo
> Una citazione
```

## Aggiungere un libro

Apri `_data/books.yml`, clicca la matita e copia un blocco come questo nel punto giusto:

```
- titolo: Il nome della rosa
  autore: Umberto Eco
  cognome: Eco
  stato: letto
  anno: 2026
  commento: Una riga, se ho qualcosa da dire.
```

Lo `stato` può essere `letto`, `in lettura` o `da leggere`. L'`anno` serve solo per i letti. Il `commento` è facoltativo.
Attenzione agli spazi: le righe dopo la prima iniziano con due spazi. Se un testo contiene i due punti, mettilo tra virgolette.

Quando finisci un libro, cambia `in lettura` in `letto` e aggiungi l'anno.

## Aggiungere una foto

1. Ridimensionala a circa 2000 pixel sul lato lungo (Anteprima → Strumenti → Regola dimensioni).
2. Caricala in `images/selected/`.

Le foto appaiono in ordine di nome: `01.jpg`, `02.jpg`, … Per mettere una foto tra la 05 e la 06 puoi chiamarla `05b.jpg`.
I nomi devono essere in minuscolo, senza spazi né accenti.

## Statistiche

Il codice di Cloudflare Web Analytics va incollato in `_includes/analytics.html`.
