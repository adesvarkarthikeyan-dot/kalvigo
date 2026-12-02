import { Textbook, EducationalVideo } from './textbookCatalogue';

export const class8MathsTextbookPart1: Textbook = {
  id: 'class8_maths_ganita_prakash_part1',
  classLevel: 'Class 8',
  subject: 'Mathematics',
  title: 'Class 8 Mathematics - Part 1 (NCERT Ganita Prakash / गणित प्रकाश)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=0-7',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-23',
  status: 'active',
  chapterCount: 7,
  coverColor: 'from-blue-600 via-indigo-600 to-cyan-700',
  chapters: [
    {
      id: 'c8_math_p1_ch1',
      bookId: 'class8_maths_ganita_prakash_part1',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: A Square and A Cube',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=1-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Introduces the visual, geometric, and numerical foundations of square numbers, cube numbers, square roots, and cube roots. Explores square grid patterns, sum of successive odd numbers ($1+3+5+...+(2n-1) = n^2$), Pythagorean triplets, prime factorisation and long division methods for finding square roots, and estimation techniques for cube roots of large numbers.',
      keyConcepts: [
        'Properties of Square Numbers: Unit digit characteristics, number of non-square numbers between $n^2$ and $(n+1)^2$ ($2n$).',
        'Sum of Odd Numbers Property: Every square number $n^2$ can be expressed as the sum of the first $n$ consecutive odd natural numbers.',
        'Pythagorean Triplets: For any natural number $m > 1$, $(2m)^2 + (m^2 - 1)^2 = (m^2 + 1)^2$.',
        'Finding Square Roots: Repeated subtraction, prime factorisation, and the standard division algorithm with period bar grouping.',
        'Cubes and Cube Roots: Visualizing 3D block arrangements, prime factorisation triplet grouping, and cube roots of negative integers and fractions.'
      ],
      definitions: [
        { term: 'Perfect Square', definition: 'An integer that can be expressed as the square of another integer ($m = n^2$).' },
        { term: 'Pythagorean Triplet', definition: 'A set of three positive integers $a, b, c$ such that $a^2 + b^2 = c^2$.' },
        { term: 'Cube Root', definition: 'A number $x$ such that $x^3 = y$, denoted as $\\sqrt[3]{y}$.' },
        { term: 'Hardy-Ramanujan Number', definition: 'The smallest number expressible as the sum of two cubes in two different ways ($1729 = 1^3 + 12^3 = 9^3 + 10^3$).' }
      ],
      formulae: [
        { name: 'Pythagorean Triplet Formula', formula: '(2m)^2 + (m^2 - 1)^2 = (m^2 + 1)^2', explanation: 'Generates Pythagorean triplets for any integer m > 1.' },
        { name: 'Non-square numbers between consecutive squares', formula: '2n', explanation: 'There are exactly 2n non-perfect square numbers lying between n^2 and (n+1)^2.' }
      ],
      practiceQuestions: [
        'Write a Pythagorean triplet whose smallest number is 8.',
        'Find the smallest square number that is divisible by each of the numbers 6, 9, and 15.',
        'Find the square root of 7056 using the division method.',
        'Is 53240 a perfect cube? If not, find the smallest natural number by which it must be divided so that the quotient is a perfect cube.'
      ],
      mcqs: [
        {
          question: 'How many natural numbers lie between $12^2$ and $13^2$?',
          options: ['24', '25', '26', '13'],
          answer: 0,
          explanation: 'Between $n^2$ and $(n+1)^2$, there are $2n$ natural numbers. Here $2 \\times 12 = 24$.'
        },
        {
          question: 'What is the unit digit of the square of a number ending in 7?',
          options: ['3', '7', '9', '1'],
          answer: 2,
          explanation: '$7 \\times 7 = 49$, so the unit digit of the square is 9.'
        }
      ],
      flashcards: [
        { front: 'What is the formula for the sum of first n odd natural numbers?', back: '$1 + 3 + 5 + \\dots + (2n-1) = n^2$.' },
        { front: 'Why is 1729 known as the Hardy-Ramanujan number?', back: 'It is the smallest natural number that can be expressed as the sum of two cubes in two different ways: $1729 = 1^3 + 12^3 = 9^3 + 10^3$.' }
      ]
    },
    {
      id: 'c8_math_p1_ch2',
      bookId: 'class8_maths_ganita_prakash_part1',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: Power Play',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=2-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Explores exponents, powers with negative exponents, laws of exponents, and scientific standard notation. Starts with the paper folding puzzle (repeated doubling resulting in explosive geometric growth), develops rules for multiplying and dividing powers with same and different bases, handles zero and reciprocal negative exponents ($a^{-m} = 1/a^m$), and shows how astronomical distances and microscopic subatomic sizes are succinctly represented using powers of 10.',
      keyConcepts: [
        'Exponents with Negative Powers: For any non-zero integer $a$ and positive integer $m$, $a^{-m} = \\frac{1}{a^m}$.',
        'Laws of Exponents: $a^m \\times a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^m \\times b^m = (ab)^m$, $\\frac{a^m}{b^m} = (\\frac{a}{b})^m$.',
        'Zero Exponent Property: Any non-zero base raised to the power of zero equals 1 ($a^0 = 1$).',
        'Scientific Notation (Standard Form): Expressing numbers as $k \\times 10^n$, where $1 \\le k < 10$ and $n$ is an integer.',
        'Exponential Growth and Comparisons: Comparing extremely large quantities (e.g. mass of Earth $5.97 \\times 10^{24}\\text{ kg}$) and tiny scales (e.g. size of a plant cell $1.275 \\times 10^{-5}\\text{ m}$).'
      ],
      definitions: [
        { term: 'Base', definition: 'The repeated factor in an exponential expression ($a$ in $a^b$).' },
        { term: 'Exponent (Index)', definition: 'The number of times the base is used as a factor ($b$ in $a^b$).' },
        { term: 'Standard Form', definition: 'A number written in the form $m \\times 10^n$ where $1 \\le m < 10$ and $n$ is an integer.' }
      ],
      formulae: [
        { name: 'Product of Powers Law', formula: 'a^m \\cdot a^n = a^{m+n}', explanation: 'When multiplying powers with the same base, add exponents.' },
        { name: 'Quotient of Powers Law', formula: 'a^m / a^n = a^{m-n}', explanation: 'When dividing powers with the same base, subtract exponents.' },
        { name: 'Negative Exponent Rule', formula: 'a^{-n} = 1 / a^n', explanation: 'A negative exponent represents the multiplicative inverse of the base raised to positive exponent.' }
      ],
      practiceQuestions: [
        'Simplify and express the result in power notation with positive exponent: $(-4)^5 \\div (-4)^8$.',
        'Find the value of $(3^0 + 4^{-1}) \\times 2^2$.',
        'Express $0.0000000000085$ in standard scientific form.',
        'Find $m$ so that $(-3)^{m+1} \\times (-3)^5 = (-3)^7$.'
      ],
      mcqs: [
        {
          question: 'What is the value of $(2^{-1} \\times 4^{-1}) \\div 2^{-2}$?',
          options: ['1/2', '1', '2', '1/4'],
          answer: 0,
          explanation: '$2^{-1} \\times 4^{-1} = \\frac{1}{2} \\times \\frac{1}{4} = \\frac{1}{8} = 2^{-3}$. Then $2^{-3} \\div 2^{-2} = 2^{-3 - (-2)} = 2^{-1} = 1/2$.'
        },
        {
          question: 'The number $3.5 \\times 10^{-5}$ in usual decimal notation is:',
          options: ['0.00035', '0.000035', '0.0000035', '350000'],
          answer: 1,
          explanation: 'Shift decimal point 5 places to the left: $0.000035$.'
        }
      ],
      flashcards: [
        { front: 'What is $(a/b)^{-n}$ equal to?', back: '$(b/a)^n$, which is the reciprocal with a positive exponent.' },
        { front: 'What is any non-zero number raised to exponent 0?', back: '$a^0 = 1$ (for all $a \\neq 0$).' }
      ]
    },
    {
      id: 'c8_math_p1_ch3',
      bookId: 'class8_maths_ganita_prakash_part1',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: A Story of Numbers',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=3-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'A captivating exploration of how humanity developed number systems across civilizations — from Egyptian tallies, Babylonian sexagesimal (base-60), and Roman numerals to the revolutionary Indian decimal place-value system with zero. Investigates positional bases, binary/octal logic, number bases, cryptarithms, and divisibility rules as algebraic structures.',
      keyConcepts: [
        'Evolution of Numerals: Comparison between non-positional systems (Roman, Egyptian) and positional decimal place-value.',
        'The Indian Invention of Zero & Place Value: Aryabhata, Brahmagupta, and the global spread via Al-Khwarizmi to Europe.',
        'Generalised Form of Numbers: A two-digit number $ab = 10a + b$; a three-digit number $abc = 100a + 10b + c$.',
        'Puzzles and Cryptarithms: Solving letter-arithmetic riddles where each letter represents a distinct digit (0–9).',
        'Algebraic Proofs of Divisibility: Why numbers divisible by 9 or 3 have digit sums divisible by 9 or 3.'
      ],
      definitions: [
        { term: 'Cryptarithm', definition: 'A mathematical puzzle where digits are replaced by letters of the alphabet.' },
        { term: 'Positional Base System', definition: 'A number system where the value of a digit depends on both its magnitude and its position in the number.' },
        { term: 'Generalised Form', definition: 'Expressing a number as the sum of the products of its digits with their respective place values.' }
      ],
      formulae: [
        { name: 'Two-digit Generalised Number', formula: 'N = 10a + b', explanation: 'Where a is the tens digit (1-9) and b is the units digit (0-9).' },
        { name: 'Three-digit Generalised Number', formula: 'N = 100a + 10b + c', explanation: 'Where a is the hundreds digit, b is tens, and c is units.' }
      ],
      practiceQuestions: [
        'Find the values of the letters $A$ and $B$ in the addition cryptarithm: $3A + 25 = B2$.',
        'Show algebraically why the sum of a two-digit number and the number obtained by reversing its digits is always divisible by 11.',
        'If $21y5$ is a multiple of 9, where $y$ is a digit, what are the possible values of $y$?',
        'Explain why Roman numerals were clumsy for performing long multiplication compared to the Indian decimal system.'
      ],
      mcqs: [
        {
          question: 'If the number $31z5$ is divisible by 9, what is the value of the digit $z$?',
          options: ['0', '9', '2', '3'],
          answer: 0,
          explanation: 'Sum of digits $= 3 + 1 + z + 5 = 9 + z$. For $9+z$ to be divisible by 9 with $0 \\le z \\le 9$, $z = 0$ or $z = 9$. Both make it divisible by 9.'
        },
        {
          question: 'The difference between a two-digit number $10a+b$ and its reversed number $10b+a$ is always divisible by:',
          options: ['9', '11', '10', '5'],
          answer: 0,
          explanation: '$(10a+b) - (10b+a) = 9a - 9b = 9(a-b)$, which is always a multiple of 9.'
        }
      ],
      flashcards: [
        { front: 'Why is the sum $(10a+b) + (10b+a)$ always divisible by 11?', back: 'Because $(10a+b) + (10b+a) = 11a + 11b = 11(a+b)$, which is an exact multiple of 11.' },
        { front: 'What is the base of the Babylonian number system that still governs our 60-minute hour?', back: 'Base 60 (Sexagesimal system).' }
      ]
    },
    {
      id: 'c8_math_p1_ch4',
      bookId: 'class8_maths_ganita_prakash_part1',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: Quadrilaterals',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=4-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'A deep geometric examination of polygons, convex and concave quadrilaterals, interior/exterior angle sum theorems, and classification of special quadrilaterals: trapezium, kite, parallelogram, rhombus, rectangle, and square. Focuses on diagonal properties, bisectors, perpendicularity, and equality of opposite sides/angles.',
      keyConcepts: [
        'Angle Sum Property of Polygons: Sum of interior angles of an $n$-sided polygon $= (n - 2) \\times 180^\\circ$.',
        'Exterior Angles Theorem: Sum of the measures of the exterior angles of any convex polygon is always $360^\\circ$.',
        'Parallelogram Properties: Opposite sides are equal, opposite angles are equal, adjacent angles are supplementary ($180^\\circ$), and diagonals bisect each other.',
        'Special Parallelograms: A rhombus has all sides equal and diagonals bisect perpendicularly; a rectangle has equal diagonals and all $90^\\circ$ angles; a square is both a rectangle and a rhombus.',
        'Kite and Trapezium: A trapezium has one pair of parallel sides; an isosceles trapezium has equal non-parallel sides; a kite has two distinct pairs of adjacent equal sides.'
      ],
      definitions: [
        { term: 'Convex Polygon', definition: 'A polygon where all interior angles are strictly less than $180^\\circ$ and all diagonals lie completely inside.' },
        { term: 'Regular Polygon', definition: 'A polygon that is both equiangular (all angles equal) and equilateral (all sides equal).' },
        { term: 'Rhombus', definition: 'A parallelogram having all four sides of equal length, with diagonals intersecting at right angles.' }
      ],
      formulae: [
        { name: 'Polygon Interior Angle Sum', formula: 'S_{int} = (n - 2) \\times 180^\\circ', explanation: 'Calculates total sum of interior angles for any n-sided polygon.' },
        { name: 'Each Interior Angle of Regular n-gon', formula: '\\frac{(n - 2) \\times 180^\\circ}{n}', explanation: 'Measure of one interior angle in a regular polygon with n sides.' },
        { name: 'Each Exterior Angle of Regular n-gon', formula: '\\frac{360^\\circ}{n}', explanation: 'Measure of one exterior angle in a regular polygon with n sides.' }
      ],
      practiceQuestions: [
        'Find the number of sides of a regular polygon whose each exterior angle has a measure of $45^\\circ$.',
        'Two adjacent angles of a parallelogram are in the ratio $3:2$. Find the measure of each of the angles of the parallelogram.',
        'The diagonals of a rhombus are of lengths $16\\text{ cm}$ and $12\\text{ cm}$. Find the perimeter of the rhombus.',
        'Explain why a rectangle is considered a convex quadrilateral.'
      ],
      mcqs: [
        {
          question: 'The diagonals of which quadrilateral bisect each other at right angles ($90^\\circ$)?',
          options: ['Rectangle', 'Rhombus', 'Trapezium', 'General Parallelogram'],
          answer: 1,
          explanation: 'The diagonals of a rhombus (and a square) bisect each other perpendicularly at right angles.'
        },
        {
          question: 'What is the sum of the exterior angles of any convex polygon?',
          options: ['180°', '360°', '540°', 'Depends on number of sides'],
          answer: 1,
          explanation: 'The sum of exterior angles of every convex polygon is constant and equals $360^\\circ$.'
        }
      ],
      flashcards: [
        { front: 'What are the two defining properties of a square regarding its diagonals?', back: 'Diagonals of a square are equal in length and bisect each other at right angles ($90^\\circ$).' },
        { front: 'How many sides does a regular polygon have if each interior angle is $165^\\circ$?', back: 'Exterior angle $= 180^\\circ - 165^\\circ = 15^\\circ$. Number of sides $= 360^\\circ / 15^\\circ = 24$ sides.' }
      ]
    },
    {
      id: 'c8_math_p1_ch5',
      bookId: 'class8_maths_ganita_prakash_part1',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: Number Play',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=5-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Develops mathematical thinking through sequences, magic squares, triangular and figurate numbers, divisibility tests, and playful algebraic puzzles. Students uncover patterns in Pascal’s triangle, Fibonacci-Virahanka sequences, and modular arithmetic games that build intuition for higher mathematics.',
      keyConcepts: [
        'Magic Squares: Constructing $3 \\times 3$ and $4 \\times 4$ matrices where row, column, and diagonal sums are identical.',
        'Triangular & Figurate Numbers: Connecting dots in triangular configurations ($T_n = \\frac{n(n+1)}{2}$) and how two consecutive triangular numbers sum to a square number.',
        'Number Riddles & Invariants: Finding algebraic invariants that remain constant during iterative number transformations.',
        'Divisibility Patterns: Deep understanding of modular divisibility for 2, 4, 8, 5, 10, 3, 9, and 11 using place-value expansions.',
        'Mental Arithmetic Shortcuts: Vedic math and rapid calculation techniques.'
      ],
      definitions: [
        { term: 'Magic Constant', definition: 'The constant sum of numbers in any row, column, or diagonal of a magic square ($M = \\frac{n(n^2+1)}{2}$).' },
        { term: 'Triangular Number', definition: 'A number that can form an equilateral triangle, given by $T_n = \\frac{n(n+1)}{2}$.' }
      ],
      formulae: [
        { name: 'Triangular Number Formula', formula: 'T_n = \\frac{n(n+1)}{2}', explanation: 'Yields sequence 1, 3, 6, 10, 15, 21, 28, ...' },
        { name: 'Sum of Consecutive Triangular Numbers', formula: 'T_n + T_{n-1} = n^2', explanation: 'The sum of any two consecutive triangular numbers is a perfect square.' }
      ],
      practiceQuestions: [
        'Prove that the sum of the $n$-th and $(n-1)$-th triangular numbers equals $n^2$.',
        'In a $3 \\times 3$ magic square with numbers 1 to 9, what must the center number and the magic sum be?',
        'Test whether the number 901351 is divisible by 11 using the alternating sum of digits rule.',
        'Create a sequence where each term is the sum of the preceding two terms starting with 1 and 3.'
      ],
      mcqs: [
        {
          question: 'What is the 5th triangular number?',
          options: ['10', '15', '20', '25'],
          answer: 1,
          explanation: '$T_5 = \\frac{5 \\times 6}{2} = 15$.'
        },
        {
          question: 'What is the magic constant of a standard $3 \\times 3$ magic square using digits 1 to 9?',
          options: ['12', '15', '18', '21'],
          answer: 1,
          explanation: 'Sum of $1..9 = 45$. Divided across 3 rows $= 45/3 = 15$.'
        }
      ],
      flashcards: [
        { front: 'What is the center digit of a 3x3 magic square of numbers 1-9?', back: 'The number 5.' },
        { front: 'What is the divisibility test for 11?', back: 'The difference between the sum of digits at odd places and the sum of digits at even places must be 0 or a multiple of 11.' }
      ]
    },
    {
      id: 'c8_math_p1_ch6',
      bookId: 'class8_maths_ganita_prakash_part1',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: We Distribute, Yet Things Multiply',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=6-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Introduces algebraic expressions, multiplication of polynomials, the distributive law ($a(b+c) = ab + ac$), and standard algebraic identities. Connects geometric tile areas to algebraic expansion of binomials, such as $(a+b)^2 = a^2 + 2ab + b^2$, $(a-b)^2 = a^2 - 2ab + b^2$, and $(a+b)(a-b) = a^2 - b^2$.',
      keyConcepts: [
        'The Distributive Law: Foundation of polynomial multiplication, expanding monomials by binomials and binomials by binomials.',
        'Visual Proofs of Identities: Modeling $(a+b)^2$ as the dissection of a square of side $(a+b)$ into four sub-rectangles: $a^2, ab, ab, b^2$.',
        'Standard Algebraic Identity I: $(a + b)^2 = a^2 + 2ab + b^2$.',
        'Standard Algebraic Identity II: $(a - b)^2 = a^2 - 2ab + b^2$.',
        'Standard Algebraic Identity III: $(a + b)(a - b) = a^2 - b^2$.',
        'Standard Algebraic Identity IV: $(x + a)(x + b) = x^2 + (a + b)x + ab$.',
        'Practical Applications: Evaluating numerical products rapidly without long multiplication (e.g. $103 \\times 97 = (100+3)(100-3) = 10000 - 9 = 9991$).'
      ],
      definitions: [
        { term: 'Algebraic Identity', definition: 'An algebraic equality that is true for all possible values of the variables involved.' },
        { term: 'Distributive Property', definition: 'Multiplying a number by a sum is the same as doing each multiplication separately: $a(b+c) = ab+ac$.' }
      ],
      formulae: [
        { name: 'Identity 1 (Square of Sum)', formula: '(a + b)^2 = a^2 + 2ab + b^2', explanation: 'Expands the square of a binomial sum.' },
        { name: 'Identity 2 (Square of Difference)', formula: '(a - b)^2 = a^2 - 2ab + b^2', explanation: 'Expands the square of a binomial difference.' },
        { name: 'Identity 3 (Difference of Squares)', formula: '(a + b)(a - b) = a^2 - b^2', explanation: 'Product of sum and difference yields difference of squares.' }
      ],
      practiceQuestions: [
        'Use Identity III to calculate $105 \\times 95$ quickly without standard vertical multiplication.',
        'Expand and simplify: $(2x + 5y)^2 - (2x - 5y)^2$.',
        'Using the identity $(x+a)(x+b) = x^2 + (a+b)x + ab$, evaluate $103 \\times 104$.',
        'Show geometrically using square paper diagrams why $(a - b)^2 = a^2 - 2ab + b^2$.'
      ],
      mcqs: [
        {
          question: 'What is the expansion of $(3a - 4b)^2$?',
          options: [
            '$9a^2 - 16b^2$',
            '$9a^2 - 24ab + 16b^2$',
            '$9a^2 + 24ab + 16b^2$',
            '$9a^2 - 12ab + 16b^2$'
          ],
          answer: 1,
          explanation: '$(3a)^2 - 2(3a)(4b) + (4b)^2 = 9a^2 - 24ab + 16b^2$.'
        },
        {
          question: 'The value of $71^2 - 69^2$ using identity is:',
          options: ['280', '140', '4', '2800'],
          answer: 0,
          explanation: '$(71+69)(71-69) = 140 \\times 2 = 280$.'
        }
      ],
      flashcards: [
        { front: 'What is $(a + b)(a - b)$ equal to?', back: '$a^2 - b^2$ (Difference of two squares).' },
        { front: 'How to calculate $102^2$ using an algebraic identity?', back: '$(100 + 2)^2 = 100^2 + 2(100)(2) + 2^2 = 10000 + 400 + 4 = 10404$.' }
      ]
    },
    {
      id: 'c8_math_p1_ch7',
      bookId: 'class8_maths_ganita_prakash_part1',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: Proportional Reasoning-1',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=7-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Lays the foundational groundwork for proportional thinking, ratios, equivalent fractions, rate of change, and direct variation. Students solve real-world problems involving unitary method, speed-distance-time scaling, scaling recipes, currency exchange, map scales, and plotting straight-line direct variation graphs passing through the origin.',
      keyConcepts: [
        'Direct Proportion (Direct Variation): Two quantities $x$ and $y$ are in direct proportion if $\\frac{x}{y} = k$ (a constant), meaning $x = ky$.',
        'Unitary Method vs Proportional Method: Setting up cross-multiplication equations $\\frac{x_1}{y_1} = \\frac{x_2}{y_2}$.',
        'Scale Factor in Maps: Interpreting scale ratios like $1:2500000$ to compute actual ground distances from paper map measurements.',
        'Graph of Direct Proportion: Plotting direct proportion points $(x, y)$ always produces a straight line passing through $(0, 0)$.',
        'Constant of Proportionality ($k$): Interpreted physically as unit rate (e.g. speed in km/h, price per kg).'
      ],
      definitions: [
        { term: 'Direct Proportion', definition: 'A relationship between two quantities in which an increase in one causes a corresponding proportional increase in the other.' },
        { term: 'Constant of Proportionality', definition: 'The constant ratio $k = y/x$ between two directly proportional quantities.' },
        { term: 'Scale Factor', definition: 'The ratio between a model or map dimension and the corresponding actual physical dimension.' }
      ],
      formulae: [
        { name: 'Direct Proportion Formula', formula: '\\frac{x_1}{y_1} = \\frac{x_2}{y_2}', explanation: 'Equates ratios for directly varying quantities.' },
        { name: 'Linear Proportionality Equation', formula: 'y = kx', explanation: 'Equation of a straight line passing through origin.' }
      ],
      practiceQuestions: [
        'If the cost of 7 metres of cloth is ₹1470, find the cost of 5 metres of cloth.',
        'A loaded truck travels 14 km in 25 minutes. If the speed remains the same, how far can it travel in 5 hours?',
        'On a map with scale $1 : 30,000,000$, two cities are $4\\text{ cm}$ apart. Find the actual distance between them in kilometers.',
        'If 15 workers can build a wall in 48 hours, determine if this is a direct or inverse proportion.'
      ],
      mcqs: [
        {
          question: 'If $x$ and $y$ are directly proportional, which of the following remains constant?',
          options: ['$x \\times y$', '$x / y$', '$x + y$', '$x - y$'],
          answer: 1,
          explanation: 'In direct proportion, the ratio $x/y$ is a constant ($k$).'
        },
        {
          question: 'If 8 metres of cloth costs ₹240, what is the cost of 12 metres of the same cloth?',
          options: ['₹300', '₹360', '₹400', '₹320'],
          answer: 1,
          explanation: 'Rate $= 240 / 8 = ₹30/\\text{m}$. Cost of 12m $= 12 \\times 30 = ₹360$.'
        }
      ],
      flashcards: [
        { front: 'What is the characteristic graph of direct variation?', back: 'A straight line passing through the origin $(0, 0)$.' },
        { front: 'What is the equation for direct proportion?', back: '$y = kx$ or $\\frac{x_1}{y_1} = \\frac{x_2}{y_2}$.' }
      ]
    }
  ]
};

