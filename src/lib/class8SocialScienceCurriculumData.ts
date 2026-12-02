import { Textbook, EducationalVideo } from './textbookCatalogue';

export const class8SocialScienceTextbookPart1: Textbook = {
  id: 'class8_social_science_part1',
  classLevel: 'Class 8',
  subject: 'Social Science',
  title: 'Class 8 Social Science - Part 1 (NCERT Exploring Society: India and Beyond)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?hees1=0-7',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-23',
  status: 'active',
  chapterCount: 7,
  coverColor: 'from-amber-600 via-orange-600 to-yellow-800',
  chapters: [
    {
      id: 'c8_soc_p1_ch1',
      bookId: 'class8_social_science_part1',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: Natural Resources and Their Use',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees1=1-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Investigates Earth\'s natural endowment: abiotic and biotic resources, ubiquitous vs localized resources, renewable and non-renewable categories, actual vs potential reserves, sustainable resource management, and principles of sustainable development. Examines water stress, deforestation, soil conservation techniques (contour plowing, terrace farming, shelterbelts), and clean energy transitions.',
      keyConcepts: [
        'Classification of Natural Resources: Origin (biotic/abiotic), exhaustibility (renewable/non-renewable), and level of development (actual/potential).',
        'Resource Conservation & Ecological Footprint: Balancing resource utilization with future regenerability.',
        'Principles of Sustainable Development: Respecting all life forms, conserving Earth\'s vitality, minimizing depletion of non-renewable assets, and local community stewardship.',
        'Soil and Water Conservation: Multipurpose river valley projects, rainwater harvesting, drip irrigation, check dams, and afforestation.',
        'Mineral & Energy Transition: Fossil fuel scarcity, geopolitical mineral distribution, and green renewables (solar, wind, biogas, geothermal).'
      ],
      definitions: [
        { term: 'Sustainable Development', definition: 'Development that meets the needs of the present without compromising the ability of future generations to meet their own needs.' },
        { term: 'Ubiquitous Resource', definition: 'A resource that is found everywhere across the globe, such as the air we breathe or sunlight.' },
        { term: 'Localized Resource', definition: 'A resource found only in specific geographic pockets, such as copper ores, petroleum, or iron reserves.' },
        { term: 'Potential Resource', definition: 'A resource whose entire quantity may not be known and which is not being utilized currently due to lack of technology or feasibility.' }
      ],
      practiceQuestions: [
        'Why are human beings considered the most important and transformative resource?',
        'Distinguish between renewable and non-renewable resources with two Indian examples for each.',
        'What are the core principles of sustainable development recommended by international environmental summits?',
        'Suggest four community-level techniques for conserving freshwater in drought-prone rural and urban areas.'
      ],
      mcqs: [
        {
          question: 'Which of the following is an example of an abiotic and ubiquitous natural resource?',
          options: ['Sunlight / Air', 'Coal reserves', 'Tropical forests', 'Iron ore'],
          answer: 0,
          explanation: 'Air and sunlight are non-living (abiotic) and present everywhere on Earth (ubiquitous).'
        },
        {
          question: 'The high-speed winds of Tamil Nadu that are now generating electricity via windmills are classified as:',
          options: ['Potential resource only', 'Actual developed resource', 'Non-renewable resource', 'Biotic resource'],
          answer: 1,
          explanation: 'Wind power in places like Muppandal (Tamil Nadu) is actively surveyed and currently harnessed, making it an actual resource.'
        }
      ],
      flashcards: [
        { front: 'What is the definition of "Sustainable Development"?', back: 'Carefully utilizing resources so that besides meeting present requirements, they take care of future generations.' },
        { front: 'Give two examples of localized mineral resources in India.', back: 'Iron ore in Jharkhand/Odisha and crude petroleum in Digboi (Assam) or Bombay High.' }
      ]
    },
    {
      id: 'c8_soc_p1_ch2',
      bookId: 'class8_social_science_part1',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: Reshaping India\'s Political Map',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees1=2-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Details the disintegration of the Mughal Empire after the death of Aurangzeb (1707), the emergence of regional successor states (Awadh, Bengal, Hyderabad), the martial power of the Sikhs under Maharaja Ranjit Singh, the Rajput principalities, and the geopolitical vacuum that European mercantile trading corporations exploited.',
      keyConcepts: [
        'Decline of Mughal Imperial Authority: Succession wars, jagirdari crisis, agrarian rebellions, and the devastating sack of Delhi by Nadir Shah (1739) and Ahmad Shah Abdali.',
        'The Three Regional Successor States: Hyderabad (Nizam-ul-Mulk Asaf Jah), Bengal (Murshid Quli Khan), and Awadh (Saadat Khan Burhan-ul-Mulk).',
        'Consolidation of the Sikh Khalsa: Banda Singh Bahadur, misl federations, and the rise of Maharaja Ranjit Singh establishing a sovereign empire in Lahore.',
        'The Jats & Rajputs: Suraj Mal of Bharatpur, Sawai Raja Jai Singh of Amber (astronomical Jantar Mantar observatories).',
        'Geopolitical Vulnerability: Lack of a unified pan-Indian defense paving the way for foreign commercial hegemony.'
      ],
      definitions: [
        { term: 'Subadar', definition: 'A provincial governor under the Mughal administrative system with military, revenue, and judicial authority.' },
        { term: 'Misl', definition: 'A confederation or band of Sikh warrior brotherhoods organized for collective defense and sovereign territorial administration.' },
        { term: 'Ijaradari System', definition: 'Revenue farming where the right to collect taxes was auctioned off to the highest bidder.' }
      ],
      practiceQuestions: [
        'What structural factors caused the rapid decline of the Mughal Empire in the first half of the 18th century?',
        'How did regional governors like Murshid Quli Khan in Bengal assert autonomous authority while maintaining nominal allegiance to the Mughal throne?',
        'Describe Maharaja Ranjit Singh\'s contributions to the establishment of the sovereign Sikh state.',
        'What was the political impact of Nadir Shah\'s invasion of Delhi in 1739?'
      ],
      mcqs: [
        {
          question: 'Who founded the autonomous regional state of Hyderabad in 1724?',
          options: ['Murshid Quli Khan', 'Nizam-ul-Mulk Asaf Jah', 'Saadat Khan', 'Siraj-ud-Daulah'],
          answer: 1,
          explanation: 'Nizam-ul-Mulk Asaf Jah established the independent Asaf Jahi dynasty in Hyderabad in 1724.'
        },
        {
          question: 'Sawai Raja Jai Singh of Amber is world-renowned for constructing which astronomical observatories?',
          options: ['Jantar Mantar', 'Qutb Minar', 'Buland Darwaza', 'Gol Gumbaz'],
          answer: 0,
          explanation: 'Raja Jai Singh constructed the Jantar Mantar astronomical observatories in Delhi, Jaipur, Ujjain, Varanasi, and Mathura.'
        }
      ],
      flashcards: [
        { front: 'Who invaded and plundered Delhi, carrying off the Peacock Throne and Koh-i-Noor diamond in 1739?', back: 'Nadir Shah, the ruler of Iran (Persia).' },
        { front: 'What were the 12 sovereign military confederacies of the Sikhs called?', back: 'Misls.' }
      ]
    },
    {
      id: 'c8_soc_p1_ch3',
      bookId: 'class8_social_science_part1',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: The Rise of the Marathas',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees1=3-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Examines the rise of Chhatrapati Shivaji Maharaj, the founding of the Maratha Swarajya, military tactics (Ganimi Kava guerrilla warfare), administrative wisdom (Ashta Pradhan council), naval power under Kanhoji Angre, the era of the Peshwas (Balaji Vishwanath, Baji Rao I, Balaji Baji Rao), pan-Indian expansion, and the cataclysmic Third Battle of Panipat (1761).',
      keyConcepts: [
        'Chhatrapati Shivaji Maharaj: Vision of "Hindavi Swarajya", coronation at Raigad (1674), and ethos of religious tolerance and civic welfare.',
        'Ganimi Kava (Guerrilla Warfare): Utilizing rugged Western Ghats terrain, swift light cavalry, hill forts, and surprise strikes against larger imperial armies.',
        'Administrative Structure: The Ashta Pradhan (eight-minister council), disciplined revenue collection, and prohibition of plunder against civilian peasants and women.',
        'Revenue Instruments: Chauth (one-fourth of land revenue demanded from non-Maratha territories) and Sardeshmukhi (additional 10% tax as supreme hereditary head).',
        'The Peshwa Ascendancy & Third Battle of Panipat: Baji Rao I\'s whirlwind cavalry campaigns across Malwa and Gujarat; Ahmad Shah Abdali\'s confrontation at Panipat (1761) and its long-term geopolitical shockwaves.'
      ],
      definitions: [
        { term: 'Hindavi Swarajya', definition: 'Self-rule and sovereignty of the native Indian people championed by Chhatrapati Shivaji Maharaj.' },
        { term: 'Chauth', definition: 'A military tax amounting to 25% (one-fourth) of standard land revenue levied by Marathas in return for protection from external raids.' },
        { term: 'Sardeshmukhi', definition: 'An additional 10% levy claimed by Maratha rulers as the paramount hereditary land chief (Sardeshmukh).' },
        { term: 'Peshwa', definition: 'The Prime Minister in the Maratha administration who eventually became the hereditary de facto executive head of the Maratha Empire.' }
      ],
      practiceQuestions: [
        'How did geographic terrain contribute to the military success of Shivaji’s guerrilla warfare (Ganimi Kava)?',
        'Describe the composition and functioning of Shivaji’s Ashta Pradhan ministerial council.',
        'What was the political and financial distinction between Chauth and Sardeshmukhi?',
        'Analyze the causes and historical repercussions of the Third Battle of Panipat (1761) for the Indian subcontinent.'
      ],
      mcqs: [
        {
          question: 'Where was Chhatrapati Shivaji Maharaj crowned as Chhatrapati in 1674?',
          options: ['Pune', 'Raigad Fort', 'Shivneri Fort', 'Torna Fort'],
          answer: 1,
          explanation: 'Shivaji Maharaj had his grand coronation at Raigad Fort in 1674, assuming the title of Chhatrapati.'
        },
        {
          question: 'The Third Battle of Panipat took place in 1761 between the Marathas and which invading ruler?',
          options: ['Ahmad Shah Abdali (Durrani)', 'Nadir Shah', 'Robert Clive', 'Babur'],
          answer: 0,
          explanation: 'The Marathas led by Sadashivrao Bhau fought Ahmad Shah Abdali of Afghanistan in the Third Battle of Panipat (1761).'
        }
      ],
      flashcards: [
        { front: 'Who was the military strategist known for expanding the Maratha Empire across North India with the slogan "Strike at the trunk of the withered tree"?', back: 'Peshwa Baji Rao I.' },
        { front: 'What was Shivaji Maharaj’s guerrilla warfare technique called?', back: 'Ganimi Kava.' }
      ]
    },
    {
      id: 'c8_soc_p1_ch4',
      bookId: 'class8_social_science_part1',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: The Colonial Era in India',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees1=4-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Traces the transformation of the English East India Company from a joint-stock trading enterprise into an imperial colonizing power. Analyzes mercantilism, factory fortifications, the Battle of Plassey (1757), the Battle of Buxar (1764), grant of the Diwani of Bengal, annexation strategies (Subsidiary Alliance, Doctrine of Lapse), commercialization of agriculture (indigo, opium, cotton), and the de-industrialization of traditional Indian handicrafts.',
      keyConcepts: [
        'Mercantilism to Colonial Imperialism: Charters of Queen Elizabeth I, eliminating European rivals (Portuguese, Dutch, French Carnatic Wars).',
        'Battle of Plassey (1757) & Buxar (1764): Betrayal of Mir Jafar, defeat of Siraj-ud-Daulah, and Treaty of Allahabad (1765) granting the Diwani of Bengal, Bihar, and Orissa to the Company.',
        'Annexation Strategies: Lord Wellesley\'s Subsidiary Alliance and Lord Dalhousie\'s Doctrine of Lapse (annexing Satara, Sambalpur, Jhansi, Nagpur).',
        'Colonial Agrarian Settlements: Permanent Settlement in Bengal (Lord Cornwallis), Ryotwari System in South/West India (Thomas Munro), and Mahalwari System in North India (Holt Mackenzie).',
        'Economic Drain of Wealth: Dadabhai Naoroji\'s analysis of unilateral transfers of surplus capital, raw material exports, and systematic de-industrialization of Indian handloom textiles.'
      ],
      definitions: [
        { term: 'Diwani', definition: 'The constitutional right to manage civil administration and collect land revenue of a province, granted to the British Company for Bengal in 1765.' },
        { term: 'Subsidiary Alliance', definition: 'A treaty where an Indian ruler surrendered independent foreign affairs and maintained British troops at his own expense.' },
        { term: 'Doctrine of Lapse', definition: 'An imperial policy stating that if an Indian ruler of a protected state died without a natural male heir, his kingdom lapsed into British possession.' },
        { term: 'Drain of Wealth', definition: 'The unrequited transfer of Indian revenues, raw materials, and profits to Britain without any equivalent economic return.' }
      ],
      practiceQuestions: [
        'How did the acquisition of the Diwani of Bengal in 1765 transform the financial standing of the East India Company?',
        'Compare the core features of the Permanent Settlement and the Ryotwari System.',
        'Explain how the Doctrine of Lapse was weaponized by Lord Dalhousie to annex Indian princely states.',
        'What was the devastating economic impact of British industrial machine-made imports on Indian village artisans and weavers?'
      ],
      mcqs: [
        {
          question: 'The British East India Company acquired the Diwani of Bengal following their victory in which decisive battle?',
          options: ['Battle of Plassey (1757)', 'Battle of Buxar (1764)', 'Battle of Panipat (1761)', 'Battle of Wandiwash (1760)'],
          answer: 1,
          explanation: 'The victory at the Battle of Buxar (1764) led to the Treaty of Allahabad (1765) granting the Diwani rights to the British.'
        },
        {
          question: 'Which Governor-General introduced the notorious "Doctrine of Lapse"?',
          options: ['Lord Wellesley', 'Lord Dalhousie', 'Lord Cornwallis', 'Lord William Bentinck'],
          answer: 1,
          explanation: 'Lord Dalhousie devised and aggressively executed the Doctrine of Lapse during his tenure (1848–1856).'
        }
      ],
      flashcards: [
        { front: 'What is meant by the "De-industrialization" of India under British rule?', back: 'The destruction of India\'s world-famous textile and artisan manufacturing industries due to tariff barriers and flood of cheap British mill-made goods.' },
        { front: 'Who authored "Poverty and Un-British Rule in India", formulating the Drain of Wealth theory?', back: 'Dadabhai Naoroji (the "Grand Old Man of India").' }
      ]
    },
    {
      id: 'c8_soc_p1_ch5',
      bookId: 'class8_social_science_part1',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: Universal Franchise and India\'s Electoral System',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees1=5-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Celebrates India\'s daring constitutional choice in 1950 to grant Universal Adult Franchise to all citizens aged 21 (later 18) regardless of wealth, gender, literacy, or caste. Explores the independent Election Commission of India (ECI), constituency delimitation, Model Code of Conduct, Electronic Voting Machines (EVMs), VVPAT, and participatory democracy.',
      keyConcepts: [
        'Universal Adult Franchise: "One Person, One Vote, One Value" enshrined in Article 326 of the Constitution, dismantling historical literacy/property franchise barriers.',
        'The First General Elections (1951-52): Sukumar Sen (first CEC), monumental logistical triumph enrolling over 173 million voters in a largely non-literate society.',
        'Election Commission of India (ECI): Autonomous constitutional body (Article 324) ensuring free, fair, transparent, and non-partisan electoral governance.',
        'The Electoral Cycle: Electoral roll updates, nomination filings, scrutiny, campaigning protocols, Model Code of Conduct, polling day, counting, and declaration.',
        'EVMs & VVPAT: Modernizing voting technology, preventing ballot stuffing, and offering paper audit verification trails.'
      ],
      definitions: [
        { term: 'Universal Adult Franchise', definition: 'The democratic right of all adult citizens above the legal voting age to cast their vote equally in national, state, and local elections.' },
        { term: 'Model Code of Conduct', definition: 'A set of guidelines and norms issued by the Election Commission to govern political party and candidate conduct during election campaigns.' },
        { term: 'VVPAT', definition: 'Voter Verifiable Paper Audit Trail — an independent verification printer that displays the chosen candidate\'s symbol to the voter for 7 seconds.' }
      ],
      practiceQuestions: [
        'Why was India\'s decision to introduce Universal Adult Franchise in 1950 viewed by Western observers as the "biggest gamble in history", and how did India prove them wrong?',
        'Describe the constitutional powers and independence guaranteed to the Election Commission of India under Article 324.',
        'What is the purpose of the Model Code of Conduct, and when does it come into operational effect?',
        'Explain how VVPAT technology enhances transparency and electoral confidence in electronic voting.'
      ],
      mcqs: [
        {
          question: 'The voting age in India was reduced from 21 years to 18 years by which Constitutional Amendment Act?',
          options: ['42nd Amendment', '44th Amendment', '61st Amendment (1988)', '73rd Amendment'],
          answer: 2,
          explanation: 'The 61st Constitutional Amendment Act (1988) amended Article 326, reducing the voting age from 21 to 18 years.'
        },
        {
          question: 'Who served as India\'s first Chief Election Commissioner during the historic 1951-52 general elections?',
          options: ['Sukumar Sen', 'T.N. Seshan', 'Dr. B.R. Ambedkar', 'K.M. Munshi'],
          answer: 0,
          explanation: 'Sukumar Sen was the pioneering first Chief Election Commissioner who orchestrated the 1951-52 elections.'
        }
      ],
      flashcards: [
        { front: 'Which Article of the Indian Constitution grants Universal Adult Suffrage?', back: 'Article 326.' },
        { front: 'What does "One Person, One Vote, One Value" signify?', back: 'Political equality — every citizen\'s vote carries the exact same weight irrespective of social or economic status.' }
      ]
    },
    {
      id: 'c8_soc_p1_ch6',
      bookId: 'class8_social_science_part1',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: The Parliamentary System: Legislature and Executive',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees1=6-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Deconstructs India\'s bicameral Parliament (Sansad) comprising the President, Lok Sabha (House of the People), and Rajya Sabha (Council of States). Examines the law-making procedure, legislative oversight over the executive (Question Hour, Zero Hour, No-Confidence Motions), and the constitutional roles of the President, Prime Minister, and Council of Ministers.',
      keyConcepts: [
        'Why a Parliamentary System: Ensuring executive accountability to the directly elected legislature, avoiding dictatorial concentration of executive power.',
        'Structure of Parliament: Lok Sabha (maximum 550 members directly elected for 5-year terms) and Rajya Sabha (250 members, permanent house with one-third retiring every 2 years).',
        'How a Bill Becomes Law: First reading (introduction), Second reading (clause-by-clause scrutiny & committee report), Third reading (voting), passage in second chamber, and Presidential assent.',
        'Parliamentary Accountability Mechanisms: Question Hour (Starred/Unstarred questions), Calling Attention motions, debates, budget scrutiny, and No-Confidence Motion.',
        'The Executive: President as nominal constitutional Head of State; Prime Minister and Council of Ministers as real executive acting on collective responsibility.'
      ],
      definitions: [
        { term: 'Collective Responsibility', definition: 'The constitutional principle that the Council of Ministers is collectively responsible to the Lok Sabha; if a no-confidence motion passes, the entire ministry must resign.' },
        { term: 'Money Bill', definition: 'A bill dealing exclusively with taxes, government borrowing, or expenditure, which can only originate in the Lok Sabha with Presidential recommendation.' },
        { term: 'Question Hour', definition: 'The first hour of a parliamentary sitting dedicated to members questioning government ministers on public policy and administration.' }
      ],
      practiceQuestions: [
        'Differentiate between the Lok Sabha and the Rajya Sabha on the basis of composition, tenure, and financial powers.',
        'Trace the step-by-step passage of an Ordinary Bill from introduction to enactment as an Act of Parliament.',
        'How does Question Hour serve as an indispensable tool for citizen representation and executive scrutiny?',
        'Explain the doctrine of "Collective Responsibility" of the Council of Ministers to the Lok Sabha.'
      ],
      mcqs: [
        {
          question: 'Which House of the Indian Parliament possesses supreme authority regarding the introduction and passage of Money Bills?',
          options: ['Rajya Sabha', 'Lok Sabha', 'Both have identical powers', 'Supreme Court'],
          answer: 1,
          explanation: 'Money Bills can only be introduced in the Lok Sabha. The Rajya Sabha can only delay a Money Bill for up to 14 days.'
        },
        {
          question: 'The Rajya Sabha is known as a permanent house because:',
          options: [
            'It is never dissolved as a whole; one-third of its members retire every two years',
            'Members hold office for life',
            'The Prime Minister chairs it',
            'It passes all constitutional amendments alone'
          ],
          answer: 0,
          explanation: 'Rajya Sabha is not subject to dissolution; each member enjoys a 6-year tenure with 1/3rd retiring every two years.'
        }
      ],
      flashcards: [
        { front: 'What three constituent components make up the Parliament of India under Article 79?', back: 'The President, the Lok Sabha (House of the People), and the Rajya Sabha (Council of States).' },
        { front: 'What is the minimum age to contest elections for Lok Sabha and Rajya Sabha?', back: '25 years for Lok Sabha; 30 years for Rajya Sabha.' }
      ]
    },
    {
      id: 'c8_soc_p1_ch7',
      bookId: 'class8_social_science_part1',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: Factors of Production',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees1=7-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Introduces foundational economic principles governing the creation of goods and services: the four factors of production — Land (natural resources), Labour (human effort), Capital (physical machinery, tools, and working financial capital), and Enterprise/Entrepreneurship (innovation, organization, and risk-taking). Explores productivity, division of labour, and technology in driving economic growth.',
      keyConcepts: [
        'The Four Factors of Production: Land (earns Rent), Labour (earns Wages), Capital (earns Interest), and Enterprise (earns Profit).',
        'Physical Capital: Fixed capital (tools, machines, industrial buildings that survive multiple production cycles) vs Working capital (raw materials and liquid money in hand).',
        'Human Capital Formation: Investing in education, healthcare, technical skill acquisition, and digital literacy to boost labour productivity.',
        'Entrepreneurship & Innovation: Combining resources, navigating market uncertainty, introducing new products or methods, and generating employment.',
        'Production Possibilities & Resource Constraints: Scarcity of inputs, trade-offs, and optimizing output efficiency.'
      ],
      definitions: [
        { term: 'Factors of Production', definition: 'The economic resources used as inputs in the production process to generate finished goods and services.' },
        { term: 'Fixed Capital', definition: 'Durable physical assets such as tractors, industrial machinery, and factory buildings that are used repeatedly over many years.' },
        { term: 'Working Capital', definition: 'Short-term assets such as cash on hand and inventories of raw materials needed for day-to-day production operations.' },
        { term: 'Human Capital', definition: 'The collective knowledge, skills, health, and productive capabilities embodied in a population.' }
      ],
      practiceQuestions: [
        'Identify and define the four factors of production along with their respective economic rewards.',
        'Distinguish between fixed capital and working capital with two concrete examples from a modern garment manufacturing unit.',
        'Why is investment in human capital (education and healthcare) considered superior to mere physical capital accumulation?',
        'What critical role does an entrepreneur play in an economy, and how does innovation create societal wealth?'
      ],
      mcqs: [
        {
          question: 'Raw materials and money in hand required for day-to-day manufacturing operations are called:',
          options: ['Fixed Capital', 'Working Capital', 'Human Capital', 'Natural Capital'],
          answer: 1,
          explanation: 'Working capital consists of short-term liquid funds and raw inventories consumed during the production process.'
        },
        {
          question: 'The economic reward received by an entrepreneur for undertaking business risk and innovation is:',
          options: ['Wage', 'Rent', 'Interest', 'Profit'],
          answer: 3,
          explanation: 'The return to entrepreneurship is Profit; land receives Rent, labour receives Wages, and capital receives Interest.'
        }
      ],
      flashcards: [
        { front: 'Name the four classical factors of production and their rewards.', back: 'Land (Rent), Labour (Wages), Capital (Interest), Enterprise (Profit).' },
        { front: 'What is Human Capital?', back: 'The stock of skills, knowledge, and health that enables people to produce economic value.' }
      ]
    }
  ]
};

