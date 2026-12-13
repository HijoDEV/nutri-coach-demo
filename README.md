# Nutri Coach · démo repensée

Démo front (Vite + React 18), sans backend : toutes les données sont fictives et vivent en mémoire (rechargement = réinitialisation).

- `#/` : landing page
- `#/client` : app client (mobile, cadre de téléphone sur ordinateur)
- `#/coach` : espace coach

L'app client et l'espace coach partagent le même état : un message, une pesée ou un aliment ajouté d'un côté apparaît de l'autre.
Les calculs (`src/lib/nutrition.js`) et la base d'aliments (`src/lib/foods.js`) sont repris tels quels de l'app d'origine.

```bash
npm install
npm run dev
```
