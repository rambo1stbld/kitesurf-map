// === KITESURF SPOTS DATA ===
const spots = [
  {
    name: "Maui",
    country: "USA (Hawaii)",
    region: "Pacific",
    lat: 20.8984, lng: -156.5099,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Year-round",
    wind: "15–25 knots NE",
    water: "Waves & chop",
    description: "Hawaii's premier kite destination with 50km of beaches. The North Shore and Hookipa draw advanced riders for big wave sessions, while mellower spots suit beginners. Summer brings strong northeast trades; winter delivers epic swells at Jaws.",
    highlights: ["Big wave riding at Jaws in winter", "Year-round consistent trade winds", "World-class surf culture and nightlife"]
  },
  {
    name: "Cape Town",
    country: "South Africa",
    region: "Africa",
    lat: -33.9039, lng: 18.4017,
    levels: ["intermediate", "advanced"],
    season: "Nov – Feb",
    wind: "16–50 knots",
    water: "Big waves & chop",
    description: "Home to Red Bull King of the Air — the most extreme big air kite competition. Cape Town's Kite Beach, Dolphin Beach, and Big Bay deliver powerful winds and serious wave riding in a stunning mountain-meets-ocean setting.",
    highlights: ["Red Bull King of the Air venue", "Consistent 30+ knot winds", "Spectacular Table Mountain backdrop"]
  },
  {
    name: "Tarifa",
    country: "Spain",
    region: "Europe",
    lat: 36.0143, lng: -5.6044,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Apr – Nov",
    wind: "Strong Levante",
    water: "Choppy to flat",
    description: "Europe's kitesurfing capital sits at the Strait of Gibraltar, where winds funnel between continents. 10km of beach, 300+ sunny days, and a vibrant Spanish atmosphere make it an unmissable destination. The Levante wind is strongest July through October.",
    highlights: ["GKA Kite World Tour stop", "300+ days of sunshine", "View the African coastline from the beach"]
  },
  {
    name: "La Ventana",
    country: "Mexico",
    region: "Americas",
    lat: 24.0491, lng: -109.9946,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Nov – Mar",
    wind: "14–30 knots",
    water: "Flat turquoise",
    description: "A quiet fishing village on the Sea of Cortez that's become a kitesurfing mecca. Flat, turquoise water and reliable side-shore winds make it ideal for all levels. A new kite park lagoon has opened for beginners.",
    highlights: ["Flat calm turquoise water", "Uncrowded beaches and laid-back vibe", "Great for learning and progression"]
  },
  {
    name: "Cabarete",
    country: "Dominican Republic",
    region: "Caribbean",
    lat: 19.7583, lng: -70.4102,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Dec – Jul",
    wind: "14–30 knots",
    water: "Choppy, reef waves",
    description: "The action-sports capital of the Caribbean. Cabarete combines kitesurfing with surfing, SUP, and a legendary nightlife scene. December to April brings bigger swell, while June–July has the strongest winds.",
    highlights: ["Caribbean trade winds year-round", "Flatwater at La Boca for beginners", "Vibrant nightlife and beach culture"]
  },
  {
    name: "Jericoacoara",
    country: "Brazil",
    region: "Americas",
    lat: -2.7954, lng: -40.5137,
    levels: ["intermediate", "advanced"],
    season: "Jul – Dec",
    wind: "25–30+ knots",
    water: "Choppy, flat lagoons",
    description: "Remote paradise in northeast Brazil with some of the strongest and most reliable winds on Earth. Endless downwinders along the coast, stunning dune sunsets, and flat inland lagoons for freestyle make it a bucket-list destination.",
    highlights: ["Endless downwind routes along the coast", "Stunning sand dunes at sunset", "Strong consistent trade winds"]
  },
  {
    name: "Cumbuco",
    country: "Brazil",
    region: "Americas",
    lat: -3.6231, lng: -38.7286,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Jul – Dec",
    wind: "Cross-shore trades",
    water: "Lagoon & waves",
    description: "Northeast Brazil's GKA World Tour venue with cross-shore trade winds nearly year-round. A shallow lagoon in the south suits beginners, while the north end has sandbar waves for advanced riders. A true fishing village turned kite paradise.",
    highlights: ["GKA Kite World Tour venue", "Shallow beginners' lagoon", "Sand dunes and buggy excursions"]
  },
  {
    name: "Dakhla",
    country: "Morocco",
    region: "Africa",
    lat: 23.7248, lng: -15.9325,
    levels: ["beginner", "intermediate"],
    season: "Mar – Oct",
    wind: "15–25 knots",
    water: "Flat lagoon",
    description: "A world-class lagoon stretching over 40 kilometers of flat, shallow water in the Saharan coast of Morocco. The vast open space and consistent winds make it one of the best learning spots on Earth, plus a launching pad for desert adventures.",
    highlights: ["40km flat-water lagoon", "One of the best spots for beginners", "Saharan desert backdrop"]
  },
  {
    name: "Essaouira",
    country: "Morocco",
    region: "Africa",
    lat: 31.5085, lng: -9.7595,
    levels: ["beginner", "intermediate"],
    season: "Mar – Oct",
    wind: "Consistent",
    water: "Gentle waves",
    description: "A charming Moroccan fishing harbor with a gently sloping 4km beach protected by a small island. The consistent winds and approachable wave conditions make it perfect for intermediate riders. Nearby Sidi Kaouki offers bigger surf for the advanced.",
    highlights: ["Historic medina and Moroccan culture", "4km sheltered beach", "Easy access from Marrakech"]
  },
  {
    name: "Le Morne",
    country: "Mauritius",
    region: "Indian Ocean",
    lat: -20.4502, lng: 57.3166,
    levels: ["beginner", "intermediate", "advanced"],
    season: "May – Sep",
    wind: "15–35 knots",
    water: "Flat lagoon + waves",
    description: "Mauritius' iconic Le Morne peninsula offers a flat turquoise lagoon for beginners right next to world-class reef waves for experts — a rare combination. The dramatic mountain backdrop and honeymoon-level beauty make it unforgettable.",
    highlights: ["Flat lagoon and reef waves side by side", "Stunning Le Morne Brabant mountain", "Warm Indian Ocean waters"]
  },
  {
    name: "Kalpitiya",
    country: "Sri Lanka",
    region: "Asia",
    lat: 8.2318, lng: 79.7622,
    levels: ["beginner", "intermediate", "advanced"],
    season: "May – Sep",
    wind: "20–30 knots",
    water: "Flat lagoon",
    description: "Sri Lanka's kite capital features a shallow flat lagoon ideal for beginners and schools, with ocean-side waves for the advanced. Consistent 20-30 knot winds during the monsoon season and a growing kite community.",
    highlights: ["Shallow flat lagoon for learning", "Consistent 20–30 knot monsoon winds", "Affordable and unspoiled"]
  },
  {
    name: "Mui Ne",
    country: "Vietnam",
    region: "Asia",
    lat: 10.9425, lng: 108.2833,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Nov – Mar / May – Oct",
    wind: "12–40 knots",
    water: "Sandy beach break",
    description: "Asia's kitesurfing capital on the South China Sea. Palm-backed sandy beaches, affordable living, and almost year-round wind make it a global magnet. Gentle southerlies in summer, powerful northerlies in winter reaching 40 knots.",
    highlights: ["Asia's kitesurf capital", "Nearly year-round wind seasons", "Extremely affordable destination"]
  },
  {
    name: "Boracay",
    country: "Philippines",
    region: "Asia",
    lat: 11.9674, lng: 121.9248,
    levels: ["beginner", "intermediate"],
    season: "Nov – Apr",
    wind: "15–25 knots",
    water: "Flat to choppy",
    description: "Bulabog Beach on the eastern side of this famous island catches the northeast Amihan winds from November through April. Shallow, warm water and a vibrant kite school scene make it Southeast Asia's most social kite destination.",
    highlights: ["Warm shallow Bulabog Beach", "Vibrant island nightlife", "Easy access from Manila"]
  },
  {
    name: "Phuket",
    country: "Thailand",
    region: "Asia",
    lat: 7.8804, lng: 98.3923,
    levels: ["beginner", "intermediate"],
    season: "Dec – Feb / Jun – Sep",
    wind: "15–20 knots",
    water: "Flat, shallow",
    description: "Two seasons, two spots — Chalong Bay in winter's dry season offers sheltered flat water for beginners, while Nai Yang in the southwest monsoon brings stronger summer winds. Combine kiting with diving, Muay Thai, and Thai culture.",
    highlights: ["Two distinct seasonal spots", "Flat, beginner-friendly waters", "World-class Thai cuisine and culture"]
  },
  {
    name: "Sotavento",
    country: "Fuerteventura, Spain",
    region: "Europe",
    lat: 28.0606, lng: -14.2370,
    levels: ["beginner", "intermediate", "advanced"],
    season: "May – Sep",
    wind: "Strong & consistent",
    water: "Lagoon + ocean",
    description: "Fuerteventura's legendary 4km beach backed by a waist-deep lagoon is a GKA World Tour fixture. The lagoon provides flat water for all levels while the open ocean delivers waves. Corralejo in the north is another excellent beginner spot.",
    highlights: ["GKA Kite World Tour venue", "4km beach with flat lagoon", "Canary Islands year-round warmth"]
  },
  {
    name: "Sal",
    country: "Cape Verde",
    region: "Africa",
    lat: 16.7350, lng: -22.9341,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Oct – May",
    wind: "20 knots avg",
    water: "Flat + big waves",
    description: "A tiny island two hours south of the Canary Islands with reliable 20-knot winter winds and warm temperatures. Santa Maria offers three distinct areas: Kite Beach for medium waves, town beach for flat water, and Ponta Preta for world-class wave riding.",
    highlights: ["GKA Kite World Tour destination", "Three distinct riding zones", "Warm and reliable winter winds"]
  },
  {
    name: "Paracas",
    country: "Peru",
    region: "Americas",
    lat: -13.8351, lng: -76.2498,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Sep – May",
    wind: "Daily reliable",
    water: "Flat lagoon + waves",
    description: "Peru's kite gem with some of the most reliable daily winds anywhere on Earth. A huge flat-water lagoon at Santo Domingo Bay suits beginners, while Supay and Playon deliver powerful Pacific waves. The barren desert landscape is otherworldly.",
    highlights: ["Extremely reliable daily wind", "Huge flat-water lagoon", "Dramatic desert landscape"]
  },
  {
    name: "Isla Blanca",
    country: "Mexico",
    region: "Americas",
    lat: 21.3028, lng: -86.7891,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Nov – Jun",
    wind: "18–25 knots",
    water: "Butter-flat lagoon",
    description: "A spacious flat-water lagoon just outside Cancun — the perfect escape from the tourist crowds. November through April delivers the strongest winds (18-25 knots), and the lagoon works in all wind directions. Ocean side has waves for the advanced.",
    highlights: ["Massive flat-water lagoon", "Close to Cancun's amenities", "Works in all wind directions"]
  },
  {
    name: "Turks & Caicos",
    country: "Turks & Caicos Islands",
    region: "Caribbean",
    lat: 21.7746, lng: -72.1940,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Jan – Apr",
    wind: "10–25 knots",
    water: "Turquoise flat",
    description: "Providenciales' Long Bay offers shallow, turquoise, flat water that's warm year-round. The Caribbean trade winds are most consistent January through April. Uncrowded, pristine, and achingly beautiful — pure tropical luxury.",
    highlights: ["Warm turquoise shallow water", "Pristine and uncrowded beaches", "Caribbean luxury destination"]
  },
  {
    name: "Aruba",
    country: "Aruba",
    region: "Caribbean",
    lat: 12.4940, lng: -69.9687,
    levels: ["intermediate", "advanced"],
    season: "Jan – Aug",
    wind: "16–25 knots",
    water: "Choppy, 2m waves",
    description: "Boca Grandi on the windward side of Aruba offers some of the most consistent wind in the Caribbean — 97% probability during the season. Choppy conditions with waves up to 2 meters make it an intermediate to advanced playground.",
    highlights: ["97% wind probability in season", "Caribbean constant trade winds", "Snorkeling and hiking nearby"]
  },
  {
    name: "Lo Stagnone",
    country: "Sicily, Italy",
    region: "Europe",
    lat: 37.8709, lng: 12.4401,
    levels: ["beginner", "intermediate"],
    season: "May – Sep",
    wind: "15–25 knots",
    water: "Ultra-flat lagoon",
    description: "A 2,000-hectare flat, shallow lagoon on Sicily's western coast — one of Europe's best beginner spots. The expansive space means no crowding, and the knee-deep warm water is forgiving for learning kite control and new tricks.",
    highlights: ["2,000-hectare flat lagoon", "Warm Mediterranean water", "Ideal for beginners and progression"]
  },
  {
    name: "Leucate",
    country: "France",
    region: "Europe",
    lat: 42.9246, lng: 3.0390,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Apr – Oct",
    wind: "Tramontane winds",
    water: "Lagoon + sea",
    description: "Southern France's kite hotspot between the Mediterranean and a shallow étang (lagoon). The powerful Tramontane wind funnels through the valley reliably. The lagoon side is flat and forgiving; the sea side offers wave action.",
    highlights: ["Powerful reliable Tramontane wind", "Lagoon and sea riding options", "French Mediterranean lifestyle"]
  },
  {
    name: "Cape Hatteras",
    country: "USA",
    region: "Americas",
    lat: 35.2235, lng: -75.6358,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Apr – Oct",
    wind: "15–30 knots",
    water: "Shallow sound",
    description: "The Outer Banks of North Carolina feature the vast Pamlico Sound — waist-deep water stretching to the horizon. It's one of the best learning spots in the US, with thermal winds supplementing prevailing southwesterlies. The ocean side offers wave riding.",
    highlights: ["Vast shallow Pamlico Sound", "Top US beginner destination", "Ocean-side wave riding too"]
  },
  {
    name: "Isla Verde",
    country: "Puerto Rico",
    region: "Caribbean",
    lat: 18.4464, lng: -66.0009,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Jan – Jul",
    wind: "10–25 knots",
    water: "Choppy + reef waves",
    description: "Just east of San Juan, Isla Verde delivers Caribbean wind with easy US access. January–February brings waves and stronger winds; summer offers flat, steadier conditions. Combine kiting with the vibrant nightlife and bioluminescent bays.",
    highlights: ["Easy access from US mainland", "San Juan nightlife and culture", "Bioluminescent bay excursions"]
  },
  {
    name: "Zanzibar",
    country: "Tanzania",
    region: "Africa",
    lat: -6.1357, lng: 39.3621,
    levels: ["beginner", "intermediate"],
    season: "Jun – Sep / Dec – Feb",
    wind: "15–25 knots",
    water: "Flat lagoon",
    description: "Paje Beach on Zanzibar's east coast is one of Africa's most scenic kite spots. A shallow tidal lagoon creates flat-water conditions at low tide, while the reef protects from open ocean swell. Spice Island culture and pristine beaches complete the experience.",
    highlights: ["Stunning Paje Beach lagoon", "Shallow warm tidal waters", "Spice Island culture and history"]
  },
  {
    name: "Hamata",
    country: "Egypt",
    region: "Africa",
    lat: 24.3215, lng: 35.3897,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Mar – Oct",
    wind: "20–30 knots",
    water: "Flat lagoon",
    description: "Egypt's southernmost kite spot on the Red Sea offers crystal-clear water, a flat sand spit lagoon, and powerful thermal winds amplified by the desert. Uncrowded and remote, it's a pure kitesurfing experience with world-class conditions.",
    highlights: ["Crystal-clear Red Sea water", "Strong thermal desert winds", "Remote and uncrowded paradise"]
  },
  {
    name: "Hua Hin",
    country: "Thailand",
    region: "Asia",
    lat: 12.5684, lng: 99.9577,
    levels: ["beginner", "intermediate"],
    season: "Feb – May",
    wind: "12–20 knots",
    water: "Flat sandy",
    description: "Thailand's royal beach town hosts an emerging kite scene from February through May when southwesterly winds kick in. Wide, shallow sandy beach and gentle conditions make it great for beginners, with Bangkok just a few hours away.",
    highlights: ["Wide shallow beginner beach", "Close to Bangkok", "Authentic Thai coastal town"]
  },
  {
    name: "Perth",
    country: "Australia",
    region: "Oceania",
    lat: -31.9505, lng: 115.8605,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Oct – Mar",
    wind: "15–30 knots",
    water: "Ocean + lagoon",
    description: "The 'Fremantle Doctor' — a powerful afternoon sea breeze — makes Perth one of the world's most reliable kite destinations. Safety Bay offers flat water; the Indian Ocean coast delivers wave riding. Australian summer means warm water and long days.",
    highlights: ["Reliable 'Fremantle Doctor' sea breeze", "Safety Bay flat water", "Australian summer warmth"]
  },
  {
    name: "Sakalava Bay",
    country: "Madagascar",
    region: "Indian Ocean",
    lat: -12.2694, lng: 49.3753,
    levels: ["intermediate", "advanced"],
    season: "Apr – Nov",
    wind: "20–30 knots",
    water: "Choppy bay",
    description: "Remote bay in northern Madagascar delivering powerful, consistent trade winds from April through November. The strong winds and choppy conditions suit experienced riders. Surrounded by untouched nature and accessible only by dirt road — a true adventure.",
    highlights: ["Powerful consistent trade winds", "Remote and adventurous", "Untouched natural beauty"]
  },
  {
    name: "Limnos",
    country: "Greece",
    region: "Europe",
    lat: 39.9088, lng: 25.2305,
    levels: ["beginner", "intermediate", "advanced"],
    season: "Jun – Sep",
    wind: "15–30 knots Meltemi",
    water: "Flat + chop",
    description: "This Aegean island catches the powerful Meltemi wind that sweeps through the Greek islands each summer. Keros Beach offers flat water in the bay and chop in the open. Authentic Greek island life with none of the tourist crowds of Mykonos.",
    highlights: ["Powerful Meltemi summer winds", "Authentic uncrowded Greek island", "Flat water and open-sea options"]
  }
];

