# Деплой

Перед любым деплоем: `npm install && npm run build`. Если сборка не проходит, пришлите вывод ошибки.

## Вариант 1. Vercel (быстрее всего)
1. Залейте проект в GitHub-репозиторий.
2. vercel.com -> Add New -> Project -> выберите репозиторий -> Deploy. Настройки подхватятся из vercel.json.
Без GitHub: `npx vercel` в папке проекта, затем `npx vercel --prod`.

## Вариант 2. Netlify
1. `npm run build`
2. app.netlify.com -> Add new site -> Deploy manually -> перетащите папку `dist`.
Или подключите репозиторий (настройки в netlify.toml).

## Вариант 3. GitHub Pages
1. Репозиторий на GitHub, ветка `main`.
2. Settings -> Pages -> Source: GitHub Actions.
3. Push в `main`: workflow .github/workflows/deploy.yml соберёт и опубликует сайт на https://<user>.github.io/<repo>/.

## Что проверить после публикации
- Карта грузится, спутниковый слой виден.
- EXPLORE IN 3D открывает рельеф (нужен CORS у AWS Terrain Tiles и Esri; проверяется только в браузере).
- Условия использования спутниковых тайлов Esri World Imagery для публичного сайта. При необходимости задайте свой источник через переменную VITE_SATELLITE_TILES.
