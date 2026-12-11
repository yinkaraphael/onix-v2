# Onix v2 website: round 2 changes for the designer

Dec 7, 2026 · @Samuel

## Overview

Round 1 changes are in and working: the 99.995% claim and minutes explanation, the four-layer power section, the ownership line, the Dakar statement on Certification, the Contact map and the Banks FAQ answers. This brief lists what is still open on yinkaraphael.github.io/onix-v2, most important first. Keep the current structure, tone and photography.

**Do not change or add**

- Exact pricing, named cloud providers, virtual machines, or absolute uptime guarantees.
- Tier IV wording or the 99.995% figure on anything about Dakar. The Tier IV award applies to Onix Accra #1, Phase 1 only.

## 1. Home and Facility page design

**Welcome line.** "Welcome to Onix" is still clearly smaller than the headline, so it reads as a label. Raise its size again, or set it on the same line as "Built for Accra's power cuts" at a similar weight.

**The "26 minutes" bar.** It carries the main claim but is a thin strip in light grey text on a pale card. Make the figure large and dark, with the sentence beneath it, and give the "See what that means" link more weight.

**Stat strip.** The text under "Two West African sites" is underlined like a link but is not one. Remove the underline, or link it to the Accra and Dakar distinction on the Certification page.

**First hero image.** It is a drone shot of the solar field with the building small in the corner. Crop closer to the building, or use a data hall or Meet-Me Room photo from the gallery.

**Power section: the black card.** The three tabs (Grid Cut, Solar Daytime, Generator Backup) each turn one card black and rewrite all four cards' text. Nothing explains this, so the black card reads as "the best layer" rather than "the layer carrying the load". The page also opens on Static UPS in black, out of the 1 to 4 order.

- Add one line above the tabs: Choose a situation to see which layer is carrying the load.
- Rename the tabs as situations: The grid fails · It's daytime · The outage runs long.
- Use one highlight colour for the black card's number. Today it is red, orange and blue with no meaning.

**Power section: movement.** The highlight does not move on its own today, so visitors must find the tabs to see the order of events.

- When the section scrolls into view, play a sequence once: a "grid cut" state, then Static UPS turns black, then the generators, ending on "steady power". Each step lasts 1 to 2 seconds.
- Then leave the situation tabs available to replay or explore. Do not loop.
- Add a thin line or dots connecting cards 1 to 4 that fills as the sequence advances.
- Fade and slide only. No flashing, bouncing or counters.
- Respect the browser's reduce-motion setting by showing the final state with no animation.
- Pause on hover or tap.
- On phones, stack the cards and run the same sequence vertically.
- Do not put seconds on the UPS handover or generator start.

## 2. Site-wide

**Dakar link in the nav.** The link to the Dakar (FR) page is small blue text in the nav, styled differently from every other item, and it is the only route to the Senegal page. Style it like the other nav items, for example a "Dakar" item or a small "FR" language switch.

**Cookie bar.** It is a heavy dark band across the bottom of every page until dismissed, and it covers content on small screens. Make it a smaller card in one corner, or a thinner bar.

**Footer links.** Make all footer links one colour with one hover state.

## 3. Copy fixes

**Solutions page, Dakar card.** Delete the sentence "Tier and certification details confirmed on commercial scoping." The card then reads: Direct colocation footprint co-located with international subsea landing infrastructure in Dakar.

**Networks page, stat strip.** The first tile shows 99.995% on a page that also covers Dakar. Change its label to: Tier IV design availability, Accra only.

**FAQ answers.** On the audience pages, some questions showed no answer in the page text. Check every accordion on Banks, Networks, Enterprise and Moving to Onix opens with an answer, and use this copy where one is missing:

| Page | Question | Answer |
| --- | --- | --- |
| Banks | Where is equipment physically hosted? | At the site you choose: Onix Accra #1 in Ghana, or the 2Africa cable landing station in Dakar, Senegal. Your equipment stays physically in that facility. |
| Networks | Can we interconnect at the Dakar 2Africa landing station? | Yes. Dakar is carrier-neutral colocation at the 2Africa cable landing station, so you contract directly with the carriers available there. Tell us what you need and the Dakar team will confirm the options. |
| Networks | What information do we need before requesting a cross-connect tour? | Your preferred carriers, how many racks and cross-connects you expect, and your preferred date. Send these with your tour request so the right engineers join the walkthrough. |
| Enterprise | How do our staff connect from head office to hosted racks? | Through your own network provider. The Meet-Me Room is carrier-neutral, so you choose the carrier or VPN that links head office to your racks, and Onix places the cross-connect. |
| Enterprise | How do we visit before making a decision? | Request a tour in person at Amrahia-Katamanso or by live video. Our team replies to confirm format, timing and access details. |
| Moving to Onix | How long does onboarding take? | It depends on rack readiness and carrier lead times, and is agreed with your team before the move starts. |
| Moving to Onix | Can our own staff attend physical racking? | Yes. Most client IT teams visit during onboarding, and our team arranges access details in advance. |

## 4. Content still to come, and pages to check

**Keep as draft until supplied by Onix**

- Team section: real names, photos and roles. Keep the DRAFT cards in the layout so they can be swapped without redesign.
- Client quotes: leave the quote slots out until real, named and approved quotes exist.
- Board pack: do not link to it until the file exists. When it does, use the button "Download the board pack" with the line: A short pack for your risk, audit and IT committees: what Tier IV covers, what it doesn't, and what to ask on a tour.

**Please check and report back**

- The tour request form and its confirmation message.
- Phone and tablet layouts for every page, including the power section sequence.
- The "Who we serve" and "Solutions" nav dropdowns on touch screens.
- The Dakar (FR) page after the nav change.
