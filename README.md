# Timeregistrering

En nettapp der tre testbrukere kan registrere start og slutt på arbeidsdagen. Mens en vakt pågår, viser siden hvor lenge brukeren har vært på jobb.

![En pågående vakt med starttid, arbeidstid og knappen Avslutt arbeidsdag](docs/preview.jpg)

## Prøv en arbeidsdag

Kjør kommandoen i prosjektmappen med Python 3 og åpne [appen](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

1. Velg **Ansatt 01** og trykk **Start arbeidsdag**.
2. Bytt til **Ansatt 02**. Den nye brukeren har sin egen registrering.
3. Bytt tilbake til **Ansatt 01** og trykk **Avslutt arbeidsdag**. Starttid, sluttid og samlet arbeidstid vises nederst.

## Hvordan tiden beregnes

[JavaScript-koden](script.js) lagrer tidsstempler per bruker og dato i `localStorage`. Den beregner arbeidstiden fra starttidspunktet hver gang siden oppdateres. Du kan derfor lukke fanen og fortsette i samme nettleser.

Demoen støtter én vakt per bruker per kalenderdag. Den har ingen innlogging eller felles database.