export const class8SocialScienceTextbookPart2: Textbook = {
  id: 'class8_social_science_part2',
  classLevel: 'Class 8',
  subject: 'Social Science',
  title: 'Class 8 Social Science - Part 2 (NCERT Exploring Society: India and Beyond)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?hees2=0-8',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-23',
  status: 'active',
  chapterCount: 8,
  coverColor: 'from-amber-700 via-rose-700 to-red-900',
  chapters: [
    {
      id: 'c8_soc_p2_ch1',
      bookId: 'class8_social_science_part2',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: World Geography: Some Glimpses',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees2=1-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Presents a panoramic overview of global physical and regional geography: continents and ocean basins, major mountain ranges (Andes, Rockies, Himalayas, Alps), great river systems (Amazon, Nile, Yangtze, Mississippi), major biomes and climate belts (equatorial rainforests, deserts, temperate grasslands, taiga, tundra), plate tectonics, ocean currents, and human adaptation to extreme environments.',
      keyConcepts: [
        'Global Lithosphere & Hydrosphere: Seven continents, five world oceans, and the Ring of Fire tectonic perimeter.',
        'Major Landform Systems: Fold mountains (Himalayas, Andes, Alps), ancient shield plateaus (Canadian Shield, Deccan Plateau), and fertile river plains.',
        'World Climatic Belts & Biomes: Equatorial doldrums, hot subtropical deserts (Sahara, Atacama, Thar), Mediterranean biome, temperate steppes/prairies, and polar tundra.',
        'Ocean Currents & Global Climate: Warm currents (Gulf Stream) and cold currents (Labrador, Peru) driving regional weather patterns and fishing zones.',
        'Human-Environment Interaction: Traditional and technological adaptations across arctic, desert, and high-altitude mountain societies.'
      ],
      definitions: [
        { term: 'Plate Tectonics', definition: 'The scientific theory explaining the movement of Earth\'s lithospheric plates causing earthquakes, mountain building, and continental drift.' },
        { term: 'Biome', definition: 'A large naturally occurring community of flora and fauna occupying a major habitat defined by climate and vegetation.' },
        { term: 'Rain Shadow Area', definition: 'A dry region on the leeward side of a mountainous area where descending winds lose moisture.' }
      ],
      practiceQuestions: [
        'Explain how warm and cold ocean currents influence the climate and fishing economies of coastal regions worldwide.',
        'Describe the characteristic climatic conditions, vegetation, and wildlife of the Mediterranean biome.',
        'Why are continental river valleys like the Nile, Ganges, and Yangtze traditionally referred to as the "cradles of human civilization"?',
        'Locate and explain the geographical significance of the Pacific Ring of Fire.'
      ],
      mcqs: [
        {
          question: 'Which is the longest mountain chain on Earth located on a continent?',
          options: ['The Himalayas', 'The Andes (South America)', 'The Rocky Mountains', 'The Alps'],
          answer: 1,
          explanation: 'The Andes along western South America form the longest continental mountain range (~7,000 km).'
        },
        {
          question: 'The dense equatorial rainforests of the Amazon river basin are colloquially known as:',
          options: ['The Steppes', 'The Taiga', 'The Lungs of the Planet', 'The Savanna'],
          answer: 2,
          explanation: 'The Amazon basin rainforest is known as the "Lungs of the Planet" because of its massive oxygen production and carbon absorption.'
        }
      ],
      flashcards: [
        { front: 'What is the deepest oceanic trench on Earth?', back: 'The Mariana Trench in the western Pacific Ocean (~11,034 m deep).' },
        { front: 'What causes the Atacama Desert in South America to be one of the driest places on Earth?', back: 'The rain-shadow effect of the Andes mountains combined with the cold offshore Peru (Humboldt) Current.' }
      ]
    },
    {
      id: 'c8_soc_p2_ch2',
      bookId: 'class8_social_science_part2',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: India\'s Long Road to Independence',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees2=2-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Chronicles the epic saga of India’s freedom struggle from the Revolt of 1857 to the midnight of August 15, 1947. Covers the formation of the Indian National Congress (1885), the Swadeshi Movement (1905), the rise of Mahatma Gandhi and Satyagraha, the Non-Cooperation Movement (1920-22), revolutionary nationalists (Bhagat Singh, Chandrashekhar Azad), the Dandi March & Civil Disobedience Movement (1930), the Quit India Movement (1942), Netaji Subhas Chandra Bose and the INA, and the dawn of freedom.',
      keyConcepts: [
        'The Great Revolt of 1857: Sepoy grievances, Mangal Pandey, Rani Lakshmibai, Bahadur Shah Zafar, and the transition from Company to British Crown rule (1858).',
        'Rise of Modern Nationalism: Western education, vernacular press, economic critiques, and formation of the INC (1885).',
        'Gandhian Satyagraha: Truth (Satya) and Non-violence (Ahimsa) tested in Champaran (1917), Kheda (1918), and Ahmedabad mill strike.',
        'Mass Movements: Rowlatt Satyagraha, Jallianwala Bagh massacre (1919), Khilafat & Non-Cooperation, Dandi Salt March (1930), and the "Do or Die" call of Quit India (1942).',
        'Revolutionary Heroes & INA: Bhagat Singh, Sukhdev, Rajguru, Chandrashekhar Azad; Netaji’s Azad Hind Fauj advancing to Kohima and Imphal.'
      ],
      definitions: [
        { term: 'Satyagraha', definition: 'The doctrine of non-violent resistance and passive soul-force developed by Mahatma Gandhi to confront injustice with truth.' },
        { term: 'Swadeshi', definition: 'The patriotic national movement encouraging the production and consumption of indigenous Indian goods while boycotting foreign products.' },
        { term: 'Purna Swaraj', definition: 'Complete Independence from British colonial rule, adopted as the official goal of the Indian National Congress at Lahore in December 1929.' }
      ],
      practiceQuestions: [
        'How did Mahatma Gandhi’s philosophy of Satyagraha transform the Indian freedom struggle from an elite debate into a mass nationwide movement?',
        'Describe the causes and national impact of the Salt Satyagraha (Dandi March) of 1930.',
        'What were the objectives and historical contributions of Netaji Subhas Chandra Bose and the Indian National Army (INA)?',
        'Analyze why the British were compelled to leave India following the Second World War and popular uprisings.'
      ],
      mcqs: [
        {
          question: 'Where and in which year did the Indian National Congress pass the historic resolution demanding "Purna Swaraj" (Complete Independence)?',
          options: ['Calcutta 1920', 'Lahore 1929', 'Karachi 1931', 'Bombay 1942'],
          answer: 1,
          explanation: 'At the Lahore session in December 1929, under the presidency of Jawaharlal Nehru, the INC declared Purna Swaraj as its ultimate objective.'
        },
        {
          question: 'Mahatma Gandhi launched the Salt March from Sabarmati Ashram to Dandi covering approximately how many miles on foot?',
          options: ['120 miles', '240 miles', '500 miles', '50 miles'],
          answer: 1,
          explanation: 'Gandhiji and 78 followers marched 240 miles (approx. 385 km) from Sabarmati Ashram to the coastal village of Dandi.'
        }
      ],
      flashcards: [
        { front: 'What slogan did Mahatma Gandhi give to the nation during the Quit India Movement in August 1942?', back: '"Do or Die" (Karo ya Maro).' },
        { front: 'Which tragic incident in April 1919 led Rabindranath Tagore to renounce his British Knighthood?', back: 'The Jallianwala Bagh Massacre in Amritsar perpetrated by General Dyer.' }
      ]
    },
    {
      id: 'c8_soc_p2_ch3',
      bookId: 'class8_social_science_part2',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: A Journey Through Indian Architecture',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees2=3-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Explores India’s glorious architectural heritage spanning thousands of years: Indus Valley urban planning, rock-cut architecture (Ajanta, Ellora, Elephanta), classical temple styles (Nagara in North, Dravida in South, Vesara in Deccan), Indo-Islamic architectural syncretism (arches, domes, minarets, Taj Mahal, Fatehpur Sikri), and colonial monuments (Victoria Memorial, Rashtrapati Bhavan).',
      keyConcepts: [
        'Ancient Urban Planning: Harappa and Mohenjo-daro grid patterns, subterranean drainage, granaries, and the Great Bath.',
        'Rock-cut Cave Sanctuaries: Chaityas, Viharas, and the monolithic Kailashnath temple at Ellora carved out of a single volcanic basalt cliff.',
        'Temple Architecture Typologies: Nagara (curvilinear Shikhara, Amalaka, Kalasha), Dravida (pyramidal Vimana, Mandapas, monumental Gopurams), and Vesara fusion.',
        'Indo-Islamic Architectural Marvels: True arches, ribbed domes, geometric arabesques, calligraphy, charbagh quadrilateral gardens, and red sandstone/white marble craftsmanship.',
        'Acoustics & Engineering: Gol Gumbaz whispering gallery in Vijayapura and Sun Temple at Konark.'
      ],
      definitions: [
        { term: 'Gopuram', definition: 'A monumental, elaborately sculpted entrance gateway tower of a South Indian Hindu temple in the Dravida style.' },
        { term: 'Shikhara', definition: 'The rising superstructure or tower over the sanctum sanctorum (Garbhagriha) of a North Indian temple.' },
        { term: 'Charbagh', definition: 'A Persian-style quadrilateral garden layout divided into four smaller parts by walkways or flowing water channels.' }
      ],
      practiceQuestions: [
        'Compare the architectural features of the Nagara and Dravida temple styles with illustrative examples (e.g. Khajuraho vs Brihadisvara Temple at Thanjavur).',
        'How does the Kailashnath Temple at Ellora represent the pinnacle of rock-cut monolithic engineering in the ancient world?',
        'Describe the distinctive architectural features introduced to India during the Indo-Islamic era (arches, domes, and symmetry).',
        'What makes the Gol Gumbaz at Vijayapura an acoustic and structural wonder?'
      ],
      mcqs: [
        {
          question: 'The monumental rock-cut Kailashnath Temple at Ellora (Cave 16) was carved under the patronage of which dynasty?',
          options: ['Rashtrakutas', 'Cholas', 'Pallavas', 'Guptas'],
          answer: 0,
          explanation: 'The Kailashnath Temple at Ellora was carved top-down out of a single rock cliff under Rashtrakuta king Krishna I.'
        },
        {
          question: 'The Brihadisvara Temple at Thanjavur, famous for its massive monolithic granite Vimana and dome, was built by:',
          options: ['Rajaraja Chola I', 'Rajendra Chola', 'Chandragupta Maurya', 'Krishnadevaraya'],
          answer: 0,
          explanation: 'Rajaraja Chola I built the Great Temple (Brihadisvara) of Thanjavur around 1010 CE.'
        }
      ],
      flashcards: [
        { front: 'What is the inner sacred sanctum of an Indian temple called where the presiding deity is enshrined?', back: 'The Garbhagriha (womb-chamber).' },
        { front: 'Which monument features the largest unsupported masonry dome in India with a famous "whispering gallery"?', back: 'Gol Gumbaz in Vijayapura (Bijapur), Karnataka.' }
      ]
    },
    {
      id: 'c8_soc_p2_ch4',
      bookId: 'class8_social_science_part2',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: The Role of the Judiciary in Our Society',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees2=4-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Deconstructs the independent judiciary in India as the guardian of the Constitution and protector of Fundamental Rights. Analyzes the integrated hierarchy: Supreme Court, High Courts, and Subordinate/District Courts. Explores judicial review, Public Interest Litigation (PIL), criminal vs civil law, the right to a fair trial, and expanding access to justice through Lok Adalats and legal aid.',
      keyConcepts: [
        'Independence of the Judiciary: Security of tenure, fixed salaries from Consolidated Fund, separation from the executive (Article 50), and contempt of court powers.',
        'Integrated Judicial Pyramid: Single hierarchy with Supreme Court of India at the apex whose rulings are binding on all courts across the nation.',
        'Jurisdiction of the Supreme Court: Original (federal disputes), Appellate (appeals from High Courts), Advisory (Presidential references), and Writ jurisdiction (Article 32).',
        'Public Interest Litigation (PIL): Revolutionized by Justices P.N. Bhagwati and V.R. Krishna Iyer, allowing any public-spirited citizen to file a petition on behalf of the underprivileged.',
        'Civil Law vs Criminal Law: Offenses against society vs disputes between individuals (property, contracts, divorce); FIRs, police investigations, and fair trial rights (Article 21 & 22).'
      ],
      definitions: [
        { term: 'Judicial Review', definition: 'The power of the judiciary to review and invalidate legislative statutes or executive actions if they violate the Constitution.' },
        { term: 'Public Interest Litigation (PIL)', definition: 'A legal action initiated in a court of law for the enforcement of public or collective rights of marginalized groups.' },
        { term: 'First Information Report (FIR)', definition: 'A written document prepared by police when they receive information about the commission of a cognizable offence.' }
      ],
      practiceQuestions: [
        'Why is an independent judiciary indispensable in a constitutional democracy?',
        'How does Public Interest Litigation (PIL) democratize access to justice for poor and illiterate citizens in India?',
        'Differentiate clearly between Civil Law and Criminal Law with examples of cases, procedures, and remedies.',
        'What rights are guaranteed to an arrested person under Article 22 of the Constitution and the D.K. Basu guidelines?'
      ],
      mcqs: [
        {
          question: 'Under which Article of the Constitution can a citizen approach the Supreme Court directly for the enforcement of Fundamental Rights?',
          options: ['Article 21', 'Article 32', 'Article 14', 'Article 370'],
          answer: 1,
          explanation: 'Article 32 (Right to Constitutional Remedies) allows citizens to move the Supreme Court directly via writs.'
        },
        {
          question: 'Public Interest Litigation (PIL) was introduced in India during the early 1980s under the pioneering leadership of which Supreme Court Justice?',
          options: ['Justice P.N. Bhagwati', 'Justice H.J. Kania', 'Justice M. Patanjali Sastri', 'Justice Mehr Chand Mahajan'],
          answer: 0,
          explanation: 'Justice P.N. Bhagwati (along with Justice V.R. Krishna Iyer) spearheaded the PIL revolution in India.'
        }
      ],
      flashcards: [
        { front: 'What is the highest judicial court of appeal in India?', back: 'The Supreme Court of India located in New Delhi.' },
        { front: 'What are the D.K. Basu Guidelines?', back: 'Specific procedural rules laid down by the Supreme Court that police must follow for the arrest, detention, and interrogation of any person.' }
      ]
    },
    {
      id: 'c8_soc_p2_ch5',
      bookId: 'class8_social_science_part2',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: Citizenship: Rights and Duties',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees2=5-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Examines the legal, political, and moral concept of democratic citizenship under the Indian Constitution. Analyzes fundamental rights (Articles 12-35), fundamental duties (Article 51A introduced by 42nd Amendment), Directive Principles of State Policy (Part IV), civic virtues, inclusive citizenship, secularism, and active participatory democracy.',
      keyConcepts: [
        'Concept of Citizenship: Full and equal membership in a political community with reciprocal bundles of rights and responsibilities.',
        'The Six Fundamental Rights: Right to Equality (Arts 14-18), Right to Freedom (Arts 19-22), Right against Exploitation (Arts 23-24), Right to Freedom of Religion (Arts 25-28), Cultural and Educational Rights (Arts 29-30), and Right to Constitutional Remedies (Art 32).',
        'Fundamental Duties (Article 51A): 11 duties including abiding by the Constitution, cherishing the noble ideals of the freedom struggle, protecting sovereignty, promoting harmony, safeguarding public property, and developing a scientific temper.',
        'Directive Principles of State Policy (DPSP): Socio-economic guidelines for the State to establish a just welfare society and reduce inequality.',
        'Secularism in India: Sarva Dharma Sambhava — equal respect and principled distance by the State toward all religions, avoiding both theocracy and anti-religious exclusion.'
      ],
      definitions: [
        { term: 'Scientific Temper', definition: 'A way of life and mindset involving scientific inquiry, observation, logic, and willingness to change one\'s beliefs in the light of fresh evidence.' },
        { term: 'Directive Principles', definition: 'Non-justiciable constitutional guidelines and goals in Part IV intended to guide governments in making laws for social and economic welfare.' },
        { term: 'Writ', definition: 'A formal written order issued by the Supreme Court or High Court directing an authority to perform or refrain from performing a specific act (Habeas Corpus, Mandamus, Prohibition, Quo Warranto, Certiorari).' }
      ],
      practiceQuestions: [
        'How are Fundamental Rights and Fundamental Duties complementary to each other in building a responsible citizenry?',
        'Explain how Indian secularism differs from the strict separation model practiced in Western nations.',
        'What is meant by the constitutional duty to "develop scientific temper, humanism and the spirit of inquiry and reform"?',
        'Discuss the significance of the Right to Education (Article 21A) as a milestone in child empowerment.'
      ],
      mcqs: [
        {
          question: 'Fundamental Duties were added to Part IVA (Article 51A) of the Indian Constitution by which Constitutional Amendment?',
          options: ['42nd Amendment (1976)', '44th Amendment (1978)', '86th Amendment (2002)', '1st Amendment (1951)'],
          answer: 0,
          explanation: 'The 42nd Amendment Act (1976) introduced 10 Fundamental Duties on the recommendation of the Swaran Singh Committee (an 11th was added in 2002).'
        },
        {
          question: 'Which Fundamental Right protects citizens against human trafficking, beggar, and forced labour?',
          options: ['Right to Equality', 'Right against Exploitation (Article 23)', 'Right to Freedom of Religion', 'Cultural and Educational Rights'],
          answer: 1,
          explanation: 'Article 23 prohibits trafficking in human beings and beggar/forced labour under the Right against Exploitation.'
        }
      ],
      flashcards: [
        { front: 'How many Fundamental Duties are currently listed in Article 51A of the Indian Constitution?', back: '11 Fundamental Duties.' },
        { front: 'What is the writ of "Habeas Corpus"?', back: 'A court order directing that a detained person be brought before the judge to determine if their detention is lawful ("produce the body").' }
      ]
    },
    {
      id: 'c8_soc_p2_ch6',
      bookId: 'class8_social_science_part2',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: Dynamics of Population',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees2=6-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Analyzes demography, population size, distribution patterns across India and the globe, factors influencing population density (topography, climate, water, minerals, urbanization), population change dynamics (birth rate, death rate, natural growth rate, migration), age-sex population pyramids, demographic dividend, and human capital development.',
      keyConcepts: [
        'Population Distribution & Density: Number of people living per square kilometer; uneven distribution driven by physical relief, climate, soils, and economic hubs.',
        'Components of Population Change: Crude Birth Rate (CBR), Crude Death Rate (CDR), Natural Increase ($CBR - CDR$), and Net Migration (Immigration - Emigration).',
        'The Demographic Transition Model: Shifting from high birth/high death rates in pre-industrial times to low birth/low death rates in modern urbanized societies.',
        'Population Pyramids (Age-Sex Structure): Broad base vs narrow base pyramids indicating high birth rate vs aging populations (e.g. Kenya vs Japan vs India).',
        'India’s Demographic Dividend: Having over 65% of the population in the working-age group (15-64 years), creating a historic window for rapid economic expansion through skill training.'
      ],
      definitions: [
        { term: 'Population Density', definition: 'The average number of individuals living per unit area (usually per square kilometer) of land.' },
        { term: 'Demographic Dividend', definition: 'The economic growth potential that can result from shifts in a population\'s age structure, mainly when the working-age share is larger than the non-working-age share.' },
        { term: 'Sex Ratio', definition: 'The number of females per 1,000 males in a given population.' }
      ],
      practiceQuestions: [
        'Why are the fertile river plains of the Ganga and Brahmaputra among the most densely populated regions on Earth?',
        'Explain how the shape of a population pyramid reveals whether a country has a growing, stable, or declining population.',
        'What is India\'s "Demographic Dividend", and what investments are necessary to harness its full economic potential?',
        'Differentiate between "push factors" and "pull factors" in rural-to-urban migration.'
      ],
      mcqs: [
        {
          question: 'A population pyramid that is broad at the base and narrows sharply toward the top indicates:',
          options: [
            'High birth rates and high death rates in young age groups',
            'Low birth rates and high life expectancy',
            'Zero population growth',
            'Declining total population'
          ],
          answer: 0,
          explanation: 'A broad base reflects high birth rates, while rapid tapering indicates that many children do not survive to adulthood.'
        },
        {
          question: 'The difference between the birth rate and the death rate of a country is called its:',
          options: ['Migration rate', 'Natural growth rate', 'Population density', 'Dependency ratio'],
          answer: 1,
          explanation: 'Natural growth rate $= \\text{Birth Rate} - \\text{Death Rate}$.'
        }
      ],
      flashcards: [
        { front: 'What is the average population density of India according to Census data?', back: 'Approximately 382 persons per square kilometer (2011 Census).' },
        { front: 'What is the "Dependency Ratio"?', back: 'The ratio of dependents (people younger than 15 and older than 64) to the working-age population (aged 15-64).' }
      ]
    },
    {
      id: 'c8_soc_p2_ch7',
      bookId: 'class8_social_science_part2',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: India\'s Urban Landscape',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees2=7-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Explores rapid urbanization across modern India: growth of mega-cities (Mumbai, Delhi, Bengaluru, Chennai, Kolkata), municipal governance (Nagar Nigams/Municipal Corporations under the 74th Constitutional Amendment), urban planning challenges (housing shortages, slums, solid waste management, traffic congestion, heat islands), and green smart cities initiatives.',
      keyConcepts: [
        'Urbanization Dynamics: Shift from agrarian rural livelihoods to secondary manufacturing and tertiary service economies in urban clusters.',
        'Municipal Self-Government (74th Amendment Act, 1992): Constitutional status granted to Urban Local Bodies (Municipal Corporations in cities, Municipal Councils in towns, Nagar Panchayats in transitional areas).',
        'City Administrative Machinery: Municipal Commissioner (executive civil servant), Mayor (elected political head), Ward Councillors, and ward committees.',
        'Urban Infrastructure Challenges: Potable piped water access, sewage treatment plants, air quality degradation, informal settlements, and public mass transit.',
        'Sustainable Smart Urban Planning: Bus Rapid Transit (BRT), Metro rail networks, decentralized waste segregation, urban green corridors, and rainwater harvesting mandates.'
      ],
      definitions: [
        { term: 'Urbanization', definition: 'The process by which large numbers of people permanently concentrate in relatively small areas, forming cities and towns.' },
        { term: 'Municipal Corporation (Nagar Nigam)', definition: 'The highest tier of urban local government in India, established for cities with large populations (typically exceeding 1 million).' },
        { term: 'Heat Island Effect', definition: 'An urban area that is significantly warmer than surrounding rural areas due to human activities, concrete pavements, and lack of vegetation.' }
      ],
      practiceQuestions: [
        'How did the 74th Constitutional Amendment Act empower urban local governance across India?',
        'Describe the distinct administrative roles of the elected Mayor and the state-appointed Municipal Commissioner.',
        'What are the primary ecological and public health challenges created by unplanned urban growth in Indian metropolises?',
        'Suggest practical engineering and social solutions to overcome urban solid waste disposal crises in smart cities.'
      ],
      mcqs: [
        {
          question: 'Urban Local Bodies received constitutional status and recognition through which historic Constitutional Amendment?',
          options: ['73rd Amendment', '74th Amendment (1992)', '42nd Amendment', '86th Amendment'],
          answer: 1,
          explanation: 'The 74th Constitutional Amendment Act (1992) added Part IXA and the 12th Schedule, granting constitutional status to municipalities.'
        },
        {
          question: 'The executive head of a Municipal Corporation in a major Indian city is the:',
          options: ['Mayor', 'Municipal Commissioner (IAS Officer)', 'Chief Minister', 'Governor'],
          answer: 1,
          explanation: 'The administrative executive authority is vested in the Municipal Commissioner, an officer appointed by the state government.'
        }
      ],
      flashcards: [
        { front: 'What is the 12th Schedule of the Indian Constitution concerned with?', back: 'The 18 functional matters and powers entrusted to Urban Municipalities (Nagar Palikas).' },
        { front: 'What are the three tiers of urban local self-government in India?', back: '1. Nagar Panchayat (transitional areas), 2. Municipal Council (small towns), 3. Municipal Corporation (large cities).' }
      ]
    },
    {
      id: 'c8_soc_p2_ch8',
      bookId: 'class8_social_science_part2',
      chapterNumber: 8,
      chapterTitle: 'Chapter 8: Cultural Currents: 13th to 17th Centuries',
      officialUrl: 'https://ncert.nic.in/textbook.php?hees2=8-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Explores the vibrant spiritual, literary, and musical renaissance of medieval India across the 13th to 17th centuries: the Bhakti movement (Kabir, Mirabai, Guru Nanak Dev, Chaitanya Mahaprabhu, Tulsidas, Surdas, Tukaram, Basaveshwara\'s Sharana movement), Sufi orders (Chishti, Suhrawardi, Nizamuddin Auliya, Amir Khusrau), regional vernacular literature, Hindustani and Carnatic classical music, and cultural syncretism forming the composite "Ganga-Jamuni Tehzeeb".',
      keyConcepts: [
        'The Bhakti Movement: Nirguna (formless divine) vs Saguna (divine with attributes) devotion; rejecting rigid caste hierarchies and ritualistic orthodoxy.',
        'Sufi Mysticism: Silsilas (spiritual orders), Khanqahs (hospices), Sama (spiritual musical ecstasy), love of humanity, and prominent saints (Khwaja Moinuddin Chishti, Hazrat Nizamuddin Auliya).',
        'Guru Nanak Dev and Sikhism: One formless God (Ik Onkar), equality of all humans, Langar (community kitchen), Pangat (sitting together without caste distinction), and Guru Granth Sahib.',
        'Amir Khusrau\'s Cultural Synthesis: Father of Qawwali, inventor of the Sitar and Tabla, innovator of Khadi Boli poetry, and musical ragas.',
        'Rise of Vernacular Literature: Translating epics and composing profound poetry in local languages (Awadhi, Braj, Bengali, Marathi, Kannada, Punjabi) rather than inaccessible classical court languages.'
      ],
      definitions: [
        { term: 'Bhakti', definition: 'Deep personal, loving devotion to God that transcends social caste, ritualism, and orthodox intermediaries.' },
        { term: 'Khanqah', definition: 'A Sufi hospice or monastery where travelers, spiritual seekers, and ordinary people gathered for prayer, meals, and discourse.' },
        { term: 'Langar', definition: 'The egalitarian community kitchen initiated by Guru Nanak where all visitors sit together as equals and partake of free vegetarian food.' },
        { term: 'Ganga-Jamuni Tehzeeb', definition: 'The poetic cultural synthesis and harmonious coexistence of Hindu and Islamic traditions in northern India.' }
      ],
      practiceQuestions: [
        'How did the medieval Bhakti saints challenge social discrimination and rigid caste hierarchies through their verses and practices?',
        'Describe the teachings and core institutions (such as Sangat and Langar) established by Guru Nanak Dev Ji.',
        'Explain how the Sufi movement fostered communal harmony and cultural dialogue across medieval Indian communities.',
        'Analyze Amir Khusrau’s contributions to Indian classical music, language, and cultural synthesis.'
      ],
      mcqs: [
        {
          question: 'Which Nirguna Bhakti saint and weaver composed verses challenging orthodox dogmas, preserved in the "Bijak"?',
          options: ['Sant Kabir', 'Surdas', 'Tulsidas', 'Mirabai'],
          answer: 0,
          explanation: 'Sant Kabir was the prominent Nirguna poet-weaver whose blunt, egalitarian verses are preserved in the Bijak and Adi Granth.'
        },
        {
          question: 'The egalitarian community kitchen tradition known as "Langar", where everyone eats together regardless of caste or status, was instituted by:',
          options: ['Guru Nanak Dev Ji', 'Sant Tukaram', 'Basaveshwara', 'Chaitanya Mahaprabhu'],
          answer: 0,
          explanation: 'Guru Nanak Dev Ji instituted the tradition of Langar to break all barriers of caste, creed, wealth, and gender.'
        }
      ],
      flashcards: [
        { front: 'What is the difference between Saguna and Nirguna Bhakti?', back: 'Saguna worships God with specific forms and avatars (e.g. Krishna, Rama); Nirguna worships the formless, omnipresent supreme truth.' },
        { front: 'Who is revered as the "Tuti-e-Hind" (Parrot of India) for his poetic and musical mastery?', back: 'Amir Khusrau.' }
      ]
    }
  ]
};

