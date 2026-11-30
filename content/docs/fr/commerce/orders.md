# Commandes (Orders)

## À quoi ça sert
Orders liste les commandes manuelles créées dans le système et les commandes importées des boutiques connectées.

## Avant de commencer
- Pour voir les commandes importées, connectez une boutique.

## Comment l'utiliser
1. Ouvrez **Commerce > Orders**. Utilisez les onglets **All orders**, **Manual**, **Imported** et **Attention**.
2. Filtrez par **Source**, **Store**, **Marketplace**, **Import state** et **Order status**, ou cherchez un numéro de commande, un ID externe ou un article.
3. Cliquez sur **Add New Order** pour créer une commande manuelle.
4. La colonne **Status** permet de changer le statut local de la commande. Utilisez le menu à trois points pour d'autres actions. **Export** télécharge la liste.

## Exemple
Une commande Shopify arrive comme Imported avec le statut Pending. Vous la passez à Shipped quand votre équipe l'a expédiée.

## Comment ça se relie
- Les commandes importées viennent des pages de boutique et sont des copies en lecture seule : rien de ce que vous faites ici n'est envoyé à la boutique.
- Les commandes manuelles utilisent vos **Products**.

## Conseils et problèmes courants
- **Import failed** sous une commande signifie qu'elle n'a pas pu être lue ; vérifiez la boutique dans ses paramètres.
- Les données de l'acheteur, de taxe et d'adresse de livraison ne sont jamais importées.
