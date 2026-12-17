#!/bin/sh
# Zostaví index.html zo zdrojov v src/
cd "$(dirname "$0")"
{ cat src/head.html; echo '<script>'; echo "const APP_VER='$(date -u +%Y-%m-%d\ %H:%M)';"; cat src/cycles.js src/engine.js src/ui.js; echo '</script>'; echo '</body></html>'; } > index.html
