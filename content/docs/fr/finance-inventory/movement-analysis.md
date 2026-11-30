# Analyse des mouvements de stock (Stock Movement Analysis)

## À quoi ça sert
Ce rapport montre ce qui est arrivé à chaque produit sur une période : avec combien vous avez commencé, acheté, vendu, ajusté et transféré, et avec combien vous avez fini.

## Avant de commencer
- Enregistrez les mouvements de stock de la période.

## Comment l'utiliser
1. Ouvrez **Finance > Stock Movement Analysis**.
2. Choisissez les dates **From** et **To**, et filtrez par **Warehouse** et **Category**.
3. Cliquez sur **Apply**.
4. Lisez le tableau : **Product**, **Warehouse**, **Opening**, **Purchases In**, **Sales Out**, **Adjustments (Net)**, **Transfers (Net)** et **Closing**.
5. Cliquez sur **Export** pour télécharger le rapport.

## Exemple
En novembre, un produit a ouvert à 200, vous avez acheté 100, vendu 150 et ajusté moins 5, il a donc clôturé à 145.

## Comment ça se relie
- Il est construit à partir de **Stock Transactions**.
- Utilisez-le avec **Stock Levels** pour comprendre pourquoi une quantité a changé.

## Conseils et problèmes courants
- « No stock movements up to the selected end date » signifie que rien n'a été enregistré ; élargissez les dates.
- Cliquez sur **Apply** après avoir changé un filtre.
- Comparez **Closing** avec **Stock Levels** pour vérifier qu'ils concordent.
