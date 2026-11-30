# Niveles de stock (Stock Levels)

## Para qué sirve
Stock Levels muestra cuánto tienes de cada producto en cada almacén y señala los productos con poco stock, agotados o en negativo.

## Antes de empezar
- Registra movimientos o ajustes de stock para que haya algo que mostrar.

## Cómo se usa
1. Abre **Finance > Stock Levels**. Filtra por **Warehouse**, **Category** y **Status**, o busca.
2. Lee las tarjetas: **Total Stock Lines**, **Negative**, **Out of stock** y **Low**.
3. La tabla muestra **ID**, **Product**, **Category**, **Warehouse**, **Quantity On Hand**, **Reorder Point**, **Reorder Qty**, **Preferred Vendor** y **Status**.
4. Pulsa **Reorder Alerts** para ver qué hay que comprar y **Export** para descargar la lista.

## Ejemplo
El cemento baja de su punto de reposición de 50 en Bangalore. La tarjeta **Low** muestra 1 y la fila tiene estado Low. Pulsas **Reorder Alerts** y creas una orden de compra.

## Cómo se conecta
- Las cantidades salen de **Stock Transactions**.
- El punto de reposición, la cantidad y el proveedor preferido los usa **Reorder Alerts**.

## Consejos y problemas frecuentes
- Una cuenta **Negative** significa que salió más de lo que entró; busca recibos que faltan o un ajuste erróneo.
- Todas las tarjetas a cero suelen indicar que aún no se registró stock.
- Fija un punto de reposición en cada producto que no pueda agotarse.
