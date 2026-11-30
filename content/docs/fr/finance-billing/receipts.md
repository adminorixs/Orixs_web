# Reçus (Receipts)

## À quoi ça sert
Un reçu enregistre l'argent reçu d'un client pour une facture. Il réduit ce que le client doit et rapproche la facture de Payée.

## Avant de commencer
- La facture doit exister dans **Invoices**.
- Ayez le montant, la date et le moyen de paiement.

## Comment l'utiliser
1. Ouvrez **Finance > Receipts**. Le tableau affiche l'ID du reçu, **Code**, **Cost Center**, **Invoice#**, **Client**, **Order#**, **Amount**, **Paid On** et **Status**.
2. Cliquez sur **Add Receipt**. Choisissez la facture, saisissez le montant, la date et le mode de paiement, puis enregistrez.
3. Retrouvez un reçu avec **Duration**, **Client** et la recherche. **Columns** choisit l'affichage et **Export** télécharge la liste.
4. Utilisez le menu **Action** pour consulter, modifier ou télécharger un reçu.

## Exemple
Vonrueden Ltd paie 1 000 sur la facture INV#990001. Vous cliquez sur **Add Receipt**, choisissez cette facture, saisissez 1 000 et la date. Le reçu affiche **Complete** et le solde de la facture tombe à 300.

## Comment ça se relie
- Un reçu appartient toujours à une **facture** (ou à une commande).
- Il augmente **Cash collected** dans le **Tableau de bord Finance**.
- Comparez vos reçus au relevé bancaire lors du rapprochement bancaire.

## Conseils et problèmes courants
- Saisissez la vraie date de paiement, pas le jour de la saisie.
- Vous ne pouvez pas recevoir plus que le solde de la facture ; utilisez un avoir pour les trop-perçus.
- Si un reçu est faux, modifiez-le ou supprimez-le au lieu d'en ajouter un second.