export const class8MathsTextbookPart2: Textbook = {
  id: 'class8_maths_ganita_prakash_part2',
  classLevel: 'Class 8',
  subject: 'Mathematics',
  title: 'Class 8 Mathematics - Part 2 (NCERT Ganita Prakash / गणित प्रकाश)',
  language: 'English',
  edition: '2024-25 NEP Edition',
  officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=0-7',
  sourceType: 'official_curriculum',
  lastVerified: '2026-09-23',
  status: 'active',
  chapterCount: 7,
  coverColor: 'from-cyan-600 via-teal-600 to-emerald-700',
  chapters: [
    {
      id: 'c8_math_p2_ch1',
      bookId: 'class8_maths_ganita_prakash_part2',
      chapterNumber: 1,
      chapterTitle: 'Chapter 1: Fractions in Disguise',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=1-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Deconstructs percentages, ratios, decimals, and financial mathematics through the lens of equivalent fractions. Covers profit and loss percentages, discount, Goods and Services Tax (GST), simple interest, and the power of compounding (compound interest formula $A = P(1 + r/100)^n$).',
      keyConcepts: [
        'Percentage as a Normalized Fraction: Understanding per-hundred representations ($x\\% = x/100$) for comparing disparate data.',
        'Discounts & Marked Price: $\\text{Discount} = \\text{Marked Price} - \\text{Sale Price}$; $\\text{Discount}\\% = \\frac{\\text{Discount}}{\\text{MP}} \\times 100$.',
        'Profit, Loss, and Overhead Expenses: Calculations always indexed to Cost Price (CP) unless stated otherwise.',
        'Goods and Services Tax (GST): Added to the bill amount of the item: $\\text{Total Bill} = \\text{Cost} + \\text{GST Amount}$.',
        'Compound Interest vs Simple Interest: Growth on growth where interest earned in each period is added to the principal for subsequent periods.'
      ],
      definitions: [
        { term: 'Marked Price (MP)', definition: 'The list price printed on an article before any discount is applied.' },
        { term: 'Compound Interest', definition: 'Interest calculated on the initial principal and also on the accumulated interest of previous periods.' }
      ],
      formulae: [
        { name: 'Compound Amount Formula', formula: 'A = P\\left(1 + \\frac{R}{100}\\right)^n', explanation: 'Total amount after n years compounded annually at rate R%.' },
        { name: 'Compound Interest', formula: 'CI = A - P', explanation: 'Difference between compound amount and principal.' }
      ],
      practiceQuestions: [
        'An item marked at ₹840 is sold for ₹714. What is the discount and discount percentage?',
        'A shopkeeper bought two TV sets at ₹10,000 each. He sold one at a profit of 10% and the other at a loss of 10%. Find overall profit or loss percentage.',
        'Calculate compound interest on ₹10,800 for 3 years at $12\\frac{1}{2}\\%$ per annum compounded annually.',
        'How does compounding half-yearly alter the rate of interest and number of conversion periods?'
      ],
      mcqs: [
        {
          question: 'If interest is compounded half-yearly, the rate of interest $R$ per annum becomes:',
          options: ['$2R$', '$R/2$', '$R/4$', '$R^2$'],
          answer: 1,
          explanation: 'For half-yearly compounding, the annual rate is halved ($R/2$) and the time periods are doubled ($2n$).'
        },
        {
          question: 'A shopkeeper sells a book for ₹180 at a 10% loss. What was the cost price?',
          options: ['₹200', '₹198', '₹190', '₹210'],
          answer: 0,
          explanation: '$SP = 90\\% \\text{ of } CP \\implies 180 = 0.90 \\times CP \\implies CP = 180 / 0.9 = ₹200$.'
        }
      ],
      flashcards: [
        { front: 'What is the formula for Compound Amount compounded annually?', back: '$A = P(1 + R/100)^n$, where $P$ is principal, $R$ is rate %, and $n$ is years.' },
        { front: 'Is discount calculated on Cost Price or Marked Price?', back: 'Discount is always calculated on the Marked Price (MP).' }
      ]
    },
    {
      id: 'c8_math_p2_ch2',
      bookId: 'class8_maths_ganita_prakash_part2',
      chapterNumber: 2,
      chapterTitle: 'Chapter 2: The Baudhayana-Pythagoras Theorem',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=2-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Explores the rich historical and mathematical heritage of the right-angled triangle theorem, documented in the ancient Indian Sulba Sutras by Baudhayana centuries before Pythagoras. Students construct geometric proofs using square dissections, analyze Pythagorean triplets, determine distances in 2D coordinate planes, and apply the theorem to practical heights and diagonals.',
      keyConcepts: [
        'Baudhayana\'s Sulba Sutra Shloka: "The diagonal of a rectangle produces by itself both the areas which the length and breadth produce separately."',
        'The Theorem Statement: In any right-angled triangle, the area of the square on the hypotenuse equals the sum of the areas of the squares on the other two legs: $a^2 + b^2 = c^2$.',
        'Dissection and Visual Proofs: Proof by rearranging 4 congruent right triangles inside a square of side $(a+b)$.',
        'Converse of the Theorem: If the sum of squares of two sides equals the square of the longest side, the triangle must be right-angled.',
        'Practical Applications: Ladders against walls, diagonal paths across fields, and checking square corners in carpentry.'
      ],
      definitions: [
        { term: 'Hypotenuse', definition: 'The longest side of a right-angled triangle, situated directly opposite the right angle ($90^\\circ$).' },
        { term: 'Sulba Sutras', definition: 'Ancient Indian mathematical texts containing geometric altar constructions, cord measurements, and the earliest explicit statements of right-triangle theorems.' }
      ],
      formulae: [
        { name: 'Baudhayana-Pythagoras Theorem', formula: 'a^2 + b^2 = c^2', explanation: 'Where c is the hypotenuse and a, b are the perpendicular legs.' },
        { name: 'Diagonal of a Rectangle', formula: 'd = \\sqrt{l^2 + w^2}', explanation: 'Length of the diagonal of a rectangle of length l and width w.' }
      ],
      practiceQuestions: [
        'A ladder $15\\text{ m}$ long reaches a window $12\\text{ m}$ high from the ground on placing it against a wall at a distance $a$. Find $a$.',
        'State Baudhayana\'s formulation of the diagonal theorem from the Sulba Sutras.',
        'Determine whether a triangle with side lengths $7\\text{ cm}$, $24\\text{ cm}$, and $25\\text{ cm}$ is a right-angled triangle.',
        'Find the perimeter of a rectangle whose length is $40\\text{ cm}$ and a diagonal is $41\\text{ cm}$.'
      ],
      mcqs: [
        {
          question: 'Which of the following side length sets forms a right-angled triangle?',
          options: ['3 cm, 4 cm, 6 cm', '5 cm, 12 cm, 13 cm', '6 cm, 8 cm, 11 cm', '8 cm, 15 cm, 18 cm'],
          answer: 1,
          explanation: '$5^2 + 12^2 = 25 + 144 = 169 = 13^2$. Satisfies $a^2 + b^2 = c^2$.'
        },
        {
          question: 'In ancient India, the Sulba Sutra that first recorded the diagonal area property was authored by:',
          options: ['Baudhayana', 'Varahamihira', 'Bhaskaracharya', 'Brahmagupta'],
          answer: 0,
          explanation: 'Baudhayana Sulba Sutra contains the earliest explicit geometric statement of the theorem.'
        }
      ],
      flashcards: [
        { front: 'What is Baudhayana\'s Theorem?', back: 'In a right-angled triangle, the square on the hypotenuse equals the sum of the squares on the other two sides ($a^2 + b^2 = c^2$).' },
        { front: 'What is the hypotenuse of a right triangle with legs 9 cm and 12 cm?', back: '$\\sqrt{9^2 + 12^2} = \\sqrt{81 + 144} = \\sqrt{225} = 15\\text{ cm}$.' }
      ]
    },
    {
      id: 'c8_math_p2_ch3',
      bookId: 'class8_maths_ganita_prakash_part2',
      chapterNumber: 3,
      chapterTitle: 'Chapter 3: Proportional Reasoning-2',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=3-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Extends proportional reasoning to multi-term ratios ($a:b:c$), dividing quantities into given shares, inverse proportions ($xy = k$), time and work problems, pipe flows, speed vs travel time, and circular proportional visualization through pie charts (circle graphs).',
      keyConcepts: [
        'Multi-term Ratios: Simplifying ratios with three or more terms and partitioning assets proportionally.',
        'Inverse Proportion (Inverse Variation): Two quantities $x$ and $y$ are in inverse proportion if $x \\times y = k$ (a constant), meaning $x_1 y_1 = x_2 y_2$.',
        'Time and Work Dynamics: If $n$ workers take $t$ days, more workers require less time ($n_1 t_1 = n_2 t_2$).',
        'Speed and Time Relationship: Distance constant $\\implies v_1 t_1 = v_2 t_2$.',
        'Pie Charts (Circle Graphs): Proportional central angles $\\theta = \\frac{\\text{Value}}{\\text{Total}} \\times 360^\\circ$.'
      ],
      definitions: [
        { term: 'Inverse Proportion', definition: 'A relationship between two variables where an increase in one causes a proportional decrease in the other, such that their product remains constant.' },
        { term: 'Central Angle', definition: 'The angle subtended at the center of a circle graph by a given sector, proportional to that sector’s share of the total.' }
      ],
      formulae: [
        { name: 'Inverse Proportion Formula', formula: 'x_1 \\cdot y_1 = x_2 \\cdot y_2', explanation: 'Product of inversely varying quantities remains constant.' },
        { name: 'Central Angle of Pie Chart Sector', formula: '\\theta = \\left(\\frac{\\text{Component Value}}{\\text{Total Value}}\\right) \\times 360^\\circ', explanation: 'Converts data component to circular degree measure.' }
      ],
      practiceQuestions: [
        'A car takes 2 hours to reach a destination by traveling at $60\\text{ km/h}$. How long will it take when the car travels at $80\\text{ km/h}$?',
        'If 12 men can construct a shed in 20 days, how many men would be required to finish it in 15 days?',
        'Divide ₹7200 among A, B, and C in the ratio $2 : 3 : 5$.',
        'Draw a pie chart representing the daily activities of a school student (Sleep: 8h, School: 6h, Study: 4h, Play: 3h, Others: 3h).'
      ],
      mcqs: [
        {
          question: 'If $x$ and $y$ are in inverse proportion, then:',
          options: ['$x / y = k$', '$x \\times y = k$', '$x + y = k$', '$x - y = k$'],
          answer: 1,
          explanation: 'In inverse proportion, the product $x \\times y$ is constant.'
        },
        {
          question: 'In a pie chart, what central angle represents $25\\%$ of the total data?',
          options: ['45°', '90°', '120°', '60°'],
          answer: 1,
          explanation: '$25\\% \\text{ of } 360^\\circ = 0.25 \\times 360^\\circ = 90^\\circ$.'
        }
      ],
      flashcards: [
        { front: 'What is the characteristic equation of inverse variation?', back: '$x_1 y_1 = x_2 y_2$ or $y = k/x$.' },
        { front: 'What is the sum of all central angles in a pie chart?', back: '$360^\\circ$.' }
      ]
    },
    {
      id: 'c8_math_p2_ch4',
      bookId: 'class8_maths_ganita_prakash_part2',
      chapterNumber: 4,
      chapterTitle: 'Chapter 4: Exploring Some Geometric Themes',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=4-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Investigates three-dimensional solids, spatial visualization, nets of 3D figures (cubes, cylinders, cones, pyramids), 2D projections from top, front, and side views, and Euler’s formula for polyhedra ($F + V - E = 2$).',
      keyConcepts: [
        '2D Views of 3D Shapes: Identifying top view, front view, and side view of composite block structures.',
        'Nets for Building 3D Solids: 2D unfolding templates that fold into cubes, prisms, cylinders, and pyramids.',
        'Polyhedra: 3D solids whose faces are flat polygonal regions bounded by straight edges meeting at vertices.',
        'Convex and Regular Polyhedra (Platonic Solids): Solids whose faces are identical regular polygons (tetrahedron, cube, octahedron, dodecahedron, icosahedron).',
        'Euler’s Formula for Polyhedra: For any simple polyhedron, the number of Faces ($F$), Vertices ($V$), and Edges ($E$) satisfies $F + V - E = 2$.'
      ],
      definitions: [
        { term: 'Polyhedron', definition: 'A solid figure bounded by plane polygonal faces.' },
        { term: 'Euler’s Formula', definition: 'The topological relationship $F + V - E = 2$ holding for all convex polyhedra.' },
        { term: 'Net', definition: 'A 2D pattern that can be folded along edges to form a 3D polyhedral or curved solid.' }
      ],
      formulae: [
        { name: 'Euler\'s Formula for Polyhedra', formula: 'F + V - E = 2', explanation: 'Relates faces F, vertices V, and edges E of any polyhedron.' }
      ],
      practiceQuestions: [
        'Verify Euler’s formula for a triangular prism (Faces: 5, Vertices: 6, Edges: 9).',
        'Can a polyhedron have 10 faces, 20 edges, and 15 vertices? Justify using Euler\'s formula.',
        'Draw the net of a square pyramid and a closed cylinder.',
        'Differentiate between a prism and a pyramid with diagrams.'
      ],
      mcqs: [
        {
          question: 'If a polyhedron has 6 faces and 8 vertices, how many edges does it have?',
          options: ['12', '14', '10', '16'],
          answer: 0,
          explanation: '$F + V - E = 2 \\implies 6 + 8 - E = 2 \\implies 14 - E = 2 \\implies E = 12$.'
        },
        {
          question: 'Which of the following is NOT a polyhedron?',
          options: ['Cube', 'Cylinder', 'Triangular Prism', 'Octahedron'],
          answer: 1,
          explanation: 'A cylinder has curved surfaces and circular boundaries; polyhedra must have only flat polygonal faces.'
        }
      ],
      flashcards: [
        { front: 'State Euler\'s Formula for polyhedra.', back: '$F + V - E = 2$, where $F$ is faces, $V$ is vertices, and $E$ is edges.' },
        { front: 'How many faces, vertices, and edges does a standard cube have?', back: 'Faces: 6, Vertices: 8, Edges: 12.' }
      ]
    },
    {
      id: 'c8_math_p2_ch5',
      bookId: 'class8_maths_ganita_prakash_part2',
      chapterNumber: 5,
      chapterTitle: 'Chapter 5: Tales by Dots and Lines',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=5-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Introduces Cartesian coordinate geometry, graph plotting, reading continuous line graphs, interpreting slopes, and analyzing real-life distance-time, temperature-time, and economic trend charts.',
      keyConcepts: [
        'The Cartesian Coordinate System: Horizontal x-axis, vertical y-axis, origin $(0,0)$, and plotting ordered pairs $(x, y)$.',
        'Four Quadrants: Signs of coordinates $(+, +), (-, +), (-, -), (+, -)$.',
        'Plotting Linear Relations: Generating coordinate tables from linear formulas (e.g. perimeter of square $P = 4s$) and plotting line graphs.',
        'Interpreting Slopes & Trends: Reading steepness, flat zero-velocity intervals on distance-time charts, and rate of rise/fall.',
        'Applications: Reading hospital temperature charts, journey logs, and consumer usage data.'
      ],
      definitions: [
        { term: 'Abscissa', definition: 'The horizontal x-coordinate of a point on the Cartesian plane.' },
        { term: 'Ordinate', definition: 'The vertical y-coordinate of a point on the Cartesian plane.' },
        { term: 'Origin', definition: 'The point of intersection of the coordinate axes, designated as $(0, 0)$.' }
      ],
      formulae: [
        { name: 'Linear Relationship Equation', formula: 'y = mx + c', explanation: 'Equation of a straight line with slope m and y-intercept c.' }
      ],
      practiceQuestions: [
        'Plot the points $A(2, 3), B(2, 6), C(5, 6), D(5, 3)$ on graph paper. Join them in order and name the figure.',
        'A car travels from City P to City Q. Draw a distance-time graph and find its speed during the first 2 hours.',
        'On which axis does the point $(0, 5)$ lie? On which axis does $(7, 0)$ lie?',
        'Explain what a horizontal flat line on a distance-time graph indicates.'
      ],
      mcqs: [
        {
          question: 'The coordinates of the origin are:',
          options: ['(0, 1)', '(1, 0)', '(0, 0)', '(1, 1)'],
          answer: 2,
          explanation: 'The origin is the intersection of x and y axes, coordinates $(0, 0)$.'
        },
        {
          question: 'Any point whose x-coordinate is 0 lies on the:',
          options: ['x-axis', 'y-axis', 'origin only', 'first quadrant'],
          answer: 1,
          explanation: 'Points of the form $(0, y)$ lie on the y-axis.'
        }
      ],
      flashcards: [
        { front: 'What is the x-coordinate of a point called?', back: 'The Abscissa.' },
        { front: 'What does a horizontal line in a distance-time graph signify?', back: 'The object is at rest (speed is 0).' }
      ]
    },
    {
      id: 'c8_math_p2_ch6',
      bookId: 'class8_maths_ganita_prakash_part2',
      chapterNumber: 6,
      chapterTitle: 'Chapter 6: Algebra Play',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=6-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Develops mastery in algebraic factorisation, solving linear equations in one variable with variables on both sides, transposing terms, and factorising algebraic expressions using common factors, regrouping, identities, and splitting the middle term ($x^2 + (a+b)x + ab$).',
      keyConcepts: [
        'Concept of Factorisation: Writing an algebraic expression as the product of its irreducible factors.',
        'Method of Common Factors: Factoring out the greatest common divisor monomial (e.g. $12a^2b + 15ab^2 = 3ab(4a + 5b)$).',
        'Factorisation by Regrouping: Grouping terms to uncover common binomial factors ($ax + bx + ay + by = (x+y)(a+b)$).',
        'Using Identities for Factorisation: Recognizing $a^2 - b^2 = (a-b)(a+b)$ and perfect square trinomials $a^2 \\pm 2ab + b^2 = (a \\pm b)^2$.',
        'Splitting the Middle Term: Factorising quadratic trinomials of the form $x^2 + px + q$ where $p = a+b$ and $q = ab$.',
        'Solving Linear Equations: Isolating variables using balanced operations and transposition across the equality sign.'
      ],
      definitions: [
        { term: 'Factorisation', definition: 'Decomposing an algebraic expression into a product of simpler irreducible factors.' },
        { term: 'Linear Equation', definition: 'An algebraic equation in which each term has an exponent of 1 and whose graph is a straight line.' }
      ],
      formulae: [
        { name: 'Quadratic Factorisation Identity', formula: 'x^2 + (a + b)x + ab = (x + a)(x + b)', explanation: 'Splitting middle term to factorise quadratic expressions.' },
        { name: 'Difference of Squares Factorisation', formula: 'a^2 - b^2 = (a + b)(a - b)', explanation: 'Factorising the difference of two perfect squares.' }
      ],
      practiceQuestions: [
        'Factorise: $49x^2 - 36$.',
        'Factorise by splitting the middle term: $y^2 - 7y + 12$.',
        'Solve the linear equation: $5x + \\frac{7}{2} = \\frac{3}{2}x - 14$.',
        'Factorise completely: $z - 7 + 7xy - xyz$.'
      ],
      mcqs: [
        {
          question: 'The factors of $x^2 - 16$ are:',
          options: ['$(x - 4)^2$', '$(x + 4)^2$', '$(x - 4)(x + 4)$', '$(x - 16)(x + 1)$'],
          answer: 2,
          explanation: 'Using difference of squares $a^2 - b^2 = (a-b)(a+b)$, $x^2 - 4^2 = (x-4)(x+4)$.'
        },
        {
          question: 'Factorising $x^2 + 5x + 6$ gives:',
          options: ['$(x + 2)(x + 3)$', '$(x + 1)(x + 6)$', '$(x - 2)(x - 3)$', '$(x + 5)(x + 1)$'],
          answer: 0,
          explanation: 'Need two numbers whose sum is 5 and product is 6: 2 and 3. So $(x+2)(x+3)$.'
        }
      ],
      flashcards: [
        { front: 'What is the first step in factorising any algebraic expression?', back: 'Look for and factor out any common monomial factor from all terms.' },
        { front: 'What are the factors of $a^2 - 2ab + b^2$?', back: '$(a - b)^2$ or $(a - b)(a - b)$.' }
      ]
    },
    {
      id: 'c8_math_p2_ch7',
      bookId: 'class8_maths_ganita_prakash_part2',
      chapterNumber: 7,
      chapterTitle: 'Chapter 7: Area',
      officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=7-7',
      sourceType: 'official_curriculum',
      lastVerified: '2026-09-23',
      status: 'active',
      overview: 'Comprehensive mensuration covering perimeter and area of plane figures (trapezium, general quadrilaterals by triangulation, rhombus), and surface area and volume of 3D solids: cube, cuboid, and right circular cylinder. Emphasizes conversion of units ($1\\text{ m}^3 = 1000\\text{ L}$, $1\\text{ cm}^3 = 1\\text{ mL}$) and real-life packaging and excavation problems.',
      keyConcepts: [
        'Area of a Trapezium: Half the product of the sum of parallel sides and the perpendicular distance between them: $\\text{Area} = \\frac{1}{2}(a + b)h$.',
        'Area of General Quadrilateral & Rhombus: Dividing into two triangles along diagonal: $\\text{Area} = \\frac{1}{2}d(h_1 + h_2)$; for rhombus $\\text{Area} = \\frac{1}{2}d_1 d_2$.',
        'Surface Area of Cuboid & Cube: $\\text{Total Surface Area of Cuboid} = 2(lb + bh + hl)$; $\\text{Lateral Surface Area} = 2h(l + b)$; $\\text{Cube TSA} = 6a^2$.',
        'Right Circular Cylinder: $\\text{Curved Surface Area} = 2\\pi rh$; $\\text{Total Surface Area} = 2\\pi r(r + h)$.',
        'Volume of Solids: Capacity measurements; $\\text{Cuboid} = l \\times b \\times h$; $\\text{Cube} = a^3$; $\\text{Cylinder} = \\pi r^2 h$.'
      ],
      definitions: [
        { term: 'Lateral (Curved) Surface Area', definition: 'The area of all the sides of a 3D solid excluding its top and bottom base faces.' },
        { term: 'Capacity', definition: 'The volume of liquid or substance a hollow container can hold, usually measured in litres or millilitres.' }
      ],
      formulae: [
        { name: 'Area of a Trapezium', formula: 'A = \\frac{1}{2}(a + b)h', explanation: 'Where a and b are parallel bases and h is altitude.' },
        { name: 'Total Surface Area of Cylinder', formula: 'TSA = 2\\pi r(r + h)', explanation: 'Sum of curved surface and two circular end disks.' },
        { name: 'Volume of Cylinder', formula: 'V = \\pi r^2 h', explanation: 'Base area times height of cylinder.' }
      ],
      practiceQuestions: [
        'The shape of the top surface of a table is a trapezium. Find its area if its parallel sides are $1\\text{ m}$ and $1.2\\text{ m}$ and perpendicular distance is $0.8\\text{ m}$.',
        'The diagonals of a rhombus are $7.5\\text{ cm}$ and $12\\text{ cm}$. Find its area.',
        'A closed cylindrical tank of radius $7\\text{ m}$ and height $3\\text{ m}$ is made from a sheet of metal. How much sheet of metal is required?',
        'A godown is in the form of a cuboid of measures $60\\text{ m} \\times 40\\text{ m} \\times 30\\text{ m}$. How many cuboidal boxes can be stored in it if the volume of one box is $0.8\\text{ m}^3$?'
      ],
      mcqs: [
        {
          question: 'The area of a rhombus whose diagonals are $10\\text{ cm}$ and $8.2\\text{ cm}$ is:',
          options: ['82 cm²', '41 cm²', '164 cm²', '20.5 cm²'],
          answer: 1,
          explanation: '$\\text{Area} = \\frac{1}{2} \\times d_1 \\times d_2 = \\frac{1}{2} \\times 10 \\times 8.2 = 41\\text{ cm}^2$.'
        },
        {
          question: 'If the height of a cylinder is doubled and the radius is halved, its volume will be:',
          options: ['Doubled', 'Halved', 'Remains same', 'Quadrupled'],
          answer: 1,
          explanation: 'New volume $= \\pi (r/2)^2 (2h) = \\pi \\frac{r^2}{4} \\times 2h = \\frac{1}{2}\\pi r^2 h = \\text{half of original volume}$.'
        }
      ],
      flashcards: [
        { front: 'What is the formula for the volume of a cylinder?', back: '$V = \\pi r^2 h$.' },
        { front: 'How many litres are in one cubic metre ($1\\text{ m}^3$)?', back: '$1\\text{ m}^3 = 1000\\text{ litres}$.' }
      ]
    }
  ]
};

