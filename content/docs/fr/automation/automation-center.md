# Centre d'automatisation (Automation Center)

## À quoi ça sert
L'Automation Center exécute des automatisations prêtes pour votre entreprise. Le travail interne sûr peut s'exécuter seul ; les actions protégées attendent toujours l'approbation d'une personne.

## Avant de commencer
- Vous avez besoin des permissions d'automatisation. La page est sous le menu engrenage (paramètres).
- Décidez qui approuve chaque domaine : Inventory, Finance, Operations, Sales, Support, Cost Centers.

## Comment l'utiliser
1. Ouvrez **Automation Center**. Les onglets sont **Templates**, **Pending approvals**, **Activity**, **Governance** et **Commerce migration**.
2. Dans **Governance**, choisissez les approbateurs de chaque groupe et un groupe de repli, puis cliquez sur **Save group**.
3. Dans **Templates**, ouvrez un modèle. Lisez sa description et son risque, puis réglez le **Mode** (Automatic, Manual ou Approval required) et l'**Approval group**.
4. Mettez **Status** sur Enabled et cliquez sur **Save**. Les modèles démarrent en Draft : rien ne s'exécute tant que vous ne le faites pas.
5. Utilisez **Run now** sur un modèle pour l'essayer sur un enregistrement. Consultez **Pending approvals** pour ce qui vous attend et **Activity** pour ce qui s'est déjà passé.

## Exemple
Vous activez un modèle qui signale les factures en retard. Une recommandation apparaît dans Pending approvals. Vous cliquez sur **Approve recommendation**.

## Comment ça se relie
- Les modèles lisent tickets, leads, factures, stock, achats et plus.
- Les résultats arrivent en notifications dans l'application.

## Conseils et problèmes courants
- Le mode Automatic ne fonctionne que pour les actions sûres qui créent des tâches internes.
- Une recommandation expire après 7 jours ; les approbations en attente passent au groupe de repli après 24 heures.
- Mettez en pause les anciennes règles Commerce avant d'activer le modèle qui les remplace (onglet Commerce migration).
- Si l'IA est indisponible, personne n'est assigné et l'exécution est marquée Needs review.
