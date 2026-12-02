export interface AcademicContentItem {
  id: string;
  title: string;
  category: AcademicCategory;
  classLevel: string; // e.g. 'Class 10', 'Class 12', 'Higher Classes (Grade 11-12 & College)', 'All Classes'
  subject: string; // e.g. 'Physics', 'Mathematics', 'History', 'English', etc.
  format: 'Textbook & Chapters' | 'Active Recall Grid' | 'STEM Derivations' | 'Question Bank' | 'Methodology Guide' | 'Research Source';
  summary: string;
  topics: string[];
  difficulty: 'Foundational' | 'Intermediate' | 'Advanced Higher Studies';
  estimatedReadTime: string;
  authorOrSource: string;
  language: 'English' | 'Tamil' | 'Hindi' | 'Sanskrit';
  downloadableOrExportable?: boolean;
  coverGradient: string;
  featured?: boolean;
  contentBody?: string;
}

export type AcademicCategory = 
  | 'STEM & Mathematical Sciences'
  | 'Humanities & Social Sciences'
  | 'Languages & Literature'
  | 'Active Recall & Cornell Systems'
  | 'Cognitive Frameworks & Feynman Models'
  | 'Exam Mastery & Question Banks';

export interface CategoryMetadata {
  id: AcademicCategory;
  shortLabel: string;
  iconName: string;
  colorTheme: string;
  bgBadge: string;
  description: string;
}

export const ACADEMIC_CATEGORIES: CategoryMetadata[] = [
  {
    id: 'STEM & Mathematical Sciences',
    shortLabel: 'STEM & Sciences',
    iconName: 'Binary',
    colorTheme: 'from-blue-600 to-indigo-700 text-blue-800 border-blue-200',
    bgBadge: 'bg-blue-50 text-blue-700 border-blue-200',
    description: 'Physics laws, calculus derivations, organic chemistry mechanisms, and quantitative problem sets.'
  },
  {
    id: 'Humanities & Social Sciences',
    shortLabel: 'Humanities & Social',
    iconName: 'Globe',
    colorTheme: 'from-amber-600 to-orange-700 text-amber-800 border-amber-200',
    bgBadge: 'bg-amber-50 text-amber-700 border-amber-200',
    description: 'Historical timelines, political philosophies, macroeconomic models, and constitutional case studies.'
  },
  {
    id: 'Languages & Literature',
    shortLabel: 'Languages & Prose',
    iconName: 'BookOpen',
    colorTheme: 'from-rose-600 to-red-700 text-rose-800 border-rose-200',
    bgBadge: 'bg-rose-50 text-rose-700 border-rose-200',
    description: 'Grammar mechanics, rhetoric, poetic meter, Tamil classical literature, and textual analysis.'
  },
  {
    id: 'Active Recall & Cornell Systems',
    shortLabel: 'Active Recall & Cornell',
    iconName: 'Layers',
    colorTheme: 'from-emerald-600 to-teal-700 text-emerald-800 border-emerald-200',
    bgBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description: '3-zone Cornell grids, high-yield summary cues, Anki TSV decks, and active memory testing.'
  },
  {
    id: 'Cognitive Frameworks & Feynman Models',
    shortLabel: 'Feynman & Mental Models',
    iconName: 'Lightbulb',
    colorTheme: 'from-purple-600 to-pink-700 text-purple-800 border-purple-200',
    bgBadge: 'bg-purple-50 text-purple-700 border-purple-200',
    description: 'Jargon-free deconstructions, first-principles logic, cognitive blindspot checks, and concept maps.'
  },
  {
    id: 'Exam Mastery & Question Banks',
    shortLabel: 'Exam Banks & Revision',
    iconName: 'ShieldCheck',
    colorTheme: 'from-slate-700 to-slate-900 text-slate-800 border-slate-200',
    bgBadge: 'bg-slate-100 text-slate-800 border-slate-300',
    description: 'Previous year board questions, step-by-step model answers, formula cheat sheets, and pacing checklists.'
  }
];

