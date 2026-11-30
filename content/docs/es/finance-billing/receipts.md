# Recibos (Receipts)

## Para qué sirve
Un recibo registra el dinero recibido de un cliente por una factura. Reduce lo que el cliente debe y acerca la factura a Pagada.

## Antes de empezar
- La factura debe existir en **Invoices**.
- Ten a mano el importe, la fecha y cómo pagó el cliente.

## Cómo se usa
1. Abre **Finance > Receipts**. La tabla muestra el ID del recibo, **Code**, **Cost Center**, **Invoice#**, **Client**, **Order#**, **Amount**, **Paid On** y **Status**.
2. Pulsa **Add Receipt**. Elige la factura, escribe el importe, la fecha y el método de pago, y guarda.
3. Busca un recibo con **Duration**, **Client** y el buscador. **Columns** elige qué mostrar y **Export** descarga la lista.
4. Usa el menú **Action** para ver, editar o descargar un recibo.

## Ejemplo
Vonrueden Ltd paga 1.000 de la factura INV#990001. Pulsas **Add Receipt**, eliges esa factura, escribes 1.000 y la fecha. El recibo muestra **Complete** y el saldo de la factura baja a 300.

## Cómo se conecta
- Un recibo siempre pertenece a una **factura** (o a un pedido).
- Aumenta **Cash collected** en el **Panel de Finanzas**.
- Compara tus recibos con el extracto del banco cuando concilies el banco.

## Consejos y problemas frecuentes
- Escribe la fecha real del pago, no el día en que lo registras.
- No puedes recibir más que el saldo de la factura; usa una nota de crédito para pagos de más.
- Si un recibo es incorrecto, edítalo o bórralo en vez de añadir un segundo.
