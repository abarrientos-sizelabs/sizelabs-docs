---
sidebar_position: 1
title: API
---

# API

Guia general y referencias de integracion. La especificacion OpenAPI vive en el repo y se publica como documentacion legible (sin Swagger UI).

## wilkins-matcher

Microservicio para matching de entidades OCR (shipper, consignee, carrier, etc.) contra registros en MongoDB usando Atlas Search o busqueda vectorial.

### Base URL

- Prefijo por defecto: `/api/wilkins-matcher` (configurable via `API_PREFIX`).
- Los endpoints de health probes son a nivel raiz (sin prefijo).

### Endpoints (resumen)

| Metodo | Path | Descripcion |
| --- | --- | --- |
| `POST` | `/api/wilkins-matcher/match-ocr-data` | Hace matching de entidades OCR y devuelve los mejores matches. |
| `GET` | `/api/wilkins-matcher/` | Mensaje de bienvenida del servicio. |
| `GET` | `/health` | Health probe basico. |
| `GET` | `/liveness` | Liveness probe. |
| `GET` | `/readiness` | Readiness probe (503 hasta que el warm-up termine). |

### POST /api/wilkins-matcher/match-ocr-data

**Proposito:** Normaliza la entrada OCR, extrae entidades y las compara contra colecciones en MongoDB. Soporta Atlas Search (default) o busqueda vectorial.

**Request (application/json)**

- `companyId` (string, requerido): ID de la compania.
- `ocrData` (objeto o array, requerido): payload OCR. Acepta:
  - `OCRResult` (un solo resultado)
  - `BOLRequest` (objeto con `results[]`)
  - `OCRResult[]` (array directo)
- `useVectorSearch` (boolean, opcional): fuerza busqueda vectorial. Si no se envia, usa `USE_VECTOR_SEARCH`.

**OCRResult**

```json
{
  "Package": "tracking-123",
  "url": "s3://bucket/image.png",
  "predictions": {
    "data": { "predictions": { "shipper.name": "ACME Corp" } },
    "metadata": {},
    "barcodes": []
  },
  "tracking_data": {}
}
```

**BOLRequest**

```json
{
  "success": true,
  "processedFiles": 1,
  "results": [/* OCRResult[] */]
}
```

**Response 200**

Retorna `EnhancedOCRResult[]` (mismo OCRResult + matching enriquecido):

- `matchedEntities`: mapa por tipo de entidad con `bestMatch`, `matches` (top 5), `confidence` y `source`.
- `matcherRules`: reglas aplicadas por entidad (solo si aplica).
- `entityMatchingMetadata`: metadata del matching (`processedAt`, `extractedEntityCount`, `matchedEntityCount`, `source`, `appliedRules`, etc.).

Ejemplo resumido:

```json
[
  {
    "Package": "tracking-123",
    "url": "s3://bucket/image.png",
    "predictions": { "data": { "predictions": {} }, "metadata": {}, "barcodes": [] },
    "tracking_data": {},
    "matchedEntities": {
      "shipper": {
        "extractedText": "ACME Corp",
        "bestMatch": {
          "value": "ACME Corporation",
          "name": "ACME Corporation",
          "score": 0.95,
          "entityId": "entity-object-id",
          "entityCollection": "magaya.customers",
          "entityDetails": {},
          "wms": "Magaya"
        },
        "matches": [],
        "confidence": 0.95,
        "source": "atlas_search",
        "matchedRuleId": "rule-id"
      }
    },
    "matcherRules": {
      "shipper": {
        "id": "rule-id",
        "name": "Normalize shipper name",
        "operation": "replace",
        "params": {},
        "outputField": "shipper.name"
      }
    },
    "entityMatchingMetadata": {
      "processedAt": "2024-01-01T00:00:00Z",
      "extractedEntityCount": 3,
      "matchedEntityCount": 1,
      "companyId": "company-object-id",
      "source": "atlas_search",
      "appliedRules": true
    }
  }
]
```

**Errores**

- `400`: request invalido.

### GET /api/wilkins-matcher/

**Proposito:** Endpoint de metadata basico.

**Response 200**

```json
{ "message": "Welcome to the Wilkins Matcher microservice" }
```

### GET /health

**Proposito:** Health probe simple.

**Response 200**

```json
{ "status": "ok" }
```

### GET /liveness

**Proposito:** Liveness probe.

**Response 200**

```json
{ "status": "alive" }
```

### GET /readiness

**Proposito:** Readiness probe con warm-up. Durante los primeros 300s despues del arranque responde `503`.

**Response 200**

```json
{ "status": "ready" }
```

**Response 503**

```json
{ "status": "not ready", "reason": "warming up, 123s remaining" }
```

## Estructura sugerida

- `openapi/`: especificaciones OpenAPI
- `guides/`: guias de uso
- `errors/`: catalogo de errores