export const INITIAL_CATEGORIZED_CONTENT: AcademicContentItem[] = [
  // ================= CLASS 6 FOUNDATIONAL PORTAL RESOURCES =================
  // 1. STEM & Mathematical Sciences (Class 6)
  {
    id: 'c6_stem_01',
    title: 'Class 6 Science: Components of Food & Chemical Testing Lab',
    category: 'STEM & Mathematical Sciences',
    classLevel: 'Class 6',
    subject: 'Science',
    format: 'Textbook & Chapters',
    summary: 'Comprehensive exploration of macronutrients, iodine test for starch, copper sulphate/caustic soda test for protein, balanced diet planning, and deficiency diseases.',
    topics: ['Carbohydrates', 'Proteins', 'Iodine Test', 'Balanced Diet', 'Deficiency Diseases', 'Vitamins & Minerals'],
    difficulty: 'Foundational',
    estimatedReadTime: '12 mins',
    authorOrSource: 'NCERT & KalviGo Class 6 Science Lab',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-emerald-600 to-teal-700',
    featured: true,
    contentBody: `### Food Components & Laboratory Tests

#### 1. Testing for Starch (Carbohydrates):
- Take a small quantity of food sample (e.g. mashed potato, rice).
- Add 2–3 drops of dilute **iodine solution**.
- **Observation**: A blue-black color indicates the presence of starch.

#### 2. Testing for Protein:
- Grind food into paste and add 10 drops of water into a clean test tube.
- Add 2 drops of **Copper Sulphate ($CuSO_4$) solution** + 10 drops of **Caustic Soda ($NaOH$)**.
- Shake well. A **violet / purple color** confirms the presence of proteins.

#### 3. Deficiency Diseases Reference Table:
- **Vitamin A**: Poor vision / Night blindness
- **Vitamin B1**: Beri-beri (weak muscles, low energy)
- **Vitamin C**: Scurvy (bleeding gums)
- **Vitamin D**: Rickets (soft, bent bones)
- **Calcium**: Bone and tooth decay
- **Iodine**: Goitre (swollen thyroid neck glands)
- **Iron**: Anaemia (general weakness)`
  },
  {
    id: 'c6_stem_02',
    title: 'Class 6 Mathematics: Integers, Number Lines & Arithmetic Rules',
    category: 'STEM & Mathematical Sciences',
    classLevel: 'Class 6',
    subject: 'Mathematics',
    format: 'STEM Derivations',
    summary: 'Visual understanding of negative numbers, positioning on number lines, opposite numbers, and addition/subtraction rules for integers.',
    topics: ['Integers', 'Number Line', 'Negative Numbers', 'Additive Inverse', 'Absolute Value'],
    difficulty: 'Foundational',
    estimatedReadTime: '14 mins',
    authorOrSource: 'KalviGo Class 6 Mathematics Division',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-blue-600 to-indigo-800',
    featured: true,
    contentBody: `### Understanding Integers on the Number Line

The set of integers $\\mathbb{Z} = \\{..., -3, -2, -1, 0, 1, 2, 3, ...\\}$.

#### Number Line Rules:
1. Moving to the **Right** ($+$) always increases value.
2. Moving to the **Left** ($-$) always decreases value.
3. Zero ($0$) sits at the center and is neither positive nor negative.

#### Arithmetic with Signs:
- **Adding positive integer**: Move right ($3 + 2 = 5$)
- **Adding negative integer**: Move left ($4 + (-6) = -2$)
- **Subtracting negative integer**: Double negative equals addition! $a - (-b) = a + b$ (e.g., $5 - (-3) = 5 + 3 = 8$).`
  },
  {
    id: 'c6_stem_03',
    title: 'Class 6 Science: Electricity, Electric Circuits & Conductors Guide',
    category: 'STEM & Mathematical Sciences',
    classLevel: 'Class 6',
    subject: 'Science',
    format: 'Textbook & Chapters',
    summary: 'How electric cells generate current, the structure of a bulb filament, closed vs open conductive loops, and differentiating conductors from insulators.',
    topics: ['Electric Cell', 'Filament', 'Closed Circuit', 'Switch', 'Conductors', 'Insulators'],
    difficulty: 'Foundational',
    estimatedReadTime: '15 mins',
    authorOrSource: 'KalviGo Science Workshop',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-amber-500 to-orange-600'
  },

  // 2. Humanities & Social Sciences (Class 6)
  {
    id: 'c6_hum_01',
    title: 'Class 6 History: In the Earliest Cities (Indus Valley Civilisation)',
    category: 'Humanities & Social Sciences',
    classLevel: 'Class 6',
    subject: 'History',
    format: 'Textbook & Chapters',
    summary: 'The discovery of Harappa and Mohenjodaro ~4700 years ago, Citadel town planning, Great Bath waterproofing, covered drainage systems, and Lothal dockyard trade.',
    topics: ['Indus Valley', 'Harappa', 'Mohenjodaro', 'Great Bath', 'Citadel', 'Seals'],
    difficulty: 'Foundational',
    estimatedReadTime: '15 mins',
    authorOrSource: 'NCERT Our Pasts - I & KalviGo History',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-amber-600 to-orange-700',
    featured: true,
    contentBody: `### Indus Valley Town Planning & Discoveries

1. **Two-Tier City Layout**:
   - **The Citadel**: Elevated western part built on mud-brick platforms for public buildings and rulers.
   - **The Lower Town**: Larger eastern residential area where common people lived and worked.

2. **The Great Bath at Mohenjodaro**:
   - Lined with baked bricks and coated with natural plaster.
   - Made completely watertight with a layer of natural bitumen/tar.

3. **Advanced Drainage**:
   - Every home was connected to street drains covered with stone slabs.
   - Inspection traps at regular intervals allowed easy cleaning and sanitation.`
  },
  {
    id: 'c6_hum_02',
    title: 'Class 6 Geography: The Earth in the Solar System & Planetary Dynamics',
    category: 'Humanities & Social Sciences',
    classLevel: 'Class 6',
    subject: 'Geography',
    format: 'Textbook & Chapters',
    summary: 'The Sun, 8 planets in orbital order, Earth as the unique Blue Planet, Saptarishi constellations, the Pole Star, and the asteroid belt between Mars and Jupiter.',
    topics: ['Solar System', 'Planets', 'Earth', 'Moon', 'Asteroid Belt', 'Constellations'],
    difficulty: 'Foundational',
    estimatedReadTime: '14 mins',
    authorOrSource: 'NCERT The Earth Our Habitat',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-sky-600 to-indigo-700'
  },
  {
    id: 'c6_hum_03',
    title: 'Class 6 Civics: Panchayati Raj & Three-Tier Local Governance',
    category: 'Humanities & Social Sciences',
    classLevel: 'Class 6',
    subject: 'Civics',
    format: 'Methodology Guide',
    summary: 'The structure of village democracy: Gram Sabha voting assemblies, Gram Panchayat executive duties, block-level Panchayat Samiti, and Zila Parishad.',
    topics: ['Gram Sabha', 'Gram Panchayat', 'Sarpanch', 'Panchayati Raj', 'Local Democracy'],
    difficulty: 'Foundational',
    estimatedReadTime: '12 mins',
    authorOrSource: 'KalviGo Civics & Social Studies',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-emerald-600 to-teal-800'
  },

  // 3. Languages & Literature (Class 6)
  {
    id: 'c6_lang_01',
    title: 'Class 6 Tamil: தமிழ்த்தேன் & தமிழ் எழுத்துகளின் மாத்திரை இலக்கணம்',
    category: 'Languages & Literature',
    classLevel: 'Class 6',
    subject: 'Tamil',
    format: 'Textbook & Chapters',
    summary: 'பாரதிதாசனின் இன்பத்தமிழ் பாடல் பொருள், பெருஞ்சித்திரனாரின் தமிழ்க்கும்மி, உயிர் மற்றும் மெய் எழுத்துகளின் மாத்திரை கால அளவுகள்.',
    topics: ['இன்பத்தமிழ்', 'பாரதிதாசன்', 'மாத்திரை', 'உயிர் எழுத்துகள்', 'மெய் எழுத்துகள்', 'ஆய்தம்'],
    difficulty: 'Foundational',
    estimatedReadTime: '15 mins',
    authorOrSource: 'சமச்சீர் கல்வி & KalviGo Tamil Division',
    language: 'Tamil',
    downloadableOrExportable: true,
    coverGradient: 'from-rose-600 to-pink-700',
    featured: true,
    contentBody: `### தமிழ் எழுத்துகளின் மாத்திரை கால அளவு

மாத்திரை என்பது எழுத்துகளை ஒலிக்கும் கால அளவைக் குறிக்கும் (கண் இமைக்கும் அல்லது கைநொடிக்கும் நேரம் = 1 மாத்திரை).

#### மாத்திரை அட்டவணை:
- **உயிர் குறில் (அ, இ, உ, எ, ஒ)**: 1 மாத்திரை
- **உயிர் நெடில் (ஆ, ஈ, ஊ, ஏ, ஐ, ஓ, ஔ)**: 2 மாத்திரைகள்
- **மெய் எழுத்துகள் (க், ச், ட்...)**: ½ (அரை) மாத்திரை
- **ஆய்த எழுத்து (ஃ)**: ½ (அரை) மாத்திரை

#### மெய் எழுத்துகளின் 3 வகைகள்:
1. **வல்லினம்**: க, ச, ட, த, ப, ற (கசடதபற)
2. **மெல்லினம்**: ங, ஞ, ண, ந, ம, ன (ஙஞணநமன)
3. **இடையினம்**: ய, ர, ல, வ, ழ, ள (யரலவழள)`
  },

  // 4. Active Recall & Cornell Systems (Class 6)
  {
    id: 'c6_rec_01',
    title: 'Class 6 Science: Food Nutrients & Deficiency Cornell Recall Deck',
    category: 'Active Recall & Cornell Systems',
    classLevel: 'Class 6',
    subject: 'Science',
    format: 'Active Recall Grid',
    summary: 'Pre-formatted 3-zone recall grid for testing food starch, proteins, vitamins, minerals, and deficiency symptoms with quick Anki-style cards.',
    topics: ['Nutrients', 'Deficiency', 'Recall Grid', 'Iodine Test', 'Vitamins'],
    difficulty: 'Foundational',
    estimatedReadTime: '10 mins',
    authorOrSource: 'KalviGo Class 6 Recall Lab',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-emerald-500 to-teal-700',
    featured: true,
    contentBody: `### Cornell 3-Zone Grid: Food & Nutrition

**Cue Column:**
- Test for Starch?
- Test for Protein?
- Vitamin C deficiency?
- Vitamin D deficiency?

**Notes Section:**
- Iodine turns starch blue-black.
- Copper sulphate + Caustic soda turns protein violet.
- Scurvy causes bleeding gums and slow healing.
- Rickets softens bones in growing children.

**Summary:**
Balanced diets must supply all essential nutrients, water, and roughage to prevent chronic deficiency diseases.`
  },
  {
    id: 'c6_rec_02',
    title: 'Class 6 Math: Factors, Prime Numbers & Divisibility Rules Recall Grid',
    category: 'Active Recall & Cornell Systems',
    classLevel: 'Class 6',
    subject: 'Mathematics',
    format: 'Active Recall Grid',
    summary: 'Instant active recall cues for divisibility rules (2, 3, 4, 5, 6, 8, 9, 10, 11), twin primes, co-primes, HCF and LCM calculations.',
    topics: ['Divisibility Rules', 'Prime Numbers', 'HCF & LCM', 'Factors & Multiples'],
    difficulty: 'Foundational',
    estimatedReadTime: '12 mins',
    authorOrSource: 'KalviGo Mathematics Desk',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-teal-600 to-cyan-700'
  },

  // 5. Cognitive Frameworks & Feynman Models (Class 6)
  {
    id: 'c6_feyn_01',
    title: 'Feynman Model: Explaining Light, Shadows & Pinhole Cameras Simply',
    category: 'Cognitive Frameworks & Feynman Models',
    classLevel: 'Class 6',
    subject: 'Science',
    format: 'Methodology Guide',
    summary: 'Teach rectilinear propagation of light and pinhole cameras without complex jargon using simple flashlights, cardboards, and inverted shadows.',
    topics: ['Feynman Technique', 'Light Rays', 'Shadow Formation', 'Pinhole Camera', 'Rectilinear Propagation'],
    difficulty: 'Foundational',
    estimatedReadTime: '12 mins',
    authorOrSource: 'KalviGo Cognitive Science Team',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-purple-600 to-pink-700',
    featured: true,
    contentBody: `### Feynman Method: Explaining Light to a 5-Year-Old

1. **Core Fact**: Light travels strictly in straight lines like laser beams. It cannot curve around obstacles.
2. **Why Shadows Form**:
   - If you hold up a wooden book (opaque), it blocks the light rays.
   - The dark area behind the book where light cannot reach is the shadow!
3. **Why Pinhole Camera Images are Upside Down**:
   - Light from the top of a tree goes straight down through the tiny hole to the bottom screen.
   - Light from the bottom of the tree goes straight up through the hole to the top screen.
   - Because rays cross at the pinhole, the image appears inverted!`
  },

  // 6. Exam Mastery & Question Banks (Class 6)
  {
    id: 'c6_exam_01',
    title: 'Class 6 Science & Mathematics: Annual Exam Master Question Bank',
    category: 'Exam Mastery & Question Banks',
    classLevel: 'Class 6',
    subject: 'Science & Math',
    format: 'Question Bank',
    summary: '60 curated high-yield questions covering Food, Plants, Light, Electricity, Numbers, Integers, Fractions, and Mensuration with step-by-step model answers.',
    topics: ['Class 6 Annual Exam', 'Model Questions', 'Step Marking', 'Exemplar Problems', 'NCERT Solutions'],
    difficulty: 'Foundational',
    estimatedReadTime: '30 mins',
    authorOrSource: 'KalviGo Class 6 Exam Committee',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-slate-800 to-blue-900',
    featured: true,
    contentBody: `### Class 6 High-Yield Exam Questions

#### Science (5 Marks Questions):
**Q1**: Explain how you would test a food sample for the presence of proteins with required chemical reagents.
**Model Answer**:
- Step 1: Grind sample into paste and put in test tube with 10 drops of water.
- Step 2: Add 2 drops of Copper Sulphate ($CuSO_4$) solution.
- Step 3: Add 10 drops of Caustic Soda ($NaOH$) solution and shake well.
- Step 4: A violet/purple color indicates the presence of protein.

#### Mathematics (4 Marks Questions):
**Q2**: Find the perimeter and area of a rectangular garden of length 25 m and breadth 18 m.
**Model Answer**:
- $\\text{Perimeter} = 2 \\times (l + b) = 2 \\times (25 + 18) = 2 \\times 43 = 86\\text{ m}$.
- $\\text{Area} = l \\times b = 25 \\times 18 = 450\\text{ m}^2$.`
  },

  // ================= HIGHER CLASSES / SECONDARY RESOURCES =================
  // 1. STEM & Mathematical Sciences
  {
    id: 'stem_01',
    title: 'Calculus & Differential Equations: First Principles and Real-World Modeling',
    category: 'STEM & Mathematical Sciences',
    classLevel: 'Class 12',
    subject: 'Mathematics',
    format: 'STEM Derivations',
    summary: 'Comprehensive mathematical breakdown of derivatives, chain rule, integration by parts, and differential equations applied to mechanics.',
    topics: ['Differentiation', 'Integration', 'Limits', 'Differential Equations', 'Euler Method'],
    difficulty: 'Advanced Higher Studies',
    estimatedReadTime: '25 mins',
    authorOrSource: 'KalviGo Academic STEM Lab',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-blue-600 to-indigo-800',
    featured: true,
    contentBody: `### Core Fundamentals of Differential Calculus\n\nDifferential calculus investigates rates of change. The derivative of a function $f(x)$ at point $x$ is formally defined as the limit of the difference quotient:\n\n$$f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$\n\n#### Key Rules for Higher Secondary:\n1. **Product Rule**: $(uv)' = u'v + uv'$\n2. **Quotient Rule**: $(\\frac{u}{v})' = \\frac{u'v - uv'}{v^2}$\n3. **Chain Rule**: $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$`
  },
  {
    id: 'stem_02',
    title: 'Electromagnetism & Maxwell’s Equations Compendium',
    category: 'STEM & Mathematical Sciences',
    classLevel: 'Higher Classes (Grade 11-12 & College)',
    subject: 'Physics',
    format: 'STEM Derivations',
    summary: 'Detailed derivations of Gauss’s Law, Faraday’s Law, and Ampere-Maxwell circulation law with electromagnetic wave propagation.',
    topics: ['Electric Flux', 'Magnetic Fields', 'Faraday Induction', 'Maxwell Equations', 'EM Waves'],
    difficulty: 'Advanced Higher Studies',
    estimatedReadTime: '30 mins',
    authorOrSource: 'KalviGo Physics Repository',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-indigo-600 to-cyan-700',
    featured: true,
    contentBody: `### Maxwell's Four Pillars of Electromagnetism\n\n1. **Gauss's Law for Electricity**: $\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}$\n2. **Gauss's Law for Magnetism**: $\\oint \\vec{B} \\cdot d\\vec{A} = 0$\n3. **Faraday's Law of Induction**: $\\oint \\vec{E} \\cdot d\\vec{l} = -\\frac{\\partial \\Phi_B}{\\partial t}$\n4. **Ampere-Maxwell Law**: $\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}} + \\mu_0 \\varepsilon_0 \\frac{\\partial \\Phi_E}{\\partial t}$`
  },
  {
    id: 'stem_03',
    title: 'Foundations of Chemical Bonding & Molecular Orbital Theory',
    category: 'STEM & Mathematical Sciences',
    classLevel: 'Class 11',
    subject: 'Chemistry',
    format: 'Textbook & Chapters',
    summary: 'VSEPR theory, hybridization (sp, sp2, sp3), bonding vs antibonding molecular orbitals, and magnetic properties of diatomic molecules.',
    topics: ['Hybridization', 'VSEPR', 'Bond Order', 'Paramagnetism', 'Hydrogen Bonding'],
    difficulty: 'Intermediate',
    estimatedReadTime: '20 mins',
    authorOrSource: 'NCERT & KalviGo Chemistry Group',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-teal-600 to-blue-700'
  },
  {
    id: 'stem_04',
    title: 'Secondary Foundations: Laws of Motion & Gravitation',
    category: 'STEM & Mathematical Sciences',
    classLevel: 'Class 9',
    subject: 'Physics',
    format: 'Textbook & Chapters',
    summary: 'Newton’s three laws of motion, inertia, momentum conservation, and universal gravitation with step-by-step numerical examples.',
    topics: ['Newton Laws', 'Inertia', 'Momentum', 'Universal Gravitation', 'Free Fall'],
    difficulty: 'Foundational',
    estimatedReadTime: '15 mins',
    authorOrSource: 'KalviGo Secondary Science Division',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-sky-600 to-blue-600'
  },

  // 2. Humanities & Social Sciences
  {
    id: 'hum_01',
    title: 'Indian Constitution, Governance & Fundamental Rights Matrix',
    category: 'Humanities & Social Sciences',
    classLevel: 'Class 11',
    subject: 'Political Science',
    format: 'Methodology Guide',
    summary: 'Constituent Assembly debates, Preamble analysis, Articles 12-35 Fundamental Rights, and Judicial Review doctrine.',
    topics: ['Constitution', 'Preamble', 'Fundamental Rights', 'Directive Principles', 'Judicial Review'],
    difficulty: 'Intermediate',
    estimatedReadTime: '22 mins',
    authorOrSource: 'KalviGo Social Studies Lab',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-amber-600 to-orange-700',
    featured: true,
    contentBody: `### Structural Pillars of the Indian Constitution\n\n- **Sovereign, Socialist, Secular, Democratic Republic**\n- **Six Fundamental Rights (Part III)**: Equality (Arts 14-18), Freedom (Arts 19-22), Right Against Exploitation (Arts 23-24), Freedom of Religion (Arts 25-28), Cultural & Educational (Arts 29-30), Constitutional Remedies (Art 32 - Heart and Soul).`
  },
  {
    id: 'hum_02',
    title: 'Macroeconomics & Fiscal Policy: National Income Accounting',
    category: 'Humanities & Social Sciences',
    classLevel: 'Class 12',
    subject: 'Economics',
    format: 'Textbook & Chapters',
    summary: 'GDP vs GNP computation, value-added method, expenditure approach, Keynesian multiplier, and RBI monetary policy tools.',
    topics: ['GDP', 'National Income', 'Monetary Policy', 'Inflation', 'Fiscal Deficit'],
    difficulty: 'Advanced Higher Studies',
    estimatedReadTime: '25 mins',
    authorOrSource: 'KalviGo Economics Faculty',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-orange-600 to-red-700'
  },
  {
    id: 'hum_03',
    title: 'The Nationalist Movement & Struggle for Independence (1857–1947)',
    category: 'Humanities & Social Sciences',
    classLevel: 'Class 10',
    subject: 'History',
    format: 'Textbook & Chapters',
    summary: 'Chronological timeline of Non-Cooperation, Civil Disobedience, Quit India Movement, and constitutional negotiations.',
    topics: ['1857 Revolt', 'Satyagraha', 'Dandi March', 'Subhash Chandra Bose', 'Partition'],
    difficulty: 'Foundational',
    estimatedReadTime: '18 mins',
    authorOrSource: 'National Archives & KalviGo History',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-amber-700 to-stone-800'
  },

  // 3. Languages & Literature
  {
    id: 'lang_01',
    title: 'Classical Tamil Grammar & Sangam Poetry Master Guide (தொல்காப்பியம் & சங்க இலக்கியம்)',
    category: 'Languages & Literature',
    classLevel: 'Class 12',
    subject: 'Tamil',
    format: 'Textbook & Chapters',
    summary: 'Akam and Puram thematic divisions, Tirukkural ethics commentary, and Tholkappiyam syntactic structures for higher scholarship.',
    topics: ['சங்க இலக்கியம்', 'திருக்குறள்', 'அகப்பொருள்', 'புறப்பொருள்', 'இலக்கணம்'],
    difficulty: 'Advanced Higher Studies',
    estimatedReadTime: '20 mins',
    authorOrSource: 'Tamil Scholars & KalviGo Tamil Division',
    language: 'Tamil',
    downloadableOrExportable: true,
    coverGradient: 'from-rose-600 to-amber-700',
    featured: true,
    contentBody: `### சங்க இலக்கியத்தின் திணை மரபுகள்\n\n1. **குறிஞ்சி**: மலையும் மலை சார்ந்த இடமும் (புணர்தலும் புணர்தல் நிமித்தமும்)\n2. **முல்லை**: காடும் காடு சார்ந்த இடமும் (இருத்தலும் இருத்தல் நிமித்தமும்)\n3. **மருதம்**: வயலும் வயல் சார்ந்த இடமும் (ஊடலும் ஊடல் நிமித்தமும்)\n4. **நெய்தல்**: கடலும் கடல் சார்ந்த இடமும் (இரங்கலும் இரங்கல் நிமித்தமும்)\n5. **பாலை**: மணலும் மணல் சார்ந்த வறண்ட இடமும் (பிரிதலும் பிரிதல் நிமித்தமும்)`
  },
  {
    id: 'lang_02',
    title: 'Critical Literary Analysis & Rhetorical Devices in English Literature',
    category: 'Languages & Literature',
    classLevel: 'Class 11',
    subject: 'English',
    format: 'Methodology Guide',
    summary: 'Deconstruction of poetic meter, metaphor, dramatic irony, soliloquy, and structural essay composition for board examinations.',
    topics: ['Poetics', 'Figurative Language', 'Rhetoric', 'Essay Composition', 'Shakespearean Drama'],
    difficulty: 'Intermediate',
    estimatedReadTime: '18 mins',
    authorOrSource: 'KalviGo Language & Humanities',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-red-600 to-purple-800'
  },
  {
    id: 'lang_03',
    title: 'Class 6 Hindi (NCERT Malhar - मल्हार): सम्पूर्ण पाठ सारांश, शब्दार्थ व प्रश्नोत्तरी',
    category: 'Languages & Literature',
    classLevel: 'Class 6',
    subject: 'Hindi',
    format: 'Textbook & Chapters',
    summary: 'सोहनलाल द्विवेदी की मातृभूमि, मेजर ध्यानचंद का संस्मरण गोल, सुदर्शन की कहानी हार की जीत, रहीम के नीतिपरक दोहे, और रामधारी सिंह दिनकर के यात्रा-वृत्तांत का संपूर्ण अध्ययन व अभ्यास बैंक।',
    topics: ['मातृभूमि', 'गोल', 'पहली बूँद', 'हार की जीत', 'रहीम के दोहे', 'मेरी माँ', 'सत्रिया और बिहू', 'चेतक की वीरता'],
    difficulty: 'Foundational',
    estimatedReadTime: '25 mins',
    authorOrSource: 'NCERT & KalviGo Hindi Curriculum',
    language: 'Hindi',
    downloadableOrExportable: true,
    coverGradient: 'from-red-600 to-rose-700',
    featured: true,
    contentBody: `### एनसीईआरटी कक्षा 6 हिंदी - मल्हार (13 अध्याय)\n\n1. **मातृभूमि** (कविता - सोहनलाल द्विवेदी)\n2. **गोल** (संस्मरण - मेजर ध्यानचंद)\n3. **पहली बूँद** (कविता - गोपालकृष्ण कौल)\n4. **हार की जीत** (कहानी - सुदर्शन)\n5. **रहीम के दोहे** (नीति दोहे - रहीम)\n6. **मेरी माँ** (आत्मकथा - रामप्रसाद 'बिस्मिल')\n7. **जलाते चलो** (कविता - द्वारिका प्रसाद माहेश्वरी)\n8. **सत्रिया और बिहू नृत्य** (सांस्कृतिक निबंध)\n9. **मैया मैं नहिं माखन खायो** (सूरदास के पद)\n10. **परीक्षा** (कहानी - मुंशी प्रेमचंद)\n11. **चेतक की वीरता** (कविता - श्याम नारायण पाण्डेय)\n12. **हिंद महासागर में छोटा-सा हिंदुस्तान** (यात्रा-वृत्तांत - रामधारी सिंह 'दिनकर')\n13. **पेड़ की बात** (निबंध - जगदीश चंद्र बोस)`
  },

  // 4. Active Recall & Cornell Systems
  {
    id: 'rec_01',
    title: 'Organic Chemistry Reactions: 3-Zone Cornell Active Recall Grid',
    category: 'Active Recall & Cornell Systems',
    classLevel: 'Class 12',
    subject: 'Chemistry',
    format: 'Active Recall Grid',
    summary: 'Pre-formatted Cornell Recall Grid with left-side cues for Aldol condensation, Cannizzaro reaction, Grignard reagents, and Anki flashcard mappings.',
    topics: ['Aldehydes & Ketones', 'Grignard', 'Named Reactions', 'Cues & Recall', 'Anki Export'],
    difficulty: 'Advanced Higher Studies',
    estimatedReadTime: '15 mins',
    authorOrSource: 'KalviGo Cornell Architecture',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-emerald-600 to-teal-800',
    featured: true,
    contentBody: `### Cornell 3-Zone Grid: Named Organic Reactions\n\n**Cue Column:**\n- What is the reagent in Aldol Condensation?\n- Condition for Cannizzaro Reaction?\n\n**Notes Section:**\n- Aldol requires $\\alpha$-hydrogen with dilute NaOH to yield $\\beta$-hydroxy aldehyde.\n- Cannizzaro occurs with aldehydes lacking $\\alpha$-hydrogen with concentrated KOH (auto-redox).\n\n**Summary:**\nAldol forms C-C bonds; Cannizzaro disproportionates to alcohol and carboxylate salt.`
  },
  {
    id: 'rec_02',
    title: 'Cell Biology & Genetics: Structured Cornell Revision Deck',
    category: 'Active Recall & Cornell Systems',
    classLevel: 'Class 11',
    subject: 'Biology',
    format: 'Active Recall Grid',
    summary: 'Mendelian ratios, DNA replication fork enzymes, transcription factors, and cellular respiration ATP balance sheet in Cornell format.',
    topics: ['Mendel Genetics', 'DNA Replication', 'Krebs Cycle', 'Mitosis vs Meiosis'],
    difficulty: 'Intermediate',
    estimatedReadTime: '20 mins',
    authorOrSource: 'KalviGo Biology Recall Desk',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-emerald-500 to-green-700'
  },

  // 5. Cognitive Frameworks & Feynman Models
  {
    id: 'feyn_01',
    title: 'Feynman Technique: Explaining Quantum Wave-Particle Duality Without Jargon',
    category: 'Cognitive Frameworks & Feynman Models',
    classLevel: 'Higher Classes (Grade 11-12 & College)',
    subject: 'Physics',
    format: 'Methodology Guide',
    summary: 'Step-by-step Feynman deconstruction of de Broglie wavelength, Double Slit experiment, and Heisenberg uncertainty using elementary analogies.',
    topics: ['Feynman Technique', 'Quantum Duality', 'De Broglie', 'Heisenberg Uncertainty', 'Mental Models'],
    difficulty: 'Advanced Higher Studies',
    estimatedReadTime: '15 mins',
    authorOrSource: 'KalviGo Cognitive Research Group',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-purple-600 to-indigo-800',
    featured: true,
    contentBody: `### Feynman 4-Step Deconstruction\n\n1. **Step 1 (Target Concept)**: Wave-Particle Duality ($\lambda = \frac{h}{p}$).\n2. **Step 2 (Teach a Child)**: Imagine water ripples through two gaps making ripples. Particles like pebbles bounce. Light behaves like both—waves spread out when unobserved, but strike like localized packets (photons).\n3. **Step 3 (Pinpoint Gaps)**: Why does observing destroy the interference pattern?\n4. **Step 4 (Refine)**: Measurement transfers photon momentum, collapsing the probability wave function.`
  },
  {
    id: 'feyn_02',
    title: 'First-Principles Proof: Thermodynamics & Entropy Simplified',
    category: 'Cognitive Frameworks & Feynman Models',
    classLevel: 'Higher Classes (Grade 11-12 & College)',
    subject: 'Physics & Chemistry',
    format: 'Methodology Guide',
    summary: 'Deconstruct why heat never spontaneously flows from cold to hot using statistical probability of microstates ($S = k_B \\ln \\Omega$).',
    topics: ['Thermodynamics', 'Entropy', 'Carnot Engine', 'Microstates', 'First Principles'],
    difficulty: 'Advanced Higher Studies',
    estimatedReadTime: '18 mins',
    authorOrSource: 'KalviGo Cognitive Frameworks',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-pink-600 to-purple-800'
  },

  // 6. Exam Mastery & Question Banks
  {
    id: 'exam_01',
    title: 'Senior Secondary Mathematics: High-Yield Board Exam Question Bank',
    category: 'Exam Mastery & Question Banks',
    classLevel: 'Class 12',
    subject: 'Mathematics',
    format: 'Question Bank',
    summary: '50 curated high-frequency questions on 3D Geometry, Probability, Linear Programming, and Vector Calculus with step-by-step marking rubrics.',
    topics: ['3D Geometry', 'Probability Distributions', 'Bayes Theorem', 'Matrix Inversion', 'Marking Scheme'],
    difficulty: 'Advanced Higher Studies',
    estimatedReadTime: '45 mins',
    authorOrSource: 'Board Exam Specialists & KalviGo',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-slate-800 to-indigo-900',
    featured: true,
    contentBody: `### High-Yield Section: 3D Geometry & Vectors\n\n**Q1 (5 Marks)**: Find the shortest distance between two skew lines given in vector form:\n$$\\vec{r} = \\vec{a}_1 + \\lambda \\vec{b}_1, \\quad \\vec{r} = \\vec{a}_2 + \\mu \\vec{b}_2$$\n\n**Standard Formula**:\n$$d = \\left| \\frac{(\\vec{a}_2 - \\vec{a}_1) \\cdot (\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|} \\right|$$\n\n*Step 1*: Compute cross product $\\vec{b}_1 \\times \\vec{b}_2$ via determinant.\n*Step 2*: Compute dot product with position offset vector $(\\vec{a}_2 - \\vec{a}_1)$.\n*Step 3*: Divide by norm and take absolute value.`
  },
  {
    id: 'exam_02',
    title: 'Physics Board Model Question Paper & Step-by-Step Marking Rubric',
    category: 'Exam Mastery & Question Banks',
    classLevel: 'Class 12',
    subject: 'Physics',
    format: 'Question Bank',
    summary: 'Complete 70-mark theory paper with derivations for AC generator, Huygens principle, semiconductor p-n junctions, and numerical answers.',
    topics: ['AC Generator', 'Optics Huygens', 'Semiconductors', 'Step Marking', 'Derivation Bank'],
    difficulty: 'Advanced Higher Studies',
    estimatedReadTime: '40 mins',
    authorOrSource: 'KalviGo Exam Council',
    language: 'English',
    downloadableOrExportable: true,
    coverGradient: 'from-slate-900 to-blue-950'
  }
];

