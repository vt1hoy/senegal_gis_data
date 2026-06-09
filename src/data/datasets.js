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
    formatGroup: 'geojson',
    preview: '/previews/administrative_boundaries.png',
    updatedAt: '2026-04-17',
    stats: { format: 'GeoJSON', crs: 'EPSG:4326', resolution: '—' },
    files: [
      {
        label: 'Administrative Boundaries.zip',
        url: '/downloads/Administrative_Boundaries.zip',
        size: '~13 MB',
      },
    ],
    translations: {
      en: {
        title: 'Senegal Administrative Boundaries — COD-AB',
        description:
          'Open administrative boundary dataset for Senegal, including ADM0–ADM3, administrative capitals, boundary lines and points.',
        processing:
          'Files are stored as separate GeoJSON layers for direct download and fast use in QGIS, web maps and GIS workflows.',
        source: 'HDX / OCHA COD-AB.',
      },
      fr: {
        title: 'Limites administratives du Sénégal — COD-AB',
        description:
          'Jeu de données ouvert des limites administratives du Sénégal, incluant ADM0–ADM3, les capitales administratives, les lignes et les points.',
        processing:
          'Les fichiers sont stockés sous forme de couches GeoJSON séparées pour le téléchargement direct et une utilisation rapide dans QGIS, les cartes web et les workflows SIG.',
        source: 'HDX / OCHA COD-AB.',
      },
      ru: {
        title: 'Административные границы Сенегала — COD-AB',
        description:
          'Открытый набор административных границ Сенегала, включающий ADM0–ADM3, административные центры, линии границ и точки.',
        processing:
          'Файлы хранятся отдельными GeoJSON-слоями для прямого скачивания и быстрого использования в QGIS, веб-картах и GIS-workflow.',
        source: 'HDX / OCHA COD-AB.',
      },
    },
  },
  {
    slug: 'roads-buildings-railways-osm',
    category: 'urban',
    formatGroup: 'geojson',
    preview: '/previews/roads_buildings_railways.png',
    updatedAt: '2026-05-23',
    stats: { format: 'ZIP / GeoJSON', crs: 'EPSG:4326', resolution: '—' },
    files: [
      {
        label: 'roads_buildings_railways_osm.zip',
        url: 'https://github.com/vt1hoy/senegal_data/releases/download/data-v1/roads_buildings_railways_osm.zip',
        size: '~108 MB',
      },
    ],
    translations: {
      en: {
        title: 'Senegal OSM Roads, Buildings and Railways',
        description:
          'OpenStreetMap-based vector dataset for Senegal, including roads, building footprints and railway lines.',
        processing:
          'Files are stored as separate GeoJSON layers inside one ZIP archive for direct download and fast use in QGIS, web maps and GIS workflows.',
        source: 'OpenStreetMap.',
      },
      fr: {
        title: 'Routes, bâtiments et voies ferrées OSM du Sénégal',
        description:
          'Jeu de données vectoriel basé sur OpenStreetMap pour le Sénégal, incluant les routes, les bâtiments et les voies ferrées.',
        processing:
          'Les fichiers sont stockés sous forme de couches GeoJSON séparées dans une seule archive ZIP pour le téléchargement direct et une utilisation rapide dans QGIS, les cartes web et les workflows SIG.',
        source: 'OpenStreetMap.',
      },
      ru: {
        title: 'Дороги, здания и железные дороги Сенегала — OSM',
        description:
          'Векторный набор данных OpenStreetMap по Сенегалу, включающий дороги, контуры зданий и железнодорожные линии.',
        processing:
          'Файлы хранятся отдельными GeoJSON-слоями внутри одного ZIP-архива для прямого скачивания и быстрого использования в QGIS, веб-картах и GIS-workflow.',
        source: 'OpenStreetMap.',
      },
    },
  },
  {
    slug: 'senegal-population-worldpop-2026-100m',
    category: 'social',
    formatGroup: 'geotiff',
    preview: '/previews/population.png',
    updatedAt: '2026-05-23',
    stats: { format: 'GeoTIFF', crs: 'EPSG:4326', resolution: '100 m' },
    files: [
      {
        label: 'Senegal Population 2026 — 100m GeoTIFF',
        url: 'https://github.com/vt1hoy/senegal_data/releases/download/data-v4/Senegal_Population_WorldPop_2026_100m.tif',
        size: '~149 MB',
      },
    ],
    translations: {
      en: {
        title: 'Senegal Population — WorldPop 2026',
        description:
          'Gridded population dataset for Senegal, showing estimated total population per raster cell for 2026 at 100 m resolution.',
        processing:
          'The file is provided as a single GeoTIFF layer for direct download and fast use in QGIS, raster analysis and GIS workflows.',
        source: 'WorldPop.',
      },
      fr: {
        title: 'Population du Sénégal — WorldPop 2026',
        description:
          'Jeu de données raster de population pour le Sénégal, indiquant la population totale estimée par cellule pour 2026 à une résolution de 100 m.',
        processing:
          'Le fichier est fourni sous forme d’une seule couche GeoTIFF pour le téléchargement direct et une utilisation rapide dans QGIS, l’analyse raster et les workflows SIG.',
        source: 'WorldPop.',
      },
      ru: {
        title: 'Население Сенегала — WorldPop 2026',
        description:
          'Растровый набор данных по населению Сенегала, показывающий оценочную общую численность населения в каждой ячейке за 2026 год с разрешением 100 м.',
        processing:
          'Файл представлен одним GeoTIFF-слоем для прямого скачивания и быстрого использования в QGIS, растровом анализе и GIS-workflow.',
        source: 'WorldPop.',
      },
    },
  },
  {
    slug: 'senegal-dem-copernicus-30m-90m',
    category: 'terrain',
    formatGroup: 'geotiff',
    preview: '/previews/dem.png',
    updatedAt: '2026-05-23',
    stats: { format: 'GeoTIFF', crs: 'EPSG:4326', resolution: '30 m / 90 m' },
    files: [
      {
        label: 'Senegal Copernicus DEM — 30m GeoTIFF',
        url: 'https://github.com/vt1hoy/senegal_data/releases/download/data-v2/rasters_COP30.tif',
        size: 'external',
      },
      {
        label: 'Senegal Copernicus DEM — 90m GeoTIFF',
        url: 'https://github.com/vt1hoy/senegal_data/releases/download/data-v2/rasters_COP90.tif',
        size: 'external',
      },
    ],
    translations: {
      en: {
        title: 'Senegal Elevation — Copernicus DEM',
        description:
          'Digital elevation model dataset for Senegal, provided as Copernicus DEM GeoTIFF layers at 30 m and 90 m resolution.',
        processing:
          'The files are provided as separate GeoTIFF layers for direct download and fast use in QGIS, terrain analysis and GIS workflows.',
        source: 'Copernicus DEM / OpenTopography.',
      },
      fr: {
        title: 'Élévation du Sénégal — Copernicus DEM',
        description:
          'Jeu de données de modèle numérique d’élévation pour le Sénégal, fourni sous forme de couches GeoTIFF Copernicus DEM à 30 m et 90 m de résolution.',
        processing:
          'Les fichiers sont fournis sous forme de couches GeoTIFF séparées pour le téléchargement direct et une utilisation rapide dans QGIS, l’analyse du relief et les workflows SIG.',
        source: 'Copernicus DEM / OpenTopography.',
      },
      ru: {
        title: 'Рельеф Сенегала — Copernicus DEM',
        description:
          'Набор цифровой модели высот по Сенегалу, представленный GeoTIFF-слоями Copernicus DEM с разрешением 30 м и 90 м.',
        processing:
          'Файлы представлены отдельными GeoTIFF-слоями для прямого скачивания и быстрого использования в QGIS, анализе рельефа и GIS-workflow.',
        source: 'Copernicus DEM / OpenTopography.',
      },
    },
  },
  {
    slug: 'senegal-land-cover-esa-worldcover-2021-10m',
    category: 'landcover',
    formatGroup: 'geotiff',
    preview: '/previews/landcover.png',
    updatedAt: '2026-05-23',
    stats: { format: 'GeoTIFF', crs: 'EPSG:4326', resolution: '10 m' },
    files: [
      {
        label: 'Senegal Land Cover — ESA WorldCover 2021 10m GeoTIFF',
        url: 'https://github.com/vt1hoy/senegal_data/releases/download/data-v3/Senegal_ESA_WorldCover_2021_10m.tif',
        size: 'external',
      },
    ],
    translations: {
      en: {
        title: 'Senegal Land Cover — ESA WorldCover 2021',
        description:
          'Land cover classification dataset for Senegal based on ESA WorldCover 2021, provided as a 10 m GeoTIFF layer.',
        processing:
          'The file is provided as a single GeoTIFF layer for direct download and fast use in QGIS, land cover analysis, agricultural mapping and GIS workflows.',
        source: 'ESA WorldCover 2021 v200.',
      },
      fr: {
        title: 'Occupation du sol du Sénégal — ESA WorldCover 2021',
        description:
          'Jeu de données de classification de l’occupation du sol pour le Sénégal basé sur ESA WorldCover 2021, fourni sous forme de couche GeoTIFF à 10 m.',
        processing:
          'Le fichier est fourni sous forme d’une seule couche GeoTIFF pour le téléchargement direct et une utilisation rapide dans QGIS, l’analyse de l’occupation du sol, la cartographie agricole et les workflows SIG.',
        source: 'ESA WorldCover 2021 v200.',
      },
      ru: {
        title: 'Покров территории Сенегала — ESA WorldCover 2021',
        description:
          'Набор классификации земного покрова Сенегала на основе ESA WorldCover 2021, представленный GeoTIFF-слоем с разрешением 10 м.',
        processing:
          'Файл представлен одним GeoTIFF-слоем для прямого скачивания и быстрого использования в QGIS, анализе земного покрова, сельскохозяйственном картографировании и GIS-workflow.',
        source: 'ESA WorldCover 2021 v200.',
      },
    },
  },
  {
    slug: 'nightlights-viirs-2022-monthly-mean',
    category: 'other',
    formatGroup: 'geotiff',
    preview: '/previews/preview2.png',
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

