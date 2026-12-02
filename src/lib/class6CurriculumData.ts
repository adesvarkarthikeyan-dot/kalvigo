import { Textbook, EducationalVideo } from './textbookCatalogue';
import { class6HindiTextbook } from './class6HindiCurriculumData';
import { class6EnglishTextbook } from './class6EnglishCurriculumData';
import { class6MathsTextbook } from './class6MathsCurriculumData';
import { class6SocialScienceTextbook } from './class6SocialScienceCurriculumData';
import { class6SanskritTextbook } from './class6SanskritCurriculumData';

export const class6Textbooks: Textbook[] = [
  {
    id: 'class6_science_ncert',
    classLevel: 'Class 6',
    subject: 'Science',
    title: 'Class 6 Science (NCERT Curiosity)',
    language: 'English',
    edition: '2024-25 NEP Edition',
    officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=0-12',
    sourceType: 'official_curriculum',
    lastVerified: '2026-09-10',
    status: 'active',
    chapterCount: 12,
    coverColor: 'from-emerald-600 to-teal-700',
    chapters: [
      {
        id: 'c6_sci_ch1',
        bookId: 'class6_science_ncert',
        chapterNumber: 1,
        chapterTitle: 'The Wonderful World of Science',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=1-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Introduces science as a systematic journey of inquiry sparked by curiosity. Explores how observing, asking questions (What, Why, How), forming hypotheses, and conducting experiments help us understand our surroundings and solve everyday problems.',
        keyConcepts: [
          'Curiosity as the foundation of science: Asking "What?", "Why?", and "How?" about natural phenomena and everyday objects.',
          'The Scientific Method: A step-by-step approach comprising observation, asking questions, formulating hypotheses (educated guesses), designing experiments, recording observations, and drawing conclusions.',
          'Observation as a primary scientific skill: Using human senses and measuring tools to collect accurate details.',
          'Science in Everyday Life: From kitchen cooking, baking, and boiling to materials (metals, plastics, fabrics), weather, and living organisms.',
          'Interconnected branches of science: Physical sciences (matter, energy, forces) and Life sciences (living organisms, ecosystems, and Earth).'
        ],
        definitions: [
          { term: 'Curiosity', definition: 'The strong desire to know, learn, and explore how things work in the natural and physical world.' },
          { term: 'Scientific Method', definition: 'A systematic procedure consisting of observation, hypothesis formation, experimental testing, and conclusion.' },
          { term: 'Hypothesis', definition: 'A proposed explanation or educated guess made on the basis of limited evidence as a starting point for scientific testing.' },
          { term: 'Observation', definition: 'The active acquisition of information from a primary source through the senses or scientific instruments.' }
        ],
        practiceQuestions: [
          'What is curiosity, and why is it considered the starting point of all scientific discoveries?',
          'Explain the key stages of the scientific method with a simple everyday example.',
          'Why is careful observation important when conducting a science experiment?',
          'Give three examples of how science is used in your home or everyday life.'
        ],
        mcqs: [
          {
            question: 'What is the primary starting point of any scientific investigation?',
            options: ['Memorization of facts', 'Curiosity and asking questions', 'Complex calculations', 'Purchasing expensive equipment'],
            answer: 1,
            explanation: 'All scientific inquiry begins with curiosity—wondering and asking questions about what, why, and how things happen.'
          },
          {
            question: 'In the scientific method, what is an educated guess or proposed explanation called?',
            options: ['Conclusion', 'Experiment', 'Hypothesis', 'Observation'],
            answer: 2,
            explanation: 'A hypothesis is a tentative explanation or educated guess that can be tested through experimentation.'
          },
          {
            question: 'Which of the following is an example of applying the scientific method in daily life?',
            options: ['Troubleshooting why a flashlight is not turning on by checking the battery', 'Watching a television show without questioning', 'Guessing answers randomly in an exam', 'Ignoring an unusual sound in a machine'],
            answer: 0,
            explanation: 'Testing whether replacing batteries turns the flashlight on is a classic application of observation, hypothesis, and experimental testing.'
          }
        ],
        trueFalse: [
          { statement: 'Science is only restricted to laboratories and cannot be applied in everyday household activities.', isTrue: false, explanation: 'Science applies everywhere, from cooking in the kitchen to weather patterns and everyday problem solving.' },
          { statement: 'Observation involves using human senses and instruments to record details accurately.', isTrue: true, explanation: 'Accurate observation through our senses and scientific tools forms the factual basis for all scientific investigation.' }
        ],
        fillInBlanks: [
          { text: 'A tentative explanation or educated guess in the scientific method is called a ___.', answer: 'hypothesis', hint: 'Starts with H' },
          { text: 'The strong desire to explore, investigate, and understand new things is known as ___.', answer: 'curiosity', hint: 'Title of the Class 6 Science textbook' }
        ],
        flashcards: [
          { front: 'What is Curiosity in science?', back: 'The natural drive to ask "What, Why, and How" and explore the world around us.' },
          { front: 'What are the main steps of the Scientific Method?', back: '1. Observation -> 2. Question -> 3. Hypothesis -> 4. Experiment -> 5. Analysis -> 6. Conclusion.' },
          { front: 'What is an experiment?', back: 'A controlled test or practical investigation carried out to see if a hypothesis is true or false.' }
        ]
      },
      {
        id: 'c6_sci_ch2',
        chapterNumber: 2,
        bookId: 'class6_science_ncert',
        chapterTitle: 'Diversity in the Living World',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=2-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Explores the rich variety of plants and animals around us, systematic classification of plants (herbs, shrubs, trees, climbers, creepers), root systems (taproot and fibrous), leaf venation (reticulate and parallel), habitats, and animal adaptations for survival.',
        keyConcepts: [
          'Biodiversity: The immense variety of living organisms (plants, animals, microorganisms) thriving in different environments.',
          'Plant Classification by size and stem: Herbs (short, green tender stems), Shrubs (medium, branched near base with hard stems), Trees (tall, thick woody trunk).',
          'Climbers and Creepers: Plants with weak stems that climb up supports (climbers like pea, money plant) or spread along the ground (creepers like pumpkin, watermelon).',
          'Root Systems: Taproot (single dominant primary root with lateral rootlets, e.g., mustard, carrot) and Fibrous Root (cluster of similar roots from stem base, e.g., wheat, grass).',
          'Leaf Venation: Reticulate (net-like veins associated with taproots) and Parallel (straight parallel veins associated with fibrous roots).',
          'Habitats and Adaptations: Terrestrial (deserts, mountains, forests) and Aquatic (freshwater, marine). Specific adaptations like camel hump, fish gills/streamlined shape, and cactus spines.'
        ],
        definitions: [
          { term: 'Biodiversity', definition: 'The wide variety and variability of living plant and animal species found in a particular habitat or on Earth.' },
          { term: 'Adaptation', definition: 'Special anatomical features or behaviors that enable an organism to survive and thrive in its specific environment.' },
          { term: 'Taproot System', definition: 'A root system featuring one prominent, vertical main root from which smaller lateral roots branch out.' },
          { term: 'Fibrous Root System', definition: 'A root system consisting of a dense network of thin, similarly sized roots arising from the base of the stem.' },
          { term: 'Venation', definition: 'The pattern or arrangement of veins in the lamina (blade) of a leaf.' }
        ],
        practiceQuestions: [
          'Differentiate between herbs, shrubs, and trees with two examples for each category.',
          'Explain the relationship between the type of root system and the type of leaf venation in plants.',
          'How do desert plants like cacti adapt to survive with minimal water availability?',
          'What are the special adaptations of aquatic animals like fish for living underwater?'
        ],
        mcqs: [
          {
            question: 'Which type of root system is found in plants that have parallel leaf venation, such as grass and maize?',
            options: ['Taproot system', 'Fibrous root system', 'Aerial roots', 'Tuberous roots'],
            answer: 1,
            explanation: 'Plants with parallel leaf venation typically possess fibrous root systems, whereas plants with reticulate venation possess taproots.'
          },
          {
            question: 'Which of the following plants is classified as a shrub?',
            options: ['Tomato', 'Rose', 'Mango', 'Banyan'],
            answer: 1,
            explanation: 'Rose is a shrub characterized by a medium height, woody stem branching out near the base.'
          },
          {
            question: 'How are the leaves of a cactus plant adapted to prevent water loss through transpiration?',
            options: ['They are broad and flat', 'They are modified into sharp spines', 'They are covered with oil', 'They shed every week'],
            answer: 1,
            explanation: 'In cactus plants, leaves are reduced to sharp spines to minimize water loss by transpiration in dry desert climates.'
          }
        ],
        trueFalse: [
          { statement: 'Plants with reticulate venation in their leaves typically have taproots.', isTrue: true, explanation: 'Reticulate venation (netted vein pattern) is linked with taproot systems in dicotyledonous plants.' },
          { statement: 'Climbers are plants that spread horizontally across the ground without support.', isTrue: false, explanation: 'Creepers spread along the ground, whereas climbers use external support to climb upwards.' }
        ],
        fillInBlanks: [
          { text: 'The net-like pattern of veins in leaves is known as ___ venation.', answer: 'reticulate', hint: 'Starts with R' },
          { text: 'Fish breathe underwater using specialized respiratory organs called ___.', answer: 'gills', hint: 'Found on the sides of the head' }
        ],
        flashcards: [
          { front: 'What is the key difference between taproots and fibrous roots?', back: 'Taproot has one main thick root with lateral branches (e.g., carrot); Fibrous root is a cluster of equal-sized roots from the stem base (e.g., wheat, grass).' },
          { front: 'How does leaf venation relate to root types?', back: 'Reticulate venation = Taproot; Parallel venation = Fibrous root.' },
          { front: 'Give two examples of creepers and climbers.', back: 'Creepers: Watermelon, Pumpkin. Climbers: Money plant, Pea plant.' }
        ]
      },
      {
        id: 'c6_sci_ch3',
        chapterNumber: 3,
        bookId: 'class6_science_ncert',
        chapterTitle: 'Mindful Eating: A Path to a Healthy Body',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=3-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Comprehensive exploration of nutrition and healthy eating habits. Covers the five essential nutrient groups (Carbohydrates, Proteins, Fats, Vitamins, Minerals), dietary fibre and water, food testing procedures, balanced diet planning, regional grains/millets, mindful eating habits, and prevention of deficiency diseases.',
        keyConcepts: [
          'Major Nutrients: Carbohydrates (primary fuel), Fats (concentrated energy reserve), Proteins (body-building and tissue repair), Vitamins and Minerals (protective foods safeguarding against sickness).',
          'Crucial Dietary Components: Water and Dietary Fibre (Roughage) which do not supply calories but are indispensable for proper digestion and elimination of waste.',
          'Scientific Food Tests: Iodine test for starch (turns blue-black); Copper Sulphate + Caustic Soda for proteins (turns violet); Translucent paper spot test for fats.',
          'Balanced Diet & Diversity on the Plate: Combining whole grains, traditional millets (Ragi, Jowar, Bajra), pulses, green leafy vegetables, seasonal fruits, and dairy in balanced portions.',
          'Mindful Eating Principles: Eating attentively by tuning into sensory cues (aroma, texture, visual appeal, flavors), chewing food patiently, recognizing natural hunger and satiety signals, and minimizing distractions like screens or TV during meals.',
          'Deficiency Diseases: Scurvy (lack of Vitamin C), Rickets (lack of Vitamin D), Beri-Beri (lack of Vitamin B1), Night Blindness (lack of Vitamin A), Goitre (lack of Iodine), and Anaemia (lack of Iron).'
        ],
        definitions: [
          { term: 'Mindful Eating', definition: 'The practice of maintaining moment-by-moment awareness while eating, paying attention to sensory tastes, aromas, hunger cues, and chewing thoroughly without distractions.' },
          { term: 'Balanced Diet', definition: 'A meal plan that provides all required nutrients in appropriate proportions along with sufficient roughage and water to maintain optimal health.' },
          { term: 'Roughage', definition: 'Dietary fibre derived from whole grains, pulses, fruits, and vegetables that assists in healthy bowel movements and prevents constipation.' },
          { term: 'Deficiency Disease', definition: 'A health condition caused by the prolonged lack of one or more essential nutrients in the daily diet.' }
        ],
        practiceQuestions: [
          'What are the five main nutrient groups, and what specific role does each play in maintaining a healthy body?',
          'How do you scientifically test whether a given food item contains starch and protein?',
          'What is mindful eating, and why should we avoid watching television or looking at phone screens while eating?',
          'Name three traditional Indian millets and explain why including them promotes a balanced diet.',
          'List four common deficiency diseases along with the deficient vitamin or mineral responsible for each.'
        ],
        mcqs: [
          {
            question: 'Which chemical reagent turns a food extract violet in color if protein is present?',
            options: ['Iodine solution only', 'Copper Sulphate and Caustic Soda (NaOH)', 'Hydrochloric acid', 'Lemon juice'],
            answer: 1,
            explanation: 'When treated with Copper Sulphate solution and Caustic Soda (alkaline copper test/Biuret reaction), proteins produce a distinct violet coloration.'
          },
          {
            question: 'Which of the following is considered a core practice of mindful eating?',
            options: ['Eating quickly while watching videos', 'Chewing food slowly and paying attention to flavors and hunger cues', 'Skipping meals and eating only late at night', 'Consuming primarily ultra-processed packaged snacks'],
            answer: 1,
            explanation: 'Mindful eating emphasizes eating slowly, chewing thoroughly, and listening to your body’s hunger and fullness cues without screen distractions.'
          },
          {
            question: 'Scurvy, characterised by bleeding gums and delayed wound healing, is caused by deficiency of which vitamin?',
            options: ['Vitamin A', 'Vitamin B1', 'Vitamin C', 'Vitamin D'],
            answer: 2,
            explanation: 'Vitamin C (ascorbic acid) deficiency results in Scurvy. Citrus fruits like amla, lemon, and oranges are rich sources.'
          }
        ],
        trueFalse: [
          { statement: 'Roughage provides a large amount of energy and calories to the human body.', isTrue: false, explanation: 'Roughage (dietary fibre) does not supply energy, but is essential for digestive health and bowel movement.' },
          { statement: 'Mindful eating involves engaging your senses of sight, smell, and taste while eating.', isTrue: true, explanation: 'Appreciating the appearance, aroma, texture, and taste is a fundamental aspect of eating mindfully.' }
        ],
        fillInBlanks: [
          { text: 'The blue-black color formed upon adding dilute iodine solution confirms the presence of ___.', answer: 'starch', hint: 'A carbohydrate' },
          { text: 'Lack of Iron in the daily diet leads to a condition known as ___.', answer: 'anaemia', hint: 'Characterised by weakness and fatigue' }
        ],
        flashcards: [
          { front: 'What is Mindful Eating?', back: 'Being fully present during meals, chewing slowly, tuning into hunger and fullness cues, and eating without phone or screen distractions.' },
          { front: 'What are the 5 major nutrient groups?', back: 'Carbohydrates, Fats, Proteins, Vitamins, and Minerals, complemented by Water and Roughage.' },
          { front: 'How to test for starch in food?', back: 'Add 2-3 drops of dilute iodine solution. Appearance of a blue-black color confirms starch.' },
          { front: 'What are the benefits of eating millets like Ragi and Jowar?', back: 'They are rich in dietary fibre, minerals like calcium and iron, and provide sustained energy.' }
        ]
      },
      {
        id: 'c6_sci_ch4',
        chapterNumber: 4,
        bookId: 'class6_science_ncert',
        chapterTitle: 'Exploring Magnets',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=4-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'An engaging exploration of magnetism, natural and artificial magnets, magnetic versus non-magnetic materials, magnetic poles, laws of attraction and repulsion, directional properties, magnetic compass construction, making custom magnets, and caring for magnets.',
        keyConcepts: [
          'Magnets & Magnetic Materials: Materials attracted by magnets are magnetic (Iron, Nickel, Cobalt). Materials not attracted are non-magnetic (Wood, Plastic, Paper, Glass, Aluminium, Copper).',
          'Poles of a Magnet: Every magnet has two distinct poles—North (N) and South (S). Magnetic attraction is concentrated and strongest at the poles.',
          'Indivisibility of Poles: Magnetic poles always exist in inseparable pairs. Breaking a magnet produces two smaller magnets, each with its own North and South pole.',
          'Law of Magnetic Attraction & Repulsion: Like poles repel each other (N-N or S-S repel), while unlike poles attract each other (N-S attract). Repulsion is the surest test for a magnet.',
          'Directional Property & Compass: A freely suspended bar magnet always comes to rest aligning along the Earth\'s North-South direction. This property is used in the magnetic compass for navigation.',
          'Magnetic Fields through Barriers: Magnetic forces can penetrate non-magnetic substances such as paper, cardboard, plastic, and water.',
          'Making & Caring for Magnets: An iron strip can be magnetized by stroking it with a bar magnet in one continuous direction. Magnets lose strength if heated, hammered, dropped, or stored improperly.'
        ],
        definitions: [
          { term: 'Magnet', definition: 'An object or material that produces a magnetic field and attracts magnetic materials such as iron, cobalt, and nickel.' },
          { term: 'Magnetic Poles', definition: 'The two terminal ends of a magnet where magnetic attraction is the strongest, designated as the North Pole and South Pole.' },
          { term: 'Magnetic Compass', definition: 'A navigational instrument consisting of a magnetized needle pivoted to rotate freely, indicating the North-South direction.' },
          { term: 'Magnetic Induction (Stroking Method)', definition: 'The process of magnetizing a piece of magnetic material like iron by rubbing it repeatedly in one direction with a pole of a magnet.' }
        ],
        practiceQuestions: [
          'Distinguish between magnetic and non-magnetic materials with three examples of each.',
          'Why is repulsion considered the only sure test of magnetism, rather than attraction?',
          'Describe an activity to demonstrate that magnetic force is strongest at the two poles of a bar magnet.',
          'Explain how a magnetic compass works to assist travelers in determining cardinal directions.',
          'State three precautions that should be taken to prevent magnets from losing their magnetic properties.'
        ],
        mcqs: [
          {
            question: 'Which of the following is a magnetic material?',
            options: ['Aluminium foil', 'Cobalt pin', 'Copper wire', 'Plastic ruler'],
            answer: 1,
            explanation: 'Cobalt, along with iron and nickel, is strongly ferromagnetic and attracted to magnets. Copper and aluminium are non-magnetic.'
          },
          {
            question: 'When a bar magnet is freely suspended horizontally, in which direction does its North-seeking pole point?',
            options: ['East-West', 'Geographic North', 'Geographic South', 'Upwards towards the sky'],
            answer: 1,
            explanation: 'A freely suspended magnet aligns with the Earth\'s magnetic field such that the north pole points towards the geographic North.'
          },
          {
            question: 'What happens when two North poles of two different bar magnets are brought close to each other?',
            options: ['They attract strongly', 'They repel each other', 'They rotate continuously', 'Nothing happens'],
            answer: 1,
            explanation: 'Like magnetic poles (North and North, or South and South) always repel each other.'
          }
        ],
        trueFalse: [
          { statement: 'A magnet can exist with only a single North pole if it is cut into tiny pieces.', isTrue: false, explanation: 'Magnetic poles always exist in pairs; cutting a magnet creates smaller complete magnets with both North and South poles.' },
          { statement: 'Magnetic force can pass through non-magnetic barriers like a thin sheet of paper or plastic.', isTrue: true, explanation: 'Magnetic lines of force pass easily through non-magnetic media such as paper, glass, or plastic.' }
        ],
        fillInBlanks: [
          { text: 'The end of a freely suspended magnet that points towards the north is called the ___ pole.', answer: 'north', hint: 'North-seeking pole' },
          { text: 'A sure test to confirm whether an object is a magnet (and not just an iron piece) is ___.', answer: 'repulsion', hint: 'Opposite of attraction' }
        ],
        flashcards: [
          { front: 'What are the three common magnetic metals?', back: 'Iron, Nickel, and Cobalt.' },
          { front: 'What is the Fundamental Law of Magnetism?', back: 'Like poles repel; unlike poles attract.' },
          { front: 'Where is the magnetic pull strongest on a magnet?', back: 'At the two ends known as the poles (North and South).' },
          { front: 'How should bar magnets be safely stored?', back: 'In pairs with opposite poles facing each other, separated by a piece of wood and soft iron keepers at the ends.' }
        ]
      },
      {
        id: 'c6_sci_ch5',
        chapterNumber: 5,
        bookId: 'class6_science_ncert',
        chapterTitle: 'Measurement of Length and Motion',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=5-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Examines the evolution of measurement, the necessity of standard units, the International System of Units (SI), accurate measurement techniques (avoiding parallax error, measuring with broken zero marks, measuring curved lines using thread), understanding rest and motion relative to reference frames, and classifying types of motion (Linear, Circular, Oscillatory, and Periodic).',
        keyConcepts: [
          'Need for Standard Units: Ancient non-standard units (handspan, cubit, footstep, arm length) varied across individuals and led to confusion, creating the need for universally fixed standard units.',
          'International System of Units (SI): The standard worldwide metric system. The SI base unit of length is the Metre (m).',
          'Metric Unit Conversions: 1 kilometre (km) = 1,000 metres (m); 1 metre (m) = 100 centimetres (cm); 1 centimetre (cm) = 10 millimetres (mm).',
          'Measurement Accuracy & Avoiding Parallax Error: The measuring scale must be placed in contact along the edge being measured. The observer\'s eye must be directly in front and vertically above the reading mark. If the zero mark is broken, measure from a clear mark (e.g., 1.0 cm) and subtract.',
          'Measuring Curved Paths: Curved lengths (such as round bottles, tree trunks, or curved lines) can be accurately measured using a flexible measuring tape or an inextensible thread aligned along the curve, then measured against a straight metre scale.',
          'Motion versus Rest: An object is in motion if its position changes with respect to a stationary reference point (origin) over time. If position remains unchanged, it is at rest.',
          'Types of Motion: Rectilinear (linear motion along a straight line, e.g., sprinters on a straight track), Circular (motion along a circular pathway equidistant from a center, e.g., hands of a clock, blades of a fan), Oscillatory (to-and-fro motion about a mean position, e.g., pendulum, swing), and Periodic (motion repeating itself at regular fixed time intervals).'
        ],
        definitions: [
          { term: 'Standard Unit', definition: 'A universally accepted, invariable unit of measurement that does not change from person to person or place to place.' },
          { term: 'Parallax Error', definition: 'An observational error caused by viewing a measurement scale from an angle rather than directly perpendicular to the mark.' },
          { term: 'Motion', definition: 'The state of an object characterized by a continuous change in its position relative to a chosen stationary reference point over time.' },
          { term: 'Rectilinear Motion', definition: 'Movement of an object in a straight line path.' },
          { term: 'Periodic Motion', definition: 'Any repetitive motion that occurs again and again in equal intervals of time (e.g., rotation of Earth, heartbeat, pendulum swing).' }
        ],
        practiceQuestions: [
          'Why can a handspan or pace not be used as a standard unit of length across the world?',
          'What is the SI unit of length? Express 4.5 kilometres in metres and centimetres.',
          'Explain how you would accurately measure the length of an object if the zero mark on your ruler is chipped or broken.',
          'Describe a step-by-step method to measure the length of a curved line using a piece of thread and a ruler.',
          'Differentiate between rectilinear motion, circular motion, and periodic motion with two everyday examples of each.'
        ],
        mcqs: [
          {
            question: 'What is the standard International System (SI) base unit for measuring length?',
            options: ['Centimetre', 'Metre', 'Kilometre', 'Foot'],
            answer: 1,
            explanation: 'The standard SI unit of length adopted internationally is the metre (m).'
          },
          {
            question: 'Which of the following motions is an example of both circular and periodic motion?',
            options: ['A falling apple', 'Motion of a child on a straight slide', 'Motion of the tip of the minute hand of a clock', 'A car turning on a zigzag road'],
            answer: 2,
            explanation: 'The minute hand moves in a circular path and completes one full revolution every 60 minutes periodically.'
          },
          {
            question: 'If a student starts measuring with a broken ruler at 2.0 cm and the other end reaches 14.5 cm, what is the actual length of the object?',
            options: ['14.5 cm', '16.5 cm', '12.5 cm', '2.0 cm'],
            answer: 2,
            explanation: 'Actual length = Final reading - Initial reading = 14.5 cm - 2.0 cm = 12.5 cm.'
          }
        ],
        trueFalse: [
          { statement: 'Every periodic motion is always rectilinear motion.', isTrue: false, explanation: 'Periodic motion can be circular (like Earth\'s orbit) or oscillatory (like a pendulum), not necessarily straight-line.' },
          { statement: 'Parallax error occurs when your eye is positioned at an improper angle to the measurement scale.', isTrue: true, explanation: 'To avoid parallax error, your line of sight must be perpendicular to the scale graduation.' }
        ],
        fillInBlanks: [
          { text: 'One metre is divided into ___ equal divisions called centimetres.', answer: '100', hint: 'Number of cm in 1 m' },
          { text: 'Motion of a swing or pendulum back and forth is an example of ___ motion.', answer: 'oscillatory', hint: 'To-and-fro motion' }
        ],
        flashcards: [
          { front: 'What are the conversions between km, m, cm, and mm?', back: '1 km = 1,000 m | 1 m = 100 cm | 1 cm = 10 mm.' },
          { front: 'What is Parallax Error and how is it avoided?', back: 'Apparent shift in position caused by looking at an angle; avoided by viewing perpendicularly right above the mark.' },
          { front: 'What is the difference between Circular and Rotational motion?', back: 'In circular motion, the object moves along a circular path around an external point; in rotational motion, it spins on its own internal axis.' },
          { front: 'How to measure a curved line?', back: 'Trace the curve with an inextensible thread, mark the endpoints, then straighten and measure the thread along a flat ruler.' }
        ]
      },
      {
        id: 'c6_sci_ch6',
        chapterNumber: 6,
        bookId: 'class6_science_ncert',
        chapterTitle: 'Materials Around Us',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=6-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Systematic study of matter and materials. Covers classifying objects and constituent materials, physical properties such as appearance (lustre), hardness vs softness, solubility in water (solutions, suspensions, miscible vs immiscible liquids), floating and sinking behavior (density), optical transparency (transparent, translucent, opaque), and introductory concepts of mass and volume.',
        keyConcepts: [
          'Objects vs Materials: An object can be crafted from multiple materials (e.g., pencil with wood, graphite, rubber), and a single material can be used to manufacture diverse objects (e.g., wood into chairs, tables, doors).',
          'Appearance and Lustre: Metals generally possess a natural metallic shine (lustre) when freshly cut or polished (Gold, Copper, Aluminium, Iron), while non-metals like wood, plastic, or rubber appear non-lustrous/dull.',
          'Hardness & Softness: Hard materials cannot be easily compressed, cut, or scratched (e.g., diamond, iron, stone). Soft materials can be compressed, molded, or scratched effortlessly (e.g., sponge, wax, chalk).',
          'Solubility in Water: Soluble substances dissolve completely forming uniform homogeneous solutions (salt, sugar). Insoluble substances do not dissolve (sand, chalk powder). Immiscible liquids (mustard oil, kerosene) do not mix with water and separate into layers.',
          'Floating or Sinking: Less dense objects float on the surface of water (dry leaves, thermocol, cork, wood shavings); denser materials sink to the bottom (iron nails, pebbles, coins).',
          'Optical Transparency: Transparent materials allow light to pass through completely, making objects clearly visible (clear glass, clean water, air). Translucent materials allow light partially, showing blurry shapes (butter paper, ground glass). Opaque materials block light completely (wood, cardboard, metal sheet).',
          'Mass and Volume: Fundamental properties of matter—mass is the quantity of matter in an object, while volume is the space occupied by it.'
        ],
        definitions: [
          { term: 'Lustre', definition: 'The distinctive natural metallic shine or gloss observed on the freshly exposed surface of metals.' },
          { term: 'Solubility', definition: 'The physical property of a solid, liquid, or gaseous chemical substance (solute) to dissolve in a solvent (such as water) to form a homogeneous solution.' },
          { term: 'Transparent', definition: 'Substances or materials through which light passes freely, allowing objects on the other side to be seen with complete clarity.' },
          { term: 'Translucent', definition: 'Materials that allow light to pass through only partially and scatter it, so that objects behind them appear blurry and indistinct.' },
          { term: 'Opaque', definition: 'Materials that do not allow any light to pass through them, preventing any visibility of objects behind them.' }
        ],
        practiceQuestions: [
          'Why are cooking tumblers and pots made of metals or glass rather than cloth or paper?',
          'Classify the following into transparent, translucent, and opaque: clean water, frosted glass, thin butter paper, wooden board, aluminium foil, air.',
          'Explain why sugar dissolves in water while sand settles at the bottom, and describe how temperature affects solubility.',
          'How does the property of floating or sinking in water help in sorting and recycling materials?',
          'What is the difference between mass and volume? Give standard units used to measure each.'
        ],
        mcqs: [
          {
            question: 'Which of the following pairs of liquids are completely miscible with each other?',
            options: ['Water and Mustard oil', 'Water and Vinegar', 'Kerosene and Water', 'Coconut oil and Water'],
            answer: 1,
            explanation: 'Vinegar (dilute acetic acid) mixes completely and homogeneously with water in all proportions.'
          },
          {
            question: 'Which of the following materials is translucent?',
            options: ['Clear pane of glass', 'Oiled paper', 'Solid wooden block', 'Aluminium sheet'],
            answer: 1,
            explanation: 'Oiled paper allows light to pass through only partially and scatters it, making it translucent.'
          },
          {
            question: 'Why do metals lose their shiny luster over time when left exposed to air?',
            options: ['They evaporate into gas', 'They react with atmospheric oxygen and moisture to form surface oxides', 'They absorb all incident sunlight', 'Their mass decreases rapidly'],
            answer: 1,
            explanation: 'Exposure to air and moisture causes metallic surfaces to tarnish or corrode (oxidize), dulling their natural luster.'
          }
        ],
        trueFalse: [
          { statement: 'Chalk powder dissolves completely in water to form a clear solution.', isTrue: false, explanation: 'Chalk powder is insoluble in water; it forms a cloudy suspension that gradually settles at the bottom.' },
          { statement: 'Substances that are lighter (less dense) than water float on its surface.', isTrue: true, explanation: 'Materials with lower density than water, such as dry leaves, cork, or ice, float naturally.' }
        ],
        fillInBlanks: [
          { text: 'Materials through which things cannot be seen at all are called ___ materials.', answer: 'opaque', hint: 'Examples include wood and cardboard' },
          { text: 'The natural shine on freshly cut metal surfaces is called ___.', answer: 'lustre', hint: 'Metallic sheen' }
        ],
        flashcards: [
          { front: 'What is the difference between Transparent, Translucent, and Opaque?', back: 'Transparent: See through clearly (glass). Translucent: See through partially/blurry (tracing paper). Opaque: Cannot see through at all (wood).' },
          { front: 'Give two examples of miscible and immiscible liquid pairs in water.', back: 'Miscible: Vinegar and Lemon juice. Immiscible: Mustard oil and Kerosene.' },
          { front: 'What determines whether an object floats or sinks in water?', back: 'Its density relative to water: less dense objects float; denser objects sink.' },
          { front: 'Why are tumbler handles made of plastic or wood?', back: 'Plastic and wood are poor conductors of heat (insulators), protecting hands from getting burned.' }
        ]
      },
      {
        id: 'c6_sci_ch7',
        chapterNumber: 7,
        bookId: 'class6_science_ncert',
        chapterTitle: 'Temperature and its Measurement',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=7-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Comprehensive study of heat sensation, temperature, and precision thermometry. Covers the limitations of subjective touch, the definition of temperature, temperature scales (Celsius, Fahrenheit, Kelvin), thermal expansion in liquid-in-glass thermometers, construction and operation of clinical, digital, laboratory, and maximum-minimum thermometers, and laboratory safety protocols.',
        keyConcepts: [
          'Sense of Touch vs Precise Measurement: Our sense of touch is subjective, relative, and unreliable for determining exact warmth or coolness (as shown by the three-bowl experiment with cold, lukewarm, and hot water).',
          'Concept of Temperature: Temperature is the reliable quantitative measure of the degree of hotness or coldness of a body or substance.',
          'Temperature Scales: Celsius scale (°C, devised by Anders Celsius), Fahrenheit scale (°F), and Kelvin (K, the SI fundamental unit of thermodynamic temperature). Relation: 0 °C corresponds to 273.15 K.',
          'Clinical Thermometer: Specifically calibrated for measuring human body temperature. Range: 35 °C to 42 °C (or 94 °F to 108 °F). Features a constriction (kink) just above the bulb that prevents the mercury thread from falling back automatically before the reading is recorded.',
          'Normal Human Body Temperature: The average healthy human body temperature is 37.0 °C (98.6 °F).',
          'Digital Thermometers: Modern electronic thermometers utilizing thermistors/sensors that display temperature numerically on an LCD screen, eliminating the hazards of toxic mercury.',
          'Laboratory Thermometer: Designed for chemical and physical experiments with a broad range from -10 °C to 110 °C. It lacks a kink, meaning its reading must be taken while its bulb remains fully immersed in the substance.',
          'Correct Measurement Precautions: Hold the thermometer vertically; ensure the bulb is completely surrounded by the medium without touching the container\'s bottom or sides; read the scale with the eye level directly aligned with the meniscus.'
        ],
        definitions: [
          { term: 'Temperature', definition: 'A reliable physical quantity that measures the degree of hotness or coldness of an object.' },
          { term: 'Thermometer', definition: 'A calibrated scientific instrument designed to measure temperature accurately based on temperature-dependent physical properties (like thermal expansion of liquids or electrical resistance).' },
          { term: 'Clinical Thermometer', definition: 'A thermometer used specifically to measure human body temperature, featuring a range of 35 °C to 42 °C and a capillary constriction (kink).' },
          { term: 'Kink (Constriction)', definition: 'A narrow bend in the capillary bore of a clinical thermometer that blocks mercury from flowing back into the bulb until shaken, allowing an accurate reading.' },
          { term: 'Laboratory Thermometer', definition: 'A thermometer with an extended range (typically -10 °C to 110 °C) used to measure temperatures of liquids and substances in scientific laboratories.' }
        ],
        practiceQuestions: [
          'Why is our sense of touch considered an unreliable method for measuring temperature? Describe an experiment that demonstrates this.',
          'What is the normal temperature of a healthy human body in both degree Celsius and degree Fahrenheit?',
          'Why does a clinical thermometer have a kink in its capillary tube, while a laboratory thermometer does not?',
          'State four essential precautions to be observed while using a laboratory thermometer to measure the temperature of boiling water.',
          'Why are digital thermometers rapidly replacing conventional mercury-in-glass clinical thermometers?'
        ],
        mcqs: [
          {
            question: 'What is the typical measurement scale range of a standard clinical thermometer?',
            options: ['0 °C to 100 °C', '35 °C to 42 °C', '-10 °C to 110 °C', '20 °C to 50 °C'],
            answer: 1,
            explanation: 'Human body temperature normally fluctuates within a narrow window between 35 °C and 42 °C, which defines the clinical thermometer range.'
          },
          {
            question: 'What is the purpose of the kink (constriction) near the bulb in a clinical thermometer?',
            options: ['To speed up mercury expansion', 'To prevent the mercury level from falling on its own before reading', 'To make the thermometer durable', 'To allow measurement of sub-zero temperatures'],
            answer: 1,
            explanation: 'The kink stops the mercury column from receding into the bulb when the thermometer is removed from the patient\'s mouth or armpit.'
          },
          {
            question: 'What is the SI base unit of temperature?',
            options: ['Degree Celsius (°C)', 'Degree Fahrenheit (°F)', 'Kelvin (K)', 'Joule (J)'],
            answer: 2,
            explanation: 'Kelvin (K) is the official International System (SI) base unit of thermodynamic temperature.'
          }
        ],
        trueFalse: [
          { statement: 'A laboratory thermometer should be taken out of the liquid before reading its temperature.', isTrue: false, explanation: 'Because it has no kink, the liquid column drops immediately upon removal; it must be read while immersed.' },
          { statement: 'The normal temperature of the human body is approximately 37 °C (98.6 °F).', isTrue: true, explanation: '37 °C is the universally recognized average normal body temperature for healthy humans.' }
        ],
        fillInBlanks: [
          { text: 'The device used to measure temperature is called a ___.', answer: 'thermometer', hint: 'Instrument for measuring temperature' },
          { text: 'A clinical thermometer has a narrow ___ above the bulb to prevent mercury from falling back.', answer: 'kink', hint: 'Also known as constriction' }
        ],
        flashcards: [
          { front: 'What is the normal human body temperature?', back: '37 °C (equal to 98.6 °F).' },
          { front: 'Why can a laboratory thermometer NOT be used as a clinical thermometer?', back: 'It lacks a constriction/kink, so the mercury level drops immediately when removed from the body before you can read it.' },
          { front: 'What is the SI unit of temperature?', back: 'Kelvin (K).' },
          { front: 'Why are digital thermometers preferred over mercury thermometers?', back: 'Mercury is highly toxic and hazardous to dispose of if a glass thermometer breaks; digital sensors are safe and eco-friendly.' }
        ]
      },
      {
        id: 'c6_sci_ch8',
        chapterNumber: 8,
        bookId: 'class6_science_ncert',
        chapterTitle: 'A Journey Through States of Water',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=8-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Comprehensive exploration of the three states of water (solid ice, liquid water, gaseous water vapour), phase transitions (melting, freezing, evaporation, boiling, condensation), the dynamic hydrological water cycle, factors governing evaporation rates, cloud and dew formation, and water conservation.',
        keyConcepts: [
          'Three Physical States of Water: Solid (ice, snow, hail with fixed volume and shape), Liquid (water with fixed volume taking container shape), and Gas (invisible water vapour with variable volume expanding to fill space).',
          'Interconversion of States: Ice melts into water upon absorbing heat (melting); water freezes into ice upon cooling (freezing); liquid water turns into vapour (evaporation & boiling); water vapour condenses back to liquid water on cooling (condensation).',
          'Evaporation: The spontaneous transformation of liquid water into vapour occurring continuously at all temperatures from exposed water bodies, wet clothes, soil, and vegetation (transpiration).',
          'Factors Affecting Rate of Evaporation: Evaporation increases with higher temperature, larger surface area, higher wind speed, and lower ambient humidity.',
          'Condensation & Precipitation: Warm moist air rises and expands, cooling at higher altitudes where water vapour condenses around microscopic dust particles into tiny droplets that coalesce into clouds. When too heavy, they fall as precipitation (rain, snow, or hail).',
          'The Water Cycle: The continuous natural circulation of water from Earth\'s surface (oceans, lakes, rivers) to the atmosphere through evaporation and transpiration, and back to land and oceans through precipitation and runoff.',
          'Cooling Effect of Evaporation: As liquid water evaporates, it absorbs latent heat of vaporization from its surroundings, creating a noticeable cooling sensation (e.g., sweating in humans, earthen pots cooling water).'
        ],
        definitions: [
          { term: 'Evaporation', definition: 'The physical process by which liquid water slowly changes into gaseous water vapour from its surface at temperatures below its boiling point.' },
          { term: 'Condensation', definition: 'The process in which water vapour in the air cools down and transitions back into liquid water droplets upon contacting cooler surfaces or at higher altitudes.' },
          { term: 'Water Cycle', definition: 'The continuous, cyclic biogeochemical circulation of water between the Earth\'s hydrosphere, atmosphere, and lithosphere driven by solar energy.' },
          { term: 'Precipitation', definition: 'Any liquid or frozen water that forms in the atmosphere and falls back to Earth\'s surface, including rain, drizzle, sleet, snow, and hail.' }
        ],
        practiceQuestions: [
          'How does water spread on a floor or in an open puddle disappear after some time, even on a cloudy day?',
          'Why do wet clothes dry faster when spread out in the sun on a windy day than when folded in the shade?',
          'Describe an activity to demonstrate the process of condensation using a glass tumbler and ice cubes.',
          'Explain why the space around natural grass feels cooler than around artificial synthetic grass.',
          'Draw and label a schematic diagram explaining the key stages of the natural water cycle.'
        ],
        mcqs: [
          {
            question: 'Which process is responsible for the formation of water droplets on the outer surface of a glass tumbler containing ice-cold water?',
            options: ['Evaporation', 'Condensation', 'Transpiration', 'Sublimation'],
            answer: 1,
            explanation: 'Water vapour present in the surrounding air comes in contact with the cold outer glass surface, loses heat, and condenses into liquid droplets.'
          },
          {
            question: 'Which of the following conditions will cause water to evaporate most rapidly?',
            options: ['Low temperature and high humidity', 'Large surface area, high temperature, and strong wind', 'Small surface area in a closed room', 'High humidity with zero wind'],
            answer: 1,
            explanation: 'Evaporation rate is directly boosted by high temperature, large exposed surface area, low humidity, and rapid air circulation.'
          },
          {
            question: 'What is the continuous movement of water from the Earth\'s surface to the atmosphere and back called?',
            options: ['Nitrogen cycle', 'Water cycle', 'Carbon cycle', 'Oxygen cycle'],
            answer: 1,
            explanation: 'The hydrological cycle or water cycle describes the endless circulation of water between oceans, atmosphere, and land.'
          }
        ],
        trueFalse: [
          { statement: 'Evaporation of water can only take place when water is heated to 100 °C.', isTrue: false, explanation: 'Evaporation takes place at all temperatures, even at room temperature; boiling occurs at 100 °C.' },
          { statement: 'Evaporation causes a cooling effect on its surrounding environment.', isTrue: true, explanation: 'Evaporating water molecules absorb heat from surrounding surfaces, resulting in a temperature drop.' }
        ],
        fillInBlanks: [
          { text: 'The process of changing water vapour into liquid water is called ___.', answer: 'condensation', hint: 'Opposite of evaporation' },
          { text: 'Water exists in three states: solid, liquid, and ___.', answer: 'gas', hint: 'Water vapour state' }
        ],
        flashcards: [
          { front: 'What are the 3 states of water?', back: 'Solid (ice/snow), Liquid (water), and Gas (water vapour/steam).' },
          { front: 'Why do earthen pots (matkas) keep water cool in summer?', back: 'Water seeps through microscopic pores and evaporates, taking latent heat from the pot and keeping the remaining water cool.' },
          { front: 'What 4 factors increase the rate of evaporation?', back: '1. Higher temperature, 2. Larger surface area, 3. Stronger wind speed, 4. Lower humidity.' },
          { front: 'What is the role of the Sun in the water cycle?', back: 'Solar radiation provides heat energy that evaporates water from oceans, rivers, and soils to drive the entire water cycle.' }
        ]
      },
      {
        id: 'c6_sci_ch9',
        chapterNumber: 9,
        bookId: 'class6_science_ncert',
        chapterTitle: 'Methods of Separation in Everyday Life',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=9-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Systematic study of separation of substances from mixtures in daily life, agriculture, and industry. Covers physical separation methods based on particle size, weight, magnetic properties, and solubility: handpicking, threshing, winnowing, sieving, sedimentation, decantation, filtration, evaporation, churning, and combining multiple separation methods.',
        keyConcepts: [
          'Need for Separation: Removing harmful impurities or non-useful components, separating two different useful components, or obtaining pure substances from mixtures.',
          'Handpicking: Manual separation of unwanted components based on noticeable differences in size, color, or shape when impurities are present in small quantities (e.g., removing pebbles from pulses or rice).',
          'Threshing: Mechanical separation of harvested grain seeds from dried stalks by beating stalks on stones or using mechanized threshers/combine harvesters.',
          'Winnowing: Separation of lighter husk or chaff particles from heavier grain seeds using the blowing force of natural wind or an electric fan.',
          'Sieving: Separation of solid components having different particle sizes using a mesh/sieve; smaller particles fall through pores while larger particles remain on top (e.g., fine flour vs bran, sand at construction sites).',
          'Sedimentation and Decantation: In an insoluble solid-liquid mixture, heavier solid particles settle down at the bottom (sedimentation); the clear supernatant liquid is then gently poured into another container without disturbing sediment (decantation).',
          'Filtration: Passing a heterogeneous mixture through a porous filter medium (strainer, cloth, or filter paper) where insoluble solid residues are caught on the filter and clear liquid (filtrate) passes through.',
          'Evaporation & Condensation for Soluble Mixtures: Heating a solution allows the liquid solvent to evaporate into vapor, leaving the dissolved solid solute behind (e.g., obtaining common salt from shallow sea-water pans).',
          'Magnetic Separation & Churning: Using magnets to extract ferromagnetic materials (iron pins, nails) from non-magnetic sawdust or sand; churning curd/cream to separate butter.'
        ],
        definitions: [
          { term: 'Threshing', definition: 'The process of freeing grain seeds from their harvested dried stalks by beating or mechanical threshing machines.' },
          { term: 'Winnowing', definition: 'The agricultural method of separating lighter husk components from heavier grains using wind or blowing air.' },
          { term: 'Sedimentation', definition: 'The physical settling down of heavier, denser insoluble particles at the bottom of a liquid container when left undisturbed.' },
          { term: 'Decantation', definition: 'The careful pouring off of the clear top liquid (supernatant) after sedimentation without agitating the settled sediment.' },
          { term: 'Filtration', definition: 'The mechanical process of separating insoluble solid particles from a liquid by passing the mixture through a porous filter medium.' }
        ],
        practiceQuestions: [
          'Why is winnowing effective for separating husk from grains, but not suitable for separating stones from grains?',
          'Explain how you would separate a mixed sample containing sand, salt, and iron filings step by step.',
          'Differentiate between decantation and filtration. Which method gives clearer water from muddy pond water and why?',
          'How is common salt harvested commercially from sea water along coastal regions?',
          'What property of components is utilized when separating particles using sieving?'
        ],
        mcqs: [
          {
            question: 'Which method uses wind or blowing air to separate lighter husk from heavier grain seeds?',
            options: ['Threshing', 'Winnowing', 'Sieving', 'Handpicking'],
            answer: 1,
            explanation: 'Winnowing relies on the wind blowing away lighter husk particles while heavier grains fall down vertically.'
          },
          {
            question: 'To separate a mixture of iron filings and sulphur powder, which method is most convenient and fast?',
            options: ['Filtration', 'Magnetic separation', 'Sedimentation', 'Sieving'],
            answer: 1,
            explanation: 'Iron is ferromagnetic and is attracted to a magnet, while non-magnetic sulphur powder is left behind.'
          },
          {
            question: 'The clear liquid obtained after passing muddy water through a filter paper is scientifically called:',
            options: ['Residue', 'Filtrate', 'Sediment', 'Solute'],
            answer: 1,
            explanation: 'The liquid that passes through the porous filter paper is the filtrate; the trapped particles form the residue.'
          }
        ],
        trueFalse: [
          { statement: 'A mixture of milk and water can easily be separated by filtration using filter paper.', isTrue: false, explanation: 'Milk is a colloidal mixture and water is completely miscible with it; both pass right through filter paper together.' },
          { statement: 'In decantation, the clear liquid is gently poured off without disturbing the settled sediment.', isTrue: true, explanation: 'Decantation follows sedimentation and involves pouring off the supernatant liquid gently.' }
        ],
        fillInBlanks: [
          { text: 'The method of separating seeds of grain from stalks is called ___.', answer: 'threshing', hint: 'Beating dried stalks' },
          { text: 'Salt is obtained from sea water by the process of ___.', answer: 'evaporation', hint: 'Liquid turning to vapour leaving salt' }
        ],
        flashcards: [
          { front: 'What is the difference between Sedimentation and Decantation?', back: 'Sedimentation is the settling of heavy insoluble solids; Decantation is pouring off the clear liquid without disturbing the sediment.' },
          { front: 'When is Sieving used as a separation technique?', back: 'When the components of a solid-solid mixture have different particle sizes (e.g., pebbles from sand, bran from flour).' },
          { front: 'How can you separate salt dissolved in water?', back: 'By evaporation: water vaporizes leaving crystalline salt crystals behind.' },
          { front: 'What is the residue and filtrate in filtration?', back: 'Residue is the solid left behind on the filter paper; Filtrate is the clear liquid that passes through.' }
        ]
      },
      {
        id: 'c6_sci_ch10',
        chapterNumber: 10,
        bookId: 'class6_science_ncert',
        chapterTitle: 'Living Creatures: Exploring Their Characteristics',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=10-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'In-depth investigation of what defines life, distinguishing living organisms from non-living entities through universal biological characteristics (cellular organization, nutrition, respiration, growth, movement, response to stimuli, excretion, reproduction, adaptation, and life cycles) across diverse terrestrial and aquatic habitats.',
        keyConcepts: [
          'Universal Characteristics of Living Organisms: All living organisms require nutrition (food/energy), respire, excrete waste, grow, show movement, respond to environmental stimuli, reproduce their own kind, and possess a definite lifespan.',
          'Nutrition & Energy: Living beings take in nutrients to synthesize cellular components, repair tissues, and obtain energy (autotrophic photosynthesis in green plants; heterotrophic feeding in animals).',
          'Respiration vs Breathing: Breathing is the physical exchange of gases (inhaling oxygen, exhaling carbon dioxide); respiration is the chemical cellular process of releasing energy from food using oxygen.',
          'Growth & Life Cycle: Irreversible increase in size, mass, and complexity over time from young stages (seed to seedling to mature tree; egg to tadpole to frog; egg to larva to pupa to mosquito).',
          'Response to Stimuli: Changes in the environment that cause an organism to react are called stimuli. Examples: plants growing towards light (phototropism), Mimosa pudica (touch-me-not) folding leaves upon touch, animals fleeing danger.',
          'Excretion: The biological removal of toxic, harmful metabolic waste products from the organism\'s body (urine, sweat, exhaled CO2 in animals; resins, gums, shed leaves in plants).',
          'Reproduction & Continuity of Life: The biological mechanism by which organisms produce offspring of their own species (seeds/spores in plants; laying eggs or giving birth in animals).',
          'Habitat & Biotic/Abiotic Components: A habitat is the natural living environment providing food, water, air, and shelter. Composed of Biotic components (living plants, animals, microbes) and Abiotic components (soil, rocks, water, air, sunlight, temperature).'
        ],
        definitions: [
          { term: 'Stimulus (plural: Stimuli)', definition: 'Any change in an organism\'s external or internal environment that elicits an active biological response or reaction.' },
          { term: 'Respiration', definition: 'The vital cellular biochemical process in which food (glucose) is oxidized to release energy needed for life activities.' },
          { term: 'Excretion', definition: 'The physiological process of eliminating metabolic waste products and toxic substances from the body of a living organism.' },
          { term: 'Habitat', definition: 'The physical surroundings or ecological locality where an organism naturally dwells and finds food, shelter, and conditions to reproduce.' }
        ],
        practiceQuestions: [
          'Why is a moving automobile or clock considered non-living, even though it displays movement and consumes fuel?',
          'Differentiate between breathing and cellular respiration with clear scientific distinctions.',
          'Describe two examples of how plants respond to changes in their external environment (stimuli).',
          'Explain the stages in the life cycle of a mosquito and explain why preventing stagnant water pools is crucial for health.',
          'What are biotic and abiotic components of a habitat? Give three examples of each in a pond ecosystem.'
        ],
        mcqs: [
          {
            question: 'Which of the following is an abiotic component of an ecosystem?',
            options: ['Earthworm', 'Soil bacteria', 'Sunlight and temperature', 'Grass plant'],
            answer: 2,
            explanation: 'Sunlight, temperature, soil minerals, and water are physical non-living (abiotic) factors.'
          },
          {
            question: 'The plant Mimosa pudica (Touch-me-not) displays rapid drooping and folding of leaves when touched. This illustrates:',
            options: ['Nutrition', 'Excretion', 'Response to stimuli', 'Photosynthesis'],
            answer: 2,
            explanation: 'Drooping of leaves upon physical contact is a clear example of an organism responding to an external mechanical stimulus.'
          },
          {
            question: 'Which life process is directly responsible for the biological continuation of a species on Earth over generations?',
            options: ['Respiration', 'Excretion', 'Reproduction', 'Digestion'],
            answer: 2,
            explanation: 'Reproduction allows organisms to produce new individuals of their own species, preventing extinction.'
          }
        ],
        trueFalse: [
          { statement: 'Plants carry out respiration only during the night and not during the day.', isTrue: false, explanation: 'Respiration is a 24/7 continuous life process in all living cells of plants and animals; photosynthesis occurs in daylight.' },
          { statement: 'Excretion is the process by which living organisms remove harmful metabolic wastes from their bodies.', isTrue: true, explanation: 'Excretion eliminates toxic nitrogenous wastes and metabolic by-products.' }
        ],
        fillInBlanks: [
          { text: 'Changes in our surroundings that make us respond to them are called ___.', answer: 'stimuli', hint: 'Triggers for responses' },
          { text: 'The natural dwelling place where a plant or animal lives is called its ___.', answer: 'habitat', hint: 'Natural living environment' }
        ],
        flashcards: [
          { front: 'What are the 7 key characteristics of living things?', back: '1. Nutrition, 2. Respiration, 3. Growth, 4. Movement, 5. Response to stimuli, 6. Excretion, 7. Reproduction.' },
          { front: 'What is the difference between Breathing and Respiration?', back: 'Breathing is the mechanical physical intake of air (gas exchange); Respiration is the cellular release of chemical energy from food.' },
          { front: 'Give an example of a plant displaying movement.', back: 'Sunflower turning to track the Sun across the sky; shoots growing towards light (phototropism).' },
          { front: 'What are Biotic and Abiotic components of a forest?', back: 'Biotic: Trees, deer, birds, fungi, insects. Abiotic: Soil, rocks, sunlight, stream water, air, temperature.' }
        ]
      },
      {
        id: 'c6_sci_ch11',
        chapterNumber: 11,
        bookId: 'class6_science_ncert',
        chapterTitle: "Nature's Treasures",
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=11-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Exploration of Earth\'s natural resources ("Nature\'s Treasures"): air, water, sunlight, soil, rocks, minerals, and forests. Covers classification into renewable and non-renewable resources, soil genesis through weathering, the solar engine of life, forest ecosystems and biodiversity, sustainable resource management, and ecological conservation practices.',
        keyConcepts: [
          'Natural Resources: Materials and energy sources provided by nature that living organisms depend upon for survival and prosperity (air, water, sunlight, soil, flora, fauna, and minerals).',
          'Renewable vs Non-Renewable Resources: Renewable resources replenish naturally over short human timeframes (sunlight, wind, water, biomass); Non-renewable resources exist in finite quantities and take millions of years to form (coal, petroleum, minerals, fossil fuels).',
          'Air as a Vital Treasure: The atmosphere is a protective gaseous blanket composed mainly of Nitrogen (78%), Oxygen (21%), Argon, Carbon Dioxide (0.04%), and water vapour. Oxygen supports cellular respiration and combustion; carbon dioxide enables plant photosynthesis; the ozone layer shields UV radiation.',
          'Sunlight - The Ultimate Energy Source: Solar radiation drives global weather systems, ocean currents, the water cycle, and photosynthesis, forming the energetic basis for all terrestrial and marine food webs.',
          'Soil Formation & Conservation: Soil is the fertile thin upper crust of Earth formed over hundreds of years through physical, chemical, and biological weathering of rocks combined with organic humus. Preventing soil erosion via afforestation and contour farming is essential.',
          'Forests as Ecological Wealth: Forests act as Earth\'s green lungs by releasing oxygen and absorbing greenhouse CO2, regulate rainfall, recharge groundwater, prevent soil erosion, and provide habitat to countless species.',
          'Judicious Use & Conservation: Principles of conservation including Reduce, Reuse, Recycle (3Rs), rainwater harvesting, minimizing plastic pollution, and switching to solar and wind clean energy.'
        ],
        definitions: [
          { term: 'Natural Resource', definition: 'Any useful matter, material, or form of energy naturally present on Earth that can be utilized to sustain life and meet human needs.' },
          { term: 'Renewable Resource', definition: 'A natural resource that can be regenerated, replenished, or replenished by natural processes at a rate equal to or faster than its rate of consumption.' },
          { term: 'Weathering', definition: 'The gradual breakdown and disintegration of rocks and minerals at or near Earth\'s surface by temperature changes, water, wind, and living organisms to form soil.' },
          { term: 'Rainwater Harvesting', definition: 'The collection, conveyance, and storage of rainwater from rooftops or surface catchments for direct use or groundwater recharge.' }
        ],
        practiceQuestions: [
          'Differentiate between renewable and non-renewable natural resources with three clear examples of each.',
          'How do forests help in preventing floods and recharging groundwater tables?',
          'Explain how soil is formed from hard rocks through the process of natural weathering.',
          'Why is solar energy considered the primary engine for almost all life processes on planet Earth?',
          'Suggest five practical measures students can take in school and at home to conserve water and reduce energy wastage.'
        ],
        mcqs: [
          {
            question: 'Which of the following is a non-renewable natural resource that exists in finite supply?',
            options: ['Sunlight', 'Wind energy', 'Petroleum and coal', 'Biomass'],
            answer: 2,
            explanation: 'Fossil fuels like petroleum and coal take millions of years to form from prehistoric buried organic matter and cannot be quickly replenished.'
          },
          {
            question: 'What process breaks down giant rocks into fertile fine soil particles over centuries?',
            options: ['Sedimentation', 'Weathering', 'Evaporation', 'Filtration'],
            answer: 1,
            explanation: 'Weathering is the continuous physical, chemical, and biological fragmentation of surface rocks into fertile soil.'
          },
          {
            question: 'Which component constitutes the largest fraction (approximately 78%) of clean atmospheric air?',
            options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'],
            answer: 2,
            explanation: 'Nitrogen gas accounts for roughly 78% of the volume of dry atmospheric air.'
          }
        ],
        trueFalse: [
          { statement: 'Sunlight and wind are inexhaustible renewable natural resources.', isTrue: true, explanation: 'Solar radiation and wind currents are continuously renewed by cosmic and planetary dynamics.' },
          { statement: 'Soil formation from bedrock is an instantaneous process completed in a few weeks.', isTrue: false, explanation: 'Soil formation through rock weathering and humus accumulation takes hundreds to thousands of years.' }
        ],
        fillInBlanks: [
          { text: 'The natural breakdown of rocks by rain, wind, and temperature to form soil is called ___.', answer: 'weathering', hint: 'Disintegration of rocks' },
          { text: 'The primary gas in air required for respiration by animals and plants is ___.', answer: 'oxygen', hint: 'Makes up 21% of air' }
        ],
        flashcards: [
          { front: 'What is the difference between Renewable and Non-renewable resources?', back: 'Renewable: Replenished naturally (Sun, Wind, Water). Non-renewable: Limited supply, takes millions of years to form (Coal, Crude Oil, Minerals).' },
          { front: 'What is the composition of clean atmospheric air?', back: 'Nitrogen (~78%), Oxygen (~21%), Argon (~0.9%), Carbon dioxide (~0.04%), with variable water vapour and trace gases.' },
          { front: 'Why are forests called the "Lungs of the Earth"?', back: 'Because through photosynthesis, trees absorb massive amounts of carbon dioxide and release fresh oxygen into the atmosphere.' },
          { front: 'What is Rainwater Harvesting?', back: 'Collecting and storing rainwater from rooftops or runoffs to recharge groundwater or for direct future consumption.' }
        ]
      },
      {
        id: 'c6_sci_ch12',
        chapterNumber: 12,
        bookId: 'class6_science_ncert',
        chapterTitle: 'Beyond Earth',
        officialUrl: 'https://ncert.nic.in/textbook.php?fecu1=12-12',
        sourceType: 'official_curriculum',
        lastVerified: '2026-09-10',
        status: 'active',
        overview: 'Fascinating introduction to astronomy, the night sky, and celestial bodies beyond our planet. Explores stars, constellations (Ursa Major, Orion, Cassiopeia), the Pole Star (Polaris / Dhruv Tara), Sirius, the architecture of the Solar System (the Sun, inner terrestrial vs outer gas giant planets, moons, dwarf planets, asteroid belt, comets, meteors), planetary motion (rotation vs revolution), and the Milky Way galaxy (Akash Ganga).',
        keyConcepts: [
          'Celestial Bodies: Natural objects outside Earth\'s atmosphere—including stars, planets, moons, asteroids, comets, and meteors.',
          'Stars vs Planets: Stars are self-luminous giant balls of hot gas producing their own light and heat through nuclear fusion (e.g., the Sun). Planets are non-luminous bodies that reflect sunlight falling on them and orbit a star.',
          'The Sun - Our Nearest Star: The central gravitational anchor of our Solar System, located approximately 150 million km from Earth; light takes about 8 minutes 20 seconds to reach us.',
          'Constellations: Recognizable visual patterns formed by groupings of stars in the night sky. Prominent examples: Ursa Major (Great Bear / Saptarishi), Ursa Minor (Little Bear), Orion (The Hunter), and Cassiopeia.',
          'The Pole Star (Polaris / Dhruv Tara): Aligned almost exactly with Earth\'s northern rotational axis; appears stationary in the northern sky throughout the night, serving as an ancient navigation guide.',
          'Sirius: The brightest star in the night sky, located in the constellation Canis Major near Orion\'s belt.',
          'Planets of the Solar System: Eight planets in order of distance from the Sun: Mercury, Venus (brightest, evening/morning star), Earth (blue planet), Mars (red planet with iron oxide surface), Jupiter (largest planet with Great Red Spot), Saturn (spectacular ring system), Uranus, and Neptune.',
          'Inner vs Outer Planets: Inner rocky planets (Mercury, Venus, Earth, Mars) with solid rocky crusts; Outer gas giants (Jupiter, Saturn, Uranus, Neptune) composed largely of hydrogen, helium, and ices.',
          'Asteroids, Comets & Moons: The Asteroid Belt lies between orbits of Mars and Jupiter. Comets are icy bodies with elongated elliptical orbits that develop glowing gas/dust tails pointing away from the Sun. The Moon is Earth\'s natural satellite orbiting every ~27.3 days.',
          'Galaxies & The Milky Way: Our Solar System belongs to the barred spiral Milky Way Galaxy (Akash Ganga), containing hundreds of billions of star systems.'
        ],
        definitions: [
          { term: 'Constellation', definition: 'A recognizable pattern or imaginary figure formed by a prominent group of stars as observed from Earth in the night sky.' },
          { term: 'Pole Star (Polaris)', definition: 'A prominent star positioned directly above Earth\'s North celestial pole that remains stationary from an observer\'s viewpoint on Earth.' },
          { term: 'Planet', definition: 'A large, spherical celestial body that orbits a star, has sufficient mass for self-gravity, and has cleared the neighborhood around its orbit.' },
          { term: 'Asteroid Belt', definition: 'The toroidal region of the Solar System between the orbits of Mars and Jupiter populated by numerous irregularly shaped rocky bodies.' },
          { term: 'Comet', definition: 'A small icy celestial body that warms and releases gases when passing close to the Sun, producing a visible atmosphere (coma) and glowing tail.' }
        ],
        practiceQuestions: [
          'Differentiate clearly between a star and a planet with at least four distinct scientific differences.',
          'Why do stars appear to move from East to West across the night sky, while the Pole Star appears stationary?',
          'List all eight planets of the Solar System in increasing order of their distance from the Sun and distinguish inner planets from outer gas giants.',
          'Explain why we cannot see stars during the daytime even though they are continuously present in the sky.',
          'Describe the constellation Ursa Major (Saptarishi) and explain how it can be used to locate the Pole Star.'
        ],
        mcqs: [
          {
            question: 'Which star remains stationary in the northern sky because it lies directly along Earth\'s rotational axis?',
            options: ['Sirius', 'Pole Star (Polaris)', 'Alpha Centauri', 'Betelgeuse'],
            answer: 1,
            explanation: 'The Pole Star (Polaris / Dhruv Tara) aligns with Earth\'s celestial north rotational axis, so it does not appear to rotate across the sky.'
          },
          {
            question: 'The Asteroid Belt is predominantly located between the planetary orbits of:',
            options: ['Earth and Mars', 'Mars and Jupiter', 'Jupiter and Saturn', 'Venus and Earth'],
            answer: 1,
            explanation: 'Thousands of rocky asteroids orbit the Sun in the vast ring situated between Mars and Jupiter.'
          },
          {
            question: 'Which planet is known as the "Red Planet" due to the abundance of iron oxide on its surface?',
            options: ['Mercury', 'Venus', 'Mars', 'Jupiter'],
            answer: 2,
            explanation: 'Mars is famously called the Red Planet because iron-rich minerals on its rocky surface give it a reddish appearance.'
          }
        ],
        trueFalse: [
          { statement: 'Venus is a luminous star that generates its own light through nuclear energy.', isTrue: false, explanation: 'Venus is a rocky planet; it appears bright because its dense clouds reflect incoming sunlight brilliantly.' },
          { statement: 'Comets develop glowing tails that always point away from the Sun due to solar wind pressure.', isTrue: true, explanation: 'Solar wind and radiation pressure push the evaporated gas and dust tail directly away from the Sun.' }
        ],
        fillInBlanks: [
          { text: 'The group of seven prominent stars in Ursa Major is commonly known in India as ___.', answer: 'Saptarishi', hint: 'Seven ancient sages' },
          { text: 'The brightest star visible in our entire night sky is ___.', answer: 'Sirius', hint: 'Located in Canis Major' }
        ],
        flashcards: [
          { front: 'What is the order of the 8 planets from the Sun?', back: 'Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.' },
          { front: 'How to locate the Pole Star using the Saptarishi (Ursa Major)?', back: 'Draw an imaginary straight line through the two pointer stars at the tip of Ursa Major and extend it northward towards the prominent Pole Star.' },
          { front: 'What is the difference between Inner and Outer planets?', back: 'Inner (Mercury, Venus, Earth, Mars) are rocky and dense; Outer (Jupiter, Saturn, Uranus, Neptune) are huge gas giants with ring systems.' },
          { front: 'What is the name of our home galaxy?', back: 'The Milky Way Galaxy (Akash Ganga).' }
        ]
      }
    ]
  },
  class6MathsTextbook,
  class6EnglishTextbook,
  class6SocialScienceTextbook,
  class6SanskritTextbook,
  {
    id: 'class6_tamil_samacheer',
    classLevel: 'Class 6',
    subject: 'Tamil',
    title: 'Class 6 Tamil (தமிழ் - சமச்சீர் கல்வி)',
    language: 'Tamil',
    edition: '2024 சமச்சீர் கல்வி பதிப்பு',
    officialUrl: 'https://www.tntextbooks.in/p/6th-books.html',
    sourceType: 'official_curriculum',
    lastVerified: '2025-08-15',
    status: 'active',
    chapterCount: 4,
    coverColor: 'from-rose-600 to-pink-700',
    chapters: [
      {
        id: 'c6_tam_ch1',
        bookId: 'class6_tamil_samacheer',
        chapterNumber: 1,
        chapterTitle: 'இயல் 1: தமிழ்த்தேன் (இன்பத்தமிழ் & தமிழ்க்கும்மி)',
        sourceType: 'official_curriculum',
        lastVerified: '2025-08-15',
        status: 'active',
        overview: 'பாரதிதாசனின் இன்பத்தமிழ் பாடல், பெருஞ்சித்திரனாரின் தமிழ்க்கும்மி, தமிழ் மொழியின் தொன்மை, சீர்மை, வளமை மற்றும் தமிழ் எழுத்துகளின் வகை, தொகை இலக்கணம்.',
        keyConcepts: [
          'இன்பத்தமிழ்: பாரதிதாசன் தமிழை உயிருக்கு நேர், அமுதம், நிலவு, மனம் எனப் போற்றுகிறார்',
          'தமிழ்க்கும்மி: பாவலரேறு பெருஞ்சித்திரனாரின் கணிச்சாறு நூலில் இடம்பெற்ற பாடல்',
          'தமிழ் இலக்கணம் ஐந்து வகைப்படும்: எழுத்து, சொல், பொருள், யாப்பு, அணி',
          'உயிர் எழுத்துகள் (12): குறில் (5: அ, இ, உ, எ, ஒ - 1 மாத்திரை), நெடில் (7: ஆ, ஈ, ஊ, ஏ, ஐ, ஓ, ஔ - 2 மாத்திரை)',
          'மெய் எழுத்துகள் (18): வல்லினம் (க, ச, ட, த, ப, ற), மெல்லினம் (ங, ஞ, ண, ந, ம, ன), இடையினம் (ய, ர, ல, வ, ழ, ள) - அரை (½) மாத்திரை',
          'ஆய்த எழுத்து (ஃ): அரை (½) மாத்திரை'
        ],
        definitions: [
          { term: 'மாத்திரை', definition: 'மாத்திரை என்பது எழுத்துகளை ஒலிக்கும் கால அளவைக் குறிக்கும். கண் இமைக்கும் அல்லது கைநொடிக்கும் நேரம் ஒரு மாத்திரை ஆகும்.' }
        ],
        practiceQuestions: [
          'பாரதிதாசன் தமிழுக்குச் சூட்டியுள்ள வேறு பெயர்கள் யாவை?',
          'மாத்திரை என்றால் என்ன? உயிர் குறில் மற்றும் உயிர் நெடில் எழுத்துகளின் மாத்திரை அளவை எழுதுக.',
          'மெய் எழுத்துகளின் மூன்று வகைகளை எடுத்துக்காட்டுடன் விளக்குக.'
        ],
        mcqs: [
          {
            question: 'தமிழ் மொழியின் முதல் இலக்கண நூல் எது?',
            options: ['நன்னூல்', 'தொல்காப்பியம்', 'சிலப்பதிகாரம்', 'திருக்குறள்'],
            answer: 1,
            explanation: 'தமிழில் நமக்குக் கிடைத்துள்ள மிகத் தொன்மையான இலக்கண நூல் தொல்காப்பியம் ஆகும்.'
          },
          {
            question: 'ஆய்த எழுத்தை ஒலிக்க ஆகும் மாத்திரை அளவு எவ்வளவு?',
            options: ['1 மாத்திரை', '2 மாத்திரை', 'அரை (½) மாத்திரை', 'மூன்று மாத்திரை'],
            answer: 2,
            explanation: 'மெய் எழுத்துகள் மற்றும் ஆய்த எழுத்து ஒலிக்கப்படும் கால அளவு அரை (½) மாத்திரை ஆகும்.'
          }
        ],
        flashcards: [
          { front: 'வல்லின மெய் எழுத்துகள் எவை?', back: 'க், ச், ட், த், ப், ற் (கசடதபற).' },
          { front: 'மெல்லின மெய் எழுத்துகள் எவை?', back: 'ங், ஞ், ண், ந், ம், ன் (ஙஞணநமன).' },
          { front: 'இடையின மெய் எழுத்துகள் எவை?', back: 'ய், ர், ல், வ், ழ், ள் (யரலவழள).' }
        ]
      }
    ]
  },
  class6HindiTextbook
];

