# Productos importados (Imported products)

## Para qué sirve
Imported products lista los anuncios leídos de tus tiendas. Quedan separados de tus productos hasta que los enlazas a uno o creas un producto a partir de ellos.

## Antes de empezar
- Conecta una tienda y ejecuta una sincronización.

## Cómo se usa
1. Abre **Commerce > Imported products**.
2. Filtra por **Link state** (Not linked, Linked, Conflict) y **Sync state** (Current, Stale, Error), o busca.
3. Si un anuncio no está enlazado, enlázalo a un producto existente o crea un producto nuevo a partir de él.
4. Si hay un conflicto, abre **Review conflict**. Muestra el valor de la tienda y el valor de Adminorix de cada campo; elige **Use Adminorix values (queue update)** si el tuyo es el correcto.
5. **Retry sync** reintenta tras un error.

## Ejemplo
Hay diez anuncios importados esperando. Enlazas los que coinciden y creas productos con el resto.

## Cómo se conecta
- Los anuncios vienen de las páginas de tienda y pasan a **Products** una vez enlazados.
- El resumen cuenta conflictos y anuncios sin enlazar.

## Consejos y problemas frecuentes
- Resolver un conflicto reemplaza la versión de la tienda; lee antes los campos.
- Si la tienda es de solo lectura, activa el control de productos y stock en sus ajustes antes de resolver un conflicto.
- En Amazon, revisa los campos de la oferta y usa **Validate and queue offer**; los conflictos no se resuelven automáticamente.
