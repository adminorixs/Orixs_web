# Ajustes de inventario (Inventory Settings)

## Para qué sirve
Inventory Settings controla qué pasa cuando una factura dejaría el stock por debajo de cero: permitirlo, avisar o rechazarlo.

## Antes de empezar
- Decide lo estricto que quieres ser con el stock.

## Cómo se usa
1. Abre **Finance > Inventory Settings**.
2. Lee la nota: el stock solo se mueve con facturas hechas en el formulario de factura con un almacén seleccionado y productos en las líneas. Las facturas convertidas desde presupuestos o pedidos, las recurrentes y las de enlace público no mueven stock. Las facturas en borrador no mueven stock ni se comprueban.
3. Elige una opción en **When an invoice would take stock below zero**: **Allow** (guarda sin mensaje; el stock puede quedar negativo), **Warn** (guarda y muestra los artículos que faltaron) o **Block** (se niega a guardar o enviar hasta que haya stock).
4. Pulsa **Save**.

## Ejemplo
Una tienda nunca quiere vender lo que no tiene. El dueño elige **Block**, así no se pueden enviar facturas cuando falta stock.

## Cómo se conecta
- Afecta a **Invoices** hechas con un almacén seleccionado.
- El stock negativo aparece en **Stock Levels** y **Reorder Alerts**.

## Consejos y problemas frecuentes
- **Warn** es un buen punto de partida.
- Si las facturas no cambian el stock, comprueba que se seleccionó un almacén en el formulario.
- No elijas **Allow** salvo que realmente vendas antes de recibir el stock.
