import { Textbook, EducationalVideo } from './textbookCatalogue';

export const class7SocialSciencePart1Textbook: Textbook = {
  id: 'class7_social_science_part1_ncert',
  classLevel: 'Class 7',
  subject: 'Social Science',
  title: 'Class 7 Social Science — Part 1 (NCERT Exploring Society: India and Beyond)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?gees1=0-12',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-10',
  status: 'active',
  chapterCount: 12,
  coverColor: 'from-emerald-700 via-teal-700 to-cyan-800',
  chapters: [
    {
      id: 'c7_soc_p1_ch1',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: Geographical Diversity of India',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=1-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores the physical physiography of the Indian subcontinent: Northern Himalayan Mountain Wall, Northern River Plains (Indus, Ganga, Brahmaputra), Peninsular Plateau (Malwa, Deccan), Coastal Plains (Western and Eastern Ghats), Thar Desert, and Island groups (Andaman & Nicobar, Lakshadweep). Examines how diverse topography shapes regional agriculture, settlements, flora, and fauna.',
      keyConcepts: [
        'Major Physiographic Divisions: Himalayas, Northern Plains, Peninsular Plateau, Indian Desert, Coastal Plains, and Islands.',
        'Himalayan Ranges: Himadri (Greater Himalayas), Himachal (Lesser Himalayas), and Shiwaliks (Outer Himalayas).',
        'River Systems of the Northern Plains: Alluvial silt deposition, perennial rivers, and agricultural fertility.',
        'Peninsular Plateau: Ancient crystalline rocks, rift valleys of Narmada and Tapi, and black soil tracts of the Deccan Trap.',
        'Ecological Diversity: Endemic wildlife, bio-reserves, and adaptation of human communities to topography.'
      ],
      definitions: [
        { term: 'Physiography', definition: 'The physical geography and natural features of the Earth’s surface.' },
        { term: 'Alluvial Soil', definition: 'Rich, fertile soil deposited by flowing rivers in river valleys and floodplains.' },
        { term: 'Deccan Trap', definition: 'A vast volcanic basalt plateau region in western and central India renowned for black cotton soil.' }
      ],
      practiceQuestions: [
        'Name the three parallel longitudinal ranges of the Himalayas and describe their characteristics.',
        'Why are the Northern Plains of India so densely populated?',
        'Differentiate between the Western Coastal Plain and the Eastern Coastal Plain.',
        'Explain how the Thar Desert influences the local lifestyle and water conservation practices.'
      ],
      mcqs: [
        {
          question: 'Which is the oldest landmass in India?',
          options: ['The Northern Plains', 'The Himalayas', 'The Peninsular Plateau', 'The Coastal Plains'],
          answer: 2,
          explanation: 'The Peninsular Plateau was formed from the breaking and drifting of the ancient Gondwanaland.'
        },
        {
          question: 'Which island group of India is situated in the Arabian Sea?',
          options: ['Andaman Islands', 'Nicobar Islands', 'Lakshadweep Islands', 'Sri Lanka'],
          answer: 2,
          explanation: 'Lakshadweep is a group of coral islands located in the Arabian Sea off the Malabar coast.'
        }
      ],
      flashcards: [
        { front: 'What is the highest mountain peak situated entirely within India?', back: 'Kangchenjunga (8,586 meters) in Sikkim.' },
        { front: 'What type of soil is predominantly found in the Deccan Plateau?', back: 'Black soil (Regur), ideal for cotton cultivation.' },
        { front: 'Which river flows westwards through a rift valley into the Arabian Sea?', back: 'Narmada (along with Tapi).' }
      ]
    },
    {
      id: 'c7_soc_p1_ch2',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: Understanding the Weather',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=2-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Analyzes atmospheric conditions and the scientific parameters that determine day-to-day weather: atmospheric temperature, air pressure, humidity, cloud cover, precipitation, and wind direction/speed. Introduces meteorological measuring instruments (thermometer, barometer, hygrometer, anemometer, rain gauge) and weather maps.',
      keyConcepts: [
        'Weather vs. Climate: Day-to-day atmospheric variability vs. long-term thirty-year atmospheric averages.',
        'Elements of Weather: Temperature, Atmospheric Pressure, Wind velocity and direction, Humidity, and Precipitation.',
        'Meteorological Instruments: Maximum-Minimum Thermometer, Barometer, Hygrometer, Anemometer, Wind Vane, and Rain Gauge.',
        'Air Pressure and Wind: Movement of air from high-pressure zones to low-pressure depressions.',
        'Condensation & Precipitation: Cloud formation, dew point, rainfall types (convectional, orographic, cyclonic).'
      ],
      definitions: [
        { term: 'Weather', definition: 'The day-to-day state of the atmosphere at a particular place with respect to temperature, humidity, wind, and rain.' },
        { term: 'Atmospheric Pressure', definition: 'The force exerted by the weight of air molecules per unit area on the Earth’s surface.' },
        { term: 'Humidity', definition: 'The quantity of water vapor present in the atmosphere at any given temperature.' }
      ],
      practiceQuestions: [
        'Explain the difference between weather and climate with appropriate real-world examples.',
        'Why does atmospheric pressure decrease as we climb higher up a mountain?',
        'Describe how a rain gauge is used to measure precipitation in millimeters.',
        'What causes wind to blow from one region to another?'
      ],
      mcqs: [
        {
          question: 'Which instrument is used to measure atmospheric pressure?',
          options: ['Thermometer', 'Barometer', 'Anemometer', 'Hygrometer'],
          answer: 1,
          explanation: 'A barometer measures atmospheric air pressure, typically in millibars (mb) or inches of mercury.'
        },
        {
          question: 'Warm air is ______ and exerts ______ pressure than cold air.',
          options: ['heavier; higher', 'lighter; lower', 'lighter; higher', 'heavier; lower'],
          answer: 1,
          explanation: 'Warm air expands and becomes less dense, rising to create a low-pressure area.'
        }
      ],
      flashcards: [
        { front: 'What is measured by an anemometer?', back: 'Wind speed.' },
        { front: 'What is relative humidity?', back: 'The ratio of actual water vapor in the air to the maximum amount it can hold at that temperature, expressed as a percentage.' },
        { front: 'What is orographic rainfall?', back: 'Rain produced when moisture-laden air is forced to rise over a mountain range (e.g., Western Ghats).' }
      ]
    },
    {
      id: 'c7_soc_p1_ch3',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: Climates of India',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=3-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Investigates the monsoon climate of India, climatic controls (latitude, altitude, pressure and wind systems, distance from the sea, ocean currents, relief features), the cycle of Indian seasons (Winter, Summer, Advancing Southwest Monsoon, Retreating Northeast Monsoon), the spatial distribution of rainfall, and the role of the monsoon as a unifying cultural and economic bond.',
      keyConcepts: [
        'Tropical Monsoon Climate: Characteristics of seasonal reversal in wind directions.',
        'The Mechanism of the Indian Monsoon: Differential heating of land and sea, shift of the ITCZ, Tibetan plateau heating, and jet streams.',
        'Four Primary Seasons: Cold Weather Season, Hot Weather Season, Advancing Monsoon, and Retreating Monsoon.',
        'Rainfall Distribution: Heavy rainfall belts (Western Ghats, Northeast India) vs. rain-shadow arid belts (Thar, Ladakh).',
        'Monsoon as a Unifying Bond: Agricultural rhythms, festivals, and water replenishment across the nation.'
      ],
      definitions: [
        { term: 'Monsoon', definition: 'Seasonal wind system that changes direction with the seasons, derived from the Arabic word "mausim" meaning season.' },
        { term: 'ITCZ', definition: 'Inter-Tropical Convergence Zone: a broad trough of low pressure in equatorial latitudes where northeast and southeast trade winds converge.' },
        { term: 'Rain Shadow Area', definition: 'A dry, sheltered area on the leeward side of a mountainous barrier that receives minimal rainfall.' }
      ],
      practiceQuestions: [
        'Why does Mawsynram receive the highest average annual rainfall in the world?',
        'Explain why Chennai receives most of its rainfall during winter from retreating northeast monsoons.',
        'How does the presence of the Himalayas protect northern India during winter?',
        'Describe the economic significance of the South-West Monsoon for Indian agriculture.'
      ],
      mcqs: [
        {
          question: 'Which place in India receives the highest rainfall in the world?',
          options: ['Cherrapunji', 'Mawsynram', 'Mahabaleshwar', 'Agumbe'],
          answer: 1,
          explanation: 'Mawsynram in the Khasi Hills of Meghalaya receives the highest recorded average annual rainfall on Earth.'
        },
        {
          question: 'The hot and dry winds blowing over northern plains during summer afternoons are called:',
          options: ['Kaal Baisakhi', 'Mango Showers', 'Loo', 'Blossom Showers'],
          answer: 2,
          explanation: 'Loo is the strong, gusty, hot and dry wind blowing across the northern and northwestern plains in May and June.'
        }
      ],
      flashcards: [
        { front: 'What is the leeward side of a mountain?', back: 'The sheltered side away from the wind that receives very little rain (rain shadow zone).' },
        { front: 'Which state is the first to receive the Southwest Monsoon in mainland India?', back: 'Kerala, typically around June 1st.' },
        { front: 'What are "Mango Showers"?', back: 'Pre-monsoon showers in Kerala and coastal Karnataka that aid in the early ripening of mangoes.' }
      ]
    },
    {
      id: 'c7_soc_p1_ch4',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: New Beginnings: Cities and States',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=4-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Charts the rise of the Second Urbanization in the Ganga basin around 600 BCE. Explores the emergence of Janapadas and Mahajanapadas (Magadha, Kosala, Vatsa, Vajji), iron technology, agricultural surplus, taxation, standing armies, fortified capitals, and republican confederacies (Ganas / Sanghas).',
      keyConcepts: [
        'From Janapadas to Mahajanapadas: Evolution of territorial tribal settlements into centralized kingdoms and republics.',
        'The Sixteen Mahajanapadas: Identifying key states on historical maps (Magadha, Avanti, Gandhara, Vajji).',
        'Rise of Magadha as an Imperial Power: Natural resources, iron ore deposits, fertile alluvial soils, river transport, and elephant infantry.',
        'Vajji and the Gana-Sanghas: Democratic and oligarchic governance systems where decisions were made through assemblies.',
        'Iron Technology & Agricultural Revolution: Iron ploughshares, wet-paddy transplantation, and taxation systems (Bhaga).'
      ],
      definitions: [
        { term: 'Mahajanapada', definition: 'Great territorial realms or kingdoms in ancient northern and central India that flourished from the 6th to 4th centuries BCE.' },
        { term: 'Gana or Sangha', definition: 'An ancient republican or oligarchic assembly system where power was shared among a council of leaders.' },
        { term: 'Bhaga', definition: 'The standard agricultural tax collected by rulers, usually fixed at one-sixth (1/6th) of the total produce.' }
      ],
      practiceQuestions: [
        'What geographical and economic advantages helped Magadha become the most powerful Mahajanapada?',
        'How did the governance in the Vajji confederacy differ from hereditary monarchies like Magadha?',
        'Explain how the use of iron tools transformed agriculture in the middle Gangetic plains.',
        'Why did rulers of Mahajanapadas build massive stone and brick fortification walls around their cities?'
      ],
      mcqs: [
        {
          question: 'What was the capital of the Vajji Ganasangha?',
          options: ['Rajagriha', 'Pataliputra', 'Vaishali', 'Ujjain'],
          answer: 2,
          explanation: 'Vaishali was the capital of the Licchavis and the Vajji confederacy.'
        },
        {
          question: 'What proportion of agricultural crop yield was typically paid as tax (Bhaga) to the king?',
          options: ['1/2', '1/4', '1/6', '1/10'],
          answer: 2,
          explanation: 'The tax on crops was known as Bhaga (share) and was usually fixed at 1/6th of the harvest.'
        }
      ],
      flashcards: [
        { front: 'What does the word "Janapada" literally mean?', back: '"The land where a jana (tribe or people) sets its foot and settles down."' },
        { front: 'What was the earliest capital of Magadha before Pataliputra?', back: 'Rajagriha (modern Rajgir in Bihar), surrounded by five hills.' },
        { front: 'Name two famous rulers who expanded the empire of Magadha.', back: 'Bimbisara and his son Ajatashatru.' }
      ]
    },
    {
      id: 'c7_soc_p1_ch5',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: The Rise of Empires',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=5-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Focuses on the founding and administration of India’s first pan-subcontinental empire under the Mauryas. Explores Chandragupta Maurya, Chanakya (Kautilya) and the Arthashastra, Megasthenes’ Indika, Ashoka the Great, the Kalinga War, Ashoka’s Dhamma, edicts carved on rocks and pillars, administrative machinery, and the Lion Capital of Sarnath.',
      keyConcepts: [
        'Difference Between a Kingdom and an Empire: Scale of territory, standing armies, vast revenue bureaucracy, and provinces.',
        'Chandragupta Maurya and Chanakya: Overthrow of the Nanda dynasty, central bureaucracy, and statecraft in the Arthashastra.',
        'Megasthenes’ Account: Greek ambassador in Pataliputra, recording city administration, palace architecture, and social divisions.',
        'Emperor Ashoka and the Kalinga War (261 BCE): Tragic bloodshed, remorse, and renunciation of military conquest (Bherighosha to Dhammaghosha).',
        'Ashoka’s Dhamma: Ethical code of compassion, non-violence (Ahimsa), religious tolerance, filial piety, and welfare of subjects.',
        'Inscriptions & Epigraphy: Ashokan edicts in Prakrit (Brahmi and Kharosthi scripts) spread across the subcontinent.'
      ],
      definitions: [
        { term: 'Dhamma', definition: 'The Prakrit word for the Sanskrit term Dharma, referring to Ashoka’s moral and ethical principles for righteous living.' },
        { term: 'Dhamma Mahamattas', definition: 'Special royal officials appointed by Emperor Ashoka to travel across the empire and propagate Dhamma.' },
        { term: 'Tribute', definition: 'Payments collected not on a fixed periodic basis like taxes, but more or less willingly when people were able to give.' }
      ],
      practiceQuestions: [
        'How did the Kalinga War transform Emperor Ashoka’s philosophy of rule?',
        'Describe the administrative structure of the Mauryan Empire centered at Pataliputra.',
        'What were the core moral teachings included in Ashoka’s policy of Dhamma?',
        'Explain the cultural and symbolic significance of the Lion Capital at Sarnath for modern India.'
      ],
      mcqs: [
        {
          question: 'In which script were the majority of Ashoka’s inscriptions written in India?',
          options: ['Devanagari', 'Brahmi', 'Greek', 'Tamil'],
          answer: 1,
          explanation: 'Most Ashokan edicts were written in the Prakrit language using the ancient Brahmi script.'
        },
        {
          question: 'Who was the author of the treatise Arthashastra?',
          options: ['Megasthenes', 'Chanakya (Kautilya)', 'Ashoka', 'Banabhatta'],
          answer: 1,
          explanation: 'Chanakya (also known as Kautilya or Vishnugupta), Chandragupta’s prime minister and mentor, authored the Arthashastra.'
        }
      ],
      flashcards: [
        { front: 'What war caused Ashoka to renounce military conquests?', back: 'The Kalinga War (fought in modern-day coastal Odisha).' },
        { front: 'What is India’s National Emblem adapted from?', back: 'The Ashokan Lion Capital at Sarnath.' },
        { front: 'Who was the Greek ambassador sent by Seleucus Nicator to Chandragupta Maurya’s court?', back: 'Megasthenes.' }
      ]
    },
    {
      id: 'c7_soc_p1_ch6',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: The Age of Reorganisation',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=6-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Surveys the political, commercial, and cultural dynamics in post-Mauryan India (200 BCE - 300 CE). Explores northwest powers (Indo-Greeks, Shakas, Kushanas and King Kanishka), the Deccan under the Satavahanas (Gautamiputra Satakarni), southern kingdoms of the Sangam era (Cheras, Cholas, Pandyas), the trans-continental Silk Route, maritime Roman trade, and early Buddhist art (Gandhara and Mathura schools).',
      keyConcepts: [
        'Regional Kingdoms in North and Deccan: Shungas, Kushanas, and Satavahanas ("Lords of Dakshinapatha").',
        'Kanishka and the Kushana Empire: Fourth Buddhist Council, patronage of Mahayana Buddhism, and minting of gold coins.',
        'The Southern Peninsula and the Muventar: The three crowned kings of Tamilakam (Cholas, Cheras, Pandyas) during the Sangam age.',
        'The Silk Route and International Commerce: Trade in spices, fine textiles, semi-precious gems, and silk connecting Rome, India, and China.',
        'Artistic Renaissance: Distinctive styles of Buddhist sculpture in Gandhara (Greco-Roman aesthetic) and Mathura (indigenous red sandstone).'
      ],
      definitions: [
        { term: 'Dakshinapatha', definition: 'The great southern trade route connecting northern India with the Deccan and southern ports.' },
        { term: 'Muventar', definition: 'A Tamil word meaning "three chiefs", used in Sangam literature for the heads of the Chola, Chera, and Pandya families.' },
        { term: 'Mahayana Buddhism', definition: 'A major Buddhist tradition emphasizing the devotion to Bodhisattvas and worship of Buddha images.' }
      ],
      practiceQuestions: [
        'Why was controlling the Silk Route advantageous for kings like the Kushanas?',
        'Describe the overseas maritime trade between southern India and the Roman Empire.',
        'Compare the artistic features of the Gandhara and Mathura schools of sculpture.',
        'Who were the Satavahanas, and why were they called the "Lords of Dakshinapatha"?'
      ],
      mcqs: [
        {
          question: 'Which Kushana ruler organized the Fourth Buddhist Council in Kashmir?',
          options: ['Kanishka', 'Kadphises I', 'Huvishka', 'Ashoka'],
          answer: 0,
          explanation: 'King Kanishka convened the Fourth Buddhist Council where Buddhist scholars debated scriptures and composed commentaries.'
        },
        {
          question: 'Which ancient coastal site near Puducherry served as a major Indo-Roman trading port?',
          options: ['Arikamedu', 'Lothal', 'Mamallapuram', 'Puhar'],
          answer: 0,
          explanation: 'Arikamedu was an active port from 200 BCE to 200 CE where Roman amphorae, pottery, and coins were discovered.'
        }
      ],
      flashcards: [
        { front: 'Who was the most prominent Satavahana ruler?', back: 'Gautamiputra Satakarni.' },
        { front: 'Which three dynasties were called "Muventar" in Sangam literature?', back: 'The Cholas, the Cheras, and the Pandyas.' },
        { front: 'What major trade route connected China to the Mediterranean world through Central Asia and northwest India?', back: 'The Silk Route.' }
      ]
    },
    {
      id: 'c7_soc_p1_ch7',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: The Gupta Era: An Age of Tireless Creativity',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=7-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores the political unity and cultural golden age under the Gupta dynasty (4th to 6th century CE). Studies Chandragupta I, Samudragupta and the Allahabad Pillar Inscription (Prayag Prashasti by Harishena), Chandragupta II (Vikramaditya), achievements in literature (Kalidasa), mathematics and astronomy (Aryabhata, Varahamihira), medicine (Ayurveda, Sushruta tradition), metallurgy (Iron Pillar of Delhi), and Ajanta wall frescoes.',
      keyConcepts: [
        'Samudragupta’s Military Campaigns: The Allahabad Prashasti detailing conquests across Aryavarta, Dakshinapatha, and forest kingdoms.',
        'Chandragupta II Vikramaditya: Defeat of the Western Kshatrapas, flourishing court of Nine Gems (Navaratnas).',
        'Scientific Revolutions: Aryabhata’s Aryabhatiya — earth’s rotation, calculation of solar/lunar eclipses, value of $\\pi$, and zero place-value system.',
        'Classical Sanskrit Literature: Kalidasa’s masterpieces (Abhijnanashakuntalam, Meghaduta).',
        'Engineering and Metallurgy: The rust-resistant Iron Pillar at Mehrauli, Delhi, standing for over 1600 years without corrosion.',
        'Nalanda University: The world-renowned residential center of higher learning attracting scholars from China, Korea, and Tibet.'
      ],
      definitions: [
        { term: 'Prashasti', definition: 'A Sanskrit word meaning "in praise of", an inscription composed by court poets eulogizing the ruler.' },
        { term: 'Navaratnas', definition: 'The legendary "Nine Gems" or luminaries in arts, sciences, and literature in the court of Chandragupta II.' },
        { term: 'Aryabhatiya', definition: 'The seminal Sanskrit astronomical and mathematical treatise authored by astronomer Aryabhata in 499 CE.' }
      ],
      practiceQuestions: [
        'What historical information does the Allahabad Pillar Prashasti provide about Samudragupta’s policies towards different rulers?',
        'Describe Aryabhata’s contributions to astronomy and mathematics during the Gupta age.',
        'Why is the Iron Pillar of Delhi considered a marvel of ancient Indian metallurgy?',
        'How did Nalanda University foster intellectual exchange and Buddhist scholarship across Asia?'
      ],
      mcqs: [
        {
          question: 'Who composed the famous Allahabad Prashasti in praise of Samudragupta?',
          options: ['Kalidasa', 'Harishena', 'Banabhatta', 'Ravikirti'],
          answer: 1,
          explanation: 'Harishena, court poet and minister of Samudragupta, inscribed the poetic prashasti on the Ashokan pillar at Prayagraj.'
        },
        {
          question: 'Which ancient astronomer proposed that the Earth is spherical and rotates on its own axis?',
          options: ['Aryabhata', 'Brahmagupta', 'Varahamihira', 'Bhaskara I'],
          answer: 0,
          explanation: 'Aryabhata correctly deduced that the day-night cycle is caused by the rotation of the Earth on its axis.'
        }
      ],
      flashcards: [
        { front: 'Who assumed the title "Vikramaditya" after defeating the Shakas?', back: 'Chandragupta II.' },
        { front: 'Where are the world-famous rock-cut Buddhist caves with exquisite frescoes located?', back: 'Ajanta Caves in Maharashtra.' },
        { front: 'Which Chinese pilgrim visited India during the reign of Harsha and studied at Nalanda?', back: 'Xuanzang (Hiuen Tsang).' }
      ]
    },
    {
      id: 'c7_soc_p1_ch8',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 8,
      chapterTitle: 'Chapter 8: How the Land Becomes Sacred',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=8-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores cultural geography and the concept of "Tirtha" (sacred crossing), investigating how rivers, mountains, groves, temples, stupas, and pilgrim routes transform natural landscapes into sacred geography across India. Examines sacred groves (Devrais/Kavu), Pancha Tirthas, Himalayan shrines, Buddhist pilgrimage circuits (Lumbini, Bodh Gaya, Sarnath, Kushinagar), and syncretic Sufi dargahs.',
      keyConcepts: [
        'Concept of Tirtha: A physical ford or crossing place that symbolizes spiritual elevation and moral purification.',
        'Sacred Rivers and Waters: Reverence for the Sapta Sindhu, Ganga, Yamuna, Narmada, Godavari, and sacred temple tanks.',
        'Sacred Groves (Community Forest Conservation): Indigenous protection of biodiversity through spiritual taboo in Khasi hills, Western Ghats, and Rajasthan (Orans).',
        'Buddhist and Jain Pilgrimage Sites: Stupas and Viharas (Sanchi, Bodh Gaya, Shravanabelagola, Mount Abu).',
        'Cultural Synthesis & Shared Spaces: Shared pilgrimage shrines, Bhakti-Sufi pilgrim centers, and fairs (Kumbh Mela, Urs).'
      ],
      definitions: [
        { term: 'Tirtha', definition: 'A holy site or place of pilgrimage in Indian religious traditions, literally meaning a ford or crossing place.' },
        { term: 'Sacred Grove', definition: 'A patch of natural forest dedicated to local deities, preserved untouched by tribal and rural communities.' },
        { term: 'Stupa', definition: 'A semi-spherical mound structure containing Buddhist relics, circumambulated in devotion (Pradakshina).' }
      ],
      practiceQuestions: [
        'How have sacred groves contributed to the conservation of biodiversity and endemic plant species in India?',
        'Explain the cultural meaning of the word "Tirtha" and how natural features become pilgrimage sites.',
        'Describe the major holy sites associated with the life and enlightenment of Gautama Buddha.',
        'Why do pilgrim centers often develop into bustling commercial, craft, and urban centers?'
      ],
      mcqs: [
        {
          question: 'What is a sacred grove called in Kerala and the Western Ghats?',
          options: ['Oran', 'Kavu / Sarpa Kavu', 'Devrai', 'Bishnoi'],
          answer: 1,
          explanation: 'Sacred groves in Kerala are traditionally called Kavu or Sarpa Kavu, dedicated to snake deities and ancestral spirits.'
        },
        {
          question: 'Where did the Buddha achieve supreme enlightenment under the Bodhi tree?',
          options: ['Sarnath', 'Lumbini', 'Bodh Gaya', 'Kushinagar'],
          answer: 2,
          explanation: 'Gautama Buddha attained supreme enlightenment at Bodh Gaya in Bihar.'
        }
      ],
      flashcards: [
        { front: 'What is Pradakshina in Indian sacred architecture?', back: 'The clockwise circumambulation around a sacred sanctum, stupa, or deity.' },
        { front: 'Name four sacred pilgrimage centers established in the four corners of India by Adi Shankaracharya.', back: 'Badrinath (North), Dwarka (West), Puri (East), and Sringeri / Rameshwaram (South).' },
        { front: 'How did sacred ecology protect trees in Rajasthan?', back: 'Through traditions like the Bishnoi community protecting Khejri trees and blackbucks.' }
      ]
    },
    {
      id: 'c7_soc_p1_ch9',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 9,
      chapterTitle: 'Chapter 9: From the Rulers to the Ruled: Types of Governments',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=9-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces the core concepts of political governance, the role of government in society, and comparative political systems. Contrasts Monarchy, Dictatorship/Authoritarian regimes, and Representative Democracy. Discusses the three branches of government (Legislature, Executive, Judiciary) and the foundational principles of popular sovereignty and the rule of law.',
      keyConcepts: [
        'Why Do Societies Need a Government?: Maintaining law and order, providing public services (health, education, roads), and defending borders.',
        'Forms of Government: Absolute/Constitutional Monarchy, Authoritarian Dictatorship, and Democracy.',
        'Essential Features of a Democracy: People’s participation through free and fair elections, fundamental rights, and accountability of rulers.',
        'Three Organs of Government: Legislature (makes laws), Executive (implements laws), and Judiciary (interprets laws and resolves disputes).',
        'Levels of Government: Local (Panchayats/Municipalities), State (State Legislative Assembly), and National (Parliament of India).'
      ],
      definitions: [
        { term: 'Democracy', definition: 'A system of government where supreme political power rests with the people, exercised directly or through elected representatives.' },
        { term: 'Monarchy', definition: 'A form of government with a monarch (king or queen) at the head, where succession is typically hereditary.' },
        { term: 'Rule of Law', definition: 'The constitutional principle that all persons and institutions are accountable to laws that are publicly promulgated and equally enforced.' }
      ],
      practiceQuestions: [
        'Differentiate between a democratic government and a monarchy with respect to decision-making and accountability.',
        'Why is the separation of powers among Legislature, Executive, and Judiciary vital in a constitutional democracy?',
        'Give two examples of public goods and services that only a government can effectively provide for all citizens.',
        'What gives legitimacy to democratic rulers that authoritarian dictators lack?'
      ],
      mcqs: [
        {
          question: 'In a representative democracy, who holds the ultimate sovereign political power?',
          options: ['The Prime Minister', 'The Military General', 'The Citizens / People', 'The Chief Justice'],
          answer: 2,
          explanation: 'In a democracy, sovereignty originates from the people who elect their representatives through voting.'
        },
        {
          question: 'Which organ of the government is primarily responsible for implementing and enforcing laws?',
          options: ['The Legislature', 'The Executive', 'The Judiciary', 'The Media'],
          answer: 1,
          explanation: 'The Executive branch (Ministers and civil administration) is responsible for putting laws into practical effect.'
        }
      ],
      flashcards: [
        { front: 'What are the three levels of government in India?', back: 'Central (Union) government, State government, and Local government (Panchayati Raj and Municipalities).' },
        { front: 'What is Universal Adult Suffrage?', back: 'The right of all adult citizens (18 years and above in India) to vote without discrimination based on wealth, caste, or gender.' },
        { front: 'What is the primary role of the Judiciary?', back: 'To settle legal disputes, uphold the Constitution, and protect fundamental rights.' }
      ]
    },
    {
      id: 'c7_soc_p1_ch10',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 10,
      chapterTitle: 'Chapter 10: The Constitution of India — An Introduction',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=10-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores the foundational supreme law of the land: the Constitution of India. Studies the drafting by the Constituent Assembly under Dr. B.R. Ambedkar, the philosophy inscribed in the Preamble (Sovereign, Socialist, Secular, Democratic Republic; Justice, Liberty, Equality, Fraternity), Fundamental Rights, Fundamental Duties, Directive Principles of State Policy, and federal structure.',
      keyConcepts: [
        'What is a Constitution?: The supreme legal document defining the powers of state organs and guaranteeing citizen rights.',
        'The Constituent Assembly: Composition, debates, consensus, and the role of Dr. B.R. Ambedkar as Chairman of the Drafting Committee.',
        'The Preamble as the Soul of the Constitution: Sovereign, Socialist, Secular, Democratic Republic; Justice, Liberty, Equality, Fraternity.',
        'Fundamental Rights (Part III): Right to Equality, Freedom, Protection against Exploitation, Freedom of Religion, Cultural & Educational Rights, Constitutional Remedies.',
        'Secularism in the Indian Context: Principled equal distance and equal respect for all religious faiths by the state.',
        'Federalism: Division of powers between the Union Government and the States via Union, State, and Concurrent Lists.'
      ],
      definitions: [
        { term: 'Preamble', definition: 'An introductory statement in a constitution which states the core philosophy, source of authority, and guiding objectives of the nation.' },
        { term: 'Secularism', definition: 'The constitutional principle that the state has no official religion and treats all religions equally.' },
        { term: 'Sovereignty', definition: 'The absolute and independent authority of a state to govern itself and make laws without external interference.' }
      ],
      practiceQuestions: [
        'Explain the core ideals enshrined in the Preamble to the Indian Constitution.',
        'Why is Dr. B.R. Ambedkar revered as the "Father of the Indian Constitution"?',
        'How does the Right to Constitutional Remedies act as the guardian of all other Fundamental Rights?',
        'Describe the meaning of "Federalism" in India and how powers are shared between Centre and States.'
      ],
      mcqs: [
        {
          question: 'On what historic date was the Constitution of India formally adopted by the Constituent Assembly?',
          options: ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1948'],
          answer: 1,
          explanation: 'The Constitution was adopted on 26 November 1949 (celebrated as Constitution Day) and came into effect on 26 January 1950 (Republic Day).'
        },
        {
          question: 'Who served as the Chairman of the Drafting Committee of the Constituent Assembly?',
          options: ['Jawaharlal Nehru', 'Dr. Rajendra Prasad', 'Dr. B.R. Ambedkar', 'Sardar Vallabhbhai Patel'],
          answer: 2,
          explanation: 'Dr. Bhimrao Ramji Ambedkar served as the Chairman of the Drafting Committee.'
        }
      ],
      flashcards: [
        { front: 'How long did the Constituent Assembly take to draft the Indian Constitution?', back: 'Almost 3 years (2 years, 11 months, and 18 days).' },
        { front: 'What does "Republic" mean in the Preamble?', back: 'The head of state (the President) is elected by the people, not a hereditary monarch.' },
        { front: 'Which Fundamental Right did Dr. Ambedkar call the "Heart and Soul" of the Constitution?', back: 'The Right to Constitutional Remedies (Article 32).' }
      ]
    },
    {
      id: 'c7_soc_p1_ch11',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 11,
      chapterTitle: 'Chapter 11: From Barter to Money',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=11-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Traces the historical evolution of trade mediums from barter to modern digital payments. Explores the limitations of barter (the double coincidence of wants), commodity money (cattle, grain, cowrie shells), metallic coinage (punch-marked coins, gold, silver), paper currency backed by central banks, and modern banking forms (cheques, debit cards, UPI, digital wallets).',
      keyConcepts: [
        'The Barter System: Direct exchange of goods without the use of money, and the problem of Double Coincidence of Wants.',
        'Functions of Money: Medium of exchange, Unit of account, Store of value, and Standard for deferred payments.',
        'Evolution of Currency: Commodity money $\\rightarrow$ Metallic coins (punch-marked coins, dinars) $\\rightarrow$ Paper currency $\\rightarrow$ Digital electronic money.',
        'Fiat Currency & Legal Tender: Why modern paper currency has value even though paper itself is not intrinsically precious (backed by RBI guarantee).',
        'Digital Payments in India: ATMs, Net Banking, UPI (Unified Payments Interface), QR code transactions, and financial inclusion.'
      ],
      definitions: [
        { term: 'Barter System', definition: 'An ancient system of exchange where goods and services are directly traded for other goods and services without using money.' },
        { term: 'Double Coincidence of Wants', definition: 'A situation where two economic parties each possess something the other desires and are willing to make an exchange.' },
        { term: 'Legal Tender', definition: 'Currency that must be legally accepted as payment for any debt within a jurisdiction by law.' }
      ],
      practiceQuestions: [
        'What is the "double coincidence of wants"? Explain why this condition made the barter system difficult and inefficient.',
        'Why does a ₹500 banknote possess value even though it is just a piece of paper?',
        'How has the Unified Payments Interface (UPI) transformed everyday transactions in small shops and vegetable markets in India?',
        'List the four key economic functions performed by money.'
      ],
      mcqs: [
        {
          question: 'Which of the following is essential for the barter system to work?',
          options: ['Gold coins', 'Double coincidence of wants', 'Bank passbook', 'Credit rating'],
          answer: 1,
          explanation: 'In barter, both individuals must mutually desire what the other has to trade (double coincidence of wants).'
        },
        {
          question: 'Which institution issues currency notes in India on behalf of the Central Government?',
          options: ['State Bank of India', 'Reserve Bank of India (RBI)', 'Ministry of Finance', 'NITI Aayog'],
          answer: 1,
          explanation: 'The Reserve Bank of India (RBI) is the supreme central monetary authority authorized to issue currency banknotes.'
        }
      ],
      flashcards: [
        { front: 'What were the earliest metallic coins in ancient India called?', back: 'Punch-marked coins (mostly silver and copper).' },
        { front: 'What does UPI stand for?', back: 'Unified Payments Interface.' },
        { front: 'Why was cowrie shell used as money in ancient trade?', back: 'Because it was durable, uniform, countable, and difficult to counterfeit.' }
      ]
    },
    {
      id: 'c7_soc_p1_ch12',
      bookId: 'class7_social_science_part1_ncert',
      chapterNumber: 12,
      chapterTitle: 'Chapter 12: Understanding Markets',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees1=12-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Analyzes markets as institutional spaces where buyers and sellers interact to exchange commodities. Explores weekly markets (haats), neighbourhood corner shops, shopping complexes, modern supermarkets, and e-commerce platforms. Examines the chain of markets connecting primary producers/farmers to wholesale traders, retail shopkeepers, and ultimate consumers, while addressing inequality and credit vulnerability in agricultural supply chains.',
      keyConcepts: [
        'Types of Markets: Weekly markets (Haats), Neighborhood grocery stores, Shopping complexes and malls, Online e-commerce.',
        'Advantages of Weekly Markets: Competitive prices due to low overheads, bargaining opportunities, and availability of all household items in one location.',
        'The Chain of Markets: Producer/Farmer $\\rightarrow$ Wholesaler (Mandi/APMC) $\\rightarrow$ Retailer $\\rightarrow$ Consumer.',
        'Price Discovery & Intermediaries: How middlemen, transportation, storage, and wastage add margins to the price paid by the final consumer.',
        'Equality in the Marketplace: Comparing earnings of a small street vendor with a corporate shopping mall retailer.',
        'The Role of Cooperatives: How agricultural and dairy cooperatives (like Amul) eliminate predatory middlemen and ensure fair prices for producers.'
      ],
      definitions: [
        { term: 'Wholesale Market', definition: 'A market where goods are bought and sold in large quantities to retailers or other merchants rather than directly to end consumers.' },
        { term: 'Chain of Markets', definition: 'A series of interconnected markets through which goods travel from the original producer to the final buyer.' },
        { term: 'Overhead Costs', definition: 'Ongoing business expenses not directly attributed to creating a product, such as rent, electricity, and permanent employee salaries.' }
      ],
      practiceQuestions: [
        'Why are goods sold in weekly markets often cheaper than those sold in permanent brick-and-mortar shops?',
        'Trace the journey of a shirt from a cotton farmer in Andhra Pradesh to a consumer in a Delhi shopping mall.',
        'How do farmers’ cooperatives help agricultural producers obtain fair prices for their crops?',
        'Explain how online shopping platforms have changed the relationship between consumers and traditional retail markets.'
      ],
      mcqs: [
        {
          question: 'Who acts as the primary link between the wholesale trader and the end consumer?',
          options: ['The manufacturer', 'The retail shopkeeper', 'The transporter', 'The government inspector'],
          answer: 1,
          explanation: 'Retailers purchase goods in moderate quantities from wholesalers and sell them in smaller units directly to consumers.'
        },
        {
          question: 'Why do stallholders in weekly markets not need to hire permanent staff or pay high rents?',
          options: ['They are government employees', 'They operate on temporary open plots with family labor', 'They only sell luxury goods', 'They sell directly to foreign tourists'],
          answer: 1,
          explanation: 'They set up stalls for a day on public land without building rent, using family members for help to keep costs low.'
        }
      ],
      flashcards: [
        { front: 'What is a "Haat"?', back: 'A traditional rural or suburban weekly market held on a specific day of the week.' },
        { front: 'What is a wholesale agricultural market in India called?', back: 'A Mandi (regulated agricultural market).' },
        { front: 'How does an agricultural cooperative help farmers?', back: 'By pooling produce, bargaining collectively for fair prices, and cutting out exploitative middlemen.' }
      ]
    }
  ]
};

