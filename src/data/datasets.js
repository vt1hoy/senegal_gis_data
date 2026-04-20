// One simple file to manage datasets.
// Add entries here and Astro will generate pages for each language + dataset slug.
//
// Temporary layout stress test:
// This list is intentionally expanded so the datasets grid shows many cards (12–16).
// You can delete extra demo items later without changing any page code.

export const datasets = [
  {
    slug: 'admin-boundaries-2024',
    category: 'other',
    formatGroup: 'shapefile',
    preview: '/previews/placeholder.svg',
    updatedAt: '2026-04-17',
    stats: { format: 'GeoTIFF / ZIP', crs: 'EPSG:4326', resolution: '—' },
    files: [
      { label: 'admin-boundaries-2024.zip', url: '/downloads/admin-boundaries-2024.zip', size: '1 KB (placeholder)' },
      { label: 'admin-boundaries-2024.tif (external placeholder)', url: 'https://example.com/replace-this-with-s3-r2-github-releases.tif', size: 'large (external)' },
    ],
    translations: {
      en: { title: 'Senegal administrative boundaries (example)', description: 'Example dataset entry. Replace with your real boundary layer and preview.', processing: 'Manual processing notes go here (reprojection, cleaning, simplification, etc.).', source: 'Add a source link or citation here.' },
      fr: { title: 'Limites administratives du Sénégal (exemple)', description: "Exemple d'entrée. Remplacez-la par votre couche réelle et un aperçu.", processing: 'Notes de traitement (reprojection, nettoyage, simplification, etc.).', source: 'Ajoutez une source ou une citation ici.' },
      ru: { title: 'Административные границы Сенегала (пример)', description: 'Пример записи. Замените на ваш реальный слой и превью.', processing: 'Заметки по обработке (перепроекция, чистка, упрощение и т. п.).', source: 'Укажите источник или ссылку на данные.' },
    },
  },
  {
    slug: 'landcover-2023',
    category: 'vegetation',
    formatGroup: 'geotiff',
    preview: '/previews/placeholder.svg',
    updatedAt: '2025-12-03',
    stats: { format: 'GeoTIFF', crs: 'EPSG:3857', resolution: '10 m (demo)' },
    files: [
      { label: 'landcover-2023.tif', url: '/downloads/landcover-2023.tif', size: '1 KB (placeholder)' },
    ],
    translations: {
      en: { title: 'Land cover raster (example)', description: 'Example raster entry. Use this structure for large GeoTIFF downloads too.', processing: 'Describe processing steps and classification scheme here.', source: 'List the original data source here.' },
      fr: { title: 'Raster d’occupation du sol (exemple)', description: 'Exemple de raster. Utilisez cette structure aussi pour de gros GeoTIFF.', processing: 'Décrivez ici les étapes de traitement et la classification.', source: 'Indiquez la source originale ici.' },
      ru: { title: 'Растр земного покрова (пример)', description: 'Пример растра. Эта структура подходит и для больших GeoTIFF.', processing: 'Опишите шаги обработки и схему классификации.', source: 'Укажите исходный источник данных.' },
    },
  },
  {
    slug: 'roads-primary-secondary-2026',
    category: 'urban',
    formatGroup: 'geopackage',
    preview: '/previews/placeholder.svg',
    updatedAt: '2026-03-11',
    stats: { format: 'GeoPackage', crs: 'EPSG:4326', resolution: '—' },
    files: [{ label: 'roads-primary-secondary-2026.gpkg.zip (demo)', url: '/downloads/admin-boundaries-2024.zip', size: 'demo link' }],
    translations: {
      en: { title: 'Road network (primary & secondary) — cleaned and simplified for web mapping', description: 'Vector roads layer with basic cleaning and attribute normalization for Senegal.', processing: 'Merged sources, removed duplicates, fixed geometry issues, normalized road classes.', source: 'Demo source: replace with your actual source.' },
      fr: { title: 'Réseau routier (primaire & secondaire) — nettoyé et simplifié', description: 'Couche vectorielle des routes avec nettoyage et normalisation des attributs.', processing: 'Fusion des sources, suppression des doublons, correction des géométries, classes normalisées.', source: 'Source démo : remplacez par votre source réelle.' },
      ru: { title: 'Дорожная сеть (главные и второстепенные) — чистка и упрощение', description: 'Векторный слой дорог с базовой чисткой и нормализацией атрибутов по Сенегалу.', processing: 'Объединение источников, удаление дублей, исправление геометрии, нормализация классов.', source: 'Демо-источник: замените на реальный.' },
    },
  },
  {
    slug: 'hydrography-rivers-streams-2024',
    category: 'water',
    formatGroup: 'geojson',
    preview: '/previews/placeholder.svg',
    updatedAt: '2024-09-22',
    stats: { format: 'GeoJSON / ZIP', crs: 'EPSG:4326', resolution: '—' },
    files: [{ label: 'hydrography-rivers-streams-2024.geojson.zip (demo)', url: '/downloads/admin-boundaries-2024.zip', size: 'demo link' }],
    translations: {
      en: { title: 'Hydrography: rivers & streams', description: 'Rivers and streams with basic cleaning and consistent attributes.', processing: 'Fixed invalid lines, simplified geometry, normalized names where available.', source: 'Demo source: replace with your actual source.' },
      fr: { title: 'Hydrographie : rivières et cours d’eau', description: 'Rivières et cours d’eau avec nettoyage et attributs cohérents.', processing: 'Correction des lignes invalides, simplification, normalisation des noms si disponibles.', source: 'Source démo : remplacez par votre source réelle.' },
      ru: { title: 'Гидрография: реки и ручьи', description: 'Реки и ручьи с базовой чисткой и едиными атрибутами.', processing: 'Исправление линий, упрощение геометрии, нормализация названий при наличии.', source: 'Демо-источник: замените на реальный.' },
    },
  },
  {
    slug: 'settlements-major-places-2020',
    category: 'urban',
    formatGroup: 'geopackage',
    preview: '/previews/placeholder.svg',
    updatedAt: '2020-06-18',
    stats: { format: 'GeoPackage', crs: 'EPSG:4326', resolution: '—' },
    files: [{ label: 'settlements-major-places-2020.gpkg.zip (demo)', url: '/downloads/admin-boundaries-2024.zip', size: 'demo link' }],
    translations: {
      en: { title: 'Major settlements (cities and towns)', description: 'Point layer of major places with standardized names.', processing: 'Deduplicated, standardized name fields, basic QA for coordinates.', source: 'Demo source: replace with your actual source.' },
      fr: { title: 'Principales localités (villes et villages)', description: 'Couche de points des principales localités avec noms standardisés.', processing: 'Déduplication, standardisation des champs, contrôle qualité basique.', source: 'Source démo : remplacez par votre source réelle.' },
      ru: { title: 'Основные населённые пункты (города и посёлки)', description: 'Точечный слой населённых пунктов со стандартизированными названиями.', processing: 'Удаление дублей, стандартизация полей, базовая проверка координат.', source: 'Демо-источник: замените на реальный.' },
    },
  },
  {
    slug: 'population-density-1km-2022',
    category: 'social',
    formatGroup: 'geotiff',
    preview: '/previews/placeholder.svg',
    updatedAt: '2023-01-05',
    stats: { format: 'GeoTIFF', crs: 'EPSG:4326', resolution: '1 km (demo)' },
    files: [{ label: 'population-density-1km-2022.tif (external demo)', url: 'https://example.com/pop-density-2022.tif', size: '~1.2 GB (demo)' }],
    translations: {
      en: { title: 'Population density (1 km grid) — example with a longer title to stress wrapping', description: 'Raster grid showing population density, suitable for regional analysis.', processing: 'Reprojected, clipped to Senegal, standardized NoData, added overview pyramids (example).', source: 'Demo source: replace with your actual source.' },
      fr: { title: 'Densité de population (grille 1 km) — titre plus long (test)', description: 'Grille raster de densité de population pour analyse régionale.', processing: 'Reprojection, découpe Sénégal, NoData standard, pyramides (exemple).', source: 'Source démo : remplacez par votre source réelle.' },
      ru: { title: 'Плотность населения (сетка 1 км) — длинный заголовок для теста', description: 'Растровая сетка плотности населения для регионального анализа.', processing: 'Перепроекция, обрезка по Сенегалу, NoData, пирамиды (пример).', source: 'Демо-источник: замените на реальный.' },
    },
  },
  {
    slug: 'elevation-srtm-30m-mosaic-2019',
    category: 'terrain',
    formatGroup: 'geotiff',
    preview: '/previews/placeholder.svg',
    updatedAt: '2019-11-02',
    stats: { format: 'GeoTIFF', crs: 'EPSG:4326', resolution: '30 m (demo)' },
    files: [{ label: 'elevation-srtm-30m-2019.tif (external demo)', url: 'https://example.com/elevation-30m.tif', size: '~3.8 GB (demo)' }],
    translations: {
      en: { title: 'Elevation (SRTM 30 m mosaic)', description: 'Elevation raster mosaic clipped to Senegal.', processing: 'Mosaic + clip, standardized NoData (demo).', source: 'Demo source: replace with your actual source.' },
      fr: { title: 'Altitude (mosaïque SRTM 30 m)', description: 'Mosaïque raster d’altitude découpée au Sénégal.', processing: 'Mosaïque + découpe, NoData standard (démo).', source: 'Source démo : remplacez par votre source réelle.' },
      ru: { title: 'Высоты (мозаика SRTM 30 м)', description: 'Растровая мозаика высот, обрезанная по Сенегалу.', processing: 'Мозаика + обрезка, NoData (демо).', source: 'Демо-источник: замените на реальный.' },
    },
  },
  {
    slug: 'nightlights-viirs-2022-monthly-mean',
    category: 'other',
    formatGroup: 'geotiff',
    preview: '/previews/placeholder.svg',
    updatedAt: '2022-10-30',
    stats: { format: 'GeoTIFF', crs: 'EPSG:4326', resolution: '500 m (demo)' },
    files: [{ label: 'nightlights-2022-monthly-mean.tif (external demo)', url: 'https://example.com/nightlights-2022.tif', size: '~900 MB (demo)' }],
    translations: {
      en: { title: 'Night lights (VIIRS) — monthly mean (demo)', description: 'Raster showing average night-time lights intensity.', processing: 'Clipped to Senegal, reprojected, values scaled (demo).', source: 'Demo source: replace with your actual source.' },
      fr: { title: 'Lumières nocturnes (VIIRS) — moyenne mensuelle (démo)', description: 'Raster de l’intensité moyenne des lumières nocturnes.', processing: 'Découpe Sénégal, reprojection, mise à l’échelle (démo).', source: 'Source démo : remplacez par votre source réelle.' },
      ru: { title: 'Ночные огни (VIIRS) — среднемесячное (демо)', description: 'Растр средней интенсивности ночной засветки.', processing: 'Обрезка по Сенегалу, перепроекция, масштабирование (демо).', source: 'Демо-источник: замените на реальный.' },
    },
  },
];

export function getDataset(slug) {
  return datasets.find((d) => d.slug === slug);
}

