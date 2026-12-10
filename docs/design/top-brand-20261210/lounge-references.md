# Lounge (ascensionlounge.com) – reference notes, Dec 10 2026

Business: Ascension Kava Bar & Lounge, 825 N Federal Hwy, Fort Lauderdale. Lounge only: nothing from
Ascension Supply appears on this site.

**Research note:** none of the four reference sites could be reached from the build sandbox. Every host
failed DNS lookup because of the network allowlist. The notes below come from what is generally known about
how these sites are laid out. They describe patterns only. No assets, text, names or logos were taken.

## Death & Co (bar group, several locations)
Patterns taken:
1. **A full-height, dark, photo-led hero with very large type and few words.** Adapted: the home hero now
   fills the screen. The existing lounge photo (`pic_6.PNG`) runs to the right edge on desktop and sits
   full-bleed behind the type on phone. A dark gradient keeps the text readable.
2. **Location pages built around a "visit" block** (address set large, hours table, directions link).
   Adapted: `LocationCard` is now a visit card: large address, then a hairline table for Hours, Happy hour,
   Text and Email, then the Get directions, Text the lounge and Order delivery buttons.
3. **A visit prompt on every page, just above the footer.** Adapted: a new pre-footer band shows the address,
   hours and directions/text/order buttons on every interior page. It is hidden on `/`, `/locations` and
   `/menu/print`, which already show this or don't need it.
4. **A quiet, structured footer** (brand line, then columns). Adapted: the footer now has a brand row
   ("Elevate your circle."), then Fort Lauderdale, Explore, Get in touch and Event updates columns, then a
   legal line.

## Dante (NYC)
Patterns taken:
1. **Menus set as a typographic list**: item name, dotted leader, price, with no boxes. Adapted: on the
   online menu the item cards are now hairline rows with dotted leaders up to right-aligned prices.
   Options are listed with middle-dot separators, and add-ons use the same leader rows. All prices come
   from the existing `lib/menu-data.ts`. The print menu styles are unchanged.
2. **Serif section titles with small numbers.** Adapted: menu categories are numbered 01–08 with Instrument
   Serif titles. On desktop the title sits in a sticky left column and the items sit in two columns on the
   right.
3. **Warm, low-light palette and generous space.** Adapted: one deeper night palette (`--night`) across the
   home page. The light lavender band behind the weekly lineup was removed so the page stays moody.

## Kava Culture (kava bar chain)
Patterns taken:
1. **Hours and "what's on today" shown up front.** Adapted: a new "Today at Ascension" strip under the hero
   shows open/closed now, today's event, happy hour windows and the address. Everything comes from
   `lib/locations.ts` and `lib/events.ts`.
2. **The weekly event calendar as a scannable list.** Adapted: the weekly lineup shows the day in gold
   serif italic, the event name in bold and the time in small caps. Today is highlighted. The section
   heading is sticky on desktop.
3. **Happy hour shown on the menu.** Adapted: the menu page has a happy hour strip (times plus the existing
   $5 offers).

## Kavasutra (kava bar chain)
Patterns taken:
1. **Menu preview showing "from" prices for each category.** Adapted: the home "Drinks & bites" section now
   shows the existing landscape photo (`drinks-and-bites.webp`) next to a list of categories, each with its
   lowest in-lounge price. The price is computed from `lib/menu-data.ts`, so nothing is typed in by hand.
   It carries the note "In-lounge prices. Delivery menus and prices may differ."
2. **A clear CTA for each way to visit:** directions, call/text, delivery. Adapted: the hero buttons are now
   Get directions (primary), View the menu, and an Order delivery text link. The same three actions appear
   in the visit card and the pre-footer band.
3. **Practical "good to know" panels on the visit page.** Adapted: `/locations` now has three panels:
   happy hour offers, this week's lineup, and delivery links (DoorDash / Uber Eats from `lib/ordering.ts`).

## Deliberately NOT copied
- No logos, photos, illustrations, copy, slogans, cocktail or drink names, or colour schemes from any
  reference. Only our own photos in `public/images` are used. The old Holy Bula branded images were left
  unused.
- No reservation system or "Book a table" button. The lounge has no reservation flow in the repo, so the
  main CTAs are directions, text the lounge, and order delivery.
- No reviews, star ratings, press logos or guest counts. The site has no review data, so the
  rewards/reviews panel links out to Google Maps for reviews.
- No wellness, relaxation or effect language about kava, kratom or botanicals. Three existing phrases
  ("unwind with friends" ×2, "relax with friends") were reworded to "hang out" / "catch up with friends".
- No age or responsible-use notice was added or removed; none existed in the repo.
