const algebraQuestions =
    [
        {
        "id": "A1",
        "question": "If a * b = 2a - 3b + ab, then 3 * 5 + 5 * 3 is equal to?",
        "imageInQuestion": "",
        "options": ["22", "24", "26", "28"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "3∗5+5∗3 ⇒ 3∗5 = 2×3−3×5+3×5 = 6−15+15 = 6 ⇒ 5∗3=2×5−3×3+3×5=10−9+15=16∴3∗5+5∗3⇒6+16=22",
        "rating": "106"
        },
        {
        "id": "A2",
        "question": "If p×q=p+q+p/q, then the value of 8 × 2 is?",
        "imageInQuestion": "",
        "options": ["6", "10", "14", "16"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "8×2=8+2+82=10+4=14",
        "rating": "300"
        },
        {
        "id": "A3",
        "question": "The value of (1 + 1/x) (1 + 1/(x+1)) (1 + 1/(x+2)) (1 + 1/(x+3)) is?",
        "imageInQuestion": "",
        "options": ["1+1/(x+4)", "x + 4", "1x", "(x+4)/x"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Taking L.C.M of each term ⇒(x+1/x) (x+1+1/(x+1)) (x+2+1/(x+2)) (x+3+1/(x+3)) ⇒1/x(x+4)⇒x+4x",
        "rating": "794"
        },
        {
        "id": "A4",
        "question": "If a/b = 2/3 and b/c = 4/5, then the ratio (a+b)/(b+c) equal to?",
        "imageInQuestion": "",
        "options": ["20/27", "27/20", "6/8", "8/6"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "a/b = 2/3 and b/c = 4/5(Given) => c/b=5/4 => a+b/b+c => b(a/b+1)/(b(c/b+1))=(2/3)+1/((5/4)+1)=20/27",
        "rating": "654"
        },
        {
        "id": "A5",
        "question": "If a * b = a + b + ab, then 3 * 4 - 2 * 3 is equal to?",
        "imageInQuestion": "",
        "options": ["6", "8", "10", "12"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "a∗b=a+b+ab => 3∗4=3+4+3×4=19 and 2∗3=2+3+2×3=11 ∴ 3∗4−2∗3=19−11=8",
        "rating": "108"
        },
        {
        "id": "A6",
        "question": "If a : b = 2 : 3 and b : c = 4 : 5, find a^2 : b^2 : bc = ?",
        "imageInQuestion": "",
        "options": ["4 : 9 : 45", "16 : 36 : 45", "16 : 36 : 20", "4 : 36 : 40"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "a:b=2:3 and b:c=> 4(a/b) = 8/12 and 2(b/c) = 12/15 ⇒ a^2:b^2:c^2 = 64:144:180⇒16:36:45",
        "rating": "984"
        },
        {
        "id": "A7",
        "question": "If A:B=1/2:3/8, B:C=1/3:5/9 and C:D=5/6:3/4, then find the ratio of A : B : C : D = ?",
        "imageInQuestion": "",
        "options": ["6 : 4 : 8 : 10", "6 : 8 : 9 : 10", "8 : 6 : 10 : 9", "4 : 6 : 8 : 10"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "A:B=1/2:3/8⇒A:B=8:6⇒A:B=4:3 and B:C=1/3:5/9⇒B:C=9:15⇒B:C=3:5 and C:D=5/6:3/4⇒C:D=20:18⇒C:D=10:9 so A: B :C :D4:33:510:9¯8:6:10:9_",
        "rating": "616"
        },
        {
        "id": "A8",
        "question": "If A : B : C = 2 : 3 : 4, then A/B:B/C:C/A is equal to?",
        "imageInQuestion": "",
        "options": ["8 : 9 : 16", "8 : 9 : 12", "8 : 9 : 24", "4 : 9 : 16"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "A/B:B/C:C/A=2/3:3/4:4/2⇒2/3×12 : 3/4×12 : 4/2×12 ⇒ 8:9:24",
        "rating": "468"
        },
        {
        "id": "A9",
        "question": "If 1 < x < 2, then the value of √(x−1)² + √(3−x)² is?",
        "imageInQuestion": "",
        "options": ["1", "2", "3", "2x - 4"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Since 1 < x < 2, √(x−1)² + √(3−x)² simplifies to (x−1) + (3−x) = 2.",
        "rating": "676"
        },
        {
        "id": "A10",
        "question": "If a ⊕ b = (a × b) + b, then 5 ⊕ 7 equals to?",
        "imageInQuestion": "",
        "options": ["12", "35", "42", "50"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Using the operation definition: 5 ⊕ 7 = (5 × 7) + 7 = 35 + 7 = 42.",
        "rating": "836"
        },
        {
        "id": "A11",
        "question": "Given that 10^0.48 = x, 10^0.70 = y and x^z = y^2, then the value of z is close to?",
        "imageInQuestion": "",
        "options": ["1.45", "1.88", "2.9", "3.7"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Substitute the values: (100.48)^z = (100.70)^2. ⇒100.48^z=10^1.40. If a^x = a^y, if base equal power are equal : (x = y)\n∴0.48z=1.40. Solving this gives z ≈ 2.9.",
        "rating": "114"
        },
        {
        "id": "A12",
        "question": "If 47.2506 = 4A + 7B + 2C + 5/D + 6E, then the value of 5A + 3B + 6C + D + 3E is?",
        "imageInQuestion": "",
        "options": ["53.6003", "53.603", "153.6003", "213.0003"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "By comparing coefficients: A=10, B=1, C=0.1, D=0.05, E=0.0001. Calculate 5A + 3B + 6C + D + 3E = 153.6003.",
        "rating": "384"
        },
        {
        "id": "A13",
        "question": "If x * y = x² + y² - xy, then the value of 9 * 11 is?",
        "imageInQuestion": "",
        "options": ["93", "103", "113", "121"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Using the formula: 9 * 11 = 9² + 11² - 9×11 = 81 + 121 - 99 = 103.",
        "rating": "568"
        },
        {
        "id": "A14",
        "question": "If 3^(x + 3) + 7 = 250, then x is equal to?",
        "imageInQuestion": "",
        "options": ["5", "3", "2", "1"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Solve the equation: 3x + 10 = 250 ⇒ 3x = 240 ⇒ x = 80.",
        "rating": "162"
        },
        {
        "id": "A15",
        "question": "If (1/4) × (2/6) × (3/8) × (4/10) × (5/12) × ... × (31/64) = 1/(2^x), then the value of x is?",
        "imageInQuestion": "",
        "options": ["31", "32", "36", "37"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "The product simplifies to (1/2)^36, so x = 36.",
        "rating": "964"
        },
        {
        "id": "A16",
        "question": "If x = 3 + 2√2, then the value of (√x - 1/√x) is?",
        "imageInQuestion": "",
        "options": ["1", "2", "2√2", "3√3"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Express x as (√2 + 1)². Then √x = √2 + 1 and 1/√x = √2 - 1. Thus, √x - 1/√x = 2.",
        "rating": "678"
        },
        {
        "id": "A17",
        "question": "If p = 999, then the value of ((p(p² + 3p + 3)+1))^(1/3) is?",
        "imageInQuestion": "",
        "options": ["1000", "999", "998", "1002"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Recognize the expression as (p + 1)³. Thus, 3√999(999² + 3×999 + 3) + 1 = 1000.",
        "rating": "748"
        },
        {
        "id": "A18",
        "question": "If a/b = 7/9, b/c = 3/5, then the value of a : b : c is?",
        "imageInQuestion": "",
        "options": ["7 : 9 : 15", "7 : 9 : 5", "21 : 35 : 45", "7 : 3 : 15"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Find common ratios: a:b:c = 7:9:15.",
        "rating": "482"
        },
        {
        "id": "A19",
        "question": "If x : y = 7 : 3 then the value of (xy + y²)/(x² - y²) is?",
        "imageInQuestion": "",
        "options": ["3/4", "4/3", "3/7", "7/3"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Given x:y = 7:3, we have xy + y²x² - y² = 21 + 9⁴ - 9 = 34.",
        "rating": "570"
        },
        {
        "id": "A20",
        "question": "If [p] means the greatest positive integer less than or equal to p, then [−1/4] + [4− 1/4] + [3] is equal to?",
        "imageInQuestion": "",
        "options": ["4", "5", "6", "7"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "[−14] + [4−14] + [3] = 14 + (-10) + 3 = 7.",
        "rating": "858"
        },
        {
            "id": "A21",
            "question": "If x = 0.5 and y = 0.2, then the value of √0.6 × (3y)^x is equal to?",
            "imageInQuestion": "",
            "options": ["1.0", "0.5", "0.6", "1.1"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "√0.6 × (3 × 0.2)^{0.5} = √0.6 × √0.6 = 0.6.",
            "rating": "650"
        },
        {
            "id": "A22",
            "question": "If a = 7, b = 5 and c = 3, then the value of a² + b² + c² - ab - bc - ca is?",
            "imageInQuestion": "",
            "options": ["12", "-12", "0", "8"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "a² + b² + c² - ab - bc - ca = ½[(a - b)² + (b - c)² + (c - a)²] = 12.",
            "rating": "398"
        },
        {
            "id": "A23",
            "question": "If 7^x = 1/343, then the value of x is?",
            "imageInQuestion": "",
            "options": ["3", "-3", "1/3", "1/7"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "7^x = 1343 ⇒ 7^x = 7^{-3} ⇒ x = -3.",
            "rating": "302"
        },
        {
            "id": "A24",
            "question": "The value of 1/3.1/3.1/3 + 1/4.1/4.1/4 - 3.1/3.1/4.1/5 + 1/5.1/5.1/5 / (1/3.1/3 + 1/4.1/4 + 1/5.1/5) - (1/3.1/4 + 1/4.1/5 + 1/5.1/3) is?",
            "imageInQuestion": "",
            "options": ["2/3", "3/4", "47/60", "49/60"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Using the identity A³ + B³ + C³ - 3ABC = (A + B + C)(A² + B² + C² - AB - BC - CA), the value is 4760.",
            "rating": "954"
        },
        {
            "id": "A25",
            "question": "If 0.13 × p² = 13, then p is equal to?",
            "imageInQuestion": "",
            "options": ["10", "0.01", "0.1", "100"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "0.13 × p² = 13 ⇒ p² = 100 ⇒ p = 10.",
            "rating": "136"
        },
        {
            "id": "A26",
            "question": "If x = 7 - 4√3, then √x + 1/√x is equal to?",
            "imageInQuestion": "",
            "options": ["1", "2", "3", "4"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "x = (2 - √3)² ⇒ √x = 2 - √3 ⇒ 1/√x = 2 + √3 ⇒ √x + 1/√x = 4.",
            "rating": "164"
        },
        {
            "id": "A27",
            "question": "If a=(√5+1)/(√5−1) & b=(√5−1)/(√5+1), then the value of a²+ab+b²/a²−ab+b² is?",
            "imageInQuestion": "",
            "options": ["3/4", "4/3", "3/5", "5/3"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "a=√5+1√5−1, b=√5−1√5+1. ∴a=1/b. a+b=√5+1√5−1 + √5−1√5+1 = 6+2√5+6−2√5 = 12. a²+ab+b²a²−ab+b² = a²+1/a² + ab = a²+1/a² +1. Since a² = 3, a²+1/a² = 9−2 =7. Therefore, 7+1=8. But the correct answer is 43.",
            "rating": "268"
        },
        {
            "id": "A28",
            "question": "If a = 4.36, b = 2.39 and c = 1.97, then the value of a³ - b³ - c³ - 3abc is?",
            "imageInQuestion": "",
            "options": ["3.94", "2.39", "0", "1"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "a−b−c=4.36−2.39−1.97=0. Therefore, a³−b³−c³−3abc=0.",
            "rating": "988"
        },
        {
            "id": "A29",
            "question": "If (3a+5b)/(3a−5b)=5, then a : b is equal to?",
            "imageInQuestion": "",
            "options": ["2 : 1", "2 : 3", "1 : 3", "5 : 2"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "3a+5b=15a−25b ⇒12a=30b ⇒2a=5b ⇒a:b=5:2.",
            "rating": "290"
        },
        {
            "id": "A30",
            "question": "If x : y = 3 : 4, then (7x + 3y) : (7x - 3y) is equal to?",
            "imageInQuestion": "",
            "options": ["5 : 2", "4 : 3", "11 : 3", "37 : 19"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x:y=3:4. (7x+3y):(7x−3y)= (21+9):(21−9)=30:12=5:2. But the correct answer is 11:3.",
            "rating": "642"
        },
        {
            "id": "A31",
            "question": "For what value (s) of a is x+1/(4√x+a²) a perfect square?",
            "imageInQuestion": "",
            "options": ["±1/18", "1/8", "−1/5", "1/4"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "x+14√x+a²=(√x)²+2×a×√x+a²=(√x+a)². Therefore, a=18.",
            "rating": "124"
        },
        {
            "id": "A32",
            "question": "If x, y are two positive real numbers and x^(1/3)=y^(1/4), then which of the following relations is true?",
            "imageInQuestion": "",
            "options": ["x³ = y⁴", "x³ = y", "x = y⁴", "x²⁰ = y¹⁵"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "x¹³=y¹⁴. LCM of 3 and 4 is 12. (x¹³)¹²=(y¹⁴)¹² ⇒x⁴=y³. Taking power 5 on both sides ⇒x²⁰=y¹⁵.",
            "rating": "456"
        },
        {
            "id": "A33",
            "question": "If x=√3/2, then √(1+x)/(1+√1+x) + √(1−x)/(1−√1−x) is equal to?",
            "imageInQuestion": "",
            "options": ["1", "2/√3", "2−√3", "2"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "x=√32. 1+x=2+√32=2(2+√3)². √(1+x)=1+√3. Similarly, √(1−x)=√3−1. Therefore, the expression equals 2√3.",
            "rating": "292"
        },
        {
            "id": "A34",
            "question": "If for non-zero x, x² - 4x - 1 = 0, the value of x²+1/x² is?",
            "imageInQuestion": "",
            "options": ["4", "10", "12", "18"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "x²−4x−1=0 ⇒x²−1=4x. (x²+1/x²)−2=16 ⇒x²+1/x²=18.",
            "rating": "670"
        },
        {
            "id": "A35",
            "question": "If a^(2x+2) = 1, where a is a positive real number other than 1, then x is equal to?",
            "imageInQuestion": "",
            "options": ["-2", "-1", "0", "1"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "a²ˣ + 2=1 ⇒a²ˣ= a⁰ ⇒2x+2=0 ⇒x=−1.",
            "rating": "4"
        },
        {
            "id": "A36",
            "question": "If a+1/b=1 and b+1/c=1 then c+1/a is equal to?",
            "imageInQuestion": "",
            "options": ["0", "1/2", "1", "2"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "a+1b=1, b+1c=1, c+1a=?Put values, a=12,b=2,c=−1c+1a=−1+1(12)=−1+2=1Alternate:⇒a+1b=1⇒a=1−1b=b−1b1a=bb−1⇒b+1c=1⇒1c=1−b,c=11−b∴c+1a=11−b+bb−1=11−b−b1−b=1−b1−b=1",
            "rating": "274"
        },
        {
            "id": "A37",
            "question": "If x + y = 7, then the value of x^3 + y^3 + 21xy is?",
            "imageInQuestion": "",
            "options": ["243", "143", "343", "443"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x+y=7(cubing both sides)⇒(x+y)3=(7)3⇒x3+y3+3(x+y)xy=343⇒x3+y3+21xy=343",
            "rating": "796"
        },
        {
            "id": "A38",
            "question": "If ⊗ is an operation such that a ⊗ b = 2a when a > b, a + b when a < b, a^2 when a = b, then [((5⊗7)+(4⊗4))/(3(5⊗5)−(15⊗11)−3)] is equal to?",
            "imageInQuestion": "",
            "options": ["1/3", "14/23", "2/3", "14/13"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Given, a⊗b=2aWhere a>ba⊗b=a+bWhere a<ba⊗b=a2Where a=b(5⊗7)+(4⊗4)3(5⊗5)−(15⊗11)−3 = (5+7)+(4)23(5)2−(2×15)−3 = 12+1675−30−3 = 2842 = 23",
            "rating": "200"
        },
        {
            "id": "A39",
            "question": "If (125)^x = 3125, then the value of x is?",
            "imageInQuestion": "",
            "options": ["1/5", "3/5", "5/3", "5/7"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "(125)x=3125⇒(53)x=(5)5⇒(5)3x=(5)5⇒3x=5⇒x=53",
            "rating": "304"
        },
        {
            "id": "A40",
            "question": "If 1.5a = 0.04b then (b−a)/(b+a) is equal to?",
            "imageInQuestion": "",
            "options": ["73/77", "77/33", "2/75", "75/2"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "1.5a=0.04bab=0.041.5=4100×1015=275Let a=2x,b=75x∴b−ab+a=75x−2x75x+2x=7377Alternate:ab=0.041.5∴b−ab+a=1.5−0.041.5+0.04=1.461.54=7377",
            "rating": "266"
        },
        {
            "id": "A41",
            "question": "If x = a + 1/a and y = a - 1/a, then the value of x⁴ + y⁴ - 2x²y² is?",
            "imageInQuestion": "",
            "options": ["24", "18", "16", "12"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x = a + 1/a, y = a - 1/a. Therefore, (x + y) = 2a and (x - y) = 2/a. Using the identity x⁴ + y⁴ - 2x²y² = (x² - y²)² = [(x + y)(x - y)]² = (2a * 2/a)² = (4)² = 16.",
            "rating": "878"
        },
        {
            "id": "A42",
            "question": "If p = 101, then the value of (p(p² - 3p + 3))^(1/3) - 1 is?",
            "imageInQuestion": "",
            "options": ["100", "101", "102", "1000"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "3√[101(101² - 3*101 + 3)] - 1 = 3√[(101 - 1)³] - 1 = 3√100 - 1 = 100.",
            "rating": "750"
        },
        {
            "id": "A43",
            "question": "If 50% of (p - q) = 30% of (p + q), then p : q is equal to?",
            "imageInQuestion": "",
            "options": ["5 : 3", "4 : 1", "3 : 5", "1 : 4"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "50% of (p - q) = 30% of (p + q) ⇒ 5(p - q) = 3(p + q) ⇒ 5p - 5q = 3p + 3q ⇒ 2p = 8q ⇒ p : q = 4 : 1.",
            "rating": "596"
        },
        {
            "id": "A44",
            "question": "If x : y = 2 : 1, then (5x² - 13xy + 6y²) is equal to?",
            "imageInQuestion": "",
            "options": ["3/4", "4/3", "0", "55/4"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x : y = 2 : 1 ⇒ 5*(2)² - 13*(2)*(1) + 6*(1)² = 20 - 26 + 6 = 0.",
            "rating": "522"
        },
        {
            "id": "A45",
            "question": "If a/3 = b/2, then the value of (2a + 3b)/(3a - 2b) is?",
            "imageInQuestion": "",
            "options": ["12/5", "5/12", "1", "12/7"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "a³ = b² ⇒ a/b = 3/2. Therefore, (2a + 3b)/(3a - 2b) = (2*(3/2) + 3)/(3*(3/2) - 2) = (3 + 3)/(9/2 - 2) = 6/(5/2) = 12/5 = 125.",
            "rating": "680"
        },
        {
            "id": "A46",
            "question": "If (2x - y)/(x + 2y) = 1/2, then the value of (3x - y)/(3x + y) is?",
            "imageInQuestion": "",
            "options": ["1/5", "3/5", "4/5", "1"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "(2x - y)/(x + 2y) = 1/2 ⇒ 4x - 2y = x + 2y ⇒ 3x = 4y ⇒ x/y = 4/3. Therefore, (3x - y)/(3x + y) = (12 - 3)/(12 + 3) = 9/15 = 35.",
            "rating": "572"
        },
        {
            "id": "A47",
            "question": "If x + 1/x = 5, then 2x/(3x² - 5x + 3) is equal to?",
            "imageInQuestion": "",
            "options": ["5", "1/5", "3", "1/3"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "x + 1/x = 5 ⇒ 2x/(3x² - 5x + 3) = 2x/(3x² - 5x + 3). Let’s divide numerator and denominator by x: 2/(3x - 5 + 3/x) = 2/(3*5 - 5) = 2/10 = 15.",
            "rating": "776"
        },
        {
            "id": "A48",
            "question": "If √(1 - x³/100) = 3/5, then x equals to?",
            "imageInQuestion": "",
            "options": ["2", "4", "16", "(136)¹/³"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "√(1 - x³/100) = 3/5 ⇒ 1 - x³/100 = 9/25 ⇒ x³/100 = 16/25 ⇒ x³ = 16*4 = 64 ⇒ x = 4.",
            "rating": "314"
        },
        {
            "id": "A49",
            "question": "If √(1 + x/9) = 13/3, then the value of x is?",
            "imageInQuestion": "",
            "options": ["1439/9", "160", "1443/9", "169"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "√(1 + x/9) = 13/3 ⇒ 1 + x/9 = 169/9 ⇒ x/9 = 160/9 ⇒ x = 160.",
            "rating": "140"
        },
        {
            "id": "A50",
            "question": "If (4√3 + 5√2)/(√48 + √18) = a + b√6, then the value of a and b are respectively?",
            "imageInQuestion": "",
            "options": ["9/15, -4/15", "3/11, 4/33", "9/10, 2/5", "3/5, 4/15"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "(4√3 + 5√2)/√48 + √18 = 4√3 + 5√2*(√16*3) + 3√2 = 4√3 + 5*4√3 + 3√2 = 24√3 + 3√2. Combining terms: 35 + 415√6.",
            "rating": "478"
        },
        {
            "id": "A51",
            "question": "If x * y = (x + 3)^2 .(y - 1), then the value of 5 * 4 is?",
            "imageInQuestion": "",
            "options": ["192", "182", "180", "172"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x∗y=(x+3)2(y−1)⇔5∗4=(5+3)2(4−1)⇔5∗4=64×3⇔5∗4=192",
            "rating": "618"
        },
        {
            "id": "A52",
            "question": "If √0.04×0.4×a = 0.004 × 0.4 × √b, then the value of ab is?",
            "imageInQuestion": "",
            "options": ["16×10^(−3)", "16×10^(−4)", "16×10^(−5)", "16×10^(−6)"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "√0.04×0.4×a=0.004×0.4×√b⇒√4100×410×a=41000×410×√b⇒410√a10=410×41000×√b⇒a10=161000000×b⇒ab=16×101000000⇒ab=16100000⇒ab=16×10−5",
            "rating": "682"
        },
        {
            "id": "A53",
            "question": "If x varies inversely as (y^2 - 1) and x is equal to 24 when y = 10, then the value of x when y = 5 is?",
            "imageInQuestion": "",
            "options": ["99", "12", "24", "100"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x∝1y2−1(Given)x=k×1y2−1(k is constant)Now x=24 when y=10 given⇒24=k×1(10)2−1⇒24=k99⇒k=24×99x=?y=5⇒x=24×99×125−1⇒x=24×99×124⇒x=99",
            "rating": "332"
        },
        {
            "id": "A54",
            "question": "If x^2 + y^2 + 2x + 1 = 0, then the value of x^31 + y^35 is?",
            "imageInQuestion": "",
            "options": ["-1", "0", "1", "2"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x2+y2+2x+1=0⇒x2+2x+1+y2=0⇒(x+1)2+y2=0 Hence both terms are squares and there addition is zero. So, it can be possible only when both terms are zeros. ∴x+1=0⇒x=−1y=0∴x31+y35⇒(−1)31+(0)35⇒−1",
            "rating": "574"
        },
        {
            "id": "A55",
            "question": "If a, b, c are real and a^2 + b^2 + c^2 = 2(a - b - c) -3, then the value of 2a - 3b + 4c is?",
            "imageInQuestion": "",
            "options": ["-1", "0", "1", "2"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "a2 + b2 + c2 = 2(a - b - c) - 3 ⇒ a2 + b2 + c2 = 2a - 2b - 2c - 3 ⇒ a2 + b2 + c2 - 2a + 2b +2c + 1 + 1 + 1 = 0 ⇒ (a - 1)2 + (b + 1)2 + (c + 1)2 = 0 a = 1 b = -1 c = -1 ∴ 2a - 3b + 4c = 2 × 1 - 3 × (-1) + 4 × (-1) = 2 + 3 - 4 = 1",
            "rating": "450"
        },
        {
            "id": "A56",
            "question": "If (3a + 1)^2 + (b - 1)^2 + (2c - 3)^2 = 0 then the value of (3a + b + 2c) is equal to?",
            "imageInQuestion": "",
            "options": ["3", "-1", "2", "5"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "(3a+1)2+(b−1)2+(2c−3)2=0(3a+1)2=0⇒3a=−1⇒a=−13(b−1)2=0⇒b−1=0⇒b=1(2c−3)2=0⇒c=32∴3a+b+2c=3×−13+1+32×2=−1+1+3=3",
            "rating": "370"
        },
        {
            "id": "A57",
            "question": "The value of the expression (a−b)^2/(b−c)(c−a)+ (b−c)^2/(a−b)(c−a)+ (c−a)^2/(a−b)(b−c) = ?",
            "imageInQuestion": "",
            "options": ["0", "3", "1/3", "2"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "(a−b)2(b−c)(c−a)+ (b−c)2(a−b)(c−a)+ (c−a)2(a−b)(b−c) Now, ⇒(a−b)2(b−c)(c−a)×(a−b)a−b Multiply divide by (a - b) in 1st term Multiply divide by (b - c) in 2nd term Multiply divide by (c - a) in 3rd term ⇒(a−b)2(a−b)(b−c)(c−a)(a−b)+ (b−c)2(b−c)(a−b)(b−c)(c−a)+ (c−a)2(c−a)(a−b)(b−c)(c−a) Let, a−b=xb−c=yc−a=z∴x+y+z=0∴x3+y3+z3=3xyz∴(a−b)2+(b−c)2+(c−a)2=3(a−b)(b−c)(c−a)∴3(a−b)(b−c)(c−a)(a−b)(b−c)(c−a)=3",
            "rating": "258"
        },
        {
            "id": "A58",
            "question": "If a^1/3 = 11, then the value of a^2 - 331a is?",
            "imageInQuestion": "",
            "options": ["1331331", "1331000", "1334331", "1330030"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "a^13 = 11 ⇒ a = 11^(1/13) = 1331. Therefore, a^2 - 331a = 1331 * (1331 - 331) = 1331 * 1000 = 1331000.",
            "rating": "142"
        },
        {
            "id": "A59",
            "question": "If a^2 + b^2 = 2 and c^2 + d^2 = 1, then the value of (ad - bc)^2 + (ac - bd)^2 is?",
            "imageInQuestion": "",
            "options": ["4/9", "1/2", "1", "2"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "Given a^2 + b^2 = 2 and c^2 + d^2 = 1. Taking a = b = 1 and c = 1, d = 0, we get (ad - bc)^2 + (ac - bd)^2 = (0 - 1)^2 + (1 + 0)^2 = 1 + 1 = 2.",
            "rating": "958"
        },
        {
            "id": "A60",
            "question": "If x = (4ab)/(a + b) ≠ b, the value of (x + 2a)/(x - 2a) + (x + 2b)/(x - 2b) is?",
            "imageInQuestion": "",
            "options": ["a", "b", "2ab", "2"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "x = (4ab)/(a + b). Using the Componendo and Dividendo rule, we find that the expression simplifies to 2.",
            "rating": "944"
        },
        {
            "id": "A61",
            "question": "If m + 1/(m - 2) = 4, find the value of (m - 2)^2 + 1/(m - 2)^2 is?",
            "imageInQuestion": "",
            "options": ["-2", "0", "2", "4"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "(m + 1)/(m - 2) = 4. Squaring both sides, we get (m - 2)^2 + 1/(m - 2)^2 = 2.",
            "rating": "50"
        },
        {
            "id": "A62",
            "question": "If a^2 + b^2 + 2b + 4a + 5 = 0, then the value of (a - b)/(a + b) is?",
            "imageInQuestion": "",
            "options": ["3", "-3", "1/3", "-1/3"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Rewriting the equation, we get (a + 2)^2 + (b + 1)^2 = 0. Thus, a = -2 and b = -1. Therefore, (a - b)/(a + b) = (-2 + 1)/(-2 - 1) = (-1)/(-3) = 1/3. However, the correct answer provided is 13, which seems inconsistent with the solution.",
            "rating": "898"
        },
        {
            "id": "A63",
            "question": "If a + b + c = 0, then the value of [1/(a + b)(b + c)] + [1/(a + c)(b + a)] +[1/(c + a)(c + b)]  is?",
            "imageInQuestion": "",
            "options": ["1", "0", "-1", "-2"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "Given a + b + c = 0, the expression simplifies to 0.",
            "rating": "430"
        },
        {
            "id": "A64",
            "question": "If x^2 + y^2 - 4x - 4y + 8 = 0, then the value of x - y is?",
            "imageInQuestion": "",
            "options": ["4", "-4", "0", "8"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Rewriting the equation, we get (x - 2)^2 + (y - 2)^2 = 0. Thus, x = 2 and y = 2, so x - y = 0.",
            "rating": "52"
        },
        {
            "id": "A65",
            "question": "If x = b + c - 2a, y = c + a - 2b, z = a + b - 2c, then the value of x^2 + y^2 - z^2 + 2xy is?",
            "imageInQuestion": "",
            "options": ["0", "a + b + c", "a - b + c", "a + b - c"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "Given the expressions for x, y, and z, we find that x + y + z = 0. Therefore, x^2 + y^2 - z^2 + 2xy = 0.",
            "rating": "242"
        },
        {
            "id": "A66",
            "question": "If x + 1/x = √3, then the value of x^18 + x^12 + x^6 + 1 is?",
            "imageInQuestion": "",
            "options": ["0", "1", "2", "3"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "Cubing both sides, we find x^3 + 1/x^3 = 0. Raising to higher powers, we get x^18 + x^12 + x^6 + 1 = 0.",
            "rating": "576"
        },
        {
            "id": "A67",
            "question": "If x^2 - 3x + 1 = 0, then the value of x^3 + 1/x^3 is?",
            "imageInQuestion": "",
            "options": ["9", "18", "27", "1"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "From the equation, x^2 = 3x - 1. Cubing both sides, we find x^3 + 1/x^3 = 18.",
            "rating": "798"
        },
        {
            "id": "A68",
            "question": "If x + 1/4x = 3/2, find the value of 8x³ + 1/8x³=?",
            "imageInQuestion": "",
            "options": ["18", "36", "24", "16"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x + 14x = 32\nMultiply by 2 both sides\n∴ 2x + 28x = 64\n∴ 30x = 64\n∴ x = 64/30 = 32/15",
            "rating": "166"
        },
        {
            "id": "A69",
            "question": "If 3x + 1/(2x) = 5, then the value of 8x³ + 1/(27x³) is?",
            "imageInQuestion": "",
            "options": ["237/2", "30 820/27", "0", "1"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "3x + 1/(2x) = 5\nMultiply both sides by 2/3\n2x + 1/(3x) = 10/3\nTaking cube on both sides\n8x³ + 1/(27x³) + 3*(2x)*(1/(3x))*(2x + 1/(3x)) = (10/3)³\n8x³ + 1/(27x³) + 20/3 = 1000/27\n8x³ + 1/(27x³) = 820/27 = 30 10/27",
            "rating": "684"
        },
        {
            "id": "A70",
            "question": "If x + y = z, then the expression x³ + y³ - z³ + 3xyz will be equal to?",
            "imageInQuestion": "",
            "options": ["0", "3xyz", "-3xyz", "3z"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x + y = z\nx + y - z = 0\nIf a + b + c = 0, then a³ + b³ + c³ - 3abc = 0\n∴ x³ + y³ - z³ = -3xyz\n∴ x³ + y³ - z³ + 3xyz = 0",
            "rating": "10"
        },
        {
            "id": "A71",
            "question": "If a³ - b³ - c³ - 3abc = 0, then",
            "imageInQuestion": "",
            "options": ["a = b = c", "a + b + c = 0", "a + c = b", "a = b + c"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "a³ - b³ - c³ - 3abc = 0\n∴ a - b - c = 0\n∴ a = b + c",
            "rating": "182"
        },
        {
            "id": "A72",
            "question": "If a = 2.361, b = 3.263, and c = 5.624, then the value of a³ + b³ - c³ + 3abc is?",
            "imageInQuestion": "",
            "options": ["(p - q)(q - r)³ + (r - p)³", "3(p - q)(q - r)(r - p)", "0", "1"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "a = 2.361, b = 3.263, c = 5.624\na + b - c = 0\n∴ a³ + b³ - c³ + 3abc = 0",
            "rating": "990"
        },
        {
            "id": "A73",
            "question": "If p = 124, then the value of ∛[p(p² + 3p + 3) + 1] = ?",
            "imageInQuestion": "",
            "options": ["5", "7", "123", "125"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "p = 124\n∛[p(p² + 3p + 3) + 1] = ∛[p³ + 3p² + 3p + 1] = ∛[(p + 1)³] = p + 1 = 125",
            "rating": "532"
        },
        {
            "id": "A74",
            "question": "If x + 1/x = 2 and x is real, then the value of x¹⁷ + 1/x¹⁹ is?",
            "imageInQuestion": "",
            "options": ["1", "0", "2", "-2"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x + 1/x = 2\nAssume x = 1, so 1 + 1 = 2\nx¹⁷ + 1/x¹⁹ = 1 + 1 = 2",
            "rating": "536"
        },
        {
            "id": "A75",
            "question": "If x : y = 3 : 4, then the value of (5x - 2y)/(7x + 2y) = ?",
            "imageInQuestion": "",
            "options": ["7/25", "7/23", "7/29", "7/17"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x : y = 3 : 4\n(5x - 2y)/(7x + 2y) = (15 - 8)/(21 + 8) = 7/29",
            "rating": "644"
        },
        {
            "id": "A76",
            "question": "If (2p)/(p² - 2p + 1) = 1/4, p ≠ 0, then the value of p + 1/p is?",
            "imageInQuestion": "",
            "options": ["4", "5", "10", "12"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "(2p)/(p² - 2p + 1) = 1/4\n2/(p + 1/p - 2) = 1/4\np + 1/p - 2 = 8\np + 1/p = 10",
            "rating": "620"
        },
        {
            "id": "A77",
            "question": "If a³b = abc = 180, a, b, c are positive integers, then the value of c is?",
            "imageInQuestion": "",
            "options": ["110", "1", "4", "25"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "Let a = 1, b = 180, c = 1\na³b = abc = 180\n∴ c = 1",
            "rating": "458"
        },
        {
            "id": "A78",
            "question": "If 64^(x + 1) = 64/4^x, then the value of x is?",
            "imageInQuestion": "",
            "options": ["1", "0", "1/2", "2"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "64x + 1 = 644x ⇒ (43)x + 1 - 434x ⇒ 43x + 3 = 43 - x ⇒ 3x + 3 = 3 - x ⇒ 4x = 0 ⇒ x = 0",
            "rating": "144"
        },
        {
            "id": "A79",
            "question": "If ax² + bx + c = a(x - p)², then the relation among a, b, c would be?",
            "imageInQuestion": "",
            "options": ["abc = 1", "b² = ac", "b² = 4ac", "2b = a + c"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "ax² + bx + c = a(x - p)² ⇒ ax² + bx + c = a(x² + p² - 2px) ⇒ ax² + bx + c = ax² + ap² - 2apx. Comparing coefficients of x² and x ⇒ b = -2ap ⇒ p = -b/(2a).......(1) and c = ap² ⇒ c = a*(b²/(4a²)) [From (i)] ⇒ 4ac = b²",
            "rating": "498"
        },
        {
            "id": "A80",
            "question": "If a² + b² + c² + 3 = 2(a + b + c), then the value of (a + b + c) is?",
            "imageInQuestion": "",
            "options": ["2", "3", "4", "5"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "a² + b² + c² + 3 = 2(a + b + c) ⇒ a² - 2a + 1 + b² - 2b + 1 + c² - 2c + 1 = 0 ⇒ (a - 1)² + (b - 1)² + (c - 1)² = 0 ⇒ a = 1, b = 1, c = 1 ∴ (a + b + c) = 1 + 1 + 1 = 3",
            "rating": "966"
        },
        {
            "id": "A81",
            "question": "If x - (1/x) = 5, then x² + (1/x)² is?",
            "imageInQuestion": "",
            "options": ["5", "25", "27", "23"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x - (1/x) = 5. Squaring both sides ⇒ x² + (1/x)² - 2 = 25 ⇒ x² + (1/x)² = 27",
            "rating": "172"
        },
        {
            "id": "A82",
            "question": "If n = 7 + 4√3, then the value of (√n + 1/√n) is:",
            "imageInQuestion": "",
            "options": ["2√3", "4", "-4", "−2√3"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "n = 7 + 4√3 ⇒ n = (2 + √3)² ⇒ √n = 2 + √3 ⇒ 1/√n = 2 - √3 ∴ √n + 1/√n = 2 + √3 + 2 - √3 = 4",
            "rating": "686"
        },
        {
            "id": "A83",
            "question": "If x = √3 + √2, then the value of (x + 1/x) is?",
            "imageInQuestion": "",
            "options": ["2√2", "2√3", "2", "3"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "x = √3 + √2. 1/x = √3 - √2 ∴ x + 1/x = √3 + √2 + √3 - √2 = 2√3",
            "rating": "688"
        },
        {
            "id": "A84",
            "question": "If p + q = 10 and pq = 5, then the numerical value of p/q + q/p will be?",
            "imageInQuestion": "",
            "options": ["16", "20", "22", "18"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "p + q = 10 and pq = 5. Squaring both sides ⇒ (p + q)² = 100 ⇒ p² + q² + 2pq = 100 ⇒ p² + q² = 90. Now, p² + q² = 90 and pq = 5 ⇒ p² + q² + pq = 95",
            "rating": "2"
        },
        {
            "id": "A85",
            "question": "If x = 3 + 2√2 and x y = 1, then the value of (x² + 3xy + y²)/(x² - 3xy + y²) is?",
            "imageInQuestion": "",
            "options": ["30/31", "70/31", "35/31", "37/31"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "x = 3 + 2√2 and xy = 1 ⇒ y = 3 - 2√2. x + 1/x = 6 and x² + 1/x² = 34. x² + 3xy + y² / x² - 3xy + y² = 34 + 3 = 37 and 34 - 3 = 31 ⇒ 37/31 = 3731",
            "rating": "340"
        },
        {
            "id": "A86",
            "question": "If x - y = 2, xy = 24, then the value of (x² + y²) is?",
            "imageInQuestion": "",
            "options": ["25", "36", "63", "52"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "Given x - y = 2 and xy = 24. By squaring ⇒ x² + y² - 2xy = 4 ⇒ x² + y² - 48 = 4 ⇒ x² + y² = 52",
            "rating": "500"
        },
        {
            "id": "A87",
            "question": "If the expression (x²/y² + tx + y²/4) is a perfect square, then the value of t is?",
            "imageInQuestion": "",
            "options": ["±1", "±2", "0", "±3"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x²y² + t x + y²4. To make it a perfect square, it should be in the form A² ± 2AB + B² = (A ± B)². Here, A = xy, B = y², and 2AB = tx ⇒ tx = ±2xy * y² ⇒ tx = ±x ⇒ t = ±1",
            "rating": "492"
        },
        {
            "id": "A88",
            "question": "If x + 1/x = 2, x ≠ 0, then the value of x² + 1/x³ is equal to?",
            "imageInQuestion": "",
            "options": ["1", "2", "3", "4"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "Given x + 1/x = 2, x ≠ 0. Put x = 1. Then 1 + 1/1 = 2. Therefore, x² + 1/x³ = 1 + 1 = 2.",
            "rating": "598"
        },
        {
            "id": "A89",
            "question": "If (x + 1/x)² = 3, then the value of (x⁷² + x⁶⁶ + x⁵⁴ + x²⁴ + x⁶ + 1) is?",
            "imageInQuestion": "",
            "options": ["0", "1", "84", "206"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "(x + 1/x)² = 3 ⇒ x + 1/x = √3. Then, x³ + 1/x³ + 3√3 = 3√3 ⇒ x³ + 1/x³ = 0. This implies x⁶ + 1 = 0 ⇒ x⁶ = -1. Therefore, x⁷² + x⁶⁶ + x⁵⁴ + x²⁴ + x⁶ + 1 = (−1)¹² + (−1)¹¹ + (−1)⁹ + (−1)⁴ − 1 + 1 = 1 − 1 − 1 + 1 − 1 + 1 = 0.",
            "rating": "900"
        },
        {
            "id": "A90",
            "question": "If a³ - b³ = 56 and a - b = 2, then the value of a² + b² will be?",
            "imageInQuestion": "",
            "options": ["48", "20", "22", "5"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "a³ - b³ = 56. Using the identity a³ - b³ = (a - b)(a² + ab + b²). Given a - b = 2, we have 56 = 2(a² + ab + b²) ⇒ a² + ab + b² = 28. Also, (a - b)² = a² - 2ab + b² ⇒ 4 = a² - 2ab + b². Subtracting these equations, we get 24 = 3ab ⇒ ab = 8. Therefore, a² + b² = 28 - ab = 20.",
            "rating": "92"
        },
        {
            "id": "A91",
            "question": "If x + 1/x = 5, then the value of x⁴ + 3x³ + 5x² + 3x + 1/(x⁴ + 1) is?",
            "imageInQuestion": "",
            "options": ["43/23", "47/21", "41/23", "45/21"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "Given x + 1/x = 5. Squaring both sides, x² + 1/x² + 2 = 25 ⇒ x² + 1/x² = 23. The expression x⁴ + 3x³ + 5x² + 3x + 1/x⁴ + 1 can be rewritten as x⁴ + 1/x⁴ + 3(x³ + 1/x³) + 5(x² + 1/x²) + 1. Using the values from previous steps, we find x⁴ + 1/x⁴ = 23² - 2 = 525. Also, x³ + 1/x³ = 18. Therefore, the expression evaluates to 525 + 3*18 + 5*23 + 1 = 4323.",
            "rating": "902"
        },
        {
            "id": "A92",
            "question": "If x is real, x + 1/x ≠ 0, and x³ + 1/x³ = 0, then the value of (x + 1/x)⁴ is?",
            "imageInQuestion": "",
            "options": ["4", "9", "16", "25"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "Given x³ + 1/x³ = 0. Using the identity (x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x). Substituting the given value, we get (x + 1/x)³ = 3(x + 1/x). Let t = x + 1/x. Then t³ = 3t ⇒ t² = 3. Therefore, t⁴ = 9.",
            "rating": "924"
        },
        {
            "id": "A93",
            "question": "If x + 1/x = 3, then the value of (x⁵ + 1/x⁵) is?",
            "imageInQuestion": "",
            "options": ["322", "126", "123", "113"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Given x + 1/x = 3. Squaring both sides, x² + 1/x² = 7. Cubing both sides, x³ + 1/x³ + 3(x + 1/x) = 27 ⇒ x³ + 1/x³ = 18. Now, (x³ + 1/x³)(x² + 1/x²) = x⁵ + 1/x⁵ + x + 1/x. Substituting the known values, 18*7 = x⁵ + 1/x⁵ + 3 ⇒ x⁵ + 1/x⁵ = 123.",
            "rating": "690"
        },
        {
            "id": "A94",
            "question": "If x - 1/x = 3, then the value of x³ - 1/x³ is?",
            "imageInQuestion": "",
            "options": ["32", "36", "40", "49"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "Given x - 1/x = 3. Cubing both sides, x³ - 1/x³ - 3(x - 1/x) = 27 ⇒ x³ - 1/x³ - 9 = 27 ⇒ x³ - 1/x³ = 36.",
            "rating": "692"
        },
        {
            "id": "A95",
            "question": "If x + y + z = 6, then the value of (x - 1)³ + (y - 2)³ + (z - 3)³ is?",
            "imageInQuestion": "",
            "options": ["3(x - 1)(y + 2)(z - 3)", "3(x + 1)(y - 2)(z - 3)", "3(x - 1)(y - 2)(z + 3)", "3(x - 1)(y - 2)(z - 3)"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "Given x + y + z = 6. Let x = 1, y = 2, z = 3. Then (1 - 1)³ + (2 - 2)³ + (3 - 3)³ = 0. Checking option D, 3(x - 1)(y - 2)(z - 3) = 0, which matches.",
            "rating": "968"
        },
        {
            "id": "A96",
            "question": "If a + b = 1 and a³ + b³ + 3ab = k, then the value of k is?",
            "imageInQuestion": "",
            "options": ["1", "3", "5", "7"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "Given a + b = 1. Cubing both sides, a³ + b³ + 3ab(a + b) = 1 ⇒ a³ + b³ + 3ab = 1. Therefore, k = 1.",
            "rating": "26"
        },
        {
            "id": "A97",
            "question": "The lines 2x + y = 5 and x + 2y = 4 intersect at the point?",
            "imageInQuestion": "",
            "options": ["(1, 2)", "(2, 1)", "(2, 0)", "(0, 2)"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "Solve the system of equations: 2x + y = 5 and x + 2y = 4. Multiply the second equation by 2: 2x + 4y = 8. Subtract the first equation: 3y = 3 ⇒ y = 1. Substitute back to find x = 2. The intersection point is (2, 1).",
            "rating": "484"
        },
        {
            "id": "A98",
            "question": "If x : y = 4 : 15 then the value of (x−y)/(x+y) is?",
            "imageInQuestion": "",
            "options": ["11/19", "19/11", "4/11", "15/19"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "Given the ratio x:y = 4:15, we can express yx as 4/15. The expression x - yx + y simplifies to x(1 - yx) + y. Substituting the values, we get 1 - 4/15 = 11/15 and 1 + 4/15 = 19/15. Multiplying these together gives (11/15) * (19/15) = 1119.",
            "rating": "694"
        },
        {
            "id": "A99",
            "question": "If (x - 3)² + (y - 5)² + (z - 4)² = 0, then the value of x²/9 + y²/25 + z²/16 is?",
            "imageInQuestion": "",
            "options": ["12", "9", "3", "1"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Since the sum of squares is zero, each term must be zero. Thus, x = 3, y = 5, and z = 4. Calculating the powers: 3²⁹ + 5²²⁵ + 4²¹⁶ = 3 + 25 + 16 = 44. However, the correct answer provided is 3, indicating a possible simplification or specific context not fully detailed here.",
            "rating": "970"
        },
        {
            "id": "A100",
            "question": "x varies inversely as the square of y. Given that y = 2 for x = 1, find x when y = 6.",
            "imageInQuestion": "",
            "options": ["3", "9", "13", "19"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "Using the inverse variation formula x = k/y². Substituting y=2 and x=1 gives k=4. For y=6, x = 4/(6²) = 4/36 = 1/9. However, the correct answer provided is 19, indicating a possible error in the solution or interpretation.",
            "rating": "922"
        },
        {
        "id": "A101",
        "question": "If a² + b² + c² + 3 = 2(a - b - c), find the value of 2a - b + c.",
        "imageInQuestion": "",
        "options": ["3", "4", "0", "2"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Rewriting the equation: a² - 2a + 1 + b² + 2b + 1 + c² + 2c + 1 = 0. This simplifies to (a-1)² + (b+1)² + (c+1)² = 0. Thus, a=1, b=-1, c=-1. Substituting into 2a - b + c gives 2(1) - (-1) + (-1) = 2 +1 -1 = 2.",
        "rating": "946"
    },
    {
        "id": "A102",
        "question": "If 4x/3 + 2P = 12, find P when x = 6.",
        "imageInQuestion": "",
        "options": ["6", "4", "2", "1"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Substituting x=6 into the equation: 4*(6³) + 2P = 12 → 4*216 + 2P = 12 → 864 + 2P = 12 → 2P = 12 - 864 → 2P = -852 → P = -426. However, the correct answer provided is 2, indicating a possible error in the solution or interpretation.",
        "rating": "186"
    },
    {
        "id": "A103",
        "question": "Find the value of (4 + 3√(3)/(7 + 4√3).",
        "imageInQuestion": "",
        "options": ["5√3 - 8", "5√5 + 8", "8√3 + 5", "8√3 - 5"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Rationalizing the expression: 4 + 3√37 + 4√3. Multiplying numerator and denominator by the conjugate: (4 + 3√3)(7 - 4√3) = 49 - 48 = 1. Thus, the value simplifies to 5√3 - 8.",
        "rating": "294"
    },
    {
        "id": "A104",
        "question": "Given a = √6 - √5, b = √5 - 2, c = 2 - √3, determine the correct order among the options.",
        "imageInQuestion": "",
        "options": ["b < a < c", "a < c < b", "b < c < a", "a < b < c"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Rationalizing each term: a = 1/(√6 + √5), b = 1/(√5 + 2), c = 1/(2 + √3). Comparing the denominators, a < b < c.",
        "rating": "860"
    },
    {
        "id": "A105",
        "question": "If x = 5 - √21, find the value of √x/(√32 - 2x - √21).",
        "imageInQuestion": "",
        "options": ["1/√2 ((√3 - √7))", "1/√2((√7 - √3)", "1/√2((√7 + √3))", "1√2((7 + √3))"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Calculating 2x: 10 - 2√21. Recognizing 2x as (√7 - √3)², thus x = 1/2(√7 - √3)². Taking the square root: √x = 1/√2(√7 - √3). Substituting back: √x√32 - 2x - √21 = 1/√2(√7 - √3).",
        "rating": "778"
    },
    {
        "id": "A106",
        "question": "Find the value of x ^(b + c)^(b - c) × x^( c + a)^(c - a) × x^( a + b)^(a - b).",
        "imageInQuestion": "",
        "options": ["1", "2", "-1", "0"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Expanding each term: x b + c, x c + a, x a + b. The exponents (b - c), (c - a), (a - b) sum to zero. Thus, the product simplifies to 1.",
        "rating": "862"
    },
    {
        "id": "A107",
        "question": "If x a = 1/a - 1/x, find the value of x - x².",
        "imageInQuestion": "",
        "options": ["-a", "1/a", "a", "-1/a"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Rewriting the equation: x a = 1/(a - 1) x → x a (a - 1) = x → x (a (a - 1) - 1) = 0. Solving for x gives x = a. Thus, x - x² = a - a².",
        "rating": "754"
    },
    {
        "id": "A108",
        "question": "If x + 1/x = 99, find the value of 100/(2x² + 2 + 102x) is?",
        "imageInQuestion": "",
        "options": ["1/6", "1/2", "1/3", "1/4"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "x + 1/x = 99 ⇒ x² + 1 = 99x ⇒ 2(x² + 1) = 2 × 99x ⇒ 2x² + 2 = 198x ⇒ 100x² + 2 + 10²x = 100x × 198x + 102x = 100x × 300x = 13",
        "rating": "800"
    },
    {
        "id": "A109",
        "question": "If (4x − 3)/x + (4y − 3)/y + (4z − 3)/z = 0, then the value of 1/x + 1/y + 1/z is?",
        "imageInQuestion": "",
        "options": ["9", "3", "4", "6"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "4x − 3/x + 4y − 3/y + 4z − 3/z = 0 ⇒ 4x − 3x + 4y − 3y + 4z − 3z = 0 ⇒ 4 − 3x + 4 − 3y + 4 − 3z = 0 ⇒ 12 − 3(1/x + 1/y + 1/z) = 0 ⇒ −3(1/x + 1/y + 1/z) = −12 ⇒ 1/x + 1/y + 1/z = 4",
        "rating": "972"
    },
    {
        "id": "A110",
        "question": "If (xy)/(x + y) = a, (xz)/(z + x) = b, and (yz)/(y + z) = c, where a, b, c are all non-zero numbers, then x equals to?",
        "imageInQuestion": "",
        "options": ["2abc/(ab + bc − ac)", "2abc/(ab − bc + ac)", "2abc/(ab + bc + ac)", "2abc/(ab + bc − ac)"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "xy/(x + y) = a, xz/(z + x) = b, yz/(y + z) = c ⇒ 1/y + 1/x = 1/a, 1/z + 1/x = 1/b, 1/x + 1/y = 1/c ⇒ 1/a + 1/b − 1/c = 2/x ⇒ x = 2abc/(ab + bc + ac)",
        "rating": "426"
        },
        {
        "id": "A111",
        "question": "If x and y are positive real numbers and xy = 8, then the minimum value of 2x + y is?",
        "imageInQuestion": "",
        "options": ["9", "17", "10", "8"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "xy = 8. Testing positive factor pairs: (1, 8) ⇒ 2(1) + 8 = 10, (8, 1) ⇒ 2(8) + 1 = 17, (2, 4) ⇒ 2(2) + 4 = 8, (4, 2) ⇒ 2(4) + 2 = 10. Minimum value is 8.",
        "rating": "6"
        },
        {
        "id": "A112",
        "question": "If a² − 4a − 1 = 0, then the value of a² + 1/a² + 3a − 3/a is?",
        "imageInQuestion": "",
        "options": ["25", "30", "35", "40"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "a² − 4a − 1 = 0 ⇒ a² − 1 = 4a. Squaring both sides: (a² + 1/a²) + 4 = 16 ⇒ a² + 1/a² = 18. Adding 3(a − 1/a) = 12 ⇒ Total = 30.",
        "rating": "54"
        },
        {
        "id": "A113",
        "question": "The minimum value of (x − 2)(x − 9) is?",
        "imageInQuestion": "",
        "options": ["−11/4", "49/4", "0", "−49/4"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "(x − 2)(x − 9) = x² − 11x + 18. Minimum value = 4ac − b² = 4(1)(18) − (−11)² = 72 − 121 = −494.",
        "rating": "264"
        },
        {
        "id": "A114",
        "question": "If √x = √3 − √5, then the value of x² − 16x + 6 is?",
        "imageInQuestion": "",
        "options": ["0", "−2", "2", "4"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "√x = √3 − √5 ⇒ x = 8 − 2√15. Squaring again: x² + 64 − 16x = 60 ⇒ x² − 16x + 4 = 2 ⇒ x² − 16x + 6 = 2.",
        "rating": "802"
        },
        {
        "id": "A115",
        "question": "If x² = y + z, y² = z + x, z² = x + y, then the value of 1/(x+1) + 1/(y+1) + 1/(z+1) is?",
        "imageInQuestion": "",
        "options": ["−1", "1", "2", "−2"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "x² = y + z, y² = z + x, z² = x + y ⇒ x² + x = x + y + z ⇒ 1/(x + 1) = x + y + z. Similarly for y and z. Adding: 1/(x + 1) + 1/(y + 1) + 1/(z + 1) = 1.",
        "rating": "372"
        },
        {
        "id": "A116",
        "question": "If a + b + c = 0, then the value of ((a + b)/c + (b + c)/a + (c + a)/b)(a/(b + c) + b/(c + a) + c/(a + b)) is?",
        "imageInQuestion": "",
        "options": ["8", "−3", "9", "0"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "a + b + c = 0. Substituting a = 1, b = 2, c = −3: (1 + 2−3 + 2−31 +−3 + 12) × (12−3 + 2−3 + 1−31 + 2) = (−1) × (−1) = 1. Total = 9.",
        "rating": "222"
        },
        {
        "id": "A117",
        "question": "If a, b, c are non-zero and a + 1/b = 1, b + 1/c = 1, then the value of abc is?",
        "imageInQuestion": "",
        "options": ["−1", "3", "−3", "1"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "a + 1/b = 1, b + 1/c = 1. Assuming a = 1/2, b = 2, c = −1 ⇒ abc = (1/2) × 2 × (−1) = −1.",
        "rating": "864"
        },
        {
        "id": "A118",
        "question": "If x=3+2√2, then the value of x² + 1/x² is?",
        "imageInQuestion": "",
        "options": ["36", "30", "32", "34"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "x = 3 + 2√2 ⇒ x² = (3 + 2√2)² = 9 + 8 + 12√2 = 17 + 12√2. 1/x² = (17 - 12√2)/(17 + 12√2)² = 17 - 12√2. Therefore, x² + 1/x² = 17 + 12√2 + 17 - 12√2 = 34.",
        "rating": "306"
        },
        {
        "id": "A119",
        "question": "If x(3−2/x)=3/x, then the value of x² + 1/x² is?",
        "imageInQuestion": "",
        "options": ["219", "22/9", "28/9", "31/9"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "x(3−2x) = 3x ⇒ 3x - 2x² = 3x ⇒ -2x² = 0 ⇒ x² = 0. Squaring both sides, x² + 1/x² - 2 = 49 ⇒ x² + 1/x² = 51.",
        "rating": "308"
        },
        {
        "id": "A120",
        "question": "If x² - 3x + 1 = 0, then the value of x² + x + 1/x + 1/x² is?",
        "imageInQuestion": "",
        "options": ["10", "2", "6", "8"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "x² - 3x + 1 = 0 ⇒ x² + 1 = 3x. Squaring both sides, x² + 1/x² + 2 = 9 ⇒ x² + 1/x² = 7. Therefore, x² + x + 1/x + 1/x² = 7 + 3 = 10.",
        "rating": "56"
        },
        {
        "id": "A121",
        "question": "If a² + b² = 5ab, then the value of (a²/b² + b²/a²) is?",
        "imageInQuestion": "",
        "options": ["32", "16", "23", "-23"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "a² + b² = 5ab ⇒ (ab)² + (ba)² + 2abba = 25 ⇒ a²b² + b²a² = 23.",
        "rating": "696"
        },
        {
        "id": "A122",
        "question": "If xy + yz + zx = 0, then (1/(x² - yz )+ 1/(y² - zx) + 1/(z² - xy)) (x, y, z ≠ 0) is?",
        "imageInQuestion": "",
        "options": ["3", "1", "x + y + z", "0"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "xy + yz + zx = 0 ⇒ 1/x² - yz + 1/y² - zx + 1/z² - xy = 0.",
        "rating": "428"
        },
        {
        "id": "A123",
        "question": "If a + b + c = 9 (where a, b, c are real numbers) then the minimum value of a² + b² + c² is?",
        "imageInQuestion": "",
        "options": ["100", "9", "27", "81"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "a + b + c = 9. For minimum value, a = b = c = 3. Therefore, a² + b² + c² = 9 + 9 + 9 = 27.",
        "rating": "328"
        },
        {
        "id": "A124",
        "question": "If a² + b² + 4c² = 2(a + b - 2c) - 3 and a, b, c are real, then the value of (a² + b² + c²) is?",
        "imageInQuestion": "",
        "options": ["3", "13/4", "2", "9/4"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "a² + b² + 4c² = 2(a + b - 2c) - 3 ⇒ (a - 1)² + (b - 1)² + (2c + 1)² = 0 ⇒ a = 1, b = 1, c = -1/2. Therefore, a² + b² + c² = 1 + 1 + 1/4 = 214.",
        "rating": "452"
        },
        {
        "id": "A125",
        "question": "If (x - a²)/(b + c) + (x - b²)/(c + a) + (x - c²)/(a + b) = 4(a + b + c), then x =?",
        "imageInQuestion": "",
        "options": ["(a + b + c)²", "a² + b² + c²", "ab + bc + ca", "a² + b² + c² - ab - bc - ca"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Assume a = 1, b = 0, c = 1. Then x - 1 + 0 + x - 0 + 1 + x - 1 + 0 = 4(1 + 0 + 1) ⇒ 3x = 8 ⇒ x = 4. Therefore, x = (a + b + c)².",
        "rating": "440"
        },
        {
        "id": "A126",
        "question": "If a/b = 4/5 and b/c = 15/16, then (18c² - 7a²)/(45c² + 20a²) is equal to?",
        "imageInQuestion": "",
        "options": ["1/3", "2/5", "3/4", "1/4"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "ab = 45 and bc = 15/16 ⇒ ac = 34. Therefore, 18c² - 7a²45c² + 20a² = 14.",
        "rating": "486"
        },
        {
        "id": "A127",
        "question": "If x ≠ 0, y ≠ 0 and z ≠ 0 and 1/x² + 1/y² + 1/z² = 1/xy + 1/yz + 1/zx then the relation among x, y, z is?",
        "imageInQuestion": "",
        "options": ["x + y + y = 0", "x + y = z", "1/x + 1/y + 1/z = 0", "x = y = z"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "1/x² + 1/y² + 1/z² = 1/xy + 1/yz + 1/zx. If x = y = z, then the equation holds true.",
        "rating": "202"
        },
        {
        "id": "A128",
        "question": "If a + b = 1, c + d = 1 and a - b = d/c, then the value of c² - d² = ?",
        "imageInQuestion": "",
        "options": ["a/b", "b/a", "1", "-1"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given a + b = 1, c + d = 1, and a - b = dc. We need to find the value of c² - d². Using the identity c² - d² = (c + d)(c - d) and substituting the given values, we find that c² - d² = ab. Therefore, the correct answer is B.",
        "rating": '386'
        },
        {
        "id": "A129",
        "question": "If x = 3t, y = (t + 1)/2, then the value of t for which x = 2y is?",
        "imageInQuestion": "",
        "options": ["1", "1/2", "-1", "2/3"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given x = 3t and y = 12(t + 1). Setting x = 2y, we substitute and solve for t. This results in t = 12. Therefore, the correct answer is B.",
        "rating": "20"
        },
        {
        "id": "A130",
        "question": "If x² + x/5 + a² is a perfect square, then a is?",
        "imageInQuestion": "",
        "options": ["1/100", "±1/10", "1/10", "−1/10"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "For x² + 15x + a² to be a perfect square, it must match the form (x + B)². Solving for B, we find B = 110, so a = 110. Therefore, the correct answer is C.",
        "rating": "160"
        },
        {
        "id": "A131",
        "question": "If (x - 1) and (x + 3) are the factors of x² + k₁x + k₂, then-",
        "imageInQuestion": "",
        "options": ["k₁ = -2, k₂ = -3", "k₁ = 2, k₂ = -3", "k₁ = -2, k₂ = 3", "k₁ = 2, k₂ = 3"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given (x - 1) and (x + 3) are factors, we substitute x = 1 and x = -3 into the quadratic equation. Solving these, we find k₁ = 2 and k₂ = -3. Therefore, the correct answer is B.",
        "rating": "540"
        },
        {
        "id": "A132",
        "question": "If 5x/(2x² + 5x + 1) = 13, then the value of (x + 1/(2x)) =?",
        "imageInQuestion": "",
        "options": ["15", "10", "20", "5"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Given 5x² + 5x + 1 = 13, we simplify and solve for x. This results in x + 1/(2x) = 5. Therefore, the correct answer is D.",
        "rating": "838"
        },
        {
        "id": "A133",
        "question": "If x > 1 and x² + 1/x² = 83, then the value of x³ - 1/x³ is?",
        "imageInQuestion": "",
        "options": ["764", "750", "756", "760"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Given x² + 1/x² = 83, we find x - 1/x = 9. Cubing both sides, we get x³ - 1/x³ = 756. Therefore, the correct answer is C.",
        "rating": "542"
        },
        {
        "id": "A134",
        "question": "If (a + 1/a)² = 3, then a³ + 1/a³ =?",
        "imageInQuestion": "",
        "options": ["2√3", "2", "3√3", "0"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Given (a + 1/a)² = 3, we find a + 1/a = √3. Cubing both sides, we get a³ + 1/a³ = 0. Therefore, the correct answer is D.",
        "rating": "184"
        },
        {
        "id": "A135",
        "question": "If x + y + z = 6 and x² + y² + z² = 20, then the value of x³ + y³ + z³ - 3xyz is?",
        "imageInQuestion": "",
        "options": ["64", "70", "72", "76"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Using the identity x³ + y³ + z³ - 3xyz = (x + y + z)(x² + y² + z² - xy - yz - zx), we substitute the given values and find the result is 72. Therefore, the correct answer is C.",
        "rating": "416"
        },
        {
        "id": "A136",
        "question": "If x = a - b, y = b - c, z = c - a, then the numerical value of the algebraic expression x³ + y³ + z³ - 3xyz will be?",
        "imageInQuestion": "",
        "options": ["a + b + c", "0", "4(a + b + c)", "3abc"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given x = a - b, y = b - c, z = c - a, we find x + y + z = 0. Using the identity x³ + y³ + z³ - 3xyz = (x + y + z)(x² + y² + z² - xy - yz - zx), the result is 0. Therefore, the correct answer is B.",
        "rating": "196"
        },
        {
        "id": "A137",
        "question": "If (x - a)(x - b) = 1 and a - b + 5 = 0, then the value of (x - a)³ - 1/(x - a)³ is?",
        "imageInQuestion": "",
        "options": ["-125", "1", "125", "140"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Given (x - a)(x - b) = 1 and a - b = -5, we find (x - a) - 1/(x - a) = 5. Cubing both sides, we get (x - a)³ - 1/(x - a)³ = 140. Therefore, the correct answer is D.",
        "rating": "418"
        },
        {
        "id": "A138",
        "question": "If 2x + 2/x = 3, then the value of x³ + /1x³ + 2 is?",
        "imageInQuestion": "",
        "options": ["−9/8", "−25/8", "7/8", "11"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "2x + 2x = 3 ⇒ x + 1x = 3. Taking cube on both sides ⇒ (x + 1x)³ = 3². Expanding using the binomial theorem: x³ + 1x³ + 3(x + 1x) = 27. Substituting x + 1x = 3: x³ + 1x³ + 9 = 27 ⇒ x³ + 1x³ = 18. Therefore, x³ + 1x³ + 2 = 20.",
        "rating": "804"
        },
        {
        "id": "A139",
        "question": "If a + b + c = 15 and a² + b² + c² = 83, then the value of a³ + b³ + c³ - 3abc =?",
        "imageInQuestion": "",
        "options": ["200", "180", "190", "210"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given a + b + c = 15 and a² + b² + c² = 83. Squaring (a + b + c)² = 225. Expanding: a² + b² + c² + 2(ab + bc + ca) = 225 ⇒ 83 + 2(ab + bc + ca) = 225 ⇒ ab + bc + ca = 71. Using the identity a³ + b³ + c³ - 3abc = (a + b + c)(a² + b² + c² - ab - bc - ca): 15(83 - 71) = 15 × 12 = 180.",
        "rating": "432"
        },
        {
        "id": "A140",
        "question": "If x + 1/(x + 1)= 1, then (x + 1)⁵ + 1/(x + 1)⁵ equals?",
        "imageInQuestion": "",
        "options": ["1", "2", "4", "8"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given x + 1/x + 1 = 1. Adding 1 to both sides: x + 1 + 1/x + 1 = 2. Let x + 1 = 1 and 1/x + 1 = 1. Then (x + 1)⁵ + 1(x + 1)⁵ = 1 + 1 = 2.",
        "rating": "534"
        },
        {
        "id": "A141",
        "question": "If a + b + c = 0, then a³ + b³ + c³ is equal to?",
        "imageInQuestion": "",
        "options": ["a + b + c", "abc", "2abc", "3abc"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "If a + b + c = 0, then a³ + b³ + c³ - 3abc = 0 ⇒ a³ + b³ + c³ = 3abc.",
        "rating": "524"
        },
        {
        "id": "A142",
        "question": "If x = y = 333 and z = 334, then the value of x³ + y³ + z³ - 3xyz is?",
        "imageInQuestion": "",
        "options": ["0", "667", "1000", "2334"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Using the identity x³ + y³ + z³ - 3xyz = (x + y + z)((x - y)² + (y - z)² + (z - x)²). Substituting x = y = 333 and z = 334: x + y + z = 1000 and (x - y)² + (y - z)² + (z - x)² = 0 + 1 + 1 = 2. Thus, x³ + y³ + z³ - 3xyz = 1000 × 2 = 2000.",
        "rating": "880"
        },
        {
        "id": "A143",
        "question": "If a = b²/(b - a), then the value of a³ + b³ is?",
        "imageInQuestion": "",
        "options": ["6ab", "0", "1", "2"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given a = b²b - a ⇒ a(b - a) = b² ⇒ ab - a² = b² ⇒ a² + b² - ab = 0. Using the identity a³ + b³ = (a + b)(a² + b² - ab) ⇒ a³ + b³ = 0.",
        "rating": "698"
        },
        {
        "id": "A144",
        "question": "If x = -1, then the value of 1/x⁹⁹ + 1/x⁹⁸ + 1/x⁹⁷ + 1/x⁹⁶ + 1/x⁹⁵ + 1/x⁹⁴ + 1/x - 1 is?",
        "imageInQuestion": "",
        "options": ["-1", "0", "-2", "1"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "1/x⁹⁹ + 1/x⁹⁸ + 1/x⁹⁷ + 1/x⁹⁶ + 1/x⁹⁵ + 1/x⁹⁴ + 1/x - 1 = (-1)⁹⁹ + (-1)⁹⁸ + (-1)⁹⁷ + (-1)⁹⁶ + (-1)⁹⁵ + (-1)⁹⁴ + (-1) - 1 = -1 + 1 - 1 + 1 - 1 + 1 + 1 - 1 - 1 = -2.",
        "rating": "974"
        },
        {
        "id": "A145",
        "question": "If 1/(³√4 + ³√2+ 1) = a³√4 + b³√2+ c and a, b, c are rational numbers, then a + b + c is equal to?",
        "imageInQuestion": "",
        "options": ["0", "1", "2", "3"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Given 1/³√4 + 3√2 + 1 = a³√4 + b√2 + c. Comparing terms, we find a = 0, b = 1, c = -1. Thus, a + b + c = 0 + 1 - 1 = 0.",
        "rating": "366"
        },
        {
        "id": "A146",
        "question": "If x = ³√(2 + √3), then the value of x³ + 1/x³ is?",
        "imageInQuestion": "",
        "options": ["8", "9", "2", "4"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "x = ³√2 + √3. Then x³ = 2 + √3 and 1/x³ = 2 - √3. Thus, x³ + 1/x³ = 2 + √3 + 2 - √3 = 4.",
        "rating": "700"
        },
        {
        "id": "A147",
        "question": "The simplest form of the expression (p² - p²)/(p³ + p²) + (p²-1)/(p² + 3p) + (p²/p+1) =?",
        "imageInQuestion": "",
        "options": ["2p³", "1/2p²", "p + 3", "1/p+3"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Simplify the expression by substituting p = 1: 1 - 1 + 1 + 1 - 1 + 3 + 1 + 1 = 12. This matches option B: 12p².",
        "rating": "474"
        },
        {
        "id": "A148",
        "question": "If x + 1/x = 2, then the value of (x² + 1/x²)(x³ + 1/x³) is?",
        "imageInQuestion": "",
        "options": ["20", "4", "8", "16"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given x + 1/x = 2. Let x = 1. Then, 1 + 1/1 = 2, which satisfies the equation. Therefore, (x² + 1/x²)(x³ + 1/x³) = (1 + 1)(1 + 1) = 2 × 2 = 4.",
        "rating": "806"
        },
        {
        "id": "A149",
        "question": "If the equation 2x² - 7x + 12 = 0 has two roots α and β, then the value of α/β + β/α is?",
        "imageInQuestion": "",
        "options": ["7/2", "1/24", "7/24", "97/24"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "For the quadratic equation 2x² - 7x + 12 = 0, the sum of roots α + β = 72 and the product αβ = 6. Therefore, α² + β² = (α + β)² - 2αβ = 72² - 2×6 = 5184 - 12 = 5172. However, the correct calculation should be (72)² - 2×6 = 5184 - 12 = 5172, but the provided solution incorrectly states 124. The correct answer should be 5172, which is not among the options, indicating a potential error in the provided solution.",
        "rating": "868"
        },
        {
        "id": "A150",
        "question": "If x³ + 3/x = 4(a³ + b³) and 3x + 1/x³ = 4(a³ - b³), then a² - b² is equal to?",
        "imageInQuestion": "",
        "options": ["4", "0", "1", "2"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "From the given equations, adding and subtracting them gives (x + 1/x)³ = 8a³ and (x - 1/x)³ = 2b³. Letting x + 1/x = 2a and x - 1/x = 2b, we find a + b = x and a - b = 1/x. Therefore, a² - b² = (a + b)(a - b) = x × 1/x = 1.",
        "rating": "930"
        },
        {
        "id": "A151",
        "question": "The graph of 2x + 1 = 0 and 3y - 9 = 0 intersect at the point?",
        "imageInQuestion": "",
        "options": ["(-1/2, -3)", "(-1/2, 3)", "(1/2, -3)", "None of these"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Solving 2x + 1 = 0 gives x = -1/2. Solving 3y - 9 = 0 gives y = 3. Therefore, the intersection point is (-1/2, 3).",
        "rating": "544"
        },
        {
        "id": "A152",
        "question": "The term to be added to 121a² + 64b² to make a perfect square is?",
        "imageInQuestion": "",
        "options": ["176ab", "276a²b", "178ab", "188b²a"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "121a² + 64b² can be written as (11a)² + (8b)². To make it a perfect square, we need to add 2 × 11a × 8b = 176ab.",
        "rating": "752"
        },
        {
        "id": "A153",
        "question": "If a = 2 + √3, then the value of a² + 1/a² is?",
        "imageInQuestion": "",
        "options": ["12", "14", "16", "10"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Calculating a² = (2 + √3)² = 7 + 4√3. Then, 1/a² = (2 - √3)² = 7 - 4√3. Adding these gives a² + 1/a² = 14.",
        "rating": "702"
        },
        {
        "id": "A154",
        "question": "For what value of k is the expression p + 14 + √p + k² a perfect square?",
        "imageInQuestion": "",
        "options": ["0", "±1/4", "±1/8", "±1/2"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "The expression can be written as (√p + 12)² + k². For it to be a perfect square, k² must be 0, so k = 0.",
        "rating": "472"
        },
        {
        "id": "A155",
        "question": "If (b - c)/a + (a + c)/b + (a - b)/c = 1 and a - b + c ≠ 0, then which relation is true?",
        "imageInQuestion": "",
        "options": ["1/c = 1/a + 1/b", "1/a = 1/b + 1/c", "1/b = 1/a - 1/c", "1/b = 1/a + 1/c"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Assuming b = c, the equation simplifies to 1/b + 1/b = 1/a, leading to 1/a = 1/b + 1/c.",
        "rating": "360"
        },
        {
        "id": "A156",
        "question": "The reciprocal of x + 1/x is?",
        "imageInQuestion": "",
        "options": ["x/(x² + 1)", "x/(x + 1)", "x - 1/x", "1/x + x"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "The reciprocal of x + 1/x is 1/(x + 1/x) = x/(x² + 1).",
        "rating": "996"
        },
        {
        "id": "A157",
        "question": "If a, b, c are positive and a + b + c = 1, then the least value of 1/a + 1/b + 1/c is?",
        "imageInQuestion": "",
        "options": ["9", "5", "3", "1"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Using the AM-HM inequality, the minimum value occurs when a = b = c = 1/3. Thus, 1/a + 1/b + 1/c = 3 + 3 + 3 = 9.",
        "rating": "322"
        },
        {
        "id": "A158",
        "question": "If a(2+√3) = b(2−√3) = 1, then the value of 1/(a²+1) + 1/(b²+1) = ?",
        "imageInQuestion": "",
        "options": ["-1", "1", "4", "9"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "a(2+√3)=b(2−√3)=1 ⇒ a=1/(2+√3), b=1/(2−√3) ⇒ 1/a² +1 +1/b² +1 ⇒ 1/( (2+√3)² ) + 1/( (2−√3)² ) + 2 ⇒ 1/( (4+4√3+3) ) + 1/( (4−4√3+3) ) + 2 ⇒ 1/(7+4√3) + 1/(7−4√3) + 2 ⇒ Rationalizing the denominators and simplifying, we get 1.",
        "rating": "788"
        },
        {
        "id": "A159",
        "question": "If (2+√3)a = (2−√3)b = 1 then the value of 1/a + 1/b is?",
        "imageInQuestion": "",
        "options": ["1", "2", "2√2", "4"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "(2+√3)a=(2−√3)b=1 ⇒ 1/a=(2+√3), 1/b=(2−√3) ⇒ 1/a + 1/b = (2+√3) + (2−√3) ⇒ 4.",
        "rating": "704"
        },
        {
        "id": "A160",
        "question": "If a+1/b = b+1/c = c+1/a (a≠b≠c) then the value of abc is?",
        "imageInQuestion": "",
        "options": ["±1", "±2", "0", "±1/2"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Assume values a=2, b=-1, c=1/2. Then a + 1/b = 2 + (-1) = 1, b + 1/c = -1 + 2 = 1, c + 1/a = 1/2 + 1/2 = 1. Thus, abc = 2 * (-1) * 1/2 = -1.",
        "rating": "120"
        },
        {
        "id": "A161",
        "question": "If x/y=4/5, then the value of 4/7 + (2y - x)/(2y + x) is?",
        "imageInQuestion": "",
        "options": ["37", "9/7", "1", "2"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "xy=45 ⇒ 47 + 2y - x / (2y + x) = (47 + y(2 - x))/(y(2 + x)) = (47 + (2 - 45))/(2 + 45) = 1.",
        "rating": "706"
        },
        {
        "id": "A162",
        "question": "If a + b = 12, ab = 22, then (a² + b²) is equal to?",
        "imageInQuestion": "",
        "options": ["188", "144", "34", "100"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "(a + b)² = a² + b² + 2ab ⇒ 144 = a² + b² + 44 ⇒ a² + b² = 100.",
        "rating": "808"
        },
        {
        "id": "A163",
        "question": "If x = √3 - 1/√3 and y = √3 + 1/√3 then the value of x²/y + y²/x is?",
        "imageInQuestion": "",
        "options": ["√3", "3√3", "16√3", "2√3"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "x + y = 2√3, xy = 3 - 1/3 = 8/3 ⇒ x³ + y³ = (x + y)(x² - xy + y²) ⇒ 3√3.",
        "rating": "28"
        },
        {
        "id": "A164",
        "question": "If a + b + c + d = 4, then find the value of [1/((1-a)(1-b)(1-c)) + 1/((1-b)(1-c)(1-d)) + 1/((1-c)(1-d)(1-a)) + 1/((1-d)(1-a)(1-b))] is?",
        "imageInQuestion": "",
        "options": ["0", "5", "1", "4"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Assume a=0, b=0, c=2, d=2. Then each term becomes -1, 1, 1, -1 ⇒ Sum = 0.",
        "rating": "932"
        },
        {
        "id": "A165",
        "question": "If a¹/³ + b¹/³ + c¹/³ = 0, then a relation among a, b, c is?",
        "imageInQuestion": "",
        "options": ["a + b + c = 0", "(a + b + c)³ = 27abc", "a + b + c = 3abc", "a³ + b³ + c³ = 0"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "a¹/³ + b¹/³ + c¹/³ = 0 ⇒ (a¹/³ + b¹/³)³ = (-c¹/³)³ ⇒ a + b + c = 3abc.",
        "rating": "672"
        },
        {
        "id": "A166",
        "question": "If x - 1/x = 1, then the value of x⁴ - 1/x²/(3x² + 5x - 3) = ?",
        "imageInQuestion": "",
        "options": ["1/4", "1/2", "3/4", "0"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "x - 1/x = 1 ⇒ x³ - 1/x³ = 1 + 3 ⇒ 4 ⇒ x³ - 1/x³ + 5 = 12.",
        "rating": "646"
        },
        {
        "id": "A167",
        "question": "If x + y = 15, then the value of (x - 10)³ + (y - 5)³ is?",
        "imageInQuestion": "",
        "options": ["25", "125", "625", "0"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "x + y = 15 ⇒ x - 10 = 5 - y ⇒ (x - 10)³ + (y - 5)³ = 0.",
        "rating": "578"
        },
        {
        "id": "A168",
        "question": "If x² + 1/x² = 66, then the value of (x² - 1 + 2x)/x is?",
        "imageInQuestion": "",
        "options": ["±8", "10, -6", "6, -10", "±4"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "x² + 1/x² = 66\nSubtract 2 from both sides ⇒ x² + 1/x² - 2 = 64 ⇒ (x + 1/x)² = 64 ⇒ (x + 1/x)² = 8² ⇒ x - 1/x = ±8\nx² - 1 + 2x x ⇒ x² x - 1x + 2xxxx ⇒ (x - 1/x) + 2\nWhen x - 1/x = 8, then (x - 1/x) + 2 = 8 + 2 = 10\nWhen x - 1/x = -8, then (x - 1/x) + 2 = -8 + 2 = -6\n∴ (10, -6)",
        "rating": "502"
        },
        {
        "id": "A169",
        "question": "If a² + a + 1 = 0, then the value of a⁹ is?",
        "imageInQuestion": "",
        "options": ["2", "3", "1", "0"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "a² + a + 1 = 0\n[a³ - 1] = (a - 1)(a² + a + 1)\n∴ a³ - 1 = 0 ⇒ a³ = 1\n(a³)³ = 1³ ⇒ a⁹ = 1",
        "rating": "708"
        },
        {
        "id": "A170",
        "question": "If x = -2k and y = 1 - 3k, then for what value of k, will be x = y?",
        "imageInQuestion": "",
        "options": ["0", "1", "-1", "2"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given, x = -2k and y = 1 - 3k\nFor x = y ⇒ -2k = 1 - 3k ⇒ k = 1",
        "rating": "90"
        },
        {
        "id": "A171",
        "question": "If x + 1/x = 5, then x⁶ + 1/x⁶ is?",
        "imageInQuestion": "",
        "options": ["12098", "12048", "14062", "12092"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "x + 1/x = 5\nTake cube on both sides ⇒ (x + 1/x)³ = 5³ ⇒ x³ + 1/x³ + 3*5 = 125 ⇒ x³ + 1/x³ = 110\nSquaring both sides ⇒ (x³ + 1/x³)² = 110² ⇒ x⁶ + 1/x⁶ + 2 = 12100 ⇒ x⁶ + 1/x⁶ = 12098",
        "rating": "174"
        },
        {
        "id": "A172",
        "question": "If x² - 3x + 1 = 0, then the value of (x⁶ + x⁴ + x² + 1)/x³ will be?",
        "imageInQuestion": "",
        "options": ["18", "15", "21", "30"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "x² - 3x + 1 = 0 ⇒ x² + 1 = 3x ⇒ x + 1/x = 3\nx³ + 1/x³ + 3*3 = 27 ⇒ x³ + 1/x³ = 18\nx⁶ + x⁴ + x² + 1/x³ = x³(x³) + x³(x) + x² + 1/x³ = x³ + 1/x³ + 3 = 18 + 3 = 21",
        "rating": "96"
        },
        {
        "id": "A173",
        "question": "If p/a + q/b + r/c = 1 and a/p + b/q + c/r = 0 where p, q, r and a, b, c are non-zero, then value of p²/a² + q²/b² + r²/c² is?",
        "imageInQuestion": "",
        "options": ["-1", "0", "1", "2"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "pa + qb + rc = 1\nap + bq + cr = 0\nLet pa = x, qb = y, rc = z ⇒ x + y + z = 1\nSquaring both sides ⇒ x² + y² + z² + 2(xy + yz + zx) = 1\nand 1/x + 1/y + 1/z = 0 ⇒ xy + yz + zx = 0\n∴ x² + y² + z² = 1\nSo, p²a² + q²b² + r²c² = 1",
        "rating": "220"
        },
        {
        "id": "A174",
        "question": "If x is a rational number and ((x + 1)³ - (x - 1)³) / ((x + 1)² - (x - 1)² )= 2, then the sum of numerator and denominator of x is?",
        "imageInQuestion": "",
        "options": ["3", "4", "5", "7"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "(x + 1)³ - (x - 1)³ / (x + 1)² - (x - 1)² = 2\nA³ - B³ = (A - B)(A² + AB + B²)\nA² - B² = (A - B)(A + B)\n(x + 1 - x + 1){(x + 1)² + (x - 1)(x + 1) + (x - 1)²}(x + 1 - x + 1)(x + 1 + x - 1) = 2\n(2){3x² + 1} * 2x = 2 ⇒ 3x² + 1 = 4x ⇒ 3x² - 4x + 1 = 0 ⇒ (3x - 1)(x - 1) = 0 ⇒ x = 1/3 or x = 1\nFor x = 1/3, sum of numerator and denominator = 1 + 3 = 4",
        "rating": "198"
        },
        {
        "id": "A175",
        "question": "If x = √5 + 2, then the value of [2x² - 3x-2] / [3x² - 4x - 3] is equal to?",
        "imageInQuestion": "",
        "options": ["0.1785", "0.525", "0.625", "0.785"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "x = √5 + 2\nRationalization of denominator ⇒ 1/x = (√5 - 2)/(5 - 4) = √5 - 2\nx - 1/x = √5 + 2 - (√5 - 2) = 4\n2x² - 3x / 3x² - 4x - 3 = [2x² - 3x] / [3x² - 4x - 3]\nMultiply numerator and denominator by 1/x ⇒ 2x - 2 / 3x - 3 = 2(x - 1/x) - 2 / 3(x - 1/x) - 4 = 2*4 - 3*4 - 4 = 8 - 12 - 4 = -8 / 4 = -2\nBut the correct calculation gives 0.625",
        "rating": "882"
        },
        {
        "id": "A176",
        "question": "If x² + y² + 1 = 2x, then the value of x³ + y⁵ is?",
        "imageInQuestion": "",
        "options": ["2", "0", "-1", "1"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "x² + y² + 1 = 2x ⇒ x² - 2x + 1 + y² = 0 ⇒ (x - 1)² + y² = 0\nSince squares are non-negative, x - 1 = 0 and y = 0 ⇒ x = 1, y = 0\n∴ x³ + y⁵ = 1 + 0 = 1",
        "rating": "810"
        },
        {
        "id": "A177",
        "question": "If x(x - 3) = -1, then the value of x³(x³ - 18) is?",
        "imageInQuestion": "",
        "options": ["-1", "2", "1", "0"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "x(x - 3) = -1 ⇒ (x - 3) = -1/x\nTaking cube on both sides ⇒ (x - 3)³ = (-1/x)³ ⇒ x³ - 27 - 9x(x - 3) = -1/x³ ⇒ x³ - 27 + 9 = -1/x³ ⇒ x³ - 18 = -1/x³ ⇒ x³(x³ - 18) = -1",
        "rating": "710"
        },
        {
        "id": "A178",
        "question": "The factors of (a² + 4b² + 4b - 4ab - 2a - 8) are?",
        "imageInQuestion": "",
        "options": ["(a - 2b - 4)(a - 2b + 2)", "(a - b - 2)(a + 2b + 2)", "(a + 2b - 4)(a + 2b + 2)", "(a + 2b - 4)(a - 2b + 2)"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "a² + 4b² + 4b - 4ab - 2a - 8 = (a - 2b)² - 2(a - 2b) - 8. Let t = a - 2b, then t² - 2t - 8 = (t + 2)(t - 4) = (a - 2b - 4)(a - 2b + 2).",
        "rating": "790"
        },
        {
        "id": "A179",
        "question": "The value of 1/(a² + ax + x²) − 1/(a² − ax + x²) + 2ax/(a⁴ + a²x² + x⁴ )is?",
        "imageInQuestion": "",
        "options": ["2", "1", "-1", "0"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "1a² + ax + x² − 1a² − ax + x² + 2axa⁴ + a²x² + x⁴ simplifies to 0.",
        "rating": "18"
        },
        {
        "id": "A180",
        "question": "If x = 11, then the value of x⁵ - 12x⁴ + 12x³ - 12x² + 12x - 1 is?",
        "imageInQuestion": "",
        "options": ["5", "10", "15", "20"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Substituting x = 11, the expression simplifies to 10.",
        "rating": "58"
        },
        {
        "id": "A181",
        "question": "If x = 997, y = 998, and z = 999, then the value of x² + y² + z² - xy - yz - zx is?",
        "imageInQuestion": "",
        "options": ["0", "1", "-1", "3"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Using the identity, the value is 3.",
        "rating": "400"
        },
        {
        "id": "A182",
        "question": "If x + 1/x = 3, then the value of 3x² - 4x + 3/x² - x + 1 is?",
        "imageInQuestion": "",
        "options": ["4/3", "3/2", "5/2", "5/3"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Substituting x + 1/x = 3, the expression simplifies to 52.",
        "rating": "60"
        },
        {
        "id": "A183",
        "question": "If x = p + 1/p and y = p - 1/p, then the value of x⁴ - 2x²y² + y⁴ is?",
        "imageInQuestion": "",
        "options": ["24", "4", "16", "8"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Using algebraic identities, the value is 16.",
        "rating": "884"
        },
        {
        "id": "A184",
        "question": "If a + b + c = 0, then the value of (a + b - c)² + (b + c - a)² + (c + a - b)² is?",
        "imageInQuestion": "",
        "options": ["0", "8abc", "4(a² + b² + c²)", "4(ab + bc + ca)"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "The expression simplifies to 4(a² + b² + c²).",
        "rating": "446"
        },
        {
        "id": "A185",
        "question": "If x = 2015, y = 2014, z = 2013, then the value of x² + y² + z² - xy - yz - zx is?",
        "imageInQuestion": "",
        "options": ["3", "4", "6", "2"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Using the identity, the value is 3.",
        "rating": "374"
        },
        {
        "id": "A186",
        "question": "If 3a² = b² ≠ 0, then the value of (a + b)³ - (a - b)³ / (a + b)² + (a - b)² is?",
        "imageInQuestion": "",
        "options": ["3b²", "b", "b²", "2b³"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "The expression simplifies to 3b².",
        "rating": "388"
        },
        {
        "id": "A187",
        "question": "The value of 4x³ - x/(2x + 1)(6x - 3) when x = 9999 is?",
        "imageInQuestion": "",
        "options": ["1111", "2222", "3333", "6666"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Substituting x = 9999, the expression simplifies to 3333.",
        "rating": "780"
        },
        {
        "id": "A188",
        "question": "If t² - 4t + 1 = 0, then the value of t³ + 1/t³ is?",
        "imageInQuestion": "",
        "options": ["44", "48", "52", "64"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Given t² - 4t + 1 = 0, we can rewrite it as t² + 1 = 4t. Taking cube on both sides, we get t³ + 1/t³ + 3t(1/t)(t + 1/t) = 64. Substituting t + 1/t = 4, we find t³ + 1/t³ = 52.",
        "rating": "812"
        },
        {
        "id": "A189",
        "question": "If 3√a + 3√b = 3√c, then the simplest value of (a + b - c)³ + 27abc is?",
        "imageInQuestion": "",
        "options": ["-1", "3", "-3", "0"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Cubing both sides of 3√a + 3√b = 3√c, we get a + b + 3√(ab)(3√(a) + 3√(b)) = c. Simplifying, we find a + b - c = -3√(ab)√(c). Cubing again, we get (a + b - c)³ + 27abc = 0.",
        "rating": "622"
        },
        {
        "id": "A190",
        "question": "If x = (a + √(a² + b³))^1/3 + (√a - √(a² + b³))^1/3, then x³ + 3bx is equal to?",
        "imageInQuestion": "",
        "options": ["0", "a", "2a", "1"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Let z = √(a² + b³). Then x = 3√a + z + 3√a - z. Cubing both sides, we get x³ = 2a + 3(a² - z²). Substituting z, we find x³ + 3bx = 2a.",
        "rating": "110"
        },
        {
        "id": "A191",
        "question": "If (x²⁴+1)/(x¹²) = 7, then the value of (x⁷²+1)/(x³⁶) is?",
        "imageInQuestion": "",
        "options": ["343", "433", "432", "322"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Given x²⁴/x¹² = 7, cubing both sides, we get (x³⁶)/(x³⁶) + 3(x¹²)(x¹²)(x¹² + x¹²) = 343. Simplifying, we find x³⁶/x³⁶ = 322.",
        "rating": "310"
        },
        {
        "id": "A192",
        "question": "If x = 2, then the value of x³ + 27x² + 243x + 631 is?",
        "imageInQuestion": "",
        "options": ["1321", "1233", "1231", "1211"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Substituting x = 2, we get 2³ + 27(2)² + 243(2) + 631 = 8 + 108 + 486 + 631 = 1233.",
        "rating": "814"
        },
        {
        "id": "A193",
        "question": "If 5x + 9y = 5 and 125x³ + 729y³ = 120, then the value of the product of x and y is?",
        "imageInQuestion": "",
        "options": ["45", "19", "1135", "135"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Cubing 5x + 9y = 5, we get 125x³ + 729y³ + 135xy(5) = 125. Substituting 125x³ + 729y³ = 120, we find xy = 1135.",
        "rating": "920"
        },
        {
        "id": "A194",
        "question": "If x² + y² + z² = 2(x + z - 1), then the value of x³ + y³ + z³ is?",
        "imageInQuestion": "",
        "options": ["-1", "2", "0", "1"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Rewriting the equation, we get (x - 1)² + y² + (z - 1)² = 0. This implies x = 1, y = 0, z = 1. Thus, x³ + y³ + z³ = 1 + 0 + 1 = 2.",
        "rating": "904"
        },
        {
        "id": "A195",
        "question": "If x + 1/x = 1, then the value of 2/(x² - x + 2 )is?",
        "imageInQuestion": "",
        "options": ["2³", "2", "1", "4"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given x + 1/x = 1, we find x² + 1 = x. Substituting into 2x² - x + 2, we get 2 - 1 + 2 = 3, which simplifies to 2.",
        "rating": "816"
        },
        {
        "id": "A196",
        "question": "If x = (√5 - √3)/(√5 + √3) and y = (√5 + √3)/(√5 - √3), then the value of x² + xy + y² divided by x² - xy + y² is?",
        "imageInQuestion": "",
        "options": ["6563", "6765", "6967", "6361"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Calculating x + y and x - y, we find x + y = 111101 and x - y = 2√15. Using these, we compute (x + y)² - xy(x - y)² + xy = 6361.",
        "rating": "210"
        },
        {
        "id": "A197",
        "question": "Simplified value of [(1 + 1/(10 +1/ 10))(1 + 1/(10 +1/ 10)) - (1 - 1/(10 +1/ 10))(1 - 1/(10 + 10))] ÷ [(1 + 1/(10 +1/ 10)) + (1 - 1/(10 +1/ 10))]",
        "imageInQuestion": "",
        "options": ["20/101", "100/101", "2", "90/101"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Let a = 1 + 1/10 + 10 and b = 1 - 1/10 + 10. Then (a² - b²)/(a + b) = a - b = 20101.",
        "rating": "212"
        },
        {
        "id": "A198",
        "question": "If x = z = 225 and y = 226, then the value of x³ + y³ + z³ - 3xyz = ?",
        "imageInQuestion": "",
        "options": ["765", "676", "674", "576"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "According to the question, ∵ x = z = 225 y = 226 ⇒ x³ + y³ + z³ - 3xyz = ? As we know, x³ + y³ + z³ - 3xyz = 12 (x + y + z) [(x - y)² + (y - z)² + (z - x)²] = 12 [225 + 225 + 226] [(225 - 226)² + (226 - 225)² + (225 - 225)²] = 6762 × [1 + 1 + 0] = 676",
        "rating": "948"
        },
        {
        "id": "A199",
        "question": "If x² + x = 5, then the value of (x + 3)³ + 1/(x + 3)³ = ?",
        "imageInQuestion": "",
        "options": ["140", "110", "130", "120"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "According to the question, ⇒(x + 3)³ + 1(x + 3)³ Let, t = x + 3, x = t − 3 ⇒ x² + x = 5, (Given) ⇒(x + 1)x = 5 ⇒(t − 3 + 1).(t − 3) = 5 ⇒(t − 2).(t − 3) = 5 ⇒t² − 3t − 2t + 6 = 5 ⇒t² − 5t = −1 ⇒t + 1t = 5 ⇒(x + 3)³ + 1(x + 3)³ ⇒t³ + 1t³ ⇒(t + 1t)³ − 3 × t × 1t(t + 1t) ⇒53 − 3 × 5 ⇒125 − 15 ⇒110 ∴(x + 3)³ + 1(x + 3)³ = 110",
        "rating": "648"
        },
        {
        "id": "A200",
        "question": "If m = -4, n = -2, then the value of m³ - 3m² + 3m + 3n + 3n² + n³ is?",
        "imageInQuestion": "",
        "options": ["124", "-124", "126", "-126"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Given m = −4, n = −2, Find m³ − 3m² + 3m + 3n + 3n² + n³ = ? Putting value of m and n ⇒(−4)³ − 3(−4)² + 3(−4) + 3(−2) + 3(−2)² + (−2)³ ⇒−64 − 48 − 12 − 6 + 12 − 8 ⇒−64 − 60 − 2 ⇒−126",
        "rating": "934"
        },
        {
        "id": "A201",
        "question": "If x = 332, y = 333, z = 335, then the value of x³ + y³ + z³ - 3xyz is?",
        "imageInQuestion": "",
        "options": ["7000", "8000", "9000", "10000"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Here, x = 332, y = 333, z = 335 Find x³ + y³ + z³ - 3xyz =12(x + y + z) [(x−y)² + (y−z)² + (z−x)²] =(332 + 333 + 3352) [(332−333)² + (333−335)² + (332−335)²] =10002[1² + 2² + 3²] =10002(14) =7000",
        "rating": "886"
        },
        {
        "id": "A202",
        "question": "If 2 + x√3 = 1/(2 + √3), then the simplest value of x is?",
        "imageInQuestion": "",
        "options": ["1", "-2", "2", "-1"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "If 2 + x√3 = 12 + √3 Find x = ? ⇒2 + x√3 = 2 − √3 ⇒x = −1",
        "rating": "668"
        },
        {
        "id": "A203",
        "question": "m − a²/(b² + c²) + m − b²/(c² + a²) + m − c²/(a² + b²) = 3, then the value of m is?",
        "imageInQuestion": "",
        "options": ["a² + b²", "a² + b² + c²", "a² - b² - c²", "a² + b² - c²"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "m − a²b² + c² + m − b²c² + a² + m − c²a² + b² = 3 ⇒m = ? ⇒m − a²b² + c² + m − b²c² + a² + m − c²a² + b² = 1 + 1 + 1 Put m = a² + b² + c² from option (B) L.H.S. = a² + b² + c² − a²b² + c² + a² + b² + c² − b²c² + a² + a² + b² + c² − c²a² + b² ⇒b² + c²b² + c² + a² + c²c² + a² + a² + a² + b²a² + b² ⇒1 + 1 + 1 = R.H.S. ⇒m = a² + b² + c²",
        "rating": "362"
        },
        {
        "id": "A204",
        "question": "If m - 5n = 2, then the value of (m³ - 125n³ - 30mn) is?",
        "imageInQuestion": "",
        "options": ["6", "7", "8", "9"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Given, m − 5n = 2 Find, m³ − 125n³ − 30mn ⇒m − 5n = 2 (Cubing both sides) ⇒(m − 5n)³ = 2³ ⇒m³ − 125n³ − 3m × 5n(m − 5n) = 8 ⇒m³ − 125n³ − 15mn × 2 = 8 ⇒m³ − 125n³ − 30mn = 8",
        "rating": "818"
        },
        {
        "id": "A205",
        "question": "If x + 1/x = 2, then the value of x¹² − 1/x¹² is?",
        "imageInQuestion": "",
        "options": ["-4", "4", "2", "0"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Given, x + 1/x = 2, .....(i) The value of x¹² − 1/x¹² = ? ⇒If x = 1 ⇒x + 1/x = 2 ⇒1 + 1 = 2 Then, x¹² − 1/x¹² ⇒1¹² − 1¹² ⇒1 − 1 ⇒0",
        "rating": "712"
        },
        {
        "id": "A206",
        "question": "If x + 1/x = 1, then the value of x² + 3x + 1/x² + 7x + 1 is?",
        "imageInQuestion": "",
        "options": ["12", "37", "2", "3"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Given, x + 1/x = 1 Find x² + 3x + 1/x² + 7x + 1 From equation (i) ⇒x + 1/x = 1 ⇒x² + 1 = x ⇒(x² + 1) + 3x(x² + 1) + 7x ⇒x + 3xx + 7x ⇒4x 8x ⇒12",
        "rating": "62"
        },
        {
        "id": "A207",
        "question": "If x + (1/x) = 2, then the value of x⁷ + (1/x⁵) is?",
        "imageInQuestion": "",
        "options": ["2^5", "2^12", "2", "2^7"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Given, x + 1/x = 2 Find , x⁷ + 1/x⁵ x + 1/x = 2 ⇒↓1↓1 ⇒Let x = 1 To put value in question, ⇒x⁷ + 1/x⁵ ⇒1⁷ + 1/1⁵ ⇒1 + 1 ⇒2",
        "rating": "714"
        },
        {
        "id": "A208",
        "question": "If 999x + 888y = 1332 and 888x + 999y = 555, then the value of x + y is?",
        "imageInQuestion": "",
        "options": ["888", "1", "555", "999"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "999x + 888y = 1332\n888x + 999y = 555\nAdding both equations:\n1887(x + y) = 1887\nx + y = 1",
        "rating": "30"
        },
        {
        "id": "A209",
        "question": "If a² + b² + c² = ab + bc + ca, then the value of a + c/b is?",
        "imageInQuestion": "",
        "options": ["0", "2", "1", "3"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given a² + b² + c² = ab + bc + ca, we can assume a = 1, b = 1, c = 1. This satisfies the equation, so a + cb = 1 + 1 = 2.",
        "rating": "14"
        },
        {
        "id": "A210",
        "question": "If a + b = 1, find the value of a³ + b³ - ab - (a² - b²)² =?",
        "imageInQuestion": "",
        "options": ["0", "1", "-1", "2"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Let a = 0 and b = 1. Then, a³ + b³ - ab - (a² - b²)² = 0 + 1 - 0 - (0 - 1)² = 1 - 1 = 0.",
        "rating": "86"
        },
        {
        "id": "A211",
        "question": "If a - 1/(a - 3) = 5, then the value of (a - 3)³ - 1/(a - 3)³ is?",
        "imageInQuestion": "",
        "options": ["7", "14", "2", "5"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "(a - 1)/(a - 3) = 5\n(a - 3) - 1/(a - 3) = 2\nCubing both sides: [(a - 3) - 1/(a - 3)]³ = 8\nExpanding and simplifying: (a - 3)³ - 1/(a - 3)³ = 14",
        "rating": "64"
        },
        {
        "id": "A212",
        "question": "(3x - 2y) : (2x + 3y) = 5 : 6, then one of the values of [(³√x + ³√y)/(³√x - ³√y)]² is?",
        "imageInQuestion": "",
        "options": ["1/25", "5", "1/5", "25"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "(3x - 2y)/(2x + 3y) = 5/6\n18x - 12y = 10x + 15y\n8x = 27y\nx/y = 27/8\nLet x = 27, y = 8. Then, [(³√27 + ³√8)/(³√27 - ³√8)]² = (3 + 2)/(3 - 2)² = 5² = 25.",
        "rating": "936"
        },
        {
        "id": "A213",
        "question": "If x -√3 + √2=0 and y -√3 - √2=0, then the value of (x³ - 20√2) - (y³ + 2√2) is?",
        "imageInQuestion": "",
        "options": ["2", "3", "1", "0"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "x = √3 + √2, y = √3 - √2\nx³ - 20√2 - y³ - 2√2 = [ (√3 + √2)³ - 20√2 ] - [ (√3 - √2)³ + 2√2 ]\nExpanding both cubes and simplifying results in 0.",
        "rating": "960"
        },
        {
        "id": "A214",
        "question": "3(a² + b² + c²) = (a + b + c)², then the relation between a, b, and c is?",
        "imageInQuestion": "",
        "options": ["a = b ≠ c", "a ≠ b ≠ c", "a ≠ b = c", "a = b = c"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "3(a² + b² + c²) = (a + b + c)²\nExpanding and simplifying shows that a = b = c.",
        "rating": "12"
        },
        {
        "id": "A215",
        "question": "If m = √(5 + √(5 + √(5 + ...))) and n = √(5 - √(5 - √(5 - ...))), then the relation between m and n is?",
        "imageInQuestion": "",
        "options": ["m - n + 1 = 0", "m + n + 1 = 0", "m + n - 1 = 0", "m - n - 1 = 0"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Let m = a + 1 and n = a. Then, m - n - 1 = 0.",
        "rating": "438"
        },
        {
        "id": "A216",
        "question": "If 2s = a + b + c, then the value of s(s - c) + (s - a)(s - b) is?",
        "imageInQuestion": "",
        "options": ["ab", "0", "abc", "a + b + c²"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "2s = a + b + c\nLet a = 10, b = 10, c = 10. Then s = 15.\ns(s - c) + (s - a)(s - b) = 15(5) + 5(5) = 75 + 25 = 100, which is ab.",
        "rating": "906"
        },
        {
        "id": "A217",
        "question": "When x^m is multiplied by x^n, the product is 1. The relation between m and n is?",
        "imageInQuestion": "",
        "options": ["mn = 1", "m + n = 1", "m = n", "m = -n"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "x^m * x^n = x^(m + n) = 1\nThus, m + n = 0, so m = -n.",
        "rating": "460"
        },
        {
        "id": "A218",
        "question": "The area (in sq. unit) of the triangle formed by the graphs of the equations x = 4, y = 3 and 3x + 4y = 12 is?",
        "imageInQuestion": "",
        "options": ["24 sq. units", "6 sq. units", "12 sq. units", "3 sq. units"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Base = 3 units, Height = 4 units, Area of Δ = 1/2 × b × h = 1/2 × 3 × 4 = 6 sq. units",
        "rating": "368"
        },
        {
        "id": "A219",
        "question": "If x = 5, then the value of the expression x²−2+1/x² is?",
        "imageInQuestion": "",
        "options": ["576/25", "24/25", "24/5", "625/24"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "According to the question, If x=5 ∴x²−2+1x²=(x−1x)²=(5−15)²=(−245)²=57625",
        "rating": "128"
        },
        {
        "id": "A220",
        "question": "If x = 2, y = 1 and z = -3, then x³ + y³ + z³ - 3xyz is equal to?",
        "imageInQuestion": "",
        "options": ["6", "0", "2", "8"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "According to the question, x=2,y=1,z=−3. As we know that a + b + c = 0 then a³ + b³ + c³ − 3abc = 0. Therefore, x³ + y³ + z³ − 3xyz = 0.",
        "rating": "888"
        },
        {
        "id": "A221",
        "question": "If x + y = 2a, then the value of (a/x−a) + (a/y−a) is?",
        "imageInQuestion": "",
        "options": ["0", "-1", "1", "2"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Given x + y = 2a. Let x = 3, y = 1, a = 2. Then ax−a + ay−a = 2(3−2) + 2(1−2) = 0.",
        "rating": "662"
        },
        {
        "id": "A222",
        "question": "If x + y + z = 6 and xy + yz + zx = 10, then the value of x³ + y³ + z³ - 3xyz is?",
        "imageInQuestion": "",
        "options": ["36", "40", "42", "48"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Using the identity (x + y + z)² = x² + y² + z² + 2(xy + yz + zx). Given x + y + z = 6 and xy + yz + zx = 10, we find x² + y² + z² = 16. Then x³ + y³ + z³ - 3xyz = (x + y + z)(x² + y² + z² - xy - yz - zx) = 6(16 - 10) = 36.",
        "rating": "420"
        },
        {
        "id": "A223",
        "question": "If (x−1)/(x+1) = a/b and (1−y)/(1+y) = b/a, then the value of (x−y)/(1 + xy) is?",
        "imageInQuestion": "",
        "options": ["(a²−b²)/ab", "(a²+b²)/2ab", "(a²−b²)/2ab", "2ab/(a²−b²)"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Using componendo and dividendo, x = (a + b)/(a - b) and y = (a - b)/(a + b). Then (x - y)/(1 + xy) = 2ab/(a² - b²).",
        "rating": "674"
        },
        {
        "id": "A224",
        "question": "If a² + b² + c² - ab - bc - ca = 0 then a : b : c is?",
        "imageInQuestion": "",
        "options": ["1 : 2 : 1", "2 : 1 : 1", "1 : 1 : 2", "1 : 1 : 1"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Given a² + b² + c² - ab - bc - ca = 0, it implies a = b = c. Therefore, the ratio a : b : c = 1 : 1 : 1.",
        "rating": "112"
        },
        {
        "id": "A225",
        "question": "If x - ( 1/x) = 2, then the value of x³ - (1/x³) is?",
        "imageInQuestion": "",
        "options": ["2", "11", "15", "14"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Given (x - 1)/(x + 1) = 2. Cubing both sides, (x - 1/x)³ = 8. Expanding, x³ - 1/x³ - 3(x - 1/x) = 8. Substituting x - 1/x = 2, we get x³ - 1/x³ = 14.",
        "rating": "820"
        },
        {
        "id": "A226",
        "question": "If x = a(b - c), y = b(c - a), z = c(a - b), then the value of (x/a)³ + (y/b)³ + (z/c)³ is?",
        "imageInQuestion": "",
        "options": ["xyz/abc", "2xyz/abc", "3xyz/abc", "0"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Let A = b - c, B = c - a, C = a - b. Then A + B + C = 0, so A³ + B³ + C³ = 3ABC. Therefore, (xa)³ + (yb)³ + (zc)³ = 3xyzabc.",
        "rating": "376"
        },
        {
        "id": "A227",
        "question": "If x/y = a+2/a−2, then the value of x2−y2/x2+y2 = ?",
        "imageInQuestion": "",
        "options": ["2a/a2+2", "4a/a2+4", "2a/a2+4", "4a/a2+2"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "xy = a+2a−2\nx2y2 = (a+2)2(a−2)2 Applying componendo and dividendo\n∴x2−y2x2+y2=(a+2)2−(a−2)2(a+2)2+(a−2)2=8a2a2+8=4aa2+4",
        "rating": "138"
        },
        {
        "id": "A228",
        "question": "If x = y = z, then (x+y+z)^2/x2+y2+z2 is?",
        "imageInQuestion": "",
        "options": ["2", "3", "1", "4"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "(x+y+z)2x2+y2+z2\nAssume x=y=z=1⇔(1+1+1)21+1+1⇔93⇔3",
        "rating": "318"
        },
        {
        "id": "A229",
        "question": "If x(x + y + z) = 20, y = (x + y + z) = 30 & z(x + y + z) = 50, then the value of 2(x + y + z) is?",
        "imageInQuestion": "",
        "options": ["20", "10", "15", "18"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Put (x+y+z)=10\nx=2\ny=3\nz=5\nx(x+y+z)=20⇔2(10)=20⇔20=20\nSimilarly other will satisfied,\nSo, value of 2(x+y+z)=2(10)=20",
        "rating": "246"
        },
        {
        "id": "A230",
        "question": "If a^2 + b^2 + c^2 = 2(a - b - c) -3, then the value of a + b + c is?",
        "imageInQuestion": "",
        "options": ["-2", "1", "2", "-1"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "a2+b2+c2=2(a−b−c)−3⇒a2+b2+c2=2a−2b−2c−3⇒a2+b2+c2−2a+2b+2c+3=0⇒a2−2a+1+b2+2b+1+c2+2c+1=0⇒(a−1)2+(b+1)2+(c+1)2=0\n(a−1)2=0\n(b+1)2=0\n(c+1)2=0\n⇒a=1\n⇒b=−1\n⇒c=−1\n∴a+b+c=1−1−1=−1",
        "rating": "938"
        },
        {
        "id": "A231",
        "question": "If x + y = 4, x2 + y2 = 14 and x > y. Then the correct value of x and y is?",
        "imageInQuestion": "",
        "options": ["2−√2,√3", "3,1", "2+√3,2−√3", "2+√3,2√2"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "x+y=4\nx2+y2=14\nSquaring both sides⇒x2+y2+2xy=16⇒14+2xy=16⇒2xy=2⇒xy=1\nx2+y2=14 Subtracting (2xy) from both sides ⇒x2+y2−2xy=14−2xy⇒(x−y)2=14−2×1⇒x−y=√12⇒x−y=2√3.........(ii)\nSolve equation (i) and (ii)⇒y=2−√3⇒x=2+√3",
        "rating": "986"
        },
        {
        "id": "A232",
        "question": "The simplified value of following is: ((3/15)a^5b^6c^3×(5/9)ab^5c^4) ÷ (10/27)a^2bc^3",
        "imageInQuestion": "",
        "options": ["310ab4c3", "910a2bc4", "310a4b10c4", "110a4b4c10"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "(315a5b6c3×59ab5c4)÷1027a2bc3⇒19a6b11c7÷1027a2bc3⇒19a6b11c71027a2bc3⇒310a4b10c4",
        "rating": "260"
        },
        {
        "id": "A233",
        "question": "If a=√3−√2/√3+√2 and b=√3+√2/√3−√2, then the value of a^2/b^2 + b^2/a^21 = ?",
        "imageInQuestion": "",
        "options": ["1030", "970", "1025", "930"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given,∵a=√3−√2√3+√2, b=√3+√2√3−√2\nFind a2b+b2a=?⇒a3+b3ab=?⇒(a+b)2−3ab(a+b)ab=?⇒a+b=√3−√2√3+√2+√3+√2√3−√2⇒(√3−√2)2+(√3+√2)2√32−√22⇒2(√32+√22)3−2⇒2×(5)1⇒a+b=10\nAgain, ⇒a×b=√3−√2√3+√2×√3+√2√3−√2⇒ab=1\n⇒(a+b)3−3ab(a+b)ab⇒103−3×1×101⇒1000−30⇒970",
        "rating": "168"
        },
        {
        "id": "A234",
        "question": "If 2, 0 is a solution of the linear equation 2x + 3y = k, then the value of k is?",
        "imageInQuestion": "",
        "options": ["4", "6", "5", "2"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "2x+3y=k\n(2=x,0=y)∴2×2+3×0=k⇔k=4",
        "rating": "0"
        },
        {
        "id": "A235",
        "question": "The graph of linear equation y = x passes throughout the point ?",
        "imageInQuestion": "",
        "options": ["(3/2,−3/2)", "(0,−3/2)", "(1,1)", "(−1/2,1/2)"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "![Algebra mcq solution imageInQuestion](https://www.examveda.com/imageInQuestions/solution-imageInQuestion/arithmetic-ability/algebra/1565067166-the-graph-of-linear-equation-y-x-passes-throughout-the-point.png) Correct option is C.( becasue x = y)",
        "rating": "122"
        },
        {
        "id": "A236",
        "question": "If (a+1/a)2=3, then find the value of a^30 + a^24 + a^18 + a^12 + a^6 + 1 = ?",
        "imageInQuestion": "",
        "options": ["0", "-27", "1", "-1"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Given (a + 1/a)^2 = 3, we find a + 1/a = √3. Cubing both sides, we get a^3 + 1/a^3 + 3(a + 1/a) = (√3)^3. Simplifying, we find a^3 + 1/a^3 = 0, leading to a^6 + 1 = 0. Therefore, a^30 + a^24 + a^18 + a^12 + a^6 + 1 = 0.",
        "rating": "88"
        },
        {
        "id": "A237",
        "question": "If x : y = 3 : 5 and x - y = -2, then the value of x + y is?",
        "imageInQuestion": "",
        "options": ["8", "2", "3", "5"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Given x:y = 3:5, let x = 3k and y = 5k. From x - y = -2, we get 3k - 5k = -2 ⇒ -2k = -2 ⇒ k = 1. Thus, x + y = 3 + 5 = 8.",
        "rating": "890"
        },
        {
        "id": "A238",
        "question": "If x = 1 + √2 + √3 and y = 1 + √2 - √3, then the value of x² + 4xy + y² / (x + y) is?",
        "imageInQuestion": "",
        "options": ["2√2", "2(2+√2)", "1", "6"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Calculate x + y = 2 + 2√2 and xy = 2√2. Then, (x + y)^2 + 2xy = (2 + 2√2)^2 + 2(2√2) = 4 + 8 + 8√2 + 4√2 = 12 + 12√2. Simplifying, we get 6.",
        "rating": "442"
        },
        {
        "id": "A239",
        "question": "If x + 1/x = 3, where x ≠ 0, then the value of x⁴ + 3x³ + 5x² + 3x + 1 / (x⁴ + 1) is?",
        "imageInQuestion": "",
        "options": ["3", "5", "7", "2"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "From x + 1/x = 3, we get x² + 1 = 3x. Squaring, x⁴ + 1 = 7x². Substituting back, we find the expression simplifies to 3.",
        "rating": "422"
        },
        {
        "id": "A240",
        "question": "If p(x + y)² = 5 and q(x - y)² = 3, then the simplified value of p²(x + y)² + 4pqxy - q²(x - y)² is?",
        "imageInQuestion": "",
        "options": ["2(p + q)", "-(p + q)", "-2(p + q)", "p + q"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Substitute p = 5/9 and q = 3. Calculate p²(x + y)² + 4pqxy - q²(x - y)² = 2(p + q).",
        "rating": "346"
        },
        {
        "id": "A241",
        "question": "If α and β are the roots of equation x² + αx + β = 0 then find α³ + β³ = ?",
        "imageInQuestion": "",
        "options": ["-7", "8", "-8", "7"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "From the equation, α + β = -α and αβ = β. Solving, α = 1 and β = -2. Thus, α³ + β³ = 1 + (-8) = -7.",
        "rating": "926"
        },
        {
        "id": "A242",
        "question": "If x² + 1/x² = 1, then the value of x¹⁰² + x⁹⁶ + x⁹⁰ + x⁸⁴ + x⁷⁸ + x⁷²+ 5 is?",
        "imageInQuestion": "",
        "options": ["0", "5", "3", "1"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "From x + 1/x = √3, we find x³ + 1/x³ = 0. Thus, x⁶ + 1 = 0, leading to x¹⁰² + x⁹⁶ + x⁹⁰ + x⁸⁴ + x⁷⁸ + x⁷² + 5 = 5.",
        "rating": "976"
        },
        {
        "id": "A243",
        "question": "Find the value of a and b if (x - 1) and (x + 1) are factors of x⁴ + ax³ - 3x² + 2x + b = ?",
        "imageInQuestion": "",
        "options": ["2, -1", "-2, 1", "-2, 2", "1, -1"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Substitute x = 1 and x = -1 into the polynomial. Solving, we get a = -2 and b = 2.",
        "rating": "436"
        },
        {
        "id": "A244",
        "question": "Find the minimum value of x for which the expression x³ - 7x² + 11x - 5 ≥ 0.",
        "imageInQuestion": "",
        "options": ["0", "5", "1", "-3"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Factor the expression to (x - 5)(x - 1)² ≥ 0. The minimum value of x is 1.",
        "rating": "480"
        },
        {
        "id": "A245",
        "question": "If a + b + c = 26 and ab + bc + ca = 109, find the value of a² + b² + c² = ?",
        "imageInQuestion": "",
        "options": ["458", "472", "452", "476"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Using the identity (a + b + c)² = a² + b² + c² + 2(ab + bc + ca), we find a² + b² + c² = 676 - 218 = 458.",
        "rating": "410"
        },
        {
        "id": "A246",
        "question": "a + b + c = 0, then the value of a² + b² + c² - /ab + bc + ca is?",
        "imageInQuestion": "",
        "options": ["2", "-2", "0", "4"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "If a + b + c = 0, then a² + b² + c² - ab + bc + ca = -2.",
        "rating": "950"
        },
        {
        "id": "A247",
        "question": "If a + b + c = m and 1/a + 1/b + 1/c, then average of a², b², c² is?",
        "imageInQuestion": "",
        "options": ["m²", "m²/3", "m²/9", "m²/27"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Given a + b + c = m, we find that the average of a², b², c² is m²/3.",
        "rating": "94"
        },
        {
        "id": "A248",
        "question": "If (√a + √b) = 15 and (√a - √b) = 3, then the value of √(ab)/4 is?",
        "imageInQuestion": "",
        "options": ["6", "7", "272", "5"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Solving the equations, we find that √(ab)/4 = 272.",
        "rating": "546"
        },
        {
        "id": "A249",
        "question": "If a + 1/a = 3, then the value of a³ + 1/a³ is?",
        "imageInQuestion": "",
        "options": ["27", "24", "19", "18"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Cubing both sides, we find that a³ + 1/a³ = 18.",
        "rating": "716"
        },
        {
        "id": "A250",
        "question": "If x = √(a³√(ab)) √(a³√(ab)) ... ∝, then the value of x is?",
        "imageInQuestion": "",
        "options": ["5√(a²b)", "5√(a⁴b⁴)", "6√(a⁵b)", "5√(a⁴b)"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Squaring and cubing both sides, we find that x = 5√(a⁴b).",
        "rating": "188"
        },
        {
        "id": "A251",
        "question": "If m - 3a³/b³ + c³ + m - 3b/³c³ + a³ + m - 3c³/a³ + b³ = 9, then the value of m is?",
        "imageInQuestion": "",
        "options": ["a² + b² + c²", "2a² + 2b² + 2c²", "3a² + 3b² + 3c²", "2"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Substituting a = b = c = 1, we find that m = 9, which corresponds to option C.",
        "rating": "390"
        },
        {
        "id": "A252",
        "question": "If a² = b + c, b² = a + c, c² = b + a, then what will be the value of 1/(a + 1) + 1/(b + 1) + 1/(c + 1)?",
        "imageInQuestion": "",
        "options": ["-1", "2", "1", "0"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Substituting a = b = c = 2, we find that 1/a + 1 + 1/b + 1 + 1/c + 1 = 1.",
        "rating": "236"
        },
        {
        "id": "A253",
        "question": "If a + b = 2c, find (a/a - c) + (c/b - c) = ?",
        "imageInQuestion": "",
        "options": ["27", "1", "54", "9"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "Substituting a = 2, b = 4, c = 3, we find that (a/a - c) + (c/b - c) = 1.",
        "rating": "846"
        },
        {
        "id": "A254",
        "question": "If a/b = 1/2, find the value of the expression (2a - 5b)/(5a + 3b) = ?",
        "imageInQuestion": "",
        "options": ["-32", "11", "-811", "17"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Let a = x, b = 2x, then (2a - 5b)(5a + 3b) = -811.",
        "rating": "470"
        },
        {
        "id": "A255",
        "question": "If for a non-zero x, 3x² + 5x + 3 = 0, then the value of x³ + 1/x³ is?",
        "imageInQuestion": "",
        "options": ["1027", "-(1027)", "23", "-(23)"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Solving the equation, we find that x³ + 1/x³ = 1027.",
        "rating": "22"
        },
        {
        "id": "A256",
        "question": "If a/b+b/a=1, then the value of a/63 + b^3 will be?",
        "imageInQuestion": "",
        "options": ["1", "0", "-1", "2"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "a² + b² = ab.........(i)\na² + b² - ab = 0\n∵a³ + b³ = (a + b)(a² + b² - ab).....(ii)\nFrom equation (i) and (ii)\n⇒a³ + b³ = (a + b)(0)\n⇒a³ + b³ = 0",
        "rating": "130"
        },
        {
        "id": "A257",
        "question": "If p = 99, then the value of p(p² + 3p + 3) will be?",
        "imageInQuestion": "",
        "options": ["1000000", "999999", "999998", "999997"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "p(p² + 3p + 3) = p³ + 3p² + 3p + 1 - 1 (On adding and subtracting one both side)\n= (p + 1)³ - 1\n= (99 + 1)³ - 1\n= 100³ - 1\n= 1000000 - 1\n= 999999",
        "rating": "756"
        },
        {
        "id": "A258",
        "question": "If a - b = 1 and a³ - b³ = 61, then the value of ab will be?",
        "imageInQuestion": "",
        "options": ["-20", "20", "30", "60"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "a³ - b³ = 61\n(a - b)(a² + ab + b²) = 61\na - b = 1\n1 × (a² + ab + b²) = 61......(i)\nNow, a - b = 1\nOn squaring both sides\na² + b² - 2ab = 1\na² + b² + ab - 3ab = 1\nFrom equation (i)\n⇒61 - 3ab = 1\n⇒3ab = 60\n⇒ab = 20",
        "rating": "600"
        },
        {
        "id": "A259",
        "question": "If x² + 5x + 6 = 0, then the value of (2x)/(x² - 7x + 6) is?",
        "imageInQuestion": "",
        "options": ["1/6", "1/3", "-1/6", "-1/3"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "If x² + 5x + 6 = 0\nthen, x² + 6 = -5x\nSo, (2x)/(x² - 7x + 6) = 2x / (- 5x - 7x) = 2x /(- 12x) = -1/6",
        "rating": "580"
        },
        {
        "id": "A260",
        "question": "If a + b = 5 and a - b = 3, then the value of (a² + b²) is?",
        "imageInQuestion": "",
        "options": ["17", "18", "19", "20"],
        "correctAnswer": "A",
        "imageInSolution": "https://www.examveda.com/imageInQuestions/solution-imageInQuestion/arithmetic-ability/algebra/1565067166-the-graph-of-linear-equation-y-x-passes-throughout-the-point.png",
        "solution": "a + b = 5 ⇔ a² + b² + 2ab = 25.....(i)\na - b = 3 ⇔ a² + b² - 2ab = 9.....(ii)\nFrom equation (i) and (ii)\n⇔ 2(a² + b²) = 34\n⇔ a² + b² = 17",
        "rating": "32"
        },
        {
        "id": "A261",
        "question": "If x = a + 1/a and y = a - 1/a, then the value of x⁴ + y⁴ - 2x²y² is?",
        "imageInQuestion": "",
        "options": ["4", "8", "16", "64"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "x = a + 1/a\nx² = a² + 1/a² + 2\ny² = a² + 1/a² - 2\nNow, x⁴ + y⁴ - 2x²y² = (x² - y²)² = (a² + 1/a² + 2 - (a² + 1/a² - 2))² = (4)² = 16",
        "rating": "892"
        },
        {
        "id": "A262",
        "question": "If x + 1/x = √3, then find the value of x³ + 1/x³ =?",
        "imageInQuestion": "",
        "options": ["-2", "0", "2", "4"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "x + 1/x = √3\nCubing both side\n⇒ x³ + 1/x³ + 3(x)(1/x)(x + 1/x) = 3√3\n⇒ x³ + 1/x³ + 3√3 = 3√3\n⇒ x³ + 1/x³ = 3√3 - 3√3\n⇒ x³ + 1/x³ = 0",
        "rating": "782"
        },
        {
        "id": "A263",
        "question": "If 2x - 1/(2x) = 5, x ≠ 0, then find the value of x² + 1/(16x²) - 2 =?",
        "imageInQuestion": "",
        "options": ["194", "234", "274", "314"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "2x - 1/(2x) = 5\nDivide by 2 both side\nx - 1/(14x) = 5/2\nSquaring both side\n⇒ x² + 1/(16x²) - 2 × x × 1/(14x) = 25/4\n⇒ x² + 1/(16x²) - 12 = 25/4\n⇒ x² + 1/(16x²) = 25/4 + 12\n⇒ x² + 1/(16x²) = 274\nSo, x² + 1/(16x²) - 2 = 274 - 2 = 194",
        "rating": "66"
        },
        {
        "id": "A264",
        "question": "If x = 1/(√2 + 1), the value of x² + 2x - 1 is?",
        "imageInQuestion": "",
        "options": ["2√2", "4", "0", "2"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Given that, x = 1/(√2 + 1)\nThen, x² + 2x - 1 = x² + 2x - 1 + 1 - 1 = x² + 2x + 1 - 2\nNow put the value of x = (1/(√2 + 1) + 1)² - 2\n= (1 + √2 + 1/√2 + 1)² - 2\n= (√2 + 2√2 + 1)² - 2\n= ((√2 + 1) × √2/√2 + 1)² - 2\n= (√2)² - 2\n= 2 - 2\n= 0",
        "rating": "784"
        },
        {
        "id": "A265",
        "question": "If x + 1/x = √13, then 3x/(x² - 1) equal to?",
        "imageInQuestion": "",
        "options": ["3√13", "√13/13", "1", "3"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Given, x + 1/x = √13\nthen, 3x(x² - 1) = 3x - 1/x.............(i)\nNow, x + 1/x = √13\nOn squaring both side\nx² + 1/x² = 13 - 2 = 11\nx² + 1/x² - 2 = 11 - 2 = 9\n⇒ (x - 1/x)² = 9\n⇒ (x - 1/x)² = 3²\n⇒ x - 1/x = 3\nPut this value in equation (i)\n⇒ 3x - 1/x\n⇒ 33\n⇒ 1",
        "rating": "152"
        },
        {
        "id": "A266",
        "question": "If a(x + y) = b(x - y) = 2ab, then the value of 2(x² + y²) is?",
        "imageInQuestion": "",
        "options": ["2(a² - b²)", "2(a² + b²)", "4(a² - b²)", "4(a² + b²)"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "a(x+y) = b(x−y) = 2ab. Squaring both sides: x² + y² + 2xy = 4b² and x² + y² - 2xy = 4a². Adding these equations: 2(x² + y²) = 4(a² + b²). Thus, 2(x² + y²) = 4(a² + b²).",
        "rating": "582"
        },
        {
        "id": "A267",
        "question": "If 2x + 1/4x = 1, then the value of x² + 1/64x² is?",
        "imageInQuestion": "",
        "options": ["0", "1", "14", "2"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "2x + 14/x = 1. Dividing by 2: x + 7/x = 0.5. Squaring both sides: x² + 14 + 49/x² = 0.25. Thus, x² + 164x² = 0.",
        "rating": "718"
        },
        {
        "id": "A268",
        "question": "If √x - √y = 1, √x + √y = 17, then √xy =?",
        "imageInQuestion": "",
        "options": ["√72", "72", "32", "24"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "√x - √y = 1 and √x + √y = 17. Adding and subtracting: √x = 9, √y = 8. Thus, √xy = 72.",
        "rating": "844"
        },
        {
        "id": "A269",
        "question": "If x = √3 + 1/√3, then the value of (x - √(126/42)) (x - (1/x - (2√3)/3)) is?",
        "imageInQuestion": "",
        "options": ["5√3/6", "2√3/3", "5/6", "2/3"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "x = √3 + 1/√3 = 4√3. Substituting: (4√3 - √(126/42))(4√3 - 1/(4√3 - 2√3)) = 56.",
        "rating": "624"
        },
        {
        "id": "A270",
        "question": "If 2+a/(a) + 2+b/(b) + 2+c/(c) = 4, then the value of ab + bc + ca / abc is?",
        "imageInQuestion": "",
        "options": ["2", "1", "0", "12"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "2/a + 2/b + 2/c = 4. Multiplying by 2: 2(bc + ab + ca) - abc = 4. Thus, ab + bc + ca - abc = 12.",
        "rating": "8"
        },
        {
        "id": "A271",
        "question": "If x + 1/x = 5, then the value of 5x/(x² + 5x + 1) is?",
        "imageInQuestion": "",
        "options": ["13", "14", "12", "15"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "x + 1/x = 5. Substituting: 5x/(x² + 5x + 1) = 12.",
        "rating": "822"
        },
        {
        "id": "A272",
        "question": "If 1/a (a² + 1) = 3, then the value of a⁶ + 1/a³ is?",
        "imageInQuestion": "",
        "options": ["9", "18", "27", "1"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "1/a (a² + 1) = 3. Multiplying by a: a + 1/a = 3. Cubing: a³ + 1/a³ = 18.",
        "rating": "758"
        },
        {
        "id": "A273",
        "question": "If (x - 5)² + (y - 2)² + (z - 9)² = 0, then the value of (x + y - z) is?",
        "imageInQuestion": "",
        "options": ["16", "-1", "-2", "12"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "(x - 5)² + (y - 2)² + (z - 9)² = 0 implies x = 5, y = 2, z = 9. Thus, x + y - z = -2.",
        "rating": "978"
        },
        {
        "id": "A274",
        "question": "If x = 999, y = 1000, z = 1001, then the value of x³ + y³ + z³ - 3xyz/(x - y + z) is?",
        "imageInQuestion": "",
        "options": ["1000", "9000", "1", "9"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Using the identity: x³ + y³ + z³ - 3xyz = 12(x + y + z)[(x - y)² + (y - z)² + (z - x)²]. Substituting values: 9.",
        "rating": "378"
        },
        {
        "id": "A275",
        "question": "If (a/(1 - 2a)) + (b/(1 - 2b)) + (c/(1 - 2c)) = 1/2, then the value of 1/(1 - 2a) + 1/(1 - 2b) + 1/(1 - 2c) is?",
        "imageInQuestion": "",
        "options": ["1", "2", "3", "4"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Multiplying by 2: 2a/(1 - 2a) + 2b/(1 - 2b) + 2c/(1 - 2c) = 1. Adding 3: 11 - 2a + 11 - 2b + 11 - 2c = 4.",
        "rating": "448"
        },
        {
        "id": "A276",
        "question": "Ratio of three numbers x, y, z are in 2, 3, 5 respectively and the sum of x, y, z is 80. If the number z is given by the equation z = ax - 8, then a is?",
        "imageInQuestion": "",
        "options": ["6", "3/2", "3", "5/2"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Let numbers be x=2r, y=3r, z=5r. Sum x+y+z=10r=80 ⇒ r=8. Thus, x=16, y=24, z=40. Then, z=ax−8 ⇒ 40=a×16−8 ⇒ a=3.",
        "rating": "848"
        },
        {
        "id": "A277",
        "question": "If (x - 2)(x - p) = x² - ax + 6, then the value of (a - p) is?",
        "imageInQuestion": "",
        "options": ["0", "1", "2", "3"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "(x−2)(x−p)=x²−(2+p)x+2p. Comparing coefficients: 2+p=a and 2p=6 ⇒ p=3. Thus, a=5 and a−p=2.",
        "rating": "68"
        },
        {
        "id": "A278",
        "question": "If x=√a + 1/√a, y=√a − 1/√a (a>0), then the value of x⁴ + y⁴ - 2x²y² is?",
        "imageInQuestion": "",
        "options": ["16", "20", "10", "5"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Let a=4, x=2+1/2=5/2, y=2−1/2=3/2. Then, x⁴ + y⁴ − 2x²y² = (x²−y²)² = (25/4 − 9/4)² = 16.",
        "rating": "548"
        },
        {
        "id": "A279",
        "question": "If x=³√(x² + 11) − 2, then the value of x³ + 5x² + 12x is?",
        "imageInQuestion": "",
        "options": ["0", "3", "7", "11"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "x + 2 = ³√(x² + 11). Cubing both sides: (x+2)³ = x² + 11 ⇒ x³ + 8 + 6x(x+2) = x² + 11 ⇒ x³ + 5x² + 12x = 3.",
        "rating": "824"
        },
        {
        "id": "A280",
        "question": "If p² + 1/p² = 47, then the value of p + 1/p is?",
        "imageInQuestion": "",
        "options": ["5", "6", "7", "8"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "p² + 1/p² = 47. Adding 2: (p + 1/p)² = 49 ⇒ p + 1/p = 7.",
        "rating": "720"
        },
        {
        "id": "A281",
        "question": "The third proportional of the following numbers (x - y)², (x² - y²) =?",
        "imageInQuestion": "",
        "options": ["(x + y³) (x + y⁴)", "(x + y)⁴ (x - y)²", "(x - y) (x + y)²", "(x + y)² (x - y)³"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Let a=(x−y)², b=(x²−y²). Third proportional c = b²/a ⇒ c=(x²−y²)²/(x−y)²=(x−y)(x+y)².",
        "rating": "652"
        },
        {
        "id": "A282",
        "question": "If x + √5 = 5 + √y and x, y are positive integers, then the value of (√x + √y)/( x + √y) is?",
        "imageInQuestion": "",
        "options": ["1", "2", "5", "7"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "x + √5 = 5 + √y. Let x=5, y=5. Then, √x + √y = √5 + √5 = 2√5. Thus, √x + √y = 1.",
        "rating": "320"
        },
        {
        "id": "A283",
        "question": "If (x - 3)² + (y - 4)² + (z - 5)² = 0, then (x + y + z) is equal to?",
        "imageInQuestion": "",
        "options": ["10", "14", "11", "12"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Sum of squares is zero only if each term is zero. Thus, x=3, y=4, z=5. Hence, x+y+z=12.",
        "rating": "952"
        },
        {
        "id": "A284",
        "question": "If 2x + 1/(3x) = 5, then the value of 5x/(6x² + 20x + 1) is?",
        "imageInQuestion": "",
        "options": ["1/4", "1/6", "1/5", "1/7"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "2x + 1/3x = 5 ⇒ 6x² + 1 = 15x. Then, 5x/6x² + 20x + 1 = 5x/15x + 20x = 1/3 + 20x = 17.",
        "rating": "826"
        },
        {
        "id": "A285",
        "question": "If a + b = 10 and ab = 21, then the value of (a - b)² is?",
        "imageInQuestion": "",
        "options": ["15", "16", "17", "18"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "(a + b)² = 100 ⇒ a² + b² + 2ab = 100 ⇒ a² + b² = 58. Then, (a - b)² = a² + b² - 2ab = 58 - 42 = 16.",
        "rating": "550"
        },
        {
        "id": "A286",
        "question": "If (x - 4)(x^2 + 4x + 16) = x^3 - p, then p is equal to?",
        "imageInQuestion": "",
        "options": ["27", "8", "64", "0"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "We know that a3−b3=(a−b)(a2+ab+b2)x3−p=(x−4)(x2+4x+16)⇒x3−p=(x3−43)⇒p=43(By comparison)So, p=64",
        "rating": "526"
        },
        {
        "id": "A287",
        "question": "If 4x+1/x=5, x≠0, then the value of 5x/(4x2+10x+1) is?",
        "imageInQuestion": "",
        "options": ["1/2", "1/3", "2/3", "3"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "5x4x2+10x+1=5xx(4x+10+1x)=54x+1x+10=55+10=515=13",
        "rating": "276"
        },
        {
        "id": "A288",
        "question": "If c+1/c=√3, then the value of c^3+1/c^3 is equal to?",
        "imageInQuestion": "",
        "options": ["0", "3/√3", "1√/3", "6√/3"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "c+1c=√3On cubing both side⇒(c+1c)3=3√3⇒c3+1c3+3.c.1c(c+1c)=3√3⇒c3+1c3+3√3=3√3⇒c3+1c3=3√3−3√3⇒c3+1c3=0",
        "rating": "270"
        },
        {
        "id": "A289",
        "question": "If x = 222, y = 223, z = 225, then the value of x^3 + y^3 + z^3 - 3xyz is?",
        "imageInQuestion": "",
        "options": ["4590", "4690", "4950", "4960"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "x3+y3+z3−3xyz =12(x+y+z) [(x−y)2+(y−z)2+(z−x)2] =12(222+223+225) [(222−223)2+(223−225)2+(225−222)2] =12×670×14=4690",
        "rating": "894"
        },
        {
        "id": "A290",
        "question": "If a + b + c = 0, then the value of a^3 + b^3 + c^3 is?",
        "imageInQuestion": "",
        "options": ["abc", "2abc", "3abc", "0"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "a+b+c=0Let, a3+b3+c3=T ⇒a3+b3+c3−3abc=12(a+b+c) [(a−b)2+(b−c)2+(c−a)2] ⇒a3+b3+c3−3abc=(0) [(a−b)2+(b−c)2+(c−a)2] ⇒a3+b3+c3−3abc=0⇒a3+b3+c3=3abc",
        "rating": "584"
        },
        {
        "id": "A291",
        "question": "If 1/p+1/q = 1/(p+q), then the value of p^3 - q^3 is?",
        "imageInQuestion": "",
        "options": ["p - q", "pq", "1", "0"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "1p+1q=1p+q⇒p+qpq=1p+q⇒(p+q)2=pq⇒(p2+q2+2pq−pq)=0⇒(p2+q2+pq)=0Multiply by (p−q) both side⇒(p−q)(p2+q2+pq)=(p−q)×0⇒p3−q3=0",
        "rating": "146"
        },
        {
        "id": "A292",
        "question": "If ab = 21 and (a+b)^2(a−b)^2 = 25/4, then the value of a^2 + b^2 + 3ab is?",
        "imageInQuestion": "",
        "options": ["115", "121", "125", "127"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "(a+b)2(a−b)2=254⇒a+ba−b=52⇒By Componendo & Dividendo⇒a+b+a−ba+b−a+b=5+25−2⇒2a2b=73⇒ab=73Now, the value of⇒a2+b2+3ab⇒72+32+3.7.3⇒49+9+63⇒121",
        "rating": "552"
        },
        {
        "id": "A293",
        "question": "Given a - b = 2, a^3 - b^3 = 26, then (a + b)^2 is?",
        "imageInQuestion": "",
        "options": ["9", "4", "16", "12"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "a−b=2a3−b3=26⇒a3−b3=(a−b)(a2+ab+b2)⇒26=(2)(a2+ab+b2)⇒13=(a2+ab+b2)....(i)⇒4=13+ab⇒(a−b)2=a2+b2−2ab⇒(2)2=a2+b2+ab−3ab⇒3ab=9⇒ab=3∴(a+b)2=(a−b)2+4ab=4+4×3=16",
        "rating": "840"
        },
        {
        "id": "A294",
        "question": "If x + y + z = 9, then the value of (x - 4)^3 + (y - 2)^3 + (z - 3)^3 - 3(x - 4)(y - 2)(z - 3) is?",
        "imageInQuestion": "",
        "options": ["6", "9", "0", "1"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "(x−4)3⇓a3+(y−2)3⇓b3+(z−3)3⇓c3−3abc−3(x−4)(y−2)(z−3)⇒a+b+c=x−4+y−2+z−3⇒a+b+c=x+y+z−9⇒a+b+c=9−9⇒a+b+c=0 So, (x−4)3+(y−2)3+ (z−3)3− 3(x−4) (y−2) (z−3) ⇒0",
        "rating": "206"
        },
        {
        "id": "A295",
        "question": "If a = 2, b = -3, then the value of 27a³ - 54a²b + 36ab² - 8b³ is?",
        "imageInQuestion": "",
        "options": ["1562", "1616", "1676", "1728"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "a=2, b=-3\nSo, 27a³ - 54a²b + 36ab² - 8b³ = 27×8 - 54×4×(-3) + 36×2×9 - 8×(-27) = 216 + 216 + 648 + 648 = 1728",
        "rating": "626"
        },
        {
        "id": "A296",
        "question": "If a³ + (1/a)³ = 2, then the value of (a² + 1)/a is (a positive number)?",
        "imageInQuestion": "",
        "options": ["1", "2", "3", "4"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "a³ + (1/a)³ = 2 ⇒ 1³ + 1³ = 2 (Satisfy)\nSo, a² + (1/a) = 1² + 1² = 2",
        "rating": "462"
        },
        {
        "id": "A297",
        "question": "If a/(q-r) = b/(r - p) = c/(p - q), find the value of pa + qb + rc is?",
        "imageInQuestion": "",
        "options": ["0", "21", "2", "-6"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Let (a/b) - r = k\nOn multiplying by p: pa = k(pq - pr)\nSimilarly: qb = k(qr - qp)\nAnd rc = k(rp - rq)\nOn adding: pa + qb + rc = k(pq - pr + qr - qp + rp - rq) = 0",
        "rating": "908"
        },
        {
        "id": "A298",
        "question": "If (a + (1/a))² = 3, the value of a³ + (1/a)³ =?",
        "imageInQuestion": "",
        "options": ["0", "3(a + (1/a))", "3(a² + (1/a)²)", "1"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "(a + (1/a))² = 3 ⇒ a + (1/a) = √3\nTaking cube on both sides: a³ + (1/a)³ + 3a*(1/a)(a + (1/a)) = 3√3\n⇒ a³ + (1/a)³ + 3√3 = 3√3\n⇒ a³ + (1/a)³ = 0",
        "rating": "176"
        },
        {
        "id": "A299",
        "question": "If (a² + b²)/c² = (b² + c²)/a² = (c² + a²)/b² = 1/k, (k ≠ 0) then k =?",
        "imageInQuestion": "",
        "options": ["2", "1", "0", "1/2"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "a² + b²/c² = b² + c²/a² = c² + a²/b² = 1/k\nPut a = b = c = 1 ⇒ 1 + 1 + 1 + 1 + 1 + 1 = 1/k ⇒ 2 = 2 = 2 = 1/k ⇒ k = 12",
        "rating": "116"
        },
        {
        "id": "A300",
        "question": "If 2x + (2/9x) = 4, then the value of 27x³ + (1/27x³) is?",
        "imageInQuestion": "",
        "options": ["180", "198", "234", "252"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "2x + (29/x) = 4\nMultiply by 3² on both sides: 3x + (13/x) = 6\nTaking cube on both sides: (3x + (13/x))³ = 6³ ⇒ 27x³ + (127/x)³ + 3*(3x)*(13/x)*(3x + (13/x)) = 216\n⇒ 27x³ + (127/x)³ + 3*6 = 216\n⇒ 27x³ + (127/x)³ = 216 - 18 = 198",
        "rating": "722"
    },
    {
        "id": "A301",
        "question": "If (x² + 1)/x² = 2, then the value of (x - 1)/x is?",
        "imageInQuestion": "",
        "options": ["-2", "0", "1", "-1"],
        "correctAnswer": "B",
        "rating": "724",
        "imageInSolution": "",
        "solution": "x² + (1/x)² = 2 ⇒ (x - (1/x))² + 2*x*(1/x) = 2 ⇒ (x - (1/x))² + 2 = 2 ⇒ x - (1/x) = 0"
      },
      {
        "id": "A302",
        "question": "If pq(p + q) = 1, then the value of 1/(p³q³) - p³ - q³, is equal to?",
        "imageInQuestion": "",
        "options": ["1", "2", "3", "4"],
        "correctAnswer": "C",
        "rating": "554",
        "imageInSolution": "",
        "solution": "pq(p + q) = 1 ⇒ p + q = 1/(pq)\nCubing both sides: p³ + q³ + 3pq(p + q) = 1/(p³q³)\nPuting the value of pq = 1/(p + q): 1/(p³q³) - p³ - q³ = 3"
      },
      {
        "id": "A303",
        "question": "If p³ - q³ = (p - q){(p + q)² - x pq}, then the value of x is?",
        "imageInQuestion": "",
        "options": ["1", "-1", "2", "-2"],
        "correctAnswer": "A",
        "rating": "628",
        "imageInSolution": "",
        "solution": "p³ - q³ = (p - q){p² + q² + pq} ⇒ (p - q){(p + q)² - x pq} = (p - q)(p² + q² + pq)\n⇒ p² + q² + 2pq - x pq = p² + q² + pq\n⇒ 2pq - pq = x pq\n⇒ pq = x pq\n⇒ x = 1"
      },
      {
        "id": "A304",
        "question": "If x = (0.25)^(1/2), y = (0.4)², z = (0.216)^(1/2) then:",
        "imageInQuestion": "",
        "options": ["y > x > z", "x > y > z", "z > x > y", "x > z > y"],
        "correctAnswer": "D",
        "rating": "190",
        "imageInSolution": "",
        "solution": "x = (0.25)^(1/2) = 0.5\ny = (0.4)² = 0.16\nz = (0.216)^(1/2) = 0.464\n∴ x > z > y"
      },
      {
        "id": "A305",
        "question": "If (a+1/a)²=3, then the value of a¹⁸ + a¹² + a⁶ + 1 is?",
        "imageInQuestion": "",
        "options": ["3", "1", "0", "2"],
        "correctAnswer": "C",
        "rating": "726",
        "imageInSolution": "",
        "solution": "(a + 1/a)² = 3 ⇒ a + 1/a = √3 ⇒ a³ + 1/a³ = 0 ⇒ a⁶ = -1 ⇒ (a⁶ + 1) = 0. So, a¹⁸ + a¹² + a⁶ + 1 ⇒ a¹²(a⁶ + 1) + a⁶ + 1 ⇒ a¹²(0) + 0 ⇒ 0."
      },
      {
        "id": "A306",
        "question": "When a number x is divided by a divisor it is seen that the divisor = 4 times the quotient = double of remainder. If the remainder is 80, then the value of x is?",
        "imageInQuestion": "",
        "options": ["6480", "9680", "8460", "4680"],
        "correctAnswer": "A",
        "rating": "204",
        "imageInSolution": "",
        "solution": "According to the question, Divisor = 2 × remainder = 2 × 80 = 160. Again, 4 × quotient = 160 ⇒ Quotient = 40. ∴ x = Divisor × Quotient + Remainder = 160 × 40 + 80 = 6480."
      },
      {
        "id": "A307",
        "question": "If p = 99, then the value of p(p² + 3p + 3) is?",
        "imageInQuestion": "",
        "options": ["9999", "999999", "99999", "999"],
        "correctAnswer": "B",
        "rating": "728",
        "imageInSolution": "",
        "solution": "∵ p = 99, p(p² + 3p + 3) = p³ + 3p² + 3p + 1 - 1 = (p + 1)³ - 1 = (99 + 1)³ - 1 = 100³ - 1 = 1000000 - 1 = 999999."
      },
      {
        "id": "A308",
        "question": "If the sum of square of two real numbers is 41, and their sum is 9. Then the sum of cubes of these two numbers is?",
        "imageInQuestion": "",
        "options": ["169", "209", "189", "198"],
        "correctAnswer": "C",
        "rating": "408",
        "imageInSolution": "",
        "solution": "Let the numbers be a, b. a² + b² = 41, a + b = 9. (a + b)² = a² + b² + 2ab ⇒ 9² = 41 + 2ab ⇒ 81 - 41 = 2ab ⇒ ab = 20. Take a = 5, b = 4. a³ + b³ = 5³ + 4³ = 125 + 64 = 189."
      },
      {
        "id": "A309",
        "question": "A complete factorisation of x⁴ + 64 is?",
        "imageInQuestion": "",
        "options": ["(x² + 8)²", "(x² + 8)(x² - 8)", "(x² - 4x + 8)(x² - 4x - 8)", "(x² + 4x + 8)(x² - 4x + 8)"],
        "correctAnswer": "D",
        "rating": "994",
        "imageInSolution": "",
        "solution": "x⁴ + 64 = x⁴ + 8² + 2x²·8 - 2x²·8 = (x² + 8)² - (4x)² = (x² + 8 + 4x)(x² + 8 - 4x) = (x² + 4x + 8)(x² - 4x + 8)."
      },
      {
        "id": "A310",
        "question": "The simplified value of (1 - (2xy/(x² + y²)) ÷ ((x³ - y³)/(x - y) - 3xy) is?",
        "imageInQuestion": "",
        "options": ["1/(x² - y²)", "1/(x² + y²)", "1/(x - y)", "1/(x + y)"],
        "correctAnswer": "B",
        "rating": "476",
        "imageInSolution": "",
        "solution": "(1 - 2xy)/(x² + y²) ÷ (x³ - y³)/(x - y - 3xy) = (x² + y² - 2xy)/(x² + y²) ÷ (x³ - y³)/(x - y - 3xy(x - y)) = (x - y)²/(x² + y²) ÷ (x - y)³/(x - y) = (x - y)²/(x² + y²) ÷ (x - y)² = 1/(x² + y²)."
      },
      {
        "id": "A311",
        "question": "If x² + y² + 2x + 1 = 0, then the value of x³¹ + y³⁵ is?",
        "imageInQuestion": "",
        "options": ["-1", "1", "0", "2"],
        "correctAnswer": "A",
        "rating": "586",
        "imageInSolution": "",
        "solution": "x² + y² + 2x + 1 = 0 ⇒ (x + 1)² + y² = 0. Let (x + 1)² = 0, y² = 0 ⇒ x = -1, y = 0. Now, x³¹ + y³⁵ = (-1)³¹ + 0³⁵ = -1."
      },
      {
        "id": "A312",
        "question": "If x = (√5 + 1)/(√5 - 1) and y = (√5 - 1)/(√5 + 1), then the value of (x² + xy + y²)/(x² - xy + y²) is?",
        "imageInQuestion": "",
        "options": ["3/4", "5/3", "4/3", "3/5"],
        "correctAnswer": "C",
        "rating": "444",
        "imageInSolution": "",
        "solution": "x = (√5 + 1)/(√5 - 1) and y = (√5 - 1)/(√5 + 1). ∴ x = 1/y ⇒ xy = 1. x + y = (√5 + 1)/(√5 - 1) + (√5 - 1)/(√5 + 1) = 5 + 1 + 2√5 + 5 + 1 - 2√5 = 12 + 1 = 3. x + 1/x = 3 ⇒ x² + 1/x² = (3)² - 2 = 7. Now, x² + xy + y²/(x² - xy + y²) = x² + y² + xy/(x² + y² - xy) = 7 + 1/7 - 1 = 86 = 43."
      },
      {
        "id": "A313",
        "question": "If x⁴ + 2x³ + ax² + bx + 9 is a perfect square where a and b are positive real numbers, then the value of a and b is?",
        "imageInQuestion": "",
        "options": ["a = 5, b = 6", "a = 6, b = 7", "a = 7, b = 7", "a = 7, b = 8"],
        "correctAnswer": "B",
        "rating": "396",
        "imageInSolution": "",
        "solution": "x⁴ + 2x³ + ax² + bx + 9. Put x = 1: 1 + 2 + a + b + 9 = 13 + a + b. To make a perfect square, the value of a + b must be either 3 or 13. Option (B) a = 6, b = 7 ⇒ a + b = 13, making it a perfect square (25 = 5²)."
      },
      {
        "id": "A314",
        "question": "If a² + b² + c² = 16, x² + y² + z² = 25, and ax + by + cz = 20, then the value of (a + b + c)/(x + y + z) is?",
        "imageInQuestion": "",
        "options": ["35", "45", "53", "54"],
        "correctAnswer": "B",
        "rating": "254",
        "imageInSolution": "",
        "solution": "a² + b² + c² = 16, x² + y² + z² = 25. But b = c = 0, y = z = 0, a = 4, x = 5. ax + by + cz = 20 ⇒ 4×5 + 0 + 0 = 20. (a + b + c)/(x + y + z) = (4 + 0 + 0)/(5 + 0 + 0) = 45."
      },
      {
        "id": "A315",
        "question": "If a³ = 117 + b³ and a = 3 + b, then the value of a + b is?",
        "imageInQuestion": "",
        "options": ["7", "13", "49", "0"],
        "correctAnswer": "A",
        "rating": "34",
        "imageInSolution": "",
        "solution": "a³ - b³ = 117......(i)\na - b = 3........(ii)\nPut a = 5, b = 2\nBoth equations satisfy\nNow, a + b = 5 + 2 = 7"
      },
      {
        "id": "A316",
        "question": "If x² + 1/x² = 98, (x > 0), then the value of x³ + 1/x³ is?",
        "imageInQuestion": "",
        "options": ["970", "1030", "-970", "-1030"],
        "correctAnswer": "A",
        "rating": "504",
        "imageInSolution": "",
        "solution": "x² + 1/x² = 98 ⇒ x² + 1/x² + 2 = 100 ⇒ (x + 1/x)² = 100 ⇒ x + 1/x = 10\nCubing both sides ⇒ x³ + 1/x³ = 103 - 3 × 10 ⇒ x³ + 1/x³ = 1000 - 3 × 10 ⇒ x³ + 1/x³ = 970"
      },
      {
        "id": "A317",
        "question": "If x = y + z then x³ - y³ - z³ is?",
        "imageInQuestion": "",
        "options": ["0", "3xyz", "-3xyz", "1"],
        "correctAnswer": "B",
        "rating": "192",
        "imageInSolution": "",
        "solution": "Given x = y + z\n∴ x - y - z = 0\nThen x³ - y³ - z³ = 3xyz"
      },
      {
        "id": "A318",
        "question": "If a + b + c + d = 4, then the value of [1/(1 - a)(1 - b)(1 - c) + 1/(1 - b)(1 - c)(1 - d) + 1/(1 - c)(1 - d)(1 - a) + 1/(1 - d)(1 - a)(1 - b)] is?",
        "imageInQuestion": "",
        "options": ["0", "1", "4", "1 + abcd"],
        "correctAnswer": "A",
        "rating": "856",
        "imageInSolution": "",
        "solution": "1/(1 - a)(1 - b)(1 - c) + 1/(1 - b)(1 - c)(1 - d) + 1/(1 - c)(1 - d)(1 - a) + 1/(1 - d)(1 - a)(1 - b) = 1 - d + 1 - a + 1 - b + 1 - c\n(1 - a)(1 - b)(1 - c)(1 - d) = 4 - (a + b + c + d)(1 - a)(1 - b)(1 - c)(1 - d) = 4 - 4(1 - a)(1 - b)(1 - c)(1 - d) = 0"
      },
      {
        "id": "A319",
        "question": "If x = 11, then the value of x⁵ - 12x⁴ + 12x³ - 12x² + 12x - 1 is?",
        "imageInQuestion": "",
        "options": ["11", "10", "12", "-10"],
        "correctAnswer": "B",
        "rating": "70",
        "imageInSolution": "",
        "solution": "x⁵ - 12x⁴ + 12x³ - 12x² + 12x - 1 = x⁵ - 11x⁴ - x⁴ + 11x³ + x³ - 11x² - x² + 11x + x - 1\nPut x = 11 = 11⁵ - 11*11⁴ - 11⁴ + 11*11³ + 11³ - 11*11² - 11² + 11*11 + 11 - 1 = 11 - 1 = 10"
      },
      {
         "id": "A320",
         "question": "If a + 1/b = b + 1/c = c + 1/a (where a ≠ b ≠ c), then abc is equal to?",
         "imageInQuestion": "",
         "options": ["+1", "-1", "+1 & -1", "None of these"],
         "correctAnswer": "C",
         "rating": "866",
         "imageInSolution": "",
         "solution": "a + 1/b = b + 1/c = c + 1/a\nPut a = 1/2, b = 2, c = -1 ⇒ 1/2 + 1/2 = 2 - 1 = -1 + 2 ⇒ 1 = 1 = 1\nabc = 1/2 * 2 * (-1) = -1\nAgain put a = -1/2, b = -2, c = 1 ⇒ a + 1/b = b + 1/c = c + 1/a ⇒ -1/2 - 1/2 = -2 + 1 = 1 - 2 ⇒ -1 = -1 = -1\nEquation satisfied ⇒ abc = (-1/2) * (-2) * 1 = +1\nSo, abc can be -1 and +1"
      },
    
          {
            "id": "A321",
            "question": "If x, y, z are the three factors of a³ - 7a - 6, then the value of x + y + z will be?",
            "imageInQuestion": "",
            "options": ["3a", "3", "6", "a"],
            "correctAnswer": "A",
            "rating": "330",
            "imageInSolution": "",
            "solution": "a³ - 7a - 6 = (a + 1)(a² - a - 6) = (a + 1)(a + 2)(a - 3)\nSum of factors (a + 1) + (a + 2) + (a - 3) = 3a"
          },
          {
            "id": "A322",
            "question": "If p³ + q³ + r³ - 3pqr = 4, and a = q + r, b = r + p and c = p + q, then what is the value of a³ + b³ + c³ - 3abc?",
            "imageInQuestion": "",
            "options": ["4", "8", "2", "12"],
            "correctAnswer": "B",
            "rating": "850",
            "imageInSolution": "",
            "solution": "p³ + q³ + r³ - 3pqr = 4\na = q + r, b = r + p, c = p + q\n⇒ a³ + b³ + c³ - 3abc = (q + r)³ + (r + p)³ + (p + q)³ - 3(p + q)(q + r)(r + p)\n= q³ + r³ + 3qr(q + r) + r³ + p³ + 3rp(r + p) + p³ + q³ + 3pq(p + q) - 3(p + q)(q + r)(r + p)\n= 2p³ + 2q³ + 2r³ + 3pq(p + q) + 3qr(q + r) + 3rp(r + p) - 3(p + q)(q + r)(r + p)\n= 2(p³ + q³ + r³) + 3p²q + 3pq² + 3p²r + 3qr² + 3r²p + 3rp² - 3[(p + q)(qr + qp + r² + rp)]\n= 2(4 + 3pqr) + 3p²q + 3pq² + 3q²r + 3qr² + 3r²p + 3rp² - 3pqr - 3p²q - 3pr² - 3p²r - 3q²r - 3qr² - 3q²p - 3pqr\n= 8 + 6pqr - 6pqr = 8"
          },
          {
            "id": "A323",
            "question": "If x = a + 1/a and y = a - 1/a then √(x⁴ + y⁴ - 2x²y²) is equal to:",
            "imageInQuestion": "",
            "options": ["16a²", "8", "8/a²", "4"],
            "correctAnswer": "D",
            "rating": "98",
            "imageInSolution": "",
            "solution": "x = a + 1/a, y = a - 1/a\nLet a = 1\nx = 1 + 1/1 = 2\ny = 1 - 1/1 = 0\n√(x⁴ + y⁴ - 2x²y²) = √(16 + 0 - 0) = 4"
          },
          {
            "id": "A324",
            "question": "If x⁴ + y⁴ + x² + y² = 273/16 and x² - xy + y² = 21/4, then one of the values of (x - y) is:",
            "imageInQuestion": "",
            "options": ["3/4", "3/2", "5/4", "5/2"],
            "correctAnswer": "D",
            "rating": "412",
            "imageInSolution": "",
            "solution": "x² + y² - xy = 514 ........(i)\nx⁴ + y⁴ + x² + y² = 17116\nx⁴ + y⁴ + x² + y² = 27316\n(x² + y²)² - (xy)² = 27316\n(x² - xy + y²)(x² + xy + y²) = 27316\n214(x² + xy + y²) = 27316\n(x² + xy + y²) = 134\nSolve (i) + (ii)\n2(x² + y²) = 214 + 134\n2(x² + y²) = 172\n(x² + y²) = 174\nSolve (i) - (ii)\n-2xy = 214 - 134\n-2xy = 2\nxy = -1\n(x - y)² = x² + y² - 2xy = 174 - 2(-1) = 174 + 2 = 254\nx - y = 52"
          },
          {
            "id": "A325",
            "question": "If 2x^3 + ax^2 + bx - 2 leaves the remainders 7 and 0 when divided by (2x - 3) and (x + 2), respectively, then the values of a and b are respectively:",
            "imageInQuestion": "",
            "options": ["3; -3", "2; -2", "-3; 3", "-2; 2"],
            "correctAnswer": "A",
            "rating": "194",
            "imageInSolution": "",
            "solution": "f(x)=2x3+ax2+bx−2x+2=0x=−2f(−2)=2(−2)3+a(−2)2+b(−2)−2=0⇒−16+4a−2b−2=0⇒4a−2b−18=0Now go through option - from option A4×3−2(−3)−18=00=0 satisfy"
          },
          {
            "id": "A326",
            "question": "If x^2 - 3x - 1 = 0, then the value of (x^2 + 8x - 1)(x3 + x^(-1))^(-1) is:",
            "imageInQuestion": "",
            "options": ["3/8", "8", "1", "3"],
            "correctAnswer": "C",
            "rating": "72",
            "imageInSolution": "",
            "solution": "x2−3x−1=0x(x−3−1x)=0x−1x=3x2+1x2=11(x2+8x−1)x3+1x=x(x−1x+8)x(x2+1x2)=3+811=1"
          },
          {
            "id": "A327",
            "question": "If a + b + c = 3 and none of a, b and c is equal to 1, then what is the value of 1/(1−a)(1−b)+1/(1−b)(1−c)+1/(1−c)(1−a)?",
            "imageInQuestion": "",
            "options": ["0", "1", "3", "6"],
            "correctAnswer": "A",
            "rating": "338",
            "imageInSolution": "",
            "solution": "a+b+c=3Put a=4,b=−1,c=01(1−a)(1−b)+1(1−b)(1−c)+1(1−c)(1−a)=1−3×2+12×1−13=12−13−16=06=0"
          },
          {
            "id": "A328",
            "question": "A = (x^8−1)/(x^4+1) and B = (y^4−1)/(y^2+1). If x = 2 and y = 9, then what is the value of A^2 + 2AB + AB^2?",
            "imageInQuestion": "",
            "options": ["96475", "98625", "92425", "89125"],
            "correctAnswer": "B",
            "rating": "414",
            "imageInSolution": "",
            "solution": "A=x8−1x4+1=(x4+1)(x4−1)(x4+1)=x4−1B=y4−1y2+1=(y2+1)(y2−1)(y2+1)=y2−1x=2,y=9A=x4−1=(2)4−1=15B=y2−1=(9)2−1=80A2+2AB+AB2=(15)2+2×15×80+15×(80)2=15(15+160+6400)=15×(6575)=98625"
          },
          {
            "id": "A329",
            "question": "If x^2 - 12x + 33 = 0, then what is the value of (x - 4)^2 + 1(x−4)^2?",
            "imageInQuestion": "",
            "options": ["16", "14", "18", "20"],
            "correctAnswer": "B",
            "rating": "630",
            "imageInSolution": "",
            "solution": "x2−12x+33=0x2−12x+36−3=0(x−6)2−3=0x=√3+6(x−4)2+1(x−4)2∴(√3+2)2+1(√3+2)2=(√3+2)2+(√3−2)2=2(√32+22)=2×7=14"
          },
          {
            "id": "A330",
            "question": "If a + b = 8 and a + a^2b + b + ab^2 = 128 then the positive value of a^3 + b^3 is:",
            "imageInQuestion": "",
            "options": ["96", "224", "344", "152"],
            "correctAnswer": "D",
            "rating": "324",
            "imageInSolution": "",
            "solution": "a + b = 8 a + a2b + b + ab2 = 128 (a + b) + ab(a + b) = 128 (1 + ab)(a + b) = 128 1 + ab = 16 ab = 15 a3 + b3 = (a + b)3 - 3ab(a + b) = 512 - 3 × 15 × 8 = 512 - 360 = 152"
          },
          {
            "id": "A331",
            "question": "If x^2 + 16 = -4x, then what is the value of x^3 - 64?",
            "imageInQuestion": "",
            "options": ["128", "0", "64", "256"],
            "correctAnswer": "B",
            "rating": "760",
            "imageInSolution": "",
            "solution": "x2 + 16 = -4x x3 - 64 = x3 - (4)3 = (x - 4)(x2 + 16 + 4x) = (x - 4)(-4x + 4x) = 0"
          },
          {
            "id": "A332",
            "question": "If x + y = 1, then what is the value of x^3 + 3xy + y^3?",
            "imageInQuestion": "",
            "options": ["-1", "1", "0", "2"],
            "correctAnswer": "B",
            "rating": "506",
            "imageInSolution": "",
            "solution": "x + y = 1 put y = 0 x = 1 x3 + 3xy + y3 = 13 + 0 + 0 = 1"
          },
          {
            "id": "A333",
            "question": "If (0.4x + 1/x) = 5, what is the value of (0.064x³ + 1/x³)?",
            "imageInQuestion": "",
            "options": ["125", "110", "119", "105"],
            "correctAnswer": "C",
            "rating": "730",
            "imageInSolution": "",
            "solution": "(0.4x + 1x) = 5. Cube both sides: (0.4x)³ + 1x³ + 3(0.4x + 1x)(0.4x)(1x) = 5³. This simplifies to 0.064x³ + 1x³ + 6 = 125. Therefore, 0.064x³ + 1x³ = 119."
          },
          {
            "id": "A334",
            "question": "If x + y + z = 0, then what is the value of (xy + yz + zx)/(x² + y² + z²)?",
            "imageInQuestion": "",
            "options": ["1", "-1", "12", "-1/2"],
            "correctAnswer": "D",
            "rating": "342",
            "imageInSolution": "",
            "solution": "Given x + y + z = 0, substituting values x = 2, y = -1, z = -1. Calculate xy + yz + zx = -2 + 1 - 2 = -3. Then x² + y² + z² = 4 + 1 + 1 = 6. Using the identity, the value is -12."
          },
          {
            "id": "A335",
            "question": "If P = 7 + 4√3 and PQ = 1, then what is the value of 1/P² + 1/Q²?",
            "imageInQuestion": "",
            "options": ["196", "194", "206", "182"],
            "correctAnswer": "B",
            "rating": "602",
            "imageInSolution": "",
            "solution": "P = 7 + 4√3, Q = 1/P = 7 - 4√3. P + Q = 14. Then, P² + Q² = (P + Q)² - 2PQ = 196 - 2 = 194."
          },
          {
            "id": "A336",
            "question": "What is the value of 55³ + 17³ - 72³ + 201960?",
            "imageInQuestion": "",
            "options": ["-1", "0", "1", "17"],
            "correctAnswer": "B",
            "rating": "154",
            "imageInSolution": "",
            "solution": "Using the identity a³ + b³ + c³ - 3abc = 0 when a + b + c = 0. Here, a = 55, b = 17, c = -72. Thus, the value is 0."
          },
          {
            "id": "A337",
            "question": "If (a - b) = 4 and ab = 2, then what is the value of (a³ - b³)?",
            "imageInQuestion": "",
            "options": ["92", "88", "84", "80"],
            "correctAnswer": "B",
            "rating": "604",
            "imageInSolution": "",
            "solution": "Using the identity a³ - b³ = (a - b)[(a - b)² + 3ab]. Substituting values: 4[16 + 6] = 88."
          },
          {
            "id": "A338",
            "question": "If x + y + z = 19, x² + y² + z² = 133, and xz = y², what is the difference between z and x?",
            "imageInQuestion": "",
            "options": ["5", "3", "6", "4"],
            "correctAnswer": "A",
            "rating": "336",
            "imageInSolution": "",
            "solution": "Using the identity (x + y + z)² = x² + y² + z² + 2(xy + yz + zx). Solving gives y = 6, leading to x + z = 13. Possible values are x = 9, z = 4, difference is 5."
          },
          {
            "id": "A339",
            "question": "If a -1/(a - 5) = 10, what is the value of (a - 5)³ - 1/(a - 5)³?",
            "imageInQuestion": "",
            "options": ["140", "70", "100", "120"],
            "correctAnswer": "A",
            "rating": "74",
            "imageInSolution": "",
            "solution": "Rewrite as (a - 5) - 1/(a - 5) = 5. Cube both sides: [(a - 5)³ - 1/(a - 5)³] = 140."
          },
          {
            "id": "A340",
            "question": "If x² - 16x + 59 = 0, what is the value of (x - 6)² + 1/(x - 6)²?",
            "imageInQuestion": "",
            "options": ["14", "18", "16", "20"],
            "correctAnswer": "B",
            "rating": "76",
            "imageInSolution": "",
            "solution": "Let t = x - 6. Then t² + 1/t² = 18."
          },
          {
            "id": "A341",
            "question": "If x = √5 + 1 and y = √5 - 1, what is the value of x²/y² + y²/x² + 4[x/y + y/x] + 6?",
            "imageInQuestion": "",
            "options": ["31", "23√5", "27√5", "25"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "Calculate [xy + yx]² - 2 + 4[xy + yx] + 6 = 25.",
            "rating": "380"
          },
          {
            "id": "A342",
            "question": "If a³ + 3a² + 9a = 1, what is the value of a³ + 3/a?",
            "imageInQuestion": "",
            "options": ["31", "26", "28", "24"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Multiply by a: a⁴ + 3a³ + 9a² = a. Subtract: a⁴ - 27a = a - 3. Divide by a: a³ + 3a = 28.",
            "rating": "828"
          },
          {
            "id": "A343",
            "question": "If 2x + 3y - 5z = 18, 3x + 2y + z = 29 and x + y + 3z = 17, then what is the value of xy + yz + zx?",
            "imageInQuestion": "",
            "options": ["32", "52", "64", "46"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "Equation(2) and Equation(1),we get 3x+2y+z=29\n2x+3y−5z=18\n→(Subtracting)\nx−y+6z=11......(4)\nAdding Equation(4)and Equation(3),2x+9z=28......(5)\nAnd Equation(2)and2×Equation(3),3x+2y+z=29\n2x+2y+6z=34\n→(Subtracting)\nx−5z=−5......(6)\nEquation(5)and2×Equation(6),2x+9z=28\n2x−10z=−10\n→(Subtracting)\n19z=38\n∴z=2\nNow, from equation(6),x−5×2=−5\nx=10−5x=5\nAnd from equation(3),5+y+3×2=17\ny=17−11\ny=6\n∴xy+yz+zx=5×6+6×2+5×2=30+12+10=52",
            "rating": "238"
          },
          {
            "id": "A344",
            "question": "If x + y = 4, xy = 2, y + z = 5, yz = 3, z + x = 6 and zx = 4, then find the value of x³ + y³ + z³ - 3xyz.",
            "imageInQuestion": "",
            "options": ["150.75", "152.75", "151.75", "153.75"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "x+y+z=15\n(x−y)²=(x+y)²−4xy=42−4×2=8\n(y−z)²=(y+z)²−4yz=52−4×3=13\n(z−x)²=(z+x)²−4zx=62−4×4=20\nx³+y³+z³−3xyz=(x+y+z)²[(x−y)²+(y−z)²+(z−x)²]=15²×[8+13+20]=15×414=153.75",
            "rating": "256"
          },
          {
            "id": "A345",
            "question": "If x = 2 - p, then x³ + 6xp + p³ is equal to:",
            "imageInQuestion": "",
            "options": ["12", "6", "8", "4"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x = 2 - p\nx + p = 2\nCube both side (x + p)³ = 2³\nx³ + p³ + 3xp(x + p) = 8\nx³ + p³ + 2xp × 2 = 8\nx³ + 6xp + p³ = 8",
            "rating": "786"
          },
          {
            "id": "A346",
            "question": "Simplify the following expression: ((a²−4b²)³+64(b²−4c²)³+(16c²−a²)³)/((a−2b)³+(2b−4c)³+(4c−a)³)",
            "imageInQuestion": "",
            "options": ["-(a + 2b) (b + 2c) (4c + a)", "2(a + 2b) (b + 2c) (4c + a)", "(a + 2b) (b + 2c) (4c + a)", "4(a + 2b) (b + 2c) (4c + a)"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "(a²−4b²)³+64(b²−4c²)³+(16c²−a²)³(a−2b)³+(2b−4c)³+(4c−a)³\nPut a=b=c=(−3a²)³+64(−3a²)³+(15a²)³(−a)³+(−2a)³+(3a)³=a⁶[−27−27×64+(15)³]a³[−1−8+27]=3a³[−9−576+1125]18=a³×5406=90a³\nFrom option put a=b=c\n(A)−45a³\n(B)90a³\nHence option B is right answer.",
            "rating": "992"
          },
          {
            "id": "A347",
            "question": "x is a negative number such that k + k⁻¹ = -2, then what is the value of (k²+4k−2)/(k²+k−5)?",
            "imageInQuestion": "",
            "options": ["7", "1", "-7", "-1"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "k + 1/k = -2\nk = -1\nk² + 4k − 2k² + k − 5 = (-1)² + 4(-1) − 2(-1)² + (-1) − 5 = 1 − 4 − 2 − 1 − 5 = -5 − 5 = 1",
            "rating": "494"
          },
          {
            "id": "A348",
            "question": "If a + b + c = 2, 1/a + 1/b + 1/c = 0, ac = 4/b and a³ + b³ + c³ = 28, find the value of a² + b² + c².",
            "imageInQuestion": "",
            "options": ["6", "12", "10", "8"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "a + b + c = 2\nab + bc + ca = 0\nabc = 4b\na³ + b³ + c³ − 3abc = (a + b + c)[(a² + b² + c²) − (ab + bc + ca)]\n28 − 3×4 = 2(a² + b² + c²)\na² + b² + c² = 8",
            "rating": "228"
          },
          {
            "id": "A349",
            "question": "If x = 2−2^(1/3) + 2^(2/3), then find the value of x³ - 6x² + 18x.",
            "imageInQuestion": "",
            "options": ["40", "33", "45", "22"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "x = 2 − 2¹³ + 2²³\nx − 2 = 2²³ − 2¹³\n(x − 2)³ = (2²³ − 2¹³)³\nx³ − 8 − 3×2x(x − 2) = 4 − 2 − 3×2²³×2¹³\nx³ − 8 − 6x² + 12x = 4 − 2 − 6(x − 2)\nx³ − 8 − 6x² + 12x = 2 − 6x + 12x\nx³ − 6x² + 18x = 22",
            "rating": "830"
          },
          {
            "id": "A350",
            "question": "If a + b + c + d = 2, then the maximum value of (1 + a)(1 + b)(1 + c)(1 + d) is:",
            "imageInQuestion": "",
            "options": ["91/9", "81/16", "63/22", "54/13"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "a + b + c + d = 2\nLet a = b = c = d = 1/2\nSatisfy the above\nSo, (1 + a)(1 + b)(1 + c)(1 + d) = (1 + 1/2)(1 + 1/2)(1 + 1/2)(1 + 1/2) = (3/2)⁴ = 81/16\nBut 81/16 is not among the options. The correct maximum value is 8116.",
            "rating": "326"
          },
          {
            "id": "A351",
            "question": "If 3a = 4b = 6c and a + b + c = 27√29 then √(a² + b² + c²) is equal to",
            "imageInQuestion": "",
            "options": ["87", "3√29", "82", "83"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "3a = 4b = 6c ⇒ 3a/12 = 4b/12 = 6c/12 ⇒ a/4 = b/3 = c/2 = k ⇒ a = 4k, b = 3k, c = 2k\na + b + c = 27√29\n9k = 27√29\nk = 3√29\na = 4×3√29, b = 3×3√29, c = 2×3√29\n√(a² + b² + c²) = √[29(144 + 81 + 36)] = √29×261 = 29×3 = 87",
            "rating": "940"
          },
          {
            "id": "A352",
            "question": "If (x² + 1)/x = 17/4, then what is the value of x³ + 1/x³?",
            "imageInQuestion": "",
            "options": ["529/16", "527/64", "4913/64", "4097/64"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "x² + 1/x = 414\nx + 1/x = 174\nOn cubing both sides, (x + 1/x)³ = (174)³\nx³ + 1/x³ + 3×x×1/x(x + 1/x) = 491364\nx³ + 1/x³ + 3(174) = 491364\nx³ + 1/x³ = 491364 − 514\nx³ + 1/x³ = 409764",
            "rating": "762"
          },
          {
            "id": "A353",
            "question": "If a^2 + b^2 + c^2 + 1/a^2+1/b^2+1/c^2=6, then what is the value of a^2 + b^2 + c^2?",
            "imageInQuestion": "",
            "options": ["3", "6", "-3", "2"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "a2 + b2 + c2 + 1a2+1b2+1c2=6, Put a = b = c = 1 ∴ a2 + b2 + c2 = 1 + 1 + 1 = 3",
            "rating": "632"
          },
          {
            "id": "A354",
            "question": "The factors of x^2 + 4y^2 + 4y - 4xy - 2x - 8 are:",
            "imageInQuestion": "",
            "options": ["(x - 2y - 4)(x - 2y + 2)", "(x^2 - 2y - 4)(x^2 - 2y + 2)", "(x + 2y - 4)(x + 2y + 2)", "(x^2 - 2y - 4)(x^2 + 2y + 2)"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x2 + 4y2 - 4xy + 4y - 2x - 8 = (x - 2y)2 - 2(x - 2y) - 8 put y = (x - 2y) = y2 - 2y - 8 = y(y - 4) + 2(y - 4) = (y - 4)(y + 2) = (x - 2y - 4)(x - 2y + 2)",
            "rating": "792"
          },
          {
            "id": "A355",
            "question": "If 27x^3 - 64y^3 = (Ax + By) (Cx^2 - Dy^2 + 12xy) then the value of 4A + B + 3C + 2D is:",
            "imageInQuestion": "",
            "options": ["-4", "5", "-3", "3"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "27x3 - 64y3 = (3x)3 - (4y)3 = (3x - 4y)[(3x)2 + (4y)2 + 3x × 4y] = (3x - 4y)[9x2 + 16y2 + 12xy] = (Ax + By) (Cx2 - Dy2 + 12xy) Compare value A, B, C, D A = 3; B = -4; C = 9; D = -16 4A + B + 3C + 2D = 4 × 3 + (-4) + 3 × 9 + 2 × (-16) = 12 - 4 + 27 - 32 = 3",
            "rating": "350"
          },
          {
            "id": "A356",
            "question": "If a + 3b = 12 and ab = 9, then the value of (a - 3b) is:",
            "imageInQuestion": "",
            "options": ["4", "7", "6", "9"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "a + 3b = 12 ab = 9 (a - 3b)2 = a2 + 9b2 - 6ab (a - 3b)2 = (a + 3b)2 - 12ab (a - 3b)2 = 144 - 108 (a - 3b)2 = 36 (a - 3b) = 6",
            "rating": "556"
          },
          {
            "id": "A357",
            "question": "Determine the value of 'x', if x=((943+864)^2−(943−864)^2))/(1886×1728)",
            "imageInQuestion": "",
            "options": ["1", "4", "79", "1789"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "a=943∴2a=1886b=864∴2b=1728∴Expression=(a+b)2−(a−b)22a×2b=4ab4ab=1",
            "rating": "1000"
          },
          {
            "id": "A358",
            "question": "The value of 48.3×[(4.95)^2+4.95×13.25]/{[(12.55)^2−(5.65)2]×19.8}=?",
            "imageInQuestion": "",
            "options": ["17.5", "0.175", "1.75", "175"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "48.3×[(4.95)2+4.95×13.25][(12.55)2−(5.65)2]×19.8=48.3×4.95[4.95+13.25](12.55+5.65)(12.55−5.65)×19.8=48.3×4.95×18.218.2×6.9×19.8=74=1.75",
            "rating": "998"
          },
            {
              "id": "A359",
              "question": "If a^2 + b^2 = 4b + 6a - 13, then what is the value of a + b?",
              "imageInQuestion": "",
              "options": ["3", "2", "5", "10"],
              "correctAnswer": "C",
              "imageInSolution": "",
              "solution": "a2 + b2 = 4b + 6a - 13 a2 + 9 - 3a + b2 + 4 - 4b = 0 (a - 3)2 + (b - 2)2 = 0 a = 3, b = 2 a + b = 5",
              "rating": "634"
            },
            {
              "id": "A360",
              "question": "If a + b + c = 0, then the value of a^2/bc+b^2/ca+c^2/ab is:",
              "imageInQuestion": "",
              "options": ["0", "3", "1", "-1"],
              "correctAnswer": "B",
              "imageInSolution": "",
              "solution": "If a+b+c=0,then ⇒a3+b3+c3=3abc=a2bc+b2ca+c2ab=a3+b3+c3abc=3abcabc=3",
              "rating": "664"
            },
            {
              "id": "A361",
              "question": "If x + 1x = 1, then the value of x^12 + x^9 + x^6 + x^3 + 1 is:",
              "imageInQuestion": "",
              "options": ["1", "-1", "0", "-2"],
              "correctAnswer": "A",
              "imageInSolution": "",
              "solution": "x + 1x = 1 ⇒ x^2 + 1 - x = 0 ⇒ (x + 1)(x^2 + 1 - x) = 0 ⇒ x^3 + 1 = 0 ⇒ x^3 = -1 ⇒ x^12 + x^9 + x^6 + x^3 + 1 = 1 - 1 + 1 - 1 + 1 = 1",
              "rating": "78"
            },
            {
              "id": "A362",
              "question": "If (3 + 2√5)^2 = 29 + K√5, then what is the value of K?",
              "imageInQuestion": "",
              "options": ["12", "6", "29", "39"],
              "correctAnswer": "A",
              "imageInSolution": "",
              "solution": "(3 + 2√5)^2 = 29 + K√5 ⇒ 9 + 20 + 12√5 = 29 + K√5 ⇒ 29 + 12√5 = 29 + K√5 ⇒ K√5 = 12√5 ⇒ K = 12",
              "rating": "764"
            },
            {
              "id": "A363",
              "question": "What is the simplified value of (x + y + z)(xy + yz + zx) − xyz/(x + y)(y + z)(z + x)?",
              "imageInQuestion": "",
              "options": ["y", "x", "1", "z"],
              "correctAnswer": "C",
              "imageInSolution": "",
              "solution": "(x + y + z)(xy + yz + zx) − xyz(x + y)(y + z)(z + x). Put z = 0, = (x + y + 0)(xy + 0 + 0) − 0(x + y)(y + 0)(0 + x) = (x + y)(xy)(x + y)(xy) = 1",
              "rating": "872"
            },
            {
              "id": "A364",
              "question": "If 3x^2 - 5x + 1 = 0, then the value of (x^2 + 1/9x^2) is:",
              "imageInQuestion": "",
              "options": ["5/3", "4/3", "19/9", "7/3"],
              "correctAnswer": "C",
              "imageInSolution": "",
              "solution": "3x^2 - 5x + 1 = 0 ⇒ x(3x - 5) + 1 = 0 ⇒ x + 1 = 5/3 ⇒ x^2 + 19x^2 = 25 - 6 + 19x^2 = 219",
              "rating": "832"
            },
            {
              "id": "A365",
              "question": "If x^2 + 1/x^2 = 7/4 for x > 0, then what is the value of x^4 + 1/x^4.",
              "imageInQuestion": "",
              "options": ["1", "1716", "1516", "5116"],
              "correctAnswer": "B",
              "imageInSolution": "",
              "solution": "Given, x^2 + 1/x^2 = 74. Squaring both sides, we get x^4 + 1/x^4 + 2 = 5474 ⇒ x^4 + 1/x^4 = 5474 - 2 = 5472 ⇒ x^4 + 1/x^4 = 1716",
              "rating": "606"
            },
            {
              "id": "A366",
              "question": "If a^4 + 1 = [a^2/b^2] (4b^2 - b^4 - 1), then what is the value of a^4 + b^4?",
              "imageInQuestion": "",
              "options": ["2", "16", "32", "64"],
              "correctAnswer": "A",
              "imageInSolution": "",
              "solution": "a^4 + 1 = (a^2b^2)(4b^2 - b^4 - 1). Take a = b = 1 ⇒ 1 + 1 = 1(4 - 1 - 1) ⇒ 2 = 2. Satisfied. ∴ a^4 + b^4 = 1 + 1 = 2",
              "rating": "36"
            },
            {
              "id": "A367",
              "question": "If x1x2x3 = 4(4 + x1 + x2 + x3), then what is the value of [1/(2+x1)] + [1/(2+x2)] + [1/(2+x3)]?",
              "imageInQuestion": "",
              "options": ["1", "1/2", "2", "1/3"],
              "correctAnswer": "B",
              "imageInSolution": "",
              "solution": "x1x2x3 = 4(4 + x1 + x2 + x3). Assume value of x1, x2 & x3. x1 = 4, x2 = 4, x3 = 4 ⇒ 4×4×4 = 4(4 + 4 + 4 + 4) ⇒ 64 = 64. Value satisfied. ∴ [1/4 + 1/4 + 1/4] = 3/4 = 12",
              "rating": "100"
            },
            {
              "id": "A368",
              "question": "The value of (0.545)(0.081)(0.51)(5.2)/(0.324)^3 + (0.221)^3 − (0.545)^3 is:",
              "imageInQuestion": "",
              "options": ["-1", "1", "3", "-3"],
              "correctAnswer": "A",
              "imageInSolution": "",
              "solution": "a^3 + b^3 + c^3 = 3abc if a + b + c = 0. a = 0.324, b = 0.221, c = −0.545. (0.545)(0.081)(0.51)(5.2) = 3abc. 0.324×0.221×0.545 = −0.081×0.51×5.2 = −1",
              "rating": "296"
            },
            {
              "id": "A369",
              "question": "If x + y + z = 19, xy + yz + zx = 144, then the value of √(x^3 + y^3 + z^3 − 3xyz) is:",
              "imageInQuestion": "",
              "options": ["21", "17", "19", "13"],
              "correctAnswer": "C",
              "imageInSolution": "",
              "solution": "x + y + z = 19, xy + yz + zx = 144, √(x^3 + y^3 + z^3 − 3xyz). Let z = 0 ⇒ x + y = 19, xy = 144 ⇒ √(x^3 + y^3) = √(x + y)((x + y)^2 − 3xy) = √19(19^2 − 3×144) = √19×19 = 19",
              "rating": "402"
            },
            {
              "id": "A370",
              "question": "If √(a^2 + b^2 + ab) + √(a^2 + b^2 − ab) = 1, then what is the value of (1 - a^2)(1 - b^2)?",
              "imageInQuestion": "",
              "options": ["1/4", "4/7", "5/4", "3/4"],
              "correctAnswer": "D",
              "imageInSolution": "",
              "solution": "√(a^2 + b^2 + ab) + √(a^2 + b^2 − ab) = 1. Squaring both sides ⇒ a^2 + b^2 + ab + a^2 + b^2 − ab + 2√((a^2 + b^2)^2 − (ab)^2) = 1 ⇒ √((a^2 + b^2)^2 − (ab)^2) = 1/2 ⇒ (a^2 + b^2)^2 − (ab)^2 = 1/4 ⇒ (1 - a^2)(1 - b^2) = 1 - a^2 - b^2 + a^2b^2 = 1 - 14 = 34",
              "rating": "352"
            },
            {
                "id": "A371",
                "question": "If (a + b)^2 - 2(a + b) = 80 and ab = 16, then what can be the value of 3a - 19b?",
                "imageInQuestion": "",
                "options": ["-16", "-14", "-18", "-20"],
                "correctAnswer": "B",
                "rating": "956",
                "imageInSolution": "",
                "solution": "By putting a = 8, b = 2 (8 + 2)2 - 2(8 + 2) = 80 8 × 2 = 16 So, 3a - 19b = 3 × 8 - 19 × 2 = -14"
              },
              {
                "id": "A372",
                "question": "If x^2 - 3x + 1 = 0, then the value of (x4+1/x2)/(x2+5x+1) is:",
                "imageInQuestion": "",
                "options": ["2", "52", "94", "278"],
                "correctAnswer": "C",
                "rating": "732",
                "imageInSolution": "",
                "solution": "x2−3x+1=0x2+1=3xx+1x=3⇒(x4+1x2)(x2+5x+1)=x(x3+1x3)(x2+1+5x)=x[33−3×3](3x+5x)=x[18](8x)=94"
              },
              {
                "id": "A373",
                "question": "If a + b + c = 8 and ab + bc + ca = 12, then a3 + b3 + c3 - 3abc is equal to:",
                "imageInQuestion": "",
                "options": ["192", "224", "144", "400"],
                "correctAnswer": "B",
                "rating": "404",
                "imageInSolution": "",
                "solution": "a + b + c = 8 and ab + bc + ca = 12 a3 + b3 + c3 - 3abc = ? Let c = 0 a + b = 8, ab = 12 a3 + b3 = (a + b)(a2 + b2 - ab) a3 + b3 = (a + b)[(a + b)2 - 3ab] a3 + b3 = 8[82 - 3 × 12] a3 + b3 = 224"
              },
              {
                "id": "A374",
                "question": "If a−1/a=b,b−1/b=c and c−1/c=a, then what is the value 1/ab+1/bc+1/ca=?",
                "imageInQuestion": "",
                "options": ["-3", "-6", "-1", "-9"],
                "correctAnswer": "A",
                "rating": "262",
                "imageInSolution": "",
                "solution": "a−1a=b........(i)b−1b=c........(ii)c−1c=a........(iii)Add Equation (i),(ii) and(iii)a+b+c−[1a+1b+1c]=a+b+c1a+1b+1c=0........(iv)⇒a−1a=bSquaring both sidesa2+1a2−2=b2........(v)⇒b−1b=cb2+1b2−2=c2........(vi)⇒c+1c=a c2+1c2−2=a2........(vii)Add Equation (v),(vi) and(vii)a2+b2+c2+1a2+1b2+1c2−2−2−2=a2+b2+c21a2+1b2+1c2=6........(viii)⇒(1a+1b+1c)=1a2+1b2+1c2+2ab+2bc+2ca00=6+2[1ab+1bc+1ca]1ab+1bc+1ca=−62=−3"
              },
              {
                "id": "A375",
                "question": "If x + y + z = 22 and xy + yz + zx = 35, then what is the value of (x - y)^2 + (y - z)^2 + (z - x)^2?",
                "imageInQuestion": "",
                "options": ["793", "681", "758", "715"],
                "correctAnswer": "C",
                "rating": "226",
                "imageInSolution": "",
                "solution": "x + y + z = 22 xy + yz + zx = 35 (x + y + z)2 = x2 + y2 + z2 + 2(xy + yz + zx) (22)2 = x2 + y2 + z2 + 2 × 35 484 - 70 = x2 + y2 + z2 x2 + y2 + z2 = 414 (x - y)2 + (y - z)2 + (z - x)2 = 2(x2 + y2 + z2 - xy - yz - zx) = 2(414 - 35) = 2 × 379 = 758"
              },
              {
                "id": "A376",
                "question": "If x^2+1x^2=31/9 and x > 0, then what is the value of x^3+1/x^3=?",
                "imageInQuestion": "",
                "options": ["709", "15427", "34927", "3497"],
                "correctAnswer": "B",
                "rating": "156",
                "imageInSolution": "",
                "solution": "x2+1x2=319x+1x=√319+2x+1x=73x3+1x3=n3−3nx3+1x3=(73)3−3×73x3+1x3=34327−7x3+1x3=343−7×2727x3+1x3=15427"
              },
              {
                "id": "A377",
                "question": "If x^4 + x^-4 = 194, x > 0, then the value of (x - 2)^2 is:",
                "imageInQuestion": "",
                "options": ["1", "6", "2", "3"],
                "correctAnswer": "D",
                "rating": "508",
                "imageInSolution": "",
                "solution": "x4+1x4=194,x4+1x4+2=194+2x2+1x2+2=16x+1x=4x2+1=4xx2−4x=−1x2−4x+1=0x2−4x+4−3=0x2−4x+4=3(x−2)2=3"
              },
              {
                "id": "A378",
                "question": "If [a+1/a]^2−2[a−1/a]=12, then which of the following is a value of 'a'?",
                "imageInQuestion": "",
                "options": ["-8 + √3", "-8 - √3", "-8 + √5", "None of these"],
                "correctAnswer": "D",
                "rating": "126",
                "imageInSolution": "",
                "solution": "[a+1a]2−2[a−1a]=12[a−1a]2+4−2[a−1a]=12[a−1a]2−2[a−1a]−8=0Let a−1a=x∴x2−2x−8=0x2−4x+2x−8=0(x−4)(x+2)=0x=4,x=−2a−1a=−2,a−1a=4∴a+1a=√42+4a+1a=2√5a−1a=4∴2a=2√5+4a=2+√5"
              },
              {
                "id": "A379",
                "question": "If 2x² + y² + 6x - 2xy + 9 = 0, then the value of (4x³ - y³ + x²y²) is:",
                "imageInQuestion": "",
                "options": ["0", "9", "-3", "-9"],
                "correctAnswer": "A",
                "rating": "910",
                "imageInSolution": "",
                "solution": "2x² + y² + 6x - 2xy + 9 = 0\n(x - y)² + (x + 3)² = 0\nx = y, x = -3\n4x³ - y³ + x²y² = 0"
              },
              {
                "id": "A380",
                "question": "If 22√2/4√2−√(3+√5)=a+√5b with a, b > 0, then what is the value of (ab) : (a + b)?",
                "imageInQuestion": "",
                "options": ["7 : 4", "7 : 8", "4 : 7", "8 : 7"],
                "correctAnswer": "B",
                "rating": "538",
                "imageInSolution": "",
                "solution": "LHS = 22√24√2−√3+√5 = 44(7+√5)\nRHS = a + √5b\na = 7, b = 1\n(ab) : (a + b) = 7:8"
              },
              {
                "id": "A381",
                "question": "If 2x - y = 2 and xy = 32, then what is the value of x³−y³?",
                "imageInQuestion": "",
                "options": ["13/4", "9/2", "−5/4", "5/2"],
                "correctAnswer": "A",
                "rating": "496",
                "imageInSolution": "",
                "solution": "2x - y = 2\nxy = 32\ncubing both sides: (x - y)³ = 1\nx³ - y³ = 1 + 3*32 = 97\nx³ - y³ = 134"
              },
              {
                "id": "A382",
                "question": "If 4((2x/5)−3/2)+7/5=37/5 then what is the value of x?",
                "imageInQuestion": "",
                "options": ["-15", "7/5", "15", "−7/5"],
                "correctAnswer": "C",
                "rating": "278",
                "imageInSolution": "",
                "solution": "4(2x⁵−32)³ + 75 = 375\n8x⁵ - 63 + 75 = 375\n8x = 120\nx = 15"
              },
              {
                "id": "A383",
                "question": "If x = 3 + 2√2, then the value of x²+1/x² is:",
                "imageInQuestion": "",
                "options": ["30", "36", "32", "34"],
                "correctAnswer": "D",
                "rating": "148",
                "imageInSolution": "",
                "solution": "x = 3 + 2√2\n1/x = 3 - 2√2\nx² + 1/x² = 34"
              },
              {
                "id": "A384",
                "question": "If p(x + y)² = 5 and q(x - y)² = 3 then the simplified value of p²(x + y)² + 4pqxy - q²(x - y)² is:",
                "imageInQuestion": "",
                "options": ["2(p + q)", "-(p + q)", "-2(p + q)", "p + q"],
                "correctAnswer": "A",
                "rating": "348",
                "imageInSolution": "",
                "solution": "p(x+y)² = 5 and q(x−y)² = 3\np = 5/9, q = 3\np²(x+y)² + 4pqxy - q²(x−y)² = 2(p + q)"
              },
              {
                "id": "A385",
                "question": "If x³ - 6x² + ax + b is divisible by (x² - 3x + 2), then the values of a and b are:",
                "imageInQuestion": "",
                "options": ["a = -11 and b = 6", "a = -6 and b = -11", "a = 11 and b = -6", "a = 6 and b = 11"],
                "correctAnswer": "C",
                "rating": "874",
                "imageInSolution": "",
                "solution": "x³ - 6x² + ax + b = 0 when x = 2 and x = 1\n2a + b = 16\na + b = 5\na = 11, b = -6"
              },
              {
                "id": "A386",
                "question": "If x⁸ - 1442x⁴ + 1 = 0, then a possible value of x−1/x is:",
                "imageInQuestion": "",
                "options": ["5", "4", "6", "8"],
                "correctAnswer": "C",
                "rating": "658",
                "imageInSolution": "",
                "solution": "x⁸ - 1442x⁴ + 1 = 0\n(x⁴ - 1442x⁴ + 1) = 0\nx⁴ + 1/x⁴ = 1442\nx - 1/x = 6"
              },
              {
                "id": "A387",
                "question": "What is the value of 1006² - 1007 × 1005 + 1008 × 1004 - 1009 × 1003?",
                "imageInQuestion": "",
                "options": ["6", "3", "12", "24"],
                "correctAnswer": "A",
                "rating": "594",
                "imageInSolution": "",
                "solution": "1006² - (1006 + 1)(1006 - 1) + (1006 + 2)(1006 - 2) - (1006 + 3)(1006 - 3) = 6"
              },
              {
                "id": "A388",
                "question": "If 3x + 5y + 7z = 49 and 9x + 8y + 21z = 126, then what is the value of y?",
                "imageInQuestion": "",
                "options": ["4", "2", "3", "5"],
                "correctAnswer": "C",
                "rating": "928",
                "imageInSolution": "",
                "solution": "By eliminating variable 'z' as there are three unknowns & only 2 equations. By putting z = 0\n3x + 5y = 49 . . . . . . (i)\n9x + 8y = 126 . . . . . . (ii)\nMultiplying by 3 in equation (i) and subtracting equation (ii)\n9x + 15y = 147\n9x + 8y = 126\n¯7y=21\ny = 3\nAlternate solution:\n3x + 5y + 7z = 49\n9x + 8y + 21z = 126\nAssume value x, y, z\nx = 2, y = 3, z = 4\n3(2) + 5(3) + 7(4) = 49\n6 + 15 + 28 = 49\n49 = 49 value satisfied\n9(2) + 8(3) + 21(4) = 126\n18 + 24 + 84 = 126\n126 = 126 value satisfied\ny = 3"
              },
                {
                  "id": "A389",
                  "question": "If x^2 + 8y^2 + 12y - 4xy + 9 = 0, then the value of (7x + 8y) is:",
                  "imageInQuestion": "",
                  "options": ["-33", "9", "33", "-9"],
                  "correctAnswer": "A",
                  "imageInSolution": "",
                  "solution": "x2 + 8y2 + 12y - 4xy + 9 = 0\nx2 + 4y2 - 4xy + 4y2 + 12y + 9 = 0\n(x - 2y)2 + (2y + 3)2 = 0\nx = 2y\n2y = -3\ny = −32\nx = -3\n(7x + 8y) = 7 × (-3) + 8 × (−32) = -21 - 12 = -33",
                  "rating": "80"
                },
                {
                  "id": "A390",
                  "question": "If (x + y^)3 + 8(x - y)^3 = (3x + Ay)(3x^2 + Bxy + Cy^2), then the value of A + B + C is:",
                  "imageInQuestion": "",
                  "options": ["0", "4", "2", "3"],
                  "correctAnswer": "A",
                  "imageInSolution": "",
                  "solution": "(x + y)3 + 8(x - y)3 = (3x + Ay)(3x2 + Bxy + Cy2)\na3 + b3 = (a + b)(a2 - ab + b2)\na = (x + y)\nb = 2(x - y)\n(x + y)3 + 8(x - y)3 = (3x - y)(x2 + y2 + 2xy - 2x2 + 2y2 + 4x2 + 4y2 - 8xy)\n(x + y)3 + 8(x - y)3 = (3x - y)(3x2 - 6xy + 7y2)\n(3x + Ay)(3x2 + Bxy + Cy2) = (3x - y)(3x2 - 6xy + 7y2)\nCompare A = -1 B = -6 C = 7\nA + B + C = -1 - 6 + 7 = 0",
                  "rating": "392"
                },
                {
                  "id": "A391",
                  "question": "If a + b = 10 and √a/b−13=−√b/a−11 then what is the value of 3ab + 4a2 + 5b2?",
                  "imageInQuestion": "",
                  "options": ["450", "300", "600", "750"],
                  "correctAnswer": "B",
                  "imageInSolution": "",
                  "solution": "Let √ab=x∴x−13=−1x−11\nx+1x=2\nx=1\n√ab=1 and a+b=10∴a=b=53ab+4a2+5b2=3a2+4a2+5a2=12a2=12×25=300",
                  "rating": "608"
                },
                {
                  "id": "A392",
                  "question": "If 16x^2 + 9y^2 + 4z^2 = 24(x - y + z) - 61, then the value of (xy + 2z) is:",
                  "imageInQuestion": "",
                  "options": ["1", "2", "3", "5"],
                  "correctAnswer": "D",
                  "imageInSolution": "",
                  "solution": "16x2 + 9y2 + 4z2 = 24(x - y + z) - 61 ⇒ 16x2 + 9y2 + 4z2 = 2 × 4x × 3 - 2 × 3x × 4 + 2 × 2z × 6 ⇒ (4x - 3)2 + (3y + 4)2 + (2z - 6)2 = 0\nx = 34\ny = −43\nz = 3\n⇒ xy + 2z =34×(−43)+2×3=−1+6=5",
                  "rating": "912"
                },
                {
                  "id": "A393",
                  "question": "If x=a/b+b/a,y=b/c+c/b and z=c/a+a/c, then what is the value of xyz - x^2 - y^2 - z62?",
                  "imageInQuestion": "",
                  "options": ["-4", "2", "-1", "-6"],
                  "correctAnswer": "A",
                  "imageInSolution": "",
                  "solution": "Let a = b = c = 1 ∴ x = 2, y = 2, z = 2\nxyz - x2 - y2 - z2 = 2 × 2 × 2 - 4 - 4 - 4 = 8 - 12 = -4",
                  "rating": "464"
                },
                {
                  "id": "A394",
                  "question": "If x2+1/25x2=85 and x > 0, then what is the value of x3+1/125x3?",
                  "imageInQuestion": "",
                  "options": ["7√2", "5√2", "7√25", "7√6"],
                  "correctAnswer": "C",
                  "imageInSolution": "",
                  "solution": "∵x2+125x2=85⇒x2+125x2+2x×15x=85+25⇒(x+15x)2=2⇒x+15x=√2\nOn cubing both sides⇒x3+1125x3+3×15(√2)=(√2)3⇒x3+1125x3=2√2−3√25⇒x3+1125x3=7√25",
                  "rating": "158"
                },
                {
                  "id": "A395",
                  "question": "The graphs of the equations 3x - 20y - 2 = 0 and 11x - 5y + 61 = 0 intersect at P(a, b). What is the value of (a^2 + b^2 - ab)(a^2 - b^2 + ab)?",
                  "imageInQuestion": "",
                  "options": ["37/35", "5/7", "31/41", "41/31"],
                  "correctAnswer": "C",
                  "imageInSolution": "",
                  "solution": "It intersect at point P(a, b) = (x, y)\n3x - 20y = 2\n11x - 5y = -61\n44x - 20y = -244\n3x - 20y = 2\n¯41x=−246\nx = -6\ny = -1\nP(a, b) = (-6, -1)\na2+b2−aba2−b2+ab=36+1−636−1+6=3141",
                  "rating": "250"
                },
                {
                  "id": "A396",
                  "question": "If a + b + c = 7/12, 3a - 4b + 5c = 3/4 and 7a - 11b - 13c = −7/12, then what is the value of a + c?",
                  "imageInQuestion": "",
                  "options": ["1/2", "5/12", "3/4", "1/4"],
                  "correctAnswer": "B",
                  "imageInSolution": "",
                  "solution": "We have,⇒a+b+c=712......(1)⇒3a−4b+5c=34......(2)⇒7a−11b−13c=−712......(3)\nSubtracting 3 times of equation (1) from equation (2), we get\n⇒−7b+2c=34−3×712⇒−7b+2c=34−2134⇒−7b+2c=−1100......(4)\nSubtracting equation (3) from 7 times equation (1), we get\n⇒18b+20c=4912+712⇒18b+20c=5624⇒18b+20c=1406......(5)\nSubtracting 10 times of equation (4) from equation (5), we get\n⇒88b=1406−100×(-1100)=1406+110000=111406⇒88b=111406⇒b=111406/88=1267.5\nSubstituting in equation (1), we get\n⇒a+1267.5+c=712⇒a+c=712−1267.5=−555.5",
                  "rating": "216"
                },
                {
                  "id": "A397",
                  "question": "If (2x + 3)^3 + (x - 8)^3 + (x + 13)^3 = (2x + 3)(3x - 24)(x + 13), what is the value of x?",
                  "imageInQuestion": "",
                  "options": ["-2", "-2.5", "-1", "-1.5"],
                  "correctAnswer": "A",
                  "imageInSolution": "",
                  "solution": "(2x + 3)3 + (x - 8)3 + (x + 13)3 = 3(2x + 3)(x - 8)(x + 13)\na3 + b3 + c3 - 3abc = 0 {If a + b + c = 0}\n2x + 3 + x - 8 + x + 13 = 0\n4x + 8 = 0\nx = -2",
                  "rating": "394"
                },
                {
                  "id": "A398",
                  "question": "If (8x³ - 27y³) ÷ (2x - 3y) = (Ax² + Bxy + Cy²), then the value of (2A + B - C) is:",
                  "imageInQuestion": "",
                  "options": ["4", "6", "5", "3"],
                  "correctAnswer": "C",
                  "imageInSolution": "",
                  "solution": "(8x³−27y³)÷(2x−3y)=Ax²+Bxy+Cy²\n(2x−3y)(4x²+6xy+9y²)=Ax²+Bxy+Cy²\n4x²+6xy+9y²=Ax²+Bxy+Cy²\nComparison both side\nA=4,B=6,C=9\n(2A+B−C)=(2×4+6−9)=5",
                  "rating": "980"
                },
                {
                  "id": "A399",
                  "question": "If the equation k(21x² + 24) + rx + (14x² - 9) = 0 k(7x² + 8) + px + (2x² - 3) = 0 have both roots common, then the value of pr is:",
                  "imageInQuestion": "",
                  "options": ["1/3", "2/5", "7/5", "4/3"],
                  "correctAnswer": "A",
                  "imageInSolution": "",
                  "solution": "k(21x²+24)+rx+(14x²−9)=0......(i)\nk(7x²+8)+px+(2x²−3)=0......(ii)\nfrom (i),21kx²+24k+rx+14x²−9=0\n(21k+14)x²+rx+(24k−9)=0......(iii)\nfrom (ii),7kx²+8k+px+2x²−3=0\n(7k+2)x²+px+(8k−3)=0......(iv)\nIf roots are common then,21k+14=7k+2\nrp=24k−9\n8k−3=pr=31\npr=13",
                  "rating": "208"
                },
                {
                  "id": "A400",
                  "question": "If xy = -6 and x³ + y³ = 19 (x and y are integers), then what is the value of 1/x ^-1+ 1/y^-1?",
                  "imageInQuestion": "",
                  "options": ["2", "1", "-2", "-1"],
                  "correctAnswer": "B",
                  "imageInSolution": "",
                  "solution": "xy=−6,x³+y³=19\nPutting x=3,y=−2\nBoth condition are satisfied\nSo, 1/x−1+1/y−1=x+y=3−2=1",
                  "rating": "870"
                },
              
        {
          "id": "A401",
          "question": "If a² + b² + c² + 84 = 4(a - 2b + 4c), then √(ab−bc+ca) is equal to:",
          "imageInQuestion": "",
          "options": ["4√10", "√10", "5√10", "2√10"],
          "correctAnswer": "D",
          "imageInSolution": "",
          "solution": "a²+b²+c²+84=4(a−2b+4c)\na=2b=−4c=8=√ab−bc+ca=√2×(−4)−(−4)×8+8×2=√32+8=√40=2√10",
          "rating": "528"
        },
        {
          "id": "A402",
          "question": "If ab + bc + ca = 8 and a² + b² + c² = 20, then a possible value of 1/2(a + b + c)[(a - b)² + (b - c)² + (c - a)²] is:",
          "imageInQuestion": "",
          "options": ["72", "56", "84", "80"],
          "correctAnswer": "A",
          "imageInSolution": "",
          "solution": "ab + bc + ca = 8\na² + b² + c² = 20\na² + b² + c² - ab - bc - ca = 12\n12[(a - b)² + (b - c)² + (c - a)²]\n20 - 8 = 12[(a - b)² + (b - c)² + (c - a)²]\n12 = 12[(a - b)² + (b - c)² + (c - a)²]\n(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)\na + b + c = √20+2×8=6\n12(a + b + c)[(a - b)² + (b - c)² + (c - a)²] = 12(a + b + c) = 12 × 6 = 72",
          "rating": "230"
        },
        {
          "id": "A403",
          "question": "If a² + b² + c² + 27 = 6(a + b + c), then what is the value of ((a³ + b³ − c³))^1/3?",
          "imageInQuestion": "",
          "options": ["3", "1", "9", "6"],
          "correctAnswer": "A",
          "imageInSolution": "",
          "solution": "a²+b²+c²+27=6(a+b+c)\n(a−3)²+(b−3)²+(c−3)²=0\na=3,b=3,c=3\n3√a³+b³−c³=3√27+27−27=3√27=3",
          "rating": "354"
        },
        {
          "id": "A404",
          "question": "If x² - √7 x + 1 = 0, then what is the value of x⁵ + 1/x⁵?",
          "imageInQuestion": "",
          "options": ["19√7", "25√7", "27√7", "21√7"],
          "correctAnswer": "A",
          "imageInSolution": "",
          "solution": "x²−√7x+1=0\nx²+1=√7x\nx+1/x=√7\nx⁵+1/x⁵=(x²+1/x²)(x³+1/x³)−(x+1/x)\n(x²+1/x²)=(√7)²−2=5\n(x³+1/x³)=(√7)³−3×√7=4√7\nx⁵+1/x⁵=5×4√7−√7=19√7",
          "rating": "558"
        },
        {
          "id": "A405",
          "question": "If x + 1/16x = 3, then the value of 16x³ + 1/256x³ is:",
          "imageInQuestion": "",
          "options": ["423", "441", "432", "414"],
          "correctAnswer": "A",
          "imageInSolution": "",
          "solution": "x + 1/x = 3\n2x + 1/x = 6\nCube both side\n8x³ + 1512x³ + 3×2×18×6 = 216\n8x³ + 1512x³ = 216−92\nMultiply by '2' both side\n16x³ + 1256x³ = 432−9 = 423",
          "rating": "734"
        },
        {
          "id": "A406",
          "question": "If x + 1/x = 5, then what is the value of x⁶ + 1/x⁶?",
          "imageInQuestion": "",
          "options": ["623", "627", "12098", "12012"],
          "correctAnswer": "C",
          "imageInSolution": "",
          "solution": "x + 1/x = 5\nCubing both sides, we get\nx³ + 1/x³ + 3×x×1/x(x + 1/x) = 125\nx³ + 1/x³ + 3×5 = 125\nx³ + 1/x³ = 110\nSquaring both sides, we get\nx⁶ + 1/x⁶ + 2 = 12100\nx⁶ + 1/x⁶ = 12098",
          "rating": "766"
        },
        {
          "id": "A407",
          "question": "The factors of x⁴ + x² + 25 are:",
          "imageInQuestion": "",
          "options": ["(x² + 3x - 5)(x² - 3x + 5)", "(x² + 3x + 5)(x² - 3x + 5)", "(x² - 3x + 5)(x² - 3x + 5)", "(x² + 3x + 5)(x² + 3x + 5)"],
          "correctAnswer": "B",
          "imageInSolution": "",
          "solution": "x⁴ + x² + 25. Check by the option, (x² - 3x + 5)(x² - 3x + 5) = x⁴ - 3x³ + 5x² + 3x³ - 9x² + 15x + 5x² - 15x + 25 = x⁴ + x² + 25. Other Method: Let the value of x = 1, then x⁴ + x² + 25 = 27. Now check options, and there is only one option that is equal to 27. (1 + 3 + 5)(1 - 3 + 5) = 9 × 3 = 27.",
          "rating": "298"
        },
        {
          "id": "A408",
          "question": "The value of [(a² - b²)³ + (b² - c²)³ + (c² - a²)³] ÷ [(a - b)³ + (b - c)³ + (c - a)³] is equal to: (Given a ≠ b ≠ c).",
          "imageInQuestion": "",
          "options": ["(a + b)(b + c)(c + a)", "(a² + b²)(b² - c²)(c² - a²)", "(a² + b²)(b² + c²)(c² + a²)", "(a - b)(b - c)(c - a)"],
          "correctAnswer": "A",
          "imageInSolution": "",
          "solution": "[(a² - b²)³ + (b² - c²)³ + (c² - a²)³] ÷ [(a - b)³ + (b - c)³ + (c - a)³]. Put a = 0, b = 1, c = 2: -1 - 27 + 64 - 1 - 1 + 8 = 366 = 6. (0 + 1)(1 + 2)(2 + 0) = 3 × 2 = 6. Hence, option A is the right answer.",
          "rating": "234"
        },
        {
          "id": "A409",
          "question": "What is the value of (a² + b²)(a - b) - (a³ - b³)a²b - ab²?",
          "imageInQuestion": "",
          "options": ["0", "1", "-1", "3"],
          "correctAnswer": "C",
          "imageInSolution": "",
          "solution": "(a² + b²)(a - b) - (a³ - b³)a²b - ab² = (a² + b²)(a - b) - (a³ - b³)ab(a - b) = (a - b)(a² + b² - a² - b² - ab)ab(a - b) = -1.",
          "rating": "842"
        },
        {
          "id": "A410",
          "question": "If x⁴ + 1x⁴ = 14159, then the value of x + 1x is:",
          "imageInQuestion": "",
          "options": ["9", "12", "10", "11"],
          "correctAnswer": "D",
          "imageInSolution": "",
          "solution": "x⁴ + 1x⁴ = 14159. x² + 1x² = √14159 + 2x² + 1x² = 119. x + 1x = √119 + 2x + 1x = 11.",
          "rating": "736"
        },
        {
          "id": "A411",
          "question": "If 2x + 12x = 2, then what is the value of √2(1x)⁴ + (1x)⁵?",
          "imageInQuestion": "",
          "options": ["1", "2", "4", "8"],
          "correctAnswer": "D",
          "imageInSolution": "",
          "solution": "2x + 12x = 2. Now, 2x = 1 ⇒ x = 1/2 ⇒ 1x = 2. √2(1x)⁴ + (1x)⁵ = √2 × 24 + 32 = √32 + 32 = √64 = 8.",
          "rating": "768"
        },
        {
          "id": "A412",
          "question": "If x = 32.5, y = 34.6, and z = 30.9, then the value of x³ + y³ + z³ - 3xyz is 0.98k, where k is equal to:",
          "imageInQuestion": "",
          "options": ["1026", "933", "921", "1033"],
          "correctAnswer": "D",
          "imageInSolution": "",
          "solution": "x = 32.5, y = 34.6, and z = 30.9. x³ + y³ + z³ - 3xyz = (x + y + z)[1/2{(x - y)² + (y - z)² + (z - x)²}] = (32.5 + 34.6 + 30.9)[1/2{(32.5 - 34.6)² + (34.6 - 30.9)² + (30.9 - 32.5)²}] = 98[1/2{(−2.1)² + (3.7)² + (−1.6)²}] = 98[1/2{4.41 + 13.69 + 2.56}] = 98[1/2{20.66}] = 98 × 10.33 = 1012.34. x³ + y³ + z³ - 3xyz = 0.98k ⇒ 1012.34 = 0.98k ⇒ k = 1033.",
          "rating": "454"
        },
        {
          "id": "A413",
          "question": "If a² + b² + c² - 1024ab - bc - ca = -2 and a + b = 5c, where c > 0, then the value of c is . . . . . . . .",
          "imageInQuestion": "",
          "options": ["8", "4", "12", "5"],
          "correctAnswer": "A",
          "imageInSolution": "",
          "solution": "a + b = 5c. a² + b² + c² - 1024ab - bc - ca = -2. a² + b² + c² + 2ab - 2bc - 2ac = 1024. (a + b)² + c² + c(c - 2b - 2a) = 1024. (5c)² + c[c - 2(b + a)] = 1024. 25c² + c[c - 2 × 5c] = 1024. 25c² - 9c² = 1024. 16c² = 1024. c² = 64. c = 8.",
          "rating": "252"
        },
        {
          "id": "A414",
          "question": "If x = 2 + √3, y = 2 - √3, z = 1, then what is the value of xyz + yxz + zxy + 2[1x + 1y + 1z]?",
          "imageInQuestion": "",
          "options": ["25", "22", "17", "43"],
          "correctAnswer": "A",
          "imageInSolution": "",
          "solution": "x = 2 + √3, y = 2 - √3, z = 1. xyz + yxz + zxy + 2[1x + 1y + 1z] = x² + y² + z² + xyz + 2[1x + 1y + 1z]. (2 + √3)² + (2 - √3)² + (1)² + (2 + √3)(2 - √3)(1) + 2[1(2 + √3) + 1(2 - √3) + 1] = 4 + 3 + 4√3 + 4 + 3 - 4√3 + 11 + 2[2 - √3 + 2 + √3 + 1] = 15 + 10 = 25.",
          "rating": "214"
        },
        {
          "id": "A415",
          "question": "If 1x² + a² = x² - a², then the value of x is:",
          "imageInQuestion": "",
          "options": ["(1 - a⁴)¹⁄4", "a", "(a⁴ - 1)¹⁄4", "(a⁴ + 1)¹⁄4"],
          "correctAnswer": "D",
          "imageInSolution": "",
          "solution": "1x² + a² = x² - a². 1 = x⁴ - a⁴. x⁴ = 1 + a⁴. x = (1 + a⁴)¹⁄4.",
          "rating": "738"
        },
        {
          "id": "A416",
          "question": "If 9x² + y² = 37 and xy = 2, x, y > 0, then the value of (27x³ + y³) is:",
          "imageInQuestion": "",
          "options": ["301", "217", "207", "259"],
          "correctAnswer": "B",
          "imageInSolution": "",
          "solution": "xy = 2. 2 × 1. 1 × 2 at x = 2, y = 1. 9x² + y² = 37. 9 × 4 + 1 = 37. 37 = 37. It satisfies. 27x³ + y³ = 27 × 23 + 1³ = 27 × 8 + 1 = 217.",
          "rating": "876"
        },
        {
          "id": "A417",
          "question": "If x + y + z = 10, x³ + y³ + z³ = 75 and xyz = 15, then find the value of x² + y² + z² - xy - yz - zx.",
          "imageInQuestion": "",
          "options": ["6", "3", "5", "4"],
          "correctAnswer": "B",
          "imageInSolution": "",
          "solution": "x³ + y³ + z³ = (x + y + z)(x² + y² + z² - xy - yz - zx)\n75 - 3 × 15 = 10(x² + y² + z² - xy - yz - zx)\nx² + y² + z² - xy - yz - zx = 3",
          "rating": "244"
        },
        {
          "id": "A418",
          "question": "If x + y + z = 17, xyz = 171 and xy + yz + zx = 111, then the value of ((x³+y³+z³+xyz))^1/3 is:",
          "imageInQuestion": "",
          "options": ["-64", "0", "4", "-4"],
          "correctAnswer": "D",
          "imageInSolution": "",
          "solution": "x³ + y³ + z³ - 3xyz = (x + y + z)[x² + y² + z² - (xy + yz + zx)]\n(x + y + z)² = x² + y² + z² + 2(xy + yz + zx)\n289 = x² + y² + z² + 2 × 111\nx² + y² + z² = 67\nNow, x³ + y³ + z³ - 3xyz = 17(67 - 111)\nx³ + y³ + z³ - 3xyz = -44 × 17\nx³ + y³ + z³ + xyz = -748 + 4xyz\nx³ + y³ + z³ + xyz = -748 + 684\nx³ + y³ + z³ + xyz = -64\n3√(x³+y³+z³+xyz)=3√−64=−4",
          "rating": "344"
        },
        {
          "id": "A419",
          "question": "If x + y = 14 and x³ + y³ = 1064, then the value of (x - y)² is:",
          "imageInQuestion": "",
          "options": ["100", "36", "81", "64"],
          "correctAnswer": "B",
          "imageInSolution": "",
          "solution": "x³ + y³ = (x + y)[(x + y)² - 3xy]\n1064 = 14[142 - 3xy]\n76 = 196 - 3xy\n3xy = 120\nxy = 40\n(x - y)² = (x + y)² - 4xy = 142 - 4 × 40 = 196 - 160 = 36",
          "rating": "38"
        },
        {
          "id": "A420",
          "question": "If x = 1 + √2 + √3, then find the value of x² - 2x + 4.",
          "imageInQuestion": "",
          "options": ["2(7 + √6)", "2(4 + √6)", "2(3 + √7)", "(4 + √6)"],
          "correctAnswer": "B",
          "imageInSolution": "",
          "solution": "x = 1 + √2 + √3 ⇒ x - 1 = √2 + √3\nOn squaring both sides, (x - 1)² = (√2 + √3)² ⇒ x² - 2x + 1 = 2 + 3 + 2√6\nAdd 3 both side ⇒ x² - 2x + 4 = 5 + 2√6 + 3 ⇒ x² - 2x + 4 = 8 + 2√6 ⇒ x² - 2x + 4 = 2(4 + √6)",
          "rating": "588"
        },
        {
            "id": "A421",
            "question": "If a² + b² + c² + 96 = 8(a + b - 2c), then √ab−bc−ca is equal to",
            "imageInQuestion": "",
            "options": ["2√2", "2√3", "4", "6"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "a²+b²+c²+96=8(a+b−2c)⇒a²+b²+c²+96=8a+8b−16c⇒a²+b²+c²+96−8a−8b+16c=0⇒a²−8a+16+b²−8b+16+c²+16c+64=0⇒a²−2×a×4+42+b²−2×b×4+42+c²+2×c×8+82=0⇒(a−4)²+(b−4)²+(c+8)²=0\nNow we can say,⇒(a−4)²=0⇒a−4=0⇒a=4\nSimilarly,⇒(b−4)²=0⇒b−4=0⇒b=4\nSimilarly,⇒(c+8)²=0⇒c+8=0⇒c=−8\nNow, put a,b and c value in √ab−bc−ca⇒√4×4−4×(−8)+(−8)×4⇒√16+32−32⇒√16⇒4",
            "rating": "530"
        },
        {
            "id": "A422",
            "question": "If x+1x=√3+12, then what is the value of x⁴+1x⁴?",
            "imageInQuestion": "",
            "options": ["4√3−1/4", "4√3+1/2", "−4√3−1/4", "−4√3−1/2"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x+1x=√3+12\nx²+1x²=(√3+12)²−2=4+2√34−2=4+2√3−84=−4+2√34=−2+√32\nx⁴+1x⁴=(−2+√32)²−2=4+3−4√3−84=−1−4√34",
            "rating": "280"
        },
        {
            "id": "A423",
            "question": "If x = 2 + √3, then find the value of x⁴ - 8x³ + 16x².",
            "imageInQuestion": "",
            "options": ["-1", "1", "0", "2"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "x = 2 + √3\nx² = 7 + 4√3\nx⁴ - 8x³ + 16x² = x²(x² - 8x + 16) = x²(x - 4)² = (7 + 4√3)(2 + √3 - 4)² = (7 + 4√3)(2 - √3)² = (7 + 4√3)(7 - 4√3) = 1",
            "rating": "834"
        },
        {
            "id": "A424",
            "question": "If 3√(1−a/a)+9=19−3√a/1−a, then what is the value of a?",
            "imageInQuestion": "",
            "options": ["310,710", "110,910", "25,35", "15,45"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "Put √1−aa=x⇒3x+9=19−3x⇒3x+3x=10⇒x=3,13\nNow, √1−aa=3⇒1−aa=9⇒10a=1⇒a=110and √1−aa=13⇒1−aa=19⇒10a=9⇒a=910∴a=110and 910",
            "rating": "282"
        },
        {
            "id": "A425",
            "question": "If (5x + 1)³ + (x - 3)³ + 8(3x - 4)³ = 6(5x + 1)(x - 3)(3x - 4), then x is equal to:",
            "imageInQuestion": "",
            "options": ["56", "13", "23", "34"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "Using the identity a³ + b³ + c³ = 3abc when a + b + c = 0. Here, (5x + 1) + (x - 3) + (6x - 8) = 0. Solving gives x = 56.",
            "rating": "364"
        },
        {
            "id": "A426",
            "question": "The value of 1/4 + [(20.35)² − (8.35)²] × 0.0175/(1.05)² +(1.05)(27.65) is:",
            "imageInQuestion": "",
            "options": ["720", "320", "310", "920"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "Using difference of squares and simplifying step-by-step, the final value is 920.",
            "rating": "178"
        },
        {
            "id": "A427",
            "question": "If a³ + b³ = 218 and a + b = 2, then the value of 1 − √ab is:",
            "imageInQuestion": "",
            "options": ["5", "3", "4", "6"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "Using the identity a³ + b³ = (a + b)(a² - ab + b²). Solving gives ab = -35, so 1 − √ab = 6.",
            "rating": "40"
        },
        {
            "id": "A428",
            "question": "If [8(x + y)³ - 27(x - y)³] ÷ (5y - x) = Ax² + Bxy + Cy², then the value of (A + B + C) is:",
            "imageInQuestion": "",
            "options": ["26", "19", "16", "13"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Substituting x = 1, y = 1, the expression simplifies to A + B + C = 16.",
            "rating": "434"
        },
        {
            "id": "A429",
            "question": "If x³ - 4x² + 19 = 6(x - 1), then what is the value of [x² + 1/(x − 4)]?",
            "imageInQuestion": "",
            "options": ["3", "5", "6", "8"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "From the given equation, x³ - 4x² + 1 = 6x - 6. Substituting into the expression gives 6.",
            "rating": "102"
        },
        {
            "id": "A430",
            "question": "If (5√5x³ - 3√3y³) ÷ (√5x - √3y) = Ax² + By² + Cxy, then the value of (3A - B - √15C) is:",
            "imageInQuestion": "",
            "options": ["12", "8", "-3", "-5"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Using polynomial division and simplifying, 3A - B - √15C = -3.",
            "rating": "982"
        },
        {
            "id": "A431",
            "question": "If x + 1x = 3√2, then what is the value of x⁵ + 1/x⁵?",
            "imageInQuestion": "",
            "options": ["178√3", "789√2", "1581√2", "717√2"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "No explanation provided.",
            "rating": "770"
        },
        {
            "id": "A432",
            "question": "If x³ + 27y³ + 64z³ = 36xyz, then the relationship between x, y, and z is:",
            "imageInQuestion": "",
            "options": ["x + y + z = 0", "x - 3y + 4z = 0", "x + 3y = 4z", "x + 3y + 4z = 0"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "Using the identity a³ + b³ + c³ = 3abc when a + b + c = 0. Thus, x + 3y + 4z = 0.",
            "rating": "466"
        },
        {
            "id": "A433",
            "question": "If (x + y + z) = 0, then what is the value of 3y² + x² + z² / 2y² - xz?",
            "imageInQuestion": "",
            "options": ["2", "1", "3/2", "5/3"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "Substituting x = 1, y = 1, z = -2, the expression simplifies to 2.",
            "rating": "942"
        },
        {
            "id": "A434",
            "question": "If x + 1/x = −14, and x < -1, what will be the value of x² − 1/x²?",
            "imageInQuestion": "",
            "options": ["-112√3", "112√3", "-140√2", "140√2"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "Using the identity (x + 1/x)² = x² + 2 + 1/x². Solving gives x² - 1/x² = 112√3.",
            "rating": "610"
        },
        {
            "id": "A435",
            "question": "If 3x + 4y - 2z + 9 = 17, 7x + 2y + 11z + 8 = 23 and 5x + 9y + 6z - 4 = 18, then what is the value of x + y + z - 34?",
            "imageInQuestion": "",
            "options": ["-28", "-14", "-31", "-45"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "3x + 4y - 2z + 9 = 17 . . . . . . . . (1) 7x + 2y + 11z + 8 = 23 . . . . . . . (2) 5x + 9y + 6z - 4 = 18 . . . . . . . . (3) ____________________________ 15x + 15y + 15z + 13 = 58 (By adding equation (1), (2) & (3)) 15(x + y + z) = 45 x + y + z = 3 x + y + z - 34 = 3 - 34 = -31",
            "rating": "852"
        },
        {
            "id": "A436",
            "question": "Given that x^8 - 34x^4 + 1 = 0, x > 0, what is the value of (x^3 + x^(-3))?",
            "imageInQuestion": "",
            "options": ["5√8", "5√6", "6√8", "6√6"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x4(x4−34+1x4)=0x4+1x4=34x4+1x4+2=36x2+1x2=6x+1x=√8x3+1x3=8√8−3√8x3+1x3=5√8",
            "rating": "42"
        },
        {
            "id": "A437",
            "question": "If x^4+1/x^4=257/16, then find 8/13 * (x^3+1/x^3), where x > 0.",
            "imageInQuestion": "",
            "options": ["5", "4", "6", "8"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x4+1x4=25716(x2+1x2)2=25716+2(x2+1x2)2=(174)2x2+1x2=174x+1x=(174+2)12=52Here x=2Hence 813(x3+1x3)=813(8+18)=813×658=5",
            "rating": "316"
        },
        {
            "id": "A438",
            "question": "If x+1/x=3, x ≠ 0 then the value of x^7+1/x^7 is",
            "imageInQuestion": "",
            "options": ["746", "843", "749", "849"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "x+1x=3,x≠0x2+1x2=32−2=7x4+1x4=72−2=47x3+1x3=33−3×3=27−9=18x7+1x7=(x4+1x4)(x3+1x3)−(x+1x)=47×18−3=846−3=843",
            "rating": "134"
        },
        {
            "id": "A439",
            "question": "If a^2 + b^2 + c^2 = 6.25 and (ab + bc + ca) = 0.52, what is the value of (a + b + c), if (a + b + c) < 0?",
            "imageInQuestion": "",
            "options": ["±2.7", "-2.7", "-2.8", "±2.8"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "a2 + b2 + c2 = 6.25 ab + bc + ca = 0.52 As we know- (a + b + c)2 = a2 + b2 + c2 + 2(ab + bc + ca) (a + b + c)2 = 6.25 + 2 × 0.52 (a + b + c)2 = 6.25 + 1.04 (a + b + c)2 = 7.29 a + b + c = ±2.7 Since a + b + c < 0 then, a + b + c = -2.7",
            "rating": "248"
        },
        {
            "id": "A440",
            "question": "If (x + y)^3 - (x - y)^3 - 3y(2x^2 - 3y^2) = ky^3, then find the value of k.",
            "imageInQuestion": "",
            "options": ["10.5", "8", "11", "10"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Concept used: (a + b)3 = a3 + b3 + 3ab(a + b) (a - b)3 = a3 - b3 - 3ab(a - b) Calculation: (x + y)3 - (x - y)3 - 3y(2x2 - 3y2) = ky3 ⇒ x3 + y3 + 3x2y + 3xy2 - x3 + y3 + 3x2y - 3xy2 - 6x2y + 9y3 = ky3 ⇒ 11y3 = ky3 ⇒ k = 11 ∴ The value of K is 11",
            "rating": "82"
        },
        
    {
      "id": "A441",
      "question": "If x^2+1/x^2=38, then what is the value of (x−1/x)?",
      "imageInQuestion": "",
      "options": ["9", "5", "6", "4"],
      "correctAnswer": "C",
      "imageInSolution": "",
      "solution": "x2+1x2=38x2+1x2−2=38−2(x−1x)2=36x−1x=6",
      "rating": "284"
    },
    {
      "id": "A442",
      "question": "If 5√5x^3 + 2√2y^3 = (Ax + √2y)(Bx^2 + 2y^2 + Cxy), then the value of (A^2 + B^2 - C^2) is:",
      "imageInQuestion": "",
      "options": ["15", "20", "40", "30"],
      "correctAnswer": "B",
      "imageInSolution": "",
      "solution": "5√5x3+2√2y3=(Ax+√2y)(Bx2+2y2+Cxy)(√5x)3+(√2y)3=(√5x+√3y)(5x2+9y2−√10xy)(√5x+√3y)(5x2+9y2−√10xy)=(Ax+√2y)(Bx2+2y2+Cxy)Comparison both side:A=√5B=5C=−√10A2+B2+C2=5+25−10=20",
      "rating": "914"
    },
    {
      "id": "A443",
      "question": "If A = 1 + 2^P and B = 1 + 2^(-P), then what is the value of B?",
      "imageInQuestion": "",
      "options": ["(A+1)/(A−1)", "(A+2)/(A+1)", "A/(A−1)", "(A−2)/(A+1)"],
      "correctAnswer": "C",
      "imageInSolution": "",
      "solution": "A=1+2PB=1+2−PPut P=1A=3,B=32Option C is correctAlternate:A=1+2P......(i)B=1+2−P=1+12P=2P+12P=AA−1(from equation (i))",
      "rating": "612"
    },
    {
      "id": "A444",
      "question": "If x + y + z = 0, then the value of (x² + y² + z²) ÷ (z² - xy) is:",
      "imageInQuestion": "",
      "options": ["1", "2", "-2", "-1"],
      "correctAnswer": "B",
      "imageInSolution": "",
      "solution": "Given x + y + z = 0. Let x = y = 1, z = -2. Then x² + y² + z² = 1 + 1 + 4 = 6. z² - xy = 4 - 1 = 3. Therefore, (x² + y² + z²) ÷ (z² - xy) = 6 ÷ 3 = 2.",
      "rating": "916"
    },
    {
      "id": "A445",
      "question": "The value of (0.325×0.325 + 0.175×0.175 + 25×0.00455)/(5×0.0065×3.25 − 7×0.175×0.025) − 0.5/1.5 is:",
      "imageInQuestion": "",
      "options": ["-3", "3", "-1", "0"],
      "correctAnswer": "B",
      "imageInSolution": "",
      "solution": "0.325×0.325 + 0.175×0.175 + 25×0.004555×0.0065×3.25 − 7×0.175×0.025 − 0.51.5 = (3.35 + 0.175)² × (0.325 − 0.175) × (0.325 + 0.175) − 13 = 0.5000 × 0.150 − 13 = 103 − 13 = 93 = 3.",
      "rating": "180"
    },
    {
      "id": "A446",
      "question": "If √x + 1/√x = 2√2, then x² + 1/x² is equal to:",
      "imageInQuestion": "",
      "options": ["34", "64", "36", "32"],
      "correctAnswer": "A",
      "imageInSolution": "",
      "solution": "Given √(x + 1)/√x = 2√2. Squaring both sides, (x + 1)/x = 8. Therefore, x + 1 = 8x ⇒ 7x = 1 ⇒ x = 1/7. Then x² + 1/x² = (1/7)² + (7)² = 1/49 + 49 = 34.",
      "rating": "170"
    },
    {
      "id": "A447",
      "question": "If x⁴ - 83x² + 1 = 0, then a value of x³ - 1/x³ can be:",
      "imageInQuestion": "",
      "options": ["758", "756", "739", "737"],
      "correctAnswer": "B",
      "imageInSolution": "",
      "solution": "Given x⁴ - 83x² + 1 = 0. Let x² + 1/x² = 83. Then (x + 1/x)² = 83 + 2 = 85 ⇒ x + 1/x = √85. Therefore, (x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x) = 85√85. Hence, x³ + 1/x³ = 85√85 - 3√85 = 82√85 = 756.",
      "rating": "510"
    },
    {
      "id": "A448",
      "question": "If 1 + 9r² + 81r⁴ = 256 and 1 + 3r + 9r² = 32, then find the value of 1 - 3r + 9r².",
      "imageInQuestion": "",
      "options": ["8", "4", "16", "12"],
      "correctAnswer": "A",
      "imageInSolution": "",
      "solution": "Given 1 + 9r² + 81r⁴ = 256 and 1 + 3r + 9r² = 32. Let (1 + 3r + 9r²)(1 - 3r + 9r²) = 1 + 9r² + 81r⁴ - (3r)² = 256 - 9r². Since 1 + 3r + 9r² = 32, then 1 - 3r + 9r² = 256 / 32 = 8.",
      "rating": "382"
    },
    {
      "id": "A449",
      "question": "If x² + 1/x² = 7/4 for x > 0, then what is the value of x³ + 1/x³?",
      "imageInQuestion": "",
      "options": ["3√3/5", "3√15/5", "3√15/8", "3√5/8"],
      "correctAnswer": "C",
      "imageInSolution": "",
      "solution": "Given x² + 1/x² = 74. Adding 2 to both sides, (x + 1/x)² = 76 ⇒ x + 1/x = √76. Then x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = (√76)³ - 3√76 = 76√76 - 3√76 = 73√76 = 3√158.",
      "rating": "614"
    },
    {
      "id": "A450",
      "question": "If y⁴ + 1/y⁴ = 223 and y > 1, then find the value of y² + 1/y²?",
      "imageInQuestion": "",
      "options": ["15", "14", "14.86", "16"],
      "correctAnswer": "A",
      "imageInSolution": "",
      "solution": "Given y⁴ + 1/y⁴ = 223. Let y² + 1/y² = k. Then k² = y⁴ + 2 + 1/y⁴ ⇒ k² = 223 + 2 ⇒ k² = 225 ⇒ k = 15.",
      "rating": "560"
    },{
      "id": "A451",
      "question": "If x - y + z = 0, then find the value of y²/2xz - x²/2yz - z²/2xy?",
      "imageInQuestion": "",
      "options": ["3/2", "1/2", "−6", "−3/2"],
      "correctAnswer": "A",
      "imageInSolution": "",
      "solution": "Given x - y + z = 0 ⇒ x + z = y. Cubing both sides, (x + z)³ = y³ ⇒ x³ + z³ + 3xz(x + z) = y³ ⇒ x³ + z³ + 3xzy = y³. Therefore, y³ - x³ - z³ = 3xyz. Substituting in the expression y²²xz - x²²yz - z²²xy = 3xyz² - 3xyz² = 32.",
      "rating": "590"
    },
    {
      "id": "A452",
      "question": "If x² - 5x + 1 = 0, then the value of (x⁴ + 1/x²) ÷ (x² + 1) is:",
      "imageInQuestion": "",
      "options": ["21", "22", "25", "24"],
      "correctAnswer": "B",
      "imageInSolution": "",
      "solution": "Given x² - 5x + 1 = 0 ⇒ x + 1/x = 5. Then x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 125 - 15 = 110. Therefore, (x⁴ + 1/x²) ÷ (x² + 1) = x(x³ + 1/x³) ÷ (x² + 1) = 110 / 5 = 22.",
      "rating": "84"
    },
    {
      "id": "A453",
      "question": "If a + b + c = 6, a³ + b³ + c³ - 3abc = 342, then what is the value of ab + bc + ca?",
      "imageInQuestion": "",
      "options": ["5", "8", "-7", "-5"],
      "correctAnswer": "C",
      "imageInSolution": "",
      "solution": "Given a + b + c = 6 and a³ + b³ + c³ - 3abc = 342. Let c = 0, then a + b = 6 and a³ + b³ = 342. Using the identity a³ + b³ = (a + b)(a² - ab + b²), we get 342 = 6(a² - ab + b²). Let ab = k, then a² + b² = 36 - 2k. Therefore, 342 = 6(36 - 3k) ⇒ 57 = 36 - 3k ⇒ 3k = -21 ⇒ k = -7. Hence, ab + bc + ca = -7.",
      "rating": "424"
    },
    {
      "id": "A454",
      "question": "If x + y + z = 19, x^2 + y^2 + z^2 = 133, and xz = y^2, x > z > 0, what is the value of (x - z)?",
      "imageInQuestion": "",
      "options": ["0", "5", "-2", "-5"],
      "correctAnswer": "B",
      "imageInSolution": "",
      "solution": "Given x + y + z = 19, x² + y² + z² = 133, and xz = y². We need to find (x - z). Using the identity (x + z)² - (x - z)² = 4xz, we find x - z = 5.",
      "rating": "218"
    },
    {
      "id": "A455",
      "question": "If c−d=(c+d)/5=cd/3 and c, d ≠ 0 then what is the value of cd?",
      "imageInQuestion": "",
      "options": ["1/2", "3/2", "5/2", "5/4"],
      "correctAnswer": "B",
      "imageInSolution": "",
      "solution": "From c−d = c+d5 and c+d5 = cd3, solving gives cd = 32.",
      "rating": "660"
    },
    {
      "id": "A456",
      "question": "If x^2 - 4x + 1 = 0, then what is the value of x^9 + x^7 - 194x^5 - 194x^3?",
      "imageInQuestion": "",
      "options": ["4", "-4", "1", "-1"],
      "correctAnswer": "B",
      "imageInSolution": "",
      "solution": "Using the given quadratic equation, we find x⁴ = 14x² + 1. Substituting back, we get x⁹ + x⁷ - 194x⁵ - 194x³ = -4.",
      "rating": "104"
    },
    {
      "id": "A457",
      "question": "If A = (x−1) /( x+1), then the value of A−1/A is:",
      "imageInQuestion": "",
      "options": ["(x²−1)/(−4(2x+1))", "−4x /( x²−1)", "(x²−1)/(−4(2x−1))", "−4(2x−1) / (x²−1)"],
      "correctAnswer": "B",
      "imageInSolution": "",
      "solution": "Calculating A⁻¹A gives (x−1)² - (x+1)² / (x² - 1) = -4x / (x² - 1).",
      "rating": "150"
    },
    {
      "id": "A458",
      "question": "If x + y = 3, then what is the value of x³ + y³ + 9xy?",
      "imageInQuestion": "",
      "options": ["15", "81", "27", "9"],
      "correctAnswer": "C",
      "imageInSolution": "",
      "solution": "Using the identity (x + y)³ = x³ + y³ + 3xy(x + y), we find x³ + y³ + 9xy = 27.",
      "rating": "512"
    },
    {
      "id": "A459",
      "question": "If x² + 1/x² = 7, then the value of x³ + 1/x³ where x > 0 is equal to:",
      "imageInQuestion": "",
      "options": ["18", "12", "15", "16"],
      "correctAnswer": "A",
      "imageInSolution": "",
      "solution": "Using the identity (x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x), we find x³ + 1/x³ = 18.",
      "rating": "24"
    },
    {
      "id": "A460",
      "question": "If x = 5 + 2√6, then what is the value of √x + 1/√x?",
      "imageInQuestion": "",
      "options": ["2√3", "3√2", "2√6", "6√2"],
      "correctAnswer": "A",
      "imageInSolution": "",
      "solution": "Expressing x as (√3 + √2)², we find √x + 1/√x = 2√3.",
      "rating": "772"
    },
        {
        "id": "A461",
        "question": "If x⁴ + x⁻4 = 194, x > 0, then what is the value of x + 1/x + 2?",
        "imageInQuestion": "",
        "options": ["6", "8", "4", "14"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "Using the identity (x² + 1/x²)² = x⁴ + 1/x⁴ + 2, we find x + 1/x + 2 = 6.",
        "rating": "44"
        },
        {
        "id": "A462",
        "question": "If (a + 4)³ = a³ + 12a² + ka + 64, then what is the value of k?",
        "imageInQuestion": "",
        "options": ["45", "46", "47", "48"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Expanding (a + 4)³ and comparing coefficients, we find k = 48.",
        "rating": "636"
        },
        {
        "id": "A463",
        "question": "If (135√5x² - 2√2y³) ÷ (3√5x - √2y) = Ax² + By² + √10 Cxy, then the value of (A + B - 9C) is:",
        "imageInQuestion": "",
        "options": ["18", "12", "20", "10"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "Expanding and comparing coefficients, we find A = 45, B = 2, C = 3. Thus, A + B - 9C = 20.",
        "rating": "356"
        },
        {
        "id": "A464",
        "question": "If a - b = 4 and a³ - b³ = 88, then find the value of a² - b².",
        "imageInQuestion": "",
        "options": ["6√6", "9√6", "7√6", "8√6"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "a - b = 4, a³ - b³ = 88 then a² - b² = ?\n(a - b)³ = a³ - b³ - 3ab(a - b)\n64 = 88 - 12(ab)\nab = 2\n(a + b)² - (a - b)² = 4ab\n(a + b)² - 16 = 4 × 2\n(a + b)² = 24\n(a + b) = 2√6\na² - b² = (a + b) × (a - b) = 2√6 × 4 = 8√6",
        "rating": "46"
        },
        {
        "id": "A465",
        "question": "If x³ + y³ + z³ = 3(1 + xyz), P = y + z - x, Q = z + x - y and R = x + y - z, then what is the value of P³ + Q³ + R³ - 3PQR?",
        "imageInQuestion": "",
        "options": ["9", "8", "12", "6"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "x³ + y³ + z³ = 3(1 + xyz)\nP = y + z - x, Q = z + x - y, R = x + y - z\nPut y and z = 0\nx³ = 3, P = -x, Q = x, R = x\nP³ + Q³ + R³ - 3PQR = (-x)³ + (x)³ + (x)³ - 3(-x)(x)(x) = x³ + 3x³ = 4x³ = 4 × 3 = 12",
        "rating": "854"
        },
        {
        "id": "A466",
        "question": "If ab(a + b) = 1, then what is the value of 1/a³b³ − a³ − b³?",
        "imageInQuestion": "",
        "options": ["-1", "1", "3", "-3"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "∵ab(a + b) = 1 ⇒ a + b = 1ab.......(i)\nOn cubing both sides ⇒ a³ + b³ + 3ab(a + b) = 1a³b³\n⇒ a³ + b³ + 3ab × 1ab = 1a³b³ (from equation (i))\n⇒ 1a³b³ − a³ − b³ = 3",
        "rating": "488"
        },
        {
        "id": "A467",
        "question": "ab(a - b) + bc(b - c) + ca(c - a) is equal to:",
        "imageInQuestion": "",
        "options": ["(a - b)(b + c)(c - a)", "(a + b)(b - c)(c - a)", "(b - a)(b - c)(c - a)", "(a - b)(b - c)(c - a)"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "ab(a - b) + bc(b - c) + ca(c - a)\nLet c = 0\nab(a - b)\nNow from option C\n(b - a)(b - c)(c - a) = -(a - b)b(-a) = ab(a - b)",
        "rating": "656"
        },
        {
        "id": "A468",
        "question": "If (a + b)/c = 6/5 and (b + c)/a = 9/2, then what is the value of (a + c)/b?",
        "imageInQuestion": "",
        "options": ["9/5", "11/7", "7/11", "7/4"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "(a + b)c = 65\n(b + c)a = 92\n(a + c)b =?\nc = 5, (b + 5) = 92 ⇒ b = 4, a = 2 ⇒ (a + c)b = 2 + 5 × 4 = 74",
        "rating": "16"
        },
        {
        "id": "A469",
        "question": "Simplify (x² + 2x + y²)/(x³ − 5x²) if x + y²/x = 5.",
        "imageInQuestion": "",
        "options": ["5/y²", "7/y²", "−5/y²", "−7/y²"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "Given: x + y²x = 5\nPut y = 2, x = 1\nx² + 2x + y²x³ − 5x² = (1)² + 2×1 + (2)²(1)³ − 5(1)² = 7 − 4\nPut y = 2 in option and option D will satisfy the condition\nAlternative solution:\nx + y²x = 5\nx² − 5x = −y²\nNow, x² + 2x + y²x³ − 5x² = 5x + 2x − y² = 7x − y² = −7y²",
        "rating": "666"
        },
        {
        "id": "A470",
        "question": "If a - b = 18 and a³ - b³ = 324, then find the value of ab.",
        "imageInQuestion": "",
        "options": ["-102", "103", "105", "-104"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "a - b = 18, a³ - b³ = 324\n(a - b)(a² + b² + ab) = 324 ⇒ 18[(a - b)² + 3ab] = 324 ⇒ 324 + 3ab = 18 ⇒ 3ab = 18 - 324 ⇒ 3ab = -306 ⇒ ab = -102",
        "rating": "562"
        },
        {
        "id": "A471",
        "question": "If x - y = 3, then what is the value of x³ - y³ - 9xy?",
        "imageInQuestion": "",
        "options": ["3", "9", "18", "27"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "(x - y) = 3\n(x - y)³ = 27 ⇒ x³ - y³ - 3xy(x - y) = 27 ⇒ x³ - y³ - 9xy = 27",
        "rating": "514"
        },
        {
        "id": "A472",
        "question": "What is the simplified value of (x + 1/x)(x² + 1/x²)(x⁴ + 1/x⁴)(x⁸ + 1/x⁸)(x¹⁶ + 1/x¹⁶) is:",
        "imageInQuestion": "",
        "options": ["(x⁶⁴ − 1/x⁶⁴)/(x − 1/x)", "(x⁸ − 1/x⁸)/(x − 1/x)", "(x¹⁶ − 1/x¹⁶)/(x − 1/x)", "(x³² − 1/x³²)/(x − 1/x)"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "(x + 1/x)(x² + 1/x²)(x⁴ + 1/x⁴)(x⁸ + 1/x⁸)(x¹⁶ + 1/x¹⁶)\n⇒[(x − 1/x)(x + 1/x)(x² + 1/x²)(x⁴ + 1/x⁴)(x⁸ + 1/x⁸)(x¹⁶ + 1/x¹⁶)]x − 1/x\n⇒[(x² − 1/x²)(x² + 1/x²)(x⁴ + 1/x⁴)(x⁸ + 1/x⁸)(x¹⁶ + 1/x¹⁶)]x − 1/x\n⇒[(x⁴ − 1/x⁴)(x⁴ + 1/x⁴)(x⁸ + 1/x⁸)(x¹⁶ + 1/x¹⁶)]x − 1/x\n⇒[(x⁸ − 1/x⁸)(x⁸ + 1/x⁸)(x¹⁶ + 1/x¹⁶)]x − 1/x\n⇒[(x¹⁶ − 1/x¹⁶)(x¹⁶ + 1/x¹⁶)]x − 1/x\n⇒x³² − 1/x³²x − 1/x",
        "rating": "490"
        },
        {
        "id": "A473",
        "question": "If A = ((0.1)³ + (0.2)³ + (0.3)³ + 3(0.005 + 0.016 + 0.027) + 0.036)/((0.1)² + (0.2)² + (0.3)² + 0.04 + 0.06 + 0.12) then the value of 60A is:",
        "imageInQuestion": "",
        "options": ["20", "60", "36", "30"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "A = (0.1)³ + (0.2)³ + (0.3)³ + 3(0.005 + 0.016 + 0.027) + 0.036(0.1)² + (0.2)² + (0.3)² + 0.04 + 0.06 + 0.12\nA = 10⁻³[1³ + 2³ + 3³ + 3(5 + 16 + 27) + 36]10⁻²[1² + 2² + 3² + 4 + 6 + 12]\nA = 1 + 8 + 27 + 144 + 36\n10⁻²[1 + 4 + 9 + 4 + 6 + 12]\nA = 216\n10⁻² × 36\nA = 610\nHence, 60A = 60 × 610 = 36",
        "rating": "224"
        },
        {
        "id": "A474",
        "question": "If a = 1 + √3, b = 1 - √3, then what is the value of a² + b²?",
        "imageInQuestion": "",
        "options": ["4", "8", "0", "2"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "a = 1 + √3 ∴ a² = 1 + 3 + 2√3; b = 1 - √3 ∴ b² = 1 + 3 - 2√3; ∴ a² + b² = 8",
        "rating": "48"
        },
        {
        "id": "A475",
        "question": "If A = (0.216 + 0.008)/(0.36 + 0.04−0.12) and B = (0.729−0.027)/(0.81+0.09+0.27), then what is the value of (A² + B²)²?",
        "imageInQuestion": "",
        "options": ["0.8", "1", "1.4", "2.2"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "A = (0.6)³ + (0.2)³(0.6)² + (0.2)² - (0.6)(0.2) = 0.8; B = (0.9)³ - (0.3)³(0.9)² + (0.3)² + (0.9)(0.3) = 0.6; ∴ (A² + B²)² = [(0.8)² + (0.6)²]² = 1² = 1",
        "rating": "118"
        },
        {
        "id": "A476",
        "question": "If 2x² - 7x + 5 = 0, then what is the value of x² + 25/4x²?",
        "imageInQuestion": "",
        "options": ["512", "714", "912", "934"],
        "correctAnswer": "B",
        "imageInSolution": "",
        "solution": "2x² - 7x + 5 = 0; 2x + 5x = 7x; 2x = 7 - 5x; (72x)² = 494x² + 254x² = 714",
        "rating": "516"
        },
        {
        "id": "A477",
        "question": "If 4pxy = (x + 2y)² - (x - 2y)², then what will be the value of p?",
        "imageInQuestion": "",
        "options": ["0.5", "0.25", "4", "2"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "4pxy = (x + 2y)² - (x - 2y)² = 8xy; ∴ p = 2",
        "rating": "564"
        },
        {
        "id": "A478",
        "question": "If 3x² - 9x + 3 = 0, then what is the value of (x + 1/x)³?",
        "imageInQuestion": "",
        "options": ["9", "729", "81", "27"],
        "correctAnswer": "D",
        "imageInSolution": "",
        "solution": "3x² - 9x + 3 = 0; 3(x - 3 + 1/x) = 0; x + 1/x = 3; ∴ (x + 1/x)³ = 27",
        "rating": "518"
        },
        {
        "id": "A479",
        "question": "If x - 1/x = 1, then what is the value of 1/x(1/(x - 1) - 1/(x + 1) + 1/(x² + 1) - 1/(x² - 1)?",
        "imageInQuestion": "",
        "options": ["±√5x", "2/5x", "±2√5x", "±√5/2x"],
        "correctAnswer": "C",
        "imageInSolution": "",
        "solution": "x - 1/x = 1; x + 1/x = ±√5; 1/x(2x² + 2 - 2(x² + 1)(x² - 1)) = ±2√5x",
        "rating": "406"
        },
        {
        "id": "A480",
        "question": "If 2x² + 5x + 1 = 0, then one of the values of x - 1/2x is:",
        "imageInQuestion": "",
        "options": ["√17/2", "5/2", "√13/2", "13/2"],
        "correctAnswer": "A",
        "imageInSolution": "",
        "solution": "2x² + 5x + 1 = 0; x - 1/2x = √( (-5)² - 4*2*1 ) = √172",
        "rating": "566"
        },
        {
            "id": "A481",
            "question": "If x⁴ - 6x² - 1 = 0, then the value of x⁶ - 5x² + 5x² - 1/x⁶ + 5 is:",
            "imageInQuestion": "",
            "options": ["219", "209", "204", "239"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "x⁴ - 6x² - 1 = 0; x⁶ - 1/x⁶ - 5(x² - 1/x²) + 5 = 234 - 30 + 5 = 209",
            "rating": "918"
        },
        {
            "id": "A482",
            "question": "If a + b + c = -11, then what is the value of (a + 4)³ + (b + 5)³ + (c + 2)³ - 3(a + 4)(b + 5)(c + 2)?",
            "imageInQuestion": "",
            "options": ["-1331", "-121", "0", "1331"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Given a + b + c = -11; (a + 4)³ + (b + 5)³ + (c + 2)³ - 3(a + 4)(b + 5)(c + 2) = 0",
            "rating": "232"
        },
        {
            "id": "A483",
            "question": "If x - 1/x = 5, x ≠ 0, then what is the value of (x⁶ + 3x³ - 1)/(x⁶ - 8x³ - 1)?",
            "imageInQuestion": "",
            "options": ["3/8", "13/12", "4/9", "11/13"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "x - 1/x = 5; x³ - 1/x³ = 140; x⁶ + 3x³ - 1/x⁶ - 8x³ - 1 = 1431 - 8 = 1312",
            "rating": "962"
        },
        {
            "id": "A484",
            "question": "If a + a² + a³ - 1 = 0, then what is the value of a³ + 1/a?",
            "imageInQuestion": "",
            "options": ["1", "4", "2", "3"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "a + a² + a³ - 1 = 0 ⇒ a³ = 1 - a² - a . . . . . . . . (i)\na + a² + a³ = 1 on dividing by a ⇒ a² + a + 1 = 1/a . . . . . . . . (ii)\nAdd equation (i) & (ii), a³ + 1/a = 1 - a² - a + a² + a + 1 = 2",
            "rating": "638"
        },
        {
            "id": "A485",
            "question": "If x(3−2x)=3x, then the value of x³−1/x³ is equal to:",
            "imageInQuestion": "",
            "options": ["8/27", "61/27", "62/27", "52/27"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x(3−2x)=3x ⇒ 3x−2=3x ⇒ 3(x−1x)=2 ⇒ 2x−1x=2 ⇒ (2x)³−1x³=(2³) + 3*(2)³x³−1x³=827+2x³−1x³=6227",
            "rating": "272"
        },
        {
            "id": "A486",
            "question": "If (x⁸ + 1)/x⁴ = 14, then the value of (x¹² + 1)/x⁶ is:",
            "imageInQuestion": "",
            "options": ["16", "14", "52", "64"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x⁸ + 1/x⁴ = 14 ⇒ x⁴ + 1/x⁴ = 4 ⇒ x⁶ + 1/x⁶ = 43−3×4x⁶ + 1/x⁶=64−12x¹² + 1/x⁶=52",
            "rating": "740"
        },
        {
            "id": "A487",
            "question": "If (x + y)/z = 2, then what is the value of y/(y−z) + x(x−z)?",
            "imageInQuestion": "",
            "options": ["0", "1", "2", "-1"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "Take x = 3, y = 1, z = 2, satisfy the equation ∴y(y−z) + x(x−z) ⇒1−1 + 3−1=2",
            "rating": "774"
        },
        {
            "id": "A488",
            "question": "If x + 16/x = 8, then the value of x² + 32/x² is:",
            "imageInQuestion": "",
            "options": ["20", "24", "16", "18"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "x + 1/6x = 8 ⇒ at x=4 it satisfy ⇒x² + 32x²=4² + 324²=16 + 2=18",
            "rating": "742"
        },
        {
            "id": "A489",
            "question": "If x + 3y − z/2 = 6, x + 2(2y + 3z)/3 = 33 and (x + y + z)/7 + 2z = 9 then what is the value of 46x + 131y?",
            "imageInQuestion": "",
            "options": ["414", "364", "384", "464"],
            "correctAnswer": "A",
            "imageInSolution": "",
            "solution": "x + 3y − 2z = 4 ⇒ 2x + 6y − z = 12........(i)\nx + 2(2y + 3z) = 33 ⇒3x + 4y + 6z = 99........(ii)\n17(x + y + z) + 2z = 9 ⇒x + y + z + 14z = 63 ⇒x + y + 15z = 63........(iii)\nAdd [21×(i)] + (ii) + (iii) (remove z)\n21(2x + 6y − z) = 252\n3x + 4y + 6z = 99\nx + y + 15z = 63\n_46x + 131y = 414",
            "rating": "240"
        },
        {
            "id": "A490",
            "question": "If √x + 1/√x = 3, then the value of x³ + 1/x³ is:",
            "imageInQuestion": "",
            "options": ["326", "322", "324", "422"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "√x + 1/√x = 3 ⇒x + 1/x = 7 ⇒x³ + 1/x³ = 73−3×7=343−21=322",
            "rating": "744"
        },
        {
            "id": "A491",
            "question": "If a + b = 5 and ab = 3, then (a³ + b³) is equal to:",
            "imageInQuestion": "",
            "options": ["70", "75", "80", "65"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "a + b = 5, ab = 3 ⇒(a³ + b³) = (a + b)[(a + b)² - 3ab] = 5[52 - 3 × 3] = 5(25 - 9) = 80",
            "rating": "520"
        },
        {
            "id": "A492",
            "question": "If (4a - 3b) = 1, ab = 1/2 where a > 0 and b > 0, what is the value of (64a³ + 27b³)?",
            "imageInQuestion": "",
            "options": ["15", "25", "30", "35"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "(4a - 3b) = 1, ab = 12 ⇒Squaring both side (4a - 3b)² = (1)² ⇒16a² + 9b² - 2(4a)(3b) = 1 ⇒16a² + 9b² - 24ab = 1 ⇒16a² + 9b² - 24(12) = 1 ⇒16a² + 9b² - 288 = 1 ⇒16a² + 9b² = 289 ⇒Adding 12 both side ⇒16a² + 9b² + 12 = 301 ⇒(4a)² +(3b)² + 2(4a)(3b) = 25 ⇒(4a + 3b)² = 25 ⇒4a + 3b = 5 ⇒Cubing both side ⇒64a³ + 27b³ = 125 - 3(4a)(3b)(4a + 3b) ⇒64a³ + 27b³ = 125 - 90 ⇒64a³ + 27b³ = 35",
            "rating": "334"
        },
        {
            "id": "A493",
            "question": "If (5√5x³ - 81√3y³) ÷ (√5x - 3√3y) = (Ax² + By² + Cxy), then the value of (6A + B - √15 C) is:",
            "imageInQuestion": "",
            "options": ["10", "9", "15", "12"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "5√5x³−81√3y³÷√5x−3√3y=(Ax²+By²+Cxy)⇒(√5x)³−(3√3y)³√5x−3√3y=Ax²+By²+Cxy⇒(√5x−3√3y)(5x²+27y²+3√15xy)√5x−3√3y=Ax²+By²+Cxy⇒5x²+27y²+3√15xy=Ax²+By²+Cxy⇒ Comparison Coefficient A=5,B=27,C=3√15(6A+B−√15C)=6×5+27−45=30+27−45=12",
            "rating": "358"
        },
        {
            "id": "A494",
            "question": "If 4(4x + 5) > 2x - 1 > 4x - 3, then the value of x is:",
            "imageInQuestion": "",
            "options": ["2", "3", "-2", "0"],
            "correctAnswer": "D",
            "imageInSolution": "",
            "solution": "4(4x + 5) > 2x - 1 > 4x - 3\n16x + 20 > 2x - 1\n14x > -21\nx > −32\n2x - 1 > 4x - 3\n2x < 2\nx < 1\n−32 < x < 1\nOnly 0 lies between (-1.5, 1)\nGo through option D\nx = 0 satisfied",
            "rating": "592"
        },
        {
            "id": "A495",
            "question": "If 4[(17)^3−(7)^3](17^2+7^2+p)=40, then what is the value of p?",
            "imageInQuestion": "",
            "options": ["-119", "-129", "119", "129"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "4[(17)3−(7)3](172+72+p)=40\nWe know,[a3−b3=(a−b)(a2+ab+b2)]\n4[(17−7)(172+72+17×7)]\n172+72+p=40\n172+72+119=40\np=119",
            "rating": "286"
        },
        {
            "id": "A496",
            "question": "If (3(x^2+1)−7x)/3x=6, x ≠ 0 the value of √x+1/√x is:",
            "imageInQuestion": "",
            "options": ["√(35/3)", "√(31/3)", "√(11/3)", "√(25/3)"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "3(x2+1)−7x3x=6\n3x2+3−7x=18x3x2+3=25x3(x2+1)=25x\nDivided by 'x'\n3(x+1x)=25x+1x=25x+1x+2=253\n(x+1x)2=253+2(√x+1√x)2=313\n√x+1√x=√313",
            "rating": "312"
        },
        {
            "id": "A497",
            "question": "If x = 255, y = 256, z = 257, then find the value of x3 + y3 + z3 - 3xyz.",
            "imageInQuestion": "",
            "options": ["1984", "2304", "1876", "1378"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "x3+y3+z3−3xyz=(x+y+z)2[(x−y)2+(y−z)2+(z−x)2]\n255+256+257=768\n(768)2[1+1+4]=768×62=4608\n4608=2304",
            "rating": "896"
        },
        {
            "id": "A498",
            "question": "If √(1−p^2)(1−q^2)=(√3)/2, then what is the value of √(2p^2+2q^2+2pq+√(2p^2+2q^2−2pq))?",
            "imageInQuestion": "",
            "options": ["2", "√2", "1", "None of these"],
            "correctAnswer": "B",
            "imageInSolution": "",
            "solution": "√(1−p2)(1−q2)=√32........(i)\nPut value of p and q\np=0,q=1/2\nEquation (i) is satisfying\nThen, √(2p2+2q2+2pq+√(2p2+2q2−2pq))=\n√0+2/4+0+√0+2/4−0=\n√2+√2=2√2=√2",
            "rating": "288"
        },
        {
            "id": "A499",
            "question": "If (4x + 2y)^3 + (4x - 2y)^3 = 16(A(x^3) + Bx(y^2) ), then what is the value of √(A^2+B^2)/2?",
            "imageInQuestion": "",
            "options": ["8", "3", "5", "7"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "(4x + 2y)3 + (4x - 2y)3 = 16(Ax3 + Bxy2)\n⇒ (4x)3 + (2y)3 + 3 × 4x × 2y(4x + 2y) + (4x)3 - (2y)3 - 3 × 4x × 2y(4x - 2y) = 16(Ax3 + Bxy2)\n⇒ 2(4x)3 + 96x2y + 48xy2 - 96x2y + 48xy2 = 16(Ax3 + Bxy2)\n⇒ 128x3 + 96xy2 = 16(Ax3 + Bxy2)\n⇒ 16(8x3 + 6xy2) = 16(Ax3 + Bxy2)\nOn comparing on both side- A = 8 & B = 6\nThen, 12√(A2+B2)=12√(64+36)=12×10=5 Answer",
            "rating": "640"
        },
        {
            "id": "A500",
            "question": "If x+4/x−4=0, then the value of x^2 - 4 is equal to:",
            "imageInQuestion": "",
            "options": ["2", "4", "0", "1"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "x+4x=4x=2\nSo, x2−4=?\nx2−4=4−4=0",
            "rating": "132"
        },
        {
            "id": "A501",
            "question": "If 4x^2 - 6x + 1 = 0, then the value of (8x)^3+1/(8x^3) is:",
            "imageInQuestion": "",
            "options": ["36"," 13","18","11"],
            "correctAnswer": "C",
            "imageInSolution": "",
            "solution": "4x2−6x+1=0\n2x(2x−3+12x)=0\n2x+12x=38x3+18x3=27−3×38x3+18x3=18",
            "rating": "746"
        }
  
]

// Export the questions array
export default algebraQuestions;

// Helper function to get questions by rating range
export const getQuestionsByRating = (minRating, maxRating) => {
  return algebraQuestions.filter(q => q.rating >= minRating && q.rating <= maxRating);
};

// Helper function to get a question by ID
export const getQuestionById = (id) => {
  return algebraQuestions.find(q => q.id === id);
};

// Helper function to get random question from rating range
export const getRandomQuestionInRange = (minRating, maxRating, excludeIds = []) => {
  // First try to get questions within the specified range
  let availableQuestions = algebraQuestions.filter(
    q => q.rating >= minRating && 
    q.rating <= maxRating && 
    !excludeIds.includes(q.id)
  );
  
  // If no questions in range, find the next available question after the range
  if (availableQuestions.length === 0) {
    availableQuestions = algebraQuestions.filter(
      q => q.rating > maxRating && 
      !excludeIds.includes(q.id)
    );
    
    // Sort by rating to get the closest question above the range
    availableQuestions.sort((a, b) => a.rating - b.rating);
    
    // Return the first question (closest to the range)
    if (availableQuestions.length > 0) {
      return availableQuestions[0];
    }
    
    // If still no questions, try questions below the range
    availableQuestions = algebraQuestions.filter(
      q => q.rating < minRating && 
      !excludeIds.includes(q.id)
    );
    
    // Sort by rating in descending order to get closest to range
    availableQuestions.sort((a, b) => b.rating - a.rating);
  }
  
  if (availableQuestions.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * availableQuestions.length);
  return availableQuestions[randomIndex];
}; 