# Imported products

## What it is for
Imported products lists the listings read from your stores. They stay separate from your own products until you link them to one or create a product from them.

## Before you start
- Connect a store and run a sync.

## How to use it
1. Open **Commerce > Imported products**.
2. Filter by **Link state** (Not linked, Linked, Conflict) and **Sync state** (Current, Stale, Error), or search.
3. For a listing that is not linked, link it to an existing product or create a new product from it.
4. For a conflict, open **Review conflict**. It shows the store value and the Adminorix value for each field; choose **Use Adminorix values (queue update)** if yours is right.
5. **Retry sync** tries again after an error.

## Example
Ten imported listings are waiting. You link the matching ones and create products from the rest.

## How it connects
- Listings come from the store pages and become entries in **Products** once linked.
- The overview counts conflicts and unlinked listings.

## Tips and common problems
- Resolving a conflict replaces the store version; read the fields first.
- If the store is read-only, enable product and stock control in its settings before resolving a conflict.
- For Amazon, review the offer fields and use **Validate and queue offer**; conflicts are not resolved automatically.
