# Presupuestos (Estimates)

## Para qué sirve
Un presupuesto es una cotización para un **cliente** existente. Cuando el cliente lo acepta, puedes convertirlo en factura, de modo que el precio prometido sea el que facturas.

## Antes de empezar
- El cliente debe existir en **Clients**.
- Opcional: crea una **Estimate Template** para los artículos que cotizas a menudo.

## Cómo se usa
1. Abre **Customers > Estimates**. La tabla muestra el número (por ejemplo EST#002), **Client**, **Total**, **Valid Till**, **Created** y **Status** (por ejemplo **Waiting**).
2. Pulsa **Create Estimate**. Elige el cliente, fija la fecha de validez, añade artículos con cantidad y precio, y guarda.
3. En el menú **Action** puedes verlo, editarlo, descargar el PDF o enviarlo al cliente.
4. Cuando el cliente acepte, cambia el estado y crea la factura a partir de él.
5. Filtra por **Duration** y **Status**, busca o pulsa **Export** para descargar la lista. **Estimate Template** gestiona las plantillas guardadas.

## Ejemplo
"Vonrueden Ltd" pide una reparación. Creas EST#003 por 4.100 válido 14 días y lo envías. El estado muestra **Waiting** hasta que acepten. Luego creas la factura y facturas el trabajo.

## Cómo se conecta
- Un presupuesto pertenece a un **cliente**.
- Un presupuesto aceptado se convierte en **factura** en **Finanzas**.
- Para los leads se usan las **propuestas**.

## Consejos y problemas frecuentes
- **Waiting** significa que el cliente aún no ha respondido. Haz seguimiento antes de la fecha de validez.
- Edita el presupuesto antes de que se acepte; después, crea uno nuevo si cambia el precio.
- El botón de interrogación de la esquina superior derecha explica la pantalla.
