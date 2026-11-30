# Conciliación bancaria (Bank Reconciliation)

## Para qué sirve
La conciliación bancaria comprueba que tus libros coinciden con el extracto del banco. Detecta asientos que faltan o están mal antes de que crezcan.

## Antes de empezar
- Ten el extracto bancario, con su saldo final y fecha.
- Registra primero los recibos y pagos.

## Cómo se usa
1. Abre **Finance > Ledger and accounting > Bank Reconciliation**. La tabla muestra **ID**, **Bank Account**, **Financial Year**, **Statement Date**, **Statement Balance**, **Book Balance**, **Difference** y **Status**. Está vacía hasta que añadas una.
2. Pulsa **Add Bank Reconciliation**. Elige la cuenta bancaria y el ejercicio, escribe la fecha y el saldo del extracto, marca los asientos que aparecen en él y guarda.
3. La **Difference** debería ser cero. Si no, busca el asiento que falta.
4. Usa **Columns** para elegir qué mostrar y **Export** para descargar la lista.

## Ejemplo
El extracto del 30 de noviembre muestra 52.300 pero tus libros 52.500. Empiezas una conciliación, marcas los asientos coincidentes y encuentras un cheque de 200 sin cobrar. La diferencia queda explicada.

## Cómo se conecta
- Usa los asientos del libro mayor de la cuenta bancaria, como saldos iniciales y asientos manuales.
- Las correcciones se hacen con **Journal Entries**.

## Consejos y problemas frecuentes
- Concilia cada mes.
- Un cheque aún no cobrado es una razón normal de diferencia.
- No fuerces el saldo; busca la causa real.
