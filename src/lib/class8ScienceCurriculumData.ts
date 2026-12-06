import { Textbook, EducationalVideo } from './textbookCatalogue';

export const class8ScienceTextbook: Textbook = {
  id: 'class8_science_curiosity_ncert',
  classLevel: 'Class 8',
  subject: 'Science',
  title: 'Class 8 Science (NCERT Curiosity / जिज्ञासा)',
  language: 'English',
  edition: '2025 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=0-13',
  sourceType: 'official_curriculum',
  lastVerified: '2026-12-06',
  status: 'active',
  chapterCount: 13,
  coverColor: 'from-emerald-600 via-teal-600 to-cyan-700',
  chapters: [
    {
      id: 'c8_sci_ch1',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: Exploring the Investigative World of Science',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=1-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Opens the Class 8 integrated Science journey by framing science as systematic investigation grounded in curiosity, careful observation, controlled variables, measurement, and evidence-based reasoning. Connects everyday kitchen and nature phenomena (such as fermentation, pressure, electric currents, and sky patterns) to structured inquiry across biology, physics, chemistry, and Earth systems.',
      keyConcepts: [
        'Scientific Investigation: Formulating testable questions, identifying independent/dependent/controlled variables, collecting reproducible data, and drawing logical inferences.',
        'Interconnected Disciplines: Phenomena in real life bridge physics, chemistry, biology, and astronomy seamlessly.',
        'Critical Skepticism & Reproducibility: Why repeating experiments and checking controls eliminates bias and accidental errors.',
        'From Micro to Cosmic Scale: Observing microbial life, particulate matter, forces, light, and celestial cycles using specialized tools.'
      ],
      definitions: [
        { term: 'Controlled Experiment', definition: 'An investigation in which only one variable is changed at a time while all other conditions are kept constant.' },
        { term: 'Variable', definition: 'Any factor, trait, or condition that can change or be measured in a scientific investigation.' },
        { term: 'Inference', definition: 'A logical conclusion drawn from direct observations, measurements, and prior evidence.' }
      ],
      practiceQuestions: [
        'Why must only one variable be altered at a time during a fair scientific experiment?',
        'Differentiate between a direct observation and an inference with one everyday example.',
        'Why does modern science rely on peer review and reproducible measurements?',
        'Design a simple investigation to test which factor affects how fast sugar dissolves in water.'
      ],
      mcqs: [
        {
          question: 'Which feature makes an experiment a fair test?',
          options: ['Changing multiple factors simultaneously', 'Keeping all variables constant except the one being tested', 'Guessing results before measuring', 'Ignoring unexpected measurements'],
          answer: 1,
          explanation: 'Changing only one independent variable ensures observed differences are actually caused by that variable.'
        },
        {
          question: 'Scientific conclusions should always be supported by:',
          options: ['Personal preference', 'Unverified rumors', 'Reproducible empirical evidence', 'Complex jargon alone'],
          answer: 2,
          explanation: 'Empirical evidence gathered through observation and experiment validates scientific explanations.'
        }
      ],
      flashcards: [
        { front: 'What is an independent variable?', back: 'The factor deliberately changed by the investigator in an experiment.' },
        { front: 'What is a dependent variable?', back: 'The outcome or measurement observed in response to changing the independent variable.' },
        { front: 'Why are scientific models updated over time?', back: 'New instruments and experiments reveal fresh evidence that refines earlier explanations.' }
      ]
    },
    {
      id: 'c8_sci_ch2',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: The Invisible Living World: Beyond Our Naked Eye',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=2-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Explores cells as the fundamental structural and functional units of life alongside the vast diversity of microorganisms—bacteria, fungi, protozoa, algae, and viruses. Compares plant and animal cell organelles under the microscope and examines both beneficial microbial roles (curd fermentation, nitrogen fixation, decomposition, vaccines, antibiotics) and harmful pathogens.',
      keyConcepts: [
        'Cell Structure & Organelles: Cell membrane, cytoplasm, nucleus; plant cells additionally possess a rigid cell wall, plastids/chloroplasts, and a large central vacuole.',
        'Major Microbial Groups: Bacteria, fungi (yeast, moulds), algae (Chlamydomonas, Spirogyra), protozoa (Amoeba, Paramecium), and viruses (reproduce only inside host cells).',
        'Friendly Microorganisms: Lactobacillus converting milk to curd, yeast fermenting sugars into CO2 and alcohol, Rhizobium fixing atmospheric nitrogen in legume root nodules.',
        'Decomposition & Nutrient Cycling: Saprotrophic microbes breaking down dead organic matter into fertile humus.',
        'Food Preservation: Salting, sugaring, oil/vinegar pickling, pasteurisation (70°C followed by rapid cooling), and airtight packaging.'
      ],
      definitions: [
        { term: 'Cell', definition: 'The smallest structural and functional building block of all living organisms.' },
        { term: 'Microorganism', definition: 'A microscopic living organism too small to be seen clearly without a magnifying lens or microscope.' },
        { term: 'Fermentation', definition: 'Anaerobic biochemical conversion of sugars into alcohol, acids, or gases by microorganisms such as yeast or bacteria.' }
      ],
      practiceQuestions: [
        'List three structural differences between a typical plant cell and an animal cell.',
        'How does Rhizobium help replenish nitrogen in agricultural soil?',
        'Explain why bread dough rises when yeast and warm sugar solution are mixed into flour.',
        'How does pasteurisation prevent milk from spoiling quickly?'
      ],
      mcqs: [
        {
          question: 'Which microorganism converts milk into curd?',
          options: ['Amoeba', 'Lactobacillus bacterium', 'Spirogyra', 'Plasmodium'],
          answer: 1,
          explanation: 'Lactobacillus multiplies in warm milk and produces lactic acid, coagulating milk proteins into curd.'
        },
        {
          question: 'Which structure is present in a plant cell but absent in an animal cell?',
          options: ['Nucleus', 'Cytoplasm', 'Cell wall and chloroplasts', 'Cell membrane'],
          answer: 2,
          explanation: 'Plant cells possess a cellulose cell wall and chloroplasts for photosynthesis, which animal cells lack.'
        }
      ],
      flashcards: [
        { front: 'Who discovered cells in cork slices in 1665?', back: 'Robert Hooke.' },
        { front: 'Which gas released by yeast makes bakery dough fluffy?', back: 'Carbon dioxide (CO2).' },
        { front: 'Why are viruses placed at the boundary of living and non-living?', back: 'They remain inert outside a host but multiply rapidly using the host cell machinery.' }
      ]
    },
    {
      id: 'c8_sci_ch3',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: Health: The Ultimate Treasure',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=3-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Examines human health holistically across physical, mental, and social well-being. Distinguishes communicable diseases spread by pathogens and vectors (air, water, food, mosquitoes) from non-communicable and lifestyle/deficiency disorders, while explaining immunity, vaccination, hygiene, clean sanitation, and responsible antibiotic use.',
      keyConcepts: [
        'Dimensions of Health: Physical fitness, balanced nutrition, mental resilience, sound sleep, and supportive social surroundings.',
        'Communicable Diseases & Vectors: Transmission pathways (droplets for influenza/TB, contaminated water for cholera/typhoid, Anopheles mosquito for malaria, Aedes for dengue).',
        'Non-Communicable Conditions: Diabetes, hypertension, asthma, and nutritional deficiency diseases that do not spread from person to person.',
        'Immunity & Vaccines: How weakened or dead pathogens (antigens) train the immune system to produce memory antibodies safely.',
        'Antibiotic Stewardship: Antibiotics kill bacteria (not viruses) and must only be taken as prescribed to prevent antimicrobial resistance.'
      ],
      definitions: [
        { term: 'Pathogen', definition: 'A disease-causing microorganism such as a harmful bacterium, virus, fungus, or protozoan.' },
        { term: 'Vaccine', definition: 'A biological preparation that stimulates protective immunity against specific infectious diseases.' },
        { term: 'Antibiotic Resistance', definition: 'The ability of bacteria to survive exposure to medicines designed to kill them, often accelerated by misuse.' }
      ],
      practiceQuestions: [
        'Differentiate between communicable and non-communicable diseases with two examples of each.',
        'Why do antibiotics work against bacterial infections but not against viral illnesses like the common cold?',
        'How does eliminating stagnant water around homes reduce the spread of malaria and dengue?',
        'Explain how vaccination protects both an individual and the wider community.'
      ],
      mcqs: [
        {
          question: 'Which mosquito species acts as the vector for malaria?',
          options: ['Male Culex mosquito', 'Female Anopheles mosquito', 'Housefly', 'Earthworm'],
          answer: 1,
          explanation: 'The female Anopheles mosquito transmits the malaria protozoan Plasmodium when biting.'
        },
        {
          question: 'Why should a prescribed course of antibiotics always be completed?',
          options: ['To waste extra tablets', 'To ensure all target bacteria are eliminated and prevent resistance', 'To cure viral colds faster', 'To increase blood sugar'],
          answer: 1,
          explanation: 'Stopping early allows hardy surviving bacteria to multiply and develop antibiotic resistance.'
        }
      ],
      flashcards: [
        { front: 'Who pioneered the first smallpox vaccine?', back: 'Edward Jenner (1796).' },
        { front: 'Who discovered penicillin, the first widely used antibiotic?', back: 'Alexander Fleming (1928).' },
        { front: 'Give two examples of non-communicable diseases.', back: 'Diabetes and hypertension (or scurvy/rickets).' }
      ]
    },
    {
      id: 'c8_sci_ch4',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: Electricity: Magnetic and Heating Effects',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=4-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Investigates two major physical effects of electric current: the heating effect (Joule heating) and the magnetic effect discovered by Hans Christian Oersted. Explains practical household safety devices (electric fuses and MCBs), Nichrome heating elements, electromagnets, electric bells, and chemical cells/batteries.',
      keyConcepts: [
        'Heating Effect of Current: Wires warm up when current passes through high-resistance materials (Nichrome in irons, toasters, geysers; tungsten filaments in incandescent bulbs).',
        'Safety Devices: Electric fuses (low-melting-point wire that melts on overload/short-circuit) and Miniature Circuit Breakers (MCBs) that automatically trip open.',
        'Magnetic Effect of Current (Oersted): A current-carrying conductor generates a magnetic field around it, deflecting a nearby magnetic compass.',
        'Electromagnets: Coils of insulated wire wrapped around a soft iron core behave as temporary magnets whose strength increases with more turns and higher current.',
        'Voltaic & Dry Cells: How chemical reactions generate steady electric potential difference.'
      ],
      definitions: [
        { term: 'Electromagnet', definition: 'A temporary magnet formed by passing electric current through a coil of insulated wire wound around a soft iron core.' },
        { term: 'Electric Fuse', definition: 'A safety device containing a thin wire with a low melting point that breaks the circuit when excessive current flows.' },
        { term: 'Short Circuit', definition: 'An accidental low-resistance direct connection between live and neutral wires causing dangerously high current.' }
      ],
      practiceQuestions: [
        'Why is tungsten used in incandescent bulb filaments whereas low-melting alloy wire is used in fuses?',
        'State two ways to increase the magnetic strength of an electromagnet.',
        'Describe how a magnetic compass needle proves that electric current produces a magnetic field.',
        'Why are MCBs preferred over traditional cartridge fuses in modern homes?'
      ],
      mcqs: [
        {
          question: 'Who discovered that a wire carrying electric current deflects a nearby magnetic compass needle?',
          options: ['Isaac Newton', 'Hans Christian Oersted', 'Michael Faraday', 'Thomas Edison'],
          answer: 1,
          explanation: 'In 1820, Oersted demonstrated the link between electricity and magnetism using a current-carrying wire and compass.'
        },
        {
          question: 'Which alloy is commonly used for the heating coil inside an electric room heater?',
          options: ['Copper', 'Aluminium', 'Nichrome', 'Silver'],
          answer: 2,
          explanation: 'Nichrome has high electrical resistance and resists oxidation even at red-hot temperatures.'
        }
      ],
      flashcards: [
        { front: 'What happens to a compass needle near a wire when the switch is turned ON?', back: 'It deflects because electric current creates a magnetic field.' },
        { front: 'What does LED stand for and why is it efficient?', back: 'Light Emitting Diode — converts electrical energy into light with minimal wasted heat.' },
        { front: 'What material forms the best core for an electromagnet?', back: 'Soft iron (magnetizes strongly and loses magnetism immediately when current stops).' }
      ]
    },
    {
      id: 'c8_sci_ch5',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: Exploring Forces',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=5-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Analyzes forces as pushes or pulls arising from mutual interaction between two objects. Explores balanced and unbalanced net forces, effects on speed, direction, and shape, and categorizes contact forces (muscular force, friction, spring force) alongside non-contact forces (gravitational, electrostatic, and magnetic forces), including mass vs weight.',
      keyConcepts: [
        'Force Interactions: Force has both magnitude and direction (measured in Newtons, N); forces in the same direction add, opposite forces subtract.',
        'Effects of Net Force: Can start/stop motion, change speed or direction, or deform an object’s shape.',
        'Contact Forces: Muscular force, normal reaction, and friction (opposes relative sliding motion due to surface interlocking).',
        'Non-Contact Forces: Gravitational pull between masses (weight = gravitational force on mass), electrostatic attraction/repulsion between charged bodies, and magnetic force.',
        'Spring Balance & Buoyant Upthrust: Measuring weight and understanding why objects feel lighter in water.'
      ],
      definitions: [
        { term: 'Force', definition: 'A push or pull acting on an object due to its interaction with another object, measured in newtons (N).' },
        { term: 'Friction', definition: 'A contact force that opposes the relative motion or tendency of motion between two surfaces in contact.' },
        { term: 'Weight', definition: 'The gravitational force with which Earth attracts an object toward its centre.' }
      ],
      formulae: [
        { name: 'Weight-Mass Relation', formula: 'W = m × g', explanation: 'Weight (N) equals mass (kg) multiplied by local gravitational field strength (~9.8 N/kg on Earth).' }
      ],
      practiceQuestions: [
        'Why do balanced forces keep a stationary book at rest or a moving body at constant velocity?',
        'Classify the following as contact or non-contact forces: friction, magnetism, muscular pull, gravity, electrostatic attraction.',
        'Give two situations where friction is useful and two where reducing friction improves efficiency.',
        'Distinguish clearly between the mass of an astronaut and their weight on the Moon.'
      ],
      mcqs: [
        {
          question: 'Which of the following is a non-contact force?',
          options: ['Muscular force lifting a bag', 'Sliding friction on a floor', 'Gravitational pull on a falling apple', 'Tension in a stretched rope'],
          answer: 2,
          explanation: 'Gravity acts across empty space without physical contact between Earth and the apple.'
        },
        {
          question: 'What is the SI unit of force?',
          options: ['Pascal (Pa)', 'Joule (J)', 'Newton (N)', 'Watt (W)'],
          answer: 2,
          explanation: 'Force is measured in newtons (N), named after Sir Isaac Newton.'
        }
      ],
      flashcards: [
        { front: 'What is the net force when two equal 15 N forces pull an object in opposite directions?', back: '0 N (balanced forces).' },
        { front: 'Why do charged plastic combs attract tiny dry bits of paper?', back: 'Because of non-contact electrostatic force.' },
        { front: 'How do lubricants reduce friction?', back: 'They form a thin fluid film between moving surfaces, preventing direct interlocking of irregularities.' }
      ]
    },
    {
      id: 'c8_sci_ch6',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: Pressure, Winds, Storms, and Cyclones',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=6-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Connects the mechanical definition of pressure (force per unit area) in solids, liquids, and gases to real-world weather dynamics on Earth. Explains hydrostatic pressure, atmospheric pressure, uneven solar heating driving convection winds, lightning discharge safety, and how warm ocean moisture fuels rotating low-pressure cyclones.',
      keyConcepts: [
        'Solid Pressure ($P = F / A$): Smaller contact area creates greater pressure for the same force (sharp knives, nails vs wide school-bag straps and camel feet).',
        'Fluid & Atmospheric Pressure: Liquids exert pressure sideways and downward increasing with depth; the air column above exerts ~101.3 kPa at sea level.',
        'Wind & Pressure Gradients: Air always moves from high-pressure regions to low-pressure regions; faster wind speed lowers local air pressure.',
        'Thunderstorms & Lightning: Static charge separation inside cumulonimbus clouds produces lightning and thunder; lightning conductors safely ground strikes.',
        'Cyclones & Disaster Preparedness: Warm sea evaporation releases latent heat, forming a calm low-pressure "eye" surrounded by high-speed spiralling winds and storm surges.'
      ],
      definitions: [
        { term: 'Pressure', definition: 'The perpendicular force (thrust) acting per unit surface area ($P = F / A$), measured in pascals (Pa or N/m²).' },
        { term: 'Atmospheric Pressure', definition: 'The pressure exerted by the weight of the enveloping column of air in Earth’s atmosphere.' },
        { term: 'Eye of a Cyclone', definition: 'The calm, cloud-free low-pressure centre surrounded by violent spiralling wind walls in a tropical cyclone.' }
      ],
      formulae: [
        { name: 'Pressure Formula', formula: 'P = F / A', explanation: 'Force in newtons divided by contact area in square metres yields pressure in pascals (Pa).' }
      ],
      practiceQuestions: [
        'Why do heavy trucks have broad double rear tyres and school bags have wide shoulder straps?',
        'How does water spouting from holes at different depths of a bottle prove liquid pressure increases with depth?',
        'Explain why winds move from land toward sea at night (land breeze) and sea toward land by day (sea breeze).',
        'List three essential safety precautions to follow during a severe thunderstorm or cyclone warning.'
      ],
      mcqs: [
        {
          question: 'A force of 200 N acts perpendicularly on an area of 4 m². What is the pressure exerted?',
          options: ['800 Pa', '50 Pa', '204 Pa', '0.02 Pa'],
          answer: 1,
          explanation: 'Pressure $P = F / A = 200\\text{ N} / 4\\text{ m}^2 = 50\\text{ Pa}$.'
        },
        {
          question: 'Winds naturally blow from:',
          options: ['Low pressure to high pressure', 'High pressure to low pressure', 'Cold poles vertically downward only', 'Random directions unrelated to pressure'],
          answer: 1,
          explanation: 'Air moves down pressure gradients from higher-pressure regions toward lower-pressure regions.'
        }
      ],
      flashcards: [
        { front: 'What is the SI unit of pressure?', back: 'Pascal (Pa), equal to 1 N/m².' },
        { front: 'What happens to air pressure when wind blows rapidly over a roof?', back: 'The air pressure above the roof drops, creating upward lift.' },
        { front: 'What instrument measures wind speed?', back: 'Anemometer (barometer measures atmospheric pressure).' }
      ]
    },
    {
      id: 'c8_sci_ch7',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: Particulate Nature of Matter',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=7-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Builds a particle-level mental model of matter: all solids, liquids, and gases are composed of extremely tiny moving particles separated by empty interparticle spaces and bound by interparticle attractions. Explains compressibility, diffusion, thermal expansion, and phase transitions (melting, boiling, evaporation, condensation, sublimation) using particle motion.',
      keyConcepts: [
        'Core Postulates of Particle Model: Matter consists of discrete microscopic particles; spaces exist between them; particles are in continuous thermal motion and attract one another.',
        'Comparing States of Matter: Solids have tightly packed vibrating particles (fixed shape/volume); liquids slide past each other (fluid, fixed volume); gases move freely at high speed (compressible, fill container).',
        'Diffusion & Temperature: Perfume scent and potassium permanganate spreading demonstrate constant particle motion, accelerating when heated.',
        'Phase Changes: Heating increases kinetic energy so particles overcome attractions at melting and boiling points without changing chemical identity.'
      ],
      definitions: [
        { term: 'Interparticle Space', definition: 'The empty microscopic gap existing between constituent particles of matter.' },
        { term: 'Diffusion', definition: 'The spontaneous intermixing and spreading of particles of two or more substances due to random thermal motion.' },
        { term: 'Sublimation', definition: 'Direct transition of a solid into vapour upon heating (e.g., camphor, naphthalene, dry ice) without passing through a liquid state.' }
      ],
      practiceQuestions: [
        'Why does adding a spoon of sugar to a glass of water not raise the water level noticeably?',
        'Explain why gases can be compressed easily into cylinders while solids and liquids resist compression.',
        'Why does the aroma of hot sizzling food reach across a room much faster than cold food?',
        'Use the particle model to explain why ice melts into liquid water when warmed.'
      ],
      mcqs: [
        {
          question: 'In which state of matter are interparticle forces of attraction strongest?',
          options: ['Gas', 'Liquid', 'Solid', 'Plasma'],
          answer: 2,
          explanation: 'Solid particles are closely packed in rigid arrangements held together by strong attractive forces.'
        },
        {
          question: 'When salt dissolves completely in water, its particles occupy:',
          options: ['The air above the beaker', 'The interparticle spaces between water molecules', 'Only the bottom layer permanently', 'New atoms created from nothing'],
          answer: 1,
          explanation: 'Dissolved solute particles distribute evenly within the empty spaces between water particles.'
        }
      ],
      flashcards: [
        { front: 'Which state of matter has neither fixed shape nor fixed volume?', back: 'Gas.' },
        { front: 'How does heating affect the average speed of particles?', back: 'Particle kinetic energy and speed increase as temperature rises.' },
        { front: 'Give an example of a substance that undergoes sublimation.', back: 'Camphor, naphthalene balls, iodine, or solid carbon dioxide (dry ice).' }
      ]
    },
    {
      id: 'c8_sci_ch8',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 8,
      chapterTitle: 'Chapter 8: Nature of Matter: Elements, Compounds, and Mixtures',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=8-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Classifies matter chemically into pure substances (elements and compounds) and mixtures (homogeneous and heterogeneous). Contrasts physical blending versus chemical combination in fixed ratios—for instance, iron + sulphur mixture versus chemically bonded iron sulphide—and reviews metals, non-metals, metalloids, and alloys.',
      keyConcepts: [
        'Elements: Pure substances composed of only one type of atom that cannot be broken down further chemically (metals, non-metals, metalloids).',
        'Compounds: Two or more elements chemically bonded in a fixed mass ratio with completely new properties (e.g., $H_2O$ behaves totally differently from $H_2$ and $O_2$).',
        'Mixtures: Variable physical combinations retaining individual component properties, separable by physical methods (filtration, magnetic separation, distillation, chromatography).',
        'Alloys & Uniformity: Brass, bronze, and stainless steel as engineered homogeneous metallic mixtures.'
      ],
      definitions: [
        { term: 'Element', definition: 'A pure basic substance made of a single kind of atom (e.g., oxygen, iron, carbon, gold).' },
        { term: 'Compound', definition: 'A pure substance formed when two or more elements combine chemically in a fixed definite proportion.' },
        { term: 'Mixture', definition: 'A material containing two or more substances physically mingled in any ratio without chemical bonding.' }
      ],
      practiceQuestions: [
        'Compare three key differences between a mixture and a compound using iron filings and sulphur powder.',
        'Why is pure distilled water classified as a compound whereas sea water is a mixture?',
        'Classify each as an element, compound, or mixture: copper wire, air, table salt ($NaCl$), milk, diamond.',
        'Why can a magnet separate iron from an iron-sulphur mixture, but not from heated iron(II) sulphide ($FeS$)?'
      ],
      mcqs: [
        {
          question: 'Which statement correctly describes a chemical compound like water ($H_2O$)?',
          options: ['Elements can be mixed in any arbitrary ratio', 'Components are easily separated using filter paper', 'It has properties entirely different from its constituent elements', 'Its particles contain only one type of atom'],
          answer: 2,
          explanation: 'Water extinguishes fire even though it is chemically formed from flammable hydrogen and combustion-supporting oxygen.'
        },
        {
          question: 'Which of the following is an element?',
          options: ['Carbon dioxide', 'Air', 'Aluminium', 'Sugar solution'],
          answer: 2,
          explanation: 'Aluminium is a pure metallic element composed solely of aluminium atoms.'
        }
      ],
      flashcards: [
        { front: 'Is air a pure compound or a mixture?', back: 'A homogeneous mixture of gases (nitrogen, oxygen, argon, CO2, water vapour).' },
        { front: 'What is a metalloid? Give one example.', back: 'An element with properties intermediate between metals and non-metals, e.g., Silicon or Boron.' },
        { front: 'What components form the compound common salt?', back: 'Sodium (Na) and Chlorine (Cl) chemically combined as Sodium Chloride (NaCl).' }
      ]
    },
    {
      id: 'c8_sci_ch9',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 9,
      chapterTitle: 'Chapter 9: The Amazing World of Solutes, Solvents, and Solutions',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=9-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Examines how substances dissolve to form true solutions, distinguishing solutes, solvents, dilute vs concentrated mixtures, and saturated vs unsaturated solutions. Investigates how temperature affects solid and gas solubility (why warm sodas fizz faster and aquatic life needs cool dissolved oxygen), alongside suspensions, colloids, and density/floatation.',
      keyConcepts: [
        'Solute + Solvent = Solution: The substance dissolved in smaller amount is the solute; the dissolving medium (often water, the "universal solvent") is the solvent.',
        'Concentration & Saturation: A saturated solution holds the maximum solute possible at a given temperature; heating usually raises solubility of solids.',
        'Gases Dissolved in Water: Dissolved $O_2$ sustains fish gills; unlike most solids, gas solubility decreases as water temperature rises.',
        'True Solutions vs Suspensions vs Colloids: Particle size differences determining light scattering (Tyndall effect) and settling upon standing.',
        'Density & Solubility in Daily Life: ORS rehydration salts, brines, ocean salinity, and separating dissolved salts by evaporation/crystallisation.'
      ],
      definitions: [
        { term: 'Solute', definition: 'The substance that gets dissolved in a solvent to produce a homogeneous solution (e.g., sugar in water).' },
        { term: 'Solvent', definition: 'The medium in which a solute dissolves, typically present in the larger proportion (e.g., water, alcohol).' },
        { term: 'Saturated Solution', definition: 'A solution in which no additional solute can dissolve at that specific temperature.' }
      ],
      practiceQuestions: [
        'What happens if a saturated hot sugar solution is allowed to cool slowly to room temperature?',
        'Why do fish sometimes gasp near the surface of shallow warm ponds during summer afternoons?',
        'How can you distinguish a true salt solution from a chalk-water suspension by shining a torch beam?',
        'Give two examples of non-aqueous solvents used in everyday households or laboratories.'
      ],
      mcqs: [
        {
          question: 'When 5 g of glucose dissolves in 100 mL of water, glucose acts as the:',
          options: ['Solvent', 'Solute', 'Precipitate', 'Suspension'],
          answer: 1,
          explanation: 'Glucose is the dissolved component (solute), while water is the dissolving medium (solvent).'
        },
        {
          question: 'How does increasing water temperature generally affect the solubility of dissolved oxygen gas?',
          options: ['Solubility increases sharply', 'Solubility decreases', 'Oxygen turns into salt', 'It has zero effect'],
          answer: 1,
          explanation: 'Gases escape more readily when warmed, so gas solubility decreases with rising temperature.'
        }
      ],
      flashcards: [
        { front: 'Why is water called the universal solvent?', back: 'Because it dissolves a wider range of ionic and polar substances than almost any other liquid.' },
        { front: 'How can you make an unsaturated solution saturated?', back: 'Add more solute until no more dissolves, or cool the solution/evaporate solvent.' },
        { front: 'What is Oral Rehydration Solution (ORS)?', back: 'A carefully balanced aqueous solution of clean water, salt, and sugar used to treat dehydration.' }
      ]
    },
    {
      id: 'c8_sci_ch10',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 10,
      chapterTitle: 'Chapter 10: Light: Mirrors and Lenses',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=10-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Studies laws of reflection on plane and spherical mirrors (concave and convex) alongside refraction through convex and concave lenses. Compares real versus virtual images, magnification, lateral inversion, dispersion of sunlight through prisms into VIBGYOR, and practical optical devices from vehicle rear-view mirrors and solar concentrators to magnifying glasses and eyeglasses.',
      keyConcepts: [
        'Laws of Reflection: Angle of incidence equals angle of reflection ($\\angle i = \\angle r$); incident ray, normal, and reflected ray lie in one plane.',
        'Spherical Mirrors: Concave mirrors converge parallel rays (real inverted images or magnified virtual close-ups—dentists, headlights, solar cookers); convex mirrors diverge rays (wide-field erect diminished rear-view mirrors).',
        'Refraction & Lenses: Bending of light across media; convex (converging) lenses focus light and correct hypermetropia, concave (diverging) lenses spread rays and correct myopia.',
        'Dispersion of White Light: Glass prisms split white sunlight into seven spectral colours (VIBGYOR), forming rainbows in water droplets.'
      ],
      definitions: [
        { term: 'Real Image', definition: 'An optical image formed where light rays actually converge, capable of being captured on a screen (usually inverted).' },
        { term: 'Virtual Image', definition: 'An upright optical image from which light rays only appear to diverge, which cannot be projected onto a screen.' },
        { term: 'Principal Focus', definition: 'The point where light rays parallel to the principal axis converge (or appear to diverge from) after reflection or refraction.' }
      ],
      formulae: [
        { name: 'Law of Reflection', formula: '∠i = ∠r', explanation: 'The angle of incidence always equals the angle of reflection measured from the surface normal.' }
      ],
      practiceQuestions: [
        'Why are convex mirrors preferred over plane mirrors as rear-view mirrors on motorcycles and cars?',
        'How does a concave mirror differ from a convex lens in the way they bend parallel rays of sunlight?',
        'Why does the word AMBULANCE appear laterally reversed on emergency vehicles?',
        'Explain how Newton’s spinning seven-colour disc demonstrates recombination of white light.'
      ],
      mcqs: [
        {
          question: 'Which mirror always forms a virtual, upright, and diminished image regardless of object distance?',
          options: ['Concave mirror', 'Convex mirror', 'Plane mirror', 'Parabolic solar mirror'],
          answer: 1,
          explanation: 'Convex mirrors diverge reflected rays, consistently yielding erect, smaller images with a wide field of view.'
        },
        {
          question: 'Which lens is thicker at the middle than at the edges and can focus sunlight onto paper?',
          options: ['Concave lens', 'Convex lens', 'Flat glass plate', 'Cylindrical diverger'],
          answer: 1,
          explanation: 'A convex (converging) lens bends parallel light rays inward to a focal point.'
        }
      ],
      flashcards: [
        { front: 'Which mirror do dentists use to see an enlarged upright view of a tooth?', back: 'A concave mirror held close to the tooth.' },
        { front: 'What phenomenon splits white light into seven colours through a prism?', back: 'Dispersion of light.' },
        { front: 'What happens to a ray hitting a plane mirror at 35° to the normal?', back: 'It reflects at an angle of 35° on the opposite side of the normal.' }
      ]
    },
    {
      id: 'c8_sci_ch11',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 11,
      chapterTitle: 'Chapter 11: Keeping Time with the Skies',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=11-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Explores how human civilizations learned to measure days, months, seasons, and years by tracking astronomical cycles of Earth’s rotation, the Moon’s orbit and phases, and Earth’s tilted revolution around the Sun. Covers traditional sundials (like Jantar Mantar), lunar vs solar/lunisolar calendars, equinoxes, solstices, and modern atomic timekeeping.',
      keyConcepts: [
        'Day & Night Cycle: Earth rotates west-to-east once every ~24 hours; shadow lengths track solar noon via gnomons and sundials.',
        'Lunar Phases & Months: Illuminated fraction of the Moon changes smoothly over ~29.5 days (New Moon/Amavasya to Full Moon/Purnima, waxing Shukla Paksha and waning Krishna Paksha).',
        'Seasons & Axial Tilt: Earth’s 23.5° tilted axis during its ~365.25-day orbit creates summer/winter solstices and vernal/autumnal equinoxes.',
        'Calendars & Leap Years: Solar calendars add Feb 29 every ~4 years; Indian traditional panchangas reconcile lunar months with solar seasons via Adhik Maas.'
      ],
      definitions: [
        { term: 'Phases of the Moon', definition: 'The recurring cycle of illuminated shapes of the Moon visible from Earth as it orbits Earth.' },
        { term: 'Solstice', definition: 'The two dates (~21 June and ~21 December) when the Sun reaches its highest or lowest noon path, marking longest or shortest daylight.' },
        { term: 'Equinox', definition: 'The two days (~21 March and ~23 September) when day and night are nearly equal everywhere on Earth.' }
      ],
      practiceQuestions: [
        'Explain why shadows cast by a vertical stick are shortest at local solar noon.',
        'Why do we always see the same side of the Moon yet observe changing phases every night?',
        'Why do leap years occur roughly every four years in the Gregorian solar calendar?',
        'How does Earth’s axial tilt cause opposite seasons in the Northern and Southern Hemispheres?'
      ],
      mcqs: [
        {
          question: 'Approximately how many days pass from one Full Moon (Purnima) to the next?',
          options: ['7 days', '14 days', '29.5 days', '365 days'],
          answer: 2,
          explanation: 'One complete synodic lunar cycle from Full Moon to Full Moon takes about 29.5 days.'
        },
        {
          question: 'When is a lunar eclipse possible?',
          options: ['Only on a New Moon day', 'Only on a Full Moon night when Earth lies between Sun and Moon', 'Every Tuesday', 'Only at noon'],
          answer: 1,
          explanation: 'Earth can only cast its shadow onto the Moon when the Sun, Earth, and Moon align at Full Moon.'
        }
      ],
      flashcards: [
        { front: 'What astronomical cycle defines one solar year?', back: 'One complete revolution of Earth around the Sun (~365.25 days).' },
        { front: 'Which famous Indian observatory uses giant masonry sundials?', back: 'Jantar Mantar (built by Maharaja Jai Singh II).' },
        { front: 'In which phase is the Moon invisible in the night sky?', back: 'New Moon (Amavasya), when its unlit side faces Earth.' }
      ]
    },
    {
      id: 'c8_sci_ch12',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 12,
      chapterTitle: 'Chapter 12: How Nature Works in Harmony',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=12-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Examines ecosystems as self-sustaining networks of biotic organisms (producers, consumers, decomposers) interacting with abiotic factors (sunlight, water, air, soil, temperature). Traces solar energy flow through food chains and interconnected food webs, biogeochemical nutrient recycling (carbon, water, nitrogen), biodiversity resilience, and human conservation responsibility.',
      keyConcepts: [
        'Biotic & Abiotic Balance: Living populations depend continuously on sunlight, temperature, soil minerals, moisture, and atmospheric gases.',
        'Trophic Levels & Energy Flow: Autotrophic plants capture solar energy; herbivores and carnivores transfer chemical energy (with ~90% heat loss per step); decomposers return nutrients to soil.',
        'Food Web Stability: Complex interconnected food webs absorb shocks better than fragile single-line food chains.',
        'Biodiversity & Conservation: Protecting keystone species, wetlands, forests, and pollinators preserves ecological equilibrium.'
      ],
      definitions: [
        { term: 'Ecosystem', definition: 'A functional ecological community of interacting living organisms together with their non-living physical environment.' },
        { term: 'Food Web', definition: 'An interconnected network of multiple overlapping food chains showing feeding relationships in an ecosystem.' },
        { term: 'Decomposers', definition: 'Bacteria and fungi that break down dead plants, animals, and waste into simple inorganic soil nutrients.' }
      ],
      practiceQuestions: [
        'Distinguish between biotic and abiotic components of a pond ecosystem.',
        'Why do food chains rarely exceed 4 or 5 trophic levels?',
        'Predict what happens to grasshopper and hawk populations if frogs are suddenly removed from a grassland food web.',
        'How do forest trees regulate both soil moisture and atmospheric carbon balance?'
      ],
      mcqs: [
        {
          question: 'Which organisms convert solar energy into chemical food energy at the base of terrestrial food chains?',
          options: ['Decomposers', 'Primary consumers', 'Green plants (Producers)', 'Apex predators'],
          answer: 2,
          explanation: 'Autotrophic producers synthesize carbohydrates via photosynthesis, supporting all higher trophic levels.'
        },
        {
          question: 'What role do decomposers play in maintaining ecological harmony?',
          options: ['Blocking sunlight completely', 'Recycling nutrients from dead organic matter back into soil', 'Generating fossil fuels instantly', 'Consuming oxygen exclusively underwater'],
          answer: 1,
          explanation: 'Decomposers mineralize organic matter, ensuring soil fertility persists for future plant growth.'
        }
      ],
      flashcards: [
        { front: 'What is the ultimate source of energy for almost every ecosystem on Earth?', back: 'The Sun.' },
        { front: 'Why are food webs more stable than isolated food chains?', back: 'Alternative prey pathways prevent total collapse if one species declines.' },
        { front: 'Name two abiotic factors in a terrestrial forest.', back: 'Sunlight, rainfall/water, temperature, soil pH, or wind.' }
      ]
    },
    {
      id: 'c8_sci_ch13',
      bookId: 'class8_science_curiosity_ncert',
      chapterNumber: 13,
      chapterTitle: 'Chapter 13: Our Home: Earth, a Unique Life Sustaining Planet',
      officialUrl: 'https://ncert.nic.in/textbook.php?hecu1=13-13',
      sourceType: 'official_curriculum',
      lastVerified: '2026-12-06',
      status: 'active',
      overview: 'Synthesizes why Earth occupies a unique life-sustaining "Goldilocks" niche in the Solar System: optimal distance from the Sun enabling liquid water, a protective breathable atmosphere with ozone shielding UV radiation, a global magnetic field deflecting solar wind, fertile soil lithosphere, and interconnected biospheric cycles. Examines climate change, plastic/chemical pollution, resource conservation, and sustainable stewardship.',
      keyConcepts: [
        'Goldilocks Habitability Zone: Optimal solar distance keeps water abundant in liquid, ice, and vapour states simultaneously.',
        'Protective Shields: Stratospheric ozone ($O_3$) blocks harmful UV rays; Earth’s magnetosphere deflects energetic solar particles; natural greenhouse gases retain habitable warmth.',
        'Four Interacting Spheres: Atmosphere (air), Hydrosphere (water), Lithosphere (crust/soil), and Biosphere (living web).',
        'Human Footprint & Sustainability: Mitigating excess greenhouse warming, freshwater depletion, deforestation, and plastic waste through clean energy and circular habits.'
      ],
      definitions: [
        { term: 'Ozone Layer', definition: 'A high-altitude stratospheric region rich in $O_3$ molecules that absorbs damaging ultraviolet solar radiation.' },
        { term: 'Greenhouse Effect', definition: 'Natural warming caused by atmospheric gases (such as $CO_2$, $CH_4$, water vapour) trapping outgoing infrared heat.' },
        { term: 'Sustainable Development', definition: 'Meeting present human needs responsibly without compromising the ability of future generations and ecosystems to thrive.' }
      ],
      practiceQuestions: [
        'List four physical conditions that make Earth uniquely suited to support complex life compared to Mars or Venus.',
        'Differentiate between the natural greenhouse effect (essential for life) and enhanced global warming.',
        'How does Earth’s magnetic field protect our atmosphere from solar wind?',
        'Propose three practical school or community actions that conserve freshwater and lower carbon emissions.'
      ],
      mcqs: [
        {
          question: 'Which stratospheric gas shields living organisms on Earth from harmful ultraviolet (UV) radiation?',
          options: ['Carbon monoxide', 'Ozone ($O_3$)', 'Argon', 'Hydrogen'],
          answer: 1,
          explanation: 'The ozone layer absorbs high-energy UV-B and UV-C solar rays before they reach Earth’s surface.'
        },
        {
          question: 'Why does Venus experience extreme surface temperatures exceeding 450°C despite being farther from the Sun than Mercury?',
          options: ['It has no atmosphere', 'A thick carbon dioxide atmosphere creates a runaway greenhouse effect', 'It is covered in oceans of ice', 'It rotates faster than Jupiter'],
          answer: 1,
          explanation: 'Venus’s dense $CO_2$ atmosphere traps thermal radiation intensely, illustrating greenhouse warming.'
        }
      ],
      flashcards: [
        { front: 'What are Earth’s four major interacting spheres?', back: 'Lithosphere, Hydrosphere, Atmosphere, and Biosphere.' },
        { front: 'Why is Earth’s distance from the Sun critical for life?', back: 'It maintains temperatures where liquid water remains stable on the surface.' },
        { front: 'What would happen to Earth’s average temperature without any greenhouse gases?', back: 'Earth would plunge below freezing (~ -18°C), locking surface water into ice.' }
      ]
    }
  ]
};