// === D3 MAP ===
const svg = d3.select('#mapSvg');
const container = svg.append('g');

// Projection — Mercator for familiarity, centered on prime meridian
const projection = d3.geoMercator()
  .scale(160)
  .center([15, 20])
  .translate([0, 0]); // will be set on resize

const path = d3.geoPath().projection(projection);

// Layers
const gGraticule = container.append('g').attr('class', 'graticule-layer');
const gLand = container.append('g').attr('class', 'land-layer');
const gSpots = container.append('g').attr('class', 'spots-layer');
const gLabels = container.append('g').attr('class', 'labels-layer');

// Graticule
const graticule = d3.geoGraticule().step([20, 20]);
gGraticule.append('path')
  .datum(graticule())
  .attr('class', 'graticule')
  .attr('d', path);

// Tooltip
const tooltip = document.getElementById('tooltip');

// State
let activeFilter = 'all';
let worldData = null;
let currentTransform = d3.zoomIdentity;
const windData = {}; // { spotName: { hourly: [...], current: {...} } }
const waterTempData = {}; // { spotName: number (°C) or null }

// === LOAD WORLD DATA ===
async function init() {
  try {
    worldData = await d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
  } catch (e) {
    console.error('Failed to load world data:', e);
    return;
  }

  const countries = topojson.feature(worldData, worldData.objects.countries);
  const borders = topojson.mesh(worldData, worldData.objects.countries, (a, b) => a !== b);

  gLand.selectAll('path.land')
    .data(countries.features)
    .enter().append('path')
    .attr('class', 'land')
    .attr('d', path);

  gLand.append('path')
    .datum(borders)
    .attr('class', 'country-border')
    .attr('d', path);

  renderSpots();
  setupZoom();
  handleResize();
  window.addEventListener('resize', handleResize);

  // Init Lucide icons
  lucide.createIcons();
  document.getElementById('spotCount').textContent = spots.length;

  // Fetch wind data for all spots
  fetchAllWindData();
}

