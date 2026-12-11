/**
 * Complete Africa-First Country Catalog for CultureCoach.
 * Includes ALL 54 sovereign African nations prioritized first,
 * followed by 30 major countries across the rest of the world (84 total).
 *
 * Each entry includes verified Wikidata QID, ISO 3166-1 alpha-2 code (for
 * Radio Browser & World Bank APIs), English & French names (for bilingual search
 * and Wikipedia EN/FR cultural essays), region/subregion, flag emoji, and teaser.
 */

export const COUNTRIES_DATA = [
  // =========================================================================
  // AFRICA — PRIORITY CATALOG (ALL 54 SOVEREIGN AFRICAN COUNTRIES)
  // =========================================================================
  {
    name: "Algeria",
    frName: "Algérie",
    qid: "Q262",
    iso2: "DZ",
    region: "Africa",
    subregion: "North Africa",
    emoji: "🇩🇿",
    teaser: "Amazigh & Maghrebi heritage, Casbah of Algiers, Raï music & Tassili n'Ajjer"
  },
  {
    name: "Angola",
    frName: "Angola",
    qid: "Q916",
    iso2: "AO",
    region: "Africa",
    subregion: "Central Africa",
    emoji: "🇦🇴",
    teaser: "Semba & Kizomba rhythms, Mbanza-Kongo kingdom legacy & Atlantic coast"
  },
  {
    name: "Benin",
    frName: "Bénin",
    qid: "Q962",
    iso2: "BJ",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇧🇯",
    teaser: "Royal Palaces of Abomey, cradle of Vodun spirituality & Ganvié stilt village"
  },
  {
    name: "Botswana",
    frName: "Botswana",
    qid: "Q963",
    iso2: "BW",
    region: "Africa",
    subregion: "Southern Africa",
    emoji: "🇧🇼",
    teaser: "Okavango Delta, Tsodilo rock art & Tswana basket-weaving traditions"
  },
  {
    name: "Burkina Faso",
    frName: "Burkina Faso",
    qid: "Q965",
    iso2: "BF",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇧🇫",
    teaser: "FESPACO African cinema capital, Tiébélé painted houses & Mossi masks"
  },
  {
    name: "Burundi",
    frName: "Burundi",
    qid: "Q967",
    iso2: "BI",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇧🇮",
    teaser: "Royal Drummers of Gishora (UNESCO), Lake Tanganyika & highland poetry"
  },
  {
    name: "Cameroon",
    frName: "Cameroun",
    qid: "Q1009",
    iso2: "CM",
    region: "Africa",
    subregion: "Central Africa",
    emoji: "🇨🇲",
    teaser: "'Africa in Miniature' — 250+ languages, Makossa & Bikutsi music, Bamoun art"
  },
  {
    name: "Cape Verde",
    frName: "Cap-Vert",
    qid: "Q1011",
    iso2: "CV",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇨🇻",
    teaser: "Morna music of Cesária Évora, Creole archipelago culture & Cidade Velha"
  },
  {
    name: "Central African Republic",
    frName: "République centrafricaine",
    qid: "Q929",
    iso2: "CF",
    region: "Africa",
    subregion: "Central Africa",
    emoji: "🇨🇫",
    teaser: "Aka polyphonic singing (UNESCO), Sango language & Dzanga-Sangha rainforest"
  },
  {
    name: "Chad",
    frName: "Tchad",
    qid: "Q657",
    iso2: "TD",
    region: "Africa",
    subregion: "Central Africa",
    emoji: "🇹🇩",
    teaser: "Ennedi Massif rock art, Lakes of Ounianga & Saharan-Sahelian crossroads"
  },
  {
    name: "Comoros",
    frName: "Comores",
    qid: "Q970",
    iso2: "KM",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇰🇲",
    teaser: "Perfume Islands of ylang-ylang, Swahili-Arab medinas & volcanic peaks"
  },
  {
    name: "Democratic Republic of the Congo",
    frName: "République démocratique du Congo",
    qid: "Q974",
    iso2: "CD",
    region: "Africa",
    subregion: "Central Africa",
    emoji: "🇨🇩",
    teaser: "Congolese Rumba (UNESCO), Kuba textiles, Virunga & Congo Basin heritage"
  },
  {
    name: "Djibouti",
    frName: "Djibouti",
    qid: "Q977",
    iso2: "DJ",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇩🇯",
    teaser: "Afar & Somali oral poetry, Lake Assal salt flats & Red Sea maritime routes"
  },
  {
    name: "Egypt",
    frName: "Égypte",
    qid: "Q79",
    iso2: "EG",
    region: "Africa",
    subregion: "North Africa",
    emoji: "🇪🇬",
    teaser: "Nile civilization, Pyramids of Giza, Nubian heritage & classical Arabic arts"
  },
  {
    name: "Equatorial Guinea",
    frName: "Guinée équatoriale",
    qid: "Q983",
    iso2: "GQ",
    region: "Africa",
    subregion: "Central Africa",
    emoji: "🇬🇶",
    teaser: "Fang & Bubi traditions, Bioko island rainforests & Afro-Hispanic heritage"
  },
  {
    name: "Eritrea",
    frName: "Érythrée",
    qid: "Q986",
    iso2: "ER",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇪🇷",
    teaser: "Asmara modernist architecture (UNESCO), coffee ceremonies & Red Sea coasts"
  },
  {
    name: "Eswatini",
    frName: "Eswatini",
    qid: "Q1050",
    iso2: "SZ",
    region: "Africa",
    subregion: "Southern Africa",
    emoji: "🇸🇿",
    teaser: "Umhlanga & Incwala royal ceremonies, Swazi beadwork & mountain reserves"
  },
  {
    name: "Ethiopia",
    frName: "Éthiopie",
    qid: "Q115",
    iso2: "ET",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇪🇹",
    teaser: "Lalibela rock-hewn churches, Ge'ez script, birthplace of coffee & Ethio-jazz"
  },
  {
    name: "Gabon",
    frName: "Gabon",
    qid: "Q1000",
    iso2: "GA",
    region: "Africa",
    subregion: "Central Africa",
    emoji: "🇬🇦",
    teaser: "Bwiti harp music, Fang & Punu ceremonial masks & Lopé rainforest heritage"
  },
  {
    name: "Ghana",
    frName: "Ghana",
    qid: "Q117",
    iso2: "GH",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇬🇭",
    teaser: "Kente weaving, Adinkra symbols, Ashanti heritage & Highlife rhythms"
  },
  {
    name: "Guinea",
    frName: "Guinée",
    qid: "Q1006",
    iso2: "GN",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇬🇳",
    teaser: "Home of the djembe drum, Mandinka griot orchestras & Fouta Djallon highlands"
  },
  {
    name: "Guinea-Bissau",
    frName: "Guinée-Bissau",
    qid: "Q1007",
    iso2: "GW",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇬🇼",
    teaser: "Bijagós archipelago traditions, Gumbe music & vibrant Bissau Carnival"
  },
  {
    name: "Ivory Coast",
    frName: "Côte d'Ivoire",
    qid: "Q1008",
    iso2: "CI",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇨🇮",
    teaser: "Zouglou & Coupé-Décalé music, Zaouli dance (UNESCO) & Grand-Bassam"
  },
  {
    name: "Kenya",
    frName: "Kenya",
    qid: "Q114",
    iso2: "KE",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇰🇪",
    teaser: "Lamu Swahili old town, Maasai & Kikuyu heritage, Benga music & Rift Valley"
  },
  {
    name: "Lesotho",
    frName: "Lesotho",
    qid: "Q1013",
    iso2: "LS",
    region: "Africa",
    subregion: "Southern Africa",
    emoji: "🇱🇸",
    teaser: "Kingdom in the Sky, Basotho blankets, mokorotlo hats & Maloti mountains"
  },
  {
    name: "Liberia",
    frName: "Liberia",
    qid: "Q1014",
    iso2: "LR",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇱🇷",
    teaser: "Vai syllabary script, Dan ceremonial masks & historic Atlantic heritage"
  },
  {
    name: "Libya",
    frName: "Libye",
    qid: "Q1016",
    iso2: "LY",
    region: "Africa",
    subregion: "North Africa",
    emoji: "🇱🇾",
    teaser: "Leptis Magna, Ghadamès oasis town, Tadrart Acacus rock art & Tuareg poetry"
  },
  {
    name: "Madagascar",
    frName: "Madagascar",
    qid: "Q1019",
    iso2: "MG",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇲🇬",
    teaser: "Austronesian-African heritage, valiha zither music, Ambohimanga & baobabs"
  },
  {
    name: "Malawi",
    frName: "Malawi",
    qid: "Q1020",
    iso2: "MW",
    region: "Africa",
    subregion: "Southern Africa",
    emoji: "🇲🇼",
    teaser: "Warm Heart of Africa, Chongoni rock art, Gule Wamkulu dance & Lake Malawi"
  },
  {
    name: "Mali",
    frName: "Mali",
    qid: "Q912",
    iso2: "ML",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇲🇱",
    teaser: "Timbuktu manuscripts, Great Mosque of Djenné, Dogon cliffs & desert blues"
  },
  {
    name: "Mauritania",
    frName: "Mauritanie",
    qid: "Q1025",
    iso2: "MR",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇲🇷",
    teaser: "Ancient desert libraries of Chinguetti, Moorish poetry & Banc d'Arguin"
  },
  {
    name: "Mauritius",
    frName: "Maurice",
    qid: "Q1027",
    iso2: "MU",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇲🇺",
    teaser: "Sega music & dance (UNESCO), Le Morne cultural landscape & Creole fusion"
  },
  {
    name: "Morocco",
    frName: "Maroc",
    qid: "Q1028",
    iso2: "MA",
    region: "Africa",
    subregion: "North Africa",
    emoji: "🇲🇦",
    teaser: "Gnawa music, Fez & Marrakech medinas, Amazigh crafts & Atlas kasbahs"
  },
  {
    name: "Mozambique",
    frName: "Mozambique",
    qid: "Q1029",
    iso2: "MZ",
    region: "Africa",
    subregion: "Southern Africa",
    emoji: "🇲🇿",
    teaser: "Chopi timbila xylophones (UNESCO), Island of Mozambique & Makonde sculpture"
  },
  {
    name: "Namibia",
    frName: "Namibie",
    qid: "Q1030",
    iso2: "NA",
    region: "Africa",
    subregion: "Southern Africa",
    emoji: "🇳🇦",
    teaser: "Twyfelfontein rock engravings, Himba & San traditions & Namib Sand Sea"
  },
  {
    name: "Niger",
    frName: "Niger",
    qid: "Q1032",
    iso2: "NE",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇳🇪",
    teaser: "Historic Agadez mud-brick minaret, Wodaabe Gerewol festival & Tuareg silversmiths"
  },
  {
    name: "Nigeria",
    frName: "Nigeria",
    qid: "Q1033",
    iso2: "NG",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇳🇬",
    teaser: "500+ languages, Afrobeats & Nollywood, Benin bronzes & Osun-Osogbo grove"
  },
  {
    name: "Republic of the Congo",
    frName: "République du Congo",
    qid: "Q971",
    iso2: "CG",
    region: "Africa",
    subregion: "Central Africa",
    emoji: "🇨🇬",
    teaser: "Brazzaville rumba & La Sape elegance, Poto-Poto painting school & Odzala"
  },
  {
    name: "Rwanda",
    frName: "Rwanda",
    qid: "Q1037",
    iso2: "RW",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇷🇼",
    teaser: "Land of a Thousand Hills, Intore warrior dance, Imigongo geometric art"
  },
  {
    name: "São Tomé and Príncipe",
    frName: "Sao Tomé-et-Principe",
    qid: "Q1039",
    iso2: "ST",
    region: "Africa",
    subregion: "Central Africa",
    emoji: "🇸🇹",
    teaser: "Tchiloli Renaissance theater, Ússua dance, cacao islands & volcanic spires"
  },
  {
    name: "Senegal",
    frName: "Sénégal",
    qid: "Q1041",
    iso2: "SN",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇸🇳",
    teaser: "Teranga hospitality, kora & Mbalax music, Gorée Island, Saint-Louis & Thiéboudienne"
  },
  {
    name: "Seychelles",
    frName: "Seychelles",
    qid: "Q1042",
    iso2: "SC",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇸🇨",
    teaser: "Moutya drum dance (UNESCO), Vallée de Mai coco de mer & Seychellois Creole"
  },
  {
    name: "Sierra Leone",
    frName: "Sierra Leone",
    qid: "Q1044",
    iso2: "SL",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇸🇱",
    teaser: "Krio heritage, Bunce Island history, Sande wooden masks & Palm-wine music"
  },
  {
    name: "Somalia",
    frName: "Somalie",
    qid: "Q1045",
    iso2: "SO",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇸🇴",
    teaser: "Nation of Poets, Laas Geel Neolithic cave art & ancient Indian Ocean ports"
  },
  {
    name: "South Africa",
    frName: "Afrique du Sud",
    qid: "Q258",
    iso2: "ZA",
    region: "Africa",
    subregion: "Southern Africa",
    emoji: "🇿🇦",
    teaser: "12 official languages, Cradle of Humankind, Ndebele murals & Amapiano/Jazz"
  },
  {
    name: "South Sudan",
    frName: "Soudan du Sud",
    qid: "Q958",
    iso2: "SS",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇸🇸",
    teaser: "60+ Nilotic peoples, Dinka & Nuer songs, Sudd wetlands & pastoral heritage"
  },
  {
    name: "Sudan",
    frName: "Soudan",
    qid: "Q1049",
    iso2: "SD",
    region: "Africa",
    subregion: "North Africa",
    emoji: "🇸🇩",
    teaser: "Pyramids of Meroë & Kingdom of Kush, Nubian music & Nile confluence"
  },
  {
    name: "Tanzania",
    frName: "Tanzanie",
    qid: "Q924",
    iso2: "TZ",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇹🇿",
    teaser: "Stone Town of Zanzibar, Taarab music, Tingatinga painting & Serengeti"
  },
  {
    name: "The Gambia",
    frName: "Gambie",
    qid: "Q1005",
    iso2: "GM",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇬🇲",
    teaser: "Kunta Kinteh Island, Senegambian stone circles & master kora griots"
  },
  {
    name: "Togo",
    frName: "Togo",
    qid: "Q945",
    iso2: "TG",
    region: "Africa",
    subregion: "West Africa",
    emoji: "🇹🇬",
    teaser: "Koutammakou Batammariba earthen towers (UNESCO), Ewe kente & Nana Benz"
  },
  {
    name: "Tunisia",
    frName: "Tunisie",
    qid: "Q948",
    iso2: "TN",
    region: "Africa",
    subregion: "North Africa",
    emoji: "🇹🇳",
    teaser: "Ancient Carthage, Malouf Andalusian music, Kairouan & Amazigh ksour"
  },
  {
    name: "Uganda",
    frName: "Ouganda",
    qid: "Q1036",
    iso2: "UG",
    region: "Africa",
    subregion: "East Africa",
    emoji: "🇺🇬",
    teaser: "Pearl of Africa, Buganda barkcloth making (UNESCO), Kasubi Tombs & Ndere dance"
  },
  {
    name: "Zambia",
    frName: "Zambie",
    qid: "Q953",
    iso2: "ZM",
    region: "Africa",
    subregion: "Southern Africa",
    emoji: "🇿🇲",
    teaser: "Mosi-oa-Tunya (Victoria Falls), Kuomboka royal barge ceremony & Zamrock"
  },
  {
    name: "Zimbabwe",
    frName: "Zimbabwe",
    qid: "Q954",
    iso2: "ZW",
    region: "Africa",
    subregion: "Southern Africa",
    emoji: "🇿🇼",
    teaser: "Great Zimbabwe stone ruins, Shona stone sculpture & mbira thumb-piano music"
  },

  // =========================================================================
  // REST OF THE WORLD (30 MAJOR COUNTRIES)
  // =========================================================================
  {
    name: "France",
    frName: "France",
    qid: "Q142",
    iso2: "FR",
    region: "Europe",
    subregion: "Western Europe",
    emoji: "🇫🇷",
    teaser: "Art, gastronomy, philosophy & architectural heritage"
  },
  {
    name: "Japan",
    frName: "Japon",
    qid: "Q17",
    iso2: "JP",
    region: "Asia",
    subregion: "East Asia",
    emoji: "🇯🇵",
    teaser: "Ancient shrines, craftsmanship, literature & island traditions"
  },
  {
    name: "Brazil",
    frName: "Brésil",
    qid: "Q155",
    iso2: "BR",
    region: "Americas",
    subregion: "South America",
    emoji: "🇧🇷",
    teaser: "Afro-Brazilian roots, samba, capoeira & Amazonian biodiversity"
  },
  {
    name: "India",
    frName: "Inde",
    qid: "Q668",
    iso2: "IN",
    region: "Asia",
    subregion: "South Asia",
    emoji: "🇮🇳",
    teaser: "Millennia of philosophy, classical music, linguistic diversity & monuments"
  },
  {
    name: "Germany",
    frName: "Allemagne",
    qid: "Q183",
    iso2: "DE",
    region: "Europe",
    subregion: "Western Europe",
    emoji: "🇩🇪",
    teaser: "Classical music, medieval castles, Bauhaus & literary tradition"
  },
  {
    name: "Mexico",
    frName: "Mexique",
    qid: "Q96",
    iso2: "MX",
    region: "Americas",
    subregion: "North America",
    emoji: "🇲🇽",
    teaser: "Mesoamerican civilizations, muralism, mariachi & culinary heritage"
  },
  {
    name: "Australia",
    frName: "Australie",
    qid: "Q408",
    iso2: "AU",
    region: "Oceania",
    subregion: "Oceania",
    emoji: "🇦🇺",
    teaser: "65,000+ years of Indigenous Aboriginal heritage & unique ecosystems"
  },
  {
    name: "Canada",
    frName: "Canada",
    qid: "Q16",
    iso2: "CA",
    region: "Americas",
    subregion: "North America",
    emoji: "🇨🇦",
    teaser: "First Nations & Inuit heritage, bilingual tapestry & northern landscapes"
  },
  {
    name: "United States",
    frName: "États-Unis",
    qid: "Q30",
    iso2: "US",
    region: "Americas",
    subregion: "North America",
    emoji: "🇺🇸",
    teaser: "Jazz, blues, hip-hop, national parks & global cultural crossroads"
  },
  {
    name: "United Kingdom",
    frName: "Royaume-Uni",
    qid: "Q145",
    iso2: "GB",
    region: "Europe",
    subregion: "Northern Europe",
    emoji: "🇬🇧",
    teaser: "Four nations, literary legacy, Celtic roots & historic landmarks"
  },
  {
    name: "Italy",
    frName: "Italie",
    qid: "Q38",
    iso2: "IT",
    region: "Europe",
    subregion: "Southern Europe",
    emoji: "🇮🇹",
    teaser: "Roman antiquity, Renaissance art, opera & regional culinary traditions"
  },
  {
    name: "Spain",
    frName: "Espagne",
    qid: "Q29",
    iso2: "ES",
    region: "Europe",
    subregion: "Southern Europe",
    emoji: "🇪🇸",
    teaser: "Iberian languages, Moorish-Gothic architecture & flamenco"
  },
  {
    name: "China",
    frName: "Chine",
    qid: "Q148",
    iso2: "CN",
    region: "Asia",
    subregion: "East Asia",
    emoji: "🇨🇳",
    teaser: "Dynastic history, calligraphy, Silk Road heritage & regional cuisines"
  },
  {
    name: "South Korea",
    frName: "Corée du Sud",
    qid: "Q884",
    iso2: "KR",
    region: "Asia",
    subregion: "East Asia",
    emoji: "🇰🇷",
    teaser: "Joseon palaces, Hangul script, pansori & contemporary cultural wave"
  },
  {
    name: "Argentina",
    frName: "Argentine",
    qid: "Q414",
    iso2: "AR",
    region: "Americas",
    subregion: "South America",
    emoji: "🇦🇷",
    teaser: "Tango, Patagonian glaciers, gaucho folklore & literary cafés"
  },
  {
    name: "Peru",
    frName: "Pérou",
    qid: "Q419",
    iso2: "PE",
    region: "Americas",
    subregion: "South America",
    emoji: "🇵🇪",
    teaser: "Inca citadels, Quechua weaving & Andean-Pacific gastronomy"
  },
  {
    name: "Colombia",
    frName: "Colombie",
    qid: "Q739",
    iso2: "CO",
    region: "Americas",
    subregion: "South America",
    emoji: "🇨🇴",
    teaser: "Cumbia & Vallenato, coffee cultural landscape & magical realism"
  },
  {
    name: "Turkey",
    frName: "Turquie",
    qid: "Q43",
    iso2: "TR",
    region: "Asia",
    subregion: "Western Asia",
    emoji: "🇹🇷",
    teaser: "Anatolian crossroads bridging Byzantine, Ottoman & Silk Road worlds"
  },
  {
    name: "Greece",
    frName: "Grèce",
    qid: "Q41",
    iso2: "GR",
    region: "Europe",
    subregion: "Southern Europe",
    emoji: "🇬🇷",
    teaser: "Classical philosophy, Aegean islands, rebetiko & Byzantine monasteries"
  },
  {
    name: "Thailand",
    frName: "Thaïlande",
    qid: "Q869",
    iso2: "TH",
    region: "Asia",
    subregion: "Southeast Asia",
    emoji: "🇹🇭",
    teaser: "Buddhist temples, royal dance arts & vibrant street gastronomy"
  },
  {
    name: "Indonesia",
    frName: "Indonésie",
    qid: "Q252",
    iso2: "ID",
    region: "Asia",
    subregion: "Southeast Asia",
    emoji: "🇮🇩",
    teaser: "17,000 islands, batik, gamelan orchestras & Borobudur heritage"
  },
  {
    name: "Vietnam",
    frName: "Viêt Nam",
    qid: "Q881",
    iso2: "VN",
    region: "Asia",
    subregion: "Southeast Asia",
    emoji: "🇻🇳",
    teaser: "Imperial citadels, water puppetry, karst bays & poetic cuisine"
  },
  {
    name: "Saudi Arabia",
    frName: "Arabie saoudite",
    qid: "Q851",
    iso2: "SA",
    region: "Asia",
    subregion: "Western Asia",
    emoji: "🇸🇦",
    teaser: "Nabataean Hegra rock tombs, Arabian poetry & historic oasis towns"
  },
  {
    name: "Sweden",
    frName: "Suède",
    qid: "Q34",
    iso2: "SE",
    region: "Europe",
    subregion: "Northern Europe",
    emoji: "🇸🇪",
    teaser: "Nordic design, Sámi joik heritage & archipelago traditions"
  },
  {
    name: "Norway",
    frName: "Norvège",
    qid: "Q20",
    iso2: "NO",
    region: "Europe",
    subregion: "Northern Europe",
    emoji: "🇳🇴",
    teaser: "Fjords, medieval stave churches, Sámi culture & maritime sagas"
  },
  {
    name: "Netherlands",
    frName: "Pays-Bas",
    qid: "Q55",
    iso2: "NL",
    region: "Europe",
    subregion: "Western Europe",
    emoji: "🇳🇱",
    teaser: "Golden Age painting, canal heritage & historic trading ports"
  },
  {
    name: "Switzerland",
    frName: "Suisse",
    qid: "Q39",
    iso2: "CH",
    region: "Europe",
    subregion: "Western Europe",
    emoji: "🇨🇭",
    teaser: "Four national languages, Alpine cantons & horological craftsmanship"
  },
  {
    name: "Poland",
    frName: "Pologne",
    qid: "Q36",
    iso2: "PL",
    region: "Europe",
    subregion: "Eastern Europe",
    emoji: "🇵🇱",
    teaser: "Medieval market squares, Chopin, folk cut-outs & resilient heritage"
  },
  {
    name: "Portugal",
    frName: "Portugal",
    qid: "Q45",
    iso2: "PT",
    region: "Europe",
    subregion: "Southern Europe",
    emoji: "🇵🇹",
    teaser: "Azulejo tilework, Fado music & Atlantic maritime history"
  },
  {
    name: "New Zealand",
    frName: "Nouvelle-Zélande",
    qid: "Q664",
    iso2: "NZ",
    region: "Oceania",
    subregion: "Oceania",
    emoji: "🇳🇿",
    teaser: "Māori tikanga, Te Reo, haka & dramatic geothermal landscapes"
  }
];