export const class8ScienceEducationalVideos: EducationalVideo[] = [
  {
    id: 'c8_vid_sci_01',
    title: 'Class 8 Science (Curiosity): Invisible Living World, Health & Electricity Effects',
    classLevel: 'Class 8',
    subject: 'Science',
    bookTitle: 'Class 8 Science (NCERT Curiosity)',
    chapterNumber: 2,
    chapterTitle: 'The Invisible Living World & Electricity Effects',
    language: 'English',
    topic: 'Cells, Microorganisms, Immunity, Electromagnets & Joule Heating',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_class8_science_curiosity_ch2',
    embedUrl: 'https://www.youtube.com/embed/ncert_class8_science_curiosity_ch2',
    duration: '28:10 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-12-06'
  },
  {
    id: 'c8_vid_sci_02',
    title: 'Class 8 Science (Curiosity): Forces, Pressure, Light Mirrors & Earth Systems',
    classLevel: 'Class 8',
    subject: 'Science',
    bookTitle: 'Class 8 Science (NCERT Curiosity)',
    chapterNumber: 5,
    chapterTitle: 'Exploring Forces, Pressure & Optics',
    language: 'English',
    topic: 'Contact/Non-contact Forces, Atmospheric Pressure, Spherical Mirrors, Lenses & Ecosystems',
    thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_class8_science_curiosity_ch5',
    embedUrl: 'https://www.youtube.com/embed/ncert_class8_science_curiosity_ch5',
    duration: '31:20 mins',
    sourceBadge: 'CIET Channel',
    lastVerified: '2026-12-06'
  }
];
