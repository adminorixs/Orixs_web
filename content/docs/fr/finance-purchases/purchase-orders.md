# Bons de commande (Purchase Orders)

## À quoi ça sert
Un bon de commande (PO) est votre demande formelle à un fournisseur : ce que vous voulez, en quelle quantité et à quel prix. Il vous protège des mauvaises surprises sur les prix.

## Avant de commencer
- Le fournisseur doit exister comme compte fournisseur.
- Connaissez les articles, quantités et prix convenus.

## Comment l'utiliser
1. Ouvrez **Finance > Purchase Orders**. Le tableau affiche **ID**, **PO #**, **Date**, **Vendor Account**, **Total** et **Status** (par exemple Draft).
2. Cliquez sur **Add Purchase Order**. Choisissez le fournisseur, la date, ajoutez chaque article avec quantité et prix, puis enregistrez.
3. Ouvrez le menu **Action** d'une ligne pour consulter, modifier ou envoyer le bon.
4. Utilisez **Columns** pour choisir l'affichage et **Export** pour télécharger la liste.

## Exemple
Il vous faut du ciment pour un chantier. Vous cliquez sur **Add Purchase Order**, choisissez DEMO Alpha Traders, ajoutez 200 sacs au prix convenu et enregistrez. Le PO reste en Draft jusqu'à son envoi.

## Comment ça se relie
- À l'arrivée des marchandises, enregistrez un **Receive Note** sur ce PO.
- La facture du fournisseur s'enregistre dans **Purchase Invoices**, avec le même **PO #**.
- Les appels d'offres de **Work Center > Procurement** peuvent mener à un PO.

## Conseils et problèmes courants
- Gardez le PO en brouillon jusqu'à l'accord sur les prix, puis envoyez-le.
- Ne supprimez pas un PO qui a déjà des bons de réception ; clôturez-le.
- Si les totaux semblent faux, vérifiez la quantité et la taxe de chaque ligne.