export const class7SocialSciencePart2Textbook: Textbook = {
  id: 'class7_social_science_part2_ncert',
  classLevel: 'Class 7',
  subject: 'Social Science',
  title: 'Class 7 Social Science — Part 2 (NCERT Exploring Society: India and Beyond)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?gees2=0-12',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-10',
  status: 'active',
  chapterCount: 12,
  coverColor: 'from-amber-700 via-orange-700 to-rose-800',
  chapters: [
    {
      id: 'c7_soc_p2_ch1',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: The Story of Indian Farming',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=1-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores the rich agrarian history and present reality of Indian agriculture. Covers crop seasons (Kharif, Rabi, Zaid), traditional indigenous techniques, irrigation systems (tanks, stepwells/baolis, canals), organic farming, crop rotation, Green Revolution impacts, and modern sustainable agro-ecological practices.',
      keyConcepts: [
        'Agricultural Seasons: Kharif (monsoon/summer sown), Rabi (winter sown), and Zaid (short summer season).',
        'Major Food & Cash Crops: Rice, wheat, millets (Shree Anna), pulses, sugarcane, cotton, and oilseeds.',
        'Traditional Water Harvesting: Johads in Rajasthan, Ahar-Pyne in Bihar, Baolis/Stepwells, and temple tanks.',
        'The Green Revolution: High Yielding Variety (HYV) seeds, chemical fertilizers, tubewells, and long-term ecological lessons.',
        'Sustainable Farming: Organic agriculture, zero-budget natural farming (ZBNF), and conserving heirloom seed varieties.'
      ],
      definitions: [
        { term: 'Kharif Crops', definition: 'Crops sown at the onset of the monsoon season (June–July) and harvested in autumn (September–October), such as rice and maize.' },
        { term: 'Rabi Crops', definition: 'Crops sown in winter (October–December) and harvested in spring (April–June), such as wheat, barley, and mustard.' },
        { term: 'Shree Anna', definition: 'The honorific national designation for nutrient-dense millets like jowar, bajra, and ragi.' }
      ],
      practiceQuestions: [
        'Differentiate between Kharif and Rabi cropping seasons with two examples of each.',
        'Explain how traditional water conservation structures like Baolis and Johads supported farming in arid regions.',
        'What were the primary benefits and ecological challenges brought by the Green Revolution?',
        'Why are millets referred to as "smart crops" and superfoods in the context of climate change?'
      ],
      mcqs: [
        {
          question: 'Which of the following is a prominent Rabi crop in northern India?',
          options: ['Rice', 'Cotton', 'Wheat', 'Jute'],
          answer: 2,
          explanation: 'Wheat is sown in winter and harvested in spring, making it a classic Rabi crop.'
        },
        {
          question: 'What is a "Johad" traditionally used for in Rajasthan?',
          options: ['Grain storage', 'Rainwater harvesting and groundwater recharge', 'Animal husbandry', 'Silk weaving'],
          answer: 1,
          explanation: 'Johads are earthen check-dams that capture monsoon rainwater to recharge groundwater.'
        }
      ],
      flashcards: [
        { front: 'Name three major millets cultivated in India.', back: 'Jowar (sorghum), Bajra (pearl millet), and Ragi (finger millet).' },
        { front: 'What is crop rotation?', back: 'The practice of growing different types of crops sequentially on the same plot of land to replenish soil nutrients naturally.' },
        { front: 'What crop is known as the "golden fiber"?', back: 'Jute.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch2',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: India and Her Neighbours',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=2-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Examines India’s geopolitical position in South Asia and historical cultural ties with neighboring countries: Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar, Sri Lanka, and the Maldives. Explores shared river basins, mountain borders, maritime straits (Palk Strait), historical trading routes, and collaborative regional partnerships (SAARC, BIMSTEC).',
      keyConcepts: [
        'India’s Strategic Location: At the head of the Indian Ocean, connecting sea routes between East Asia and Europe/Africa.',
        'Land Bordering Neighbours: Pakistan and Afghanistan to the northwest; China, Nepal, and Bhutan to the north; Myanmar and Bangladesh to the east.',
        'Island Neighbours: Sri Lanka (separated by Palk Strait and Gulf of Mannar) and the Maldives in the Indian Ocean.',
        'Shared Cultural and River Heritage: Indus, Ganga, and Brahmaputra river systems; spread of Buddhism, epics, and classical arts.',
        'Regional Co-operation: Initiatives for peace, cross-border energy grids, transit corridors, and climate resilience.'
      ],
      definitions: [
        { term: 'Subcontinent', definition: 'A large, distinct landmass that forms a recognizable subdivision of a continent, physically isolated by mountains and seas.' },
        { term: 'Strait', definition: 'A narrow passage of water connecting two large bodies of water (e.g., the Palk Strait connecting Bay of Bengal with Palk Bay).' },
        { term: 'BIMSTEC', definition: 'Bay of Bengal Initiative for Multi-Sectoral Technical and Economic Cooperation.' }
      ],
      practiceQuestions: [
        'Name all the countries that share land borders with India.',
        'What geographical features separate India from Sri Lanka?',
        'Describe the historical and cultural links between India and Nepal.',
        'Explain how India’s location at the head of the Indian Ocean gives it strategic and commercial advantages.'
      ],
      mcqs: [
        {
          question: 'Which narrow body of water separates India from Sri Lanka?',
          options: ['Suez Canal', 'Palk Strait', 'Strait of Malacca', 'Bering Strait'],
          answer: 1,
          explanation: 'The Palk Strait and the Gulf of Mannar separate the southern coast of Tamil Nadu from northern Sri Lanka.'
        },
        {
          question: 'With which neighbouring country does India share its longest land border?',
          options: ['China', 'Pakistan', 'Bangladesh', 'Nepal'],
          answer: 2,
          explanation: 'India shares its longest land boundary with Bangladesh (over 4,096 kilometers).'
        }
      ],
      flashcards: [
        { front: 'Which two island nations are India’s southern maritime neighbours?', back: 'Sri Lanka and Maldives.' },
        { front: 'Name the Himalayan kingdom known for measuring Gross National Happiness that borders India.', back: 'Bhutan.' },
        { front: 'Which Indian states border Bangladesh?', back: 'West Bengal, Assam, Meghalaya, Tripura, and Mizoram.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch3',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: Empires and Kingdoms: 6th to 10th Centuries',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=3-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Focuses on the emergence of powerful regional dynasties across the Indian subcontinent between the 6th and 10th centuries CE: the Gurjara-Pratiharas in the north and west, the Palas in Bengal and Bihar, the Rashtrakutas in the Deccan, and the Pallavas and early Cholas in the deep south. Explores the Tripartite Struggle for Kannauj, temple architecture, land grants (Brahmadeya), and revenue administration.',
      keyConcepts: [
        'The Tripartite Struggle for Kannauj: Century-long conflict among Gurjara-Pratiharas, Palas, and Rashtrakutas for control of the fertile Ganga plains.',
        'The Rashtrakutas of Manyakheta: Dantidurga, Krishna I, the carving of the monolithic Kailasanatha temple at Ellora.',
        'The Palas of Bengal: Dharmapala, patronage of Mahayana and Vajrayana Buddhism, founding of Vikramashila University.',
        'The Pallavas of Kanchipuram: Rock-cut cave temples and shore temples at Mamallapuram; conflicts with the Chalukyas of Vatapi.',
        'Land Grants & Inscriptions: Copper-plate grants to Brahmins (Brahmadeya) and temples (Devadana), defining village boundaries.'
      ],
      definitions: [
        { term: 'Tripartite Struggle', definition: 'The geopolitical conflict between the Pratihara, Pala, and Rashtrakuta empires for supremacy over Kannauj.' },
        { term: 'Brahmadeya', definition: 'Tax-free land gifted to Brahmanas by kings, documented on copper plates with royal seals.' },
        { term: 'Monolithic Temple', definition: 'A temple carved entirely out of a single enormous living rock, such as the Kailasa temple at Ellora.' }
      ],
      practiceQuestions: [
        'Why was Kannauj a focal prize of contestation among the Gurjara-Pratiharas, Palas, and Rashtrakutas?',
        'Describe the architectural wonder of the Kailasanatha rock-cut temple at Ellora.',
        'How did land grants (Brahmadeya) alter agricultural expansion and village governance?',
        'What were the cultural and artistic achievements of the Pallavas at Mamallapuram?'
      ],
      mcqs: [
        {
          question: 'Which Rashtrakuta king commissioned the carving of the rock-cut Kailasa temple at Ellora?',
          options: ['Dantidurga', 'Krishna I', 'Amoghavarsha', 'Govinda III'],
          answer: 1,
          explanation: 'Rashtrakuta king Krishna I is credited with patronizing the carving of the monolithic Kailasanatha temple at Ellora.'
        },
        {
          question: 'Who founded the famous Vikramashila Buddhist Mahavihara in Bihar?',
          options: ['Gopala', 'Dharmapala', 'Devapala', 'Harsha'],
          answer: 1,
          explanation: 'The Pala emperor Dharmapala founded Vikramashila University, a premier centre of Vajrayana Buddhist scholarship.'
        }
      ],
      flashcards: [
        { front: 'What was the capital of the Pallava dynasty?', back: 'Kanchipuram.' },
        { front: 'What was the capital of the Rashtrakutas?', back: 'Manyakheta (Malkhed in modern Karnataka).' },
        { front: 'Which city was the coveted center of power in the Tripartite Struggle?', back: 'Kannauj in the fertile Gangetic plain.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch4',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: Turning Tides: 11th and 12th Centuries',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=4-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Examines transformative shifts across the subcontinent during the 11th and 12th centuries: the rise of the Imperial Cholas under Rajaraja I and Rajendra I, their powerful navy and Southeast Asian maritime expeditions (Srivijaya), village assemblies (Ur and Sabha) described in the Uttaramerur inscription, the raids of Mahmud of Ghazni, the Rajput kingdoms (Chahamanas/Chauhans), and the Battles of Tarain (1191 and 1192 CE).',
      keyConcepts: [
        'The Imperial Cholas: Centralized administration, royal revenue surveys, irrigation tanks, and bronze sculpture (Nataraja).',
        'Rajaraja I and Rajendra I: Construction of the Brihadisvara temple at Thanjavur and Gangaikondacholapuram; naval expeditions across the Bay of Bengal.',
        'Village Self-Government: Autonomous functioning of the Sabha and committees (Variyam) detailed in the Uttaramerur Inscriptions.',
        'Rajput Kingdoms & Prithviraj Chauhan: The Chahamanas of Shakambhari and Delhi, court poet Chand Bardai (Prithviraj Raso).',
        'Battles of Tarain (1191 & 1192 CE): Conflict between Prithviraj III and Muhammad of Ghor, opening the pathway for the Delhi Sultanate.'
      ],
      definitions: [
        { term: 'Sabha', definition: 'An assembly of prominent Brahmin landowners in South Indian villages that managed irrigation, gardens, and temples.' },
        { term: 'Variyam', definition: 'Specialized executive sub-committees of the village Sabha responsible for specific civic tasks such as water tanks and justice.' },
        { term: 'Kudavolai System', definition: 'The unique lottery balloting method using palm leaves placed in an earthen pot to elect village committee members.' }
      ],
      practiceQuestions: [
        'Explain the election procedure and qualification criteria for members of the village committees recorded in the Uttaramerur inscription.',
        'Why did Rajendra I adopt the title "Gangaikondachola"?',
        'Describe the historical causes and outcomes of the First and Second Battles of Tarain.',
        'What made Chola lost-wax bronze casting, particularly the image of Nataraja, world-renowned?'
      ],
      mcqs: [
        {
          question: 'Which Chola ruler built the magnificent Brihadisvara Temple at Thanjavur?',
          options: ['Rajaraja I', 'Rajendra I', 'Parantaka I', 'Kulothunga I'],
          answer: 0,
          explanation: 'Rajaraja I built the grand Brihadisvara (Rajarajesvaram) temple at Thanjavur around 1010 CE.'
        },
        {
          question: 'In which year was the decisive Second Battle of Tarain fought?',
          options: ['1191 CE', '1192 CE', '1206 CE', '1296 CE'],
          answer: 1,
          explanation: 'The Second Battle of Tarain was fought in 1192 CE between Muhammad of Ghor and Prithviraj Chauhan.'
        }
      ],
      flashcards: [
        { front: 'What unique election method was used in Chola village Sabhas?', back: 'The Kudavolai (pot-ticket) system where names on palm leaves were drawn by a child.' },
        { front: 'What title was taken by Rajendra I after his victorious expedition to the Ganga river?', back: 'Gangaikondachola ("The Chola who conquered the Ganga").' },
        { front: 'Who wrote the epic poem Prithviraj Raso?', back: 'Chand Bardai.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch5',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: India, a Home to Many: Cultural Currents',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=5-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Celebrates the synthesis of diverse cultural traditions, languages, devotional movements, and architecture in medieval India. Explores the Bhakti saints (Alvars, Nayanars, Basaveshwara, Kabir, Mirabai, Guru Nanak, Tulsidas), the Sufi Silsilas (Chishti, Suhrawardi), communal langars, devotional poetry, vernacular languages, and architectural synthesis (Indo-Islamic arches, domes, and minarets).',
      keyConcepts: [
        'The Bhakti Movement: Emphasizing personal love and intense devotion to God over ritualism, caste hierarchies, and priestly intermediaries.',
        'Alvars and Nayanars: Tamil devotional poets devoted to Vishnu (Alvars) and Shiva (Nayanars); compositions in the Divya Prabandham and Tevaram.',
        'Sufism in India: Mystical spiritual path stressing love of humanity, inner purity, and musical gatherings (Sama); Khwaja Moinuddin Chishti of Ajmer.',
        'Basaveshwara and Virashaivism: Social reform in Karnataka, rejection of caste and gender inequality through Vachana literature and Anubhava Mantapa.',
        'Kabir and Guru Nanak: Rejecting orthodox dogma, preaching one formless supreme reality (Nirguna), equality, community kitchens (Langar).',
        'Architectural Innovations: Trabeate vs. Arcuate techniques; blending of local Indian brackets, jali screens, and stone carvings with arches and domes.'
      ],
      definitions: [
        { term: 'Bhakti', definition: 'Devotional worship directed toward one supreme deity, open to all regardless of caste or gender.' },
        { term: 'Silsila', definition: 'A spiritual order, lineage, or chain of transmission in Sufi tradition headed by a master (Pir or Sheikh).' },
        { term: 'Anubhava Mantapa', definition: 'The "Hall of Spiritual Experience" established by Basaveshwara at Kalyana for open democratic philosophical dialogue.' }
      ],
      practiceQuestions: [
        'How did the Bhakti movement challenge established caste orthodoxies and ritual privileges in medieval Indian society?',
        'Describe the philosophy and social impact of the teachings of Guru Nanak Dev Ji.',
        'Compare the Alvars and the Nayanars of South India.',
        'What are the key architectural features of the Arcuate style introduced in medieval monuments?'
      ],
      mcqs: [
        {
          question: 'Who among the following Bhakti saints composed verses known as "Vachanas" in Kannada?',
          options: ['Basaveshwara', 'Kabir', 'Ravidas', 'Namdev'],
          answer: 0,
          explanation: 'Basaveshwara (Basavanna) and the Virashaiva movement expressed spiritual philosophy through concise poetic sayings called Vachanas.'
        },
        {
          question: 'The dargah of the renowned Sufi saint Khwaja Moinuddin Chishti is located at:',
          options: ['Delhi', 'Ajmer', 'Fatehpur Sikri', 'Gulbarga'],
          answer: 1,
          explanation: 'The revered shrine of Khwaja Moinuddin Chishti is situated in Ajmer, Rajasthan.'
        }
      ],
      flashcards: [
        { front: 'What is the compilation of hymns composed by Tamil Vaishnavite Alvar saints called?', back: 'Nalayira Divya Prabandham.' },
        { front: 'What is the concept of Langar initiated by Guru Nanak?', back: 'A common, free community kitchen where all people eat together irrespective of caste, religion, or social status.' },
        { front: 'What architectural technique uses a keystone to support arches over doorways?', back: 'The Arcuate style.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch6',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: The State, the Government, and You',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=6-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores how state governments function in India. Studies the Legislative Assembly (Vidhan Sabha), Members of Legislative Assembly (MLAs), constituencies, forming the government (majority party, ruling party, opposition), the Governor and Chief Minister, cabinet portfolios, debates on the assembly floor, press conferences, and citizen grievance redressal mechanisms.',
      keyConcepts: [
        'Constituencies and MLA Elections: Dividing a state into electoral areas where citizens elect their MLA through universal adult franchise.',
        'Formation of State Government: Role of the political party winning more than half the seats (absolute majority), coalitions, and the Opposition.',
        'The Executive: The Governor (constitutional nominal head) appointing the Chief Minister and Council of Ministers (real executive).',
        'The Legislative Assembly in Action: Debating bills, questioning ministers during Question Hour, passing state budgets.',
        'Government Accountability: How MLAs respond to public crises (water shortage, epidemics), role of press conferences and media scrutiny.',
        'Citizen Participation: Petitions, public interest litigations (PIL), Right to Information (RTI), and public protests.'
      ],
      definitions: [
        { term: 'Constituency', definition: 'A specific geographic area whose resident voters elect a representative to a legislative body.' },
        { term: 'Majority', definition: 'A political situation where a party or coalition wins more than 50% of the total seats in the legislature.' },
        { term: 'Opposition', definition: 'Elected representatives from political parties that are not part of the ruling government, who question and critique state policies.' }
      ],
      practiceQuestions: [
        'How does an MLA become a Chief Minister or a Minister in the State Cabinet?',
        'What is the crucial role played by the Opposition party in a legislative assembly?',
        'Describe what happens during the Question Hour in a State Legislative Assembly.',
        'How can ordinary citizens hold their elected representatives and government departments accountable?'
      ],
      mcqs: [
        {
          question: 'Who is the constitutional head of an Indian state, appointed by the President of India?',
          options: ['The Chief Minister', 'The Governor', 'The Speaker', 'The Chief Justice of High Court'],
          answer: 1,
          explanation: 'The Governor is the nominal constitutional head of state, while the Chief Minister is the head of the government.'
        },
        {
          question: 'To form a government in a state with 140 Assembly seats, how many minimum seats must a party or coalition secure?',
          options: ['70 seats', '71 seats', '60 seats', '100 seats'],
          answer: 1,
          explanation: 'A simple majority requires more than half of the total seats: $(140 / 2) + 1 = 71$ seats.'
        }
      ],
      flashcards: [
        { front: 'What does MLA stand for?', back: 'Member of Legislative Assembly.' },
        { front: 'What is a coalition government?', back: 'A government formed jointly by two or more political parties when no single party wins an absolute majority.' },
        { front: 'What is the tenure of a State Legislative Assembly in India under normal circumstances?', back: '5 years.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch7',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: Infrastructure: Engine of India\'s Development',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=7-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Focuses on the physical and social infrastructure that drives economic growth and human well-being. Examines transport networks (Golden Quadrilateral, dedicated freight corridors, Indian Railways, inland waterways, seaports, air travel), power grids and renewable solar/wind energy parks, telecom/fiber-optic digital connectivity, drinking water pipelines, and social infrastructure (public health centers and schooling).',
      keyConcepts: [
        'Physical vs. Social Infrastructure: Roads, bridges, and energy vs. education, health facilities, and housing.',
        'Transport Corridors: National Highways, Bharatmala Pariyojana, Expressways, and metro rail systems in metropolitan cities.',
        'The Indian Railway Network: Lifeline of the nation, transporting millions of passengers and freight tons daily.',
        'Energy Transition: Moving from coal-dominated thermal energy to renewable solar (International Solar Alliance), wind, and hydroelectric power.',
        'Digital Public Infrastructure (DPI): Aadhaar, digital payments, fiber-optic cable network (BharatNet) connecting gram panchayats.',
        'Water and Sanitation Infrastructure: Jal Jeevan Mission providing functional household tap water connections.'
      ],
      definitions: [
        { term: 'Infrastructure', definition: 'The basic physical and organizational structures and facilities (buildings, roads, power supplies) needed for the operation of a society.' },
        { term: 'Renewable Energy', definition: 'Energy derived from natural sources that are replenished at a higher rate than they are consumed, such as sunlight and wind.' },
        { term: 'Freight Corridor', definition: 'A dedicated high-speed railway corridor exclusively designed to transport commercial freight goods efficiently.' }
      ],
      practiceQuestions: [
        'Why is infrastructure considered the backbone and engine of a developing economy?',
        'How does the expansion of rural roads under PMGSY benefit farmers and village economies?',
        'Explain India’s transition toward solar and wind energy and its significance for climate change.',
        'Differentiate between physical infrastructure and social infrastructure with examples.'
      ],
      mcqs: [
        {
          question: 'What is the highway project connecting Delhi, Mumbai, Chennai, and Kolkata called?',
          options: ['North-South Corridor', 'Golden Quadrilateral', 'Grand Trunk Road', 'Bharatmala Route'],
          answer: 1,
          explanation: 'The Golden Quadrilateral is the high-density highway network linking India’s four mega-metropolises.'
        },
        {
          question: 'Which national mission aims to provide safe and adequate tap water to every rural household in India?',
          options: ['Swachh Bharat Abhiyan', 'Jal Jeevan Mission', 'Smart Cities Mission', 'PM Awas Yojana'],
          answer: 1,
          explanation: 'The Jal Jeevan Mission aims to supply potable tap water to all rural households in India.'
        }
      ],
      flashcards: [
        { front: 'What is the largest transport network under single management in India?', back: 'Indian Railways.' },
        { front: 'Where is the headquarters of the International Solar Alliance (ISA) located?', back: 'Gurugram (Haryana), India.' },
        { front: 'What is BharatNet?', back: 'The government project providing high-speed broadband connectivity to all Gram Panchayats across India.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch8',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 8,
      chapterTitle: 'Chapter 8: Banks and the Magic of Finance',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=8-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces banking institutions, personal financial literacy, and the circulation of credit in an economy. Studies types of bank accounts (Savings, Current, Fixed Deposit), how banks mobilize deposits to extend loans, interest earned vs. interest charged, digital banking (debit cards, net banking, UPI), Self-Help Groups (SHGs), and avoiding predatory informal moneylenders.',
      keyConcepts: [
        'How Banks Operate: Accepting deposits from savers and extending credit/loans to borrowers; the interest rate spread.',
        'Types of Bank Accounts: Savings Account (for everyday savings), Current Account (for businesses), and Fixed Deposit (fixed interest for fixed tenure).',
        'Formal vs. Informal Sources of Credit: Commercial banks and cooperatives vs. private moneylenders charging usurious interest.',
        'Self-Help Groups (SHGs) for Women: Micro-credit, collective savings, empowering rural women entrepreneurs without collateral.',
        'Financial Security & Prudence: Guarding PINs/passwords, avoiding online cyber scams, and the discipline of regular savings.',
        'Pradhan Mantri Jan Dhan Yojana (PMJDY): Financial inclusion ensuring every unbanked household possesses a zero-balance bank account.'
      ],
      definitions: [
        { term: 'Collateral', definition: 'An asset that a borrower pledges as a guarantee to a lender until the loan is fully repaid.' },
        { term: 'Interest Spread', definition: 'The difference between the interest rate charged to borrowers and the interest rate paid to depositors, which forms a bank’s profit.' },
        { term: 'Self-Help Group (SHG)', definition: 'A small voluntary association of 15–20 rural individuals (especially women) who pool savings and provide low-interest loans to members.' }
      ],
      practiceQuestions: [
        'How do commercial banks generate revenue and profit from money deposited by customers?',
        'Compare the benefits of borrowing from a formal bank versus an informal village moneylender.',
        'Explain how Self-Help Groups (SHGs) help women achieve economic independence and community leadership.',
        'What safety precautions should every account holder take when using digital banking, ATMs, and UPI?'
      ],
      mcqs: [
        {
          question: 'What is an asset pledged by a borrower to secure a loan called?',
          options: ['Deposit', 'Collateral', 'Dividend', 'Subsidy'],
          answer: 1,
          explanation: 'Collateral is an asset (like land, vehicle, or jewellery) used to secure a loan.'
        },
        {
          question: 'Which type of bank account is typically opened by business enterprises for daily high-volume transactions?',
          options: ['Savings Account', 'Current Account', 'Recurring Deposit Account', 'Public Provident Fund'],
          answer: 1,
          explanation: 'Current accounts have no limits on daily transaction numbers and are designed for commercial trade.'
        }
      ],
      flashcards: [
        { front: 'What is the role of the Reserve Bank of India (RBI) regarding other banks?', back: 'The RBI acts as the "Bankers\' Bank" and regulates interest rates, reserves, and lending guidelines.' },
        { front: 'Why are Self-Help Groups crucial in rural areas?', back: 'Because they provide timely micro-credit at reasonable interest without requiring formal property collateral.' },
        { front: 'What does ATM stand for?', back: 'Automated Teller Machine.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch9',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 9,
      chapterTitle: 'Chapter 9: Living in Diverse Ecosystems: Forests, Deserts, and Islands',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=9-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores human adaptations and ecological balance across contrasting Indian and global biomes: tropical evergreen rain forests (Amazon & Western Ghats), cold and hot deserts (Ladakh & Sahara/Thar), and oceanic archipelago ecosystems (Andaman, Nicobar & Lakshadweep). Analyzes indigenous ecological wisdom, shifting cultivation, camel pastoralism, coral reef fragility, and ecotourism challenges.',
      keyConcepts: [
        'Rainforest Ecosystems: Multi-layered canopy, immense biodiversity, shifting cultivation (Jhum), and threats from deforestation.',
        'Life in Deserts: Hot desert of Thar/Sahara (oasis, date palms, nomado-pastoralism) vs. Cold desert of Ladakh (glaciers, barley, yaks, pashmina wool).',
        'Pashmina Wool from Ladakh: The Changpa nomadic pastoralists rearing Changthangi goats at high Himalayan altitudes.',
        'Island Ecosystems: Coral atolls of Lakshadweep and volcanic archipelago of Andaman and Nicobar; indigenous tribes (Sentinelese, Jarawa, Nicobarese).',
        'Conservation & Ecotourism: Sustainable development balancing livelihood needs with biodiversity protection.'
      ],
      definitions: [
        { term: 'Canopy', definition: 'The dense continuous upper ceiling formed by the crowns of mature trees in a tropical rainforest.' },
        { term: 'Oasis', definition: 'A fertile spot in a desert where underground water comes to the surface, supporting vegetation and settlements.' },
        { term: 'Atoll', definition: 'A ring-shaped coral reef, island, or series of islets surrounding a body of water called a lagoon.' }
      ],
      practiceQuestions: [
        'Compare the climate, vegetation, and human livelihoods of the cold desert of Ladakh with the hot Thar desert.',
        'What is Pashmina wool? Why is it prized globally, and which nomadic community rears the goats producing it?',
        'Describe the ecological sensitivity of coral reefs in Lakshadweep and the threats posed by warming ocean temperatures.',
        'How do tribal communities in rainforests practice shifting cultivation sustainably?'
      ],
      mcqs: [
        {
          question: 'Which nomadic tribe in Ladakh rears the famous Pashmina goats on the Changtang plateau?',
          options: ['Gaddis', 'Bakarwals', 'Changpas', 'Gujjars'],
          answer: 2,
          explanation: 'The Changpa nomads inhabit the high-altitude Changtang plains of Ladakh and rear Changthangi goats for Pashmina.'
        },
        {
          question: 'What is the primary natural composition of the Lakshadweep islands?',
          options: ['Volcanic rocks', 'Granite plateaus', 'Coral deposits (atolls)', 'Sedimentary sandstone'],
          answer: 2,
          explanation: 'The Lakshadweep archipelago is formed entirely of coral deposits and atolls in the Arabian Sea.'
        }
      ],
      flashcards: [
        { front: 'Why is Ladakh called "Khapa-chan"?', back: 'Because "Khapa-chan" means "land of snow" in the Ladakhi language.' },
        { front: 'Which famous mountain pass connects Manali to Leh?', back: 'Rohtang Pass (along with Baralacha La).' },
        { front: 'What is the world’s largest tropical rainforest?', back: 'The Amazon Rainforest in South America.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch10',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 10,
      chapterTitle: 'Chapter 10: Crafts, Guilds, and Coastal Trade',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=10-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Investigates the economic vitality of artisanal crafts, merchant guilds (Shrenis / Manigramam), and bustling maritime ports in historical India. Explores textile weaving (Kanchipuram, Chanderi, Muslin, Kalamkari), metal casting (Bidriware, bronze), temple towns that became commercial hubs (Thanjavur, Kanchipuram), and gateway ports to West Asia and the world (Surat, Masulipatnam, Hampi).',
      keyConcepts: [
        'Artisanal Craftsmanship: Kalamkari textiles of Andhra Pradesh, Bidri metalware from Bidar (zinc-copper inlaid with silver), and fine silk weaving.',
        'Craft Guilds (Shrenis / Nagarams): Associations of craftspersons and merchants that trained apprentices, procured raw materials, and functioned as community banks.',
        'Temple Towns as Commercial Centers: How pilgrimage economy stimulated trade, banking, food markets, and craft settlements (e.g., Thanjavur).',
        'Surat: Gateway to Mecca and the West: Cosmopolitan emporium, Zari (gold-thread) embroidery, and the famous Hundis (financial bills of exchange).',
        'Hampi (Vijayanagara Empire): Splendid stonework, bazaars with rubies and diamonds, and Mahanavami celebrations.',
        'Masulipatnam on the Coromandel Coast: Port contested by Golconda sultans, Dutch, and English East India companies.'
      ],
      definitions: [
        { term: 'Shreni', definition: 'An ancient Indian guild or corporation of merchants, artisans, or bankers that regulated craftsmanship, prices, and quality.' },
        { term: 'Hundi', definition: 'A traditional Indian financial credit instrument or bill of exchange recording a note of debt accepted in distant markets.' },
        { term: 'Bidriware', definition: 'A metal handicraft from Bidar (Karnataka) involving inlaid silver work upon an alloy of zinc and copper blackened with special soil.' }
      ],
      practiceQuestions: [
        'How did merchant guilds like the Shrenis and Manigramam function as ancient banking and trading corporations?',
        'Describe the commercial importance of Surat during the 16th and 17th centuries as a gateway port.',
        'What were Hundis, and why were they honored by merchants as far away as Cairo, Basra, and Antwerp?',
        'Explain why temple towns like Thanjavur evolved into vibrant commercial manufacturing hubs.'
      ],
      mcqs: [
        {
          question: 'In which town was the unique craft of Bidriware (inlaying silver on darkened zinc-copper alloy) developed?',
          options: ['Thanjavur', 'Bidar', 'Hampi', 'Surat'],
          answer: 1,
          explanation: 'Bidriware originated and flourished in Bidar (in modern Karnataka).'
        },
        {
          question: 'What was a "Hundi" used for in historical Indian trade?',
          options: ['A religious offering', 'A bill of exchange recording a financial deposit', 'A royal title for craft masters', 'A sailing license'],
          answer: 1,
          explanation: 'A Hundi was a recognized financial instrument that allowed money to be transferred safely across distant regions without moving physical gold or silver.'
        }
      ],
      flashcards: [
        { front: 'On the banks of which river is the historic capital city of Hampi located?', back: 'The Tungabhadra River.' },
        { front: 'Why was Surat called the "Gate to Mecca"?', back: 'Because pilgrim ships to the holy city of Mecca departed from the port of Surat.' },
        { front: 'What is Kalamkari?', back: 'A traditional type of hand-painted or block-printed cotton textile produced in Andhra Pradesh using natural vegetable dyes.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch11',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 11,
      chapterTitle: 'Chapter 11: Citizens, Rights, and Social Justice',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=11-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores democratic citizenship, legal equality, and continuing social struggles for justice in India. Examines how historical inequalities (untouchability, caste discrimination, gender disparities, economic marginalization) are combated through constitutional guarantees (Articles 14, 15, 17, 21), affirmative action (reservations), landmark social movements (Tawa Matsya Sangh, Dalit literature, women\'s equality), and civil rights campaigns.',
      keyConcepts: [
        'Equality as a Constitutional Pillar: Article 14 (Equality before law), Article 15 (Prohibition of discrimination), Article 17 (Abolition of Untouchability).',
        'Social Struggles for Equality: How marginalized communities organize collective movements to claim rights guaranteed by the Constitution.',
        'The Story of Tawa Matsya Sangh: Displaced forest dwellers in Madhya Pradesh organizing a cooperative to secure fishing rights in the Tawa reservoir.',
        'Gender Equality and Women’s Movements: Combating wage gaps, domestic violence, and discrimination in education and work.',
        'Affirmative Action and the Welfare State: Policies ensuring educational and employment opportunities for Scheduled Castes, Scheduled Tribes, and OBCs.',
        'The Living Constitution: How citizens breathe life into constitutional values through democratic dialogue, judicial petitions, and protests.'
      ],
      definitions: [
        { term: 'Social Justice', definition: 'The fair and equitable distribution of resources, opportunities, and privileges within a society.' },
        { term: 'Affirmative Action', definition: 'State policies designed to actively improve opportunities for disadvantaged groups subjected to historical discrimination.' },
        { term: 'Tawa Matsya Sangh (TMS)', definition: 'A federation of fishworkers’ cooperatives in Madhya Pradesh fighting for the livelihood rights of displaced reservoir dwellers.' }
      ],
      practiceQuestions: [
        'How did the Tawa Matsya Sangh successfully campaign for the livelihood rights of displaced forest dwellers?',
        'Explain what is meant by describing the Indian Constitution as a "Living Document".',
        'Describe two constitutional provisions designed to eliminate caste-based discrimination in India.',
        'Why is legal equality alone not always sufficient to guarantee social and economic equality in everyday life?'
      ],
      mcqs: [
        {
          question: 'Which article of the Indian Constitution explicitly abolishes the practice of "Untouchability"?',
          options: ['Article 14', 'Article 17', 'Article 19', 'Article 21'],
          answer: 1,
          explanation: 'Article 17 of the Constitution declares the practice of untouchability forbidden in any form and punishable by law.'
        },
        {
          question: 'The Tawa Matsya Sangh was formed by displaced dam workers and fishers in which Indian state?',
          options: ['Rajasthan', 'Madhya Pradesh', 'Odisha', 'Gujarat'],
          answer: 1,
          explanation: 'TMS was founded in the Hoshangabad (Narmadapuram) district of Madhya Pradesh on the Tawa River reservoir.'
        }
      ],
      flashcards: [
        { front: 'What is Midday Meal Scheme and how does it promote social equality?', back: 'Children of all castes and backgrounds sit and eat together in government schools, breaking down caste barriers.' },
        { front: 'What river was dammed to form the reservoir in the Tawa Matsya Sangh struggle?', back: 'The Tawa River (a major tributary of the Narmada).' },
        { front: 'What is the purpose of Article 21 of the Indian Constitution?', back: 'Guarantees the fundamental Right to Life and Personal Liberty.' }
      ]
    },
    {
      id: 'c7_soc_p2_ch12',
      bookId: 'class7_social_science_part2_ncert',
      chapterNumber: 12,
      chapterTitle: 'Chapter 12: India and the Global Sustainable Future',
      officialUrl: 'https://ncert.nic.in/textbook.php?gees2=12-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Focuses on global interdependence, climate change, and sustainable development goals (SDGs). Examines planetary crises such as global warming, ozone depletion, plastic pollution, and water scarcity. Highlights India’s leadership in climate action (Panchamrit targets, LiFE: Lifestyle for Environment, Mission LiFE), circular economy principles, and youth engagement in conservation.',
      keyConcepts: [
        'Sustainable Development: Meeting present human needs without compromising the ability of future generations to meet their own.',
        'The United Nations Sustainable Development Goals (SDGs): 17 global goals targeting poverty, clean water, climate action, and peace.',
        'Climate Change and Global Warming: Greenhouse gases ($CO_2$, methane), rising sea levels, glacier melting, and extreme weather events.',
        'Mission LiFE (Lifestyle for Environment): A mass movement inspired by India promoting conscious, mindful consumption over mindless waste.',
        'Circular Economy & The 5 Rs: Refuse, Reduce, Reuse, Repurpose, and Recycle.',
        'Renewable Transition: India’s commitments toward reaching net-zero carbon emissions by 2070 and 500 GW non-fossil energy capacity.'
      ],
      definitions: [
        { term: 'Sustainable Development', definition: 'Development that meets the needs of the present without compromising the ability of future generations to meet their own needs.' },
        { term: 'Carbon Footprint', definition: 'The total amount of greenhouse gases (including carbon dioxide and methane) generated by our actions.' },
        { term: 'Mission LiFE', definition: 'A global mass movement initiated by India to encourage individual and collective environmental action.' }
      ],
      practiceQuestions: [
        'What is sustainable development, and why is it essential for global survival?',
        'Explain the core philosophy behind India’s "Mission LiFE" (Lifestyle for Environment).',
        'What are the 5 Rs of waste management? Give practical daily examples for each.',
        'Describe how individual citizens can contribute to reducing plastic pollution and conserving fresh water.'
      ],
      mcqs: [
        {
          question: 'How many Sustainable Development Goals (SDGs) were established by the United Nations for 2030?',
          options: ['10', '15', '17', '21'],
          answer: 2,
          explanation: 'The United Nations General Assembly established 17 Sustainable Development Goals to be achieved by 2030.'
        },
        {
          question: 'What is the primary objective of "Mission LiFE" introduced by India?',
          options: ['Sending satellites to Mars', 'Promoting individual lifestyle habits for environmental sustainability', 'Constructing sea walls', 'Drilling for crude oil'],
          answer: 1,
          explanation: 'Mission LiFE mobilizes citizens to adopt eco-friendly lifestyles and sustainable consumption habits.'
        }
      ],
      flashcards: [
        { front: 'What does "Net Zero" mean in climate goals?', back: 'Balancing the amount of emitted greenhouse gases with an equivalent amount removed from the atmosphere.' },
        { front: 'What are the 5 Rs of environmental protection?', back: 'Refuse, Reduce, Reuse, Repurpose, Recycle.' },
        { front: 'When is World Environment Day celebrated globally?', back: 'June 5th.' }
      ]
    }
  ]
};

export const class7SocialScienceEducationalVideos: EducationalVideo[] = [
  {
    id: 'c7_vid_soc_01',
    title: 'Class 7 Social Science: Geographical Diversity & Climates of India',
    classLevel: 'Class 7',
    subject: 'Social Science',
    bookTitle: 'Class 7 Social Science — Part 1 (NCERT Exploring Society)',
    chapterNumber: 1,
    chapterTitle: 'Geographical Diversity & Climates of India',
    language: 'English',
    topic: 'Physiographic Divisions, Monsoon Mechanism, Seasonal Cycle & Ecological Zones',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_class7_soc_exploring_p1',
    embedUrl: 'https://www.youtube.com/embed/ncert_class7_soc_exploring_p1',
    duration: '28:15 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-10'
  }
];
