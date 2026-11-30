# Nómina y recibos de sueldo (Payroll)

## Para qué sirve
Aquí ejecutas la nómina de un mes: el sistema calcula el salario neto de cada persona y los recibos aparecen en la tabla de abajo.

## Antes de empezar
- Configura a cada persona en **CTC** y pon **Allow Payroll Generate** en Yes.
- Asegúrate de que asistencia, permisos y gastos del mes estén completos y aprobados.

## Cómo se usa
1. Abre **People > Payroll**. Elige **Select Year**, **Salary Cycle** (por ejemplo Monthly) y **Select Month**.
2. En **Generate Payroll**, marca las reglas que quieres: **Include Expense Claims**, **Add timelogs to salary**, **Use Attendance**, **Mark Approved Leaves as Paid**, **Mark Leaves as Unpaid** y **Mark Absent Days as Unpaid**.
3. Si alguien debe quedar fuera esta vez, elígelo en la lista bajo la etiqueta que aparece como **Excpt Employees** (la página lo escribe así).
4. Pulsa **Generate**. Los recibos aparecen en la tabla con **Name**, **Net Salary**, **Duration**, **Paid On** y **Status**.
5. Usa el menú **Action** de una fila para ver o descargar un recibo. **Columns** elige qué mostrar.

## Ejemplo
A fin de mes, RR. HH. elige noviembre de 2026 y Monthly, deja marcada la asistencia, pulsa **Generate** y revisa cada salario neto antes de pagar.

## Cómo se conecta
- Usa **CTC** (estructura de pago), **Attendance**, **Leaves** y los gastos aprobados.
- Las personas vienen de **Employees**.

## Consejos y problemas frecuentes
- Revisa las reglas marcadas antes de pulsar **Generate**; cambian el salario neto.
- Si falta alguien en la tabla, revisa **Allow Payroll Generate** en **CTC**.
- Genera solo cuando la asistencia del mes sea definitiva.