// === RENDER SPOTS ===
function getLevelColor(levels) {
  const style = getComputedStyle(document.documentElement);
  if (levels.includes('advanced') && !levels.includes('beginner')) return style.getPropertyValue('--color-advanced').trim();
  if (levels.includes('beginner') && !levels.includes('advanced')) return style.getPropertyValue('--color-beginner').trim();
  return style.getPropertyValue('--color-accent').trim();
}

function renderSpots() {
  // Clear existing
  gSpots.selectAll('*').remove();
  gLabels.selectAll('*').remove();

  spots.forEach(spot => {
    const [x, y] = projection([spot.lng, spot.lat]);
    const color = getLevelColor(spot.levels);
    const visible = activeFilter === 'all' || spot.levels.includes(activeFilter);

    // Pulse ring
    gSpots.append('circle')
      .attr('class', 'spot-pulse')
      .attr('cx', x).attr('cy', y)
      .attr('r', 12)
      .attr('fill', color)
      .attr('opacity', visible ? 0.35 : 0)
      .attr('data-spot', spot.name);

    // Dot
    gSpots.append('circle')
      .attr('class', 'spot-dot')
      .attr('cx', x).attr('cy', y)
      .attr('r', 4.5)
      .attr('fill', color)
      .attr('stroke', 'var(--color-bg)')
      .attr('stroke-width', 1.5)
      .attr('opacity', visible ? 1 : 0)
      .attr('pointer-events', visible ? 'all' : 'none')
      .attr('data-spot', spot.name)
      .on('mouseenter', function (event) {
        if (this.getAttribute('opacity') == 0) return;
        d3.select(this).transition().duration(120).attr('r', 7);
        showTooltip(event, spot);
      })
      .on('mousemove', (event) => moveTooltip(event))
      .on('mouseleave', function () {
        d3.select(this).transition().duration(120).attr('r', 4.5);
        hideTooltip();
      })
      .on('click', () => openPanel(spot.name));

    // Label (only visible at certain zoom levels)
    gLabels.append('text')
      .attr('class', 'spot-label')
      .attr('x', x).attr('y', y)
      .attr('dx', 8).attr('dy', 3)
      .text(spot.name)
      .attr('fill', 'var(--color-text)')
      .attr('font-family', 'var(--font-body)')
      .attr('font-size', '10px')
      .attr('font-weight', '500')
      .attr('opacity', 0) // hidden by default, shown on zoom
      .attr('pointer-events', 'none')
      .attr('data-spot', spot.name);
  });
}

