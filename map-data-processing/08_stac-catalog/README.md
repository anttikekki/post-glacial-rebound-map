# Generate STAC catalog

Run these commands in `map-data-processing/08_stac-catalog`.
Docker with Compose is required (for example Colima or Docker Desktop).
No local Python installation or virtual environment is needed.

## Build

```sh
docker compose build --pull
```

The image installs the pinned dependencies from `requirements.txt`.
Rebuild after updating dependencies or the Python base image.

## Generate

First generate the GeoTIFF files in `../06_generate-map-distribution/result_cog`.
Then run:

```sh
mkdir -p stac
LOCAL_UID=$(id -u) LOCAL_GID=$(id -g) docker compose run --rm generate
```

The catalog is written to `./stac`. The container runs as your user, reads the
GeoTIFF directory through a read-only mount, and can write only to the output
directory and temporary storage. Generation runs without network access.
A missing or empty input directory causes an error.

## Validate

```sh
docker compose run --rm validate
```

Validation mounts the catalog read-only and uses network access to fetch schemas.
To validate the published catalog:

```sh
docker compose run --rm validate stac-validator validate https://maannousu.info/stac/catalog.json --recursive
```
