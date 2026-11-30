# Centro de automatización (Automation Center)

## Para qué sirve
El Automation Center ejecuta automatizaciones listas para tu empresa. El trabajo interno seguro puede ejecutarse solo; las acciones protegidas siempre esperan la aprobación de una persona.

## Antes de empezar
- Necesitas permisos de automatización. La página está bajo el menú del engranaje (ajustes).
- Decide quién aprueba cada área: Inventory, Finance, Operations, Sales, Support, Cost Centers.

## Cómo se usa
1. Abre **Automation Center**. Las pestañas son **Templates**, **Pending approvals**, **Activity**, **Governance** y **Commerce migration**.
2. En **Governance**, elige los aprobadores de cada grupo y un grupo de reserva, y pulsa **Save group**.
3. En **Templates**, abre una plantilla. Lee su descripción y riesgo, y define el **Mode** (Automatic, Manual o Approval required) y el **Approval group**.
4. Pon **Status** en Enabled y pulsa **Save**. Las plantillas empiezan en Draft, así que nada se ejecuta hasta que lo hagas.
5. Usa **Run now** en una plantilla para probarla en un registro. Revisa **Pending approvals** por lo que te espera y **Activity** por lo que ya pasó.

## Ejemplo
Activas una plantilla que marca facturas vencidas. Aparece una recomendación en Pending approvals. Pulsas **Approve recommendation**.

## Cómo se conecta
- Las plantillas leen tickets, leads, facturas, stock, compras y más.
- Los resultados llegan como notificaciones en la aplicación.

## Consejos y problemas frecuentes
- El modo Automatic solo funciona para acciones seguras que crean tareas internas.
- Una recomendación caduca a los 7 días; las aprobaciones pendientes pasan al grupo de reserva a las 24 horas.
- Pausa las reglas antiguas de Commerce antes de activar la plantilla que las reemplaza (pestaña Commerce migration).
- Si la IA no está disponible, no se asigna a nadie y la ejecución queda como Needs review.
