# Notas de débito (Debit Notes)

## Para qué sirve
Una nota de débito reduce lo que debes a un proveedor, por ejemplo tras devolver mercancía o encontrar un error de facturación. Es el equivalente, del lado del proveedor, de una nota de crédito.

## Antes de empezar
- La factura de compra debe existir.
- Decide el importe y el motivo.

## Cómo se usa
1. Abre **Finance > Debit Notes**. La tabla muestra **ID**, **Debit Note #**, **Type** (por ejemplo Purchase), **Date**, **Account**, **Amount** y **Status** (por ejemplo Posted).
2. Pulsa **Add Debit Note**. Elige el tipo y la cuenta, escribe el importe y el motivo, y guarda.
3. Abre el menú **Action** de una fila para ver o editar.
4. Usa **Columns** para elegir qué mostrar y **Export** para descargar la lista.

## Ejemplo
Devuelves mercancía por 550 de la factura de compra DEMO-PI-001. Pulsas **Add Debit Note**, escribes 550 y guardas. Tu deuda con ese proveedor baja en 550.

## Cómo se conecta
- Reduce una **Purchase Invoice** y por tanto baja **Outstanding payables** en el **Panel de Finanzas**.
- Las notas de débito reducen lo que debes, como se ve en el **Panel de Finanzas**.
- Si devuelves stock, ajusta también **Inventory**.

## Consejos y problemas frecuentes
- Usa una nota de débito, no un borrado, para corregir una factura de compra contabilizada.
- Una nota de débito no puede superar el total de la factura.
- Deja claro el motivo para que el proveedor lo acepte.