export function isJuniorOrSecondaryClass(cls?: string | null): boolean {
  if (!cls) return false;
  const lower = cls.toLowerCase().trim();
  
  // Explicit higher tags override
  if (
    lower.includes('11') || 
    lower.includes('12') || 
    lower.includes('higher') || 
    lower.includes('college') || 
    lower.includes('university') ||
    lower.includes('senior')
  ) {
    return false;
  }

  // Check specifically for lower and secondary classes 6, 7, 8, 9, 10
  const isJunior = [
    'class 6', 'class 7', 'class 8', 'class 9', 'class 10',
    'class 1', 'class 2', 'class 3', 'class 4', 'class 5',
    'grade 6', 'grade 7', 'grade 8', 'grade 9', 'grade 10'
  ].some(tag => lower.includes(tag));

  return isJunior;
}

export function searchCategorizedContent(
  query: string,
  categoryFilter: string = 'All',
  classFilter: string = 'All',
  subjectFilter: string = 'All'
): AcademicContentItem[] {
  const q = query.toLowerCase().trim();

  return INITIAL_CATEGORIZED_CONTENT.filter(item => {
    // Category match
    if (categoryFilter !== 'All' && item.category !== categoryFilter) {
      return false;
    }

    // Class level match
    if (classFilter !== 'All' && classFilter !== 'All Classes') {
      if (item.classLevel !== 'All Classes' && item.classLevel !== classFilter) {
        // If searching class 12 and item is 'Higher Classes' allow
        if (classFilter === 'Class 12' && item.classLevel.includes('Higher')) {
          // allowed
        } else {
          return false;
        }
      }
    }

    // Subject match
    if (subjectFilter !== 'All' && item.subject !== subjectFilter) {
      return false;
    }

    // Query match across title, summary, topics, body, author
    if (q) {
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSummary = item.summary.toLowerCase().includes(q);
      const matchSubject = item.subject.toLowerCase().includes(q);
      const matchCategory = item.category.toLowerCase().includes(q);
      const matchTopics = item.topics.some(t => t.toLowerCase().includes(q));
      const matchAuthor = item.authorOrSource.toLowerCase().includes(q);
      const matchBody = item.contentBody ? item.contentBody.toLowerCase().includes(q) : false;

      return matchTitle || matchSummary || matchSubject || matchCategory || matchTopics || matchAuthor || matchBody;
    }

    return true;
  });
}
