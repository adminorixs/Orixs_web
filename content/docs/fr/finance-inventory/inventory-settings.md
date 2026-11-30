# Paramètres d'inventaire (Inventory Settings)

## À quoi ça sert
Inventory Settings contrôle ce qui se passe quand une facture ferait passer le stock sous zéro : l'autoriser, avertir ou refuser.

## Avant de commencer
- Décidez du degré de rigueur voulu sur le stock.

## Comment l'utiliser
1. Ouvrez **Finance > Inventory Settings**.
2. Lisez la note : le stock ne bouge que pour les factures créées dans le formulaire de facture avec un entrepôt sélectionné et des produits sur les lignes. Les factures converties depuis des devis ou commandes, les factures récurrentes et celles par lien public ne font pas bouger le stock. Les factures brouillon ne génèrent pas de stock et ne sont jamais vérifiées.
3. Choisissez une option sous **When an invoice would take stock below zero** : **Allow** (enregistre sans message ; le stock peut devenir négatif), **Warn** (enregistre et affiche les articles en manque) ou **Block** (refuse d'enregistrer ou d'envoyer tant que le stock n'est pas disponible).
4. Cliquez sur **Save**.

## Exemple
Une boutique ne veut jamais vendre ce qu'elle n'a pas. Le propriétaire choisit **Block**, donc les factures ne peuvent pas être envoyées en cas de manque de stock.

## Comment ça se relie
- Il concerne les **Invoices** créées avec un entrepôt sélectionné.
- Le stock négatif apparaît dans **Stock Levels** et **Reorder Alerts**.

## Conseils et problèmes courants
- **Warn** est un bon point de départ.
- Si les factures ne changent pas le stock, vérifiez qu'un entrepôt a été sélectionné dans le formulaire.
- Ne choisissez pas **Allow** sauf si vous vendez vraiment avant de recevoir le stock.