// === TOOLTIP ===
function showTooltip(event, spot) {
  const levelDots = spot.levels.map(l => {
    const colors = { beginner: 'var(--color-beginner)', intermediate: 'var(--color-intermediate)', advanced: 'var(--color-advanced)' };
    return `<span style="color:${colors[l]}">●</span> ${l[0].toUpperCase() + l.slice(1)}`;
  }).join(' &nbsp;');

  const wd = windData[spot.name];
  const windLine = wd
    ? `<div class="tooltip-wind"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>${wd.current.speed} kn ${directionLabel(wd.current.direction)} · gusts ${wd.current.gust} kn</div>`
    : '';

  const wt = waterTempData[spot.name];
  const waterLine = wt != null
    ? `<div class="tooltip-water"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v6l3 3M12 22a8 8 0 0 0 8-8c0-4.42-8-12-8-12S4 9.58 4 14a8 8 0 0 0 8 8z"/></svg>${wt}°C water</div>`
    : '';

  tooltip.innerHTML = `
    <div class="tooltip-name">${spot.name}</div>
    <div class="tooltip-country">${spot.country}</div>
    <div class="tooltip-meta">${levelDots}</div>
    ${windLine}
    ${waterLine}
    <div class="tooltip-cta">Click for details</div>
  `;
  tooltip.classList.add('visible');
  moveTooltip(event);
}

