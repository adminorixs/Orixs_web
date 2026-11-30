# Análisis de movimientos de stock (Stock Movement Analysis)

## Para qué sirve
Este informe muestra qué pasó con cada producto en un periodo: con cuánto empezaste, cuánto compraste, vendiste, ajustaste y transferiste, y con cuánto terminaste.

## Antes de empezar
- Registra los movimientos de stock del periodo.

## Cómo se usa
1. Abre **Finance > Stock Movement Analysis**.
2. Elige las fechas **From** y **To**, y filtra por **Warehouse** y **Category**.
3. Pulsa **Apply**.
4. Lee la tabla: **Product**, **Warehouse**, **Opening**, **Purchases In**, **Sales Out**, **Adjustments (Net)**, **Transfers (Net)** y **Closing**.
5. Pulsa **Export** para descargar el informe.

## Ejemplo
En noviembre un producto abrió en 200, compraste 100, vendiste 150 y ajustaste menos 5, así que cerró en 145.

## Cómo se conecta
- Se construye con **Stock Transactions**.
- Úsalo con **Stock Levels** para entender por qué cambió una cantidad.

## Consejos y problemas frecuentes
- "No stock movements up to the selected end date" significa que no se registró nada; amplía las fechas.
- Pulsa **Apply** tras cambiar un filtro.
- Compara **Closing** con **Stock Levels** para comprobar que coinciden.
