import { Textbook } from './textbookCatalogue';

export const class6SocialScienceTextbook: Textbook = {
  id: 'class6_social_exploring_society',
  classLevel: 'Class 6',
  subject: 'Social Science',
  title: 'Class 6 Social Science (NCERT Exploring Society: India and Beyond)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?fees1=0-14',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-10',
  status: 'active',
  chapterCount: 14,
  coverColor: 'from-amber-700 to-rose-900',
  chapters: [
    {
      id: 'c6_soc_ch1',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 1,
      chapterTitle: 'Locating Places on the Earth',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=1-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces the spherical geometry of planet Earth and the coordinate grid system. Covers the Equator, parallels of latitude (Tropic of Cancer, Tropic of Capricorn, Arctic & Antarctic circles), Prime Meridian (Greenwich), meridians of longitude, the geographic grid, and how longitude determines global local time and standard time zones (IST at 82°30’ E).',
      keyConcepts: [
        'Earth’s Shape: Geoid (slightly flattened at poles, bulging at equator).',
        'Parallels of Latitude: Equator (0°), Tropic of Cancer (23½° N), Tropic of Capricorn (23½° S), Arctic Circle (66½° N), Antarctic Circle (66½° S).',
        'Meridians of Longitude: Semi-circles running pole to pole. Prime Meridian at Greenwich (0°), International Date Line (180°).',
        'Geographic Grid: The intersection of latitudes and longitudes pinpointing any exact location on Earth.',
        'Longitude and Time: Earth rotates 360° in 24 hours (15° per hour, 1° in 4 minutes). Indian Standard Time (IST) is based on 82°30’ E (GMT + 5 hours 30 minutes).'
      ],
      definitions: [
        { term: 'Geoid', definition: 'Earth-like shape: an oblate spheroid flattened at poles and bulging at equator.' },
        { term: 'Prime Meridian', definition: 'The zero-degree meridian running through Greenwich, London, from which longitude east and west is measured.' },
        { term: 'Indian Standard Time (IST)', definition: 'The standard time adopted across India, calculated along the 82°30’ E meridian passing through Mirzapur, Uttar Pradesh.' }
      ],
      practiceQuestions: [
        'Differentiate between parallels of latitude and meridians of longitude.',
        'Why is 82°30’ E selected as the standard meridian of India?',
        'If it is 12:00 noon at Greenwich (0°), what will be the local time at 60° East longitude?',
        'Name the heat zones of the Earth and state which latitudes define them.'
      ],
      mcqs: [
        {
          question: 'How far ahead of Greenwich Mean Time (GMT) is Indian Standard Time (IST)?',
          options: ['4 hours 30 minutes', '5 hours 30 minutes', '6 hours', '5 hours'],
          answer: 1,
          explanation: 'IST (82°30’ E) is 5 hours and 30 minutes ahead of GMT (82.5° × 4 minutes = 330 minutes = 5h 30m).'
        },
        {
          question: 'The line of latitude running halfway between North and South poles is known as the:',
          options: ['Tropic of Cancer', 'Prime Meridian', 'Equator', 'Arctic Circle'],
          answer: 2,
          explanation: 'The Equator is the 0° latitude dividing Earth into Northern and Southern Hemispheres.'
        }
      ],
      flashcards: [
        { front: 'What is the longitude of the Prime Meridian?', back: '0° longitude, passing through Greenwich, England.' },
        { front: 'How many minutes does Earth take to rotate through 1° of longitude?', back: '4 minutes (360° ÷ 1440 minutes in a day = 1° in 4 minutes).' },
        { front: 'What is the latitude of the Tropic of Cancer?', back: '23½° North.' }
      ]
    },
    {
      id: 'c6_soc_ch2',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 2,
      chapterTitle: 'Oceans and Continents',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=2-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Surveys the major physical divisions of the biosphere: the lithosphere and hydrosphere. Explores the 7 continents (Asia, Africa, North America, South America, Antarctica, Europe, Australia) and the 5 major oceans (Pacific, Atlantic, Indian, Southern, Arctic), their ecological importance, oceanic trenches, continental shelves, and maritime routes.',
      keyConcepts: [
        'Lithosphere: Solid rocky crust forming continents and ocean basins.',
        '7 Continents in size order: Asia (largest), Africa, North America, South America, Antarctica (frozen desert), Europe, Australia (smallest/island continent).',
        'Hydrosphere & 5 Oceans: Pacific (largest, Ring of Fire, Mariana Trench), Atlantic (‘S’ shaped, busiest commerce ocean), Indian Ocean (named after Bharat/India), Southern Ocean, Arctic Ocean.',
        'Atmosphere & Biosphere: The life-supporting envelope connecting air, water, and soil.',
        'Ecological Interdependence: How marine currents regulate world climate and weather patterns.'
      ],
      definitions: [
        { term: 'Hydrosphere', definition: 'All the water on Earth’s surface, underground, and in the atmosphere (oceans, rivers, ice caps, water vapor).' },
        { term: 'Isthmus', definition: 'A narrow strip of land with sea on either side, connecting two larger land masses (e.g., Isthmus of Panama).' },
        { term: 'Strait', definition: 'A narrow passage of water connecting two seas or two other large areas of water (e.g., Palk Strait between India and Sri Lanka).' }
      ],
      practiceQuestions: [
        'Why is Earth called the "Blue Planet"?',
        'Which ocean is named after a country, and what is its strategic importance for India?',
        'Differentiate between an isthmus and a strait with examples.',
        'Why is the continent of Antarctica devoid of permanent human settlement?'
      ],
      mcqs: [
        {
          question: 'Which is the deepest ocean trench in the world, and in which ocean is it located?',
          options: ['Java Trench in Indian Ocean', 'Mariana Trench in Pacific Ocean', 'Puerto Rico Trench in Atlantic Ocean', 'Eurasian Basin in Arctic Ocean'],
          answer: 1,
          explanation: 'The Mariana Trench in the Pacific Ocean is the deepest point on Earth (~11,034 meters deep).'
        },
        {
          question: 'Which continent is completely surrounded by water and often called an "Island Continent"?',
          options: ['Europe', 'Antarctica', 'Australia', 'South America'],
          answer: 2,
          explanation: 'Australia is the smallest continent and is completely surrounded by oceans.'
        }
      ],
      flashcards: [
        { front: 'Which ocean has an ‘S’ shaped basin?', back: 'The Atlantic Ocean.' },
        { front: 'Name the water strait separating India from Sri Lanka.', back: 'The Palk Strait.' },
        { front: 'Which is the largest continent on Earth?', back: 'Asia, covering about one-third of the total land area.' }
      ]
    },
    {
      id: 'c6_soc_ch3',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 3,
      chapterTitle: 'Landforms and Life',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=3-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Examines internal and external Earth processes shaping the physical terrain. Investigates Mountains (fold, block, volcanic), Plateaus (mineral-rich tablelands like Deccan and Tibetan plateau), Plains (fertile river valleys like Indo-Gangetic plain), and how diverse landforms determine human settlement, agriculture, climate adaptation, and livelihoods.',
      keyConcepts: [
        'Internal vs External Forces: Endogenic forces (tectonic plate movements, earthquakes, volcanic eruptions) uplift or sink crust; Exogenic forces (weathering, erosion, deposition by water, wind, ice) level the surface.',
        'Mountains: High natural elevation with steep slopes. Types: Fold mountains (Himalayas, Alps, Aravalis), Block mountains (Vosges, Black Forest), Volcanic mountains (Mt. Kilimanjaro, Mt. Fuji).',
        'Plateaus: Elevated flat-topped tablelands. Deccan Plateau in India, Tibetan Plateau (Roof of the World, highest in world), Chota Nagpur plateau (mineral powerhouse).',
        'Plains: Expansive flatlands formed by river silt and alluvium. Highly fertile, densely populated, ideal for farming, transport, and cities.',
        'Human Adaptations: Terrace farming on hill slopes, pastoralism in highlands, agriculture and commerce in fertile river plains.'
      ],
      definitions: [
        { term: 'Erosion', definition: 'The wearing away and transport of the Earth’s surface materials by water, wind, or glacial ice.' },
        { term: 'Plateau', definition: 'An elevated, comparatively level area of Earth’s surface with steep drops on one or more sides.' },
        { term: 'Alluvial Plain', definition: 'A largely flat landform created by the deposition of sediment (alluvium) over a long period by rivers flowing from highlands.' }
      ],
      practiceQuestions: [
        'Explain how fold mountains are formed with examples from India.',
        'Why are river plains the most densely populated regions in the world?',
        'How do living conditions and economic occupations differ between mountain dwellers and people living on plains?',
        'Why are plateaus referred to as treasure houses of minerals?'
      ],
      mcqs: [
        {
          question: 'Which is the highest plateau in the world, often described as the "Roof of the World"?',
          options: ['Deccan Plateau', 'Tibetan Plateau', 'Colorado Plateau', 'East African Plateau'],
          answer: 1,
          explanation: 'The Tibetan Plateau is the highest plateau in the world, with an altitude of 4,000 to 6,000 meters above sea level.'
        },
        {
          question: 'Terrace farming is commonly practiced in which physical landform?',
          options: ['Sandy deserts', 'River delta plains', 'Mountain and hill slopes', 'Coastal beaches'],
          answer: 2,
          explanation: 'Step-like terraces are carved into mountain slopes to prevent soil erosion and retain water for crops.'
        }
      ],
      flashcards: [
        { front: 'What type of mountain are the Himalayas?', back: 'Young Fold Mountains, formed by the collision of tectonic plates.' },
        { front: 'Why is the Chota Nagpur plateau in India economically vital?', back: 'It contains rich mineral deposits including iron ore, coal, bauxite, and mica.' },
        { front: 'What is weathering?', back: 'The natural breakdown and decomposition of rocks at Earth’s surface without moving them.' }
      ]
    },
    {
      id: 'c6_soc_ch4',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 4,
      chapterTitle: 'Timeline and Sources of History',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=4-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces historical inquiry and chronology. Explains how historians reconstruct the past using timelines (BCE - Before Common Era and CE - Common Era), archaeological sources (artefacts, pottery, tools, seals, coins, monuments), epigraphy (inscriptions on stone and copper), literary texts (manuscripts on palm leaves and birch bark), and oral traditions.',
      keyConcepts: [
        'Chronology & Calendars: Understanding BCE (Before Common Era) and CE (Common Era); counting backward to 0 for BCE and forward for CE.',
        'Archaeological Sources: Material remains excavated from ancient sites (pottery, stone tools, terracotta figurines, skeletal remains, structures).',
        'Epigraphy & Numismatics: Epigraphy is the study of inscriptions engraved on hard surfaces like rocks, pillars, and copper plates; Numismatics is the study of ancient coins and coinage systems.',
        'Literary Sources: Religious literature (Vedas, Puranas, Jatakas) and secular literature (Kautilya’s Arthashastra, Kalidasa’s plays, travelers’ chronicles like Megasthenes and Xuanzang).',
        'Manuscripts: Handwritten books inscribed on palm leaves or specially prepared birch bark (Bhurjapatra).'
      ],
      definitions: [
        { term: 'Archaeology', definition: 'The scientific study of human history and prehistory through the excavation of sites and analysis of physical artefacts.' },
        { term: 'Epigraphy', definition: 'The study and interpretation of ancient inscriptions carved on stone, metal, or durable materials.' },
        { term: 'Manuscript', definition: 'A book, document, or piece of music written by hand rather than typed or printed.' }
      ],
      practiceQuestions: [
        'Explain the difference between BCE and CE on a chronological timeline.',
        'Why are inscriptions considered more reliable historical evidence than handwritten paper manuscripts?',
        'How do coins help historians determine the economic wealth, trade relations, and reign of ancient rulers?',
        'What challenges do historians face when deciphering ancient scripts and preserving fragile manuscripts?'
      ],
      mcqs: [
        {
          question: 'What is the study of coins and medals called?',
          options: ['Epigraphy', 'Numismatics', 'Chronology', 'Paleography'],
          answer: 1,
          explanation: 'Numismatics is the study and collection of currency, including coins, tokens, paper money, and medals.'
        },
        {
          question: 'Ancient Indian manuscripts were traditionally written on which of the following natural materials?',
          options: ['Papyrus leaves and cotton cloth', 'Palm leaves and birch bark (Bhurjapatra)', 'Wax tablets and animal hides', 'Bamboo strips and silk scrolls'],
          answer: 1,
          explanation: 'Palm leaves and the inner bark of the birch tree (Bhurjapatra) grown in the Himalayas were primary materials for ancient Indian manuscripts.'
        }
      ],
      flashcards: [
        { front: 'What does BCE stand for?', back: 'Before Common Era (historically referred to as BC - Before Christ).' },
        { front: 'What is an inscription?', back: 'Writing engraved or incised on relatively hard, durable surfaces such as stone, pillar, cave walls, or metal plates.' },
        { front: 'What is a timeline in history?', back: 'A linear visual representation of important events in the chronological order in which they occurred.' }
      ]
    },
    {
      id: 'c6_soc_ch5',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 5,
      chapterTitle: 'India, That Is Bharat',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=5-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores the civilizational identity and geographical boundaries of our homeland. Covers historical names: Bharat (originating from Bharata tribe of the Rigveda), Jambudvipa (continent of the Jamun tree), and India/Hind (derived from the Sindhu / Indus River by Persians and Greeks). Details geographical boundaries from the Himalayas to the Indian Ocean and constitutional significance in Article 1 ("India, that is Bharat, shall be a Union of States").',
      keyConcepts: [
        'Constitutional Recognition: Article 1 of the Constitution of India formally declares "India, that is Bharat, shall be a Union of States".',
        'Historical Nomenclature: "Bharatavarsha" and "Bharata" rooted in ancient literature (Rigveda, Mahabharata, Vishnu Purana); "Jambudvipa" in Ashokan edicts; "Hind" and "India" originating from River Sindhu (Indus).',
        'Geographical Extent: Northern mountain bastions (Himalayas), peninsular plateau, Arabian Sea to the west, Bay of Bengal to the east, and Indian Ocean to the south.',
        'Indian Subcontinent: Natural geographical unit comprising India, Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka, and Maldives.',
        'Civilizational Continuum: Shared philosophical ideals, river reverence (Ganga, Yamuna, Sindhu, Godavari, Kaveri), and interconnected trade corridors across millennia.'
      ],
      definitions: [
        { term: 'Subcontinent', definition: 'A large, distinct, self-contained landmass forming a subdivision of a continent, bounded by natural geographical barriers.' },
        { term: 'Jambudvipa', definition: 'An ancient Sanskrit geographical name for the Indian subcontinent, literally meaning "the Island of the Jamun (Rose Apple) Tree".' },
        { term: 'Sindhu', definition: 'The ancient Sanskrit name for the mighty Indus River, which gave birth to names Hindu, Hind, and India.' }
      ],
      practiceQuestions: [
        'What is the origin of the names "Bharat" and "India"?',
        'Quote Article 1 of the Indian Constitution and explain its significance.',
        'Describe the natural geographical frontiers that demarcate the Indian subcontinent.',
        'How did ancient Indian texts like the Vishnu Purana describe the location of Bharat?'
      ],
      mcqs: [
        {
          question: 'According to Article 1 of the Indian Constitution, what are the official names given to our nation?',
          options: ['Hindustan and Bharat', 'India, that is Bharat', 'Aryavarta and Jambudvipa', 'Union of Bharat and India'],
          answer: 1,
          explanation: 'Article 1 states: "India, that is Bharat, shall be a Union of States."'
        },
        {
          question: 'The foreign names "Hind" and "India" were derived by ancient Persians and Greeks from which river?',
          options: ['Ganga', 'Sindhu (Indus)', 'Brahmaputra', 'Narmada'],
          answer: 1,
          explanation: 'Persians pronounced "Sindhu" as "Hindu", and the Greeks called it "Indos", from which "India" evolved.'
        }
      ],
      flashcards: [
        { front: 'How did ancient texts describe Bharatavarsha?', back: '"The country that lies north of the ocean and south of the snowy mountains is called Bharata" (Vishnu Purana).' },
        { front: 'What is the Indian Subcontinent?', back: 'A naturally demarcated landmass separated from the rest of Asia by the Himalayan and associated mountain ranges.' },
        { front: 'Which Ashokan inscriptions mention Jambudvipa?', back: 'Major rock edicts where Emperor Ashoka refers to the Indian realm as Jambudvipa.' }
      ]
    },
    {
      id: 'c6_soc_ch6',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 6,
      chapterTitle: 'The Beginnings of Indian Civilisation',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=6-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Unfolds the urban wonder of the Indus-Saraswati (Harappan) Civilisation (c. 2600 BCE - 1900 BCE). Discovered at Harappa, Mohenjo-daro, Dholavira, Rakhigarhi, Kalibangan, and Lothal. Explores planned grid town layouts, baked-brick architecture, the Great Bath, advanced covered underground drainage systems, granaries, steatite seals, bronze craftsmanship, bead-making, maritime dockyard at Lothal, and overseas trade.',
      keyConcepts: [
        'Urban Planning & Architecture: Citadel (raised western administrative area) and Lower Town (residential grid with straight streets intersecting at right angles).',
        'Sanitation & Drainage: Covered drains built of baked bricks running along streets, inspection traps, and household soak pits—unrivaled in ancient world sanitation.',
        'Great Bath at Mohenjo-daro: Watertight tank lined with gypsum mortar and bitumen bitumen bitumen coating for ritualistic bathing.',
        'Maritime Trade & Lothal Dockyard: Tidal dockyard at Lothal (Gujarat), weights and measures based on binary and decimal systems, trade with Mesopotamia (Meluhha).',
        'Craft & Metallurgy: Bronze Dancing Girl, Priest-King bust, steatite seals with unicorn/pashupati motifs, carnelian beads, terracotta toys.'
      ],
      definitions: [
        { term: 'Citadel', definition: 'The elevated, fortified western section of a Harappan city built on a raised mud-brick platform for public or administrative purposes.' },
        { term: 'Steatite', definition: 'A soft soapstone widely used by Harappan artisans to carve intricate seals depicting animals and undeciphered pictographic script.' },
        { term: 'Dockyard', definition: 'A brick basin constructed at tidal ports (such as Lothal) to berth, repair, and load maritime cargo ships.' }
      ],
      practiceQuestions: [
        'Explain four distinctive features of Harappan town planning and urban drainage.',
        'Describe the construction, features, and probable purpose of the Great Bath at Mohenjo-daro.',
        'What evidence indicates that Harappan people engaged in extensive overseas maritime trade?',
        'Why did the Harappan civilisation eventually decline? Mention three leading theories.'
      ],
      mcqs: [
        {
          question: 'At which Harappan site was an ancient tidal dockyard discovered by archaeologists?',
          options: ['Kalibangan', 'Lothal', 'Rakhigarhi', 'Harappa'],
          answer: 1,
          explanation: 'Lothal in Gujarat features a massive brick tidal dockyard connected to the Bhogavo River for maritime trade.'
        },
        {
          question: 'What material was used to make Harappan drains completely watertight?',
          options: ['Cement and lime', 'Natural tar (bitumen) and gypsum mortar', 'Crushed shells', 'Wood resin'],
          answer: 1,
          explanation: 'Baked bricks were laid in interlocking patterns and sealed with gypsum mortar and natural bitumen (tar).'
        }
      ],
      flashcards: [
        { front: 'What is the Indus-Saraswati Civilisation also known as?', back: 'The Harappan Civilisation, named after Harappa, the first excavated site in 1921.' },
        { front: 'What was found at Dholavira in Gujarat?', back: 'A unique tri-partite city planning, grand water reservoirs carved into rock, and a giant 10-symbol signboard inscription.' },
        { front: 'Has the Harappan script been deciphered?', back: 'No, it remains one of the greatest undeciphered pictographic scripts of the ancient world.' }
      ]
    },
    {
      id: 'c6_soc_ch7',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 7,
      chapterTitle: "India's Cultural Roots",
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=7-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores the foundational intellectual, philosophical, and moral roots of Indian civilization. Covers the four Vedas (Rigveda, Samaveda, Yajurveda, Atharvaveda), philosophical inquiries of the Upanishads (Atman and Brahman, Satyam Eva Jayate), epics (Ramayana and Mahabharata / Bhagavad Gita), concepts of Dharma, Ahimsa (non-violence), and the transmission of knowledge through the Gurukul oral tradition.',
      keyConcepts: [
        'Vedic Literature: Rigveda (earliest hymns, c. 1500 BCE, prayers to Agni, Indra, Soma), Samaveda (musical chants), Yajurveda (rituals), Atharvaveda (daily life, healing charms).',
        'Upanishadic Inquiries: Dialogue between seekers and sages questioning the purpose of life, self-realization (Atman), universal consciousness (Brahman), and ethics.',
        'Core Philosophical Ideals: "Satyam Eva Jayate" (Truth alone triumphs - Mundaka Upanishad) and "Vasudhaiva Kutumbakam" (The world is one family - Maha Upanishad).',
        'The Epics (Itihasa): Valmiki’s Ramayana (ideals of maryada, duty, and filial respect) and Vyasa’s Mahabharata (complex ethical dilemmas, Dharma, and the Bhagavad Gita’s Karma Yoga).',
        'Oral Tradition (Shruti & Smriti): Systematic recitation, metre, and memorization without altering syllables across millennia.'
      ],
      definitions: [
        { term: 'Veda', definition: 'Derived from the root "Vid" meaning sacred knowledge or wisdom; the primary foundational scriptures of ancient India.' },
        { term: 'Upanishad', definition: 'Literally "sitting down near a teacher"; philosophical texts exploring the nature of reality, soul, and ultimate truth.' },
        { term: 'Dharma', definition: 'Cosmic order, righteousness, moral duty, and ethical conduct upholding society and universal balance.' }
      ],
      practiceQuestions: [
        'What are the four Vedas? Briefly state the central focus of each Veda.',
        'Explain the meaning and source of India’s national motto: "Satyameva Jayate".',
        'How did the oral tradition ensure the preservation of Vedic texts without writing for centuries?',
        'What ethical lessons regarding duty and justice are conveyed through the Indian epics?'
      ],
      mcqs: [
        {
          question: 'From which Upanishad is India’s national motto "Satyameva Jayate" taken?',
          options: ['Katha Upanishad', 'Mundaka Upanishad', 'Chandogya Upanishad', 'Kena Upanishad'],
          answer: 1,
          explanation: '"Satyameva Jayate" (Truth alone triumphs) is inscribed below the National Emblem from the Mundaka Upanishad.'
        },
        {
          question: 'Which is the oldest among the four Vedas?',
          options: ['Yajurveda', 'Rigveda', 'Samaveda', 'Atharvaveda'],
          answer: 1,
          explanation: 'The Rigveda is the oldest Veda, composed over 3,500 years ago, containing 1,028 hymns (Suktas).'
        }
      ],
      flashcards: [
        { front: 'What does "Vasudhaiva Kutumbakam" mean?', back: '"The whole world is one family", expressing universal brotherhood from the Maha Upanishad.' },
        { front: 'What is the core teaching of Karma Yoga in the Bhagavad Gita?', back: 'Focus on performing one’s duties selflessly without anxious attachment to the fruits or results.' },
        { front: 'What are the two great classical epics (Itihasas) of India?', back: 'The Ramayana (composed by Sage Valmiki) and the Mahabharata (composed by Sage Ved Vyasa).' }
      ]
    },
    {
      id: 'c6_soc_ch8',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 8,
      chapterTitle: "Unity in Diversity, or 'Many in the One'",
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=8-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Celebrates India’s defining cultural hallmark: unity amidst astonishing pluralism. Examines how geographical diversity (deserts, snow peaks, fertile deltas, coastal belts) shapes diverse cuisines, costumes, languages, and architecture. Contrasts living in Ladakh (high cold desert) with Kerala (tropical coastal spice state) to illustrate how shared historical and cultural threads weave "Many into One".',
      keyConcepts: [
        'Concept of Unity in Diversity: Coined prominently by Pt. Jawaharlal Nehru in "The Discovery of India" to describe Bharat’s composite synthesis.',
        'Geographical Contrast: Ladakh (arid cold plateau, wool harvesting, Pashmina goats, Buddhism & Islam) vs Kerala (tropical spice coast, fishing, boat races, syncretic Christian, Jewish, Muslim, Hindu heritage).',
        'Linguistic Pluralism: 22 languages recognized in the Eighth Schedule of the Constitution, hundreds of mother tongues, yet shared grammatical structures and loanwords.',
        'Shared Festivities & Customs: Harvest festivals celebrated concurrently nationwide (Makar Sankranti in North, Pongal in Tamil Nadu, Bihu in Assam, Lohri in Punjab).',
        'National Symbols: Tricolour, Lion Capital, National Anthem (Jana Gana Mana), and National Song (Vande Mataram) fostering collective emotional cohesion.'
      ],
      definitions: [
        { term: 'Pluralism', definition: 'A condition or system in which two or more states, groups, principles, or sources of authority coexist harmoniously.' },
        { term: 'Pashmina', definition: 'Fine, warm wool obtained from special mountain goats (Changthangi) reared in the high altitudes of Ladakh.' },
        { term: 'Composite Culture', definition: 'A cultural blend formed through centuries of peaceful interaction, synthesis, and assimilation of various traditions.' }
      ],
      practiceQuestions: [
        'How does geographical location influence the food habits and livelihoods of people in Ladakh compared to Kerala?',
        'Who coined the phrase "Unity in Diversity" in the context of India and what does it signify?',
        'Give three examples showing how Indian festivals celebrated under different names share a common agricultural or seasonal theme.',
        'Why is mutual tolerance and respect for differences crucial for a strong, united democratic society?'
      ],
      mcqs: [
        {
          question: 'Who coined the celebrated phrase "Unity in Diversity" to describe India’s cultural spirit?',
          options: ['Mahatma Gandhi', 'Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Rabindranath Tagore'],
          answer: 2,
          explanation: 'Jawaharlal Nehru described Indian unity as something deep and tolerant in his book "The Discovery of India", popularizing "Unity in Diversity".'
        },
        {
          question: 'The fine wool used to weave world-renowned Pashmina shawls is gathered in which region of India?',
          options: ['Kerala', 'Rajasthan', 'Ladakh', 'Goa'],
          answer: 2,
          explanation: 'Pashmina wool is harvested from the undercoat of goats reared by nomadic Changpa pastoralists in Ladakh.'
        }
      ],
      flashcards: [
        { front: 'What is Cheenavala in Kerala?', back: 'Large cantilevered Chinese-style fishing nets used along the backwaters and coast of Kerala.' },
        { front: 'How many languages are officially recognized in the Eighth Schedule of the Indian Constitution?', back: '22 official languages.' },
        { front: 'What makes India’s diversity unique in world history?', back: 'Diversity was not imposed or homogenized, but evolved through mutual respect and continuous peaceful dialogue.' }
      ]
    },
    {
      id: 'c6_soc_ch9',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 9,
      chapterTitle: 'Family and Community',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=9-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Investigates primary social institutions: the family (nuclear and joint/extended) and the wider community. Explores how families provide physical care, emotional security, and moral values; how communities share resources (water bodies, village greens, festive spaces); conflict resolution through community dialogue; and volunteerism (Shramdaan) for collective public welfare.',
      keyConcepts: [
        'Types of Families: Nuclear family (parents and children) and Extended/Joint family (multiple generations living and sharing responsibilities together).',
        'Functions of a Family: Socialization, care for the elderly and infants, emotional safety, imparting civic virtues, and cultural transmission.',
        'Interdependence in Communities: No family is entirely self-sufficient; interdependence between farmers, artisans, teachers, doctors, shopkeepers, and sanitation workers.',
        'Community Service (Shramdaan): Voluntary community labor to clean water bodies, plant village trees, and maintain common public goods.',
        'Empathy, Inclusivity, and Mutual Respect: Caring for differently-abled community members, seniors, and disadvantaged neighbors.'
      ],
      definitions: [
        { term: 'Socialization', definition: 'The lifelong process through which individuals learn norms, customs, values, and behaviors of their society.' },
        { term: 'Joint Family', definition: 'A family unit comprising grandparents, parents, uncles, aunts, and cousins living under the same roof with shared resources.' },
        { term: 'Shramdaan', definition: 'Voluntary contribution of manual labor by community members for the common good and public welfare.' }
      ],
      practiceQuestions: [
        'How does living in an extended or joint family help children develop values of sharing and cooperation?',
        'What is meant by "interdependence" in a rural or urban neighborhood? Give two examples.',
        'Explain the importance of Shramdaan (voluntary service) in community life.',
        'How can a community ensure that senior citizens and differently-abled individuals live with dignity?'
      ],
      mcqs: [
        {
          question: 'Voluntary collective labor dedicated by community members to clean or build public facilities is called:',
          options: ['Shramdaan', 'Taxation', 'Barter', 'Wager'],
          answer: 0,
          explanation: 'Shramdaan is the voluntary donation of physical labor for community upliftment and public works.'
        },
        {
          question: 'Which social institution is considered the first primary school where a child learns values and behavior?',
          options: ['The Panchayat', 'The Family', 'The Market', 'The Government'],
          answer: 1,
          explanation: 'The family is the foundational social institution where primary socialization, ethics, and language are instilled.'
        }
      ],
      flashcards: [
        { front: 'What is a nuclear family?', back: 'A family consisting solely of two parents and their children living together.' },
        { front: 'Why are common community spaces (playgrounds, village wells, parks) important?', back: 'They facilitate social cohesion, shared festivities, mutual dialogue, and healthy recreational activities.' },
        { front: 'What is the civic responsibility of every citizen toward public property?', back: 'To protect, keep clean, and never deface or damage shared community assets.' }
      ]
    },
    {
      id: 'c6_soc_ch10',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 10,
      chapterTitle: 'Grassroots Democracy — Part 1: Governance',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=10-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces political literacy: What is government, why do societies need laws and rules, and what makes democracy unique. Explores the three branches of government (Legislature, Executive, Judiciary), universal adult suffrage (every citizen 18+ has one vote of equal value), the rule of law, and three tiers of governance in India (Central, State, and Local levels).',
      keyConcepts: [
        'Role of Governance: Maintaining peace, enforcing laws, protecting borders, building public infrastructure (roads, schools, hospitals), and managing crises.',
        'Three Organs of Government: Legislature (law-making), Executive (implementing laws), Judiciary (interpreting laws and settling disputes).',
        'Democratic vs Authoritarian Rule: In a democracy, power flows from the people through regular free and fair elections; laws apply equally to all.',
        'Universal Adult Franchise: Every adult citizen aged 18 and above possesses the right to vote without discrimination based on gender, caste, religion, or wealth.',
        'Three Tiers of Government: 1. Central/Union (national matters like defense, currency), 2. State (law & order, health, state highways), 3. Local (Panchayats & Municipalities).'
      ],
      definitions: [
        { term: 'Universal Adult Franchise', definition: 'The democratic right of all adult citizens (18+ years in India) to vote in elections, embodying the principle "one person, one vote, one value".' },
        { term: 'Rule of Law', definition: 'The principle that all people and institutions are subject to and accountable to law that is fairly applied and enforced.' },
        { term: 'Judiciary', definition: 'The system of courts of law that interprets legal statutes, settles disputes, and upholds the Constitution.' }
      ],
      practiceQuestions: [
        'What is governance and why is a system of laws necessary in any organized society?',
        'Explain the three branches of government and state the primary role of each.',
        'Why was the struggle for Universal Adult Franchise a historic milestone for democratic equality?',
        'List three subjects that fall under the responsibility of: (a) Central Government, (b) State Government.'
      ],
      mcqs: [
        {
          question: 'What is the minimum voting age for Indian citizens in general elections?',
          options: ['16 years', '18 years', '21 years', '25 years'],
          answer: 1,
          explanation: 'The 61st Constitutional Amendment Act lowered the voting age from 21 to 18 years.'
        },
        {
          question: 'Which organ of the government is responsible for resolving disputes and upholding constitutional justice?',
          options: ['Legislature', 'Executive', 'Judiciary', 'Bureaucracy'],
          answer: 2,
          explanation: 'The Judiciary (Supreme Court, High Courts, District Courts) interprets laws and administers justice.'
        }
      ],
      flashcards: [
        { front: 'What are the three tiers of government in India?', back: '1. Union (Central) Government, 2. State Governments, 3. Local Governments (Panchayats & Municipalities).' },
        { front: 'What is a representative democracy?', back: 'A system where citizens elect representatives through periodic voting to make laws and govern on their behalf.' },
        { front: 'What is the core principle of "One Person, One Vote, One Value"?', back: 'Every vote carries identical political weight regardless of the voter’s wealth, caste, or education.' }
      ]
    },
    {
      id: 'c6_soc_ch11',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 11,
      chapterTitle: 'Grassroots Democracy — Part 2: Local Government in Rural Areas',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=11-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Details the 3-tier Panchayati Raj system established by the 73rd Constitutional Amendment. Investigates the Gram Sabha (direct democracy forum of all adult villagers), the Gram Panchayat (elected executive council headed by the Sarpanch), the role of the government-appointed Panchayat Secretary, village development plans (BPL lists, water, roads, sanitation), Block Panchayat Samiti, and Zila Parishad at the district apex.',
      keyConcepts: [
        'Gram Sabha: The bedrock of direct democracy. An assembly of all registered voters in the village that approves panchayat budgets, plans, and monitors execution.',
        'Gram Panchayat: The elected village council consisting of Ward Members (Panchs) and Sarpanch (President), serving a 5-year term.',
        'Panchayat Secretary: A non-elected public servant appointed by the state government to convene Gram Sabha meetings and maintain official financial records.',
        'Three-Tier Panchayati Raj Structure: 1. Village Level (Gram Panchayat), 2. Block/Intermediate Level (Panchayat Samiti / Block Samiti), 3. District Level (Zila Parishad).',
        'Panchayat Responsibilities & Revenues: Village roads, drinking water, drainage, street lighting, school buildings, health sub-centres; funded by local taxes and government grants.'
      ],
      definitions: [
        { term: 'Gram Sabha', definition: 'A meeting of all adult persons who live in the area covered by a Panchayat and whose names are on the electoral rolls.' },
        { term: 'Sarpanch', definition: 'The elected president or head of the Gram Panchayat council.' },
        { term: 'Panchayati Raj', definition: 'The decentralized three-tier system of local self-government in rural India constitutionally recognized by the 73rd Amendment.' }
      ],
      practiceQuestions: [
        'What is the key difference between the Gram Sabha and the Gram Panchayat?',
        'Describe the three tiers of the Panchayati Raj system from grassroots to district level.',
        'What are the primary sources of funds and revenue for a Gram Panchayat?',
        'Why is the Gram Sabha called the watchdog or guardian of village democracy?'
      ],
      mcqs: [
        {
          question: 'Who serves as the executive head of an elected Gram Panchayat in rural India?',
          options: ['Panchayat Secretary', 'Sarpanch / Pradhan', 'District Magistrate', 'Block Development Officer'],
          answer: 1,
          explanation: 'The Sarpanch (or Pradhan) is the elected chairperson and executive head of the Gram Panchayat.'
        },
        {
          question: 'Who calls the meetings of the Gram Sabha and maintains records of the proceedings?',
          options: ['The Village Sarpanch', 'The Panchayat Secretary (government appointee)', 'The Ward Member', 'The Police Sub-Inspector'],
          answer: 1,
          explanation: 'The Panchayat Secretary is appointed by the government to convene meetings and document proceedings.'
        }
      ],
      flashcards: [
        { front: 'Who is a member of the Gram Sabha?', back: 'Any adult villager who is 18 years or older and has voting rights in that village.' },
        { front: 'What is the middle tier of Panchayati Raj called?', back: 'Panchayat Samiti or Block / Janpad Panchayat.' },
        { front: 'What is the highest tier of rural local government?', back: 'The Zila Parishad at the district level.' }
      ]
    },
    {
      id: 'c6_soc_ch12',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 12,
      chapterTitle: 'Grassroots Democracy — Part 3: Local Government in Urban Areas',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=12-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores urban local administration governed by the 74th Constitutional Amendment. Contrasts Municipal Corporations (Mahanagar Palika) in big metropolises with Municipal Councils (Nagar Palika) in smaller towns. Details Ward Councillors, the Mayor, the Municipal Commissioner (IAS officer), garbage collection, sanitation, disease prevention, street lighting, building permits, and citizen grievances.',
      keyConcepts: [
        'Urban Local Bodies: Municipal Corporation (Mahanagar Palika for populations > 10 lakhs) and Municipal Council / Municipality (Nagar Palika for smaller towns).',
        'Wards and Councillors: Cities divided into wards; each ward elects a Councillor (Parshad). Committees of councillors make policy decisions for budgets and development.',
        'Administrative Wing: Led by the Municipal Commissioner appointed by the state government (usually an administrative service officer) along with departmental staff.',
        'Civic Amenities & Duties: Solid waste management, clean water supply, street lighting, public health & hospitals, parks, birth & death registrations.',
        'Citizen Participation & Grievance Redressal: Protests, petitions, ward committee meetings, and digital citizen apps to address garbage overflow and road repairs.'
      ],
      definitions: [
        { term: 'Municipal Corporation', definition: 'The highest urban local government body governing large metropolitan cities with high populations.' },
        { term: 'Municipal Commissioner', definition: 'The executive officer appointed by the state government to oversee the administrative work and departments of a Municipal Corporation.' },
        { term: 'Ward Councillor', definition: 'An elected public representative representing a specific municipal ward or zone in the municipal council.' }
      ],
      practiceQuestions: [
        'Differentiate between a Municipal Corporation and a Municipal Council.',
        'How is a city divided into wards, and what is the role of a Ward Councillor?',
        'How does a Municipal Corporation generate revenue to manage city infrastructure and public services?',
        'What steps can residents take if garbage is not being cleared from their neighborhood?'
      ],
      mcqs: [
        {
          question: 'In a large city’s Municipal Corporation, who is the administrative head appointed by the state government?',
          options: ['The Mayor', 'The Ward Councillor', 'The Municipal Commissioner', 'The Member of Parliament'],
          answer: 2,
          explanation: 'The Municipal Commissioner is the administrative chief who executes the policies decided by councillors.'
        },
        {
          question: 'What is the ceremonial elected first citizen and presiding officer of a Municipal Corporation called?',
          options: ['Sarpanch', 'Mayor', 'Governor', 'Collector'],
          answer: 1,
          explanation: 'The Mayor is the elected presiding officer of the Municipal Corporation.'
        }
      ],
      flashcards: [
        { front: 'What is property tax?', back: 'A municipal levy paid by house and land owners to fund local urban public services.' },
        { front: 'Why are ward committees formed in municipal corporations?', back: 'To discuss localized problems like drainage, roads, and park maintenance specific to groups of wards.' },
        { front: 'Which constitutional amendment established urban local self-governments?', back: 'The 74th Constitutional Amendment Act.' }
      ]
    },
    {
      id: 'c6_soc_ch13',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 13,
      chapterTitle: 'The Value of Work',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=13-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Fosters respect for all occupations through the dignity of labor. Clarifies differences between paid market employment and unpaid domestic care work (cooking, cleaning, elderly care, childcare). Critiques traditional gendered divisions of labor, highlights how unacknowledged household labor underpins the entire economy, and promotes equal sharing of household responsibilities.',
      keyConcepts: [
        'Dignity of Labour: All forms of honest work—whether manual or intellectual—are vital, honorable, and worthy of equal societal respect.',
        'Paid Work vs Unpaid Care Work: Paid work yields monetary wages; unpaid work (housekeeping, caregiving) sustains family health and human life but is rarely accounted in national GDP.',
        'Gender Division of Labour: Social stereotyping assuming household chores are solely women’s work; reforming mindsets toward equal domestic partnership.',
        'Invisible Labor: Domestic tasks are physically demanding, time-consuming (fetching firewood/water, cleaning, cooking), yet often taken for granted.',
        'Work as a Source of Fulfillment: Developing personal skills, self-reliance, community service, and economic independence.'
      ],
      definitions: [
        { term: 'Dignity of Labour', definition: 'The moral philosophy that all types of jobs are respected equally, and no occupation is considered inferior or degrading.' },
        { term: 'Unpaid Work', definition: 'Productive labor performed without monetary remuneration, predominantly comprising household chores, childcare, and family caregiving.' },
        { term: 'Division of Labour', definition: 'The separation of a work process into a number of tasks, with each task performed by a separate person or group.' }
      ],
      practiceQuestions: [
        'What is meant by "dignity of labour"? Why should manual sanitation workers be treated with the same respect as corporate executives?',
        'Explain why domestic housework performed by family members should be valued even though it produces no cash income.',
        'How can families ensure that domestic tasks are divided fairly among boys and girls?',
        'List five daily household activities that require significant physical effort and time.'
      ],
      mcqs: [
        {
          question: 'The ethical principle that all honest professions are honorable and worthy of equal respect is known as:',
          options: ['Market Monopoly', 'Dignity of Labour', 'Division of Profit', 'Hierarchy of Wages'],
          answer: 1,
          explanation: 'Dignity of labour affirms that all forms of labor contribute to society and deserve equal dignity.'
        },
        {
          question: 'Which of the following constitutes unpaid care work in an economy?',
          options: ['A doctor treating patients at a clinic', 'A mother tutoring her children and cooking family meals', 'A bus driver operating a route', 'A baker selling bread in a shop'],
          answer: 1,
          explanation: 'Family domestic caregiving and cooking are vital unpaid labor sustaining household welfare.'
        }
      ],
      flashcards: [
        { front: 'What is meant by the "invisibility" of domestic work?', back: 'It is routinely taken for granted as natural duty rather than recognized as exhausting, productive labor.' },
        { front: 'Why did Mahatma Gandhi emphasize manual scavenging and spinning Khadi?', back: 'To dismantle caste-based taboos against manual work and establish the dignity of manual labor.' },
        { front: 'What is gender equality in the context of household work?', back: 'Equal sharing of domestic responsibilities between male and female family members.' }
      ]
    },
    {
      id: 'c6_soc_ch14',
      bookId: 'class6_social_exploring_society',
      chapterNumber: 14,
      chapterTitle: 'Economic Activities Around Us',
      officialUrl: 'https://ncert.nic.in/textbook.php?fees1=14-14',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Classifies human occupations and economic production into primary, secondary, and tertiary sectors. Explores how raw materials extracted from nature (farming, fishing, dairy, mining) are transformed by manufacturing into finished consumer goods (textiles, food processing, tools), which are then supported by service industries (transport, banking, trade, communication, education, and healthcare).',
      keyConcepts: [
        'Primary Sector (Agriculture & Allied): Exploiting natural resources directly—farming, horticulture, dairy farming, fishing, forestry, and mining.',
        'Secondary Sector (Manufacturing & Industry): Processing raw materials into finished consumer goods—textile mills, pottery, automobile assembly, construction.',
        'Tertiary Sector (Services): Providing facilitating services rather than physical goods—transport (trains, trucks), warehousing, banking, insurance, IT, schools, hospitals.',
        'Interdependence of Sectors: Cotton harvested on a farm (Primary) is spun into cloth in a mill (Secondary) and transported to shops via trucks financed by banks (Tertiary).',
        'Livelihood Lifestyles: Rural agricultural employment versus urban service-sector careers, and the impact of technology on livelihoods.'
      ],
      definitions: [
        { term: 'Economic Activity', definition: 'Any activity undertaken by human beings involving the production, distribution, or consumption of goods and services for money.' },
        { term: 'Primary Sector', definition: 'The sector of an economy that extracts or harvests raw materials directly from the earth and natural environment.' },
        { term: 'Tertiary Sector', definition: 'The sector that provides value-added services and operational support to consumers and other business sectors.' }
      ],
      practiceQuestions: [
        'Define the three major sectors of the economy with two concrete examples for each sector.',
        'Using the life cycle of a shirt (from cotton seed to retail store), explain how the primary, secondary, and tertiary sectors are interconnected.',
        'Why does a large majority of India’s rural population remain engaged in primary sector activities?',
        'How have modern digital banking and transport services transformed local markets?'
      ],
      mcqs: [
        {
          question: 'Farming, dairy, forestry, and fishing belong to which economic sector?',
          options: ['Primary sector', 'Secondary sector', 'Tertiary sector', 'Quaternary sector'],
          answer: 0,
          explanation: 'Direct extraction of products from natural biological processes constitutes the Primary sector.'
        },
        {
          question: 'Which of the following is an activity belonging to the Tertiary (service) sector?',
          options: ['Mining coal', 'Spinning cotton thread', 'Driving a transport truck delivering vegetables', 'Cultivating wheat'],
          answer: 2,
          explanation: 'Transportation of goods is a service, placing it squarely in the Tertiary sector.'
        }
      ],
      flashcards: [
        { front: 'What is the secondary sector also known as?', back: 'The manufacturing or industrial sector.' },
        { front: 'Why are services called the tertiary sector?', back: 'Because they facilitate and support the primary and secondary production processes rather than producing physical goods themselves.' },
        { front: 'Give an example of an economic activity that connects all three sectors.', back: 'Making sugar: Sugarcane farming (Primary) → Refining into crystal sugar in a factory (Secondary) → Transporting and selling in grocery stores (Tertiary).' }
      ]
    }
  ]
};