function moveTooltip(event) {
  const pad = 16;
  const tw = tooltip.offsetWidth;
  const th = tooltip.offsetHeight;
  let tx = event.clientX + pad;
  let ty = event.clientY + pad;

  if (tx + tw > window.innerWidth - pad) tx = event.clientX - tw - pad;
  if (ty + th > window.innerHeight - pad) ty = event.clientY - th - pad;

  tooltip.style.left = tx + 'px';
  tooltip.style.top = ty + 'px';
}

function hideTooltip() {
  tooltip.classList.remove('visible');
}

// === ZOOM ===
function setupZoom() {
  const zoom = d3.zoom()
    .scaleExtent([1, 12])
    .on('zoom', (event) => {
      currentTransform = event.transform;
      container.attr('transform', event.transform);
      updateLabelsVisibility(event.transform.k);
      updateDotSizes(event.transform.k);
    });

  svg.call(zoom);

  // Zoom controls
  document.getElementById('zoomIn').addEventListener('click', () => {
    svg.transition().duration(300).call(zoom.scaleBy, 1.5);
  });
  document.getElementById('zoomOut').addEventListener('click', () => {
    svg.transition().duration(300).call(zoom.scaleBy, 0.67);
  });
  document.getElementById('zoomReset').addEventListener('click', () => {
    svg.transition().duration(500).call(zoom.transform, d3.zoomIdentity);
  });

  // Store zoom ref for flyTo
  svg.node().__zoom_ref = zoom;
}

