# Factures d'achat (Purchase Invoices)

## À quoi ça sert
Une facture d'achat enregistre la facture envoyée par un fournisseur. Elle crée le montant que vous devez.

## Avant de commencer
- Ayez la facture du fournisseur sous la main.
- Idéalement, le bon de commande et le bon de réception existent déjà.

## Comment l'utiliser
1. Ouvrez **Finance > Purchase Invoices**. Le tableau affiche **ID**, **Purchase Invoice #**, **PO #**, **Date**, **Vendor Account**, **Total** et **Status** (par exemple Posted).
2. Cliquez sur **Add Purchase Invoice**. Choisissez le fournisseur et, s'il y en a un, le PO, saisissez les articles, montants et taxe, puis enregistrez.
3. Ouvrez le menu **Action** d'une ligne pour consulter ou modifier.
4. Utilisez **Columns** pour choisir l'affichage et **Export** pour télécharger la liste.

## Exemple
Le fournisseur DEMO Beta Supplies vous facture 3 190. Vous cliquez sur **Add Purchase Invoice**, saisissez les lignes et enregistrez. La facture affiche Posted et augmente vos dettes de 3 190.

## Comment ça se relie
- Elle peut référencer un **Purchase Order** (colonne **PO #**).
- Elle alimente **Outstanding payables** et **Overdue payables** dans le **Tableau de bord Finance**.
- Les retours ou corrections se font avec une **Debit Note**.

## Conseils et problèmes courants
- Saisissez le numéro de facture du fournisseur pour la retrouver plus tard.
- Une facture comptabilisée se corrige avec une note de débit, on ne la supprime pas.
- Si le total diffère du PO, vérifiez les prix avant de payer.
