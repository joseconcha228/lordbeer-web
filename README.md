# LORD BEER · lordbeer.cl

Sitio oficial de **LORD BEER**, cerveza artesanal de Penco–Lirquén, Chile. Desde 2022.

Sitio estático: HTML, CSS y JavaScript sin paso de build. El dominio `lordbeer.cl` se publica desde este repositorio con Cloudflare Workers.

## Vista local

```bash
python3 -m http.server 8080
```

Abre [http://localhost:8080](http://localhost:8080).

## Publicación

El repositorio se sirve desde la raíz (`index.html`, `assets/`, `css/`, `js/`).

Cloudflare Workers usa `wrangler.jsonc` para publicar esos archivos estáticos. El Worker se llama `lordbeer-web` y atiende `lordbeer.cl`. Los builds de pull request usan `npx wrangler preview`, por eso la configuración incluye un bloque `previews`.

También puede publicarse en GitHub Pages desde `main` / `/ (root)`. El archivo `CNAME` apunta a `lordbeer.cl`.

## Pedidos

Los pedidos se arman en el sitio y se envían por WhatsApp a `+56 9 8830 0774`.

Precios oficiales (mezcla libre de sabores, botella 330 cc):

- 1 botella: `$3.000`
- Pack de 4: `$10.000`
- Pack de 6: `$12.000`

El carro calcula el precio mínimo posible para cualquier cantidad.

## Contacto

- WhatsApp: [+56 9 8830 0774](https://wa.me/56988300774)
- Instagram: [@lordbeer.cl](https://instagram.com/lordbeer.cl)
- Correo: [ventas@lordbeer.cl](mailto:ventas@lordbeer.cl)

Venta exclusiva para mayores de 18 años. Bebe con moderación.
