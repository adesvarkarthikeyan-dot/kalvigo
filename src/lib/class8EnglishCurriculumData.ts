import { Textbook, EducationalVideo } from './textbookCatalogue';

export const class8EnglishTextbook: Textbook = {
  id: 'class8_english_poorvi',
  classLevel: 'Class 8',
  subject: 'English',
  title: 'Class 8 English (NCERT Poorvi / पूर्वी)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=0-5',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-23',
  status: 'active',
  chapterCount: 5,
  coverColor: 'from-amber-600 via-orange-600 to-yellow-700',
  chapters: [
    {
      id: 'c8_eng_u1',
      bookId: 'class8_english_poorvi',
      chapterNumber: 1,
      chapterTitle: 'Unit 1: Wit and Wisdom',
      officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=1-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Explores intellect, quick-witted solutions, presence of mind, and moral discernment across three engaging sections: "The Wit that Won Hearts" (a vibrant folk narrative demonstrating how humility, sharp wit, and humor can dissolve hostility and win friends), "A Concrete Example" (an insightful and humorous piece highlighting practical intelligence over theoretical bookish pedantry), and "Wisdom Paves the Way" (a timeless philosophical fable emphasizing that true wisdom lies in empathy, prudent decisions, and forward-looking patience rather than rash reactions).',
      keyConcepts: [
        'Presence of Mind & Wit: Solving complex social dilemmas through astute thinking, humor, and tact.',
        'Practical vs Theoretical Knowledge: Applying critical discernment in real-life crises rather than mere rote learning.',
        'Moral Discretion & Restraint: How wise individuals avoid unnecessary confrontations and de-escalate tension.',
        'Humor as a Social Bridge: Breaking barriers and melting frozen prejudices through kind-hearted humor.',
        'Vocabulary & Idiomatic Fluency: Proverbs on wisdom, irony, dialogue delivery, and character sketch analysis.'
      ],
      definitions: [
        { term: 'Wit', definition: 'Mental sharpness, keen intelligence, and the inventive capacity for humorous expression.' },
        { term: 'Discernment', definition: 'The ability to judge well, perceive keen distinctions, and grasp hidden truths.' },
        { term: 'Pedantry', definition: 'Excessive, narrow concern with minor academic rules and bookish details without practical utility.' },
        { term: 'Astute', definition: 'Having or showing an ability to accurately assess situations or people and turn this to one\'s advantage.' }
      ],
      practiceQuestions: [
        'How did the protagonist in "The Wit that Won Hearts" resolve the tense confrontation with humor and intelligence?',
        'Contrast the characters in "A Concrete Example" to explain why practical street-smart wisdom often triumphs over blind textbook theory.',
        'What enduring life lesson is taught in "Wisdom Paves the Way" regarding rash judgments and patience?',
        'Write a short paragraph analyzing how humor serves as an effective peacemaker in human conflicts.'
      ],
      mcqs: [
        {
          question: 'In Unit 1 "Wit and Wisdom", what is highlighted as the supreme mark of genuine intellect?',
          options: [
            'Arrogant display of complicated jargon',
            'Applying calm discernment and humane humor to resolve practical problems',
            'Defeating others in loud arguments',
            'Memorizing large dictionaries'
          ],
          answer: 1,
          explanation: 'True wisdom and wit are demonstrated by practical empathy, presence of mind, and de-escalating conflicts constructively.'
        },
        {
          question: 'What does the word "pedantic" characterize?',
          options: [
            'Being excessively obsessive about rigid rules and minor bookish trivia',
            'Being very generous with wealth',
            'Being quiet and introverted',
            'Showing extreme physical strength'
          ],
          answer: 0,
          explanation: 'Pedantic describes someone overly focused on formal rules, trivia, or showing off book learning.'
        }
      ],
      flashcards: [
        { front: 'What is the overarching theme of Unit 1 of Class 8 Poorvi?', back: 'Wit and Wisdom — examining presence of mind, humor, and practical judgment.' },
        { front: 'What is the difference between "Knowledge" and "Wisdom"?', back: 'Knowledge is knowing facts and information; wisdom is the ability to apply that knowledge with sound moral judgment and empathy.' }
      ]
    },
    {
      id: 'c8_eng_u2',
      bookId: 'class8_english_poorvi',
      chapterNumber: 2,
      chapterTitle: 'Unit 2: Values and Dispositions',
      officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=2-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'A profoundly inspiring unit centered on supreme courage, filial empathy, and visionary entrepreneurship for public welfare. It comprises: "A Tale of Valour: Major Somnath Sharma and the Battle of Badgam" (the gripping, heroic account of India\'s first Param Vir Chakra recipient who held off enemy invaders at Srinagar airfield with unflinching courage until his last breath), "Somebody\'s Mother" (Mary Dow Brine\'s iconic, touching poem about a young boy who stops amidst bustling peers to gently help a frail elderly woman cross a snowy street, remembering she is "somebody\'s mother"), and "Verghese Kurien – I Too Had A Dream" (the historic saga of the Milkman of India who catalyzed Operation Flood and the Amul cooperative movement, empowering millions of grassroots dairy farmers).',
      keyConcepts: [
        'Supreme Patriotism & Sacrifice: Major Somnath Sharma\'s immortal radio message ("The enemy are only 50 yards from us... I will not withdraw an inch") and posthumous PVC honor.',
        'Spontaneous Kindness & Filial Reverence: The young boy\'s gentle respect for the elderly in "Somebody\'s Mother".',
        'Cooperative Social Empowerment: Dr. Verghese Kurien\'s leadership, self-reliance, and transforming India from milk-deficient into the world\'s largest milk producer.',
        'Civic Responsibility: Cultivating values of honor, compassion, community stewardship, and perseverance.',
        'Literary & Narrative Devices: Heroic non-fiction biography, rhyming ballad meter, and autobiographical memoir.'
      ],
      definitions: [
        { term: 'Valour', definition: 'Great courage and steadfast bravery, especially in the face of mortal danger or battle.' },
        { term: 'Param Vir Chakra', definition: 'India\'s highest military decoration awarded for highest degree of valour in the presence of the enemy.' },
        { term: 'Grassroots', definition: 'The most basic, ordinary level of an activity or society, especially involving working-class rural citizens.' },
        { term: 'Filial', definition: 'Relating to or befitting a son or daughter, marked by affectionate duty and respect.' }
      ],
      practiceQuestions: [
        'Describe the tactical importance of the Battle of Badgam in 1947 and how Major Somnath Sharma displayed superhuman leadership.',
        'In the poem "Somebody\'s Mother", why did the boy choose to assist the elderly lady while his companions hurried past?',
        'How did Dr. Verghese Kurien\'s "Amul" cooperative model dismantle predatory middleman exploitation and empower rural women and farmers?',
        'Which value in Unit 2 resonates most with you as a 21st-century learner, and why?'
      ],
      mcqs: [
        {
          question: 'Who was the first recipient of India\'s highest military gallantry award, the Param Vir Chakra?',
          options: ['Captain Vikram Batra', 'Major Somnath Sharma', 'Havildar Abdul Hamid', 'Subedar Joginder Singh'],
          answer: 1,
          explanation: 'Major Somnath Sharma was posthumously awarded the first Param Vir Chakra for his legendary stand at Badgam in November 1947.'
        },
        {
          question: 'Dr. Verghese Kurien is internationally revered as the architect of which historic national movement?',
          options: ['The Green Revolution', 'Operation Flood (White Revolution)', 'The Blue Revolution', 'The Industrial Corridor'],
          answer: 1,
          explanation: 'Dr. Kurien founded the White Revolution (Operation Flood) and built the Amul cooperative dairy revolution.'
        }
      ],
      flashcards: [
        { front: 'Who wrote the poem "Somebody\'s Mother"?', back: 'Mary Dow Brine.' },
        { front: 'What was Major Somnath Sharma\'s immortal last radio transmission?', back: '"The enemy are only 50 yards from us. We are heavily outnumbered. I will not withdraw an inch but look after our airfield to the last man and our last round."' },
        { front: 'What does "Operation Flood" refer to in modern Indian history?', back: 'The world\'s largest agricultural dairy development program spearheaded by Dr. Verghese Kurien to make India self-sufficient in milk.' }
      ]
    },
    {
      id: 'c8_eng_u3',
      bookId: 'class8_english_poorvi',
      chapterNumber: 3,
      chapterTitle: 'Unit 3: Mystery and Magic',
      officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=3-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Ignites imaginative curiosity, analytical deduction, and artistic awe through three spellbinding selections: "The Case of the Fifth Word" (a clever detective mystery story where observation of forensic clues, linguistic wordplay, and forensic deduction crack an intricate code), "The Magic Brush of Dreams" (an enchanting folkloric fantasy celebrating the sacred power of art and pure-hearted creativity against greedy despotism, reminiscent of the Ma Liang paintbrush tradition), and "Spectacular Wonders" (an awe-inspiring narrative examining incredible natural and architectural marvels that evoke human wonder and scientific inquiry).',
      keyConcepts: [
        'Deductive Reasoning & Clue Analysis: How keen observation of textual anomalies and behavioral cues unmasks mysteries.',
        'Artistic Integrity & Empathy: Art as an instrument for community uplifting rather than selfish hoarding and tyrannical exploitation.',
        'Natural & Cultural Wonders: Exploring the mysterious balance and sublime beauty of the cosmos and ancient monuments.',
        'Suspense & Foreshadowing: Plot structure, narrative tempo, dramatic hooks, and satisfying resolution in mystery tales.',
        'Grammar in Action: Active vs Passive voice in forensic reports, modal verbs of deduction (must be, cannot be, might have been).'
      ],
      definitions: [
        { term: 'Deduction', definition: 'The process of reaching a logical conclusion through the analysis of facts, clues, and premises.' },
        { term: 'Despotism', definition: 'The exercise of absolute, cruel, and oppressive power by a ruler or authority.' },
        { term: 'Foreshadowing', definition: 'A literary device in which a writer gives an advance hint of what is to come later in the story.' },
        { term: 'Sublime', definition: 'Of such great excellence, grandeur, or beauty as to inspire deep admiration and awe.' }
      ],
      practiceQuestions: [
        'How did the detective unravel "The Case of the Fifth Word"? Explain the significance of linguistic anomalies.',
        'What moral test did the owner of the magical paintbrush face in "The Magic Brush of Dreams"?',
        'How does nature showcase "Spectacular Wonders" that rival man-made engineering feats?',
        'Write a short mystery opening using suspenseful vocabulary and at least two clues.'
      ],
      mcqs: [
        {
          question: 'What is the primary literary function of "foreshadowing" in a detective or suspense story?',
          options: [
            'To reveal the killer on page one',
            'To plant subtle hints and cues that build anticipation and logical cohesion',
            'To make sentences longer',
            'To describe characters\' clothing only'
          ],
          answer: 1,
          explanation: 'Foreshadowing creates narrative anticipation and provides subtle clues that make the eventual revelation credible and exciting.'
        },
        {
          question: 'In "The Magic Brush of Dreams", what happens when the brush is abused for selfish greed?',
          options: ['The paintings vanish or backfire on the greedy tyrant', 'It creates diamonds endlessly', 'It turns into iron', 'Nothing happens'],
          answer: 0,
          explanation: 'Folk magic brushes only work with pure moral intentions; greedy abusers invariably face retribution.'
        }
      ],
      flashcards: [
        { front: 'What is "deductive reasoning" in mystery literature?', back: 'Drawing guaranteed logical conclusions by evaluating specific clues against general principles.' },
        { front: 'Name the three parts in Class 8 Poorvi Unit 3.', back: 'The Case of the Fifth Word, The Magic Brush of Dreams, and Spectacular Wonders.' }
      ]
    },
    {
      id: 'c8_eng_u4',
      bookId: 'class8_english_poorvi',
      chapterNumber: 4,
      chapterTitle: 'Unit 4: Environment',
      officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=4-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Focuses on deep ecological sensitivity, patience, agricultural rhythms, and human reliance on the living biosphere. The unit features: "The Cherry Tree" by Ruskin Bond (Rakesh, a young Himalayan boy living with his grandfather in Mussoorie, plants a tiny cherry seed and witnesses its miraculous resilience against goats, scythes, heavy monsoon snows, and pests until it blooms into a majestic fruiting tree), "Harvest Hymn" by Sarojini Naidu (a vibrant, lyrical celebration of Indian farmers paying reverent gratitude to the Sun, Rain, and Earth for plentiful crops), and "Waiting for the Rain" (a moving portrayal of rural agrarian patience, climate vulnerability, and the sacred joy of monsoon arrival in drought-prone India).',
      keyConcepts: [
        'Resilience of Nature: Rakesh\'s cherry tree survives being eaten by a goat, chopped in two by a grass-cutter, and buried in snow, proving nature\'s will to flourish.',
        'Patience and Generative Stewardship: "Nothing is only what it seems... we made our own tree," understanding pride of nurturing life.',
        'Agrarian Gratitude in Indian Poetry: Sarojini Naidu\'s celebration of farmers, seasonal deities, golden sheaves, and collective thanksgiving.',
        'Monsoon as the Lifeblood of India: The psychological and economic reliance of rural communities on seasonal rainfall.',
        'Poetic & Narrative Devices: Lyricism, personification of seasons, rural Himalayan imagery, and ecological vocabulary.'
      ],
      definitions: [
        { term: 'Stewardship', definition: 'The responsible overseeing, protection, and preservation of natural resources and living creatures.' },
        { term: 'Hymn', definition: 'A religious or reverent song of praise, celebration, and thanksgiving.' },
        { term: 'Agrarian', definition: 'Relating to cultivated land, agriculture, farming communities, and rural livelihoods.' },
        { term: 'Resilience', definition: 'The capacity of living organisms or ecosystems to recover quickly from damage, hardships, and trauma.' }
      ],
      practiceQuestions: [
        'Trace the various trials faced by Rakesh’s cherry tree before it finally produced blossoms and fruit in Ruskin Bond\'s story.',
        'What did grandfather mean when he and Rakesh looked at the mature cherry tree and murmured, "Just one small seed... is this what it feels like to be God?"',
        'How does Sarojini Naidu invoke the Sun, Wind, and Rain in "Harvest Hymn"?',
        'Explain why rain is awaited not just as weather, but as a festival of survival across Indian villages in "Waiting for the Rain".'
      ],
      mcqs: [
        {
          question: 'Who wrote the celebrated story "The Cherry Tree"?',
          options: ['R.K. Narayan', 'Ruskin Bond', 'Mulk Raj Anand', 'Vikram Seth'],
          answer: 1,
          explanation: 'Ruskin Bond wrote "The Cherry Tree", set in the Garhwal Himalayan foothills near Mussoorie.'
        },
        {
          question: 'What poetic title is famously bestowed upon Sarojini Naidu, the author of "Harvest Hymn"?',
          options: ['The Morning Star of India', 'The Nightingale of India (Bharat Kokila)', 'The Poetic Seer', 'The Golden Singer'],
          answer: 1,
          explanation: 'Sarojini Naidu was affectionately known as the "Nightingale of India" (Bharat Kokila) for her lyrical poetry.'
        }
      ],
      flashcards: [
        { front: 'What seed does Rakesh plant in Ruskin Bond\'s "The Cherry Tree"?', back: 'A single cherry seed in the mountain soil of Mussoorie.' },
        { front: 'What three natural forces are thanked in Sarojini Naidu\'s "Harvest Hymn"?', back: 'Surya (Sun/Light), Varuna (Water/Rain), and Prithvi (Earth/Soil).' }
      ]
    },
    {
      id: 'c8_eng_u5',
      bookId: 'class8_english_poorvi',
      chapterNumber: 5,
      chapterTitle: 'Unit 5: Science and Curiosity',
      officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=5-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'A thrilling frontier unit blending science fiction, scientific history, and microscope optics to celebrate human curiosity and pioneering Indian researchers: "Feathered Friend" by legendary sci-fi master Arthur C. Clarke (Sven Olsen secretly brings a pet canary named Claribel aboard a space station; when life-support systems fail and silent alarm monitors malfunction, the sensitive canary faints first, alerting the crew to a catastrophic oxygen leak and saving all their lives), "Magnifying Glass" (a fascinating study of lenses, microscopic marvels, and how optical tools transformed microbiology and human understanding), and "Bibha Chowdhuri: The Beam of Light that Lit the Path for Women in Indian Science" (the inspiring biography of Dr. Bibha Chowdhuri, the pioneering Indian cosmic ray physicist whose research at Bose Institute and Tata Institute of Fundamental Research paved the way for subatomic particle discoveries and women in STEM).',
      keyConcepts: [
        'Biological Sentinel in Space Exploration: Arthur C. Clarke\'s brilliant use of the historical "canary in the coal mine" metaphor adapted for modern space stations.',
        'Scientific Instruments & Observation: The evolution from simple magnifying lenses to electron microscopes unveiling the microscopic universe.',
        'Pioneering Women in STEM: Dr. Bibha Chowdhuri\'s pathbreaking work on cosmic rays, meson detection, and overcoming gender prejudice in 20th-century physics.',
        'The Scientific Temper: Asking questions, empirical verification, recognizing anomalies, and courage in frontier research.',
        'Science Fiction Vocabulary: Orbital mechanics, zero-gravity, life-support circuits, cosmic rays, and particle emulsions.'
      ],
      definitions: [
        { term: 'Sentinel Species', definition: 'An organism (like a canary) used to detect early environmental hazards, toxins, or oxygen depletion before humans can notice them.' },
        { term: 'Cosmic Rays', definition: 'Highly energetic atomic particles traveling through outer space at nearly the speed of light, bombarding Earth\'s atmosphere.' },
        { term: 'Scientific Temper', definition: 'A mindset characterized by logical reasoning, empirical inquiry, observation, and rejection of superstition.' },
        { term: 'Meson', definition: 'A subatomic particle composed of an equal number of quarks and antiquarks, bound by the strong interaction.' }
      ],
      practiceQuestions: [
        'In Arthur C. Clarke’s "Feathered Friend", how did Claribel the canary serve as a more reliable life-saver than million-dollar automated alarms?',
        'Who was Dr. Bibha Chowdhuri, and why did the International Astronomical Union (IAU) name a star "Bibha" in her honour?',
        'How did the invention of magnifying lenses and microscopes revolutionize medicine and biology?',
        'Discuss why science fiction literature often inspires real-world scientific and technological breakthroughs.'
      ],
      mcqs: [
        {
          question: 'In "Feathered Friend", why did Claribel the canary lose consciousness on the space station?',
          options: [
            'She was frightened by space vacuum',
            'An oxygen circuit froze and air purifiers failed, causing subtle oxygen starvation',
            'She ate space rations',
            'The cabin temperature dropped to zero'
          ],
          answer: 1,
          explanation: 'A frozen valve had caused an undetected oxygen leak which electronic alarms failed to register, but the sensitive canary fainted, warning the crew in time.'
        },
        {
          question: 'Dr. Bibha Chowdhuri carried out pioneering research in which scientific field?',
          options: ['Cosmic Ray Physics and Particle Detection', 'Deep Sea Oceanography', 'Ancient Palaeontology', 'Textile Chemistry'],
          answer: 0,
          explanation: 'Dr. Bibha Chowdhuri was a world-class Indian physicist who researched cosmic rays and meson particles with Homi Bhabha and D.M. Bose.'
        }
      ],
      flashcards: [
        { front: 'Who is the author of the science-fiction story "Feathered Friend"?', back: 'Arthur C. Clarke (author of 2001: A Space Odyssey).' },
        { front: 'What cosmic object is named "Bibha" by the International Astronomical Union?', back: 'A yellow-white subgiant star (HD 86081) in the constellation Sextans, honoring Dr. Bibha Chowdhuri.' },
        { front: 'Why were canaries historically taken into coal mines?', back: 'Because birds have high metabolic rates and succumb to poisonous gases (like carbon monoxide or low oxygen) long before humans, giving miners early warning.' }
      ]
    }
  ]
};

