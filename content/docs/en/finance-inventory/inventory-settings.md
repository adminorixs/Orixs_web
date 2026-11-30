# Inventory Settings

## What it is for
Inventory Settings controls what happens when an invoice would take stock below zero: allow it, warn, or refuse.

## Before you start
- Decide how strict you want to be with stock.

## How to use it
1. Open **Finance > Inventory Settings**.
2. Read the note: stock moves only for invoices made on the invoice form with a warehouse selected and products on the lines. Invoices converted from quotes or orders, recurring invoices and public-link invoices do not move stock. Draft invoices post no stock and are never checked.
3. Choose one option under **When an invoice would take stock below zero**: **Allow** (save with no message; stock may go negative), **Warn** (save and show the items that went short), or **Block** (refuse to save or send until stock is available).
4. Press **Save**.

## Example
A shop never wants to sell what it does not have. The owner chooses **Block**, so invoices cannot be sent when stock is short.

## How it connects
- It affects **Invoices** made with a warehouse selected.
- Negative stock shows in **Stock Levels** and **Reorder Alerts**.

## Tips and common problems
- **Warn** is a safe starting point.
- If invoices do not change stock, check that a warehouse was selected on the form.
- Do not choose **Allow** unless you really sell before you receive stock.
