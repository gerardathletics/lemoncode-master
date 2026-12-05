# 9 · Cloud

Índice de los ejercicios del Máster Frontend Lemoncode

[Ver el sitio publicado](https://gerardathletics.github.io/lemoncode-master/)

## Despliegue manual

1. Desde `9-cloud`, ejecuté `npm ci` y `npm run build`.
2. Creé la rama `gh-pages`.
3. Copié el contenido de `9-cloud/dist/index.html` a `docs/index.html`
   en la rama `gh-pages`.
4. En Settings -> Pages, seleccioné Deploy from a branch, `gh-pages` y `/docs`.
5. Abrí el sitio publicado y comprobé el enlace a Bundling.

## Despliegue automático

El workflow [`cd.yml`](../.github/workflows/cd.yml) está en la raíz del
repositorio, dentro de `.github/workflows`. Se activa con cada `push` a
`main`, incluidos los cambios que llegan al hacer merge de un pull request.

GitHub Actions instala las dependencias, ejecuta el build de Vite en
`9-cloud` y publica `9-cloud/dist` en GitHub Pages.

[Ver la ejecución verificada](https://github.com/gerardathletics/lemoncode-master/actions/runs/47584477971)