function updateLabelsVisibility(k) {
  const visible = k > 2.5;
  // Counter-scale labels so they maintain constant visual size
  const scale = 1 / k;
  const offsetX = 10 / k;
  gLabels.selectAll('.spot-label').each(function () {
    const node = d3.select(this);
    const spotName = this.getAttribute('data-spot');
    const spot = spots.find(s => s.name === spotName);
    const isFiltered = spot && (activeFilter === 'all' || spot.levels.includes(activeFilter));
    node.attr('opacity', visible && isFiltered ? 0.9 : 0);
    // Apply counter-scale transform around the label's position
    const x = parseFloat(this.getAttribute('x'));
    const y = parseFloat(this.getAttribute('y'));
    node.attr('transform', `translate(${x},${y}) scale(${scale}) translate(${-x},${-y})`);
    node.attr('dx', 10 / k);
  });
}

function updateDotSizes(k) {
  // Scale dots inversely so they stay similar visual size
  const baseR = 4.5;
  const r = Math.max(2.5, baseR / Math.sqrt(k));
  gSpots.selectAll('.spot-dot').each(function () {
    if (this.getAttribute('opacity') != 0) {
      d3.select(this).attr('r', r);
    }
  });
  // Pulse
  const pulseR = Math.max(4, 12 / Math.sqrt(k));
  gSpots.selectAll('.spot-pulse').each(function () {
    if (parseFloat(this.getAttribute('opacity')) > 0) {
      d3.select(this).attr('r', pulseR);
    }
  });
}

// Fly to a spot
function flyTo(lng, lat) {
  const zoom = svg.node().__zoom_ref;
  if (!zoom) return;

  const w = svg.node().clientWidth || window.innerWidth;
  const h = svg.node().clientHeight || window.innerHeight;
  const [px, py] = projection([lng, lat]);
  const scale = 5;
  const translate = [w / 2 - px * scale, h / 2 - py * scale];

  svg.transition().duration(800).call(
    zoom.transform,
    d3.zoomIdentity.translate(translate[0], translate[1]).scale(scale)
  );
}

// === RESIZE ===
function handleResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;

  svg.attr('width', w).attr('height', h);
  projection.translate([w / 2, h / 2]);

  // Re-render paths
  gGraticule.select('path').attr('d', path);
  gLand.selectAll('path').attr('d', path);

  // Re-position spots
  spots.forEach(spot => {
    const [x, y] = projection([spot.lng, spot.lat]);
    gSpots.selectAll(`[data-spot="${spot.name}"]`)
      .attr('cx', x).attr('cy', y);
    gLabels.selectAll(`[data-spot="${spot.name}"]`)
      .attr('x', x + 8).attr('y', y + 3);
  });

  // Re-apply zoom transform
  if (currentTransform !== d3.zoomIdentity) {
    container.attr('transform', currentTransform);
  }
}

// === FILTERING ===
function filterSpots(level) {
  activeFilter = level;
  let visibleCount = 0;

  spots.forEach(spot => {
    const visible = level === 'all' || spot.levels.includes(level);
    if (visible) visibleCount++;

    gSpots.selectAll(`.spot-dot[data-spot="${spot.name}"]`)
      .transition().duration(300)
      .attr('opacity', visible ? 1 : 0)
      .attr('pointer-events', visible ? 'all' : 'none');

    gSpots.selectAll(`.spot-pulse[data-spot="${spot.name}"]`)
      .transition().duration(300)
      .attr('opacity', visible ? 0.4 : 0);

    gLabels.selectAll(`.spot-label[data-spot="${spot.name}"]`)
      .transition().duration(300)
      .attr('opacity', visible && currentTransform.k > 2.5 ? 0.85 : 0);
  });

  document.getElementById('spotCount').textContent = visibleCount;

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.level === level);
  });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => filterSpots(btn.dataset.level));
});

// === PANEL ===
const panel = document.getElementById('panel');
const panelContent = document.getElementById('panelContent');
const panelClose = document.getElementById('panelClose');

