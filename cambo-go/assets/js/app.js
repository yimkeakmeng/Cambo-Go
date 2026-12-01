const destinations = [
  {
    slug: "angkor-wat",
    name: "Angkor Wat",
    province: "Siem Reap",
    location: "Siem Reap Province, Cambodia",
    categories: ["Historical", "Cultural"],
    categoryLabel: "History & heritage",
    goodFor: "History, architecture, photography",
    description: "Angkor Wat is one of Cambodia's best-known landmarks and part of the wider Angkor archaeological area. Its monumental architecture, detailed stone carvings and surrounding landscape offer a fascinating introduction to Khmer history and cultural heritage.",
    short: "Discover the remarkable temple complex and its centuries of history.",
    activities: ["Explore the temple architecture", "Look closely at the stone bas-reliefs", "Learn about Khmer heritage", "Enjoy the surrounding landscape"],
    tips: "Dress respectfully when visiting religious and heritage spaces. The site is extensive, so allow enough time to explore at a comfortable pace and follow local visitor guidance.",
    image: "https://topmekongcruises.com/uploads/best_time_to_visit_siem_reap_1.jpg",
    alt: "Angkor Wat temple reflected in water at sunrise",
    keywords: "temple ancient architecture khmer heritage sunrise history unesco",
  },
  {
    slug: "koh-rong",
    name: "Koh Rong",
    province: "Sihanoukville",
    location: "Sihanoukville Province, Cambodia",
    categories: ["Beaches", "Natural", "Adventure"],
    categoryLabel: "Islands & beaches",
    goodFor: "Beaches, sea views, nature",
    description: "Koh Rong is an island destination known for its sandy coastline, clear coastal waters and tropical scenery. It offers a different pace from Cambodia's busy towns, with opportunities to enjoy the beach and appreciate the island environment.",
    short: "Slow down beside clear water, soft sand and island scenery.",
    activities: ["Relax along the beach", "Explore the coastline", "Enjoy the island scenery", "Take coastal photographs"],
    tips: "Check local transport information before travelling and follow environmental guidance around beaches and marine areas. Keep the shoreline clean and respect local communities.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Koh_Rong_-_Cambodia_(50925930302).jpg?width=1400",
    alt: "Long beach and turquoise sea on Koh Rong",
    keywords: "island sea ocean sand coast swimming beach tropical seaside",
  },
  {
    slug: "kampot",
    name: "Kampot",
    province: "Kampot",
    location: "Kampot Province, Cambodia",
    categories: ["Cultural", "Natural", "Adventure"],
    categoryLabel: "Culture & nature",
    goodFor: "Riverside views, countryside, local culture",
    description: "Kampot is a relaxed riverside town in southern Cambodia, surrounded by countryside and scenic landscapes. Its river views, local atmosphere and nearby natural areas make it a welcoming place to slow down and explore at an easy pace.",
    short: "Riverside calm, countryside views and a relaxed town atmosphere.",
    activities: ["Enjoy the riverside scenery", "Explore the town", "Discover nearby countryside", "Learn about local products and culture"],
    tips: "Take time to explore the town respectfully and check conditions before planning outdoor activities. Weather can affect river and countryside experiences.",
    image: "https://i0.wp.com/couplenomads.com/wp-content/uploads/2023/06/Kampot-Drone-Shot-River-Champa-Lodge.jpeg?fit=1600%2C900&ssl=1",
    alt: "Kampot river surrounded by palms and green countryside",
    keywords: "river countryside town mountain pepper rural sunset kayak",
  },
  {
    slug: "cardamom-mountains",
    name: "Cardamom Mountains",
    province: "Koh Kong",
    location: "Southwest Cambodia, including Koh Kong and surrounding provinces",
    categories: ["Natural", "Adventure"],
    categoryLabel: "Nature & adventure",
    goodFor: "Forest landscapes, biodiversity, nature",
    description: "The Cardamom Mountains are a large forested region in southwest Cambodia. The landscape is known for its green mountains, rich natural environment and important biodiversity. It is a place to learn about Cambodia's forest ecosystems and the value of conservation.",
    short: "Explore a vast forest landscape rich in natural beauty.",
    activities: ["Appreciate forest landscapes", "Learn about local biodiversity", "Explore nature with a responsible guide", "Discover conservation stories"],
    tips: "Natural areas require care and preparation. Follow park and guide instructions, stay on permitted routes and avoid disturbing wildlife or removing plants.",
    image: "https://i0.wp.com/ictnews.org/wp-content/uploads/2025/09/Cardamom-Forest-Protection-Program-1.webp?fit=1200%2C667&quality=80&ssl=1",
    alt: "Dense green forest in the Cardamom Mountains",
    keywords: "rainforest forest mountain wildlife biodiversity eco nature trekking conservation",
  },
  {
    slug: "battambang",
    name: "Battambang",
    province: "Battambang",
    location: "Battambang Province, Cambodia",
    categories: ["Cultural", "Natural", "Adventure"],
    categoryLabel: "Culture & countryside",
    goodFor: "Countryside, local culture, landscapes",
    description: "Battambang brings together a welcoming town atmosphere, rural scenery and cultural heritage. The surrounding countryside features green fields and striking limestone hills, giving visitors a chance to discover a quieter side of Cambodia.",
    short: "Discover countryside views, local culture and a slower pace.",
    activities: ["Explore the town and its heritage", "Enjoy countryside views", "Visit local cultural attractions", "Photograph the limestone landscape"],
    tips: "Be considerate when visiting villages and cultural sites. Ask permission before photographing people and follow local guidance at visitor attractions.",
    image: "https://www.greeneratravel.com/userfiles/thumbs/620x400-sampov.jpg",
    alt: "Green countryside and limestone hill near Battambang",
    keywords: "countryside rice fields bamboo train village culture rural landscape mountain",
  },
  {
    slug: "preah-vihear",
    name: "Preah Vihear Temple",
    province: "Preah Vihear",
    location: "Preah Vihear Province, Cambodia",
    categories: ["Historical", "Cultural", "Natural"],
    categoryLabel: "History & heritage",
    goodFor: "Khmer architecture, history, scenery",
    description: "Preah Vihear Temple is a historic Khmer temple complex set in a dramatic highland landscape in northern Cambodia. Its architectural layout and setting make it an important destination for visitors interested in history, heritage and Cambodia's landscapes.",
    short: "Explore an important Khmer temple in a dramatic landscape.",
    activities: ["Explore the temple complex", "Observe Khmer architectural details", "Learn about the site's history", "Enjoy views of the surrounding landscape"],
    tips: "Check current visitor guidance and access information before travelling. Treat the heritage site with care, stay in permitted areas and dress respectfully.",
    image: "https://napv.gov.kh/uploads/images/Gallery/Archaeological%20Site/Preah%20Vihear%20Gallery/gopura1/DJI_0931.JPG",
    alt: "Preah Vihear temple complex surrounded by forest",
    keywords: "temple historical heritage khmer architecture mountain cliff forest ancient",
  },
];

