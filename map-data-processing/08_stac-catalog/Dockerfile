FROM python:3.14-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1

WORKDIR /app
RUN apt-get update \
    && apt-get install -y --no-install-recommends libexpat1 \
    && rm -rf /var/lib/apt/lists/*
COPY requirements.txt ./
RUN python -m pip install --only-binary=:all: -r requirements.txt \
    && python -m pip check \
    && python -c "import rasterio; import rio_stac; import pystac"

COPY create-stack-catalog.py ./
USER 1000:1000
CMD ["python", "create-stack-catalog.py"]
