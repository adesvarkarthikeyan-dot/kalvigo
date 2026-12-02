import { Textbook } from './textbookCatalogue';

export const class6SanskritTextbook: Textbook = {
  id: 'class6_sanskrit_deepakam',
  classLevel: 'Class 6',
  subject: 'Sanskrit',
  title: 'Class 6 Sanskrit (NCERT दीपकम / Deepakam - प्रथमो भागः)',
  language: 'Sanskrit',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=0-16',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-10',
  status: 'active',
  chapterCount: 16,
  coverColor: 'from-amber-600 via-orange-600 to-red-700',
  chapters: [
    {
      id: 'c6_san_ch1',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 1,
      chapterTitle: 'प्रथमोऽध्यायः: वयं वर्णमालां पठामः (Vayam Varnamalam Pathaamah)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=1-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces the Sanskrit phonetic system (Devanagari Varnamala). Explores the scientific classification of sounds: Swarah (13 vowels: Hrasva and Deergha), Vyanjanani (33 consonants grouped into five Varga classes: Kavarga, Chavarga, Tavarga, Tavarga, Pavarga, along with Antastha and Ushma), and Ayogavaha (Anusvara and Visarga), emphasizing accurate pronunciation (Uchcharana-Sthana).',
      keyConcepts: [
        'Swarah (Vowels / स्वराः): Independent sounds. Hrasva (Short: अ, इ, उ, ऋ, ऌ) and Deergha (Long: आ, ई, ऊ, ॠ, ए, ऐ, ओ, औ).',
        'Vyanjanani (Consonants / व्यञ्जनानि): Dependent on vowels for complete pronunciation. 25 Sparsha consonants divided into 5 Vargas (क-वर्ग, च-वर्ग, ट-वर्ग, त-वर्ग, प-वर्ग).',
        'Antastha (Semivowels / अन्तःस्थाः): य, र, ल, व.',
        'Ushma (Sibilants & Aspirate / ऊष्माणः): श, ष, स, ह.',
        'Ayogavaha (अयोगवाहौ): Anusvara (ं - nasal dot) and Visarga (ः - unvoiced aspirate breath sound).',
        'Uchcharana Sthanam: Articulation points—Kanthya (throat), Talavya (palate), Murdhanya (cerebral), Dantya (teeth), and Oshthya (lips).'
      ],
      definitions: [
        { term: 'स्वरः (Swarah)', definition: 'Independent vowel sounds that can be articulated naturally without the assistance of any other letter (स्वयं राजन्ते इति स्वराः).' },
        { term: 'व्यञ्जनम् (Vyanjanam)', definition: 'Consonant sounds that require the accompaniment of a vowel sound to be fully vocalized.' },
        { term: 'विसर्गः (Visarga)', definition: 'An unvoiced aspiration symbolized by two vertical dots (ः) in Devanagari, pronounced like a soft "h" echoing the preceding vowel.' }
      ],
      practiceQuestions: [
        'संस्कृतवर्णमालायां कति स्वराः कति च व्यञ्जनानि सन्ति? (How many vowels and consonants are there in the Sanskrit alphabet?)',
        'ह्रस्वस्वराणां दीर्घस्वराणां च भेदं सोदाहरणं स्पष्टीकुरुत। (Differentiate between short and long vowels with examples.)',
        'पञ्च वर्गाणां नामानि तन्मध्यगतान् वर्णान् च लिखत। (Name the five consonant classes and list the letters within them.)',
        'अन्तःस्थवर्णाः ऊष्मवर्णाः च के के सन्ति? (Which letters constitute the Antastha and Ushma categories?)'
      ],
      mcqs: [
        {
          question: 'संस्कृतभाषायां कति स्वराः स्वीक्रियन्ते? (How many primary vowels are recognized in standard introductory Sanskrit?)',
          options: ['१० (10)', '१३ (13)', '२५ (25)', '३३ (33)'],
          answer: 1,
          explanation: 'In traditional introductory Sanskrit grammar, 13 vowels (5 Hrasva + 8 Deergha) are identified.'
        },
        {
          question: 'कस्मिन् वर्गे \'ट, ठ, ड, ढ, ण\' वर्णाः आगच्छन्ति? (Which consonant class contains "Ta, Tha, Da, Dha, Na"?)',
          options: ['क-वर्गः', 'च-वर्गः', 'ट-वर्गः', 'प-वर्गः'],
          answer: 2,
          explanation: 'The retroflex consonants ट, ठ, ड, ढ, ण belong to the Tavarga (ट-वर्ग).'
        }
      ],
      flashcards: [
        { front: 'What are the four Antastha (अन्तःस्थ) letters in Sanskrit?', back: 'य, र, ल, व (Ya, Ra, La, Va).' },
        { front: 'What are the four Ushma (ऊष्म) letters in Sanskrit?', back: 'श, ष, स, ह (Sha, Sha, Sa, Ha).' },
        { front: 'What does the Visarga (ः) sign denote?', back: 'An unvoiced aspirate sound following a vowel (e.g., रामः -> Ramah).' }
      ]
    },
    {
      id: 'c6_san_ch2',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 2,
      chapterTitle: 'द्वितीयोऽध्यायः: संयुक्‍त-व्यञ्जनानि (Samyukta-Vyanjanani)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=2-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Focuses on conjunct consonants (Samyuktakshara / संयुक्त-व्यञ्जनानि) formed when two or more consonants combine without an intervening vowel. Teaches standard ligature orthography and common conjuncts such as क्ष (क् + ष्), त्र (त् + र्), ज्ञ (ज् + ञ्), श्र (श् + र्), द्ध (द् + ध्), and द्य (द् + य्), with contextual vocabulary building.',
      keyConcepts: [
        'Definition of Samyukta-Vyanjana: Blending of two or more pure consonants (हलन्त) before merging with a vowel (e.g., क् + ष् + अ = क्ष).',
        'Classical Compound Characters: क्ष (Ksha), त्र (Tra), ज्ञ (Gya/Jna), श्र (Shra).',
        'Vertical and Horizontal Ligatures: द्ध (द् + ध् as in शुद्ध, बुद्ध), द्य (द् + य् as in विद्या, उद्यान), प्र (प् + र् as in प्रकाश), द्व (द् + व् as in द्वार).',
        'Syllable Breakdown (वर्ण-विच्छेद): Deconstructing words into individual sounds (e.g., मित्रम् = म् + इ + त् + र् + अ + म्).',
        'Word Synthesis (वर्ण-संयोजन): Joining constituent phonemes into fluent Devanagari words.'
      ],
      definitions: [
        { term: 'संयुक्तव्यञ्जनम् (Samyukta-Vyanjanam)', definition: 'A conjunct consonant formed by the fusion of two or more vowelless consonants followed by a single vowel.' },
        { term: 'वर्ण-विच्छेदः (Varna-Vichheda)', definition: 'The grammatical technique of separating each vowel and consonant that constitutes a word.' },
        { term: 'हलन्त (Halanta)', definition: 'The diagonal stroke (्) beneath a Devanagari consonant indicating that it is vowelless (a pure consonant).' }
      ],
      practiceQuestions: [
        'संयुक्तव्यञ्जनं किम्? उदाहरणत्रयं दत्त्वा स्पष्टीकुरुत। (What is a conjunct consonant? Clarify with three examples.)',
        'वर्ण-विच्छेदं कुरुत: (a) विद्यालयः, (b) क्षत्रियः, (c) विज्ञानम्। (Perform letter separation for Vidyalaya, Kshatriya, and Vijnanam.)',
        'वर्ण-संयोजनं कुरुत: (a) प् + उ + स् + त् + अ + क् + अ + म्, (b) म् + इ + त् + र् + अ + म्। (Synthesize the given phonemes into whole words.)',
        '‘ज्ञ’ तथा ‘श्र’ वर्णयोः निर्माणं कैः वर्णैः भवति? (Which specific consonants merge to produce "Jna" and "Shra"?)'
      ],
      mcqs: [
        {
          question: '\'क्ष\' वर्णस्य निर्माणं काभ्यां व्यञ्जनाभ्यां भवति? (Which two consonants join to form "Ksha"?)',
          options: ['क् + स्', 'क् + ष्', 'च् + छ्', 'त् + र्'],
          answer: 1,
          explanation: 'क् + ष् = क्ष (as in क्षमा, वृक्ष, क्षत्रिय).'
        },
        {
          question: '\'ज् + ञ् + अ\' इत्यस्य संयुक्तवर्णः कः? (What is the conjunct letter formed by J + Nya + A?)',
          options: ['त्र', 'श्र', 'ज्ञ', 'द्य'],
          answer: 2,
          explanation: 'ज् + ञ् = ज्ञ (Jna / Gya, as in ज्ञान, ज्ञानी).'
        }
      ],
      flashcards: [
        { front: 'Break down the word \'मित्रम्\' (Mitram) into its constituent phonemes.', back: 'म् + इ + त् + र् + अ + म्' },
        { front: 'What letters form \'त्र\' (Tra)?', back: 'त् + र् + अ = त्र' },
        { front: 'What letters form \'श्र\' (Shra)?', back: 'श् + र् + अ = श्र' }
      ]
    },
    {
      id: 'c6_san_ch3',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 3,
      chapterTitle: 'तृतीयोऽध्यायः: एषः कः? एषा का? एतत् किम्? (Eshah Kah? Esha Ka? Etat Kim?)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=3-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces the three grammatical genders (Trilinga: Pullinga, Streelinga, Napumsakalinga) and demonstrative pronouns (Proximate: एषः, एषा, एतत्; Distant: सः, सा, तत्) in the singular form (Ekavachana). Students learn to identify objects, ask questions using interrogative pronouns (कः, का, किम्), and answer with proper gender agreement.',
      keyConcepts: [
        'Three Genders (त्रीणि लिङ्गानि): पुँल्लिङ्गः (Masculine), स्त्रीलिङ्गः (Feminine), नपुंस Kling (Neuter).',
        'Masculine Demonstratives: एषः (This - masc.), सः (That - masc.), कः (Who/What - masc. question). Example: एषः कः? एषः छात्रः। सः कः? सः शिक्षकः।',
        'Feminine Demonstratives: एषा (This - fem.), सा (That - fem.), का (Who/What - fem. question). Example: एषा का? एषा बालिका। सा का? सा अध्यापिका।',
        'Neuter Demonstratives: एतत् (This - neut.), तत् (That - neut.), किम् (What - neut. question). Example: एतत् किम्? एतत् फलम्। तत् किम्? तत् पुस्तकम्।',
        'Gender Identification: Akarant Masculine (बालकः, चषकः, गजः), Aakarant Feminine (लता, पेटिका, वाटिका), and Akarant Neuter (फलम्, पत्रम्, पुष्पम्).'
      ],
      definitions: [
        { term: 'पुँल्लिङ्गः (Pullingah)', definition: 'The masculine gender in Sanskrit grammar, used for male persons, animals, and inherently masculine nouns ending usually in Visarga (अकारान्त).' },
        { term: 'स्त्रीलिङ्गः (Streelingah)', definition: 'The feminine gender, typically ending in long vowels such as आकारान्त (आ) or ईकारान्त (ई).' },
        { term: 'नपुंसकलिङ्गः (Napumsakalingah)', definition: 'The neuter gender, typically ending in Anusvara or Halanta M (अकारान्त -म्) in nominative singular.' }
      ],
      practiceQuestions: [
        'संस्कृतभाषायां कति लिङ्गानि सन्ति? तेषां नामानि लिखत। (How many genders are there in Sanskrit? Write their names.)',
        'रिक्तस्थानानि पूरयत: (a) ___ कः? एषः बालकः। (b) ___ का? सा बालिका। (c) एतत् ___? एतत् कमलम्। (Fill in the blanks with appropriate pronouns.)',
        'पुँल्लिङ्ग-स्त्रीलिङ्ग-नपुंसकलिङ्गानां त्रीणि-त्रीणि उदाहरणानि लिखत। (Provide three examples each for masculine, feminine, and neuter nouns.)',
        '‘सः’, ‘सा’, ‘तत्’ इत्येतेषां सर्वनामपदानाम् अर्थान् वदत। (State the meanings of the pronouns "Sah", "Sa", and "Tat".)'
      ],
      mcqs: [
        {
          question: '\'एषा का?\' इति प्रश्नस्य उचितम् उत्तरं किम्? (What is the appropriate response to the question "Esha Ka?" for a feminine noun?)',
          options: ['एषः अश्वः', 'एषा घटिका', 'एतत् पुस्तकम्', 'सः छात्रः'],
          answer: 1,
          explanation: 'Since "एषा का?" asks for a nearby feminine noun, "एषा घटिका" (This is a clock) is grammatically concordant.'
        },
        {
          question: '\'पुष्पम्\' इति पदं कस्मिन् लिङ्गे अस्ति? (In which grammatical gender is the word "Pushpam"?)',
          options: ['पुँल्लिङ्गः', 'स्त्रीलिङ्गः', 'नपुंसकलिङ्गः', 'उभयलिङ्गः'],
          answer: 2,
          explanation: 'Nouns ending in "-म्" denoting inanimate botanical objects like पुष्पम् (flower), फलम् (fruit) are neuter (नपुंसकलिङ्ग).'
        }
      ],
      flashcards: [
        { front: 'What is the Sanskrit pronoun for "This" (Masculine)?', back: 'एषः (Eshah), e.g., एषः बालकः।' },
        { front: 'What is the Sanskrit pronoun for "That" (Feminine)?', back: 'सा (Sa), e.g., सा लता।' },
        { front: 'What interrogative pronoun is used for Neuter things (What)?', back: 'किम् (Kim), e.g., एतत् किम्? (What is this?)' }
      ]
    },
    {
      id: 'c6_san_ch4',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 4,
      chapterTitle: 'चतुर्थोऽध्यायः: अहं च त्वं च (Aham Ch Tvam Ch)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=4-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores conversational Sanskrit centered on first-person (अस्मद् - अहम् = I) and second-person (युष्मद् - त्वम् = You) pronouns with present tense (लट्-लकार) verb agreements. Students practice personal introductions, asking each other’s names, occupations, and actions using verbs like पठामि, पठसि, गच्छामि, गच्छसि, लिखावः, etc.',
      keyConcepts: [
        'First Person (उत्तम-पुरुषः): अहम् (I) pairs with verb termination \'-आमि\' in singular. Example: अहं पठामि (I read), अहं लिखामि (I write), अहं गच्छामि (I go).',
        'Second Person (मध्यम-पुरुषः): त्वम् (You) pairs with verb termination \'-सि\' in singular. Example: त्वं पठसि (You read), त्वं लिखसि (You write), त्वं कुत्र गच्छसि? (Where are you going?).',
        'Third Person (प्रथम-पुरुषः): सः/सा/तत् pairs with verb termination \'-ति\' in singular. Example: बालकः पठति, बालिका खेलति.',
        'Conversational Inquiries: भवतः नाम किम्? (What is your name? - to a male), भवत्याः नाम किम्? (What is your name? - to a female), मम नाम ___ अस्ति (My name is ___).',
        'Common Avyayas (Indeclinables): च (and), अपि (also), कुत्र (where), किम् (what), आम् (yes), न (no).'
      ],
      definitions: [
        { term: 'उत्तम-पुरुषः (Uttama-Purusha)', definition: 'The first grammatical person referring to the speaker (अहम् = I, आवाम् = we two, वयम् = we all).' },
        { term: 'मध्यम-पुरुषः (Madhyama-Purusha)', definition: 'The second grammatical person referring to the person addressed (त्वम् = you, युवाम् = you two, यूयम् = you all).' },
        { term: 'लट्-लकारः (Lat-Lakara)', definition: 'The present tense form of verbs in Sanskrit grammar, expressing actions happening in current time.' }
      ],
      practiceQuestions: [
        'संस्कृते स्वपरिचयं पञ्चवाक्येषु लिखत। (Write your personal introduction in Sanskrit in five sentences.)',
        'उचित-क्रियापदैः रिक्तस्थानानि पूरयत: (a) अहं पुस्तकं ___ (पठति/पठामि)। (b) त्वं कुत्र ___ (गच्छसि/गच्छति)?',
        '‘अहम्’ तथा ‘त्वम्’ सर्वनामपदे प्रयुज्य त्रीणि-त्रीणि वाक्यानि रचयत। (Construct three sentences each using "Aham" and "Tvam".)',
        '‘भवतः नाम किम्?’ तथा ‘भवत्याः नाम किम्?’ इत्यनयोः प्रश्नयोः कः भेदः? (What is the difference between "Bhavatah nama kim" and "Bhavatyah nama kim"?)'
      ],
      mcqs: [
        {
          question: '\'अहं जलं पिबामि\' इत्यत्र \'अहम्\' इत्यनेन सह कः लकारः पुरुषः च प्रयुक्तः? (Which person and tense suffix matches with "Aham"?)',
          options: ['प्रथमपुरुषः, -ति', 'मध्यमपुरुषः, -सि', 'उत्तमपुरुषः, -आमि', 'उत्तमपुरुषः, -मः'],
          answer: 2,
          explanation: 'In Lat Lakara (present tense), "अहम्" takes the Uttama Purusha singular suffix "-आमि" (पिबामि).'
        },
        {
          question: '\'त्वं किं करोषि?\' इत्यस्य हिन्दी-भावार्थः कः? (What is the meaning of "Tvam kim karoshi"?)',
          options: ['मैं क्या कर रहा हूँ?', 'तुम क्या करते हो / कर रहे हो?', 'वह क्या कर रहा है?', 'हम क्या करते हैं?'],
          answer: 1,
          explanation: '"त्वं किं करोषि?" means "What are you doing?".'
        }
      ],
      flashcards: [
        { front: 'How do you say "My name is..." in Sanskrit?', back: 'मम नाम [नाम] अस्ति। (Mama nama ... asti).' },
        { front: 'What verb ending pairs with \'त्वम्\' in the present tense?', back: '-सि (e.g., त्वं पठसि, त्वं धावसि).' },
        { front: 'What does \'च\' (Cha) mean in Sanskrit?', back: '\'And\', placed after the word (e.g., अहं च त्वं च = I and you).' }
      ]
    },
    {
      id: 'c6_san_ch5',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 5,
      chapterTitle: 'पञ्चमोऽध्यायः: सङ्ख्यागणना ननु सरला (Sankhyaganana Nanu Sarla)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=5-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Renders Sanskrit cardinal numerals (सङ्ख्यावाचक-शब्दाः) playful and effortless. Focuses on numbers 1 to 20 (एकम् to विंशतिः), teaching the crucial grammatical rule that numbers 1 through 4 change according to gender (एकः/एका/एकम्; द्वौ/द्वे/द्वे; त्रयः/तिस्रः/त्रीणि; चत्वारः/चतस्रः/चत्वारि), while numbers 5 (पञ्च) onwards retain a common form across all genders.',
      keyConcepts: [
        'Numbers 1 to 10: एकम् (1), द्वे (2), त्रीणि (3), चत्वारि (4), पञ्च (5), षट् (6), सप्त (7), अष्ट (8), नव (9), दश (10).',
        'Numbers 11 to 20: एकादश (11), द्वादश (12), त्रयोदश (13), चतुर्दश (14), पञ्चदश (15), षोडश (16), सप्तदश (17), अष्टादश (18), नवदश/एकोनविंशतिः (19), विंशतिः (20).',
        'Gender Variations for 1-4: 1 (एकः बालकः, एका बालिका, एकं फलम्); 2 (द्वौ बालको, द्वे बालिके, द्वे फले); 3 (त्रयः बालकाः, तिस्रः बालिकाः, त्रीणि फलानि); 4 (चत्वारः बालकाः, चतस्रः बालिकाः, चत्वारि फलानि).',
        'Invariance from 5 onwards: पञ्च पाण्डवाः, पञ्च अङ्गुल्यः, पञ्च फलानि—the numeral stays identical regardless of gender.',
        'Practical Enumeration: Counting fingers, days of the week, items in the classroom, and simple arithmetic counting games.'
      ],
      definitions: [
        { term: 'सङ्ख्यावाचक-शब्दाः (Sankhyavachaka-Shabdah)', definition: 'Numerical adjective words in Sanskrit that specify the precise count or quantity of nouns.' },
        { term: 'विंशतिः (Vimshatih)', definition: 'The cardinal number twenty (20) in Sanskrit.' },
        { term: 'एकोनविंशतिः (Ekonavimshatih)', definition: 'Nineteen (19), literally meaning "one less than twenty".' }
      ],
      practiceQuestions: [
        'संस्कृतभाषायां १ तः २० पर्यन्तं सङ्ख्याः लिखत। (Write numbers from 1 to 20 in Sanskrit.)',
        '१ तः ४ पर्यन्तं सङ्ख्यानां त्रिषु लिङ्गेषु रूपाणि लिखत। (Provide the forms of numbers 1 to 4 across all three genders.)',
        'उचितसङ्ख्यापदैः रिक्तस्थानानि पूरयत: (a) ___ (३) बालकाः क्रीडन्ति। (b) मम हस्ते ___ (५) अङ्गुल्यः सन्ति।',
        'महाभारते कति पाण्डवाः आसन्? संस्कृतेन उत्तरं लिखत। (How many Pandavas were there in the Mahabharata? Answer in Sanskrit.)'
      ],
      mcqs: [
        {
          question: '\'तिस्रः बालिकाः\' इत्यत्र \'तिस्रः\' इति सङ्ख्या कस्य लिङ्गस्य अस्ति? (To which gender does the number word "Tisrah" belong?)',
          options: ['पुँल्लिङ्गस्य', 'स्त्रीलिङ्गस्य', 'नपुंसकलिङ्गस्य', 'न कस्यापि'],
          answer: 1,
          explanation: '"तिस्रः" is the feminine form of number 3 (त्रयः for masc., तिस्रः for fem., त्रीणि for neut.).'
        },
        {
          question: '\'षोडश\' इति सङ्ख्यायाः अङ्के मूल्यं किम्? (What is the digit value of "Shodasha"?)',
          options: ['१४ (14)', '१५ (15)', '१६ (16)', '१८ (18)'],
          answer: 2,
          explanation: '"षोडश" represents the number 16 in Sanskrit.'
        }
      ],
      flashcards: [
        { front: 'How do you say "15" in Sanskrit?', back: 'पञ्चदश (Panchadasha).' },
        { front: 'How do you say "Three flowers" in Sanskrit?', back: 'त्रीणि फलानि / त्रीणि पुष्पाणि (Trini pushpani - neuter).' },
        { front: 'What is "one less than twenty" (19) called in Sanskrit?', back: 'नवदश अथवा एकोनविंशतिः (Ekonavimshatih).' }
      ]
    },
    {
      id: 'c6_san_ch6',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 6,
      chapterTitle: 'षष्ठोऽध्यायः: अहं प्रातः उत्तिष्‍ठामि (Aham Pratah Uttishthaami)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=6-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Focuses on the daily routine (दिनचर्या) of a disciplined student narrated in the first person. Teaches Sanskrit time expressions and sequential present tense action verbs: waking up early (प्रातः उत्तिष्ठामि), greeting parents (मातरं पितरं च नमामि), brushing teeth (दन्तधावनं करोमि), bathing (स्नानं करोमि), doing Surya Namaskara, studying, eating meals, and going to school.',
      keyConcepts: [
        'Dinacharya Vocabulary: उत्तिष्ठामि (I wake up), नमामि (I bow/salute), करोमि (I do), पिबामि (I drink), पठामि (I study), गच्छामि (I go), आगच्छामि (I return).',
        'Time & Sequence: प्रातः (in the morning), ततः (then/thereafter), सायं (in the evening), रात्रौ (at night).',
        'Filial Respect & Values: "मातृदेवो भव, पितृदेवो भव" (Honouring mother and father first thing upon waking up).',
        'Physical Wellness & Yoga: Early morning exercise (व्यायामः) and Surya Namaskara for mental clarity and health.',
        'Action Sentences: अहं प्रातः पञ्चवादने उत्तिष्ठामि। ततः ईश्वरं स्मरामि। अहं दुग्धं पिबामि, तत्पश्चात् विद्यालयं गच्छामि।'
      ],
      definitions: [
        { term: 'दिनचर्या (Dinacharya)', definition: 'The daily regimen or schedule of healthy and wholesome daily habits prescribed for balanced physical and mental growth.' },
        { term: 'प्रातःकालः (Pratah-Kalah)', definition: 'The early dawn or morning period of the day.' },
        { term: 'सूर्य-नमस्कारः (Surya-Namaskarah)', definition: 'A traditional sequence of yogic postures performed at sunrise saluting the vital energy of the Sun.' }
      ],
      practiceQuestions: [
        'भवन्तः प्रातः कदा उत्तिष्ठन्ति? (At what time do you wake up in the morning?)',
        'दिनचर्यायाः पञ्च प्रमुखाणि कार्याणि संस्कृतेन लिखत। (Write five major activities of your daily routine in Sanskrit.)',
        'उचितैः क्रियापदैः वाक्यनिर्माणं कुरुत: (a) अहं दुग्धं ___। (b) अहं विद्यालयं ___। (c) सायं वयं क्रीडाक्षेत्रे ___।',
        'प्रातःकाले मातापित्रोः वन्दनस्य किं महत्त्वम् अस्ति? (What is the cultural and moral significance of bowing to parents in the morning?)'
      ],
      mcqs: [
        {
          question: '\'अहं प्रातः उत्तिष्ठामि\' इत्यस्मिन् वाक्ये \'उत्तिष्ठामि\' इति पदे कः धातुः अस्ति? (What is the root verb in "Uttishthami"?)',
          options: ['उद् + स्था (तिष्ठ)', 'उद् + गम्', 'उद् + पठ्', 'उद् + लिख्'],
          answer: 0,
          explanation: 'The root is "स्था" (तिष्ठ्) with the prefix "उद्" meaning to stand up / rise.'
        },
        {
          question: '\'ततः\' इत्यव्ययपदस्य कः अर्थः? (What does the indeclinable word "Tatah" mean?)',
          options: ['कहाँ (Where)', 'उसके बाद / तब (Thereafter / then)', 'हमेशा (Always)', 'कभी नहीं (Never)'],
          answer: 1,
          explanation: '"ततः" means "then" or "thereafter" (after that).'
        }
      ],
      flashcards: [
        { front: 'How do you say "I go to school" in Sanskrit?', back: 'अहं विद्यालयं गच्छामि (Aham vidyalayam gachhami).' },
        { front: 'What does \'दन्तधावनम्\' mean?', back: 'Brushing teeth / cleaning teeth.' },
        { front: 'What is the Sanskrit term for "in the evening"?', back: 'सायङ्काले अथवा सायम् (Sayam).' }
      ]
    },
    {
      id: 'c6_san_ch7',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 7,
      chapterTitle: 'सप्तमोऽध्यायः: शूराः वयं धीराः वयम् (Shooraah Vayam Dhirah Vayam)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=7-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'A patriotic and inspiring metrical song (गीतम्) celebrating the courage, resilience, and unity of young Indians. Through rhythmic shlokas, children pledge to be valiant (शूराः), resolute and wise (धीराः), devoted to motherland India (देशभक्ताः), removing darkness and obstacles to lead the nation toward glory and enlightenment.',
      keyConcepts: [
        'Patriotic Virtues: शौर्यम् (valour), धैर्यम् (perseverance), त्यागः (sacrifice), and मातृभूमि-सेवा (service to the motherland).',
        'First Person Plural (वयम्): Use of "वयम्" (we all) with Uttama Purusha Bahuvachana verbs ending in \'-मः\' (गच्छामः, चरामः, नयामः).',
        'Poetic Rhythm and Recitation: Chanting metrical Sanskrit verses with proper laya, tala, and pronunciation.',
        'Overcoming Adversity: Marching forward undaunted by storms, mountains, or tribulations to protect truth and dharma.',
        'Core Shloka Theme: "शूराः वयं धीराः वयं, मातृभूमेः रक्षकाः वयम्। अग्रे-अग्रे गच्छामः, नवनिर्माणं कुर्मः।"'
      ],
      definitions: [
        { term: 'शूरः (Shoorah)', definition: 'A brave, heroic warrior who fearlessly protects truth, righteousness, and fellow beings.' },
        { term: 'धीरः (Dhirah)', definition: 'A steadfast person possessing wisdom, patience, and profound mental fortitude in the face of difficulties.' },
        { term: 'मातृभूमिः (Matribhumih)', definition: 'The sacred motherland (Janmabhumi) which sustains and nurtures all its citizens.' }
      ],
      practiceQuestions: [
        'अस्य गीतस्य प्रमुखः सन्देशः कः अस्ति? (What is the core message of this inspirational poem?)',
        '‘वयम्’ इति सर्वनामपदस्य प्रयोगं कृत्वा त्रीणि वाक्यानि लिखत। (Construct three sentences using the pronoun "Vayam".)',
        'बालकाः कस्य रक्षणाय सन्नद्धाः सन्ति? (For whose protection are the children standing resolute?)',
        'गीतस्य प्रथमं श्लोकं सस्वरं कण्ठस्थं कृत्वा लिखत। (Recite and write the opening verse of the song from memory.)'
      ],
      mcqs: [
        {
          question: '\'वयम्\' इति पदं कस्य सर्वनामस्य रूपम् अस्ति? (The word "Vayam" is a form of which base pronoun?)',
          options: ['युष्मद् (त्वम्)', 'अस्मद् (अहम्)', 'तद् (सः)', 'एतद् (एषः)'],
          answer: 1,
          explanation: '"वयम्" is the nominative plural (प्रथमा बहुवचन) of "अस्मद्" (अहम्, आवाम्, वयम् = I, We two, We all).'
        },
        {
          question: '\'शूराः वयं धीराः वयम्\' इति पद्यांशे \'धीराः\' इत्यस्य कः भावार्थः? (What does "Dhirah" mean in the poem?)',
          options: ['कायर (Cowardly)', 'धैर्यवन्तः / गम्भीराः (Steadfast and patient)', 'आलसी (Lazy)', 'निर्बलाः (Weak)'],
          answer: 1,
          explanation: '"धीराः" means steadfast, patient, and wise individuals who do not waver in difficulties.'
        }
      ],
      flashcards: [
        { front: 'What does "वयम्" mean in Sanskrit?', back: 'We all (First Person Plural).' },
        { front: 'Translate: "मातृभूमेः रक्षकाः वयम्"', back: 'We are the protectors of our motherland.' },
        { front: 'What verb ending corresponds to "वयम्" in the present tense?', back: '-मः (e.g., वयं पठामः, वयं चलामः).' }
      ]
    },
    {
      id: 'c6_san_ch8',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 8,
      chapterTitle: 'अष्टमोऽध्यायः: सः एव महान् चित्रकारः (Sah Eva Mahan Chitrakarah)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=8-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'A captivating didactic story highlighting creativity, art, and humility. A talented royal painter creates a masterpiece, but seeks true artistic perfection. An insightful master reveals that an artist who creates not just for royal vanity, but paints with empathy, deep devotion, and captures the living soul of nature is indeed the greatest painter (सः एव महान् चित्रकारः).',
      keyConcepts: [
        'Narrative Sanskrit Prose (कथा-साहित्यम्): Past and present tense storytelling combining dialogue and descriptive prose.',
        'Artistic Terminology: चित्रम् (painting), चित्रकारः (painter), तूलिका (paintbrush), वर्णाः (colors), सौन्दर्यम् (beauty).',
        'Humility in Excellence: True mastery lies in humility, continuous learning, and transcending ego.',
        'Third Person Narration: Use of सः (he), तस्य (his), तम् (him), अवदत् (he spoke), अपश्यत् (he saw).',
        'Moral Insight: Art is sacred; an artist is an instrument reflecting the sublime beauty of creation.'
      ],
      definitions: [
        { term: 'चित्रकारः (Chitrakarah)', definition: 'An artist or painter who creates visual representations with brushes and colors.' },
        { term: 'तूलिका (Tulika)', definition: 'A fine paintbrush or quill used for painting and delicate artistic rendering.' },
        { term: 'कला (Kala)', definition: 'Artistic creativity, craft, and aesthetic expression that elevates human consciousness.' }
      ],
      practiceQuestions: [
        'कः महान् चित्रकारः आसीत्? (Who was the great painter?)',
        'चित्रकारः किमर्थं खिन्नः अभवत्? (Why did the painter feel sorrowful or dissatisfied?)',
        'गुरोः उपदेशस्य सारः कः आसीत्? (What was the essence of the master’s advice?)',
        '‘तूलिका’ तथा ‘वर्णः’ इति पदयोः प्रयोगं कृत्वा द्वे वाक्ये रचयत। (Frame two sentences using "Tulika" and "Varnah".)'
      ],
      mcqs: [
        {
          question: 'चित्रनिर्माणे कस्य साधनस्य प्रयोगः भवति? (Which tool is primarily used in creating paintings?)',
          options: ['दण्डः', 'तूलिका', 'असिः', 'हलम्'],
          answer: 1,
          explanation: 'तूलिका (paint brush) is the instrument used by a painter (चित्रकारः) to apply colors.'
        },
        {
          question: '\'सः एव महान् चित्रकारः\' इत्यत्र \'महान्\' इति पदं किं वर्तते? (What is the grammatical part of speech of "Mahan" in the title?)',
          options: ['संज्ञा (Noun)', 'विशेषणम् (Adjective)', 'क्रिया (Verb)', 'अव्ययम् (Indeclinable)'],
          answer: 1,
          explanation: '"महान्" (great) is an adjective describing the masculine noun चित्रकारः (painter).'
        }
      ],
      flashcards: [
        { front: 'What is a paintbrush called in Sanskrit?', back: 'तूलिका (Tulika).' },
        { front: 'What does \'चित्रकारः\' mean?', back: 'A painter or artist.' },
        { front: 'What is the moral lesson of this chapter?', back: 'True artistic greatness comes from humility, empathy, and devotion, not from ego or flattery.' }
      ]
    },
    {
      id: 'c6_san_ch9',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 9,
      chapterTitle: 'नवमोऽध्यायः: अतिथिदेवो भव (Atithidevo Bhav)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=9-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Deeply explores the foundational Indian civilizational ethic of hospitality rooted in the Taittiriya Upanishad: "अतिथिदेवो भव" (Treat the guest as an embodiment of the divine). Narrates an uplifting story demonstrating warmth, selfless hospitality, respectful welcoming, offering of pure water and food (अन्नदानम्), and pleasant speech (प्रियभाषणम्) to every visitor regardless of status.',
      keyConcepts: [
        'Taittiriya Upanishad Injunction: "मातृदेवो भव। पितृदेवो भव। आचार्यदेवो भव। अतिथिदेवो भव।"',
        'Etymology of Atithi: "न तिथी यस्य सः अतिथिः" (One who arrives without a scheduled date or notice).',
        'Elements of Hospitality (सत्कारः): Offering welcoming words (स्वागतम्), seating (आसनम्), clean drinking water (पाद्यम्/जलम्), wholesome food (भोजनम्), and sweet speech (मधुरवाणी).',
        'Imperative Verbal Form (लोट्-लकार): \'भव\' (Be / Become) expressing reverence and auspicious injunctions.',
        'Indian Cultural Universality: Hospitality bridges differences and nurtures social harmony and unconditional empathy.'
      ],
      definitions: [
        { term: 'अतिथिः (Atithih)', definition: 'A guest who arrives at the doorstep without prior scheduling, honoured as a manifestation of the Divine.' },
        { term: 'सत्कारः (Satkarah)', definition: 'Respectful, courteous reception, honouring, and selfless service extended to a guest.' },
        { term: 'स्वागतम् (Swagatam)', definition: 'The traditional Sanskrit expression of heartfelt, auspicious welcome.' }
      ],
      practiceQuestions: [
        '‘अतिथिदेवो भव’ इति वाक्यं कस्मात् उपनिषदः उद्धृतम् अस्ति? (From which Upanishad is the injunction "Atithidevo Bhava" taken?)',
        'अतिथेः आगमने वयं किं कुर्मः? (What should we do when a guest arrives at our home?)',
        '‘अतिथिः’ इति शब्दस्य कः व्युत्पत्तिलभ्यः अर्थः? (What is the etymological meaning of the word "Atithi"?)',
        'भारतीयसंस्कृतौ अतिथि-सत्कारस्य किं स्थानम् अस्ति? (What place does hospitality occupy in Indian culture?)'
      ],
      mcqs: [
        {
          question: '\'अतिथिदेवो भव\' इति उपदेशः कस्मिन् उपनिषदि प्राप्यते? (In which Upanishad is the teaching "Atithidevo Bhava" found?)',
          options: ['तैत्तिरीयोपनिषदि', 'कठोपनिषदि', 'ईशावास्योपनिषदि', 'मुण्डकोपनिषदि'],
          answer: 0,
          explanation: 'The Shikshavalli of the Taittiriya Upanishad contains the famous moral commandments including "अतिथिदेवो भव".'
        },
        {
          question: 'गृहागताय अतिथये सर्वप्रथमं किं दीयते? (What is customary to offer first to a guest entering the home?)',
          options: ['शस्त्रम्', 'शीतल-जलं स्वागतं च', 'दण्डः', 'चिन्ता'],
          answer: 1,
          explanation: 'Refreshing clean water (जलम्) and an affectionate welcome (स्वागतम्) are the primary courtesies.'
        }
      ],
      flashcards: [
        { front: 'What does "अतिथिदेवो भव" mean?', back: 'Treat your guest as an embodiment of God.' },
        { front: 'How do you say "Welcome" in Sanskrit?', back: 'स्वागतम् (Swagatam).' },
        { front: 'What are the four reverential injunctions of the Taittiriya Upanishad?', back: 'मातृदेवो भव, पितृदेवो भव, आचार्यदेवो भव, अतिथिदेवो भव।' }
      ]
    },
    {
      id: 'c6_san_ch10',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 10,
      chapterTitle: 'दशमोऽध्यायः: बुद्धिः सर्वार्थसाधिका (Buddhih Sarvarthasadhika)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=10-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'A lively Panchatantra-style animal fable illustrating that intellect and presence of mind can overcome overwhelming physical brute force: "बुद्धिर्यस्य बलं तस्य, निर्बुद्धेस्तु कुतो बलम्?" A frail yet witty rabbit outsmarts a ferocious, arrogant lion by tricking him into jumping into a deep well after showing him his own reflection, liberating all forest creatures.',
      keyConcepts: [
        'Primacy of Intellect: Mental acumen, strategic thinking, and patience always triumph over thoughtless physical strength.',
        'Animal Characters: सिंहः (lion - भासुरकः), शशकः (hare/rabbit), मृगाः (deer/animals), वनम् (forest), कूपः (well).',
        'The Well Trick: Showing the lion his own reflection (प्रतिबिम्बम्) in deep water and convincing him it is a rival king.',
        'Past Tense Verb Forms (लङ्-लकार): आसीत् (there was), अगच्छत् (he went), अपश्यत् (he saw), अचिन्तयत् (he thought), अपतत् (he fell).',
        'Famous Subhashita Proverb: "बुद्धिर्यस्य बलं तस्य निर्बुद्धेस्तु कुतो बलम्। वने सिंहो मदोन्मत्तः शशकेन निपातितः॥"'
      ],
      definitions: [
        { term: 'बुद्धिः (Buddhih)', definition: 'Intellect, discernment, reason, and presence of mind capable of resolving crisis situations.' },
        { term: 'प्रतिबिम्बम् (Pratibimbam)', definition: 'An optical reflection, such as an image cast on the still surface of water or a mirror.' },
        { term: 'शशकः (Shashakah)', definition: 'A hare or rabbit, depicted in ancient Indian fables as an emblem of nimble wits and quick thinking.' }
      ],
      practiceQuestions: [
        'सिंहस्य नाम किम् आसीत्? सः वने किं करोति स्म? (What was the lion’s name, and what was he doing in the forest?)',
        'शशकः सिंहं कुत्र अनयत्? सः तत्र किं दर्शितवान्? (Where did the hare lead the lion, and what did he show him there?)',
        'सिंहः कूपे किमर्थम् अकूर्दत्? (Why did the lion leap into the well?)',
        '‘बुद्धिर्यस्य बलं तस्य’ इति श्लोकार्धस्य भावार्थं स्पष्टीकुरुत। (Explain the meaning of "He who possesses intellect possesses true strength".)'
      ],
      mcqs: [
        {
          question: 'मदोन्मत्तः सिंहः केन निपातितः? (By whom was the arrogant lion defeated and brought down?)',
          options: ['गजेन (By an elephant)', 'शशकेन (By a clever hare)', 'व्याघ्रेण (By a tiger)', 'धनुर्धरेण (By an archer)'],
          answer: 1,
          explanation: 'The small hare (शशकः) defeated the lion through intellect and tact.'
        },
        {
          question: 'सिंहः कूपजले किं दृष्ट्वा क्रुद्धः अभवत्? (What did the lion see in the well water that enraged him?)',
          options: ['स्वस्य प्रतिबिम्बम् (His own reflection)', 'मत्स्यम् (A fish)', 'सर्पम् (A snake)', 'कमलम् (A lotus)'],
          answer: 0,
          explanation: 'Seeing his own reflection (प्रतिबिम्बम्) and mistaking it for a rival challenger lion, he roared and jumped in.'
        }
      ],
      flashcards: [
        { front: 'Complete the proverb: "बुद्धिर्यस्य बलं तस्य..."', back: '...निर्बुद्धेस्तु कुतो बलम्। (He who has intellect has strength; where is strength for the foolish?)' },
        { front: 'What is a "well" called in Sanskrit?', back: 'कूपः (Kupah).' },
        { front: 'What is "reflection" in Sanskrit?', back: 'प्रतिबिम्बम् (Pratibimbam).' }
      ]
    },
    {
      id: 'c6_san_ch11',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 11,
      chapterTitle: 'एकादशोऽध्यायः: यः जानाति सः पण्डितः (Yah Janati Sah Panditah)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=11-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces ancient Sanskrit riddles (प्रहेलिकाः) and wit-sharpening Subhashitani. Through poetic wordplay, double meanings, and clever queries about common objects (such as an envelope/letter, eyeglasses, coconut, needle, and mirror), students develop analytical vocabulary and learn that true scholarship (पाण्डित्यम्) comes from keen observation, curiosity, and lateral thinking.',
      keyConcepts: [
        'Prahelika (प्रहेलिका / Riddles): Poetic word puzzles challenging the listener to decipher an answer through metaphorical clues.',
        'Classic Riddle: "अपदो दूरगामी च साक्षरो न च पण्डितः। अमुखः स्फुटवक्ता च यो जानाति सः पण्डितः॥" (Answer: पत्रम् / Written Letter).',
        'Coconut Riddle: "त्रिनेत्रधारी न च शूलपाणिः, त्वग्वस्त्रधारी न च सिद्धयोगी। जलं च बिभ्रन्न घटो न मेघः..." (Answer: नारिकेलम् / Coconut).',
        'Relative Pronouns: यः (He who) and सः (He) correlative construction in Sanskrit syntax.',
        'Vocabulary Enrichment: अपदः (footless), दूरगामी (travels far), साक्षरः (lettered/written), अमुखः (mouthless), स्फुटवक्ता (clear speaker).'
      ],
      definitions: [
        { term: 'प्रहेलिका (Prahelika)', definition: 'A riddle, enigma, or intellectual word puzzle crafted in verse to test wit and linguistic dexterity.' },
        { term: 'पण्डितः (Panditah)', definition: 'A wise person, scholar, or discerning thinker possessing profound insight and practical discernment.' },
        { term: 'स्फुटवक्ता (Sphutavakta)', definition: 'One who articulates thoughts clearly and unmistakably.' }
      ],
      practiceQuestions: [
        '‘अपदो दूरगामी च...’ इति प्रहेलिकायाः उत्तरं किम्? सविस्तरं भावार्थं लिखत। (What is the answer to the "Apado duragami" riddle? Explain the meaning.)',
        '‘नारिकेलम्’ इति उत्तरं भवति तादृशीं प्रहेलिकां लिखत। (Write the Sanskrit riddle whose solution is the coconut.)',
        'प्रहेलिकानां पठनेन बुद्धेः कः विकासः भवति? (How does reading and solving riddles sharpen the intellect?)',
        '‘यः जानाति सः पण्डितः’ इति शीर्षकस्य कः अभिप्रायः? (What is meant by the title "He who knows is a scholar"?)'
      ],
      mcqs: [
        {
          question: '\'अपदो दूरगामी च साक्षरो न च पण्डितः\' - अस्याः प्रहेलिकायाः उत्तरं किम्? (What is the answer to this famous riddle?)',
          options: ['पत्रम् (A letter)', 'अश्वः (A horse)', 'खगः (A bird)', 'दीपः (A lamp)'],
          answer: 0,
          explanation: 'पत्रम् (a written letter) has no legs yet travels far, has letters (साक्षर) but is not a scholar, has no mouth yet speaks clearly.'
        },
        {
          question: '\'त्रिनेत्रधारी न च शूलपाणिः\' इत्यस्य कः अर्थः? (What object has three eyes yet is not Lord Shiva?)',
          options: ['आम्रम् (Mango)', 'नारिकेलम् (Coconut)', 'कन्दुकम् (Ball)', 'मृदङ्गः (Drum)'],
          answer: 1,
          explanation: 'नारिकेलम् (coconut) has three distinctive spots resembling eyes, possesses a fibrous outer skin, and holds water inside.'
        }
      ],
      flashcards: [
        { front: 'What is a riddle called in Sanskrit?', back: 'प्रहेलिका (Prahelika).' },
        { front: 'What does "अपदः" mean?', back: 'One without feet (footless).' },
        { front: 'What is the answer to the riddle: "Water inside, three eyes, fibrous bark, but not Shiva"?', back: 'नारिकेलम् (Coconut).' }
      ]
    },
    {
      id: 'c6_san_ch12',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 12,
      chapterTitle: 'द्वादशोऽध्यायः: त्वम् आपणं गच्छ (Tvam Aapanam Gach)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=12-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Teaches conversational market transactions and the imperative mood (लोट्-लकार - commands and requests). A mother sends her child to the neighborhood market (आपणम्) to purchase vegetables and fruits. Students learn commercial vocabulary, names of produce, asking prices (कियत् मूल्यम्?), bargaining politely, weights and units, and giving gentle commands (गच्छ, आनय, ददातु, स्वीकरोतु).',
      keyConcepts: [
        'Imperative Mood (लोट्-लकारः): Used for orders, requests, and directions. Second Person Singular: गच्छ (Go!), आनय (Bring!), पठ (Read!), लिख (Write!). Polite Third Person: ददातु (Please give), स्वीकरोतु (Please take).',
        'Market Terminology: आपणः (market/shop), आपणिकः (shopkeeper), मूल्यम् (price), रूप्यकाणि (rupees), ग्राहकः (customer).',
        'Vegetables & Fruits (शाकानि फलानि च): आलूकम् (potato), रक्तफलम्/मरीचिका (tomato/chilli), पलाण्डुः (onion), कदलीफलम् (banana), आम्रफलम् (mango), द्राक्षाफलम् (grapes), सेवफलम् (apple).',
        'Transaction Phrases: "भ्रातः! अस्य आलूकस्य कियत् मूल्यम्?" (Brother, what is the price of these potatoes?), "दश रूप्यकाणि" (Ten rupees), "स्वीकरोतु धनम्" (Please accept the money).',
        'Courtesy & Civility: Use of धन्यवादः (thank you), कृपया (please), पुनर्मिलामः (see you again).'
      ],
      definitions: [
        { term: 'आपणः (Aapanah)', definition: 'A market, bazaar, or retail shop where commercial goods and provisions are bought and sold.' },
        { term: 'लोट्-लकारः (Lot-Lakara)', definition: 'The imperative mood in Sanskrit verb conjugation, used to express orders, permissions, requests, and gentle instructions.' },
        { term: 'मूल्यम् (Mulyam)', definition: 'The monetary price, cost, or monetary worth of an item in exchange.' }
      ],
      practiceQuestions: [
        'आपणिकस्य ग्राहकस्य च मध्ये वार्तालापं संस्कृतेन पञ्चवाक्येषु लिखत। (Write a five-sentence dialogue in Sanskrit between a customer and a shopkeeper.)',
        'पञ्चानां शाकानां पञ्चानां फलानां च नामानि संस्कृतेन लिखत। (List the names of five vegetables and five fruits in Sanskrit.)',
        'लोट्-लकारस्य मध्यमपुरुष-एकवचनस्य त्रीणि क्रियापदानि लिखत। (Write three verbs in the second person singular of the Lot Lakara imperative mood.)',
        '‘कियत् मूल्यम्?’ इति प्रश्नस्य प्रयोगः कुत्र भवति? (Where and why is the phrase "Kiyat mulyam?" used?)'
      ],
      mcqs: [
        {
          question: '\'आपणिकः\' इत्यस्य शब्दस्य कः अर्थः? (What is the meaning of the word "Aapanikah"?)',
          options: ['दुकानदार (Shopkeeper)', 'किसान (Farmer)', 'दर्जी (Tailor)', 'चिकित्सक (Doctor)'],
          answer: 0,
          explanation: '"आपणिकः" is the person who runs an आपण (shop), i.e., shopkeeper.'
        },
        {
          question: '\'त्वं पुस्तकम् आनय\' - अत्र \'आनय\' इति पदे कः लकारः अस्ति? (Which verb mood is used in "Aanaya"?)',
          options: ['लट्-लकारः (Present)', 'लोट्-लकारः (Imperative)', 'लङ्-लकारः (Past)', 'लृट्-लकारः (Future)'],
          answer: 1,
          explanation: '"आनय" (Bring!) is in the लोट्-लकार (Imperative mood, मध्यमपुरुष एकवचन).'
        }
      ],
      flashcards: [
        { front: 'How do you say "How much does this cost?" in Sanskrit?', back: 'अस्य कियत् मूल्यम्? (Asya kiyat mulyam?)' },
        { front: 'What is a shopkeeper called in Sanskrit?', back: 'आपणिकः (Aapanikah).' },
        { front: 'How do you say "Please give" politely in Sanskrit?', back: 'ददातु (Dadatu) or कृपया ददातु।' }
      ]
    },
    {
      id: 'c6_san_ch13',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 13,
      chapterTitle: 'त्रयोदशोऽध्यायः: पृथिव्यां त्रीणि रत्नानि (Pruthivyam Trini Ratnani)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=13-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores classical moral maxims (नीति-सुभाषितानि) highlighting what possesses genuine, eternal value in human life. Centered on the timeless verse: "पृथिव्यां त्रीणि रत्नानि जलमन्नं सुभाषितम्। मूढैः पाषाणखण्डेषु रत्नसंज्ञा विधीयते॥" Contrasts real civilizational wealth (clean water, wholesome food, and wise speech) with sparkling mineral stones, accompanied by other guiding shlokas on truth, charity, and noble friendship.',
      keyConcepts: [
        'The Three True Jewels: जलम् (pure water sustaining biological life), अन्नम् (grain/food sustaining energy), and सुभाषितम् (wise, uplifting sayings refining the intellect and character).',
        'Critique of Superficial Vanity: Foolish people (मूढाः) designate brittle, inanimate fragments of stone (पाषाणखण्डाः / diamonds, rubies) as "gems", ignoring the real treasures that preserve living beings.',
        'Characteristics of Subhashita: "सु + भाषितम्" = Eloquent, beneficial, noble speech that calms anger, dispels ignorance, and guides right action.',
        'Sanskrit Case Endings (सप्तमी विभक्ति): पृथिव्याम् (on the Earth), लोके (in the world), पाषाणखण्डेषु (in stone pieces).',
        'Ethical Living: The beauty of hands is charity (दानम्), not gold bracelets; the ornament of the neck is truth (सत्यम्), not pearl necklaces.'
      ],
      definitions: [
        { term: 'सुभाषितम् (Subhashitam)', definition: 'Well-spoken, wholesome, and insightful aphorisms of wisdom that inspire noble living (सुष्ठु भाषितम्).' },
        { term: 'पाषाणखण्डः (Pashanakhandah)', definition: 'A fragment or piece of rock/stone, metaphorically referring to mineral gems like diamonds or rubies.' },
        { term: 'मूढः (Mudhah)', definition: 'An ignorant, delusion-bound person who mistakes temporary external glitz for genuine lasting value.' }
      ],
      practiceQuestions: [
        'पृथिव्यां कानि त्रीणि रत्नानि सन्ति? (What are the three real jewels on Earth according to the shloka?)',
        'मूढैः केषु रत्नसंज्ञा विधीयते? (To what do foolish individuals give the name of "gems"?)',
        'सुभाषितस्य किं महत्त्वं मानवजीवने अस्ति? (What is the significance of Subhashita/wise sayings in human life?)',
        '‘हस्तस्य भूषणं दानं, सत्यं कण्ठस्य भूषणम्’ - अस्य श्लोकस्य व्याख्यां कुरुत। (Explain the shloka: "Charity is the ornament of the hand, truth of the throat".)'
      ],
      mcqs: [
        {
          question: 'वास्तविक-दृष्ट्या पृथिव्याः प्रमुखं रत्नं किम् अस्ति? (From a genuine perspective, which of the following is a true jewel of the Earth?)',
          options: ['स्वर्णम् (Gold)', 'जलम्, अन्नं, सुभाषितं च (Water, food, and wise sayings)', 'हीरकाणि (Diamonds)', 'रजतम् (Silver)'],
          answer: 1,
          explanation: 'According to the shloka, pure water, nutritious food, and wise words are Earth’s three real jewels.'
        },
        {
          question: '\'पाषाणखण्डेषु\' इत्यत्र का विभक्तिः किं च वचनम्? (Which grammatical case and number is in "Pashanakhandeshu"?)',
          options: ['तृतीया, एकवचनम्', 'पञ्चमी, द्विवचनम्', 'सप्तमी, बहुवचनम्', 'प्रथमा, एकवचनम्'],
          answer: 2,
          explanation: '"पाषाणखण्डेषु" is in Saptami Vibhakti (Locative case), plural number (बहुवचनम्), meaning "in stone pieces".'
        }
      ],
      flashcards: [
        { front: 'Recite the first line of the three jewels shloka.', back: 'पृथिव्यां त्रीणि रत्नानि जलमन्नं सुभाषितम्।' },
        { front: 'What is the true ornament of the hand (हस्तस्य भूषणम्)?', back: 'दानम् (Charity and giving).' },
        { front: 'What does "सुभाषितम्" literally mean?', back: 'Good, noble, and truthful speech (सु + भाषितम्).' }
      ]
    },
    {
      id: 'c6_san_ch14',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 14,
      chapterTitle: 'चतुर्दशोऽध्यायः: आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः (Aalasyam Hi Manushyanam Sharirasthah Mahan Ripuh)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=14-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Focuses on the philosophy of diligent action (उद्यमः / परिश्रमः) versus indolence (आलस्यम्). Centered on Bhartrihari’s famous verse: "आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः। नास्त्युद्यमसमो बन्धुः कृत्वा यं नावसीदति॥" Teaches that laziness is a mortal internal foe causing degradation, while steadfast enterprise and hard work are one’s truest, unfailing friends.',
      keyConcepts: [
        'The Inner Adversary: Indolence (आलस्यम्) resides inside the human body itself, sapping energy, delaying tasks, and eroding intellect and character.',
        'Industry as Supreme Ally: Enterprise/Hard work (उद्यमः / परिश्रमः) is the greatest kinsman (बन्धुः); one who engages in disciplined labor never suffers despair (नावसीदति).',
        'Action over Mere Wishing: "उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः। न हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः॥" (Tasks are accomplished through effort, not mere daydreaming; deer do not stroll into the mouth of a slumbering lion).',
        'Time Management & Procrastination: Complete tomorrow’s duty today, and afternoon’s duty in the forenoon (श्वः कार्यमद्य कुर्वीत पूर्वाह्णे चापराह्णिकम्).',
        'Grammatical Insights: षष्ठी विभक्ति (मनुष्याणाम् = of human beings), समानाधिकरण (महान् रिपुः = great enemy).'
      ],
      definitions: [
        { term: 'आलस्यम् (Aalasyam)', definition: 'Lethargy, sloth, and procrastination that prevent productive self-realization and duty.' },
        { term: 'उद्यमः (Udyamah)', definition: 'Persistent effort, purposeful industry, hard work, and dedicated exertion.' },
        { term: 'रिपुः (Ripuh)', definition: 'An adversary or enemy that undermines peace, potential, and welfare.' }
      ],
      practiceQuestions: [
        'मनुष्याणां शरीरस्थः महान् रिपुः कः अस्ति? (Who is the greatest enemy residing inside the human body?)',
        'कार्याणि कथं सिध्यन्ति? मनोरथैः अथवा परिश्रमेण? (How are tasks accomplished? Through daydreaming or diligent effort?)',
        '‘नास्त्युद्यमसमो बन्धुः’ - अस्य वाक्यस्य आशयं स्पष्टीकुरुत। (Clarify the import of "There is no relative or friend equal to purposeful effort".)',
        'सुप्तस्य सिंहस्य मुखे के न प्रविशन्ति? (Who does not enter into the mouth of a sleeping lion?)'
      ],
      mcqs: [
        {
          question: 'मनुष्याणां शरीरस्थः महान् शत्रुः कः? (Who is the greatest enemy living within humanity?)',
          options: ['क्रोधः', 'आलस्यम्', 'लोभः', 'अहङ्कारः'],
          answer: 1,
          explanation: 'As stated in the shloka: "आलस्यं हि मनुष्याणां शरीरस्थो महान् रिपुः" (Laziness is the great enemy within).'
        },
        {
          question: '\'उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः\' - अत्र \'मनोरथैः\' इत्यस्य कः अर्थः? (What does "Manorathaih" mean in the shloka?)',
          options: ['केवलं इच्छामात्रेण / सोचने से (Merely by wishing/daydreaming)', 'रथेन (By chariot)', 'धनेन (By wealth)', 'शस्त्रेण (By weapons)'],
          answer: 0,
          explanation: '"मनोरथैः" means by mere mental desires or wishing without executing practical action.'
        }
      ],
      flashcards: [
        { front: 'What is the greatest enemy residing inside humans according to Sanskrit Subhashita?', back: 'आलस्यम् (Sloth / Laziness).' },
        { front: 'Why does a sleeping lion go hungry?', back: 'Because "न हि सुप्तस्य सिंहस्य प्रविशन्ति मुखे मृगाः" — prey does not enter a sleeping lion’s mouth without hunting effort.' },
        { front: 'Who is the supreme friend equal to none in human life?', back: 'उद्यमः / परिश्रमः (Industry and hard work).' }
      ]
    },
    {
      id: 'c6_san_ch15',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 15,
      chapterTitle: 'पञ्चदशोऽध्यायः: माधवस्य प्रियम् अङ्गम् (Madhavasya Priyam Angam)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=15-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces anatomical vocabulary and sensorial faculties of the human body through an engaging dialogue featuring a curious boy named Madhava. Covers head (शिरः), eyes (नेत्रे), ears (कर्णौ), nose (नासिका), mouth/tongue (मुखम्/जिह्वा), hands (हस्तौ), and feet (पादौ), emphasizing how each organ performs a sacred duty to help others and perceive knowledge.',
      keyConcepts: [
        'Anatomy & Body Parts (शारीरिक-अङ्गानि): शिरः/मस्तकम् (head), नेत्रे/नयने (two eyes), कर्णौ (two ears), नासिका (nose), मुखम् (mouth), दन्ताः (teeth), जिह्वा (tongue), कण्ठः (neck), हस्तौ (two hands), पादौ (two feet), उदरम् (stomach).',
        'Dual Number (द्विवचनम्): Many body organs naturally occur in pairs, providing an ideal introduction to Sanskrit द्विवचन: नेत्रे पश्यतः (two eyes see), कर्णौ शृणुतः (two ears hear), हस्तौ कार्यं कुरुतः (two hands work), पादौ चलतः (two feet walk).',
        'Sensory Actions: नेत्रेभ्यां वयं पश्यामः (We see with our eyes), कर्णाभ्यां वयं शृणुमः (We hear with our ears), नासिकया वयं जिघ्रामः (We smell with our nose), जिह्वया वयं स्वादं विजानीमः (We taste with our tongue).',
        'Instrumental Case (तृतीया विभक्ति): नेत्राभ्याम् (with two eyes), हस्ताभ्याम् (with two hands), पादाभ्याम् (with two feet).',
        'Moral Sanctity of the Body: "शरीरमाद्यं खलु धर्मसाधनम्" (The body is indeed the primary vehicle for performing righteous duties).'
      ],
      definitions: [
        { term: 'द्विवचनम् (Dvivachanam)', definition: 'The unique grammatical dual number in Sanskrit used specifically when referring to exactly two entities or paired organs.' },
        { term: 'ज्ञानेन्द्रियाणि (Jnanendriyani)', definition: 'The five cognitive sense faculties: eyes (vision), ears (hearing), nose (smell), tongue (taste), and skin (touch).' },
        { term: 'कर्मेन्द्रियाणि (Karmendriyani)', definition: 'The physical action organs of the body: hands, feet, voice, excretion, and generation.' }
      ],
      practiceQuestions: [
        'मानवशरीरस्य पञ्च प्रमुख-अङ्गानां नामानि संस्कृतेन लिखत। (Name five major organs of the human body in Sanskrit.)',
        'वयं नेत्राभ्यां किं कुर्मः? कर्णाभ्यां च किं कुर्मः? (What do we do with our eyes and our ears?)',
        'शरीरस्य के अङ्गाः द्विवचने प्रयुज्यन्ते? (Which body organs are naturally expressed in the dual number?)',
        '‘शरीरमाद्यं खलु धर्मसाधनम्’ - अस्य वाक्यस्य कः अर्थः? (What does the adage "The body is the primary instrument of virtue" mean?)'
      ],
      mcqs: [
        {
          question: '\'कर्णाभ्यां वयं किं कुर्मः?\' (What do we do with our ears?)',
          options: ['पश्यामः (We see)', 'शृणुमः (We hear)', 'जिघ्रामः (We smell)', 'चलामः (We walk)'],
          answer: 1,
          explanation: 'With two ears (कर्णाभ्याम्), we listen/hear (शृणुमः).'
        },
        {
          question: '\'नेत्रे\' इति पदं कस्मिन् वचने अस्ति? (In which grammatical number is "Netre"?)',
          options: ['एकवचने', 'द्विवचने', 'बहुवचने', 'न कस्मिश्चित्'],
          answer: 1,
          explanation: '"नेत्रे" is the dual number (द्विवचनम्) representing two eyes (नेत्रम्, नेत्रे, नेत्राणि).'
        }
      ],
      flashcards: [
        { front: 'What is the Sanskrit term for "head"?', back: 'शिरः अथवा मस्तकम् (Shirah / Mastakam).' },
        { front: 'How do you say "We walk with two feet" in Sanskrit?', back: 'पादाभ्यां वयं चलामः (Padabhyam vayam chalamah).' },
        { front: 'What are the five sensory organs called in Sanskrit?', back: 'पञ्च ज्ञानेन्द्रियाणि (Chakshu, Shrotra, Ghrana, Rasana, Sparshana).' }
      ]
    },
    {
      id: 'c6_san_ch16',
      bookId: 'class6_sanskrit_deepakam',
      chapterNumber: 16,
      chapterTitle: 'षोडशोऽध्यायः: वृक्षाः सत्पुरुषाः इव (Vrukshah Satpurushah iv)',
      officialUrl: 'https://ncert.nic.in/textbook.php?fsde1=16-16',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Concludes the Class 6 curriculum with an exquisite ecological and ethical discourse: "वृक्षाः सत्पुरुषाः इव" (Trees are like saintly, noble beings). Explains how trees patiently endure harsh scorching sun to provide cooling shade, give sweet fruits to passersby, shelter birds and creatures, cleanse the air, and sacrifice everything selflessly for others, embodying the pinnacle of altruism (परोपकारः).',
      keyConcepts: [
        'Noble Altruism of Trees: "छायामन्यस्य कुर्वन्ति तिष्ठन्ति स्वयमातपे। फलान्यपि परार्थाय वृक्षाः सत्पुरुषा इव॥" (They stand in the scorching sun yet bestow shade upon others; their fruits exist solely for others, exactly like virtuous souls).',
        'Universal Beneficence: "परोपकाराय फलन्ति वृक्षाः परोपकाराय वहन्ति नद्यः। परोपकाराय दुहन्ति गावः परोपकारार्थमिदं शरीरम्॥"',
        'Parts of a Tree: मूलम् (roots), काण्डः (trunk), शाखाः (branches), पत्राणि (leaves), पुष्पाणि (flowers), फलानि (fruits).',
        'Environmental Protection (पर्यावरण-संरक्षणम्): Trees produce life-giving oxygen, summon rain clouds, prevent soil erosion, and shelter biodiversity.',
        'Sanskrit Similes (उपमा-अलङ्कार): Use of \'इव\' (like / as in "सत्पुरुषाः इव" - like noble persons).'
      ],
      definitions: [
        { term: 'परोपकारः (Paropakarah)', definition: 'Selfless service, benevolence, and doing good to other beings without expecting any reward in return.' },
        { term: 'सत्पुरुषः (Satpurushah)', definition: 'A noble, virtuous, and benevolent human being who dedicates life to truth and the welfare of society.' },
        { term: 'पादपः / वृक्षः (Padapah / Vrikshah)', definition: 'A tree or botanical plant; "पादपः" literally means one who drinks water through its feet (roots).' }
      ],
      practiceQuestions: [
        'वृक्षाणां स्वभावः कैः सह तुल्यः अस्ति? किमर्थम्? (With whom is the nature of trees compared, and why?)',
        'वृक्षाः परोपकाराय किं किं कुर्वन्ति? (What selfless gifts and actions do trees perform for the benefit of others?)',
        '‘परोपकाराय फलन्ति वृक्षाः...’ इति श्लोकस्य पूर्णं रूपं भावार्थं च लिखत। (Write the full shloka and meaning of "Paropakaraya phalanti vrikshah".)',
        'पर्यावरणस्य रक्षणाय वृक्षाणां किं महत्त्वं वर्तते? (What is the vital ecological importance of trees in protecting the environment?)'
      ],
      mcqs: [
        {
          question: '\'वृक्षाः सत्पुरुषाः इव\' - अत्र \'इव\' इत्यव्ययपदस्य कः अर्थः? (What is the meaning of the indeclinable "Iva"?)',
          options: ['के समान / की तरह (Like / as)', 'के बिना (Without)', 'के लिए (For)', 'कहाँ (Where)'],
          answer: 0,
          explanation: '"इव" is an Upamavachaka particle meaning "like" or "as" (like noble people).'
        },
        {
          question: 'वृक्षाः फलानि कस्य कृते यच्छन्ति? (For whose sake do trees bear and offer fruits?)',
          options: ['स्वस्य कृते (For themselves)', 'परार्थाय / परोपकाराय (For the welfare and nourishment of others)', 'विक्रयाय केवलम् (Only for sale)', 'कस्यापि न (For no one)'],
          answer: 1,
          explanation: 'Trees never consume their own fruits; they bear fruits selflessly for others (फलान्यपि परार्थाय).'
        }
      ],
      flashcards: [
        { front: 'What is the literal meaning of "पादपः" (tree)?', back: 'One that drinks water through its feet/roots (पादैः पिबति इति पादपः).' },
        { front: 'Recite: "परोपकाराय फलन्ति वृक्षाः..."', back: '...परोपकाराय वहन्ति नद्यः। परोपकाराय दुहन्ति गावः परोपकारार्थमिदं शरीरम्॥' },
        { front: 'Why are trees compared to noble souls (सत्पुरुषाः)?', back: 'Because they endure heat and distress themselves while selflessly giving shade, flowers, and fruits to all.' }
      ]
    }
  ]
};
