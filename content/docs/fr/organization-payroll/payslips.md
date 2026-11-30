# Paie et bulletins (Payroll)

## À quoi ça sert
C'est ici que vous lancez la paie d'un mois : le système calcule le salaire net de chacun et les bulletins apparaissent dans le tableau ci-dessous.

## Avant de commencer
- Paramétrez chaque personne dans **CTC** et mettez **Allow Payroll Generate** sur Yes.
- Assurez-vous que présence, congés et dépenses du mois sont complets et approuvés.

## Comment l'utiliser
1. Ouvrez **People > Payroll**. Choisissez **Select Year**, **Salary Cycle** (par exemple Monthly) et **Select Month**.
2. Sous **Generate Payroll**, cochez les règles voulues : **Include Expense Claims**, **Add timelogs to salary**, **Use Attendance**, **Mark Approved Leaves as Paid**, **Mark Leaves as Unpaid** et **Mark Absent Days as Unpaid**.
3. Si quelqu'un doit être exclu cette fois, choisissez-le dans la liste sous l'étiquette affichée **Excpt Employees** (la page l'écrit ainsi).
4. Cliquez sur **Generate**. Les bulletins apparaissent dans le tableau avec **Name**, **Net Salary**, **Duration**, **Paid On** et **Status**.
5. Utilisez le menu **Action** d'une ligne pour consulter ou télécharger un bulletin. **Columns** choisit l'affichage.

## Exemple
En fin de mois, les RH choisissent novembre 2026 et Monthly, laissent la présence cochée, cliquent sur **Generate** et vérifient chaque salaire net avant de payer.

## Comment ça se relie
- Elle utilise **CTC** (structure de paie), **Attendance**, **Leaves** et les dépenses approuvées.
- Les personnes viennent de **Employees**.

## Conseils et problèmes courants
- Vérifiez les règles cochées avant de cliquer sur **Generate** ; elles changent le salaire net.
- Si quelqu'un manque dans le tableau, vérifiez **Allow Payroll Generate** dans **CTC**.
- Ne générez que lorsque la présence du mois est définitive.
