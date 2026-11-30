# Receive Notes

## What it is for
A receive note records what a supplier actually delivered. It proves goods arrived and updates your stock.

## Before you start
- A purchase order should exist for the delivery.
- Check the delivery against the packing slip.

## How to use it
1. Open **Finance > Receive Notes**. The table shows **ID**, **RN #**, **PO #**, **Vendor Account**, **Received Date**, **Total** and **Status**. It is empty until you add one.
2. Press **Add Receive Note**. Choose the purchase order, enter the quantities really received and the date, and save.
3. Use **Columns** to choose what to show and **Export** to download the list.

## Example
You ordered 200 bags of cement but only 150 arrive. You press **Add Receive Note**, pick the PO, enter 150 and save. The remaining 50 stay open on the order.

## How it connects
- It belongs to a **Purchase Order** (the **PO #** column).
- It raises stock in **Inventory**.
- The supplier's bill in **Purchase Invoices** should match what was received.

## Tips and common problems
- Record only what arrived, not what was ordered.
- If goods are damaged, receive them and then raise a **Debit Note**.
- A receive note cannot exceed the quantity still open on the PO.
