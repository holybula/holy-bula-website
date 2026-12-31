# Lounge delivery ordering: design and plan

Game plan item 2a, from ascension-os issue #77. Ascension Lounge only. Checked December 27, 2026.

## Where things stand

**The ordering path already exists and is public.**

- The site has an Order page (`app/order/page.tsx`), linked from the header, home page and Visit card. Its button opens the Lounge's Toast Online Ordering page. The address is set in `lib/ordering.ts`.
- That Toast page was open when checked. It showed a menu with prices, both Delivery and Pickup, and hours of 9 AM to 3 AM.
- No order was placed, so it is **not known** whether Toast accepts a real delivery address, which driver service is used, or how the order arrives at the bar.

So this is mostly Toast setup and a test, not a website build. No new ordering pages are proposed: they would duplicate live ones.

## Recommended design

Keep the checkout on Toast. The website only sends guests there.

| Question | Plan |
| --- | --- |
| How orders reach the bar | They arrive in Toast like other online orders, and print or show on the kitchen screen. If a kitchen screen is used, the "Toast Delivery Services" dining option must be on for it, or tickets will not appear. |
| Payment | Guests pay on Toast. The website never handles cards and stores nothing about the order. |
| Who delivers | Toast Delivery Services sends an Uber Direct or DoorDash Drive driver. This is separate from the Uber Eats and DoorDash apps. The Lounge can also use its own drivers, with this as backup. |
| Delivery radius | The default is 10 miles. Start with the shortest distance band: 6 miles straight-line for Uber Direct, or 5 driving miles for DoorDash Drive. Toast Customer Care has to make the change. |
| Fees | Toast charges the Lounge a flat fee per delivery that rises with distance. A delivery charge to the guest is added by default and can be changed in Toast. Current amounts are on [Toast's page](https://support.toasttab.com/en/article/Toast-Delivery-Services). |
| Tips | A 20% driver tip is pre-selected, and all of it goes to the driver. Toast lists it under an employee called "TDS Driver". Keep it out of staff tip payouts. |
| Hours | The Lounge is open 9 AM to 3 AM. Stop delivery orders before closing; 2:15 AM is a starting suggestion. |
| Turning it off | Toast has an on/off switch for delivery, so no website change is needed to pause it. |

A custom cart on this site is not recommended. It would need extra Toast approval and make the Lounge responsible for payment handling, with little gain for guests.

## Fix before promoting delivery

1. **A few prices differ** between the website menu and Toast. Decide which is right.

   | Item | Website | Toast |
   | --- | --- | --- |
   | Large (24 oz) flavored tea | $12.49 | $12.45 |
   | Gallon | $54.95 | $55.00 |
   | Half gallon | $34.95 | $35.00 |

2. **The phone number differs.** Toast lists a different number from the website. Confirm which one guests should call.
3. **Two flavors are out of stock** on Toast (white grape and passionfruit), while the website lists them. Confirm whether that is still true.

## Steps

**1. Confirm in writing (Ford or a Toast manager)**
- Ask Toast whether every item on the delivery menu is allowed for online ordering, card processing and both driver services. This is the main risk: a driver service can refuse items even when Toast lists them.
- Ask whether an ID check at the door is available.

**2. Set up in Toast**
- Choose the driver service, radius, guest delivery charge, minimum order and last-order time.
- Remove anything that was not confirmed in step 1.
- Match prices, phone number and stock with the website.

**3. Test**
- Place a few staff orders at different distances, including one late at night.
- Check the ticket at the bar, pickup time, order tracking, a refund, and how the sale and driver tip appear in Toast reports.

**4. Update the website, in one small pull request after the test**
- Say on the Order page where the Lounge delivers and when delivery stops for the night.
- Correct any menu price that was wrong.
- Decide whether to keep the Uber Eats link.

**5. Review after 30 days**
- Compare orders, late deliveries, refunds and what is left per order after fees. Then decide on a wider radius.

## Decisions for Ford

1. Who pays the delivery fee: the guest, the Lounge, or split? Is there a minimum order?
2. Is there an age rule for delivery, and is an ID check at the door required?
3. If a driver service refuses some items, drop them from delivery or use Lounge drivers for those orders?
4. Start with the short radius, as suggested?

## Sources

- Toast, [Toast Delivery Services overview](https://support.toasttab.com/en/article/Toast-Delivery-Services), updated December 21, 2026
- The Lounge's public Toast ordering page and this repository
