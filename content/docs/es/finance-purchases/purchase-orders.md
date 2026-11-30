# Órdenes de compra (Purchase Orders)

## Para qué sirve
Una orden de compra (PO) es tu petición formal a un proveedor: qué quieres, cuánto y a qué precio. Te protege de sorpresas en los precios.

## Antes de empezar
- El proveedor debe existir como cuenta de proveedor.
- Ten claros los artículos, cantidades y precios acordados.

## Cómo se usa
1. Abre **Finance > Purchase Orders**. La tabla muestra **ID**, **PO #**, **Date**, **Vendor Account**, **Total** y **Status** (por ejemplo Draft).
2. Pulsa **Add Purchase Order**. Elige el proveedor, la fecha, añade cada artículo con cantidad y precio, y guarda.
3. Abre el menú **Action** de una fila para ver, editar o enviar la orden.
4. Usa **Columns** para elegir qué mostrar y **Export** para descargar la lista.

## Ejemplo
Necesitas cemento para una obra. Pulsas **Add Purchase Order**, eliges DEMO Alpha Traders, añades 200 sacos al precio acordado y guardas. La PO queda en Draft hasta que la envíes.

## Cómo se conecta
- Cuando llega la mercancía, registra una **Receive Note** contra esta PO.
- La factura del proveedor se registra en **Purchase Invoices**, con el mismo **PO #**.
- Las licitaciones de **Work Center > Procurement** pueden dar lugar a una PO.

## Consejos y problemas frecuentes
- Mantén la PO en borrador hasta acordar precios y luego envíala.
- No borres una PO que ya tiene notas de recepción; ciérrala.
- Si los totales parecen incorrectos, revisa la cantidad y el impuesto de cada línea.
