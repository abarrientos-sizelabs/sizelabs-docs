# Sizelabs Docs

Monorepo con documentación y wiki para Sizelabs.

## Estructura

```
/
  apps/
    docs/     ← Docusaurus (Vercel)
      pages/  ← Contenido markdown
      src/
      static/
    wiki/     ← DocMost (Railway, futuro)
  vercel.json
```

## Docs (Docusaurus)

Documentación técnica, procesos, calidad y API.

```bash
cd apps/docs
npm install
npm run start
```

Servido en `http://localhost:3000/`.

## Wiki (DocMost)

DocMost (futuro) se desplegará en Railway desde `apps/wiki/`.

## Contribuir

- SOPs: usar plantilla en `apps/docs/pages/procesos/sop-template.md`.
- Documentar solo procesos actuales.
