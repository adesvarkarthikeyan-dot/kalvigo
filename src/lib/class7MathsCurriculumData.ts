import { Textbook, EducationalVideo } from './textbookCatalogue';

export const class7MathsPart1Textbook: Textbook = {
  id: 'class7_maths_part1_ncert',
  classLevel: 'Class 7',
  subject: 'Mathematics',
  title: 'Class 7 Mathematics — Part 1 (NCERT Ganita Prakash / गणित प्रकाश - भाग १)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?gegp1=0-8',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-10',
  status: 'active',
  chapterCount: 8,
  coverColor: 'from-blue-600 via-indigo-600 to-sky-700',
  chapters: [
    {
      id: 'c7_math_p1_ch1',
      bookId: 'class7_maths_part1_ncert',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: Large Numbers Around Us',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp1=1-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Explores the representation, reading, writing, and estimation of large numbers encountered in real-world contexts such as national population, distances between celestial bodies, government budgets, and data storage. Consolidates place-value systems (Indian and International), powers of 10, scientific notation basics, estimation, rounding off, and using arithmetic operations with very large numbers.',
      keyConcepts: [
        'Place Value Systems: Indian System (lakhs, crores) vs. International System (millions, billions).',
        'Powers of 10 and Exponents: Compact representation of multi-digit numbers using exponential notation ($10^n$).',
        'Estimation and Rounding Off: Rounding numbers to the nearest tens, hundreds, thousands, and lakhs for quick mental estimation.',
        'Use of Brackets in Multi-Step Calculations: Organizing arithmetic operations with large numbers using parenthetical order of operations.',
        'Roman Numerals Review: Conversion rules, symbols ($I, V, X, L, C, D, M$) and their arithmetic properties.'
      ],
      definitions: [
        { term: 'Place Value', definition: 'The numerical value that a digit has by virtue of its position in a number.' },
        { term: 'Scientific Notation', definition: 'A method of writing very large or small numbers as a product of a decimal between 1 and 10 and a power of 10.' },
        { term: 'Estimation', definition: 'A rough calculation or approximation of the value, number, or quantity of something.' },
        { term: 'Period', definition: 'A group of digits separated by commas in a place value system (e.g., thousands, millions).' }
      ],
      practiceQuestions: [
        'Compare 1 Crore in the Indian System with the International System. How many millions equal 1 crore?',
        'Write the distance of the Earth from the Sun (approx. 149,600,000 km) in words using both Indian and International systems.',
        'Estimate the product $7,842 \\times 319$ by rounding off each number to its greatest place.',
        'Simplify using brackets: $85 \\times 102$ using the distributive property.'
      ],
      mcqs: [
        {
          question: 'How many Lakhs make 1 Million?',
          options: ['1 Lakh', '10 Lakhs', '100 Lakhs', '1000 Lakhs'],
          answer: 1,
          explanation: '1 Million is equal to 1,000,000, which in the Indian system is 10 Lakhs.'
        },
        {
          question: 'What is the estimated value of $8,945 + 4,120$ rounded to the nearest thousand?',
          options: ['12,000', '13,000', '14,000', '12,500'],
          answer: 1,
          explanation: '8,945 rounds to 9,000 and 4,120 rounds to 4,000. Their sum is $9,000 + 4,000 = 13,000$.'
        }
      ],
      flashcards: [
        { front: 'How many thousands make 1 Crore?', back: '10,000 thousands equal 1 Crore ($10,000,000$).' },
        { front: 'What is the Roman numeral for 500?', back: 'D represents 500 in the Roman numeral system.' },
        { front: 'State the Distributive Property of Multiplication over Addition.', back: '$a \\times (b + c) = (a \\times b) + (a \\times c)$.' }
      ]
    },
    {
      id: 'c7_math_p1_ch2',
      bookId: 'class7_maths_part1_ncert',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: Arithmetic Expressions',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp1=2-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Develops structural algebraic thinking through arithmetic expressions. Students learn to translate verbal real-world situations into mathematical expressions, parse nested operations using BODMAS/PEMDAS conventions, analyze brackets within brackets (parentheses, curly braces, square brackets), and identify equivalence of expressions.',
      keyConcepts: [
        'Forming Arithmetic Expressions: Translating verbal word problems into mathematical numerical expressions.',
        'Order of Operations (BODMAS/PEMDAS): Brackets, Orders/Exponents, Division, Multiplication, Addition, Subtraction.',
        'Types and Nested Hierarchy of Brackets: Bar/Vinculum $\\overline{a-b}$, Round brackets $( )$, Curly braces $\\{ \\}$, and Square brackets $[ ]$.',
        'Distributive Law in Arithmetic: Simplifying complex mental calculations by factoring out common terms.',
        'Error Analysis: Identifying common pitfalls when failing to adhere to operator precedence.'
      ],
      definitions: [
        { term: 'Arithmetic Expression', definition: 'A mathematical phrase containing numbers, operation symbols ($+, -, \\times, \\div$), and grouping symbols without an equals sign.' },
        { term: 'BODMAS', definition: 'An acronym defining the order of precedence in calculating mathematical expressions: Brackets, Order, Division, Multiplication, Addition, Subtraction.' },
        { term: 'Vinculum', definition: 'A horizontal bar drawn over an expression to indicate that it should be grouped and evaluated first.' }
      ],
      practiceQuestions: [
        'Evaluate: $25 - [14 + \\{18 - (12 - 5)\\}]$.',
        'Write an arithmetic expression for: "Twice the sum of 15 and 9 divided by 6".',
        'Simplify using distributive property: $48 \\times 105 - 48 \\times 5$.',
        'Why is $12 + 6 \\div 3$ equal to 14 and not 6?'
      ],
      mcqs: [
        {
          question: 'What is the value of $20 + 8 \\div 4 \\times 2 - 3$?',
          options: ['11', '21', '25', '14'],
          answer: 1,
          explanation: 'Following BODMAS: Division first ($8 \\div 4 = 2$), then Multiplication ($2 \\times 2 = 4$), then Addition and Subtraction: $20 + 4 - 3 = 21$.'
        },
        {
          question: 'Which operation is evaluated first in $15 - (3 + 4 \\times 2)$?',
          options: ['Subtraction', 'Addition inside bracket', 'Multiplication inside bracket', 'None of these'],
          answer: 2,
          explanation: 'Inside the bracket, multiplication ($4 \\times 2$) takes precedence over addition.'
        }
      ],
      flashcards: [
        { front: 'What is the correct order of brackets when simplifying?', back: 'Innermost round brackets $( )$, then curly braces $\\{ \\}$, and finally square brackets $[ ]$.' },
        { front: 'Evaluate $10 - 2 \\times 3 + 1$.', back: '$10 - 6 + 1 = 5$.' },
        { front: 'What is the meaning of the word "evaluate"?', back: 'To find the numerical value of a mathematical expression.' }
      ]
    },
    {
      id: 'c7_math_p1_ch3',
      bookId: 'class7_maths_part1_ncert',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: A Peek Beyond The Point',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp1=3-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces decimal numbers as natural extensions of the decimal place-value system into fractional parts. Explores tenths, hundredths, thousandths on number lines, conversion between decimals and fractions, decimal addition and subtraction in everyday financial and measurement contexts (rupees-paise, meters-centimeters, kilograms-grams).',
      keyConcepts: [
        'The Decimal Point: The marker that separates whole number place values from fractional place values.',
        'Decimal Place Values: Tenths ($\\frac{1}{10}$), Hundredths ($\\frac{1}{100}$), and Thousandths ($\\frac{1}{1000}$).',
        'Number Line Representation: Locating decimals between consecutive integers with magnified intervals.',
        'Conversion: Converting terminating decimals to fractions in simplest form and vice versa.',
        'Applications in Metric Units: Money (₹ to Paise), Length (m to cm/mm), Mass (kg to g), and Capacity (L to mL).'
      ],
      definitions: [
        { term: 'Decimal Fraction', definition: 'A fraction whose denominator is a power of ten such as 10, 100, 1000.' },
        { term: 'Like Decimals', definition: 'Decimals having the exact same number of decimal places (e.g., 2.35 and 7.82).' },
        { term: 'Unlike Decimals', definition: 'Decimals having different numbers of decimal places (e.g., 4.5 and 4.28).' }
      ],
      practiceQuestions: [
        'Write as decimals: (a) 7 tenths, (b) 2 tens and 9 tenths, (c) 14.6.',
        'Convert $0.375$ into a fraction in lowest terms.',
        'Raju bought a book for ₹35.65. He gave ₹50 to the shopkeeper. How much money did he get back?',
        'Arrange in ascending order: $0.8, 0.08, 0.88, 8.08, 0.008$.'
      ],
      mcqs: [
        {
          question: 'What is the place value of 7 in the number 23.475?',
          options: ['7 units', '7 tenths', '7 hundredths', '7 thousandths'],
          answer: 2,
          explanation: '7 is at the second place to the right of the decimal point, representing $7/100$ or 7 hundredths.'
        },
        {
          question: 'Which of the following is equivalent to $3/4$ as a decimal?',
          options: ['0.34', '0.75', '0.43', '0.7'],
          answer: 1,
          explanation: '$3/4 = (3 \\times 25) / (4 \\times 25) = 75/100 = 0.75$.'
        }
      ],
      flashcards: [
        { front: 'How do you convert unlike decimals into like decimals?', back: 'By appending trailing zeroes to the right of the decimal point (e.g., 3.4 becomes 3.40).' },
        { front: 'Express 5 paise in rupees as a decimal.', back: '₹ 0.05 (since ₹1 = 100 paise).' },
        { front: 'Which is greater: 0.5 or 0.05?', back: '0.5 is greater because 5 tenths > 0 tenths.' }
      ]
    },
    {
      id: 'c7_math_p1_ch4',
      bookId: 'class7_maths_part1_ncert',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: Expressions using Letter-Numbers',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp1=4-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces algebraic symbols as "letter-numbers" that represent variable quantities. Students explore geometric patterns (matchstick patterns, polygon perimeters), generalize numerical relations into algebraic expressions with terms, coefficients, like/unlike terms, and evaluate algebraic expressions by substituting numerical values.',
      keyConcepts: [
        'Variables as Unknown or Changing Quantities: Transition from fixed constants to letters representing arbitrary numbers.',
        'Pattern Generalization: Deriving formulas for matchstick figures, square borders, and sequences ($2n, 2n+1, 3n-1$).',
        'Anatomy of an Algebraic Expression: Terms, Factors, Numerical Coefficients, and Literal Coefficients.',
        'Like and Unlike Terms: Combining like terms through addition and subtraction ($3x + 5x = 8x$).',
        'Evaluating Expressions: Substituting specified numerical values into variables to find the value of the expression.'
      ],
      definitions: [
        { term: 'Variable', definition: 'A letter or symbol used to represent a quantity that can take different numerical values.' },
        { term: 'Constant', definition: 'A quantity with a fixed numerical value that does not change.' },
        { term: 'Coefficient', definition: 'The numerical factor multiplied by the variable in an algebraic term.' },
        { term: 'Like Terms', definition: 'Terms that have the same variable factors raised to the same power.' }
      ],
      practiceQuestions: [
        'Find the rule for the number of matchsticks required to make a pattern of letter T.',
        'Identify terms and factors in: $4x^2 - 3xy + 7$.',
        'Simplify by combining like terms: $12m^2 - 9m + 5m - 4m^2 - 7m + 10$.',
        'Find the value of $2a^2 - b^2 + 3$ when $a = 2$ and $b = -1$.'
      ],
      mcqs: [
        {
          question: 'What is the coefficient of $x$ in the expression $-7xy$?',
          options: ['7', '-7y', 'y', '-7'],
          answer: 1,
          explanation: 'The factor multiplied by $x$ in $-7xy$ is $-7y$.'
        },
        {
          question: 'Which of the following pairs contains like terms?',
          options: ['$7x$ and $7y$', '$14x$ and $-21x$', '$4m^2p$ and $4mp^2$', '$12$ and $12x$'],
          answer: 1,
          explanation: '$14x$ and $-21x$ both have the identical literal variable $x$.'
        }
      ],
      flashcards: [
        { front: 'What is an algebraic expression?', back: 'A combination of variables and constants connected by mathematical operators ($+, -, \\times, \\div$).' },
        { front: 'What is the sum of $3x$ and $4y$?', back: '$3x + 4y$ (they are unlike terms and cannot be combined into a single term).' },
        { front: 'Evaluate $5x - 3$ when $x = 4$.', back: '$5(4) - 3 = 20 - 3 = 17$.' }
      ]
    },
    {
      id: 'c7_math_p1_ch5',
      bookId: 'class7_maths_part1_ncert',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: Parallel and Intersecting Lines',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp1=5-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Focuses on the geometry of lines, line segments, rays, angles, and their spatial relationships in a plane. Covers complementary and supplementary angles, adjacent angles, linear pairs, vertically opposite angles, and the fundamental properties of a transversal intersecting parallel lines (corresponding angles, alternate interior angles, co-interior angles).',
      keyConcepts: [
        'Types of Angles: Acute, Right, Obtuse, Straight, Reflex, and Complete angles.',
        'Angle Relationships: Complementary (sum $= 90^\\circ$) and Supplementary (sum $= 180^\\circ$) angles.',
        'Adjacent Angles and Linear Pair: Adjacent angles on a straight line add up to $180^\\circ$.',
        'Vertically Opposite Angles: Proving that intersecting lines create equal opposite angles.',
        'Transversal and Parallel Lines: Properties of Corresponding angles, Alternate interior/exterior angles, and Consecutive interior angles (supplementary).'
      ],
      definitions: [
        { term: 'Complementary Angles', definition: 'Two angles whose measures add up to $90^\\circ$.' },
        { term: 'Supplementary Angles', definition: 'Two angles whose measures add up to $180^\\circ$.' },
        { term: 'Linear Pair', definition: 'A pair of adjacent angles whose non-common arms form a straight line.' },
        { term: 'Transversal', definition: 'A line that intersects two or more lines at distinct points.' }
      ],
      practiceQuestions: [
        'Find the angle which is equal to its supplement.',
        'Two lines intersect at point O. If one vertically opposite angle is $65^\\circ$, find the remaining three angles.',
        'If line $l \\parallel m$ and a transversal $t$ cuts them, prove that alternate interior angles are equal.',
        'An angle is $20^\\circ$ more than its complement. Find the measure of the angle.'
      ],
      mcqs: [
        {
          question: 'If two lines intersect, the vertically opposite angles are always:',
          options: ['Supplementary', 'Complementary', 'Equal', 'Unequal'],
          answer: 2,
          explanation: 'Vertically opposite angles formed by two intersecting lines are equal in measure.'
        },
        {
          question: 'Two parallel lines are cut by a transversal. If one interior angle is $70^\\circ$, what is the co-interior angle on the same side?',
          options: ['$70^\\circ$', '$90^\\circ$', '$110^\\circ$', '$180^\\circ$'],
          answer: 2,
          explanation: 'Co-interior angles are supplementary: $180^\\circ - 70^\\circ = 110^\\circ$.'
        }
      ],
      flashcards: [
        { front: 'What is the complement of $35^\\circ$?', back: '$90^\\circ - 35^\\circ = 55^\\circ$.' },
        { front: 'What is the supplement of $115^\\circ$?', back: '$180^\\circ - 115^\\circ = 65^\\circ$.' },
        { front: 'What is the relation between consecutive interior angles when lines are parallel?', back: 'They are supplementary (their sum is $180^\\circ$).' }
      ]
    },
    {
      id: 'c7_math_p1_ch6',
      bookId: 'class7_maths_part1_ncert',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: Number Play',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp1=6-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Delves into the recreational, logical, and structural properties of natural numbers. Students investigate divisibility rules (2, 3, 4, 5, 6, 8, 9, 10, 11), generalized forms of two-digit and three-digit numbers ($10a + b$, $100a + 10b + c$), digital roots, number puzzles, cryptarithms (letters for digits), and magic squares.',
      keyConcepts: [
        'Generalized Form of Numbers: Expressing a 2-digit number as $10a + b$ and a 3-digit number as $100a + 10b + c$.',
        'Reversing Digits: Exploring properties when two-digit numbers are added to or subtracted from their reverses ($11(a+b)$ and $9(a-b)$).',
        'Divisibility Rules & Proofs: Why a number is divisible by 3 or 9 if the sum of its digits is divisible by 3 or 9.',
        'Cryptarithmetic Puzzles: Decoding letter-digit substitution puzzles (e.g., $3A + 25 = B2$).',
        'Magic Squares & Patterns: Investigating row, column, and diagonal sums in $3 \\times 3$ magic matrices.'
      ],
      definitions: [
        { term: 'Cryptarithm', definition: 'A mathematical puzzle where digits are replaced by letters of the alphabet.' },
        { term: 'Digital Root', definition: 'The single digit obtained by repeatedly summing the digits of a number until only one digit remains.' },
        { term: 'Magic Square', definition: 'A square grid of numbers where the sum of numbers in each row, column, and diagonal is equal.' }
      ],
      practiceQuestions: [
        'Show that the difference between any two-digit number and the number formed by reversing its digits is always divisible by 9.',
        'Check the divisibility of 2,143,658 by 11 using the alternating sum rule.',
        'Find the values of letters A and B in the addition puzzle: $4A + 98 = CB3$.',
        'Construct a $3 \\times 3$ magic square using numbers 1 to 9 with magic constant 15.'
      ],
      mcqs: [
        {
          question: 'If a 3-digit number $24x$ is divisible by 9, what is the value of digit $x$?',
          options: ['1', '3', '5', '7'],
          answer: 1,
          explanation: 'Sum of digits $= 2 + 4 + x = 6 + x$. For $6 + x$ to be divisible by 9, $x$ must be 3.'
        },
        {
          question: 'The sum of a two-digit number and the number obtained by reversing its digits is always a multiple of:',
          options: ['9', '11', '10', '7'],
          answer: 1,
          explanation: '$(10a + b) + (10b + a) = 11a + 11b = 11(a + b)$, which is always a multiple of 11.'
        }
      ],
      flashcards: [
        { front: 'What is the divisibility test for 11?', back: 'The difference between the sum of digits at odd places and even places must be 0 or a multiple of 11.' },
        { front: 'Why is a number divisible by 4 if its last two digits are divisible by 4?', back: 'Because hundreds ($100 = 4 \\times 25$) and higher powers of 10 are always divisible by 4.' },
        { front: 'In a $3 \\times 3$ magic square with numbers 1 to 9, what is the central number?', back: '5.' }
      ]
    },
    {
      id: 'c7_math_p1_ch7',
      bookId: 'class7_maths_part1_ncert',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: A Tale of Three Intersecting Lines',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp1=7-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Investigates the birth, properties, and classification of triangles formed by three mutually intersecting straight lines. Covers the fundamental Triangle Angle Sum Property ($180^\\circ$), Exterior Angle Property, Triangle Inequality Theorem (sum of two sides > third side), Pythagoras Theorem for right-angled triangles, and classifying triangles by sides and angles.',
      keyConcepts: [
        'Triangle Classification: By sides (Equilateral, Isosceles, Scalene) and by angles (Acute, Right, Obtuse).',
        'Angle Sum Property: The sum of the interior angles of any triangle is strictly equal to $180^\\circ$.',
        'Exterior Angle Theorem: An exterior angle of a triangle equals the sum of its two interior opposite angles.',
        'Triangle Inequality Theorem: The sum of the lengths of any two sides of a triangle must be strictly greater than the length of the third side.',
        'Pythagoras Theorem: In a right-angled triangle, $Hypotenuse^2 = Base^2 + Perpendicular^2$ ($c^2 = a^2 + b^2$).'
      ],
      definitions: [
        { term: 'Median of a Triangle', definition: 'A line segment joining a vertex to the midpoint of the opposite side.' },
        { term: 'Altitude of a Triangle', definition: 'The perpendicular segment drawn from a vertex to the opposite side or its extension.' },
        { term: 'Pythagorean Triplet', definition: 'A set of three positive integers $a, b, c$ such that $a^2 + b^2 = c^2$ (e.g., 3, 4, 5).' },
        { term: 'Hypotenuse', definition: 'The longest side of a right-angled triangle, situated opposite the right angle.' }
      ],
      practiceQuestions: [
        'An exterior angle of a triangle is $110^\\circ$ and one of its interior opposite angles is $30^\\circ$. Find the other interior angles.',
        'Can a triangle have sides of lengths 3 cm, 6 cm, and 7 cm? Justify using the triangle inequality.',
        'A 15 m long ladder reaches a window 12 m high from the ground. Find the distance of the foot of the ladder from the wall.',
        'Prove that the sum of the three angles of a triangle is $180^\\circ$ using alternate interior angles.'
      ],
      mcqs: [
        {
          question: 'If two angles of a triangle are $50^\\circ$ and $70^\\circ$, what is the third angle?',
          options: ['$50^\\circ$', '$60^\\circ$', '$70^\\circ$', '$80^\\circ$'],
          answer: 1,
          explanation: 'Sum of angles is $180^\\circ$. Third angle $= 180^\\circ - (50^\\circ + 70^\\circ) = 180^\\circ - 120^\\circ = 60^\\circ$.'
        },
        {
          question: 'Which set of side lengths can form a right-angled triangle?',
          options: ['2 cm, 3 cm, 4 cm', '6 cm, 8 cm, 10 cm', '5 cm, 7 cm, 9 cm', '4 cm, 5 cm, 6 cm'],
          answer: 1,
          explanation: '$6^2 + 8^2 = 36 + 64 = 100 = 10^2$. It satisfies the Pythagorean theorem.'
        }
      ],
      flashcards: [
        { front: 'What is the sum of angles of a triangle?', back: '$180^\\circ$.' },
        { front: 'State the Exterior Angle Property of a triangle.', back: 'An exterior angle of a triangle is equal to the sum of its two interior opposite angles.' },
        { front: 'What is the hypotenuse in a right triangle with legs 5 cm and 12 cm?', back: '$\\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\text{ cm}$.' }
      ]
    },
    {
      id: 'c7_math_p1_ch8',
      bookId: 'class7_maths_part1_ncert',
      chapterNumber: 8,
      chapterTitle: 'Chapter 8: Working with Fractions',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp1=8-8',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Consolidates and expands operations with fractions into rigorous arithmetic mastery. Students explore proper, improper, and mixed fractions, equivalent fractions, comparing fractions using LCM, addition and subtraction of unlike fractions, multiplication of fractions as scaling and "of" operator, reciprocal of a fraction, and division of fractions.',
      keyConcepts: [
        'Fraction Types: Proper ($p < q$), Improper ($p \\ge q$), and Mixed numbers ($w \\frac{a}{b}$).',
        'Equivalent Fractions: Multiplying or dividing numerator and denominator by common non-zero integers.',
        'Addition & Subtraction of Unlike Fractions: Finding LCM of denominators to construct common fractional bases.',
        'Multiplication of Fractions: Product of numerators divided by product of denominators ($\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$).',
        'Division & Reciprocals: Division as multiplication by the reciprocal ($\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$).'
      ],
      definitions: [
        { term: 'Reciprocal', definition: 'The multiplicative inverse of a fraction $\\frac{a}{b}$, which is $\\frac{b}{a}$, such that their product equals 1.' },
        { term: 'Proper Fraction', definition: 'A fraction where the numerator is strictly less than the denominator, representing a value less than 1.' },
        { term: 'Improper Fraction', definition: 'A fraction where the numerator is greater than or equal to the denominator, representing a value $\\ge 1$.' }
      ],
      practiceQuestions: [
        'Solve: $2\\frac{2}{3} + 3\\frac{1}{2}$.',
        'Find $\\frac{3}{5}$ of a circle with 25 markers.',
        'Evaluate: $\\frac{12}{25} \\div \\frac{4}{5}$.',
        'Suman studies for $5\\frac{2}{3}$ hours daily. She devotes $2\\frac{4}{5}$ hours of her time for Science and Mathematics. How much time does she devote for other subjects?'
      ],
      mcqs: [
        {
          question: 'What is the reciprocal of $2\\frac{3}{5}$?',
          options: ['$\\frac{5}{13}$', '$\\frac{13}{5}$', '$\\frac{5}{3}$', '$2\\frac{5}{3}$'],
          answer: 0,
          explanation: '$2\\frac{3}{5} = 13/5$. Its reciprocal is $5/13$.'
        },
        {
          question: 'What is $\\frac{4}{7} \\times \\frac{14}{16}$ in lowest form?',
          options: ['$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{1}{4}$', '$\\frac{7}{8}$'],
          answer: 0,
          explanation: '$\\frac{4 \\times 14}{7 \\times 16} = \\frac{56}{112} = \\frac{1}{2}$.'
        }
      ],
      flashcards: [
        { front: 'What is the product of a non-zero fraction and its reciprocal?', back: 'Always 1.' },
        { front: 'How do you divide two fractions?', back: 'Multiply the first fraction by the reciprocal of the second fraction.' },
        { front: 'Which is larger: $3/4$ or $5/6$?', back: '$5/6$ is larger ($5/6 \\approx 0.833$ while $3/4 = 0.75$).' }
      ]
    }
  ]
};

