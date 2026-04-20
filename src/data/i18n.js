export const LANGS = /** @type {const} */ (['en', 'fr', 'ru']);

export function isLang(lang) {
  return LANGS.includes(lang);
}

export function normalizeLang(lang) {
  return isLang(lang) ? lang : 'en';
}

// Small UI dictionary. Keep it tiny and manual on purpose.
export const UI = {
  en: {
    siteTitle: 'Senegal GIS',
    navHome: 'Home',
    navDatasets: 'Datasets',
    navAbout: 'About',
    heroTitle: 'Senegal GIS datasets',
    heroIntro:
      'A small, beginner-friendly portal for publishing processed GIS layers: previews, metadata, and downloads.',
    ctaBrowse: 'Browse datasets',
    ctaAbout: 'About the project',
    keyLayers: 'Latest datasets',
    viewAll: 'View all',
    featureOpen: 'Open',
    featureProcessed: 'Processed',
    featureDownloadable: 'Downloadable',
    featureOpenText: 'Simple static pages, easy to host anywhere.',
    featureProcessedText: 'Clear processing notes per layer.',
    featureDownloadableText: 'Direct links for ZIP/GeoTIFF (local or external).',
    datasetsTitle: 'Datasets',
    datasetsIntro:
      'A small collection of GIS layers processed by me. Each dataset page includes metadata and downloads.',
    updated: 'Updated',
    category: 'Category',
    downloads: 'Downloads',
    metadata: 'Metadata',
    backToDatasets: 'Back to datasets',
    processing: 'Processing',
    source: 'Source / note',

    filterCategory: 'Category',
    filterFormat: 'Format',
    all: 'All',
  },
  fr: {
    siteTitle: 'SIG Sénégal',
    navHome: 'Accueil',
    navDatasets: 'Jeux de données',
    navAbout: 'À propos',
    heroTitle: 'Jeux de données SIG — Sénégal',
    heroIntro:
      'Un petit portail simple pour publier des couches SIG traitées : aperçus, métadonnées et téléchargements.',
    ctaBrowse: 'Voir les jeux de données',
    ctaAbout: 'À propos du projet',
    keyLayers: 'Derniers ajouts',
    viewAll: 'Tout voir',
    featureOpen: 'Ouvert',
    featureProcessed: 'Traité',
    featureDownloadable: 'Téléchargeable',
    featureOpenText: 'Pages statiques simples, faciles à héberger.',
    featureProcessedText: 'Notes de traitement claires par couche.',
    featureDownloadableText: 'Liens directs ZIP/GeoTIFF (local ou externe).',
    datasetsTitle: 'Jeux de données',
    datasetsIntro:
      'Une petite collection de couches SIG traitées par moi. Chaque page contient des métadonnées et des téléchargements.',
    updated: 'Mis à jour',
    category: 'Catégorie',
    downloads: 'Téléchargements',
    metadata: 'Métadonnées',
    backToDatasets: 'Retour à la liste',
    processing: 'Traitement',
    source: 'Source / note',

    filterCategory: 'Catégorie',
    filterFormat: 'Format',
    all: 'Tout',
  },
  ru: {
    siteTitle: 'Сенегал GIS',
    navHome: 'Главная',
    navDatasets: 'Наборы данных',
    navAbout: 'О проекте',
    heroTitle: 'GIS-наборы данных по Сенегалу',
    heroIntro:
      'Небольшой и понятный портал для публикации обработанных GIS-слоёв: превью, метаданные и скачивание.',
    ctaBrowse: 'Смотреть наборы данных',
    ctaAbout: 'О проекте',
    keyLayers: 'Последние добавленные',
    viewAll: 'Все наборы',
    featureOpen: 'Открыто',
    featureProcessed: 'Обработано',
    featureDownloadable: 'Скачиваемо',
    featureOpenText: 'Простые статические страницы — легко разместить где угодно.',
    featureProcessedText: 'Понятные заметки по обработке для каждого слоя.',
    featureDownloadableText: 'Прямые ссылки ZIP/GeoTIFF (локально или внешние).',
    datasetsTitle: 'Наборы данных',
    datasetsIntro:
      'Небольшая коллекция GIS-слоёв, обработанных мной. На странице каждого набора есть метаданные и ссылки на скачивание.',
    updated: 'Обновлено',
    category: 'Категория',
    downloads: 'Скачать',
    metadata: 'Метаданные',
    backToDatasets: 'Назад к списку',
    processing: 'Обработка',
    source: 'Источник / примечание',

    filterCategory: 'Категория',
    filterFormat: 'Формат',
    all: 'Все',
  },
};

export function t(lang, key) {
  const l = normalizeLang(lang);
  return UI[l][key] ?? UI.en[key] ?? key;
}

// Fixed categories (for filtering + display).
export const CATEGORY_LABELS = {
  en: {
    urban: 'Urban',
    water: 'Water',
    vegetation: 'Vegetation',
    social: 'Social',
    terrain: 'Terrain',
    biogeography: 'Biogeography',
    other: 'Other',
  },
  fr: {
    urban: 'Urbain',
    water: 'Eau',
    vegetation: 'Végétation',
    social: 'Social',
    terrain: 'Relief',
    biogeography: 'Biogéographie',
    other: 'Autre',
  },
  ru: {
    urban: 'Город',
    water: 'Вода',
    vegetation: 'Растительность',
    social: 'Социальное',
    terrain: 'Рельеф',
    biogeography: 'Биогеография',
    other: 'Другое',
  },
};

export const FORMAT_GROUP_LABELS = {
  en: {
    geotiff: 'GeoTIFF',
    geopackage: 'GeoPackage',
    geojson: 'GeoJSON',
    shapefile: 'Shapefile / ZIP',
    csv: 'CSV',
    other: 'Other',
  },
  fr: {
    geotiff: 'GeoTIFF',
    geopackage: 'GeoPackage',
    geojson: 'GeoJSON',
    shapefile: 'Shapefile / ZIP',
    csv: 'CSV',
    other: 'Autre',
  },
  ru: {
    geotiff: 'GeoTIFF',
    geopackage: 'GeoPackage',
    geojson: 'GeoJSON',
    shapefile: 'Shapefile / ZIP',
    csv: 'CSV',
    other: 'Другое',
  },
};

export function categoryLabel(lang, categoryKey) {
  const l = normalizeLang(lang);
  return CATEGORY_LABELS[l]?.[categoryKey] ?? CATEGORY_LABELS.en[categoryKey] ?? categoryKey;
}

export function formatGroupLabel(lang, formatGroupKey) {
  const l = normalizeLang(lang);
  return FORMAT_GROUP_LABELS[l]?.[formatGroupKey] ?? FORMAT_GROUP_LABELS.en[formatGroupKey] ?? formatGroupKey;
}