export const class8EnglishEducationalVideos: EducationalVideo[] = [
  {
    id: 'c8_eng_vid_01',
    title: 'Class 8 English Unit 1: Wit and Wisdom - Complete Story Analysis & Vocabulary',
    classLevel: 'Class 8',
    subject: 'English',
    bookTitle: 'Class 8 English Poorvi',
    chapterNumber: 1,
    chapterTitle: 'Unit 1: Wit and Wisdom',
    language: 'English',
    topic: 'Presence of Mind, Humor, Proverbs, and Literary Analysis of Poorvi Unit 1',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=1-5',
    duration: '27:40',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_eng_vid_02',
    title: 'Class 8 English Unit 2: Values and Dispositions - Major Somnath Sharma & Dr Kurien',
    classLevel: 'Class 8',
    subject: 'English',
    bookTitle: 'Class 8 English Poorvi',
    chapterNumber: 2,
    chapterTitle: 'Unit 2: Values and Dispositions',
    language: 'English',
    topic: 'Battle of Badgam, Mary Dow Brine Poem, and White Revolution Biography',
    thumbnailUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=2-5',
    duration: '33:15',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_eng_vid_03',
    title: 'Class 8 English Unit 3: Mystery and Magic - Deductive Detective Reading & Fantasy',
    classLevel: 'Class 8',
    subject: 'English',
    bookTitle: 'Class 8 English Poorvi',
    chapterNumber: 3,
    chapterTitle: 'Unit 3: Mystery and Magic',
    language: 'English',
    topic: 'The Case of the Fifth Word, The Magic Brush, and Natural Wonders',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=3-5',
    duration: '29:50',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_eng_vid_04',
    title: 'Class 8 English Unit 4: Environment - The Cherry Tree (Ruskin Bond) & Harvest Hymn',
    classLevel: 'Class 8',
    subject: 'English',
    bookTitle: 'Class 8 English Poorvi',
    chapterNumber: 4,
    chapterTitle: 'Unit 4: Environment',
    language: 'English',
    topic: 'Ruskin Bond Himalayan Ecology, Sarojini Naidu Verse, and Monsoons',
    thumbnailUrl: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=4-5',
    duration: '31:25',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_eng_vid_05',
    title: 'Class 8 English Unit 5: Science and Curiosity - Arthur C. Clarke & Dr. Bibha Chowdhuri',
    classLevel: 'Class 8',
    subject: 'English',
    bookTitle: 'Class 8 English Poorvi',
    chapterNumber: 5,
    chapterTitle: 'Unit 5: Science and Curiosity',
    language: 'English',
    topic: 'Space Station Sentinel Canary, Optics, and Cosmic Ray Meson Physics',
    thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hepr1=5-5',
    duration: '36:10',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  }
];
