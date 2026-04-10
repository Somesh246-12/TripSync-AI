export const DESTINATIONS = {
  Relaxed: [
    { name: "Goa", state: "Goa", lat: 15.2993, lng: 74.124, img: "https://images.unsplash.com/photo-1587922546307-776227941871?w=800&q=80", tagline: "Sun, sand & serenity", weather: "9.2/10 – Sunny with gentle sea breeze" },
    { name: "Pondicherry", state: "Tamil Nadu", lat: 11.9416, lng: 79.8083, img: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80", tagline: "French riviera of India", weather: "8.5/10 – Mild coastal weather" }
  ],
  Adventurous: [
    { name: "Manali", state: "Himachal Pradesh", lat: 32.2432, lng: 77.1892, img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80", tagline: "Mountains calling, adventure awaits", weather: "7.8/10 – Cool, crisp mountain air" },
    { name: "Rishikesh", state: "Uttarakhand", lat: 30.0869, lng: 78.2676, img: "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?w=800&q=80", tagline: "Yoga, rapids & holy ghats", weather: "8.1/10 – Pleasant riverside climate" }
  ],
  Cultural: [
    { name: "Jaipur", state: "Rajasthan", lat: 26.9124, lng: 75.7873, img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80", tagline: "Pink City's royal heritage", weather: "8.0/10 – Warm & golden" },
    { name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lng: 82.9739, img: "https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=800&q=80", tagline: "Spiritual heart of India", weather: "7.5/10 – Misty mornings, warm afternoons" }
  ],
  Luxury: [
    { name: "Udaipur", state: "Rajasthan", lat: 24.5854, lng: 73.7125, img: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&q=80", tagline: "City of Lakes & Palaces", weather: "8.8/10 – Perfect lake breeze" }
  ],
  Budget: [
    { name: "Hampi", state: "Karnataka", lat: 15.3350, lng: 76.4600, img: "https://images.unsplash.com/photo-1590080875852-7a2f0b6c7895?w=800&q=80", tagline: "Ancient ruins & boulder landscapes", weather: "7.9/10 – Dry & sunny" }
  ]
};

export const ARTISAN_DATA = {
  Jaipur: [
    { id: "a1", name: "Kripal Kumbh Blue Pottery", craft: "Blue Pottery", artisan: "Gopal Kumawat", lat: 26.9260, lng: 75.8235, description: "200-year-old Persian-origin blue pottery, GI-tagged craft", img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80", story: "One of fewer than 30 families keeping this craft alive. Your visit directly supports their livelihood.", category: "Pottery", price: "₹350 workshop", amazon: "blue+pottery+jaipur" },
    { id: "a2", name: "Anokhi Block Print Studio", craft: "Hand Block Printing", artisan: "Ramesh Chippa", lat: 26.9415, lng: 75.7956, description: "Traditional Bagru hand-block fabric printing passed down 5 generations", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", story: "Ramesh uses natural indigo dyes. Each print takes 45 minutes by hand.", category: "Textile", price: "₹200 demo + fabric", amazon: "block+print+fabric+jaipur" },
    { id: "a3", name: "Johari Bazaar Gem Cutters", craft: "Gemstone Cutting", artisan: "Suresh Soni", lat: 26.9215, lng: 75.8236, description: "Jaipur is world's gem capital — watch stones cut and polished live", img: "https://images.unsplash.com/photo-1573408301185-9519c933a70f?w=400&q=80", story: "80% of world's coloured gemstones pass through Jaipur. Suresh's family has worked here for 3 generations.", category: "Jewellery", price: "Free viewing", amazon: "gemstone+jaipur+craft" }
  ],
  Goa: [
    { id: "a4", name: "Goa Cashew Factory", craft: "Cashew Processing", artisan: "Maria Fernandes", lat: 15.3990, lng: 73.9540, description: "Traditional Goan cashew roasting and feni distilling", img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=400&q=80", story: "Maria's family has run this cashew processing unit for 40 years, employing local women.", category: "Food Craft", price: "₹150 tasting", amazon: "goa+cashew+artisan" },
    { id: "a5", name: "Cuelim Pottery Village", craft: "Terracotta Pottery", artisan: "Joseph Mesquita", lat: 15.2832, lng: 74.0567, description: "Centuries-old Goan terracotta pottery tradition", img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80", story: "This village has been making pots since Portuguese rule. Joseph teaches the wheel to visitors.", category: "Pottery", price: "₹300 workshop", amazon: "terracotta+pottery+goa" }
  ],
  Manali: [
    { id: "a6", name: "Kullu Shawl Weavers Coop", craft: "Pashmina Weaving", artisan: "Devi Devi", lat: 32.1024, lng: 77.1098, description: "Hand-woven Kullu shawls on traditional wooden looms, GI-certified", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", story: "Devi weaves one shawl in 3 days. The cooperative supports 200 women weavers.", category: "Textile", price: "₹500–₹5000 shawls", amazon: "kullu+shawl+pashmina" },
    { id: "a7", name: "Tibetan Thangka Studio", craft: "Thangka Painting", artisan: "Tenzin Dorje", lat: 32.2412, lng: 77.1875, description: "Sacred Buddhist scroll paintings in mineral pigments", img: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400&q=80", story: "Tenzin trained for 7 years in Dharamsala. Each painting takes 2 months.", category: "Painting", price: "₹200 demo", amazon: "thangka+painting+manali" }
  ],
  Varanasi: [
    { id: "a8", name: "Banarasi Silk Loom House", craft: "Banarasi Silk Weaving", artisan: "Abdul Karim", lat: 25.3200, lng: 83.0100, description: "GI-tagged Banarasi silk sarees woven on 200-year-old pit looms", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", story: "One saree takes Abdul 15 days. His family has woven silk since the Mughal era.", category: "Textile", price: "₹500–₹50,000 sarees", amazon: "banarasi+silk+saree" }
  ],
  Udaipur: [
    { id: "a9", name: "Shilpgram Crafts Village", craft: "Multi-craft Hub", artisan: "Various Masters", lat: 24.5820, lng: 73.6750, description: "15 artisan families under one roof — miniature paintings, puppets, lacquerware", img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80", story: "Government-supported craft village preserving 15 dying crafts of Rajasthan.", category: "Multi-craft", price: "₹100 entry", amazon: "udaipur+crafts+rajasthan" }
  ],
  Hampi: [
    { id: "a10", name: "Hampi Coracle Makers", craft: "Coracle Weaving", artisan: "Raju Nayak", lat: 15.3367, lng: 76.4618, description: "Circular bamboo boats woven by hand — a 2000-year-old Vijayanagara tradition", img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80", story: "Raju makes 3 coracles a month. It takes 2 days to weave each one.", category: "Boat Craft", price: "₹100 ride + demo", amazon: "hampi+coracle+craft" }
  ],
  Rishikesh: [
    { id: "a11", name: "Garhwal Wool Craft Studio", craft: "Wool Weaving", artisan: "Sunita Rawat", lat: 30.0900, lng: 78.2700, description: "Mountain wool carpets and blankets in traditional Garhwali patterns", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", story: "Sunita revived this craft after it nearly died out in her village.", category: "Textile", price: "₹400 workshop", amazon: "garhwal+wool+craft" }
  ],
  Pondicherry: [
    { id: "a12", name: "Auroville Handicrafts", craft: "Eco Crafts", artisan: "Lakshmi Devi", lat: 12.0050, lng: 79.8150, description: "Handmade paper, natural dyes, eco products made by Auroville community", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", story: "Products sold here fund education for 300 underprivileged children.", category: "Eco Craft", price: "₹200–₹2000", amazon: "auroville+handicraft" }
  ]
};

export const ITINERARIES = {
  Jaipur: [
    { day: 1, theme: "Forts & First Impressions", activities: [
      { time: "7:30 AM", name: "Amber Fort Sunrise Walk", category: "Culture", duration: "2 hrs", cost: "₹200", lat: 26.9855, lng: 75.8513, description: "UNESCO-listed hilltop fort with Sheesh Mahal and panoramic valley views", why_selected: "Satisfies history interest + morning slow pace" },
      { time: "10:30 AM", name: "Kripal Kumbh Blue Pottery Workshop", category: "Artisan", duration: "1.5 hrs", cost: "₹350", lat: 26.9260, lng: 75.8235, description: "Live pottery demo, throw your own piece on wheel", why_selected: "Culture interest match + supports local economy", artisan_id: "a1" },
      { time: "1:00 PM", name: "Laxmi Misthan Bhandar", category: "Food", duration: "1 hr", cost: "₹300", lat: 26.9215, lng: 75.8237, description: "Legendary 1954 restaurant — veg thali & street food side by side", why_selected: "Satisfies both food preferences simultaneously" },
      { time: "3:00 PM", name: "Hawa Mahal + Johari Bazaar", category: "Culture", duration: "2 hrs", cost: "₹50 + shopping", lat: 26.9239, lng: 75.8267, description: "953-window palace + adjacent jewellery market walk", why_selected: "Architecture interest + afternoon shopping energy" },
      { time: "6:00 PM", name: "Chokhi Dhani Village Evening", category: "Culture", duration: "3 hrs", cost: "₹900", lat: 26.7680, lng: 75.8390, description: "Traditional Rajasthani dinner, folk dance, puppet show", why_selected: "Cultural immersion for the full group — nightlife in a heritage setting" }
    ]},
    { day: 2, theme: "Markets, Artisans & Royal Palaces", activities: [
      { time: "9:00 AM", name: "Anokhi Block Print Studio", category: "Artisan", duration: "1.5 hrs", cost: "₹200", lat: 26.9415, lng: 75.7956, description: "Traditional Bagru hand-block fabric printing", why_selected: "Craft + culture interest, slow morning pace", artisan_id: "a2" },
      { time: "11:00 AM", name: "City Palace Museum", category: "Culture", duration: "2 hrs", cost: "₹500", lat: 26.9258, lng: 75.8237, description: "Royal museum with Mubarak Mahal and armoury collections", why_selected: "Deep history interest — Maharajas' personal artefacts" },
      { time: "2:00 PM", name: "Albert Hall Museum", category: "Culture", duration: "1.5 hrs", cost: "₹150", lat: 26.9121, lng: 75.8190, description: "Oldest museum in Rajasthan, Egyptian mummy and miniature paintings", why_selected: "AI route optimized — 10 min from City Palace, saves 40 min travel" },
      { time: "4:30 PM", name: "Nahargarh Fort Sunset", category: "Adventure", duration: "2 hrs", cost: "₹100", lat: 26.9430, lng: 75.8161, description: "Hilltop fort with panoramic city view at golden hour", why_selected: "Adventure interest + moody sunset photography" },
      { time: "7:30 PM", name: "Tapri Rooftop Café", category: "Food", duration: "1.5 hrs", cost: "₹400", lat: 26.9124, lng: 75.8056, description: "Rooftop café with Jaipur city lights — chai, snacks, live music Fridays", why_selected: "Relaxed nightlife option satisfying all pace preferences" }
    ]},
    { day: 3, theme: "Stepwells, Crafts & Farewell", activities: [
      { time: "8:00 AM", name: "Panna Meena ka Kund", category: "Culture", duration: "1 hr", cost: "Free", lat: 26.9854, lng: 75.8476, description: "Stunning geometric stepwell — perfect symmetry for photos", why_selected: "Hidden gem — AI selected over tourist-crowded spots" },
      { time: "10:00 AM", name: "Johari Bazaar Gem Cutting Studio", category: "Artisan", duration: "1 hr", cost: "Free viewing", lat: 26.9215, lng: 75.8236, description: "Watch gemstones cut and polished live by master craftsmen", why_selected: "Culture + shopping interest overlap — unique experience", artisan_id: "a3" },
      { time: "12:00 PM", name: "Rawat Mishtan Bhandar", category: "Food", duration: "45 min", cost: "₹200", lat: 26.9200, lng: 75.8100, description: "Best pyaaz kachori in Jaipur — legendary street food lunch", why_selected: "Food interest + budget-friendly farewell meal" }
    ]}
  ],
  Goa: [
    { day: 1, theme: "Beaches & Breezes", activities: [
      { time: "8:00 AM", name: "Palolem Beach Morning Walk", category: "Relax", duration: "2 hrs", cost: "Free", lat: 15.0100, lng: 74.0232, description: "Crescent-shaped south Goa beach, calm waters, kayaking available", why_selected: "Relaxed pace + nature interest match" },
      { time: "11:00 AM", name: "Cuelim Pottery Village", category: "Artisan", duration: "1.5 hrs", cost: "₹300", lat: 15.2832, lng: 74.0567, description: "Centuries-old terracotta pottery demonstration", why_selected: "Culture interest + supports village artisans", artisan_id: "a5" },
      { time: "1:30 PM", name: "Fish Thali at Martin's Corner", category: "Food", duration: "1.5 hrs", cost: "₹600", lat: 15.2340, lng: 73.9876, description: "Legendary Goan restaurant, must-try prawn curry and bebinca", why_selected: "Food interest — authentic Goan cuisine experience" },
      { time: "4:00 PM", name: "Dudhsagar Falls Trek", category: "Adventure", duration: "4 hrs", cost: "₹800", lat: 15.3140, lng: 74.3147, description: "400ft waterfall trek through the jungle — spectacular", why_selected: "Adventurous mood + nature interest match" },
      { time: "8:00 PM", name: "Arambol Beach Drum Circle", category: "Nightlife", duration: "2 hrs", cost: "Free", lat: 15.6880, lng: 73.7057, description: "Nightly drumming circle on the beach, bonfires, travellers gathering", why_selected: "Nightlife interest + cultural experience" }
    ]},
    { day: 2, theme: "Old Goa & Artisan Coast", activities: [
      { time: "9:00 AM", name: "Basilica of Bom Jesus", category: "Culture", duration: "1.5 hrs", cost: "Free", lat: 15.5009, lng: 73.9116, description: "UNESCO World Heritage Church, St. Francis Xavier's relics", why_selected: "History + culture interest — 450-year-old basilica" },
      { time: "11:30 AM", name: "Goa Cashew Factory Tour", category: "Artisan", duration: "1.5 hrs", cost: "₹150", lat: 15.3990, lng: 73.9540, description: "Traditional cashew roasting, tasting and feni demo", why_selected: "Food + culture interest, supports local women workers", artisan_id: "a4" },
      { time: "2:00 PM", name: "Fontainhas Latin Quarter", category: "Culture", duration: "2 hrs", cost: "Free", lat: 15.4989, lng: 73.8319, description: "Colourful Portuguese neighbourhood, art galleries, heritage walk", why_selected: "Cultural history + photography interest" },
      { time: "5:00 PM", name: "Sunset Cruise on Mandovi", category: "Relax", duration: "2 hrs", cost: "₹500", lat: 15.4983, lng: 73.8308, description: "River cruise with cultural shows, Goan music and sunset views", why_selected: "Relaxed pace + nightlife combo — satisfies both preferences" }
    ]}
  ],
  Manali: [
    { day: 1, theme: "Peaks & Prayers", activities: [
      { time: "8:00 AM", name: "Rohtang Pass Drive", category: "Adventure", duration: "5 hrs", cost: "₹1500", lat: 32.3726, lng: 77.2502, description: "13,054 ft mountain pass — snow, glaciers and panoramic Himalayas", why_selected: "Adventurous mood + nature interest — main attraction" },
      { time: "2:00 PM", name: "Kullu Shawl Weavers Coop", category: "Artisan", duration: "1.5 hrs", cost: "₹500+", lat: 32.1024, lng: 77.1098, description: "Hand-woven Kullu shawls on traditional wooden looms", why_selected: "Culture + shopping interest — unique GI-tagged craft", artisan_id: "a6" },
      { time: "5:00 PM", name: "Hadimba Devi Temple", category: "Culture", duration: "1.5 hrs", cost: "Free", lat: 32.2380, lng: 77.1793, description: "800-year-old wooden temple in cedar forest — sacred and serene", why_selected: "Culture interest + peaceful after adventurous morning" },
      { time: "7:30 PM", name: "Mall Road Evening & Tibetan Food", category: "Food", duration: "2 hrs", cost: "₹400", lat: 32.2432, lng: 77.1892, description: "Thukpa, momos, apple wine — Manali's evening ritual", why_selected: "Food interest — authentic mountain cuisine" }
    ]},
    { day: 2, theme: "Monasteries & Mountain Crafts", activities: [
      { time: "9:00 AM", name: "Tibetan Thangka Studio", category: "Artisan", duration: "1.5 hrs", cost: "₹200", lat: 32.2412, lng: 77.1875, description: "Sacred Buddhist scroll paintings in mineral pigments", why_selected: "Culture + spiritual interest, unique craft experience", artisan_id: "a7" },
      { time: "11:00 AM", name: "Naggar Castle Trek", category: "Adventure", duration: "3 hrs", cost: "₹250", lat: 32.1021, lng: 77.1660, description: "Medieval castle converted to heritage hotel — trek through apple orchards", why_selected: "Adventure + history interest combination" },
      { time: "3:00 PM", name: "Solang Valley Activities", category: "Adventure", duration: "3 hrs", cost: "₹1000", lat: 32.3190, lng: 77.1559, description: "Paragliding, zorbing, ATV rides in mountain meadow", why_selected: "Adventurous mood — peak adrenaline activity" }
    ]}
  ]
};

export function generateItinerary(users) {
  const moodCounts = {};
  users.forEach(u => { moodCounts[u.mood] = (moodCounts[u.mood] || 0) + 1; });
  const dominantMood = Object.entries(moodCounts).sort((a,b)=>b[1]-a[1])[0][0];

  const destList = DESTINATIONS[dominantMood] || DESTINATIONS.Cultural;
  const destination = destList[0];

  const allInterests = users.flatMap(u => u.interests);
  const interestSet = [...new Set(allInterests)];

  const avgBudget = users.reduce((s,u)=>s+u.budget,0)/users.length;
  const budgets = users.map(u=>u.budget);
  const maxBudgetDiff = Math.max(...budgets) - Math.min(...budgets);
  const paces = users.map(u=>u.pace);
  const paceValues = { Slow:1, Moderate:2, Fast:3 };
  const paceNums = paces.map(p=>paceValues[p]||2);
  const avgPace = paceNums.reduce((s,v)=>s+v,0)/paceNums.length;
  const maxPaceDiff = Math.max(...paceNums) - Math.min(...paceNums);

  const interestOverlap = users.length > 1 ? (() => {
    const sets = users.map(u=>new Set(u.interests));
    const intersection = [...sets[0]].filter(i=>sets.every(s=>s.has(i)));
    return intersection.length / Math.max(...users.map(u=>u.interests.length));
  })() : 1;

  const scores = {
    food: Math.round(Math.min(100, 75 + interestOverlap * 25 + (allInterests.includes('Food') ? 15 : 0))),
    budget: Math.round(Math.max(40, 100 - (maxBudgetDiff / 500) * 30)),
    pace: Math.round(Math.max(50, 100 - maxPaceDiff * 20)),
    interests: Math.round(50 + interestOverlap * 50),
    overall: 0
  };
  scores.overall = Math.round((scores.food + scores.budget + scores.pace + scores.interests) / 4);

  const conflicts = [];
  const resolutions = [];

  if (maxPaceDiff >= 2) {
    const slowUser = users.find(u=>u.pace==='Slow')?.name || 'User 1';
    const fastUser = users.find(u=>u.pace==='Fast')?.name || 'User 2';
    conflicts.push({ type: 'Pace', description: `${slowUser} prefers slow pace vs ${fastUser} wants fast-paced days`, severity: 'high', icon: '🏃' });
    resolutions.push({ for: 'Pace', solution: 'Mornings are slow & immersive, afternoons are fast & activity-dense with optional splits' });
  } else if (maxPaceDiff === 1) {
    conflicts.push({ type: 'Pace', description: 'Minor pace difference between travelers', severity: 'low', icon: '🚶' });
    resolutions.push({ for: 'Pace', solution: 'Moderate-paced itinerary with flexible time buffers' });
  }

  if (maxBudgetDiff > 1000) {
    const lowUser = users.find(u=>u.budget===Math.min(...budgets))?.name;
    const highUser = users.find(u=>u.budget===Math.max(...budgets))?.name;
    conflicts.push({ type: 'Budget', description: `₹${Math.min(...budgets).toLocaleString()} (${lowUser}) vs ₹${Math.max(...budgets).toLocaleString()} (${highUser}) daily budget`, severity: 'high', icon: '💸' });
    resolutions.push({ for: 'Budget', solution: 'Free/low-cost options in AM, optional premium upgrades in PM clearly marked per person' });
  }

  const foodUsers = users.filter(u=>u.interests.includes('Food'));
  const cultureUsers = users.filter(u=>u.interests.includes('Culture'));
  if (foodUsers.length > 0 && cultureUsers.length > 0 && foodUsers.length !== users.length) {
    conflicts.push({ type: 'Interest', description: 'Food-focused vs culture-focused preferences', severity: 'medium', icon: '🎭' });
    resolutions.push({ for: 'Interest', solution: 'Artisan food markets bridge both interests — cultural venues with food experiences' });
  }

  const luxuryUsers = users.filter(u=>u.mood==='Luxury');
  const budgetUsers = users.filter(u=>u.mood==='Budget');
  if (luxuryUsers.length > 0 && budgetUsers.length > 0) {
    conflicts.push({ type: 'Mood', description: `Luxury expectations vs budget travel mindset`, severity: 'high', icon: '✨' });
    resolutions.push({ for: 'Mood', solution: 'Mid-range stays with luxury experiences only for key moments (one sunset dinner, one palace visit)' });
  }

  const itinerary = ITINERARIES[destination.name] || ITINERARIES.Jaipur;
  const artisans = ARTISAN_DATA[destination.name] || ARTISAN_DATA.Jaipur;

  const routeSavings = [
    `Swapped ${destination.name === 'Jaipur' ? 'City Palace' : 'Main Museum'} order — saves 35 mins travel`,
    `Clustered Day 1 AM spots within 2km radius — saves 40 mins total`,
    `Optimized lunch stop placement between morning and afternoon routes`
  ];

  const moodWeights = {};
  users.forEach(u => { moodWeights[u.mood] = ((moodWeights[u.mood]||0) + 1/users.length * 100); });

  const satisfactionPerUser = users.map(u => {
    let score = 60;
    const matchedInterests = u.interests.filter(i => interestSet.includes(i)).length;
    score += matchedInterests * 8;
    if (u.mood === dominantMood) score += 15;
    if (Math.abs(u.budget - avgBudget) < 500) score += 10;
    return { name: u.name, score: Math.min(95, Math.round(score)), avatar: u.name.slice(0,2).toUpperCase() };
  });

  return {
    destination,
    scores,
    conflicts,
    resolutions,
    itinerary,
    artisans,
    moodWeights,
    routeSavings,
    satisfactionPerUser,
    tripTheme: `${destination.tagline}`,
    totalDays: itinerary.length,
    totalActivities: itinerary.flatMap(d=>d.activities).length,
    estimatedCost: `₹${(avgBudget * itinerary.length).toLocaleString()}`,
    beforeProfiles: users.map(u=>({ name: u.name, interests: u.interests, mood: u.mood, pace: u.pace, budget: u.budget })),
    afterOptimization: `${itinerary.length}-day balanced itinerary respecting all ${users.length} travelers`
  };
}