export const class8SocialScienceEducationalVideos: EducationalVideo[] = [
  {
    id: 'c8_soc_vid_01',
    title: 'Class 8 Social Science Part 1 Ch 1: Natural Resources & Sustainable Conservation',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 1',
    chapterNumber: 1,
    chapterTitle: 'Chapter 1: Natural Resources and Their Use',
    language: 'English',
    topic: 'Biotic/Abiotic Resources, Potential Reserves, Soil Conservation, and Renewable Energy',
    thumbnailUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees1=1-7',
    duration: '31:10',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_02',
    title: 'Class 8 Social Science Part 1 Ch 2: Reshaping India\'s Political Map - 18th Century States',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 1',
    chapterNumber: 2,
    chapterTitle: 'Chapter 2: Reshaping India\'s Political Map',
    language: 'English',
    topic: 'Mughal Decline, Hyderabad, Bengal, Awadh, and Maharaja Ranjit Singh',
    thumbnailUrl: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees1=2-7',
    duration: '28:45',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_03',
    title: 'Class 8 Social Science Part 1 Ch 3: The Rise of the Marathas - Chhatrapati Shivaji & Panipat',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 1',
    chapterNumber: 3,
    chapterTitle: 'Chapter 3: The Rise of the Marathas',
    language: 'English',
    topic: 'Ganimi Kava Guerrilla Tactics, Ashta Pradhan, Chauth, and Peshwa Era',
    thumbnailUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees1=3-7',
    duration: '34:20',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_04',
    title: 'Class 8 Social Science Part 1 Ch 4: The Colonial Era in India - East India Company Rule',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 1',
    chapterNumber: 4,
    chapterTitle: 'Chapter 4: The Colonial Era in India',
    language: 'English',
    topic: 'Battle of Plassey, Diwani of Bengal, Doctrine of Lapse, and Drain of Wealth',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees1=4-7',
    duration: '35:40',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_05',
    title: 'Class 8 Social Science Part 1 Ch 5: Universal Franchise & India\'s Electoral System',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 1',
    chapterNumber: 5,
    chapterTitle: 'Chapter 5: Universal Franchise and India\'s Electoral System',
    language: 'English',
    topic: 'Election Commission of India, Article 326, EVMs, VVPAT, and First General Elections',
    thumbnailUrl: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees1=5-7',
    duration: '29:50',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_06',
    title: 'Class 8 Social Science Part 1 Ch 6: The Parliamentary System - Lok Sabha & Rajya Sabha',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 1',
    chapterNumber: 6,
    chapterTitle: 'Chapter 6: The Parliamentary System: Legislature and Executive',
    language: 'English',
    topic: 'Law-making Procedure, Question Hour, Money Bills, and Collective Responsibility',
    thumbnailUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees1=6-7',
    duration: '32:15',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_07',
    title: 'Class 8 Social Science Part 1 Ch 7: Factors of Production - Land, Labour, Capital, Enterprise',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 1',
    chapterNumber: 7,
    chapterTitle: 'Chapter 7: Factors of Production',
    language: 'English',
    topic: 'Fixed vs Working Capital, Human Capital, Entrepreneurship, and Economic Efficiency',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees1=7-7',
    duration: '27:30',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_08',
    title: 'Class 8 Social Science Part 2 Ch 1: World Geography: Continents, Biomes & Currents',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 2',
    chapterNumber: 1,
    chapterTitle: 'Chapter 1: World Geography: Some Glimpses',
    language: 'English',
    topic: 'Plate Tectonics, Andes, Ocean Currents, Mediterranean Biome, and Amazon Basin',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees2=1-8',
    duration: '33:40',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_09',
    title: 'Class 8 Social Science Part 2 Ch 2: India\'s Long Road to Independence - 1857 to 1947',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 2',
    chapterNumber: 2,
    chapterTitle: 'Chapter 2: India\'s Long Road to Independence',
    language: 'English',
    topic: 'Revolt of 1857, Satyagraha, Dandi March, Quit India Movement, and Netaji INA',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees2=2-8',
    duration: '38:15',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_10',
    title: 'Class 8 Social Science Part 2 Ch 3: A Journey Through Indian Architecture',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 2',
    chapterNumber: 3,
    chapterTitle: 'Chapter 3: A Journey Through Indian Architecture',
    language: 'English',
    topic: 'Nagara & Dravida Temples, Ellora Monolithic Caves, Taj Mahal, and Gol Gumbaz',
    thumbnailUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees2=3-8',
    duration: '35:20',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_11',
    title: 'Class 8 Social Science Part 2 Ch 4: The Role of the Judiciary in Our Society',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 2',
    chapterNumber: 4,
    chapterTitle: 'Chapter 4: The Role of the Judiciary in Our Society',
    language: 'English',
    topic: 'Supreme Court of India, Public Interest Litigation (PIL), and Criminal vs Civil Law',
    thumbnailUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees2=4-8',
    duration: '30:45',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_12',
    title: 'Class 8 Social Science Part 2 Ch 5: Citizenship: Rights and Duties',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 2',
    chapterNumber: 5,
    chapterTitle: 'Chapter 5: Citizenship: Rights and Duties',
    language: 'English',
    topic: 'Fundamental Rights, Article 51A Duties, Scientific Temper, and Indian Secularism',
    thumbnailUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees2=5-8',
    duration: '29:10',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_13',
    title: 'Class 8 Social Science Part 2 Ch 6: Dynamics of Population & Demographic Dividend',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 2',
    chapterNumber: 6,
    chapterTitle: 'Chapter 6: Dynamics of Population',
    language: 'English',
    topic: 'Population Pyramids, Birth/Death Rates, Working-Age Youth, and Density Factors',
    thumbnailUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees2=6-8',
    duration: '31:50',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_14',
    title: 'Class 8 Social Science Part 2 Ch 7: India\'s Urban Landscape - Municipal Governance',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 2',
    chapterNumber: 7,
    chapterTitle: 'Chapter 7: India\'s Urban Landscape',
    language: 'English',
    topic: '74th Amendment Act, Municipal Corporations, Smart Cities, and Waste Management',
    thumbnailUrl: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees2=7-8',
    duration: '28:35',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_soc_vid_15',
    title: 'Class 8 Social Science Part 2 Ch 8: Cultural Currents: 13th to 17th Centuries',
    classLevel: 'Class 8',
    subject: 'Social Science',
    bookTitle: 'Class 8 Social Science Exploring Society Part 2',
    chapterNumber: 8,
    chapterTitle: 'Chapter 8: Cultural Currents: 13th to 17th Centuries',
    language: 'English',
    topic: 'Bhakti Movement, Guru Nanak Dev, Sufi Mysticism, and Amir Khusrau',
    thumbnailUrl: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hees2=8-8',
    duration: '36:10',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  }
];