export const class8MathsEducationalVideos: EducationalVideo[] = [
  {
    id: 'c8_math_vid_01',
    title: 'Class 8 Maths Part 1 Ch 1: A Square and A Cube - Visual Roots & Patterns',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 1',
    chapterNumber: 1,
    chapterTitle: 'Chapter 1: A Square and A Cube',
    language: 'English',
    topic: 'Square Roots, Long Division Algorithm, Hardy-Ramanujan Numbers, and Cube Roots',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=1-7',
    duration: '32:45',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_02',
    title: 'Class 8 Maths Part 1 Ch 2: Power Play - Laws of Exponents & Scientific Notation',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 1',
    chapterNumber: 2,
    chapterTitle: 'Chapter 2: Power Play',
    language: 'English',
    topic: 'Negative Exponents, Scientific Standard Form, and Exponential Paper Folding',
    thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=2-7',
    duration: '28:10',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_03',
    title: 'Class 8 Maths Part 1 Ch 3: A Story of Numbers - Cryptarithms & Place Value',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 1',
    chapterNumber: 3,
    chapterTitle: 'Chapter 3: A Story of Numbers',
    language: 'English',
    topic: 'History of Zero, Positional Systems, Letter Puzzles, and Divisibility Proofs',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=3-7',
    duration: '30:15',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_04',
    title: 'Class 8 Maths Part 1 Ch 4: Quadrilaterals - Angles, Parallelograms & Polygons',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 1',
    chapterNumber: 4,
    chapterTitle: 'Chapter 4: Quadrilaterals',
    language: 'English',
    topic: 'Convex Polygons, Exterior Angle Sum Theorem, Rhombus, and Diagonal Theorems',
    thumbnailUrl: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=4-7',
    duration: '35:20',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_05',
    title: 'Class 8 Maths Part 1 Ch 5: Number Play - Magic Squares & Triangular Numbers',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 1',
    chapterNumber: 5,
    chapterTitle: 'Chapter 5: Number Play',
    language: 'English',
    topic: 'Figurate Numbers, 3x3 Magic Square Matrices, and Invariant Logic',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=5-7',
    duration: '26:50',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_06',
    title: 'Class 8 Maths Part 1 Ch 6: We Distribute, Yet Things Multiply - Algebraic Identities',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 1',
    chapterNumber: 6,
    chapterTitle: 'Chapter 6: We Distribute, Yet Things Multiply',
    language: 'English',
    topic: 'Distributive Law, Area Dissections for (a+b)², and Difference of Squares',
    thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=6-7',
    duration: '31:40',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_07',
    title: 'Class 8 Maths Part 1 Ch 7: Proportional Reasoning-1 - Direct Variation & Unitary Method',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 1',
    chapterNumber: 7,
    chapterTitle: 'Chapter 7: Proportional Reasoning-1',
    language: 'English',
    topic: 'Direct Proportion, Map Scale Ratios, and Origin-Passing Linear Graphs',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp1=7-7',
    duration: '29:30',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_08',
    title: 'Class 8 Maths Part 2 Ch 1: Fractions in Disguise - Percentages & Compound Interest',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 2',
    chapterNumber: 1,
    chapterTitle: 'Chapter 1: Fractions in Disguise',
    language: 'English',
    topic: 'Discounts, GST Calculations, and Compound Interest Formula Derivation',
    thumbnailUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=1-7',
    duration: '34:10',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_09',
    title: 'Class 8 Maths Part 2 Ch 2: Baudhayana-Pythagoras Theorem - Sulba Sutras & Geometric Proofs',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 2',
    chapterNumber: 2,
    chapterTitle: 'Chapter 2: The Baudhayana-Pythagoras Theorem',
    language: 'English',
    topic: 'Indian Geometry, Cord Altars, Triplets, and Practical Applications',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=2-7',
    duration: '33:25',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_10',
    title: 'Class 8 Maths Part 2 Ch 3: Proportional Reasoning-2 - Inverse Variation & Pie Charts',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 2',
    chapterNumber: 3,
    chapterTitle: 'Chapter 3: Proportional Reasoning-2',
    language: 'English',
    topic: 'Inverse Variation, Time & Work Mechanics, and Central Angles in Pie Charts',
    thumbnailUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=3-7',
    duration: '31:50',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_11',
    title: 'Class 8 Maths Part 2 Ch 4: Exploring Some Geometric Themes - Euler’s Formula & 3D Nets',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 2',
    chapterNumber: 4,
    chapterTitle: 'Chapter 4: Exploring Some Geometric Themes',
    language: 'English',
    topic: 'Polyhedra, F + V - E = 2, Top/Front/Side Projections, and Platonic Solids',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=4-7',
    duration: '27:15',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_12',
    title: 'Class 8 Maths Part 2 Ch 5: Tales by Dots and Lines - Coordinate Plane & Graph Trends',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 2',
    chapterNumber: 5,
    chapterTitle: 'Chapter 5: Tales by Dots and Lines',
    language: 'English',
    topic: 'Cartesian Coordinates, Distance-Time Analysis, and Slope Interpretation',
    thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=5-7',
    duration: '28:40',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_13',
    title: 'Class 8 Maths Part 2 Ch 6: Algebra Play - Factorisation & Linear Equations',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 2',
    chapterNumber: 6,
    chapterTitle: 'Chapter 6: Algebra Play',
    language: 'English',
    topic: 'Splitting the Middle Term, Regrouping Terms, and Transposition Techniques',
    thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=6-7',
    duration: '36:00',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  },
  {
    id: 'c8_math_vid_14',
    title: 'Class 8 Maths Part 2 Ch 7: Area - Trapeziums, Surface Area & Cylinder Volumes',
    classLevel: 'Class 8',
    subject: 'Mathematics',
    bookTitle: 'Class 8 Mathematics Ganita Prakash Part 2',
    chapterNumber: 7,
    chapterTitle: 'Chapter 7: Area',
    language: 'English',
    topic: 'Mensuration, Area of Trapezium, Cylinder Total Surface Area, and Volume Conversions',
    thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&auto=format&fit=crop&q=60',
    officialUrl: 'https://ncert.nic.in/textbook.php?hegp2=7-7',
    duration: '35:30',
    sourceBadge: 'PM eVIDYA',
    lastVerified: '2026-09-23'
  }
];
