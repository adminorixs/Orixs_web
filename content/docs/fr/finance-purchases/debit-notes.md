# Notes de débit (Debit Notes)

## À quoi ça sert
Une note de débit réduit ce que vous devez à un fournisseur, par exemple après un retour de marchandises ou une erreur de facturation. C'est le pendant côté fournisseur d'un avoir.

## Avant de commencer
- La facture d'achat doit exister.
- Décidez du montant et du motif.

## Comment l'utiliser
1. Ouvrez **Finance > Debit Notes**. Le tableau affiche **ID**, **Debit Note #**, **Type** (par exemple Purchase), **Date**, **Account**, **Amount** et **Status** (par exemple Posted).
2. Cliquez sur **Add Debit Note**. Choisissez le type et le compte, saisissez le montant et le motif, puis enregistrez.
3. Ouvrez le menu **Action** d'une ligne pour consulter ou modifier.
4. Utilisez **Columns** pour choisir l'affichage et **Export** pour télécharger la liste.

## Exemple
Vous retournez des marchandises de 550 de la facture d'achat DEMO-PI-001. Vous cliquez sur **Add Debit Note**, saisissez 550 et enregistrez. Votre dette envers ce fournisseur baisse de 550.

## Comment ça se relie
- Elle réduit une **Purchase Invoice** et donc baisse **Outstanding payables** dans le **Tableau de bord Finance**.
- Les notes de débit réduisent ce que vous devez, comme le montre le **Tableau de bord Finance**.
- Pour du stock retourné, ajustez aussi **Inventory**.

## Conseils et problèmes courants
- Utilisez une note de débit, pas une suppression, pour corriger une facture d'achat comptabilisée.
- Une note de débit ne peut pas dépasser le total de la facture.
- Indiquez clairement le motif pour que le fournisseur l'accepte.
