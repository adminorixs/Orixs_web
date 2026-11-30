# Produits importés (Imported products)

## À quoi ça sert
Imported products liste les annonces lues dans vos boutiques. Elles restent séparées de vos produits tant que vous ne les liez pas à l'un d'eux ou n'en créez pas un produit.

## Avant de commencer
- Connectez une boutique et lancez une synchronisation.

## Comment l'utiliser
1. Ouvrez **Commerce > Imported products**.
2. Filtrez par **Link state** (Not linked, Linked, Conflict) et **Sync state** (Current, Stale, Error), ou recherchez.
3. Pour une annonce non liée, liez-la à un produit existant ou créez-en un nouveau à partir d'elle.
4. En cas de conflit, ouvrez **Review conflict**. Il montre la valeur de la boutique et celle d'Adminorix pour chaque champ ; choisissez **Use Adminorix values (queue update)** si la vôtre est la bonne.
5. **Retry sync** réessaie après une erreur.

## Exemple
Dix annonces importées attendent. Vous liez celles qui correspondent et créez des produits pour les autres.

## Comment ça se relie
- Les annonces viennent des pages de boutique et deviennent des entrées de **Products** une fois liées.
- La vue d'ensemble compte les conflits et les annonces non liées.

## Conseils et problèmes courants
- Résoudre un conflit remplace la version de la boutique ; lisez d'abord les champs.
- Si la boutique est en lecture seule, activez le contrôle des produits et du stock dans ses paramètres avant de résoudre un conflit.
- Pour Amazon, vérifiez les champs de l'offre et utilisez **Validate and queue offer** ; les conflits ne sont pas résolus automatiquement.
