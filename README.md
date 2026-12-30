# Senegal GIS Data | BIOGEO

**Open geospatial data catalogue for Senegal** · Cartographie et données SIG

[Browse datasets →](https://senegal-gis-data.vercel.app/en/datasets/) · [Catalogue en français](https://senegal-gis-data.vercel.app/fr/)

A multilingual GIS data portal providing processed spatial layers, previews, metadata and download links. Its goal is to make useful source datasets easier to discover and reuse for mapping, spatial analysis, research and planning in Senegal.

## Dataset catalogue

| Layer | Format / resolution | Source |
| --- | --- | --- |
| [Administrative boundaries](https://senegal-gis-data.vercel.app/en/datasets/admin-boundaries-2024/) | GeoJSON · ADM0–ADM3 | COD-AB |
| [Roads, buildings and railways](https://senegal-gis-data.vercel.app/en/datasets/roads-buildings-railways-osm/) | Vector / GeoJSON | OpenStreetMap |
| [Population 2026](https://senegal-gis-data.vercel.app/en/datasets/senegal-population-worldpop-2026-100m/) | GeoTIFF · 100 m | WorldPop |
| [Elevation](https://senegal-gis-data.vercel.app/en/datasets/senegal-dem-copernicus-30m-90m/) | GeoTIFF · 30 m / 90 m | Copernicus DEM |
| [Land cover 2021](https://senegal-gis-data.vercel.app/en/datasets/senegal-land-cover-esa-worldcover-2021-10m/) | GeoTIFF · 10 m | ESA WorldCover |
| [Night lights (demo)](https://senegal-gis-data.vercel.app/en/datasets/nightlights-viirs-2022-monthly-mean/) | GeoTIFF | VIIRS |

Each dataset page is the place to check its source, date, metadata, applicable license and download availability. The catalogue does not replace the original providers or official geospatial portals. Attribute the original providers and observe their dataset-specific reuse terms.

## Using the portal

1. Select the layer in the catalogue.
2. Review metadata, date, spatial resolution and processing notes.
3. Download the available file and open it in QGIS, GDAL, Python or another GIS tool.
4. Verify coordinate reference system and suitability for your study area.

## Site structure and local development

Built with Astro 6; English, French and Russian versions. Node.js ≥22.12.0.

- `src/data/datasets.js` — dataset metadata and download references.
- `public/downloads/` — small local downloads; larger files can be linked externally.
- `src/pages/` — localized pages.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## En français

Portail indépendant de données géospatiales pour le Sénégal : limites administratives, réseau routier, bâtiments, population, relief et occupation du sol. Le site facilite l’accès aux couches SIG et à leurs métadonnées. Consultez la fiche de chaque jeu de données et les conditions d’utilisation de la source avant de réutiliser les données.

**[Explorer le catalogue](https://senegal-gis-data.vercel.app/fr/)**

[BIOGEO portfolio](https://biogeosite-next.vercel.app/) · [GitHub profile](https://github.com/vt1hoy)
