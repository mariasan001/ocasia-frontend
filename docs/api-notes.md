# Notas de integracion API

## Endpoints publicos confirmados

- `GET /public/vendors`
- `GET /public/vendors/{business_slug}`
- `GET /public/vendors/{business_slug}/catalog`
- `GET /public/vendors/{business_slug}/products/{product_slug}`
- `GET /subscription-plans`
- `POST /orders`
- `POST /orders/track`

## Endpoints faltantes para la home publica

- No existe un endpoint publico global de `productos destacados`.
- No existe un endpoint publico global de `categorias` u `ocasiones`.
- No existe un endpoint publico global de `colecciones` o `curadurias`.

## Decision actual del frontend

- La home mobile-first usa contenido curado localmente para `ocasiones`, `negocios destacados` y `productos destacados`.
- La capa API ya queda lista para consumir el catalogo publico real sin llamar `fetch` desde componentes.
- Cuando el backend exponga endpoints globales para home, bastara con mover la fuente de datos desde `src/data/marketplace.ts` a los servicios correspondientes.