/**
 * Static English Country Name -> Wikidata QID lookup dictionary (84 countries, all 54 African nations included).
 */
export const COUNTRY_QIDS = Object.fromEntries(
  COUNTRIES_DATA.map((c) => [c.name, c.qid])
);

/**
 * Reverse lookup map (QID -> Country Name) for resolving clickable neighbor tags.
 */
export const QID_TO_COUNTRY = Object.fromEntries(
  COUNTRIES_DATA.map((c) => [c.qid, c.name])
);

/**
 * Rich metadata map keyed by English country name.
 */
export const COUNTRY_META = Object.fromEntries(
  COUNTRIES_DATA.map((c) => [c.name, c])
);

export const COUNTRY_LIST = COUNTRIES_DATA;
export const AFRICAN_COUNTRIES = COUNTRIES_DATA.filter((c) => c.region === 'Africa');
export const WORLD_COUNTRIES = COUNTRIES_DATA.filter((c) => c.region !== 'Africa');

export const REGIONS = [
  'Africa',
  'All',
  'Americas',
  'Asia',
  'Europe',
  'Oceania',
];

export const AFRICAN_SUBREGIONS = [
  'All Africa',
  'West Africa',
  'East Africa',
  'Central Africa',
  'North Africa',
  'Southern Africa',
];
