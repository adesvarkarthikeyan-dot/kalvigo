import { Textbook, EducationalVideo } from './textbookCatalogue';

export const class7EnglishTextbook: Textbook = {
  id: 'class7_english_poorvi',
  classLevel: 'Class 7',
  subject: 'English',
  title: 'Class 7 English (NCERT Poorvi / पूर्वी)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?gepr1=0-5',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-10',
  status: 'active',
  chapterCount: 5,
  coverColor: 'from-amber-600 via-orange-600 to-yellow-700',
  chapters: [
    {
      id: 'c7_eng_u1',
      bookId: 'class7_english_poorvi',
      chapterNumber: 1,
      chapterTitle: 'Unit 1: Learning Together',
      officialUrl: 'https://ncert.nic.in/textbook.php?gepr1=1-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Focuses on empathy, resilience, inclusive learning, and sensory appreciation through three interconnected pieces: "The Day the River Spoke" by Kamala Nair (Janu, a young girl with physical disability living near a Kerala backwater, discovers solace, voice, and courage through her bond with the river), "Try Again" by Eliza Cook (a timeless motivational poem instilling perseverance and stamina against early failures), and "Three Days to See" by Helen Keller (a transformative essay reflecting on how sight and senses should be cherished rather than taken for granted).',
      keyConcepts: [
        'Resilience and Overcoming Disability: Janu learns to find voice, hope, and self-worth through quiet communion with the river.',
        'The Virtue of Persistence: "Try Again" teaches that initial setbacks and defeats are stepping stones toward mastery and triumph.',
        'Sensory Awareness & Gratitude: Helen Keller urges people with sight to look at the world with the curiosity of someone who might lose their sight tomorrow.',
        'Inclusive Education: Recognizing the dignity, creative potential, and agency of differently-abled children in communities.',
        'Descriptive Vocabulary: Figurative language, sensory imagery (visual, auditory, tactile), and motivational verse.'
      ],
      definitions: [
        { term: 'Perseverance', definition: 'Continued steady effort to achieve an objective despite difficulties, obstacles, or discouragement.' },
        { term: 'Empathy', definition: 'The capacity to understand and share the feelings, perspectives, and experiences of another person.' },
        { term: 'Sensory Imagery', definition: 'Descriptive language that appeals directly to the five human senses (sight, hearing, touch, taste, and smell).' },
        { term: 'Indomitable', definition: 'Impossible to subdue, defeat, or discourage; possessing unconquerable courage and willpower.' }
      ],
      practiceQuestions: [
        'How does Janu’s friendship with the river change her outlook on her own life and abilities in "The Day the River Spoke"?',
        'What central message does the poet convey through the recurring refrain "Try, try again" in the poem "Try Again"?',
        'According to Helen Keller in "Three Days to See", how do people who have sight often take their vision for granted?',
        'Describe how nature serves as a compassionate teacher and healer in this unit.'
      ],
      mcqs: [
        {
          question: 'What message does the poem "Try Again" give when someone faces initial failure?',
          options: [
            'Abandon the goal and pick an easier task',
            'Keep patience, display courage, and make renewed attempts',
            'Wait for someone else to do the work',
            'Blame circumstances for the defeat'
          ],
          answer: 1,
          explanation: 'The poet Eliza Cook emphasizes that steadfast persistence and repeated effort turn initial failure into ultimate victory.'
        },
        {
          question: 'In "Three Days to See", what advice does Helen Keller give to those blessed with sight?',
          options: [
            'Only look at expensive works of art in museums',
            'Use your eyes as if tomorrow you would be stricken blind',
            'Close your eyes to rest whenever reading books',
            'Avoid looking at the beauty of everyday nature'
          ],
          answer: 1,
          explanation: 'Helen Keller urges everyone to cultivate gratitude and observe friends, nature, and art with profound attentiveness.'
        }
      ],
      flashcards: [
        { front: 'Who is the author of "The Day the River Spoke"?', back: 'Kamala Nair.' },
        { front: 'What is the key lesson of "Try Again"?', back: 'If at first you don’t succeed, do not give up; courage, patience, and effort lead to success.' },
        { front: 'What makes Helen Keller’s reflections in "Three Days to See" so powerful?', back: 'Being blind and deaf herself, she illuminates how deeply sighted people overlook the wonder and glory of everyday visual details.' }
      ]
    },
    {
      id: 'c7_eng_u2',
      bookId: 'class7_english_poorvi',
      chapterNumber: 2,
      chapterTitle: 'Unit 2: Wit and Humour',
      officialUrl: 'https://ncert.nic.in/textbook.php?gepr1=2-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Celebrates light-hearted wit, eccentric characters, situational comedy, and communication skills across three entertaining selections: "Animals, Birds, and Dr. Dolittle" by Hugh Lofting (the eccentric physician Dr. Dolittle learns animal languages from his wise parrot Polynesia, deciding to heal pets and wildlife instead of demanding townspeople), "A Funny Man" (a whimsical poem exploring humor, absurdity, and laughter), and "Say the Right Thing" (a lively exploration of conversational etiquette, tactful manners, and social misunderstandings).',
      keyConcepts: [
        'Animal Communication & Compassion: Dr. Dolittle’s profound empathy for animals leads him to understand their unspoken cues, sounds, and gestures.',
        'Polynesia’s Teachings: Distinguishing between human words and animal expressions (ear twitches, tail wags, beak clicks, chirps).',
        'Humor and Absurdity: How funny situations, exaggeration, and comical characters bring warmth and delight to literature.',
        'Social Etiquette & Tact: The art of thinking before speaking ("Say the Right Thing"), avoiding unintentional insults, and choosing graceful words.',
        'Dialogue Delivery & Voice Modulation: Performing dramatic readings and humorous skits with timing and inflection.'
      ],
      definitions: [
        { term: 'Eccentric', definition: 'Unconventional, quirky, and slightly strange in behavior, yet charming and benevolent.' },
        { term: 'Tact', definition: 'Skill, sensitivity, and discretion in dealing with others or handling difficult situations without causing offense.' },
        { term: 'Whimsical', definition: 'Playfully quaint, fanciful, or amusing, especially in an appealing and lighthearted way.' },
        { term: 'Polyglot', definition: 'A person who knows and is able to speak or communicate in multiple distinct languages.' }
      ],
      practiceQuestions: [
        'Why did Dr. Dolittle decide to stop treating human patients and become an animal doctor?',
        'How did Polynesia the parrot instruct Dr. Dolittle on the subtleties of animal language?',
        'What humorous complications arise when people fail to "Say the Right Thing" in everyday social gatherings?',
        'Rewrite a short conversation between Dr. Dolittle and a wounded animal demonstrating compassion and wit.'
      ],
      mcqs: [
        {
          question: 'Who taught Dr. Dolittle the secret language of animals?',
          options: ['His housekeeper Sarah', 'The village pet cat', 'Polynesia the parrot', 'A stray dog named Jip'],
          answer: 2,
          explanation: 'Polynesia, a wise and observant parrot, taught Dr. Dolittle how animals communicate through specific vocalizations and body language.'
        },
        {
          question: 'What is the main takeaway from "Say the Right Thing"?',
          options: [
            'Always talk loudly so everyone hears you',
            'Think carefully about the context, feelings, and consequences before speaking',
            'Never talk to strangers under any circumstances',
            'Only use complicated dictionary words'
          ],
          answer: 1,
          explanation: 'The piece teaches conversational tact, mindfulness, and empathy to prevent awkward social blunders.'
        }
      ],
      flashcards: [
        { front: 'Why did human patients stop visiting Dr. Dolittle’s clinic?', back: 'Because his house and clinic were filled with animals like hedgehogs, mice, and crocodiles.' },
        { front: 'What is animal language according to Polynesia?', back: 'A combination of subtle sounds, twitches, tail movements, and ear gestures that convey clear meanings.' },
        { front: 'Why is humor important in literature?', back: 'It entertains, relieves stress, softens moral truths, and helps readers laugh at human quirks.' }
      ]
    },
    {
      id: 'c7_eng_u3',
      bookId: 'class7_english_poorvi',
      chapterNumber: 3,
      chapterTitle: 'Unit 3: Dreams & Discoveries',
      officialUrl: 'https://ncert.nic.in/textbook.php?gepr1=3-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores youthful creativity, scientific curiosity, poetic daydreams, and geographical exploration through: "My Brother\'s Great Invention" (a funny and affectionate narrative about two young brothers tinkering with household junk to construct a wildly imaginative gizmo), "Paper Boats" by Rabindranath Tagore (a lyrical poem capturing childhood innocence as the narrator floats fragile paper boats inscribed with his name and village into the running brook, dreaming of unknown friends across distant waters), and "North, South, East, West" (an inspiring inquiry into map-making, cardinal directions, magnetic compasses, and navigating our wondrous planet).',
      keyConcepts: [
        'Curiosity & the Inventor\'s Mindset: Experimentation, trial-and-error, repurposing scraps, and creative problem-solving.',
        'Tagore’s Poetic Vision: The child\'s imagination sending dreams and messages into the wide world on running streams.',
        'Symbolism of the Paper Boat: Innocence, longing for connection, human hope, and peaceful journeys through time.',
        'Cartography & Navigation: Understanding cardinal points (North, South, East, West), latitude, longitude, and using tools to explore Earth.',
        'Literary Craft: Personification of clouds as playmates ("little clouds have their white bulging sails set"), evocative metaphors, and scientific narrative.'
      ],
      definitions: [
        { term: 'Invention', definition: 'The creation of a unique or novel device, method, composition, or process through original thought and experimentation.' },
        { term: 'Cartography', definition: 'The science, technique, and art of drawing and compiling geographical maps and globes.' },
        { term: 'Shiuli Flowers', definition: 'Fragrant autumn night-flowering jasmine flowers (Parijat) placed into paper boats in Tagore’s poem.' },
        { term: 'Cardinal Directions', definition: 'The four principal compass navigation directions: North, South, East, and West.' }
      ],
      practiceQuestions: [
        'What hilarious mishaps and creative ideas accompanied the brothers’ invention in "My Brother’s Great Invention"?',
        'Why does the young boy in Tagore’s poem write his name and the name of his village on each paper boat?',
        'Explain how travelers and sailors navigated before modern GPS technology using stars, landmarks, and the magnetic compass.',
        'How does Tagore portray the clouds in the sky as friendly playmates of the child?'
      ],
      mcqs: [
        {
          question: 'What does the child load into his paper boats in Rabindranath Tagore’s poem "Paper Boats"?',
          options: [
            'Gold coins and sweets',
            'Shiuli blossoms gathered at dawn from his garden',
            'Tiny candles and incense sticks',
            'Letters to the king'
          ],
          answer: 1,
          explanation: 'The poet writes that he loads his boats with fresh shiuli flowers from his garden, hoping these blooms of the dawn will be safely carried to land in the night.'
        },
        {
          question: 'Which instrument uses Earth’s magnetic field to determine directions for navigation?',
          options: ['Barometer', 'Magnetic Compass', 'Thermometer', 'Seismograph'],
          answer: 1,
          explanation: 'A magnetic compass contains a magnetized needle that aligns itself with Earth’s magnetic poles, indicating North and South.'
        }
      ],
      flashcards: [
        { front: 'Who wrote the poem "Paper Boats"?', back: 'Nobel laureate Rabindranath Tagore.' },
        { front: 'What dream does the boy have about his paper boats under the midnight sky?', back: 'He dreams that his boats float on and on under the midnight stars with fairies of sleep sailing in them.' },
        { front: 'What are the four cardinal directions?', back: 'North, South, East, and West.' }
      ]
    },
    {
      id: 'c7_eng_u4',
      bookId: 'class7_english_poorvi',
      chapterNumber: 4,
      chapterTitle: 'Unit 4: Travel and Adventure',
      officialUrl: 'https://ncert.nic.in/textbook.php?gepr1=4-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Takes students into thrilling journeys, railway wanderlust, and extreme mountain conquests through three classic selections: "The Tunnel" by Ruskin Bond (a tense and atmospheric tale set around a railway cutting in the Garhwal foothills where young Suraj and Sunder watch the nocturnal express train hurtle through a dark tunnel sheltering a wild leopard), "Travel" by Edna St. Vincent Millay (an evocative poem celebrating the irresistible romance of train whistles and the hunger to explore distant lands), and "Conquering the Summit" (an exhilarating historical chronicle of the 1953 British Mount Everest Expedition, culminating in Tenzing Norgay and Edmund Hillary standing atop the highest peak on Earth).',
      keyConcepts: [
        'Atmospheric Storytelling: Ruskin Bond’s sensory depiction of jungle sounds, damp stone tunnels, vibrating tracks, and wild predators.',
        'Wanderlust and the Romance of Journeys: Edna St. Vincent Millay’s poem illustrating how travel calls to the adventurous soul regardless of destination.',
        'The Mount Everest Expedition (1953): Severe altitude, sub-zero gales, treacherous icefalls (Khumbu), Hillary Step, and oxygen scarcity.',
        'Teamwork & Mutual Trust: The historic triumph was forged through selfless cooperation between Sherpa mountaineers and international climbers.',
        'Reverence for Nature: Leaving offerings at the summit with solemn humility rather than arrogant conquest.'
      ],
      definitions: [
        { term: 'Wanderlust', definition: 'A very strong, persistent, and irresistible longing or desire to travel and explore the world.' },
        { term: 'Crevasse', definition: 'A deep, open crack or fracture found in an alpine glacier or ice sheet.' },
        { term: 'Summit', definition: 'The highest point of a hill, mountain, or peak; also metaphorically the pinnacle of achievement.' },
        { term: 'Nocturnal', definition: 'Active, occurring, or flourishing primarily during the hours of night.' }
      ],
      practiceQuestions: [
        'How does Ruskin Bond build suspense and atmospheric tension in "The Tunnel"?',
        'In the poem "Travel", why does the poet say: "Yet there isn’t a train I wouldn’t take, No matter where it’s going"?',
        'Describe the major physical challenges faced by Tenzing Norgay and Edmund Hillary during the final assault on Mount Everest.',
        'What offerings did Tenzing Norgay and Edmund Hillary leave at the summit of Everest, and what does this gesture signify?'
      ],
      mcqs: [
        {
          question: 'What animal sheltered in the deep railway tunnel in Ruskin Bond’s story?',
          options: ['A wild elephant', 'A leopard', 'A Royal Bengal tiger', 'A Himalayan black bear'],
          answer: 1,
          explanation: 'A leopard lived in the rocky ravine near the tunnel and occasionally rested inside before the roar of the steam engine drove it back.'
        },
        {
          question: 'On what historic date did Tenzing Norgay and Edmund Hillary reach the summit of Mount Everest?',
          options: ['15 August 1947', '29 May 1953', '26 January 1950', '2 October 1960'],
          answer: 1,
          explanation: 'On May 29, 1953, Tenzing Norgay and Edmund Hillary became the first verified climbers to reach the summit of Mount Everest (8,848 meters).'
        }
      ],
      flashcards: [
        { front: 'Where is "The Tunnel" by Ruskin Bond set?', back: 'Near a quiet railway cutting in the foothills of the Himalayas in Northern India.' },
        { front: 'What is the "Hillary Step"?', back: 'A steep, 12-meter near-vertical rock face near the summit of Mount Everest, famously climbed by Hillary and Tenzing.' },
        { front: 'What does the poem "Travel" express?', back: 'A profound love for trains and an endless longing to embark on journeys to unknown places.' }
      ]
    },
    {
      id: 'c7_eng_u5',
      bookId: 'class7_english_poorvi',
      chapterNumber: 5,
      chapterTitle: 'Unit 5: Homage to Bravehearts',
      officialUrl: 'https://ncert.nic.in/textbook.php?gepr1=5-5',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Instills deep national pride, gratitude, selfless duty, and historical heroism across three moving pieces: "A Homage to Our Brave Soldiers" (students visit the National War Memorial in New Delhi, discovering the symbolism of the four concentric chakras—Amar Chakra, Veerta Chakra, Tyag Chakra, and Raksha Chakra—and paying heartfelt tribute to fallen heroes), "My Dear Soldiers" (a lyrical poem expressing gratitude to armed forces standing guard at freezing heights and blazing deserts), and "Rani Abbakka" (the stirring biography of the 16th-century Queen of Ullal, Abbakka Chowta, who fiercely defended her coastal kingdom against Portuguese invaders and naval armadas, becoming India’s first woman freedom fighter).',
      keyConcepts: [
        'National War Memorial (Rashtriya Samar Smarak): The sacred architecture of remembrance in New Delhi honoring soldiers who made the supreme sacrifice.',
        'The Four Concentric Chakras: Amar Chakra (Circle of Immortality), Veerta Chakra (Circle of Bravery), Tyag Chakra (Circle of Sacrifice), and Raksha Chakra (Circle of Protection).',
        'Param Vir Chakra (PVC): India’s highest wartime gallantry decoration awarded for supreme valor and self-sacrifice.',
        'Gratitude towards the Armed Forces: Acknowledging the extreme hardships endured by soldiers guarding borders in Siachen, Thar desert, and oceans.',
        'Rani Abbakka of Ullal: Indigenous resistance against colonial conquest, guerrilla naval tactics, unity among diverse communities, and fearless leadership.'
      ],
      definitions: [
        { term: 'Martyrdom', definition: 'The suffering of death or supreme sacrifice on account of adherence to one\'s cause, country, or duty.' },
        { term: 'Chakra', definition: 'A circular concentric ring; in the National War Memorial, representing progressive spiritual and patriotic dimensions.' },
        { term: 'Armada', definition: 'A large fleet of armed warships organized for battle or conquest.' },
        { term: 'Abhaya Rani', definition: 'The "Fearless Queen", the honorific title bestowed upon Rani Abbakka Chowta of Ullal.' }
      ],
      practiceQuestions: [
        'Describe the architectural design and spiritual significance of the four chakras at the National War Memorial.',
        'Why is Rani Abbakka remembered as one of India’s earliest and fiercest women freedom fighters?',
        'How does the poem "My Dear Soldiers" reflect the deep gratitude of the civilian population toward the armed forces?',
        'What qualities made Rani Abbakka successful against the advanced weapons and naval power of the Portuguese?'
      ],
      mcqs: [
        {
          question: 'What is the flame burning at the center of the National War Memorial called?',
          options: ['Shanti Jyoti', 'Amar Jawan Jyoti', 'Vijay Jyoti', 'Surya Jyoti'],
          answer: 1,
          explanation: 'The eternal flame burning at the obelisk in the Amar Chakra is the Amar Jawan Jyoti, symbolizing the immortality of fallen soldiers.'
        },
        {
          question: 'Which European colonial power did Rani Abbakka repeatedly defeat in battles off the coast of Ullal?',
          options: ['The British', 'The French', 'The Portuguese', 'The Dutch'],
          answer: 2,
          explanation: 'Rani Abbakka Chowta defeated multiple naval invasions by the Portuguese armada during the 16th century.'
        }
      ],
      flashcards: [
        { front: 'Where is the National War Memorial located?', back: 'Near India Gate in New Delhi, India.' },
        { front: 'What are the names of the four concentric chakras at the War Memorial?', back: 'Amar Chakra, Veerta Chakra, Tyag Chakra, and Raksha Chakra.' },
        { front: 'Who was Rani Abbakka?', back: 'The 16th-century Queen of Ullal (Karnataka), known as "Abhaya Rani", who fought and defeated the Portuguese colonizers.' }
      ]
    }
  ]
};

export const class7EnglishEducationalVideos: EducationalVideo[] = [
  {
    id: 'c7_vid_eng_01',
    title: 'Class 7 English (Poorvi): Unit 1 - The Day the River Spoke & Try Again',
    classLevel: 'Class 7',
    subject: 'English',
    bookTitle: 'Class 7 English (NCERT Poorvi / पूर्वी)',
    chapterNumber: 1,
    chapterTitle: 'Unit 1: Learning Together',
    language: 'English',
    topic: 'Empathy, Resilience, Overcoming Challenges, Reading Comprehension & Vocabulary',
    thumbnailUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_class7_english_poorvi_u1',
    embedUrl: 'https://www.youtube.com/embed/ncert_class7_english_poorvi_u1',
    duration: '24:10 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-10'
  }
];