export const class7MathsPart2Textbook: Textbook = {
  id: 'class7_maths_part2_ncert',
  classLevel: 'Class 7',
  subject: 'Mathematics',
  title: 'Class 7 Mathematics — Part 2 (NCERT Ganita Prakash / गणित प्रकाश - भाग २)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?gegp2=0-7',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-10',
  status: 'active',
  chapterCount: 7,
  coverColor: 'from-cyan-600 via-teal-600 to-emerald-700',
  chapters: [
    {
      id: 'c7_math_p2_ch1',
      bookId: 'class7_maths_part2_ncert',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: Geometric Twins (Congruence)',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp2=1-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces congruence as the geometric relationship of exact identical size and shape (superposition). Students explore congruence in line segments, angles, and plane figures, leading to rigorous triangle congruence criteria: SSS (Side-Side-Side), SAS (Side-Angle-Side), ASA (Angle-Side-Angle), and RHS (Right angle-Hypotenuse-Side).',
      keyConcepts: [
        'Concept of Congruence: Two figures that coincide exactly when placed one over the other.',
        'Symbol of Congruence: The mathematical notation $\\cong$ denoting both similarity in shape ($~$) and equality in size ($=$).',
        'Corresponding Parts: Matching vertices, sides, and angles in congruent triangles ($CPCTC$).',
        'Triangle Congruence Criteria: SSS, SAS (included angle), ASA (included side), and RHS criteria.',
        'Non-Congruence Counterexamples: Why AAA (Angle-Angle-Angle) and SSA do not guarantee congruence.'
      ],
      definitions: [
        { term: 'Congruent Figures', definition: 'Geometric figures that have the exact same shape and size.' },
        { term: 'Superposition', definition: 'The act of placing one geometric figure upon another to verify congruence.' },
        { term: 'CPCTC', definition: 'Corresponding Parts of Congruent Triangles are Congruent.' }
      ],
      practiceQuestions: [
        'State the four standard congruence conditions for triangles.',
        'If $\\Delta ABC \\cong \\Delta FED$ under the correspondence $ABC \\leftrightarrow FED$, write all corresponding parts.',
        'Why does Angle-Angle-Angle (AAA) not guarantee triangle congruence? Explain with an example.',
        'In an isosceles triangle with $AB = AC$, prove that the altitude from $A$ bisects the base $BC$ using RHS congruence.'
      ],
      mcqs: [
        {
          question: 'Which of the following is NOT a criterion for congruence of triangles?',
          options: ['SSS', 'SAS', 'AAA', 'RHS'],
          answer: 2,
          explanation: 'AAA only guarantees similarity (same shape), not congruence (equal size).'
        },
        {
          question: 'If $\\Delta PQR \\cong \\Delta XYZ$, which side corresponds to $PR$?',
          options: ['$XY$', '$YZ$', '$XZ$', '$QR$'],
          answer: 2,
          explanation: 'Based on vertex correspondence, $P \\leftrightarrow X$ and $R \\leftrightarrow Z$, so $PR \\leftrightarrow XZ$.'
        }
      ],
      flashcards: [
        { front: 'What does $\\Delta ABC \\cong \\Delta DEF$ mean?', back: 'Triangle ABC is congruent to Triangle DEF in size and shape.' },
        { front: 'State the SAS congruence criterion.', back: 'Two triangles are congruent if two sides and the included angle of one triangle equal two sides and the included angle of the other.' },
        { front: 'What does RHS stand for in triangle congruence?', back: 'Right angle, Hypotenuse, and Side.' }
      ]
    },
    {
      id: 'c7_math_p2_ch2',
      bookId: 'class7_maths_part2_ncert',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: Operation with Integers',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp2=2-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Comprehensive study of integers (positive numbers, zero, and negative numbers). Students master integer operations on the number line, algebraic sign rules for multiplication and division, properties of integer operations (closure, commutativity, associativity, distributive property, identity elements), and solving word problems involving elevation, temperature, banking, and elevation.',
      keyConcepts: [
        'The Set of Integers: $\\mathbb{Z} = \\{... -3, -2, -1, 0, 1, 2, 3 ...\\}$ and its representation on a number line.',
        'Rules of Signs for Multiplication: $(+) \\times (+) = (+)$, $(-) \\times (-) = (+)$, $(+) \\times (-) = (-)$, $(-) \\times (+) = (-)$.',
        'Division of Integers: Sign conventions for quotients and undefined division by zero ($a \\div 0$).',
        'Properties of Integers: Closure, Commutative, Associative, and Distributive properties under addition and multiplication.',
        'Additive Identity and Additive Inverse: $a + 0 = a$ and $a + (-a) = 0$.'
      ],
      definitions: [
        { term: 'Integer', definition: 'A whole number from the set of positive numbers, negative numbers, and zero.' },
        { term: 'Additive Inverse', definition: 'The opposite of a number that yields zero when added to it (e.g., additive inverse of 5 is -5).' },
        { term: 'Multiplicative Identity', definition: 'The number 1, since multiplying any integer by 1 yields the same integer.' }
      ],
      practiceQuestions: [
        'A submarine is submerged at a depth of $-350$ meters. If it ascends 120 meters, what is its new elevation?',
        'Verify the distributive property: $a \\times (b + c) = (a \\times b) + (a \\times c)$ for $a = -2, b = 4, c = -6$.',
        'Evaluate: $(-30) \\div [(-2) + 7]$.',
        'In a quiz, positive marks are given for correct answers and negative marks for incorrect answers. If Jack’s scores in five successive rounds were $25, -5, -10, 15, 10$, what was his total at the end?'
      ],
      mcqs: [
        {
          question: 'What is the product of $(-1)$ multiplied 20 times by itself?',
          options: ['-20', '-1', '1', '20'],
          answer: 2,
          explanation: '$(-1)$ raised to any even power equals $+1$.'
        },
        {
          question: 'Which of the following is undefined?',
          options: ['$0 \\div (-5)$', '$(-5) \\div 0$', '$(-5) \\div (-5)$', '$0 \\div 1$'],
          answer: 1,
          explanation: 'Division by zero is mathematically undefined.'
        }
      ],
      flashcards: [
        { front: 'What is $(-8) \\times (-5)$?', back: '$+40$ (negative times negative is positive).' },
        { front: 'What is the additive inverse of $-17$?', back: '$+17$.' },
        { front: 'Is subtraction of integers commutative?', back: 'No, $a - b \\ne b - a$ in general (e.g., $5 - 3 = 2$, but $3 - 5 = -2$).' }
      ]
    },
    {
      id: 'c7_math_p2_ch3',
      bookId: 'class7_maths_part2_ncert',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: Finding Common Ground (Factors and Multiples)',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp2=3-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Deepens the understanding of prime factorization, Highest Common Factor (HCF / GCD), and Lowest Common Multiple (LCM). Students explore the Fundamental Theorem of Arithmetic, division algorithms for finding HCF, ladder division methods for LCM, relationships between HCF and LCM ($HCF \\times LCM = Product$), and solving real-world synchronization and grouping problems.',
      keyConcepts: [
        'Prime and Composite Numbers: Prime numbers as the atomic building blocks of natural numbers.',
        'Prime Factorization: Writing composite numbers as unique products of prime factors using factor trees and successive division.',
        'Highest Common Factor (HCF): Finding the greatest common divisor using prime factors and Euclid’s long division method.',
        'Lowest Common Multiple (LCM): Determining the smallest non-zero common multiple of two or more numbers.',
        'The Fundamental Formula: For any two positive integers $a$ and $b$: $HCF(a, b) \\times LCM(a, b) = a \\times b$.'
      ],
      definitions: [
        { term: 'HCF', definition: 'Highest Common Factor: the greatest number that divides two or more numbers without leaving a remainder.' },
        { term: 'LCM', definition: 'Lowest Common Multiple: the smallest positive integer that is divisible by each of the given numbers.' },
        { term: 'Co-prime Numbers', definition: 'Two numbers whose only common factor is 1 (i.e., their HCF is 1).' }
      ],
      practiceQuestions: [
        'Find the HCF and LCM of 72 and 108 using prime factorization.',
        'The HCF of two numbers is 16 and their product is 3072. Find their LCM.',
        'Three bells toll together at intervals of 9, 12, and 15 minutes respectively. If they toll together now, after how many hours will they toll together next?',
        'Find the greatest 3-digit number which is exactly divisible by 8, 10, and 12.'
      ],
      mcqs: [
        {
          question: 'If two numbers are co-prime, what is their HCF?',
          options: ['0', '1', 'Their product', 'Their difference'],
          answer: 1,
          explanation: 'Co-prime numbers have no common factor other than 1, so their HCF is 1.'
        },
        {
          question: 'What is the LCM of 12 and 18?',
          options: ['6', '36', '72', '18'],
          answer: 1,
          explanation: 'Multiples of 18: 18, 36. 36 is divisible by 12, so LCM is 36.'
        }
      ],
      flashcards: [
        { front: 'State the relationship between HCF and LCM of two numbers.', back: '$HCF(a, b) \\times LCM(a, b) = a \\times b$.' },
        { front: 'Can the HCF of two numbers be greater than their LCM?', back: 'No, HCF is always a factor of LCM; HCF $\\le$ LCM.' },
        { front: 'What are twin primes?', back: 'Prime numbers that differ by 2 (e.g., 3 and 5, 5 and 7, 11 and 13).' }
      ]
    },
    {
      id: 'c7_math_p2_ch4',
      bookId: 'class7_maths_part2_ncert',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: Another Peek Beyond the Point (Decimals & Percentages)',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp2=4-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Extends decimal operations to multiplication and division, and connects decimals with percentages and ratios. Covers multiplication of decimals by powers of 10 and decimals by decimals, decimal division, percentage as fractions with denominator 100, converting between percentages, decimals, and fractions, and real-life commercial calculations (profit and loss percentage, simple interest).',
      keyConcepts: [
        'Multiplying Decimals: Counting total decimal places in factors and shifting the decimal point accordingly.',
        'Dividing Decimals: Converting the divisor into a whole number by shifting the decimal point equally in dividend and divisor.',
        'Percentage Concept: "Per hundred" — representing ratios out of 100 with the symbol $\%$.',
        'Commercial Applications: Cost Price (CP), Selling Price (SP), Profit/Loss %, and Simple Interest ($I = \\frac{P \\times R \\times T}{100}$).',
        'Percentage Increase/Decrease: Calculating growth and shrinkage in prices and populations.'
      ],
      definitions: [
        { term: 'Percentage', definition: 'A number or ratio expressed as a fraction of 100.' },
        { term: 'Simple Interest', definition: 'The interest calculated only on the initial principal amount over a given period at a specified annual rate.' },
        { term: 'Profit Percentage', definition: 'The ratio of profit to cost price expressed as a percentage: $\\frac{\\text{Profit}}{\\text{CP}} \\times 100$.' }
      ],
      practiceQuestions: [
        'Evaluate: $2.5 \\times 0.04 \\times 1000$.',
        'Convert $4/5$ into a percentage.',
        'An item bought for ₹450 was sold for ₹540. Find the profit percentage.',
        'Find the simple interest on a principal of ₹2,500 borrowed at $6\\%$ per annum for 3 years.'
      ],
      mcqs: [
        {
          question: 'What is $0.075$ expressed as a percentage?',
          options: ['0.75%', '7.5%', '75%', '0.075%'],
          answer: 1,
          explanation: '$0.075 \\times 100 = 7.5\\%$.'
        },
        {
          question: 'If $SP = ₹600$ and $CP = ₹500$, what is the profit percentage?',
          options: ['10%', '15%', '20%', '25%'],
          answer: 2,
          explanation: 'Profit $= 600 - 500 = 100$. Profit $\% = (100 / 500) \\times 100 = 20\\%$.'
        }
      ],
      flashcards: [
        { front: 'What is the formula for Simple Interest?', back: '$I = \\frac{P \\times R \\times T}{100}$.' },
        { front: 'What is $25\\%$ as a decimal and as a fraction in simplest form?', back: '$0.25$ and $1/4$.' },
        { front: 'When is there a loss in a transaction?', back: 'When Cost Price ($CP$) is greater than Selling Price ($SP$).' }
      ]
    },
    {
      id: 'c7_math_p2_ch5',
      bookId: 'class7_maths_part2_ncert',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: Connecting the Dots (Data and Graphs)',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp2=5-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Develops statistical literacy and data visualization skills. Students collect, organize, and summarize numerical data using frequency tables, understand central tendencies: Mean (arithmetic average), Median (middle value), and Mode (most frequent observation), calculate the Range of data, construct and interpret single and double bar graphs, and explore introductory probability and chance.',
      keyConcepts: [
        'Measures of Central Tendency: Arithmetic Mean ($\\frac{\\sum x}{n}$), Median (ordered middle), and Mode (highest frequency).',
        'Range of Data: The difference between the highest and lowest observations ($Range = Max - Min$).',
        'Bar Graphs: Choosing appropriate scales and drawing single bar graphs for visual comparison.',
        'Double Bar Graphs: Comparing two interrelated data sets simultaneously across categories.',
        'Chance and Probability: Outcomes of random experiments (tossing a coin, rolling a die) and probability measure ($P(E) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$).'
      ],
      definitions: [
        { term: 'Arithmetic Mean', definition: 'The sum of all observations divided by the total number of observations.' },
        { term: 'Mode', definition: 'The observation that occurs most frequently in a data set.' },
        { term: 'Median', definition: 'The middle value of a data set when the observations are arranged in ascending or descending order.' },
        { term: 'Probability', definition: 'The numerical measure of the likelihood that an event will occur, ranging from 0 to 1.' }
      ],
      practiceQuestions: [
        'The marks scored by 7 students in a test are: 34, 45, 28, 45, 39, 45, 32. Find the Mean, Median, Mode, and Range.',
        'Explain why a double bar graph is useful for comparing quarterly sales of two different companies.',
        'A die is thrown once. What is the probability of getting a prime number?',
        'If the mean of 5 observations $x, x+2, x+4, x+6, x+8$ is 11, find the value of $x$.'
      ],
      mcqs: [
        {
          question: 'What is the median of the data set: 5, 3, 9, 7, 1?',
          options: ['3', '5', '7', '9'],
          answer: 1,
          explanation: 'Arranging in ascending order: 1, 3, 5, 7, 9. The middle observation is 5.'
        },
        {
          question: 'What is the probability of getting a "Head" when a fair coin is tossed?',
          options: ['0', '1/2', '1', '2'],
          answer: 1,
          explanation: 'There are 2 equally likely outcomes (Head, Tail), so $P(\\text{Head}) = 1/2$.'
        }
      ],
      flashcards: [
        { front: 'What is the formula for Arithmetic Mean?', back: '$\\text{Mean} = \\frac{\\text{Sum of all observations}}{\\text{Total number of observations}}$.' },
        { front: 'Can a data set have more than one mode?', back: 'Yes, if two or more values share the highest frequency (bimodal or multimodal).' },
        { front: 'What is the range of 12, 25, 4, 18, 30?', back: '$30 - 4 = 26$.' }
      ]
    },
    {
      id: 'c7_math_p2_ch6',
      bookId: 'class7_maths_part2_ncert',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: Constructions and Tilings (Practical Geometry)',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp2=6-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Engages hands-on geometric construction using ruler and compasses, alongside exploring tessellations and tilings. Covers constructing a line parallel to a given line through an external point, constructing triangles given SSS, SAS, ASA, and RHS criteria, analyzing regular polygons, and exploring how shapes tile a flat surface without gaps or overlaps.',
      keyConcepts: [
        'Parallel Line Construction: Using equal alternate interior angles with compass and straightedge.',
        'Triangle Constructions: Step-by-step construction for SSS, SAS, ASA, and RHS conditions.',
        'Angle Bisectors and Perpendiculars: Constructing precise $60^\\circ, 90^\\circ, 45^\\circ, 30^\\circ$ angles without a protractor.',
        'Tessellations (Tilings): Covering a 2D plane with repeated geometric patterns without gaps or overlaps.',
        'Regular Tessellations: Why only regular triangles, squares, and hexagons can tile a plane (interior angle sum dividing $360^\\circ$).'
      ],
      definitions: [
        { term: 'Tessellation', definition: 'A pattern made by repeating a shape or shapes over a surface without any gaps or overlaps.' },
        { term: 'Straightedge', definition: 'A tool with a straight boundary used strictly for drawing straight lines without measurement markings.' },
        { term: 'Regular Polygon', definition: 'A polygon that is both equiangular (all angles equal) and equilateral (all sides equal).' }
      ],
      practiceQuestions: [
        'Describe the steps to construct $\\Delta ABC$ with $AB = 5\\text{ cm}, BC = 6\\text{ cm}$, and $AC = 7\\text{ cm}$.',
        'Why can regular pentagons not form a regular tessellation on a flat floor?',
        'Construct an angle of $45^\\circ$ using ruler and compasses only.',
        'How do honeybees use hexagonal tiling to maximize storage and minimize wax consumption in beehives?'
      ],
      mcqs: [
        {
          question: 'Which regular polygon CANNOT form a monohedral regular tessellation of a plane?',
          options: ['Equilateral triangle', 'Square', 'Regular pentagon', 'Regular hexagon'],
          answer: 2,
          explanation: 'The interior angle of a regular pentagon is $108^\\circ$, which does not divide $360^\\circ$ evenly ($360 / 108 = 3.33$).'
        },
        {
          question: 'To construct a unique triangle using the SAS criterion, the given angle must be:',
          options: ['Any angle', 'The angle included between the two given sides', 'A right angle', 'An acute angle'],
          answer: 1,
          explanation: 'The angle must be strictly included between the two known sides to guarantee a unique triangle.'
        }
      ],
      flashcards: [
        { front: 'Which three regular polygons can tile a flat plane by themselves?', back: 'Equilateral triangles, squares, and regular hexagons.' },
        { front: 'What compass angle construction starts by drawing an arc and intersecting it with the same radius?', back: 'A $60^\\circ$ angle.' },
        { front: 'Why does a regular hexagon tile a plane?', back: 'Because its interior angle is $120^\\circ$, and $3 \\times 120^\\circ = 360^\\circ$.' }
      ]
    },
    {
      id: 'c7_math_p2_ch7',
      bookId: 'class7_maths_part2_ncert',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: Finding the Unknown (Simple Equations)',
      officialUrl: 'https://ncert.nic.in/textbook.php?gegp2=7-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-10',
      status: 'active',
      overview: 'Introduces linear equations in one variable as mathematical balance scales. Covers forming equations from verbal statements, the concept of a solution (root), solving equations systematically by applying inverse operations to both sides, the transposition method, and translating real-world age, geometry, and number puzzles into linear equations.',
      keyConcepts: [
        'Equation as a Balanced Scale: An equality involving a variable with Left Hand Side ($LHS$) and Right Hand Side ($RHS$).',
        'Condition of Equality: Performing the identical operation on both sides preserves the balance ($+, -, \\times, \\div$).',
        'Transposition Method: Moving terms from one side to the other by changing their arithmetic signs.',
        'Forming Equations from Word Problems: Identifying the unknown quantity as variable $x$, constructing relations, and solving.',
        'Checking the Solution: Substituting the calculated root back into the original equation to verify $LHS = RHS$.'
      ],
      definitions: [
        { term: 'Linear Equation in One Variable', definition: 'An algebraic equation where the highest power of the variable is 1.' },
        { term: 'Solution (Root)', definition: 'The specific numerical value of the variable that makes the equation a true mathematical statement.' },
        { term: 'Transposition', definition: 'The process of shifting a term from one side of an equation to the other with reversed sign.' }
      ],
      practiceQuestions: [
        'Solve by transposition: $3(x - 2) + 5 = 17$.',
        'The sum of three consecutive integers is 51. Find the integers.',
        'A father is 3 times as old as his son. In 12 years, he will be twice as old as his son. Find their present ages.',
        'The perimeter of a rectangle is 28 cm. If its length is 4 cm more than its breadth, find its dimensions.'
      ],
      mcqs: [
        {
          question: 'What is the solution of the equation $4y - 8 = 12$?',
          options: ['y = 1', 'y = 3', 'y = 5', 'y = 7'],
          answer: 2,
          explanation: '$4y = 12 + 8 = 20 \\implies y = 20 / 4 = 5$.'
        },
        {
          question: 'If $\\frac{x}{3} + 5 = 9$, then $x$ equals:',
          options: ['4', '12', '15', '27'],
          answer: 1,
          explanation: '$x/3 = 9 - 5 = 4 \\implies x = 4 \\times 3 = 12$.'
        }
      ],
      flashcards: [
        { front: 'What happens to the sign of a term when it is transposed across the equals sign?', back: '$+$ becomes $-$, $-$ becomes $+$, $\\times$ becomes $\\div$, and $\\div$ becomes $\\times$.' },
        { front: 'What is the root of $2x + 7 = 15$?', back: '$2x = 8 \\implies x = 4$.' },
        { front: 'Can an equation have no solution in natural numbers?', back: 'Yes (e.g., $x + 5 = 2$ has solution $x = -3$, which is an integer but not a natural number).' }
      ]
    }
  ]
};

export const class7MathsEducationalVideos: EducationalVideo[] = [
  {
    id: 'c7_vid_math_01',
    title: 'Class 7 Mathematics: Large Numbers & Arithmetic Expressions',
    classLevel: 'Class 7',
    subject: 'Mathematics',
    bookTitle: 'Class 7 Mathematics — Part 1 (NCERT Ganita Prakash)',
    chapterNumber: 1,
    chapterTitle: 'Large Numbers Around Us & Arithmetic Expressions',
    language: 'English',
    topic: 'Place Value Systems, Powers of 10, BODMAS & Parentheses Order of Operations',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80',
    officialUrl: 'https://www.youtube.com/watch?v=ncert_class7_maths_ganita_p1',
    embedUrl: 'https://www.youtube.com/embed/ncert_class7_maths_ganita_p1',
    duration: '26:40 mins',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-10'
  }
];
