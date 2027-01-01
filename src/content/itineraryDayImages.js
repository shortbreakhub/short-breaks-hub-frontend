import {loadSubFolderImages} from "../utils/loadItineraryImage.js";

// Frontend presentation metadata; schedule content and hero images remain independent.
const images = {
    "4-days-berlin-where-history-refuses-to-stay-silent": {
        folder: "itineraries/germany/berlin",
        width: 1536,
        height: 1024,
        days: {
            1: {name: "berlin-day-1-brandenburg-gate", alt: {
                en: "Brandenburg Gate in Berlin",
                fr: "La porte de Brandebourg à Berlin"}},
            2: {name: "berlin-day-2-east-side-gallery", alt: {
                en: "East Side Gallery murals along the Berlin Wall",
                fr: "Les fresques de l’East Side Gallery le long du mur de Berlin"}},
            3: {name: "berlin-day-3-bode-museum", alt: {
                en: "Bode Museum on Berlin’s Museum Island",
                fr: "Le musée Bode sur l’île aux Musées de Berlin"}},
            4: {name: "berlin-day-4-neighbourhood-cafe", alt: {
                en: "A neighbourhood café showing everyday local life in Berlin",
                fr: "Un café de quartier au cœur de la vie quotidienne à Berlin"}},
        },
    },
    "4-days-sydney-light-water-and-open-living": {
        folder: "itineraries/australia/sydney",
        days: {
            1: {name: "day-1-sydney-opera-house-circular-quay", alt: {
                en: "Sydney Opera House beside the harbour at Circular Quay",
                fr: "L’Opéra de Sydney au bord du port à Circular Quay"}},
            2: {name: "day-2-sydney-harbour-bridge", alt: {
                en: "Sydney Harbour Bridge spanning the harbour",
                fr: "Le Harbour Bridge de Sydney au-dessus du port"}},
            3: {name: "day-3-bondi-to-coogee-coastal-walk", alt: {
                en: "Ocean cliffs and coastal path on the Bondi to Coogee walk",
                fr: "Falaises et sentier côtier de la promenade de Bondi à Coogee"}},
            4: {name: "day-4-circular-quay-harbour-farewell", alt: {
                en: "Waterfront cafés overlooking the harbour at Circular Quay in daylight",
                fr: "Cafés au bord de l’eau face au port de Circular Quay en journée"}},
        },
    },
    "4-days-vanuatu-fire-water-and-everyday-earth": {
        folder: "itineraries/vanuatu",
        days: {
            1: {name: "day-1-efate-island-coast", alt: {
                en: "Thatched bungalows above a turquoise reef lagoon on the Efate coast",
                fr: "Bungalows au toit de chaume au-dessus d’un lagon turquoise sur la côte d’Efate"}},
            2: {name: "day-2-efate-blue-lagoon", alt: {
                en: "Clear blue freshwater pool with a rope swing, surrounded by forest on Efate",
                fr: "Bassin d’eau douce bleu et limpide avec une balançoire de corde, entouré de forêt à Efate"}},
            3: {name: "day-3-mount-yasur-volcano", alt: {
                en: "Lava glowing inside the crater of Mount Yasur on Tanna at sunset",
                fr: "Lave incandescente dans le cratère du mont Yasur à Tanna au coucher du soleil"}},
            4: {name: "day-4-tanna-village-morning", alt: {
                en: "Villagers cooking over an open fire beside thatched huts on a Tanna morning",
                fr: "Villageois cuisinant sur un feu de bois près de cases au toit de chaume, un matin à Tanna"}},
        },
    },
    "2-days-haarlem-where-craft-feels-enough": {
        folder: "itineraries/netherlands/haarlem",
        days: {
            1: {name: "day-1-grote-markt", alt: {
                en: "Grote Markt in Haarlem with the Grote Kerk, café terraces and historic buildings",
                fr: "La Grote Markt de Haarlem avec la Grote Kerk, des terrasses de café et des bâtiments historiques"}},
            2: {name: "day-2-molen-de-adriaan", alt: {
                en: "De Adriaan windmill beside the Spaarne river in Haarlem",
                fr: "Le moulin De Adriaan au bord de la Spaarne à Haarlem"}},
        },
    },
    "3-days-rotterdam-where-the-city-decided-to-start-again": {
        folder: "itineraries/netherlands/rotterdam",
        days: {
            1: {name: "day-1-erasmus-bridge", alt: {
                en: "Erasmus Bridge over the Maas river beside high-rise towers and a riverside cycle path",
                fr: "Le pont Érasme au-dessus de la Meuse, près de tours et d’une piste cyclable au bord du fleuve"}},
            2: {name: "day-2-rotterdam-harbour", alt: {
                en: "Container ship moored beneath gantry cranes at a Rotterdam harbour terminal",
                fr: "Porte-conteneurs à quai sous des portiques de manutention dans un terminal du port de Rotterdam"}},
            3: {name: "day-3-rotterdam-neighbourhood-streets", alt: {
                en: "Tree-lined café terrace beside a Rotterdam waterway with moored boats, bicycles and a windmill",
                fr: "Terrasse de café bordée d’arbres le long d’un canal de Rotterdam, avec bateaux amarrés, vélos et moulin à vent"}},
        },
    },
    "4-days-shanghai-where-the-future-never-waits": {
        folder: "itineraries/china/shanghai",
        days: {
            1: {name: "day-1-bund-river-light", alt: {
                en: "Crowds along the Bund promenade at dusk, facing the lit Lujiazui skyline across the Huangpu River",
                fr: "Promeneurs sur le Bund au crépuscule, face aux tours illuminées de Lujiazui de l’autre côté du Huangpu"}},
            2: {name: "day-2-french-concession-streets", alt: {
                en: "Plane-tree-lined street with a corner café and historic buildings in the former French Concession",
                fr: "Rue bordée de platanes avec un café d’angle et des bâtiments historiques dans l’ancienne Concession française"}},
            3: {name: "day-3-lujiazui-skyscrapers", alt: {
                en: "Looking up at Shanghai Tower, the World Financial Center and Jin Mao Tower in Lujiazui",
                fr: "Vue en contre-plongée de la Shanghai Tower, du World Financial Center et de la tour Jin Mao à Lujiazui"}},
            4: {name: "day-4-shanghai-morning-street-life", alt: {
                en: "Morning breakfast stalls serving dumplings beside a plane-tree-lined Shanghai street",
                fr: "Échoppes de petit-déjeuner servant des raviolis le matin, le long d’une rue de Shanghai bordée de platanes"}},
        },
    },
    "4-days-ho-chi-minh-city-where-the-city-never-settles": {
        folder: "itineraries/vietnam/ho-chi-minh-city",
        days: {
            1: {name: "day-1-saigon-central-post-office", alt: {
                en: "Visitors beneath the clock on the yellow façade of Saigon Central Post Office",
                fr: "Visiteurs sous l’horloge de la façade jaune de la poste centrale de Saïgon"}},
            2: {name: "day-2-war-remnants-museum", alt: {
                en: "Visitors beside a military aircraft outside the War Remnants Museum in Ho Chi Minh City",
                fr: "Visiteurs près d’un avion militaire devant le musée des Vestiges de la guerre à Hô Chi Minh-Ville"}},
            3: {name: "day-3-cu-chi-tunnels", width: 1671, alt: {
                en: "Sign pointing towards the Củ Chi tunnels beside a thatched shelter among the trees",
                fr: "Panneau indiquant les tunnels de Củ Chi près d’un abri au toit de chaume parmi les arbres"}},
            4: {name: "day-4-ben-thanh-market", width: 1670, alt: {
                en: "Shoppers and a coconut stall in front of the clock tower at Bến Thành Market",
                fr: "Passants et étal de noix de coco devant la tour de l’horloge du marché Bến Thành"}},
        },
    },
    "4-days-papua-new-guinea-land-ancestry-and-presence": {
        folder: "itineraries/papua-new-guinea",
        days: {
            1: {name: "day-1-port-moresby", alt: {
                en: "Port Moresby’s waterfront and harbour seen from a green hillside, with ships and distant hills",
                fr: "Le front de mer et le port de Port Moresby vus d’une colline verdoyante, avec des navires et des collines au loin"}},
            2: {name: "day-2-papua-new-guinea-highlands", alt: {
                en: "Highland valley with low cloud, gardens and tin-roofed houses below forested mountains",
                fr: "Vallée des Hautes-Terres sous les nuages bas, avec jardins et maisons au toit de tôle au pied des montagnes boisées"}},
            3: {name: "day-3-highlands-cultural-traditions", alt: {
                en: "Highlands villagers in feathered headdresses weaving grass beside thatched houses",
                fr: "Villageois des Hautes-Terres coiffés de plumes tressant de l’herbe près de maisons au toit de chaume"}},
            4: {name: "day-4-highlands-farewell-journey", alt: {
                en: "Four-wheel drive on a mountain dirt road above cloud-filled highland valleys at sunset",
                fr: "Un 4x4 sur une piste de montagne surplombant des vallées des Hautes-Terres noyées de nuages au coucher du soleil"}},
        },
    },
    "4-days-merida-stone-shade-and-maya-continuity": {
        folder: "itineraries/mexico/merida",
        days: {
            1: {name: "merida-day-1-plaza-grande", width: 1673, height: 940, alt: {
                en: "Plaza Grande at dusk, with Mérida Cathedral rising behind the trees and a yellow arcade",
                fr: "La Plaza Grande au crépuscule, avec la cathédrale de Mérida derrière les arbres et une arcade jaune"}},
            2: {name: "merida-day-2-lucas-de-galvez-market", alt: {
                en: "Shopper buying fruit at a local produce stall in Mercado Lucas de Gálvez",
                fr: "Cliente achetant des fruits à un étal de produits locaux du marché Lucas de Gálvez"}},
            3: {name: "merida-day-3-uxmal-pyramid-of-the-magician", width: 1536, height: 1024, alt: {
                en: "Visitors below the steep stone stairway of the Pyramid of the Magician at Uxmal",
                fr: "Visiteurs au pied de l’escalier de pierre abrupt de la pyramide du Magicien à Uxmal"}},
            4: {name: "merida-day-4-yucatan-cenote", width: 1536, height: 1024, alt: {
                en: "Tree roots hanging through the open skylight of a limestone cenote above clear blue water",
                fr: "Racines d’arbres pendant par l’ouverture d’un cénote calcaire au-dessus d’une eau bleue et limpide"}},
        },
    },
    "3-days-chicago-lines-water-and-calm-strength": {
        folder: "itineraries/united-states/chicago",
        width: 1536,
        height: 1024,
        days: {
            1: {name: "chicago-day-1-riverwalk", alt: {
                en: "Marina City’s twin towers overlooking the Chicago River",
                fr: "Les tours jumelles de Marina City dominant la rivière Chicago"}},
            2: {name: "chicago-day-2-lake-michigan", alt: {
                en: "Chicago’s skyline seen across Lake Michigan from the shoreline near North Avenue Beach",
                fr: "Les gratte-ciel de Chicago vus depuis la rive du lac Michigan, près de North Avenue Beach"}},
            3: {name: "chicago-day-3-elevated-train", alt: {
                en: "Silver Chicago ‘L’ train passing historic brick buildings in a residential neighbourhood",
                fr: "Rame argentée du métro aérien de Chicago longeant des immeubles historiques en brique dans un quartier résidentiel"}},
        },
    },
    "4-days-yangon-where-gold-catches-the-light": {
        folder: "itineraries/myanmar/yangon",
        width: 1536,
        height: 1024,
        days: {
            1: {name: "yangon-day-1-shwedagon-pagoda", alt: {
                en: "Worshippers kneeling on the marble terrace of Shwedagon Pagoda, its golden stupa lit up at dusk",
                fr: "Fidèles agenouillés sur la terrasse de marbre de la pagode Shwedagon, au stupa doré illuminé au crépuscule"}},
            2: {name: "yangon-day-2-pansodan-street", alt: {
                en: "Man reading beside a street bookstall opposite a pink colonial-era building on Pansodan Street",
                fr: "Homme lisant près d’un étal de livres, face à un bâtiment rose d’époque coloniale dans Pansodan Street"}},
            3: {name: "yangon-day-3-kandawgyi-lake", alt: {
                en: "Karaweik Palace, shaped like a golden royal barge, reflected in Kandawgyi Lake in the morning light",
                fr: "Le palais Karaweik, en forme de barge royale dorée, se reflétant dans le lac Kandawgyi à la lumière du matin"}},
            4: {name: "yangon-day-4-traditional-tea-shop", alt: {
                en: "Bowl of mohinga noodle soup and a cup of milk tea at a streetside tea shop in Yangon",
                fr: "Bol de mohinga, une soupe de nouilles, et tasse de thé au lait dans un salon de thé de rue à Yangon"}},
        },
    },
    "5-days-ghana-coast-memory-and-living-welcome": {
        folder: "itineraries/ghana/ghana",
        width: 1536,
        height: 1024,
        days: {
            1: {name: "ghana-day-1-kwame-nkrumah-memorial-park", alt: {
                en: "Bronze horn players among the fountains leading to the Kwame Nkrumah Memorial Park monument in Accra",
                fr: "Joueurs de cor en bronze parmi les fontaines menant au monument du parc mémorial Kwame Nkrumah à Accra"}},
            2: {name: "ghana-day-2-cape-coast-castle", alt: {
                en: "Historic cannons along the whitewashed ramparts of Cape Coast Castle, overlooking the Atlantic Ocean",
                fr: "Canons historiques le long des remparts blanchis à la chaux du fort de Cape Coast, face à l’océan Atlantique"}},
            3: {name: "ghana-day-3-kente-weaving", alt: {
                en: "Ghanaian artisan weaving colourful kente cloth on a traditional wooden loom",
                fr: "Artisan ghanéen tissant une étoffe kente colorée sur un métier à tisser traditionnel en bois"}},
            4: {name: "ghana-day-4-accra-live-music", alt: {
                en: "Singer and saxophonist performing live highlife music at an open-air venue in Accra",
                fr: "Chanteuse et saxophoniste interprétant du highlife en concert sur une scène en plein air à Accra"}},
            5: {name: "ghana-day-5-accra-coast", alt: {
                en: "Colourful wooden fishing canoe flying the Ghanaian flag on a palm-lined Atlantic beach near Accra",
                fr: "Pirogue de pêche en bois colorée arborant le drapeau ghanéen sur une plage de l’Atlantique bordée de palmiers, près d’Accra"}},
        },
    },
    "3-days-tainan-where-time-stays-to-eat-and-remember": {
        folder: "itineraries/taiwan/tainan",
        days: {
            1: {name: "tainan-day-1-confucius-temple", alt: {
                en: "Confucius Temple in Tainan",
                fr: "Temple de Confucius à Tainan"}},
            2: {name: "tainan-day-2-anping-old-fort", alt: {
                en: "Anping Old Fort in Tainan",
                fr: "Vieux fort d’Anping à Tainan"}},
            3: {name: "tainan-day-3-old-town-morning-life", alt: {
                en: "Morning life in Tainan’s old town",
                fr: "La vie matinale dans la vieille ville de Tainan"}},
        },
    },
};

export function getItineraryDayImages(slug) {
    return Object.fromEntries(Object.entries(images[slug]?.days || {}).map(([day, image]) => [day, {
        src: loadSubFolderImages(images[slug].folder, image.name),
        alt: image.alt,
        width: image.width || images[slug].width || 1672,
        height: image.height || images[slug].height || 941,
    }]));
}