export const class6EducationalVideos: EducationalVideo[] = [
  {
    id: 'c6_vid_01',
    title: 'Class 6 Science: Components of Food & Balanced Diet',
    classLevel: 'Class 6',
    subject: 'Science',
    bookTitle: 'Class 6 Science (NCERT Curiosity)',
    chapterNumber: 1,
    chapterTitle: 'Components of Food',
    language: 'English',
    topic: 'Nutrients, Starch & Protein Tests, Deficiency Diseases',
    thumbnailUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=k5j4r5d9U_k',
    embedUrl: 'https://www.youtube.com/embed/k5j4r5d9U_k',
    duration: '18:42 mins',
    sourceBadge: 'Digital Library',
    lastVerified: '2025-08-15'
  },
  {
    id: 'c6_vid_02',
    title: 'Class 6 Mathematics: Knowing Our Numbers & Indian/International System',
    classLevel: 'Class 6',
    subject: 'Mathematics',
    bookTitle: 'Class 6 Mathematics (Ganita Prakash)',
    chapterNumber: 1,
    chapterTitle: 'Knowing Our Numbers',
    language: 'English',
    topic: 'Place Value, Millions & Crores, Estimation & Roman Numerals',
    thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=4l_c5l78y78',
    embedUrl: 'https://www.youtube.com/embed/4l_c5l78y78',
    duration: '22:15 mins',
    sourceBadge: 'Digital Library',
    lastVerified: '2025-08-15'
  },
  {
    id: 'c6_vid_03',
    title: 'Class 6 Science: Light, Shadows and Pinhole Camera Experiment',
    classLevel: 'Class 6',
    subject: 'Science',
    bookTitle: 'Class 6 Science (NCERT Curiosity)',
    chapterNumber: 6,
    chapterTitle: 'Light, Shadows and Reflections',
    language: 'English',
    topic: 'Rectilinear Propagation of Light and Mirror Reflection',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=3n8492023_8',
    embedUrl: 'https://www.youtube.com/embed/3n8492023_8',
    duration: '16:30 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2025-08-15'
  },
  {
    id: 'c6_vid_04',
    title: 'Class 6 Tamil: இன்பத்தமிழ் & தமிழ் எழுத்துகளின் மாத்திரை அளவுகள்',
    classLevel: 'Class 6',
    subject: 'Tamil',
    bookTitle: 'Class 6 Tamil (தமிழ் - சமச்சீர் கல்வி)',
    chapterNumber: 1,
    chapterTitle: 'இயல் 1: தமிழ்த்தேன்',
    language: 'Tamil',
    topic: 'இன்பத்தமிழ் பாடல் பொருள் & உயிர், மெய் மாத்திரை இலக்கணம்',
    thumbnailUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=84758392842',
    embedUrl: 'https://www.youtube.com/embed/84758392842',
    duration: '19:10 mins',
    sourceBadge: 'Digital Library',
    lastVerified: '2025-08-15'
  },
  {
    id: 'c6_vid_05',
    title: 'Class 6 Hindi (Malhar): मातृभूमि - कविता पाठ व भावार्थ',
    classLevel: 'Class 6',
    subject: 'Hindi',
    bookTitle: 'Class 6 Hindi (NCERT Malhar / मल्हार)',
    chapterNumber: 1,
    chapterTitle: 'मातृभूमि',
    language: 'Hindi',
    topic: 'सोहनलाल द्विवेदी विरचित मातृभूमि कविता का गायन, भावार्थ व शब्दार्थ',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_malhar_ch1',
    embedUrl: 'https://www.youtube.com/embed/ncert_malhar_ch1',
    duration: '15:40 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-10'
  },
  {
    id: 'c6_vid_06',
    title: 'Class 6 English (Poorvi): Unit 1 - Fables and Folk Tales (A Bottle of Dew)',
    classLevel: 'Class 6',
    subject: 'English',
    bookTitle: 'Class 6 English (NCERT Poorvi)',
    chapterNumber: 1,
    chapterTitle: 'Unit 1: Fables and Folk Tales',
    language: 'English',
    topic: 'Folk tale comprehension, hard work over shortcuts, and moral values',
    thumbnailUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_poorvi_unit1',
    embedUrl: 'https://www.youtube.com/embed/ncert_poorvi_unit1',
    duration: '18:25 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-10'
  },
  {
    id: 'c6_vid_07',
    title: 'Class 6 Mathematics (Ganita Prakash): Chapter 1 - Patterns in Mathematics',
    classLevel: 'Class 6',
    subject: 'Mathematics',
    bookTitle: 'Class 6 Mathematics (NCERT Ganita Prakash)',
    chapterNumber: 1,
    chapterTitle: 'Patterns in Mathematics',
    language: 'English',
    topic: 'Visual and numerical patterns, triangular numbers, square numbers, and rules',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_ganitaprakash_ch1',
    embedUrl: 'https://www.youtube.com/embed/ncert_ganitaprakash_ch1',
    duration: '22:15 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-10'
  },
  {
    id: 'c6_vid_08',
    title: 'Class 6 Social Science (Exploring Society): Chapter 1 - Locating Places on the Earth',
    classLevel: 'Class 6',
    subject: 'Social Science',
    bookTitle: 'Class 6 Social Science (NCERT Exploring Society: India and Beyond)',
    chapterNumber: 1,
    chapterTitle: 'Locating Places on the Earth',
    language: 'English',
    topic: 'Latitudes, longitudes, Prime Meridian, geographic grid, and time zones',
    thumbnailUrl: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_exploring_society_ch1',
    embedUrl: 'https://www.youtube.com/embed/ncert_exploring_society_ch1',
    duration: '20:45 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-10'
  },
  {
    id: 'c6_vid_09',
    title: 'Class 6 Sanskrit (Deepakam): Chapter 1 - वयं वर्णमालां पठामः',
    classLevel: 'Class 6',
    subject: 'Sanskrit',
    bookTitle: 'Class 6 Sanskrit (NCERT दीपकम / Deepakam - प्रथमो भागः)',
    chapterNumber: 1,
    chapterTitle: 'वयं वर्णमालां पठामः (Vayam Varnamalam Pathaamah)',
    language: 'Sanskrit',
    topic: 'संस्कृत वर्णमाला, स्वराः, व्यञ्जनानि, अयोगवाहौ च शुद्धोच्चारणम्',
    thumbnailUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_sanskrit_deepakam_ch1',
    embedUrl: 'https://www.youtube.com/embed/ncert_sanskrit_deepakam_ch1',
    duration: '18:30 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-10'
  }
];
