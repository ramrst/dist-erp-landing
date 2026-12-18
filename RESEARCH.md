# Research and design decisions

## What was looked at

- **Almawarid** (almawarid.app), the closest local competitor: French-first with Arabic and English switch, a phone number and "call me back" in the header, one plain hero line ("La gestion d'entreprise réinventée pour l'Algérie"), free-start and pricing CTAs, a logo wall, then a long grid of verticals (garage, wholesale market, fuel station...). Broad and horizontal: it sells to every trade.
- **Van-sales / DSD vendors** (Advantive, Pepperi, Orderwerks, Ivy Mobility, LaceUp): they all sell the same loop: truck load, route, offline order entry, invoicing on the spot, settlement at the end of the day. Copy is built on that loop rather than on a feature list.
- **Distribution ERP vendors** (Acumatica, Infor CloudSuite Distribution, Epicor Prophet 21): position on "built for distribution from the ground up" and on margin visibility per order, customer and product.
- **2026 B2B SaaS landing-page guidance** (SaaSFrame, Veza Digital, SaaS Hero): five-second test for the hero, outcome-first headline, a real product picture beside it, bento grids for multi-module products, a product screenshot behind every claim, little motion that carries meaning.

## Decisions

1. **Position narrow, not broad.** Almawarid covers every trade; Socle owns distribution. The hero names the whole loop: depot to customer's door.
2. **Lead with the loop.** An interactive eight-step flow (purchase to reconciliation), each step showing the document it creates, because that is what DSD buyers recognise.
3. **Pain to proof rows.** Four questions owners actually ask ("how many cartons are really in the van?") each answered by a specific system rule.
4. **Bento grid for modules**, with live mini-visuals on the two big tiles (vans, batches).
5. **Product tabs with coded mock-ups** rather than screenshots, so they translate and stay sharp in both themes.
6. **Control as its own dark band**: deny by default, scopes in SQL, audit, locked invoices. This is the strongest differentiator in the codebase and competitors barely mention it.
7. **Local proof without invented numbers**: wilayas and communes, FR/AR/EN documents, thermal tickets, WhatsApp, DA rounding. No testimonials, logos or customer counts, because none exist yet. Unfinished features carry a "Coming soon" badge.
8. **Same brand as the product**: Socle navy, one blue accent, IBM Plex Sans (IBM Plex Sans Arabic for Arabic), flat fields, no gradients.
9. **Three languages with real RTL**, French by default, remembered per visitor.
