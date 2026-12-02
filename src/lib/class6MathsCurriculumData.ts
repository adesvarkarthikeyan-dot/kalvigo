import { Textbook } from './textbookCatalogue';

export const class6MathsTextbook: Textbook = {
  id: 'class6_maths_ganita_prakash',
  classLevel: 'Class 6',
  subject: 'Mathematics',
  title: 'Class 6 Mathematics (NCERT Ganita Prakash / गणित प्रकाश)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=0-10',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-10',
  status: 'active',
  chapterCount: 10,
  coverColor: 'from-blue-600 to-indigo-800',
  chapters: [
    {
      id: 'c6_m_ch1',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 1,
      chapterTitle: 'Patterns in Mathematics',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=1-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces the visual and numerical rhythm of mathematics. Students discover arithmetic and geometric sequences, odd and even patterns, triangular numbers (1, 3, 6, 10...), square numbers (1, 4, 9, 16...), cube numbers, and the famous Fibonacci / Virahanka sequence in sunflower spirals, pinecones, and architecture.',
      keyConcepts: [
        'Recognizing Numerical Patterns: Finding rules for increasing and decreasing number sequences.',
        'Figurate Numbers: Triangular numbers Tn = n(n + 1)/2; Square numbers Sn = n²; Cube numbers Cn = n³.',
        'Odd and Even Number Theorems: Sum of two odds is even; sum of consecutive odd numbers starting from 1 equals a perfect square (1 + 3 + 5 = 3² = 9).',
        'Virahanka-Fibonacci Sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21... where each term is the sum of the two preceding numbers, first documented by Indian prosodist Acharya Virahanka.',
        'Patterns in Nature & Art: Kolam patterns, rangoli symmetries, and phyllotaxis in plants.'
      ],
      formulae: [
        { name: 'n-th Triangular Number', formula: 'T_n = n(n + 1) / 2', explanation: 'Gives sum of first n natural numbers (e.g., T₄ = 4 × 5 / 2 = 10)' },
        { name: 'n-th Square Number', formula: 'S_n = n²', explanation: 'Sum of first n odd natural numbers (1 + 3 + ... + (2n - 1) = n²)' },
        { name: 'Virahanka-Fibonacci Recurrence', formula: 'F_n = F_{n-1} + F_{n-2}', explanation: 'Each term is the sum of previous two terms with F₁=1, F₂=1' }
      ],
      definitions: [
        { term: 'Triangular Number', definition: 'A figurate number that can be arranged in the shape of an equilateral triangle (1, 3, 6, 10, 15...).' },
        { term: 'Virahanka Sequence', definition: 'A sequence of numbers where each number after the first two is the sum of the preceding two; historically discovered by Virahanka while analyzing poetic meters.' },
        { term: 'Arithmetic Progression', definition: 'A sequence of numbers in which the difference between consecutive terms remains constant.' }
      ],
      practiceQuestions: [
        'Find the 6th and 7th triangular numbers using the formula Tn = n(n + 1)/2.',
        'Show by visual arrangement that the sum of any two consecutive triangular numbers is always a square number (e.g., T₂ + T₃ = 3 + 6 = 9 = 3²).',
        'Write down the first 8 terms of the Fibonacci sequence and identify which ones are even.',
        'What is the sum of the first 10 consecutive odd numbers without adding them one by one?'
      ],
      mcqs: [
        {
          question: 'What is the sum of the first 5 odd positive integers: 1 + 3 + 5 + 7 + 9?',
          options: ['20', '25', '30', '36'],
          answer: 1,
          explanation: 'The sum of the first n odd numbers is always n². For n = 5, the sum is 5² = 25.'
        },
        {
          question: 'In the sequence 1, 1, 2, 3, 5, 8, 13, what is the next term?',
          options: ['18', '20', '21', '24'],
          answer: 2,
          explanation: 'In the Fibonacci/Virahanka sequence, each term is the sum of the previous two: 8 + 13 = 21.'
        }
      ],
      flashcards: [
        { front: 'What is the 5th triangular number?', back: '15 (calculated as 5 × 6 / 2 = 15).' },
        { front: 'Why does 1 + 3 + 5 + 7 equal 16?', back: 'Because the sum of the first n odd numbers is n². Here n = 4, and 4² = 16.' },
        { front: 'Who was Acharya Virahanka?', back: 'An ancient Indian scholar and mathematician who described the Fibonacci sequence around the 6th-8th century while studying poetic syllables.' }
      ]
    },
    {
      id: 'c6_m_ch2',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 2,
      chapterTitle: 'Lines and Angles',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=2-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Develops visual-spatial reasoning by exploring geometric primitives: points, straight lines, line segments, rays, intersecting lines, and parallel lines. Investigates angle formation through rotations, classifications (acute, right, obtuse, straight, reflex, complete), and hands-on protractor angle measurement.',
      keyConcepts: [
        'Points, Lines, Rays, and Segments: A line extends indefinitely in both directions (AB↔), a ray starts at one point and extends infinitely (AB→), while a segment has two fixed endpoints (AB¯).',
        'Parallel and Intersecting Lines: Lines in the same plane that never meet regardless of extension are parallel (m ∥ n); lines crossing at a common point are intersecting.',
        'Angle as a Measure of Turn: Formed when two rays share a common origin vertex. Measured in degrees (°).',
        'Classification of Angles: Acute (< 90°), Right (= 90°), Obtuse (90° to 180°), Straight (= 180°), Reflex (180° to 360°), and Complete (= 360°).',
        'Complementary and Supplementary Angles: Pairs summing to 90° (complementary) or 180° (supplementary).'
      ],
      formulae: [
        { name: 'Complementary Angles', formula: '∠A + ∠B = 90°', explanation: 'Two angles are complements if their measures add to 90°' },
        { name: 'Supplementary Angles', formula: '∠A + ∠B = 180°', explanation: 'Two angles are supplements if their measures add to 180°' },
        { name: 'Complete Rotation', formula: '1 Full Turn = 360° = 4 Right Angles', explanation: 'Angular displacement for a full circle' }
      ],
      definitions: [
        { term: 'Collinear Points', definition: 'Three or more points that lie on the exact same straight line.' },
        { term: 'Ray', definition: 'A portion of a line that begins at a fixed starting point and continues endlessly in one direction.' },
        { term: 'Protractor', definition: 'A semi-circular instrument graduated from 0° to 180° used for measuring and constructing geometric angles.' }
      ],
      practiceQuestions: [
        'Name the angle formed by the hands of a clock at: (a) 3:00, (b) 6:00, (c) 1:00, (d) 7:00.',
        'Find the complement of an angle measuring 38°.',
        'Find the supplement of an angle measuring 115°.',
        'State two real-life examples each for: (a) parallel lines, (b) perpendicular lines, (c) acute angles.'
      ],
      mcqs: [
        {
          question: 'An angle measuring 135° is classified as which type of angle?',
          options: ['Acute angle', 'Right angle', 'Obtuse angle', 'Reflex angle'],
          answer: 2,
          explanation: 'Angles strictly between 90° and 180° are called obtuse angles.'
        },
        {
          question: 'If two angles are complementary and one angle measures 55°, what is the measure of the second angle?',
          options: ['25°', '35°', '45°', '125°'],
          answer: 1,
          explanation: 'Complementary angles add to 90°. Therefore, 90° - 55° = 35°.'
        }
      ],
      flashcards: [
        { front: 'What is a reflex angle?', back: 'An angle whose measure is greater than 180° but less than 360°.' },
        { front: 'What is the measure of a straight angle?', back: 'Exactly 180° (equivalent to two right angles).' },
        { front: 'How many endpoints does a line segment have?', back: 'Two fixed endpoints, giving it a definite measurable length.' }
      ]
    },
    {
      id: 'c6_m_ch3',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 3,
      chapterTitle: 'Number Play',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=3-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Invites students into the playful structure of arithmetic. Explores place value patterns, big numbers in Indian and International systems, rounding and estimations, BODMAS order of operations, magic squares, divisibility shortcuts, and mental math strategies.',
      keyConcepts: [
        'Indian & International Number Systems: Place value periods, comma placement, reading and writing numbers up to 8 and 9 digits (Crores and Millions).',
        'BODMAS / Order of Operations: Brackets, Orders (powers), Division, Multiplication, Addition, Subtraction.',
        'Magic Squares & Number Puzzles: Arranging numbers in a 3×3 grid such that every row, column, and diagonal yields the same magic constant M = n(n² + 1)/2.',
        'Divisibility Rules: Fast tests for 2, 3, 4, 5, 6, 8, 9, 10, and 11 without performing long division.',
        'Estimation in Daily Life: Rounding off numbers to the nearest 10, 100, or 1000 for realistic estimations.'
      ],
      formulae: [
        { name: 'System Equivalence', formula: '1 Million = 10 Lakhs; 1 Crore = 10 Millions', explanation: 'Translates Indian to International notation' },
        { name: '3x3 Magic Constant', formula: 'Magic Sum = 3 × Center Number = 15 (for 1 to 9)', explanation: 'Rule governing 3x3 normal magic squares' }
      ],
      definitions: [
        { term: 'Magic Square', definition: 'A square array of numbers where the sums of the numbers in each row, column, and main diagonal are all equal.' },
        { term: 'Place Value', definition: 'The numerical value that a digit has by virtue of its position in a number.' },
        { term: 'BODMAS', definition: 'An acronym mnemonic indicating the correct sequence in which mathematical operations must be executed.' }
      ],
      practiceQuestions: [
        'Write 7,45,23,891 in words according to the Indian System, and write 74,523,891 in words according to the International System.',
        'Evaluate the expression: 45 - [18 - {12 - (8 - 3)}].',
        'Check whether 918,234 is divisible by 9 and by 11 without actual division.',
        'Construct a 3×3 magic square using digits 1 to 9 where the magic sum is 15.'
      ],
      mcqs: [
        {
          question: 'What is 100 Lakhs equal to in the International system?',
          options: ['1 Million', '10 Millions', '100 Millions', '1 Billion'],
          answer: 1,
          explanation: '100 Lakhs = 10,000,000 = 10 Millions.'
        },
        {
          question: 'What is the value of 20 + 10 ÷ 2 - 3 × 4 according to BODMAS?',
          options: ['48', '13', '15', '22'],
          answer: 1,
          explanation: 'Division first: 10 ÷ 2 = 5; then multiplication: 3 × 4 = 12; then 20 + 5 - 12 = 13.'
        }
      ],
      flashcards: [
        { front: 'What is the test for divisibility by 11?', back: 'The difference between the sum of digits at odd places and sum of digits at even places must be 0 or a multiple of 11.' },
        { front: 'How many Lakhs make one Crore?', back: '100 Lakhs = 1 Crore.' },
        { front: 'What is the middle cell value in a 3×3 magic square using 1-9?', back: '5, and the magic sum of every line is 15.' }
      ]
    },
    {
      id: 'c6_m_ch4',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 4,
      chapterTitle: 'Data Handling and Presentation',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=4-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Teaches statistical literacy and graphical communication. Students learn systematic data collection, recording with tally marks (bundles of 5), organizing frequency distribution tables, constructing pictographs with scaling keys, drawing bar graphs with uniform width and spacing, and extracting analytical insights from charts.',
      keyConcepts: [
        'Data Types & Collection: Primary raw data collected firsthand versus secondary data extracted from records.',
        'Tally Marks & Frequency: Grouping in bundles of 5 (four vertical lines crossed by a diagonal) to count frequencies accurately.',
        'Pictographs: Using symbolic pictures to represent numerical counts, requiring a clear scale key (e.g., ☺ = 10 students).',
        'Bar Graphs: Horizontal or vertical bars of uniform width drawn on grid axes with uniform spacing; heights proportional to values.',
        'Data Interpretation: Finding minimum, maximum, range, mode, and identifying trends from visual charts.'
      ],
      formulae: [
        { name: 'Range of Data', formula: 'Range = Maximum Value - Minimum Value', explanation: 'Spread of data values' },
        { name: 'Scale Factor for Pictograph', formula: 'Number of Icons = Total Frequency / Key Value', explanation: 'Determines how many symbols to draw' }
      ],
      definitions: [
        { term: 'Data', definition: 'A collection of numerical facts, measurements, or observations gathered to give information.' },
        { term: 'Frequency', definition: 'The number of times a particular observation or entry occurs in a dataset.' },
        { term: 'Pictograph', definition: 'A visual representation of data using pictures or icons, where each symbol represents a set number of items.' }
      ],
      practiceQuestions: [
        'Given student counts: Cricket (25), Football (15), Badminton (20), Chess (10), represent this using a pictograph where ⚽ = 5 students.',
        'Explain why bars in a bar graph must have identical widths and equal spacing between them.',
        'The marks of 5 students in a test are 18, 12, 19, 15, 16. Find the range of marks.',
        'Interpret a given bar graph showing rainfall over 6 months to determine the wettest and driest months.'
      ],
      mcqs: [
        {
          question: 'If one book symbol in a pictograph represents 8 books, how many symbols are required to represent 56 books?',
          options: ['6', '7', '8', '9'],
          answer: 1,
          explanation: '56 ÷ 8 = 7 book symbols.'
        },
        {
          question: 'What is the special fifth mark in a tally count bundle called?',
          options: ['A vertical line', 'A cross or diagonal slash', 'A circle', 'A dot'],
          answer: 1,
          explanation: 'After 4 vertical tally marks, the 5th mark is drawn diagonally across the four to complete a bundle of 5.'
        }
      ],
      flashcards: [
        { front: 'Why are bar graphs preferred over raw lists of numbers?', back: 'They allow instant visual comparison, highlighting highs, lows, and trends at a single glance.' },
        { front: 'What is the frequency of an item?', back: 'The count of how many times that specific item appears in the gathered data.' },
        { front: 'What is the key rule for spacing in bar graphs?', back: 'Both the width of each bar and the gap between consecutive bars must remain uniform throughout.' }
      ]
    },
    {
      id: 'c6_m_ch5',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 5,
      chapterTitle: 'Prime Time',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=5-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Unravels the atoms of arithmetic: prime numbers and their fascinating mysteries. Covers factors, multiples, prime versus composite numbers, Sieve of Eratosthenes, prime factorization factor trees, Highest Common Factor (HCF/GCD), Lowest Common Multiple (LCM), co-primes, twin primes, and Goldbach’s famous conjecture.',
      keyConcepts: [
        'Prime vs Composite: Prime numbers have exactly two distinct factors: 1 and itself (2, 3, 5, 7, 11...). 1 is neither prime nor composite. 2 is the only even prime.',
        'Sieve of Eratosthenes: An ancient visual method to filter out all composite numbers and reveal primes up to any limit.',
        'Twin Primes & Co-Primes: Twin primes differ by 2 (e.g., 3 and 5; 11 and 13). Two numbers are co-prime if their HCF is 1 (e.g., 8 and 15).',
        'Fundamental Theorem of Arithmetic: Every composite number can be uniquely factored into a product of prime numbers.',
        'HCF and LCM: HCF is the greatest factor dividing both numbers; LCM is the smallest non-zero common multiple.'
      ],
      formulae: [
        { name: 'Fundamental HCF-LCM Product Rule', formula: 'Product of Two Numbers = HCF(a, b) × LCM(a, b)', explanation: 'Valid for any two positive integers' },
        { name: 'Prime Test Shortcut', formula: 'Test divisibility up to √n', explanation: 'If no prime ≤ √n divides n, then n is prime' }
      ],
      definitions: [
        { term: 'Prime Number', definition: 'A positive integer strictly greater than 1 that has no positive divisors other than 1 and itself.' },
        { term: 'Twin Primes', definition: 'Pairs of prime numbers that have a difference of exactly 2 between them (such as 5 & 7, 11 & 13, 17 & 19).' },
        { term: 'Co-prime Numbers', definition: 'Two numbers that share no common factors other than 1 (their HCF is 1).' }
      ],
      practiceQuestions: [
        'Find the prime factorization of 360 using the factor tree method.',
        'Find the HCF and LCM of 24 and 36, and verify that their product equals HCF × LCM.',
        'List all twin prime pairs between 1 and 50.',
        'Two bells toll together at intervals of 12 and 18 minutes respectively. If they toll together now, after how many minutes will they next toll together?'
      ],
      mcqs: [
        {
          question: 'Which of the following is the only even prime number?',
          options: ['0', '2', '4', '6'],
          answer: 1,
          explanation: '2 is the smallest prime number and the only even prime, as all other even numbers are divisible by 2.'
        },
        {
          question: 'If the HCF of two numbers is 6 and their LCM is 72, and one number is 24, what is the other number?',
          options: ['12', '18', '24', '36'],
          answer: 1,
          explanation: 'Number = (HCF × LCM) ÷ First Number = (6 × 72) ÷ 24 = 432 ÷ 24 = 18.'
        }
      ],
      flashcards: [
        { front: 'Why is 1 neither prime nor composite?', back: 'Because by definition, a prime number must have exactly two distinct factors; 1 has only one factor (itself).' },
        { front: 'What is Goldbach’s Conjecture?', back: 'An unsolved mathematical conjecture stating that every even integer greater than 2 can be expressed as the sum of two prime numbers (e.g., 10 = 3 + 7).' },
        { front: 'What are co-prime numbers?', back: 'Numbers that have no common factor other than 1 (their HCF is 1), such as 8 and 9.' }
      ]
    },
    {
      id: 'c6_m_ch6',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 6,
      chapterTitle: 'Perimeter and Area',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=6-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Develops intuitive and formulaic measurements for 2D geometry. Clarifies the distinction between boundary length (perimeter) and enclosed surface (area). Covers formulas for rectangles, squares, equilateral triangles, and regular polygons, along with grid-counting techniques for irregular shapes.',
      keyConcepts: [
        'Perimeter vs Area: Perimeter is linear 1D distance around the outer boundary (cm, m); Area is the 2D surface space covered (cm², m²).',
        'Perimeter of Polygons: Sum of all boundary edges. Regular polygon perimeter = (number of sides) × (length of one side).',
        'Area of Rectangles and Squares: Area of rectangle = Length × Breadth; Area of square = Side × Side.',
        'Constant Perimeter, Varying Area: Rectangles with the same perimeter can have different areas; a square encloses the maximum area for a given perimeter.',
        'Practical Problem Solving: Calculating fencing costs (perimeter) versus tiling/turfing costs (area).'
      ],
      formulae: [
        { name: 'Perimeter of Rectangle', formula: 'P = 2(l + b)', explanation: 'Sum of 2 lengths and 2 breadths' },
        { name: 'Perimeter of Square', formula: 'P = 4s', explanation: 'Four times the side length' },
        { name: 'Area of Rectangle', formula: 'A = l × b', explanation: 'Length multiplied by breadth' },
        { name: 'Area of Square', formula: 'A = s²', explanation: 'Side length squared' }
      ],
      definitions: [
        { term: 'Perimeter', definition: 'The continuous line forming the boundary of a closed geometric figure, measured in linear units.' },
        { term: 'Area', definition: 'The magnitude of the two-dimensional surface region enclosed inside a closed boundary, measured in square units.' },
        { term: 'Regular Polygon', definition: 'A polygon having all sides of equal length and all interior angles of equal measure.' }
      ],
      practiceQuestions: [
        'A rectangular park is 40 m long and 25 m wide. Find the cost of fencing it at ₹20 per meter, and cost of grass turfing at ₹15 per square meter.',
        'A wire of length 36 cm is bent to form: (a) a square, (b) an equilateral triangle. Find the side of each shape.',
        'Which figure has a larger area: a square of side 12 cm or a rectangle of dimensions 16 cm by 9 cm?',
        'How many square tiles of side 20 cm are needed to pave a floor measuring 4 m by 3 m?'
      ],
      mcqs: [
        {
          question: 'What is the perimeter of a regular hexagon with side 7 cm?',
          options: ['35 cm', '42 cm', '49 cm', '56 cm'],
          answer: 1,
          explanation: 'A regular hexagon has 6 equal sides: Perimeter = 6 × 7 = 42 cm.'
        },
        {
          question: 'If the area of a square is 64 cm², what is its perimeter?',
          options: ['16 cm', '24 cm', '32 cm', '48 cm'],
          answer: 2,
          explanation: 'Side = √64 = 8 cm. Perimeter = 4 × Side = 4 × 8 = 32 cm.'
        }
      ],
      flashcards: [
        { front: 'How are perimeter units different from area units?', back: 'Perimeter is measured in linear units (cm, m); area is measured in square units (cm², m²).' },
        { front: 'Formula for perimeter of an equilateral triangle?', back: 'Perimeter = 3 × side (3s).' },
        { front: 'For a given perimeter, which rectangle encloses the maximum area?', back: 'A square (when length equals breadth).' }
      ]
    },
    {
      id: 'c6_m_ch7',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 7,
      chapterTitle: 'Fractions',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=7-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Builds a robust fractional understanding. Explores part-whole relationships, fractions as division, representation on the number line, classification (proper, improper, mixed numbers), generating equivalent fractions, reducing to simplest terms, comparing like/unlike fractions, and adding/subtracting fractional quantities.',
      keyConcepts: [
        'Meaning of Fractions: Numerator represents parts chosen; Denominator represents total equal parts making up the whole.',
        'Proper, Improper, and Mixed Fractions: Proper (numerator < denominator, value < 1); Improper (numerator ≥ denominator, value ≥ 1); Mixed (combination of whole number and proper fraction).',
        'Number Line Representation: Dividing unit intervals into equal subdivisions to plot fractions.',
        'Equivalent Fractions: Multiplying or dividing both numerator and denominator by the same non-zero number (a/b = ka/kb).',
        'Operations on Fractions: Finding common denominator (LCM) to compare, add, and subtract unlike fractions.'
      ],
      formulae: [
        { name: 'Improper to Mixed', formula: 'a/b = Q + R/b', explanation: 'Quotient becomes whole part, remainder becomes numerator' },
        { name: 'Equivalent Fractions', formula: 'a/b = (a × k)/(b × k)', explanation: 'Value remains identical when scaled by non-zero k' },
        { name: 'Cross Multiplication Comparison', formula: 'a/b > c/d if a × d > b × c', explanation: 'Fast method to compare two fractions' }
      ],
      definitions: [
        { term: 'Proper Fraction', definition: 'A fraction where the numerator is strictly smaller than the denominator, representing less than one whole.' },
        { term: 'Equivalent Fractions', definition: 'Two or more fractions that represent the exact same portion or value despite having different numerators and denominators.' },
        { term: 'Simplest Form', definition: 'A fraction whose numerator and denominator have no common factor other than 1 (they are co-prime).' }
      ],
      practiceQuestions: [
        'Convert 23/5 into a mixed fraction, and convert 4 ⅔ into an improper fraction.',
        'Write three equivalent fractions of 4/7.',
        'Compare 5/8 and 7/12 by finding a common denominator or cross-multiplying.',
        'Evaluate: (a) 3/4 + 2/5, (b) 5/6 - 3/8.'
      ],
      mcqs: [
        {
          question: 'Which of the following is an improper fraction?',
          options: ['3/7', '5/9', '11/8', '2/5'],
          answer: 2,
          explanation: 'In 11/8, the numerator (11) is greater than the denominator (8), making it an improper fraction.'
        },
        {
          question: 'What is the sum of 1/3 and 1/6?',
          options: ['2/9', '1/2', '3/6', '2/6'],
          answer: 1,
          explanation: '1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2 in simplest form.'
        }
      ],
      flashcards: [
        { front: 'How to convert mixed fraction 3 ⅖ to improper?', back: '(3 × 5 + 2) / 5 = 17/5.' },
        { front: 'What makes two fractions "like fractions"?', back: 'They have the exact same denominator (e.g., 2/7 and 5/7).' },
        { front: 'What is the reciprocal of a fraction a/b?', back: 'b/a, such that (a/b) × (b/a) = 1.' }
      ]
    },
    {
      id: 'c6_m_ch8',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 8,
      chapterTitle: 'Playing with Constructions',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=8-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Develops geometric dexterity and precision using drafting instruments: graduated ruler, pair of compasses, dividers, and set-squares. Step-by-step constructions include circles with given radii, perpendicular bisectors of line segments, angle bisectors, and special standard angles (60°, 90°, 120°, 45°, 30°) without protractors.',
      keyConcepts: [
        'Geometric Tool Kit: Uses of ruler (drawing straight segments), compass (drawing circles/arcs and copying distances), divider (comparing lengths), and set-squares (drawing 30°-60°-90° and 45°-45°-90° angles).',
        'Constructing Circles & Concentric Circles: Using compass to fix center and radius; circles sharing identical center but different radii.',
        'Perpendicular Bisector: The locus line perpendicular to a line segment passing through its midpoint, constructed by intersecting compass arcs.',
        'Angle Bisector: A ray dividing an angle into two equal halves.',
        'Compass Angle Construction: Creating 60° by drawing an arc with radius equal to original circle radius, 120° by second step, 90° by bisecting 60°-120°, and 30°/45° by angle bisection.'
      ],
      formulae: [
        { name: 'Angle Bisection', formula: '∠Bisected = (Original Angle) / 2', explanation: 'Bisecting 60° yields 30°; bisecting 90° yields 45°' },
        { name: 'Radius to Diameter', formula: 'd = 2r', explanation: 'Diameter is twice the radius of a circle' }
      ],
      definitions: [
        { term: 'Perpendicular Bisector', definition: 'A line that cuts a given line segment into two equal halves at a 90° right angle.' },
        { term: 'Concentric Circles', definition: 'Circles that have the same common center point but different radius lengths.' },
        { term: 'Angle Bisector', definition: 'A ray or line that divides an angle into two congruent angles of equal measure.' }
      ],
      practiceQuestions: [
        'Construct a line segment of length 7.4 cm and construct its perpendicular bisector using ruler and compasses only.',
        'Draw an angle of 80° using a protractor and construct its angle bisector using compasses.',
        'Construct an angle of 60° and an angle of 90° using compass and ruler only, without using a protractor.',
        'Draw two concentric circles of radii 3 cm and 5 cm with the same center O.'
      ],
      mcqs: [
        {
          question: 'Which instrument is primarily used to draw arcs and circles of precise radius?',
          options: ['Protractor', 'Compass', 'Divider', 'Set-square'],
          answer: 1,
          explanation: 'A pair of compasses holds a pencil and pivots on a sharp point to draw precise arcs and circles.'
        },
        {
          question: 'If you bisect a constructed angle of 90°, what angle is formed?',
          options: ['30°', '45°', '60°', '75°'],
          answer: 1,
          explanation: 'Bisecting an angle divides it into two equal halves: 90° ÷ 2 = 45°.'
        }
      ],
      flashcards: [
        { front: 'How is a 60° angle constructed using compasses?', back: 'Draw an arc from a vertex point; without changing the compass width, draw a second arc intersecting the first. The line connecting the vertex to the intersection is 60°.' },
        { front: 'What is the function of the divider in a geometry box?', back: 'To measure and accurately compare the lengths of line segments without parallax error.' },
        { front: 'Every point on the perpendicular bisector of a segment is equidistant from...?', back: 'Both endpoints of that line segment.' }
      ]
    },
    {
      id: 'c6_m_ch9',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 9,
      chapterTitle: 'Symmetry',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=9-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores balance, harmony, and reflectional geometry. Teaches reflection symmetry (line symmetry), finding lines of symmetry in polygons (triangles, rectangles, squares, circles, alphabets), mirror reflection transformations, ink-blot symmetrical art, and an introduction to rotational symmetry in rangolis and wheels.',
      keyConcepts: [
        'Line of Symmetry (Axis of Symmetry): An imaginary fold line dividing a figure into two congruent mirror halves that match perfectly.',
        'Symmetry in Regular Polygons: An equilateral triangle has 3 lines of symmetry; a square has 4; a regular pentagon has 5; a regular n-sided polygon has n lines.',
        'Symmetry in Common Shapes: Rectangle has 2 (horizontal and vertical); Rhombus has 2 (along diagonals); Circle has infinitely many lines of symmetry passing through center.',
        'Mirror Reflection: Image distance behind the mirror equals object distance in front; left-right lateral orientation inversion.',
        'Symmetry in Daily Life: Butterflies, human faces, architectural monuments like the Taj Mahal, and folk rangoli.'
      ],
      formulae: [
        { name: 'Lines of Symmetry in Regular Polygons', formula: 'Lines of Symmetry = n', explanation: 'A regular polygon with n equal sides possesses exactly n lines of symmetry' },
        { name: 'Circle Symmetry', formula: 'Lines of Symmetry = ∞', explanation: 'Every diameter is an axis of reflection symmetry' }
      ],
      definitions: [
        { term: 'Line Symmetry', definition: 'A geometric property where a shape looks identical on both sides of a dividing mirror line.' },
        { term: 'Lateral Inversion', definition: 'The reversal of mirror images where the left side appears on the right and vice versa.' },
        { term: 'Rotational Symmetry', definition: 'When an object looks exactly the same after a partial rotation of less than 360° around its center.' }
      ],
      practiceQuestions: [
        'How many lines of symmetry do the following have: (a) Scalene triangle, (b) Isosceles triangle, (c) Equilateral triangle, (d) Square, (e) Rectangle, (f) Circle?',
        'Which capital letters of the English alphabet have: (a) only vertical symmetry, (b) only horizontal symmetry, (c) both?',
        'Describe how to create an ink-blot symmetrical design using folded paper.',
        'Explain why a parallelogram (non-rectangle) has no lines of symmetry even though its opposite sides are equal.'
      ],
      mcqs: [
        {
          question: 'How many lines of symmetry does a regular rectangle have?',
          options: ['1', '2', '4', 'Infinitely many'],
          answer: 1,
          explanation: 'A rectangle has exactly 2 lines of symmetry (connecting midpoints of opposite sides). Its diagonals are NOT lines of symmetry.'
        },
        {
          question: 'Which letter of the English alphabet has both horizontal and vertical lines of symmetry?',
          options: ['A', 'M', 'H', 'E'],
          answer: 2,
          explanation: 'The letter H can be folded vertically and horizontally into matching halves.'
        }
      ],
      flashcards: [
        { front: 'How many lines of symmetry does a circle have?', back: 'Infinite lines of symmetry (any line passing through its center).' },
        { front: 'How many lines of symmetry does a scalene triangle have?', back: 'Zero (no sides or angles are equal).' },
        { front: 'Why are the diagonals of a rectangle not lines of symmetry?', back: 'Folding along a diagonal does not make the two halves overlap perfectly.' }
      ]
    },
    {
      id: 'c6_m_ch10',
      bookId: 'class6_maths_ganita_prakash',
      chapterNumber: 10,
      chapterTitle: 'The Other Side of Zero',
      officialUrl: 'https://ncert.nic.in/textbook.php?fegp1=10-10',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Demystifies negative numbers and integers. Grounded in real-world contexts like sub-zero freezing temperatures, elevations below sea level, and bank debts vs deposits. Teaches representation of integers on the number line, ordering, absolute value, and rules for addition and subtraction using number line hops and colored counter models.',
      keyConcepts: [
        'Need for Negative Numbers: Real-world situations requiring opposing directions (profit vs loss, above vs below freezing point).',
        'Set of Integers (Z): ... -3, -2, -1, 0, +1, +2, +3 ... Zero is neither positive nor negative.',
        'Integer Number Line: Positive numbers lie to the right of zero; negative numbers lie to the left. Moving right increases value; moving left decreases value.',
        'Successor and Predecessor in Integers: Successor of -5 is -4; Predecessor of -5 is -6.',
        'Addition and Subtraction of Integers: (+a) + (+b) = +(a+b); (-a) + (-b) = -(a+b); adding opposites gives additive inverse: a + (-a) = 0; subtracting an integer is equivalent to adding its additive inverse: a - b = a + (-b).'
      ],
      formulae: [
        { name: 'Additive Inverse', formula: 'a + (-a) = 0', explanation: 'Opposite values cancel each other out' },
        { name: 'Subtracting a Negative', formula: 'a - (-b) = a + b', explanation: 'Subtracting a negative number turns into addition' },
        { name: 'Sign Product Rules', formula: '(+) × (+) = (+); (-) × (-) = (+); (+) × (-) = (-)', explanation: 'Like signs yield positive; unlike signs yield negative' }
      ],
      definitions: [
        { term: 'Integer', definition: 'A whole number from the complete set containing positive whole numbers, negative whole numbers, and zero.' },
        { term: 'Absolute Value', definition: 'The non-negative numerical distance of an integer from zero on the number line, denoted by |x|.' },
        { term: 'Additive Inverse', definition: 'The number that, when added to a given number, yields a sum of zero (the opposite number).' }
      ],
      practiceQuestions: [
        'Represent the following with appropriate signs: (a) A gain of ₹500, (b) 15°C below freezing point, (c) 250 m below sea level.',
        'Arrange the following integers in ascending order: -8, 5, 0, -12, 3, -1, 9.',
        'Compute using number line: (a) (-4) + 6, (b) 3 - 7, (c) (-2) + (-5).',
        'Find the value of: (a) (-30) + 18, (b) 45 - (-15), (c) (-12) - (-20).'
      ],
      mcqs: [
        {
          question: 'Which of the following integers is the largest?',
          options: ['-15', '-3', '-1', '-100'],
          answer: 2,
          explanation: '-1 is closest to zero from the negative side and lies furthest to the right on the number line.'
        },
        {
          question: 'What is the result of 15 - (-10)?',
          options: ['5', '-5', '25', '-25'],
          answer: 2,
          explanation: 'Subtracting a negative number is equivalent to adding: 15 - (-10) = 15 + 10 = 25.'
        }
      ],
      flashcards: [
        { front: 'What is the predecessor of -10?', back: '-11 (since -10 - 1 = -11).' },
        { front: 'What is the additive inverse of -47?', back: '+47, because (-47) + 47 = 0.' },
        { front: 'Which integer is neither positive nor negative?', back: 'Zero (0).' }
      ]
    }
  ]
};