function normalizeText(value) {
  return String(value || "")
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function createDestinationCard(place, index) {
  const categories = place.categories.join(" ");
  const searchText = normalizeText(`${place.name} ${place.province} ${place.categoryLabel} ${place.description} ${place.keywords}`);
  return `
    <article class="destination-card" data-categories="${categories}" data-location="${place.province}" data-search="${searchText}">
      <a class="card-image-link" href="destination.html?place=${encodeURIComponent(place.slug)}" aria-label="Explore ${place.name}">
        <img src="${place.image}" alt="${place.alt}" loading="lazy">
        <span class="card-number">${String(index + 1).padStart(2, "0")} / ${String(destinations.length).padStart(2, "0")}</span>
        <span class="card-arrow" aria-hidden="true">↗</span>
      </a>
      <div class="card-info">
        <div class="card-meta"><span>${place.province}</span><span>${place.categoryLabel}</span></div>
        <h3><a href="destination.html?place=${encodeURIComponent(place.slug)}">${place.name}</a></h3>
        <p>${place.short}</p>
      </div>
    </article>`;
}

function initDestinationListing() {
  const grid = document.getElementById("destination-grid");
  if (!grid) return;

  const searchInput = document.getElementById("destination-search");
  const categorySelect = document.getElementById("category-filter");
  const locationSelect = document.getElementById("location-filter");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");
  const clearButton = document.getElementById("clear-filters");
  const emptyClearButton = document.getElementById("empty-clear");

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q") || "";
  const initialCategory = params.get("category") || "all";
  const initialLocation = params.get("location") || "all";

  searchInput.value = initialQuery;
  if ([...categorySelect.options].some((option) => option.value === initialCategory)) {
    categorySelect.value = initialCategory;
  }
  if ([...locationSelect.options].some((option) => option.value === initialLocation)) {
    locationSelect.value = initialLocation;
  }

  function render() {
    const query = normalizeText(searchInput.value);
    const category = categorySelect.value;
    const location = locationSelect.value;

    const filtered = destinations.filter((place) => {
      const text = normalizeText(`${place.name} ${place.province} ${place.categoryLabel} ${place.description} ${place.keywords}`);
      const matchesQuery = !query || text.includes(query);
      const matchesCategory = category === "all" || place.categories.includes(category);
      const matchesLocation = location === "all" || place.province === location;
      return matchesQuery && matchesCategory && matchesLocation;
    });

    grid.innerHTML = filtered.map((place) => createDestinationCard(place, destinations.indexOf(place))).join("");
    resultsCount.textContent = `Showing ${filtered.length} of ${destinations.length} destinations`;
    emptyState.hidden = filtered.length !== 0;
    grid.hidden = filtered.length === 0;
  }

  [searchInput, categorySelect, locationSelect].forEach((control) => {
    control.addEventListener("input", render);
    control.addEventListener("change", render);
  });

  function clearFilters() {
    searchInput.value = "";
    categorySelect.value = "all";
    locationSelect.value = "all";
    render();
    searchInput.focus();
  }

  clearButton.addEventListener("click", clearFilters);
  emptyClearButton.addEventListener("click", clearFilters);
  render();
}

function initDestinationDetail() {
  const detail = document.getElementById("destination-detail");
  if (!detail) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("place") || "angkor-wat";
  const place = destinations.find((item) => item.slug === slug);

  if (!place) {
    document.title = "Destination not found | Cambo-Go";
    document.getElementById("detail-title").textContent = "Destination not found";
    document.getElementById("detail-heading").textContent = "Let's find another place.";
    document.getElementById("detail-description").textContent = "This destination is not in the current Cambo-Go guide. Browse the destination list to discover another place in Cambodia.";
    document.getElementById("detail-location").textContent = "Cambodia";
    document.getElementById("detail-category").innerHTML = '<span class="eyebrow-line"></span> Destination guide';
    document.getElementById("detail-activities").innerHTML = '<a class="text-link" href="destinations.html">Browse all destinations →</a>';
    document.getElementById("detail-tips").textContent = "Choose a destination from the Cambo-Go directory to view its guide.";
    document.querySelector(".detail-aside").hidden = true;
    document.getElementById("detail-image").hidden = true;
    document.getElementById("breadcrumb-name").textContent = "Not found";
    return;
  }

  document.title = `${place.name} | Cambo-Go`;
  document.getElementById("detail-image").src = place.image;
  document.getElementById("detail-image").alt = place.alt;
  document.getElementById("detail-category").innerHTML = `<span class="eyebrow-line"></span> ${place.categoryLabel}`;
  document.getElementById("detail-title").textContent = place.name;
  document.getElementById("detail-heading").textContent = `Discover ${place.name}.`;
  document.getElementById("detail-location").textContent = place.location;
  document.getElementById("detail-description").textContent = place.description;
  document.getElementById("detail-tips").textContent = place.tips;
  document.getElementById("breadcrumb-name").textContent = place.name;
  document.getElementById("snapshot-location").textContent = place.province;
  document.getElementById("snapshot-category").textContent = place.categoryLabel;
  document.getElementById("snapshot-goodfor").textContent = place.goodFor;
  document.getElementById("detail-activities").innerHTML = place.activities
    .map((activity) => `<div class="activity-item"><span aria-hidden="true">✳</span>${activity}</div>`)
    .join("");
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.textContent = "Your form passed the required-field checks. This demo does not send or store messages; connect a backend to receive real inquiries.";
    status.classList.add("success");
  });
}

function initSite() {
  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
  initDestinationListing();
  initDestinationDetail();
  initContactForm();
}

document.addEventListener("DOMContentLoaded", initSite);
