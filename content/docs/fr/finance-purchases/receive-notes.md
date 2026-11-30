# Bons de réception (Receive Notes)

## À quoi ça sert
Un bon de réception enregistre ce que le fournisseur a réellement livré. Il prouve que les marchandises sont arrivées et met à jour votre stock.

## Avant de commencer
- Un bon de commande devrait exister pour la livraison.
- Vérifiez la livraison avec le bordereau.

## Comment l'utiliser
1. Ouvrez **Finance > Receive Notes**. Le tableau affiche **ID**, **RN #**, **PO #**, **Vendor Account**, **Received Date**, **Total** et **Status**. Il est vide tant que vous n'en ajoutez pas.
2. Cliquez sur **Add Receive Note**. Choisissez le bon de commande, saisissez les quantités réellement reçues et la date, puis enregistrez.
3. Utilisez **Columns** pour choisir l'affichage et **Export** pour télécharger la liste.

## Exemple
Vous avez commandé 200 sacs de ciment mais 150 arrivent. Vous cliquez sur **Add Receive Note**, choisissez le PO, saisissez 150 et enregistrez. Les 50 restants restent ouverts sur la commande.

## Comment ça se relie
- Il appartient à un **Purchase Order** (colonne **PO #**).
- Il augmente le stock dans **Inventory**.
- La facture du fournisseur dans **Purchase Invoices** doit correspondre à ce qui a été reçu.

## Conseils et problèmes courants
- Enregistrez seulement ce qui est arrivé, pas ce qui a été commandé.
- Si les marchandises sont abîmées, réceptionnez-les puis émettez une **Debit Note**.
- Un bon de réception ne peut pas dépasser la quantité encore ouverte sur le PO.
