# Rapprochement bancaire (Bank Reconciliation)

## À quoi ça sert
Le rapprochement bancaire vérifie que vos livres concordent avec le relevé de la banque. Il repère les écritures manquantes ou fausses avant qu'elles s'accumulent.

## Avant de commencer
- Ayez le relevé bancaire, avec son solde final et sa date.
- Enregistrez d'abord les reçus et paiements.

## Comment l'utiliser
1. Ouvrez **Finance > Ledger and accounting > Bank Reconciliation**. Le tableau affiche **ID**, **Bank Account**, **Financial Year**, **Statement Date**, **Statement Balance**, **Book Balance**, **Difference** et **Status**. Il est vide tant que vous n'en ajoutez pas.
2. Cliquez sur **Add Bank Reconciliation**. Choisissez le compte bancaire et l'exercice, saisissez la date et le solde du relevé, cochez les écritures présentes sur le relevé et enregistrez.
3. La **Difference** doit être nulle. Sinon, cherchez l'écriture manquante.
4. Utilisez **Columns** pour choisir l'affichage et **Export** pour télécharger la liste.

## Exemple
Le relevé du 30 novembre affiche 52 300 mais vos livres 52 500. Vous lancez un rapprochement, cochez les écritures correspondantes et trouvez un chèque de 200 non encaissé. La différence est expliquée.

## Comment ça se relie
- Il utilise les écritures du grand livre du compte bancaire, comme les soldes d'ouverture et les écritures manuelles.
- Les corrections se font avec **Journal Entries**.

## Conseils et problèmes courants
- Rapprochez chaque mois.
- Un chèque non encore encaissé est une raison normale de différence.
- Ne forcez pas le solde ; cherchez la vraie cause.
