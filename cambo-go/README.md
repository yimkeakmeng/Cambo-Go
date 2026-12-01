# Cambo-Go — Cambodia Travel Discovery Website

A responsive front-end website for a Cambodia-based travel discovery agency concept. Built with HTML5, CSS3 and a small amount of vanilla JavaScript for destination search, filters, detail-page rendering and contact-form validation.

## Pages

- `index.html` — Home page, featured destinations, search entry point and category links.
- `destinations.html` — Destination directory with keyword search, category filters and location filters.
- `destination.html?place=angkor-wat` — Reusable destination detail page. Change the `place` query value to one of the destination slugs below.
- `about.html` — Project background, mission, vision and how the guide works.
- `contact.html` — Contact information and a browser-validated demo inquiry form.

## Run the website

1. Extract the ZIP file.
2. Open the `cambo-go` folder in Visual Studio Code.
3. Open `index.html` in a browser. The VS Code Live Server extension is recommended for local development.
4. Keep the `assets` folder beside the HTML files so the CSS and JavaScript paths resolve correctly.

No framework, package installation or build step is required.

## Destination slugs

- `angkor-wat`
- `koh-rong`
- `kampot`
- `cardamom-mountains`
- `battambang`
- `preah-vihear`

Example: `destination.html?place=koh-rong`

## Features

- Responsive layouts for desktop, tablet and mobile.
- Destination cards with location, category and short descriptions.
- Keyword search across destination names, locations and descriptive keywords.
- Category filters: Historical, Cultural, Natural, Beaches and Adventure.
- Location filters: Siem Reap, Sihanoukville, Kampot, Koh Kong, Battambang and Preah Vihear.
- Reusable destination detail view with location, activities and travel notes.
- Contact form with required-field and email validation in the browser.

## Scope notes

This is a static front-end project. The contact form only demonstrates browser-side validation; it does not send or store messages. There is no booking system, payment integration, user account system, real-time availability, AI recommendation system or live chat.

The contact email shown on the Contact page (`hello@cambo-go.example`) is a placeholder for the project presentation. Replace it with an actual address before publishing. Destination descriptions are sample informational copy and should be reviewed before real-world use.

## Images and attribution

The destination photographs are loaded from external image hosts, so an internet connection is required for them to appear. Their sources are identified below. Check each source's current reuse terms before publishing this project publicly.

- Angkor Wat sunrise: Top Mekong Cruises, [image source](https://topmekongcruises.com/uploads/best_time_to_visit_siem_reap_1.jpg).
- Koh Rong: Rômulo Gama Ferreira, Wikimedia Commons, [file page](https://commons.wikimedia.org/wiki/File:Koh_Rong_-_Cambodia_(50925930302).jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Attribute the photographer and indicate any changes if you edit the image.
- Kampot river: Couple Nomads, [image source](https://couplenomads.com/kampot-an-escape-to-cambodias-countryside/).
- Cardamom Mountains: ICT News, [image source](https://ictnews.org/news/global-indigenous/global-indigenous-irrigation-dam-threatens-cambodian-forest/).
- Battambang countryside: Green Era Travel, [image source](https://www.greeneratravel.com/battambang-excursions.html).
- Preah Vihear Temple: National Authority for Preah Vihear, [image source](https://napv.gov.kh/archaeological-sites/preah-vihear/gopura-i.html?lang=kh).

The Google Fonts stylesheet uses DM Sans and Manrope. A system-font fallback is included.
