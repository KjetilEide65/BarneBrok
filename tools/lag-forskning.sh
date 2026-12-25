#!/bin/sh
# Lager forskning*.html fra Markdown-rapportene i docs/. Krever pandoc.
# Kjør fra prosjektmappa:  sh tools/lag-forskning.sh
set -e
lag() {  # $1 = markdown-fil, $2 = html-fil, $3 = tittel
  {
    cat <<HODE
<!DOCTYPE html>
<html lang="nb">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>$3</title>
<link rel="stylesheet" href="site.css">
<link rel="icon" href="logo/akademiet-symbol-oransje.svg" type="image/svg+xml">
</head>
<body data-side="forskning">
<main><div class="wrap">$VALG<article class="artikkel">
HODE
    pandoc "$1" -f gfm -t html --no-highlight
    cat <<FOT
</article></div></main>
<script src="data/kurs.js"></script>
<script src="data/ting.js"></script>
<script src="data/aktiviteter.js"></script>
<script src="js/site.js"></script>
</body>
</html>
FOT
  } > "$2"
}
VALG=""
[ -f docs/forskning-laeresystem.md ] && VALG='<p class="ikke-utskrift rapportvalg"><a href="forskning.html">Rapport 1: spill og programmer</a> · <a href="forskning-laeresystem.html">Rapport 2: læresystemet</a></p>'
lag docs/forskning.md forskning.html "MatteGYM forskning: spill og programmer"
[ -f docs/forskning-laeresystem.md ] && lag docs/forskning-laeresystem.md forskning-laeresystem.html "MatteGYM forskning: læresystemet"
echo ferdig