function openPanel(spotName) {
  const spot = spots.find(s => s.name === spotName);
  if (!spot) return;

  hideTooltip();

  const levelTags = spot.levels.map(l => {
    const icons = { beginner: 'smile', intermediate: 'zap', advanced: 'flame' };
    return `<span class="tag tag-${l}"><i data-lucide="${icons[l]}"></i>${l[0].toUpperCase() + l.slice(1)}</span>`;
  }).join('');

  const highlightItems = spot.highlights.map(h =>
    `<li><i data-lucide="check-circle-2"></i>${h}</li>`
  ).join('');

  const windForecastHTML = buildWindForecastHTML(spot);
  const wt = waterTempData[spot.name];
  const waterTempDisplay = wt != null ? `${wt}°C` : '—';
  const waterTempColor = wt != null ? waterTempColorFn(wt) : 'var(--color-accent)';

  panelContent.innerHTML = `
    <div class="spot-header">
      <div class="spot-region"><i data-lucide="map-pin"></i>${spot.region}</div>
      <h2 class="spot-name">${spot.name}</h2>
      <p class="spot-country">${spot.country}</p>
    </div>

    <div class="spot-tags">${levelTags}</div>

    ${windForecastHTML}

    <div class="info-grid">
      <div class="info-card">
        <div class="info-card-label">Season</div>
        <div class="info-card-value">${spot.season}</div>
      </div>
      <div class="info-card">
        <div class="info-card-label">Typical Wind</div>
        <div class="info-card-value">${spot.wind}</div>
      </div>
      <div class="info-card info-card-water">
        <div class="info-card-label">Water</div>
        <div class="info-card-value">${spot.water}</div>
        ${wt != null ? `<div class="info-card-temp" style="color:${waterTempColor}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/></svg>${wt}°C today</div>` : ''}
      </div>
      <div class="info-card">
        <div class="info-card-label">Coordinates</div>
        <div class="info-card-value">${spot.lat.toFixed(2)}\u00b0, ${spot.lng.toFixed(2)}\u00b0</div>
      </div>
    </div>

    <div class="spot-description">
      <h3>About</h3>
      <p>${spot.description}</p>
    </div>

    <div class="spot-description">
      <h3>Highlights</h3>
      <ul class="highlights">${highlightItems}</ul>
    </div>
  `;

  panel.classList.add('open');
  lucide.createIcons({ nodes: panelContent.querySelectorAll('[data-lucide]') });

  // Fly to spot
  flyTo(spot.lng, spot.lat);
}

window.openPanel = openPanel;

panelClose.addEventListener('click', () => panel.classList.remove('open'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') panel.classList.remove('open');
});

// Close panel when clicking on the map (but not on a spot dot)
svg.on('click', (event) => {
  if (!event.target.classList.contains('spot-dot')) {
    if (panel.classList.contains('open')) {
      panel.classList.remove('open');
    }
  }
});

// === THEME TOGGLE ===
(function () {
  const t = document.querySelector('[data-theme-toggle]');
  const r = document.documentElement;
  let d = r.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  r.setAttribute('data-theme', d);

  function updateIcon() {
    t.innerHTML = d === 'dark'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    t.setAttribute('aria-label', 'Switch to ' + (d === 'dark' ? 'light' : 'dark') + ' mode');
  }

  updateIcon();

  t.addEventListener('click', () => {
    d = d === 'dark' ? 'light' : 'dark';
    r.setAttribute('data-theme', d);
    updateIcon();
    // Re-render spots with updated CSS colors
    renderSpots();
    updateDotSizes(currentTransform.k);
    updateLabelsVisibility(currentTransform.k);
  });
})();

// === WIND FORECAST ===
function directionLabel(deg) {
  const dirs = ['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW'];
  return dirs[Math.round(deg / 22.5) % 16];
}

function windColor(kn) {
  if (kn < 8) return 'var(--color-text-faint)';
  if (kn < 15) return 'var(--color-beginner)';
  if (kn < 25) return 'var(--color-accent)';
  if (kn < 35) return 'var(--color-intermediate)';
  return 'var(--color-advanced)';
}

function waterTempColorFn(temp) {
  if (temp < 15) return 'var(--color-water-cold)';
  if (temp < 20) return 'var(--color-water-cool)';
  if (temp < 25) return 'var(--color-water-warm)';
  return 'var(--color-water-hot)';
}

function windColorHex(kn, isDark) {
  if (kn < 8) return isDark ? '#486878' : '#a0b4c0';
  if (kn < 15) return isDark ? '#34d399' : '#10b981';
  if (kn < 25) return isDark ? '#22d3ee' : '#0891b2';
  if (kn < 35) return isDark ? '#fbbf24' : '#f59e0b';
  return isDark ? '#f87171' : '#ef4444';
}

async function fetchWindForSpot(spot) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lng}&hourly=wind_speed_10m,wind_direction_10m,wind_gusts_10m&wind_speed_unit=kn&forecast_days=1&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    const hours = data.hourly.time.map(t => {
      const d = new Date(t);
      return d.getHours();
    });
    const speeds = data.hourly.wind_speed_10m;
    const dirs = data.hourly.wind_direction_10m;
    const gusts = data.hourly.wind_gusts_10m;

    // Find current hour in local time
    const nowLocal = new Date();
    const utcOffsetMs = data.utc_offset_seconds * 1000;
    const localNow = new Date(nowLocal.getTime() + nowLocal.getTimezoneOffset() * 60000 + utcOffsetMs);
    const currentHour = localNow.getHours();
    const currentIdx = hours.indexOf(currentHour);
    const ci = currentIdx >= 0 ? currentIdx : 12; // fallback to noon

    const hourly = hours.map((h, i) => ({
      hour: h,
      speed: Math.round(speeds[i]),
      direction: dirs[i],
      gust: Math.round(gusts[i])
    }));

    const maxSpeed = Math.max(...speeds);
    const maxGust = Math.max(...gusts);
    const avgSpeed = Math.round(speeds.reduce((a, b) => a + b, 0) / speeds.length);

    windData[spot.name] = {
      hourly,
      current: hourly[ci] || hourly[12],
      max: Math.round(maxSpeed),
      maxGust: Math.round(maxGust),
      avg: avgSpeed,
      timezone: data.timezone_abbreviation || ''
    };
  } catch (e) {
    console.warn(`Wind data failed for ${spot.name}:`, e.message);
    windData[spot.name] = null;
  }
}

async function fetchWaterTempForSpot(spot) {
  try {
    const url = `https://marine-api.open-meteo.com/v1/marine?latitude=${spot.lat}&longitude=${spot.lng}&daily=sea_surface_temperature_max&forecast_days=1&timezone=auto`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const temp = data.daily?.sea_surface_temperature_max?.[0];
    waterTempData[spot.name] = (temp != null && !isNaN(temp)) ? Math.round(temp * 10) / 10 : null;
  } catch (e) {
    console.warn(`Water temp failed for ${spot.name}:`, e.message);
    waterTempData[spot.name] = null;
  }
}

