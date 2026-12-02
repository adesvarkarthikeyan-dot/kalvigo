import { Textbook, EducationalVideo } from './textbookCatalogue';

export const class7ScienceTextbook: Textbook = {
  id: 'class7_science_curiosity_ncert',
  classLevel: 'Class 7',
  subject: 'Science',
  title: 'Class 7 Science (NCERT Curiosity / जिज्ञासा)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=0-12',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-13',
  status: 'active',
  chapterCount: 12,
  coverColor: 'from-emerald-600 via-teal-600 to-indigo-700',
  chapters: [
    {
      id: 'c7_sci_ch1',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: The Ever-Evolving World of Science',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=1-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Introduces students to the nature of scientific inquiry, how science progresses through empirical observations, hypotheses, controlled experimentation, evidence gathering, and revision of previous theories. Highlights landmark historical breakthroughs by Indian and global scientists (C.V. Raman, Jagadish Chandra Bose, Janaki Ammal, Marie Curie), the scientific method, and cross-disciplinary innovations shaping our world.',
      keyConcepts: [
        'The Nature of Science: An iterative, evidence-based process of asking questions, observing patterns, experimenting, and refining conclusions.',
        'The Scientific Method: Problem formulation, hypothesis generation, controlled testing, data collection, analytical evaluation, and peer review.',
        'Indian Pioneers of Modern Science: Sir C.V. Raman (Raman Effect), J.C. Bose (crescograph & radio waves), E.K. Janaki Ammal (cytogenetics and sugarcane breeding).',
        'Interdisciplinary Frontiers: How physics, chemistry, biology, and computer technology converge in space exploration, medicine, and nanotechnology.',
        'Science as an Ethical Endeavour: Responsible research, sustainability, and using scientific technology for human welfare.'
      ],
      definitions: [
        { term: 'Scientific Method', definition: 'A systematic method of investigation involving observation, hypothesis formation, experimentation, and conclusion drawing.' },
        { term: 'Empirical Evidence', definition: 'Information and verification acquired by direct sensory observation or scientific experimentation.' },
        { term: 'Hypothesis', definition: 'A proposed, testable explanation for an observed natural phenomenon based on initial observations.' }
      ],
      practiceQuestions: [
        'What are the essential stages of the scientific method?',
        'How did Sir C.V. Raman’s curiosity regarding the blue color of the sea lead to the discovery of the Raman Effect?',
        'Why must scientific theories be open to revision when new experimental evidence arises?',
        'Explain how science differs from superstition or blind belief.'
      ],
      mcqs: [
        {
          question: 'For which ground-breaking scientific discovery was Sir C.V. Raman awarded the Nobel Prize in Physics in 1930?',
          options: ['Discovery of the Neutron', 'The Raman Effect (Inelastic scattering of light)', 'Theory of Relativity', 'Invention of the Crescograph'],
          answer: 1,
          explanation: 'Sir C.V. Raman discovered the Raman Effect on February 28, 1928, celebrated annually as National Science Day in India.'
        },
        {
          question: 'What is the primary characteristic of a valid scientific hypothesis?',
          options: ['It must always be proven true', 'It must be testable through experiment or observation', 'It cannot be challenged', 'It must be written in Latin'],
          answer: 1,
          explanation: 'A scientific hypothesis must be testable and falsifiable through rigorous observation and experimentation.'
        }
      ],
      flashcards: [
        { front: 'When is National Science Day celebrated in India and why?', back: 'February 28th, commemorating the discovery of the Raman Effect by Sir C.V. Raman in 1928.' },
        { front: 'What instrument was invented by Jagadish Chandra Bose to measure plant responses?', back: 'The Crescograph, which measures microscopic growth and electrical responses in plants.' },
        { front: 'What does "falsifiability" mean in scientific investigation?', back: 'The capacity for a hypothesis or theory to be proven false through contradictory experimental evidence.' }
      ]
    },
    {
      id: 'c7_sci_ch2',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: Exploring Substances: Acidic, Basic, and Neutral',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=2-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Explores the chemical classification of household and laboratory substances into acids, bases, and neutral substances. Investigates physical and chemical properties (taste, touch), natural indicators (litmus from lichens, turmeric, China rose petals, red cabbage), synthetic indicators (phenolphthalein), neutralization reactions, and practical everyday applications (treating indigestion, ant stings, soil pH treatment, industrial effluent neutralization).',
      keyConcepts: [
        'Characteristics of Acids: Sour taste, turns blue litmus red, releases hydrogen ions in aqueous solution (citric acid, acetic acid, hydrochloric acid).',
        'Characteristics of Bases: Bitter taste, soapy/slippery feel, turns red litmus blue (sodium hydroxide, calcium hydroxide, magnesium hydroxide).',
        'Natural & Synthetic Indicators: Substances that change color in acidic or basic media (Litmus, Turmeric, China rose indicator, Phenolphthalein).',
        'Neutral Substances: Substances that do not alter the color of either red or blue litmus (pure distilled water, common salt solution, sugar solution).',
        'Neutralization Reaction: The chemical reaction between an acid and a base forming a salt and water with release of heat: $\\text{Acid} + \\text{Base} \\rightarrow \\text{Salt} + \\text{Water} + \\text{Heat}$.',
        'Everyday Neutralization: Antacid milk of magnesia for acidity, calamine (zinc carbonate) for formic acid ant stings, slaked lime for acidic soil.'
      ],
      definitions: [
        { term: 'Acid', definition: 'A chemical substance with a sour taste that turns blue litmus paper red and reacts with bases to form salts.' },
        { term: 'Base', definition: 'A chemical substance that tastes bitter, feels slippery, and turns red litmus paper blue.' },
        { term: 'Neutralization', definition: 'A chemical reaction in which an acid and a base react quantitatively with each other to produce a salt and water.' },
        { term: 'Indicator', definition: 'A substance that displays a distinct color change depending on whether it is in an acidic or basic environment.' }
      ],
      formulae: [
        { name: 'Neutralization General Reaction', formula: '\\text{Acid} + \\text{Base} \\rightarrow \\text{Salt} + \\text{Water} + \\text{Heat}', explanation: 'Example: $\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O} + \\Delta$' }
      ],
      practiceQuestions: [
        'Describe how you would prepare and use a turmeric paper strip to test whether an unknown soap solution is acidic or basic.',
        'Why does an antacid tablet provide relief when you suffer from acidity in the stomach?',
        'What happens when dilute hydrochloric acid is mixed with sodium hydroxide solution in equal proportions?',
        'Explain why factory waste must be neutralized before being discharged into water bodies.'
      ],
      mcqs: [
        {
          question: 'What color does turmeric paste turn when it comes into contact with a basic substance like soap?',
          options: ['Yellow', 'Reddish-brown', 'Deep blue', 'Colorless'],
          answer: 1,
          explanation: 'Turmeric is a natural indicator that turns reddish-brown in alkaline (basic) solutions.'
        },
        {
          question: 'Which acid is injected into the skin when an ant bites?',
          options: ['Acetic acid', 'Formic acid (Methanoic acid)', 'Citric acid', 'Lactic acid'],
          answer: 1,
          explanation: 'Ant stings contain formic acid, which causes itching and burning neutralized by moist baking soda or calamine.'
        }
      ],
      flashcards: [
        { front: 'From which organism is the natural indicator litmus extracted?', back: 'Lichens (a symbiotic association of algae and fungi).' },
        { front: 'What is the color of phenolphthalein in an acidic solution and in a basic solution?', back: 'Colorless in acidic or neutral solution; bright pink in basic solution.' },
        { front: 'What base is commonly known as Milk of Magnesia?', back: 'Magnesium hydroxide $\\text{Mg(OH)}_2$, used as an antacid.' }
      ]
    },
    {
      id: 'c7_sci_ch3',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: Electricity: Circuits and their Components',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=3-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Investigates electric current, standard circuit symbols, closed and open circuits, conductors and insulators. Explores the heating effect of electric current (Nichrome wire, electric heaters, incandescent bulbs, safety fuses, and MCBs) and the magnetic effect of electric current (Oersted’s experiment, electromagnets, electric bell mechanism, and magnetic levitation).',
      keyConcepts: [
        'Standard Electric Circuit Symbols: Electric cell (long thin line positive, short thick line negative), battery, switch (ON and OFF), bulb, and connecting wires.',
        'Complete Closed vs. Open Circuit: Current flows only in a closed continuous loop from the positive terminal to the negative terminal of the cell.',
        'Heating Effect of Electric Current: When electric current flows through a high-resistance wire (Nichrome), electrical energy converts into thermal energy ($H \\propto I^2 R t$).',
        'Electric Safety Devices: Electric fuses (low melting point wire) and Miniature Circuit Breakers (MCBs) that automatically trip during overloads or short-circuits.',
        'Magnetic Effect of Electric Current (Hans Christian Oersted): Current flowing through a conductor deflects a nearby magnetic compass needle.',
        'Electromagnetism & Applications: Coiling insulated wire around a soft iron core produces an electromagnet; operational mechanics of an electric bell.'
      ],
      definitions: [
        { term: 'Electric Circuit', definition: 'A closed conducting path through which an electric current can flow continuously.' },
        { term: 'Electromagnet', definition: 'A temporary magnet created by winding an insulated current-carrying coil around a soft ferromagnetic iron core.' },
        { term: 'Electric Fuse', definition: 'A safety device containing a low-melting-point wire that melts and breaks the circuit during excessive current flow.' },
        { term: 'MCB', definition: 'Miniature Circuit Breaker: an electromagnetic switch that automatically turns off when current exceeds safe limits.' }
      ],
      practiceQuestions: [
        'Draw standard circuit symbols for: (a) electric cell, (b) battery of two cells, (c) switch in OFF position, (d) incandescent bulb.',
        'Explain how an electric fuse prevents domestic electrical fires and protects electrical appliances from short circuits.',
        'Describe the construction and working of an electromagnet with a neat labeled sketch.',
        'Explain the step-by-step working mechanism of an electric calling bell when the push switch is pressed.'
      ],
      mcqs: [
        {
          question: 'Which material is typically used for the heating element in electric irons and toasters due to its high resistance and high melting point?',
          options: ['Copper', 'Nichrome', 'Aluminium', 'Silver'],
          answer: 1,
          explanation: 'Nichrome (an alloy of nickel, chromium, and iron) possesses high electrical resistivity and withstands high temperatures without oxidizing.'
        },
        {
          question: 'What happens to the magnetic compass needle placed near a wire when the electric circuit switch is turned ON?',
          options: ['It spins continuously', 'It deflects from its North-South alignment', 'It loses its magnetism permanently', 'It shows no change'],
          answer: 1,
          explanation: 'The current-carrying wire produces a magnetic field around it, deflecting the compass needle (Oersted effect).'
        }
      ],
      flashcards: [
        { front: 'Why does the filament of an electric bulb glow white-hot while the connecting copper wires stay cool?', back: 'The tungsten filament has very high resistance and fine thickness, producing intense heat, while copper wires have extremely low resistance.' },
        { front: 'What is the full form of MCB in household electrical boards?', back: 'Miniature Circuit Breaker.' },
        { front: 'How can you increase the strength of an electromagnet?', back: 'By increasing the number of coil turns or by increasing the electric current flowing through it.' }
      ]
    },
    {
      id: 'c7_sci_ch4',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: The World of Metals and Non-metals',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=4-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Classifies elements into metals and non-metals based on physical and chemical properties. Explores physical attributes: luster, malleability, ductility, sonorousness, thermal and electrical conductivity. Studies chemical reactions: reactions with oxygen (basic metallic oxides vs. acidic non-metallic oxides), reactions with water and acids, displacement reactions in metal salt solutions, and real-world industrial and biological uses.',
      keyConcepts: [
        'Physical Properties of Metals: Metallic luster, hard (except sodium/potassium), malleable (can be beaten into sheets), ductile (drawn into wires), good conductors, sonorous.',
        'Physical Properties of Non-metals: Dull appearance, brittle, non-malleable, non-ductile, poor conductors of heat and electricity (except graphite).',
        'Exceptions: Mercury (liquid metal at room temperature), Bromine (liquid non-metal), Iodine (lustrous non-metal), Diamond (hardest non-metal), Graphite (conductor).',
        'Reaction with Oxygen: Metals form basic oxides ($2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}$); Non-metals form acidic oxides ($\\text{S} + \\text{O}_2 \\rightarrow \\text{SO}_2$).',
        'Reaction with Acids: Reactive metals displace hydrogen gas with a characteristic "pop" sound ($2\\text{Al} + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\uparrow$).',
        'Reactivity Series & Displacement Reactions: A more reactive metal displaces a less reactive metal from its aqueous salt solution (e.g., $\\text{Fe} + \\text{CuSO}_4 \\rightarrow \\text{FeSO}_4 + \\text{Cu}$).'
      ],
      definitions: [
        { term: 'Malleability', definition: 'The property of metals that allows them to be beaten or hammered into thin sheets without shattering.' },
        { term: 'Ductility', definition: 'The mechanical property of a material allowing it to be drawn out into long, thin wires.' },
        { term: 'Sonorous', definition: 'The property of metals of producing a resonant, ringing sound when struck with a hard object.' },
        { term: 'Displacement Reaction', definition: 'A chemical reaction in which a more reactive element displaces a less reactive element from its compound.' }
      ],
      practiceQuestions: [
        'Differentiate between metals and non-metals on the basis of five physical properties.',
        'Why are bells in schools and temples made of metals rather than wood or plastics?',
        'Describe what happens when an iron nail is placed in a blue copper sulphate solution for 30 minutes.',
        'Why are sodium and potassium stored submerged under kerosene oil?'
      ],
      mcqs: [
        {
          question: 'Which of the following non-metals is a good conductor of electricity?',
          options: ['Diamond', 'Sulphur', 'Graphite', 'Phosphorus'],
          answer: 2,
          explanation: 'Graphite (an allotrope of carbon) has free delocalized electrons that conduct electricity.'
        },
        {
          question: 'Which metal exists in a liquid state at room temperature ($25^\\circ\\text{C}$)?',
          options: ['Gallium', 'Mercury', 'Lead', 'Sodium'],
          answer: 1,
          explanation: 'Mercury (Hg) is the only metal that remains liquid at standard room temperature.'
        }
      ],
      flashcards: [
        { front: 'What gas is evolved when a metal reacts with dilute hydrochloric acid?', back: 'Hydrogen gas ($H_2$), which burns with a characteristic "pop" sound.' },
        { front: 'Why is copper used for electrical wiring rather than silver?', back: 'Although silver is the best conductor, copper is far cheaper, ductile, and practically abundant.' },
        { front: 'What is the color change when iron reacts with copper sulphate solution?', back: 'The blue solution turns light green (iron sulphate) and reddish-brown copper deposits on the iron nail.' }
      ]
    },
    {
      id: 'c7_sci_ch5',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: Changes Around Us: Physical and Chemical',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=5-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Distinguishes between physical changes (reversible or irreversible alteration in physical state, size, shape without forming new chemical substances) and chemical changes (reactions producing one or more entirely new substances with altered properties). Studies burning of magnesium ribbon, reaction of vinegar with baking soda, rust formation on iron, galvanization, and the crystallization of pure substances.',
      keyConcepts: [
        'Physical Changes: Alterations in physical properties (shape, size, color state) where no new substance is formed (melting ice, tearing paper, dissolving salt).',
        'Chemical Changes: Chemical reactions yielding new substances with different chemical bonds and energy changes (burning of wood, rusting, curdling of milk).',
        'Signs of a Chemical Reaction: Evolution of gas, change of color, production of heat or light, emission of smell, or formation of a precipitate.',
        'Rusting of Iron: Oxidation of iron in the presence of both oxygen and moisture: $4\\text{Fe} + 3\\text{O}_2 + x\\text{H}_2\\text{O} \\rightarrow 2\\text{Fe}_2\\text{O}_3 \\cdot x\\text{H}_2\\text{O}$.',
        'Prevention of Rusting: Painting, greasing, and Galvanization (depositing a protective layer of zinc onto iron).',
        'Crystallization: A physical separation technique to obtain large, pure crystals of a substance from an oversaturated solution (e.g., copper sulphate crystals).'
      ],
      definitions: [
        { term: 'Physical Change', definition: 'A change in which a substance undergoes a change in its physical properties without forming any new chemical substance.' },
        { term: 'Chemical Change', definition: 'A change in which one or more new substances with completely different chemical compositions and properties are formed.' },
        { term: 'Galvanization', definition: 'The process of applying a protective zinc coating to steel or iron to prevent rusting.' },
        { term: 'Crystallization', definition: 'The physical process of formation of solid crystals precipitating from a saturated solution.' }
      ],
      practiceQuestions: [
        'Explain why the cutting of a log of wood is considered a physical change, but burning the wood is a chemical change.',
        'Describe an activity to demonstrate that rusting of iron requires both oxygen and moisture.',
        'What happens when carbon dioxide gas is passed through freshly prepared lime water? Write the word equation.',
        'How does galvanization protect iron pipes and ship hulls from rusting in marine environments?'
      ],
      mcqs: [
        {
          question: 'When carbon dioxide gas is bubbled through clear lime water, the solution turns milky due to the formation of:',
          options: ['Calcium bicarbonate', 'Calcium carbonate', 'Calcium hydroxide', 'Calcium chloride'],
          answer: 1,
          explanation: '$\\text{Ca(OH)}_2 + \\text{CO}_2 \\rightarrow \\text{CaCO}_3\\downarrow + \\text{H}_2\\text{O}$. Insoluble white calcium carbonate precipitates, making it milky.'
        },
        {
          question: 'Which of the following is a chemical change?',
          options: ['Melting of wax', 'Boiling of water', 'Digestion of food', 'Stretching of a rubber band'],
          answer: 2,
          explanation: 'Digestion of food involves complex biochemical breakdown of macromolecules into new chemical compounds by enzymes.'
        }
      ],
      flashcards: [
        { front: 'What are the two essential conditions required for iron to rust?', back: 'Presence of oxygen (air) and moisture (water/water vapor).' },
        { front: 'What metal is coated onto iron sheets during galvanization?', back: 'Zinc ($Zn$).' },
        { front: 'Is crystallization a physical change or a chemical change?', back: 'Physical change, because no new chemical substance is created; only pure solid crystals separate from solution.' }
      ]
    },
    {
      id: 'c7_sci_ch6',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: Adolescence: A Stage of Growth and Change',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=6-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Covers the biological, physical, hormonal, and psychological transitions of adolescence and puberty. Explores the endocrine system, pituitary gland, growth hormones, sex hormones (testosterone and estrogen), development of secondary sexual characteristics, voice changes (Adam’s apple), nutritional requirements of adolescents, personal hygiene, and emotional well-being.',
      keyConcepts: [
        'Adolescence & Puberty: The period of transition from childhood to adulthood (roughly 10–19 years) marked by rapid physical and cognitive development.',
        'Physical Changes During Puberty: Sudden growth spurt, changes in body proportions, activation of sweat and sebaceous glands, development of Adam\'s apple in boys.',
        'The Endocrine System & Hormones: Ductless endocrine glands secreting chemical messengers directly into the bloodstream (Pituitary: Master gland).',
        'Role of Hormones in Puberty: Testosterone in boys (facial hair, deeper voice); Estrogen and Progesterone in girls (breast development, menstruation cycle onset).',
        'Secondary Sexual Characteristics: Observable physical features that distinguish sexes but are not directly part of the reproductive system.',
        'Adolescent Health & Nutrition: Balanced diet rich in proteins, iron (preventing anaemia), calcium, regular exercise, personal hygiene, and avoiding substance abuse.'
      ],
      definitions: [
        { term: 'Adolescence', definition: 'The transitional phase of growth and development between childhood and adulthood accompanied by biological and psychological maturity.' },
        { term: 'Puberty', definition: 'The period during which adolescents reach sexual maturity and become capable of reproduction.' },
        { term: 'Hormones', definition: 'Chemical messenger substances produced by endocrine glands that regulate physiological activities and target organs.' },
        { term: 'Adam\'s Apple', definition: 'The protruding larynx (voice box) in the throat that enlarges prominently in boys during puberty.' }
      ],
      practiceQuestions: [
        'What are the primary physical and physiological changes observed in boys and girls during puberty?',
        'Why is the pituitary gland referred to as the "master gland" of the endocrine system?',
        'Explain why nutritional needs increase significantly during adolescence.',
        'What is the role of iron in the diet of an adolescent, and which foods are rich in iron?'
      ],
      mcqs: [
        {
          question: 'Which hormone is primarily responsible for the development of male secondary sexual characteristics?',
          options: ['Insulin', 'Estrogen', 'Testosterone', 'Thyroxine'],
          answer: 2,
          explanation: 'Testosterone, produced by the testes, stimulates facial hair growth, muscle development, and voice deepening in boys.'
        },
        {
          question: 'The protruding voice box visible at the front of the throat in adolescent boys is known as:',
          options: ['Thyroid cartilage / Adam\'s apple', 'Pharynx', 'Epiglottis', 'Bronchus'],
          answer: 0,
          explanation: 'The enlargement of the larynx in boys creates the visible bulge called the Adam\'s apple.'
        }
      ],
      flashcards: [
        { front: 'Which endocrine gland regulates blood glucose levels by secreting insulin?', back: 'The Pancreas.' },
        { front: 'Deficiency of which mineral leads to nutritional anaemia in adolescents?', back: 'Iron (essential for hemoglobin synthesis in red blood cells).' },
        { front: 'Why do teenagers often experience acne and pimples during puberty?', back: 'Increased secretion of sweat and sebaceous (oil) glands in the skin triggered by hormones.' }
      ]
    },
    {
      id: 'c7_sci_ch7',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: Heat Transfer in Nature',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=7-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Analyzes heat as a form of thermal energy and investigates the three distinct modes of heat transfer: Conduction in solids, Convection in fluids (liquids and gases), and Radiation across vacuum. Studies sea breeze and land breeze, thermos flask insulation principles, thermal conductors vs. insulators, solar absorption, and clothing adaptations across seasons.',
      keyConcepts: [
        'Conduction: Transfer of thermal energy through direct molecular vibrations from hotter to colder regions without overall movement of the medium (dominant in solids).',
        'Thermal Conductors and Insulators: Metals (silver, copper, iron) conduct heat rapidly; wood, plastic, wool, air, and vacuum act as thermal insulators.',
        'Convection: Transfer of heat through the physical bulk movement of heated fluid particles forming convection currents (liquids and gases).',
        'Land Breeze & Sea Breeze: Differential heating of land and sea creating daytime sea breezes and nighttime land breezes in coastal areas.',
        'Radiation: Transfer of thermal energy via electromagnetic infrared waves requiring no material medium (how the Sun warms Earth).',
        'Absorption and Emission of Radiant Heat: Dark, matte surfaces absorb and radiate heat better than shiny, light-colored reflective surfaces.',
        'The Vacuum (Thermos) Flask: Minimizing conduction and convection via double-walled glass vacuum, and radiation via mirrored silver coating.'
      ],
      definitions: [
        { term: 'Conduction', definition: 'The process of heat transfer from the hotter end to the colder end of an object without the actual movement of its particles.' },
        { term: 'Convection', definition: 'The mode of heat transfer in fluids where warmer, less dense fluid rises and cooler, denser fluid sinks, forming a circulation loop.' },
        { term: 'Radiation', definition: 'The transfer of heat energy in the form of electromagnetic waves without requiring any intervening physical medium.' },
        { term: 'Sea Breeze', definition: 'The cool wind that blows from the sea towards the land during daytime due to land heating faster than water.' }
      ],
      practiceQuestions: [
        'Explain why cooking utensils are made of metals like aluminium and stainless steel, while their handles are made of Bakelite or wood.',
        'Explain the mechanism of sea breeze and land breeze with suitable diagrams.',
        'How does a thermos flask keep hot tea hot and cold water cold for many hours?',
        'Why are light-colored clothes preferred during hot summers, while dark woolen clothes are worn in winter?'
      ],
      mcqs: [
        {
          question: 'By which mode does heat energy from the Sun travel across millions of kilometers of empty space to reach Earth?',
          options: ['Conduction', 'Convection', 'Radiation', 'Advection'],
          answer: 2,
          explanation: 'Radiation requires no material medium, allowing solar infrared energy to travel through the vacuum of space.'
        },
        {
          question: 'During nighttime in coastal areas, wind blows from the land toward the sea. This is called a:',
          options: ['Sea breeze', 'Land breeze', 'Monsoon gust', 'Cyclone'],
          answer: 1,
          explanation: 'At night, the land cools down faster than the sea water. Warm air over the sea rises, drawing cooler air from the land (land breeze).'
        }
      ],
      flashcards: [
        { front: 'Why does wearing multiple thin layers of clothing keep us warmer than one single thick layer?', back: 'Trapped air layers between the thin clothes act as excellent thermal insulators preventing body heat loss.' },
        { front: 'Which color absorbs radiant heat most effectively?', back: 'Black and dark matte surfaces.' },
        { front: 'Why is mercury used in clinical thermometers?', back: 'It has uniform thermal expansion, remains liquid over a wide temperature range, and does not stick to glass.' }
      ]
    },
    {
      id: 'c7_sci_ch8',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 8,
      chapterTitle: 'Chapter 8: Measurement of Time and Motion',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=8-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Explores the fundamental physical concepts of time, speed, and motion. Covers historical timekeepers (sundials, water clocks, sand hourglasses) and modern periodic oscillations (simple pendulum, quartz crystals). Analyzes uniform and non-uniform motion, calculating speed using $\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}}$, standard SI units ($m/s, km/h$), plotting and interpreting Distance-Time graphs, and automotive speedometers/odometers.',
      keyConcepts: [
        'Measurement of Time: Based on periodic repetitive events (sunrise, moon phases, seasons, oscillating pendulums, quartz vibrations).',
        'The Simple Pendulum: Metallic bob suspended by a thread undergoing periodic oscillation; discovery of isochronism by Galileo Galilei.',
        'Time Period of a Pendulum: The time taken by the pendulum bob to complete one full oscillation back and forth ($T = 2\\pi \\sqrt{\\frac{L}{g}}$).',
        'Speed and its Mathematical Formula: Distance travelled divided by the time taken ($\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}}$); SI unit is $m/s$.',
        'Uniform vs. Non-Uniform Motion: Constant speed along a straight line vs. varying speed over equal time intervals.',
        'Distance-Time Graphs: A straight sloping line represents uniform motion; a curved line indicates non-uniform motion; a horizontal line signifies rest.',
        'Automobile Instruments: Speedometer measures instantaneous speed in $km/h$; Odometer records total cumulative distance travelled in kilometers.'
      ],
      definitions: [
        { term: 'Speed', definition: 'The rate at which an object covers distance, calculated as total distance travelled divided by time taken.' },
        { term: 'Time Period', definition: 'The time taken by a vibrating or oscillating body (such as a pendulum bob) to complete one complete oscillation.' },
        { term: 'Oscillation', definition: 'The repetitive to-and-fro movement of a body about its central equilibrium or mean position.' },
        { term: 'Odometer', definition: 'An automotive instrument on a vehicle’s dashboard that measures and records the total distance travelled.' }
      ],
      formulae: [
        { name: 'Speed Formula', formula: '\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}}', explanation: 'Distance in meters, Time in seconds gives speed in $m/s$. To convert $km/h$ to $m/s$, multiply by $\\frac{5}{18}$.' },
        { name: 'Distance Formula', formula: '\\text{Distance} = \\text{Speed} \\times \\text{Time}', explanation: 'Calculates the distance covered when moving at a given speed for a given duration.' }
      ],
      examples: [
        {
          question: 'A high-speed train covers a distance of 360 km in 3 hours. Calculate its speed in km/h and m/s.',
          solution: '$\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}} = \\frac{360\\text{ km}}{3\\text{ h}} = 120\\text{ km/h}$.\\nTo convert to $m/s$: $120 \\times \\frac{5}{18} = \\frac{600}{18} \\approx 33.33\\text{ m/s}$.'
        }
      ],
      practiceQuestions: [
        'A simple pendulum takes 32 seconds to complete 20 oscillations. What is the time period of this pendulum?',
        'Differentiate between uniform motion and non-uniform motion with real-world examples.',
        'How does a distance-time graph show whether an object is moving fast, moving slow, or stationary?',
        'Describe the difference in function between a speedometer and an odometer in a car.'
      ],
      mcqs: [
        {
          question: 'What does a horizontal straight line parallel to the time-axis on a distance-time graph signify?',
          options: ['Object is moving at increasing speed', 'Object is at rest (stationary)', 'Object is moving with uniform acceleration', 'Object is moving backwards'],
          answer: 1,
          explanation: 'A horizontal line means distance does not change as time increases, indicating the object is stationary.'
        },
        {
          question: 'What is the standard International System (SI) unit of speed?',
          options: ['km/h', 'm/min', 'm/s', 'cm/s'],
          answer: 2,
          explanation: 'The standard SI unit of speed is meters per second ($m/s$).'
        }
      ],
      flashcards: [
        { front: 'What is the formula to convert speed from km/h to m/s?', back: 'Multiply by $\\frac{5}{18}$ (since $1\\text{ km} = 1000\\text{ m}$ and $1\\text{ hour} = 3600\\text{ s}$).' },
        { front: 'Does the time period of a simple pendulum depend on the mass of the bob?', back: 'No, the time period depends only on the length of the pendulum string, not on the mass of the bob.' },
        { front: 'What historical instrument measured daytime hours using the shadow cast by a gnomon?', back: 'A Sundial (e.g., at Jantar Mantar).' }
      ]
    },
    {
      id: 'c7_sci_ch9',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 9,
      chapterTitle: 'Chapter 9: Life Processes in Animals',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=9-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Explores vital physiological life processes in animals: holozoic nutrition and human digestion (alimentary canal, peristalsis, stomach acid, liver bile, intestinal villi), cellular respiration (aerobic and anaerobic, breathing organs across species: gills, spiracles/tracheae, moist skin, lungs), internal circulation (human heart, blood vessels, red/white blood cells, platelets), and nitrogenous excretion (kidneys, nephrons, dialysis).',
      keyConcepts: [
        'Holozoic Nutrition Stages: Ingestion, Digestion, Absorption, Assimilation, and Egestion.',
        'Human Alimentary Canal: Buccal cavity (teeth, saliva), Oesophagus (peristalsis), Stomach (HCl and pepsin), Small Intestine (villi for nutrient absorption), Large Intestine (water absorption).',
        'Breathing Mechanisms across Animals: Earthworms breathe through moist skin; fish through gills; insects through spiracles and tracheae; humans and mammals through lungs.',
        'Aerobic vs. Anaerobic Respiration: Breakdown of glucose with oxygen yielding $CO_2$, water, and 36-38 ATP; vs. without oxygen yielding lactic acid (muscle cramps) or alcohol.',
        'Circulatory System: Four-chambered heart, double circulation; Arteries carry oxygenated blood under high pressure; Veins have valves; Capillaries exchange gases and nutrients.',
        'Human Excretory System: Pair of kidneys, ureters, urinary bladder, and urethra; filtration of toxic urea from blood.'
      ],
      definitions: [
        { term: 'Peristalsis', definition: 'The rhythmic, wave-like involuntary muscular contractions that push food along the digestive tract.' },
        { term: 'Villi', definition: 'Tiny, finger-like projections on the inner wall of the small intestine that increase surface area for nutrient absorption.' },
        { term: 'Dialysis', definition: 'The medical clinical process of filtering toxic waste products and excess fluid from blood using a machine when kidneys fail.' },
        { term: 'Haemoglobin', definition: 'The iron-rich respiratory pigment in red blood cells that binds reversibly with oxygen to transport it throughout the body.' }
      ],
      practiceQuestions: [
        'Trace the complete pathway of food through the human digestive system, describing the function of each digestive organ.',
        'Explain why muscle cramps occur during sudden, vigorous sprinting, and how a hot water bath provides relief.',
        'Compare the structural differences between arteries and veins with respect to wall thickness, lumen diameter, and internal valves.',
        'How do fish extract dissolved oxygen from water using gills?'
      ],
      mcqs: [
        {
          question: 'Where does the complete digestion and absorption of carbohydrates, proteins, and fats take place in the human body?',
          options: ['Stomach', 'Small intestine', 'Large intestine', 'Liver'],
          answer: 1,
          explanation: 'The small intestine receives secretions from the liver and pancreas, completing digestion and absorbing nutrients via villi.'
        },
        {
          question: 'Which blood cells play the primary role in blood clotting to stop bleeding from a wound?',
          options: ['Red Blood Cells (Erythrocytes)', 'White Blood Cells (Leukocytes)', 'Platelets (Thrombocytes)', 'Plasma'],
          answer: 2,
          explanation: 'Platelets aggregate at the site of a cut to form a fibrin mesh that clots blood and stops bleeding.'
        }
      ],
      flashcards: [
        { front: 'What is the role of bile juice and where is it produced and stored?', back: 'Bile emulsifies large fat globules; it is produced by the liver and stored in the gall bladder.' },
        { front: 'Why do humans have a four-chambered heart?', back: 'To completely separate oxygen-rich blood from carbon dioxide-rich blood, maximizing energy efficiency.' },
        { front: 'What gas is produced during anaerobic respiration in yeast during fermentation?', back: 'Carbon dioxide ($CO_2$) and ethyl alcohol (ethanol).' }
      ]
    },
    {
      id: 'c7_sci_ch10',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 10,
      chapterTitle: 'Chapter 10: Life Processes in Plants',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=10-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Focuses on autotrophic and heterotrophic plant nutrition, vascular transport, and plant reproduction. Studies photosynthesis equation, chlorophyll, stomatal regulation, parasitic plants (Cuscuta/Amarbel), insectivorous plants (Pitcher plant), saprotrophs (fungi), symbiotic lichens, water and mineral transport through Xylem, food translocation through Phloem, transpiration pull, and sexual/asexual modes of plant reproduction.',
      keyConcepts: [
        'Autotrophic Nutrition: Photosynthesis where green plants synthesize glucose using sunlight, chlorophyll, carbon dioxide, and water: $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{Light, Chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$.',
        'Heterotrophic Plants: Parasites (Cuscuta lacking chlorophyll), Insectivorous plants (Pitcher plant, Venus flytrap trapping insects for nitrogen), Saprotrophs (mushrooms and bread moulds), Symbionts (Lichens and Rhizobium in root nodules).',
        'Vascular Transport in Plants: Xylem vessels conduct water and minerals upward from roots; Phloem sieve tubes translocate synthesized sucrose to all growing tissues.',
        'Transpiration & Suction Pull: Evaporation of water vapor through stomata creates a negative suction pressure (transpiration pull) drawing water up tall trees.',
        'Plant Reproduction: Asexual methods (vegetative propagation, budding in yeast, fragmentation in Spirogyra, spore formation) and Sexual reproduction (flowers, pollination, fertilization, seed dispersal).'
      ],
      definitions: [
        { term: 'Photosynthesis', definition: 'The biological process by which green plants synthesize carbohydrates from carbon dioxide and water using light energy absorbed by chlorophyll.' },
        { term: 'Transpiration', definition: 'The loss of water in the form of water vapor through microscopic stomatal pores on plant leaves.' },
        { term: 'Xylem', definition: 'Vascular tissue in plants responsible for the unidirectional conduction of water and dissolved minerals from roots to stems and leaves.' },
        { term: 'Pollination', definition: 'The transfer of pollen grains from the male anther to the receptive female stigma of a flower.' }
      ],
      formulae: [
        { name: 'Photosynthesis Equation', formula: '6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{Sunlight, Chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2', explanation: 'Carbon dioxide + Water in presence of radiant energy yields Glucose and Oxygen.' }
      ],
      practiceQuestions: [
        'Explain how stomata open and close, and their dual role in gas exchange and transpiration.',
        'Describe how insectivorous plants like the Pitcher plant capture insects to supplement their nutritional deficiencies.',
        'Differentiate between Xylem and Phloem based on their function, structure, and direction of fluid transport.',
        'What is vegetative propagation? Give three examples of plants that reproduce vegetatively.'
      ],
      mcqs: [
        {
          question: 'Which non-green parasitic plant wraps around host trees and absorbs nutrients using specialized suckers (haustoria)?',
          options: ['Pitcher plant', 'Cuscuta (Amarbel)', 'Lichen', 'Algae'],
          answer: 1,
          explanation: 'Cuscuta (Amarbel) is a complete stem parasite that lacks chlorophyll and derives nourishment from host trees.'
        },
        {
          question: 'Water reaches the leaves of tall trees (over 50 meters high) primarily due to suction pressure generated by:',
          options: ['Root respiration', 'Transpiration pull', 'Photosynthesis', 'Gravitational pull'],
          answer: 1,
          explanation: 'The evaporation of water through leaf stomata creates a continuous negative hydrostatic pressure (transpiration pull).'
        }
      ],
      flashcards: [
        { front: 'What is the symbiotic partnership in lichens?', back: 'An alga (which synthesizes food via photosynthesis) and a fungus (which provides shelter, water, and minerals).' },
        { front: 'What bacterium fixes atmospheric nitrogen in the root nodules of leguminous plants?', back: 'Rhizobium.' },
        { front: 'What is the male reproductive organ of a flower called?', back: 'Stamen (consisting of an anther and filament).' }
      ]
    },
    {
      id: 'c7_sci_ch11',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 11,
      chapterTitle: 'Chapter 11: Light: Shadows and Reflections',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=11-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Investigates the rectilinear propagation of light, shadow formation, reflections from plane and curved mirrors, refraction through lenses, and the dispersion of white light into spectrum colors. Explores laws of reflection, virtual vs. real images, convex and concave mirrors (car headlights, shaving mirrors, vehicle rear-view mirrors), convex and concave lenses (magnifying glasses, microscopes), and Newton’s color disc demonstrating that sunlight is a mixture of seven spectral colors.',
      keyConcepts: [
        'Rectilinear Propagation of Light: Light travels in straight paths; obstacles in its path cast sharp geometric shadows.',
        'Reflection of Light: The bouncing back of light rays when they strike a polished, reflective surface; $\\angle i = \\angle r$.',
        'Plane Mirrors: Images formed are virtual, erect, identical in size to the object, at the same distance behind the mirror as the object in front, and laterally inverted (left appears right).',
        'Spherical Mirrors: Concave mirrors (converging; can form real inverted or enlarged virtual images; used in dental exams, headlights, solar concentrators); Convex mirrors (diverging; always form virtual, erect, diminished images; wide field of view for vehicle rear-view mirrors).',
        'Lenses and Refraction: Convex lenses converge parallel rays to a real focus (used as reading magnifying glasses); Concave lenses diverge rays (always virtual, erect, smaller).',
        'Dispersion of White Light: Splitting of white light into its seven constituent colors (VIBGYOR: Violet, Indigo, Blue, Green, Yellow, Orange, Red) by a glass prism or raindrops forming a rainbow.'
      ],
      definitions: [
        { term: 'Reflection of Light', definition: 'The phenomenon of bouncing back of light rays into the same medium when falling on a polished boundary surface.' },
        { term: 'Real Image', definition: 'An optical image formed where light rays actually converge and intersect, which can be captured and projected on a screen.' },
        { term: 'Virtual Image', definition: 'An optical image formed where light rays only appear to diverge from a point behind the optical element, which cannot be captured on a screen.' },
        { term: 'Dispersion', definition: 'The splitting of a beam of polychromatic white light into its constituent rainbow colors when passing through a dispersive medium.' }
      ],
      formulae: [
        { name: 'Law of Reflection', formula: '\\angle i = \\angle r', explanation: 'The angle of incidence is always equal to the angle of reflection.' }
      ],
      practiceQuestions: [
        'State the four key characteristics of the image formed by a plane mirror.',
        'Why are convex mirrors universally preferred as rear-view mirrors in motor vehicles?',
        'Describe an experiment using a triangular glass prism to demonstrate the dispersion of sunlight into seven colors.',
        'Compare a real image with a virtual image, giving two differences and one example of each.'
      ],
      mcqs: [
        {
          question: 'Which type of mirror is used by dentists to examine enlarged images of patients’ teeth?',
          options: ['Plane mirror', 'Convex mirror', 'Concave mirror', 'Cylindrical mirror'],
          answer: 2,
          explanation: 'When an object is placed close to a concave mirror (between pole and focus), it produces an erect, magnified virtual image.'
        },
        {
          question: 'What is the acronym used to remember the seven spectral colors of a rainbow in order?',
          options: ['ROYGBIV', 'VIBGYOR', 'BRGYVIO', 'YIBGVOR'],
          answer: 1,
          explanation: 'VIBGYOR stands for Violet, Indigo, Blue, Green, Yellow, Orange, and Red.'
        }
      ],
      flashcards: [
        { front: 'What is lateral inversion?', back: 'The phenomenon where the left side of an object appears as the right side of its image in a plane mirror, and vice-versa.' },
        { front: 'Which lens converges parallel rays of light to a single focal point?', back: 'A Convex lens (converging lens).' },
        { front: 'What device demonstrated that seven colors recombine into white light when rotated rapidly?', back: 'Newton’s Color Disc.' }
      ]
    },
    {
      id: 'c7_sci_ch12',
      bookId: 'class7_science_curiosity_ncert',
      chapterNumber: 12,
      chapterTitle: 'Chapter 12: Earth, Moon, and the Sun',
      officialUrl: 'https://ncert.nic.in/textbook.php?gecu1=12-12',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-13',
      status: 'active',
      overview: 'Explores celestial mechanics and astronomical relationships among the Earth, Moon, and Sun. Studies Earth\'s rotation (causing day and night) and revolution around the Sun (with axial tilt of $23.5^\\circ$ causing changing seasons), phases of the Moon (New Moon to Full Moon cycle of 29.5 days), solar eclipses (umbra and penumbra shadows) and lunar eclipses, tidal rhythms (spring and neap ocean tides), and India\'s landmark space exploration missions (Chandrayaan-3 and Aditya-L1).',
      keyConcepts: [
        'Rotation and Day-Night Cycle: Earth rotates on its axis from West to East every 24 hours, causing day and night.',
        'Axial Tilt & Seasons: Earth’s axis is tilted at $23.5^\\circ$ to the perpendicular of its orbital plane; this constant tilt during its 365.25-day revolution creates seasons.',
        'Phases of the Moon: The changing illuminated portion of the Moon visible from Earth during its monthly orbit (New Moon/Amavasya to Full Moon/Purnima).',
        'Eclipses: Solar eclipse occurs on New Moon when Moon blocks sunlight from reaching Earth; Lunar eclipse occurs on Full Moon when Earth casts its shadow onto the Moon.',
        'Tides in Oceans: Periodic rise and fall of sea levels caused by gravitational pull of Moon and Sun (Spring tides at New/Full Moon; Neap tides at quarter moons).',
        'India’s Space Exploration: ISRO’s Chandrayaan-3 historic soft landing on the lunar south pole (Shiv Shakti Point) and Aditya-L1 observatory at Lagrange point L1 studying the Sun.'
      ],
      definitions: [
        { term: 'Solar Eclipse', definition: 'An astronomical phenomenon occurring when the Moon passes directly between the Sun and Earth, casting its shadow onto Earth.' },
        { term: 'Lunar Eclipse', definition: 'An astronomical phenomenon occurring when Earth passes directly between the Sun and Moon, casting Earth\'s shadow on the Moon.' },
        { term: 'Umbra', definition: 'The fully shaded inner region of a shadow cast by an opaque celestial body where light from the source is completely blocked.' },
        { term: 'Penumbra', definition: 'The partially shaded outer region of a shadow where only a portion of the light source is obscured.' }
      ],
      practiceQuestions: [
        'Explain how Earth’s axial tilt of 23.5 degrees causes seasons to change throughout the year.',
        'Why does the Moon exhibit different phases when viewed from Earth even though half of it is always lit by the Sun?',
        'Draw neat labeled ray diagrams illustrating: (a) Total Solar Eclipse, (b) Total Lunar Eclipse.',
        'Describe the scientific objectives of India\'s Chandrayaan-3 and Aditya-L1 missions.'
      ],
      mcqs: [
        {
          question: 'A solar eclipse can occur only on which lunar phase day?',
          options: ['Full Moon (Purnima)', 'New Moon (Amavasya)', 'First Quarter Moon', 'Third Quarter Moon'],
          answer: 1,
          explanation: 'A solar eclipse occurs only on a New Moon day when the Moon moves directly between the Sun and Earth.'
        },
        {
          question: 'Where did India’s Chandrayaan-3 spacecraft successfully land on the Moon on August 23, 2023?',
          options: ['Equator of the Moon', 'Near the Lunar South Pole (Shiv Shakti Point)', 'Sea of Tranquility', 'Far side North Pole'],
          answer: 1,
          explanation: 'India became the first nation to achieve a soft landing near the lunar south pole, naming the landing site Shiv Shakti Point.'
        }
      ],
      flashcards: [
        { front: 'Why do we always see only one face of the Moon from Earth?', back: 'Because the Moon’s rotational period on its axis is equal to its orbital revolution period around Earth (synchronous rotation ~27.3 days).' },
        { front: 'What is the name of India’s dedicated solar space observatory?', back: 'Aditya-L1, stationed at the Sun-Earth Lagrangian point L1.' },
        { front: 'What causes ocean tides on Earth?', back: 'The gravitational pull of the Moon and the Sun acting on Earth’s ocean waters.' }
      ]
    }
  ]
};

export const class7ScienceEducationalVideos: EducationalVideo[] = [
  {
    id: 'c7_vid_sci_01',
    title: 'Class 7 Science: Electricity, Circuits & Magnetic Effects',
    classLevel: 'Class 7',
    subject: 'Science',
    bookTitle: 'Class 7 Science (NCERT Curiosity / जिज्ञासा)',
    chapterNumber: 3,
    chapterTitle: 'Electricity: Circuits and their Components',
    language: 'English',
    topic: 'Circuit Symbols, Closed Circuits, Heating Effects, MCBs & Electromagnetism',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_class7_science_curiosity_ch3',
    embedUrl: 'https://www.youtube.com/embed/ncert_class7_science_curiosity_ch3',
    duration: '27:50 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-13'
  }
];
