# Niveaux de stock (Stock Levels)

## À quoi ça sert
Stock Levels montre combien vous avez de chaque produit dans chaque entrepôt et signale les produits bas, en rupture ou négatifs.

## Avant de commencer
- Enregistrez des mouvements ou ajustements de stock pour qu'il y ait quelque chose à afficher.

## Comment l'utiliser
1. Ouvrez **Finance > Stock Levels**. Filtrez par **Warehouse**, **Category** et **Status**, ou recherchez.
2. Lisez les cartes : **Total Stock Lines**, **Negative**, **Out of stock** et **Low**.
3. Le tableau affiche **ID**, **Product**, **Category**, **Warehouse**, **Quantity On Hand**, **Reorder Point**, **Reorder Qty**, **Preferred Vendor** et **Status**.
4. Cliquez sur **Reorder Alerts** pour voir ce qu'il faut acheter et sur **Export** pour télécharger la liste.

## Exemple
Le ciment passe sous son seuil de réapprovisionnement de 50 à Bangalore. La carte **Low** affiche 1 et la ligne a le statut Low. Vous cliquez sur **Reorder Alerts** et créez un bon de commande.

## Comment ça se relie
- Les quantités viennent de **Stock Transactions**.
- Le seuil, la quantité et le fournisseur préféré sont utilisés par **Reorder Alerts**.

## Conseils et problèmes courants
- Un compte **Negative** signifie qu'il est sorti plus qu'il n'est entré ; cherchez des réceptions manquantes ou un mauvais ajustement.
- Toutes les cartes à zéro signifient généralement qu'aucun stock n'a été enregistré.
- Fixez un seuil de réapprovisionnement sur chaque produit qui ne doit pas manquer.