async function fetchAllWindData() {
  // Fetch wind + water temp in batches of 10
  const batchSize = 10;
  for (let i = 0; i < spots.length; i += batchSize) {
    const batch = spots.slice(i, i + batchSize);
    await Promise.all(batch.flatMap(s => [fetchWindForSpot(s), fetchWaterTempForSpot(s)]));
  }
  console.log('Wind data loaded for', Object.keys(windData).length, 'spots');
  console.log('Water temp loaded for', Object.values(waterTempData).filter(v => v != null).length, 'spots');
}

function buildWindForecastHTML(spot) {
  const wd = windData[spot.name];
  if (!wd) {
    return `
      <div class="wind-forecast">
        <h3>Today's Wind</h3>
        <div class="wind-loading">
          <div class="wind-loading-spinner"></div>
          Wind data unavailable
        </div>
      </div>
    `;
  }

  const maxBarSpeed = Math.max(40, wd.maxGust); // scale bars to at least 40kn

  const barsHTML = wd.hourly.map(h => {
    const barH = Math.max(2, (h.speed / maxBarSpeed) * 80);
    const gustH = Math.max(2, (h.gust / maxBarSpeed) * 80);
    const color = windColor(h.speed);
    const gustColor = 'var(--color-text-faint)';
    const arrow = `<span class="wind-bar-arrow" style="display:inline-block;transform:rotate(${h.direction + 180}deg)">↑</span>`;
    const label = h.hour.toString().padStart(2, '0');
    const isNow = h.hour === wd.current.hour;
    const highlight = isNow ? 'border-bottom: 2px solid var(--color-accent);' : '';

    return `
      <div class="wind-bar-col" style="${highlight}">
        <div class="wind-bar-value">${h.speed}</div>
        <div style="display:flex;align-items:flex-end;gap:1px;height:80px;">
          <div class="wind-bar" style="height:${barH}px;background:${color};opacity:0.85;"></div>
          <div class="wind-bar" style="height:${gustH}px;background:${gustColor};opacity:0.3;width:6px;"></div>
        </div>
        ${arrow}
        <div class="wind-bar-label">${label}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="wind-forecast">
      <h3>Today's Wind</h3>
      <div class="wind-forecast-subtitle">Hourly forecast in knots · ${wd.timezone} · via Open-Meteo</div>

      <div class="wind-summary">
        <div class="wind-summary-card">
          <div class="wind-summary-value">${wd.current.speed}<small style="font-size:0.6em;font-weight:400;"> kn</small></div>
          <div class="wind-summary-label">Now ${directionLabel(wd.current.direction)}</div>
        </div>
        <div class="wind-summary-card">
          <div class="wind-summary-value">${wd.max}<small style="font-size:0.6em;font-weight:400;"> kn</small></div>
          <div class="wind-summary-label">Peak</div>
        </div>
        <div class="wind-summary-card">
          <div class="wind-summary-value">${wd.maxGust}<small style="font-size:0.6em;font-weight:400;"> kn</small></div>
          <div class="wind-summary-label">Max Gust</div>
        </div>
        ${waterTempData[spot.name] != null ? `<div class="wind-summary-card water-temp-card">
          <div class="wind-summary-value" style="color:${waterTempColorFn(waterTempData[spot.name])}">${waterTempData[spot.name]}<small style="font-size:0.6em;font-weight:400;">°C</small></div>
          <div class="wind-summary-label">Sea Temp</div>
        </div>` : ''}
      </div>

      <div class="wind-chart">
        <div class="wind-bars">
          ${barsHTML}
        </div>
        <div class="wind-legend">
          <span class="wind-legend-item"><span class="wind-legend-dot" style="background:var(--color-accent)"></span> Wind</span>
          <span class="wind-legend-item"><span class="wind-legend-dot" style="background:var(--color-text-faint);opacity:0.4"></span> Gusts</span>
          <span class="wind-legend-item">↑ Direction from</span>
        </div>
      </div>
    </div>
  `;
}

function getWindBadgeText(spotName) {
  const wd = windData[spotName];
  if (!wd) return null;
  return `${wd.current.speed}kn`;
}

// === START ===
init();
