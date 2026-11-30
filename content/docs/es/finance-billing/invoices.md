# Facturas (Invoices)

## Para qué sirve
Una factura es el cobro que envías a un cliente. Lista lo que vendiste, el impuesto y el total, y registra lo pagado y lo pendiente.

## Antes de empezar
- El cliente debe existir en **Clients**.
- Revisa el prefijo de factura, los impuestos y la moneda en **Settings**.

## Cómo se usa
1. Abre **Finance > Invoices**. La tabla muestra **Code**, número de **Invoice**, **Cost Center**, **Client**, **Total** (con importes pagado y pendiente), **Invoice Date** y **Status** (por ejemplo Unpaid, Paid o Credit Note).
2. Pulsa **Create Invoice**. Elige el cliente, las fechas, añade cada artículo con cantidad, precio e impuesto, y guarda.
3. Pulsa **Create Timelog Invoice** para facturar horas aprobadas de un centro de costos, y **Recurring Invoice** para facturas que se repiten cada mes o año.
4. En el menú **Action** puedes ver, editar, descargar el PDF, enviar al cliente o añadir un pago.
5. Filtra por **Duration** y **Client**, busca, usa **Columns** para elegir qué mostrar y **Export** para descargar la lista.

## Ejemplo
Terminas la reforma de Panadería López. Pulsas **Create Invoice**, eliges al cliente, añades "Reforma del local" 1 x 20.000 más impuesto y la envías. Cuando María paga 10.000, la factura muestra Pagado 10.000 y Pendiente 10.000.

## Cómo se conecta
- Las facturas nacen de **Clients**, **Estimates**, **Cost Centers** y **Orders**.
- Los pagos se registran como **Receipts**; las reducciones, como **Credit Notes**.
- Cada factura aparece en el **Panel de Finanzas**.

## Consejos y problemas frecuentes
- Edita una factura antes de que alguien pague; después de pagos, corrige con una nota de crédito.
- Usa facturas recurrentes para suscripciones y no olvidarás ninguna.
- Si se salta un número de factura, revisa el prefijo; no borres facturas para renumerar.
