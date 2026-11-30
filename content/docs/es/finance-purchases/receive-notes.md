# Notas de recepción (Receive Notes)

## Para qué sirve
Una nota de recepción registra lo que el proveedor entregó de verdad. Prueba que la mercancía llegó y actualiza tu stock.

## Antes de empezar
- Debería existir una orden de compra para la entrega.
- Comprueba la entrega con el albarán.

## Cómo se usa
1. Abre **Finance > Receive Notes**. La tabla muestra **ID**, **RN #**, **PO #**, **Vendor Account**, **Received Date**, **Total** y **Status**. Está vacía hasta que añadas una.
2. Pulsa **Add Receive Note**. Elige la orden de compra, escribe las cantidades realmente recibidas y la fecha, y guarda.
3. Usa **Columns** para elegir qué mostrar y **Export** para descargar la lista.

## Ejemplo
Pediste 200 sacos de cemento pero llegan 150. Pulsas **Add Receive Note**, eliges la PO, escribes 150 y guardas. Los 50 restantes siguen abiertos en la orden.

## Cómo se conecta
- Pertenece a una **Purchase Order** (columna **PO #**).
- Aumenta el stock en **Inventory**.
- La factura del proveedor en **Purchase Invoices** debe coincidir con lo recibido.

## Consejos y problemas frecuentes
- Registra solo lo que llegó, no lo que pediste.
- Si la mercancía llega dañada, recíbela y luego emite una **Debit Note**.
- Una nota de recepción no puede superar la cantidad abierta de la PO.
