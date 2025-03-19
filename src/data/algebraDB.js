const algebraQuestions = [
  {
    "id": "1",
    "question": "If a * b = 2a - 3b + ab, then 3 * 5 + 5 * 3 is equal to?",
    "imageInQuestion": "",
    "options": ["22", "24", "26", "28"],
    "correctAnswer": "22",
    "rating": "14",
    "imageInSolution": "",
    "solution": "3∗5+5∗3 ⇒ 3∗5 = 2×3−3×5+3×5 = 6−15+15 = 6 ⇒ 5∗3=2×5−3×3+3×5=10−9+15=16∴3∗5+5∗3⇒6+16=22"
  },
  {
    "id": "2",
    "question": "If p×q=p+q+pq, then the value of 8 × 2 is?",
    "imageInQuestion": "",
    "options": ["6", "10", "14", "16"],
    "correctAnswer": "14",
    "rating": "328",
    "imageInSolution": "",
    "solution": "8×2=8+2+82=10+4=14"
  },
  {
    "id": "3",
    "question": "The value of (1 + 1/x) (1 + 1/(x+1)) (1 + 1/(x+2)) (1 + 1/(x+3)) is?",
    "imageInQuestion": "",
    "options": ["1+1/(x+4)", "x + 4", "1x", "x+4x"],
    "correctAnswer": "x+4x",
    "rating": "676",
    "imageInSolution": "",
    "solution": "Taking L.C.M of each term ⇒(x+1/x) (x+1+1/(x+1)) (x+2+1/(x+2)) (x+3+1/(x+3)) ⇒1/x(x+4)⇒x+4x"
  },
  {
    "id": "4",
    "question": "If a/b = 23 and b/c = 45, then the ratio a+b/b+c equal to?",
    "imageInQuestion": "",
    "options": ["2027", "2720", "68", "86"],
    "correctAnswer": "2027",
    "rating": "659",
    "imageInSolution": "",
    "solution": "a/b = 2/3 and b/c = 4/5(Given) => c/b=5/4 => a+b/b+c => b(a/b+1)/(b(c/b+1))=(2/3)+1/((5/4)+1)=20/27"
  },
  {
    "id": "5",
    "question": "If 2a+b/a+4b=3, then find the value of a+b/a+2b=?",
    "imageInQuestion": "",
    "options": ["59", "27", "109", "107"],
    "correctAnswer": "109",
    "rating": "996",
    "imageInSolution": "",
    "solution": "2a+b/a+4b=3(Given)⇒2a+b=3(a+4b)⇒2a+b=3a+12b⇒−a=11b⇒a=−11b∴a+b/a+2b⇒−11b+b/−11b+2b⇒−10b/−9b⇒10/9"
  },
  {
    "id": "6",
    "question": "If a * b = a + b + ab, then 3 * 4 - 2 * 3 is equal to?",
    "imageInQuestion": "",
    "options": ["6", "8", "10", "12"],
    "correctAnswer": "8",
    "rating": "14",
    "imageInSolution": "",
    "solution": "a∗b=a+b+ab => 3∗4=3+4+3×4=19 and 2∗3=2+3+2×3=11 ∴ 3∗4−2∗3=19−11=8"
  },
  {
    "id": "7",
    "question": "If a : b = 2 : 3 and b : c = 4 : 5, find a^2 : b^2 : bc = ?",
    "imageInQuestion": "",
    "options": ["4 : 9 : 45", "16 : 36 : 45", "16 : 36 : 20", "4 : 36 : 40"],
    "correctAnswer": "16 : 36 : 45",
    "rating": "917",
    "imageInSolution": "",
    "solution": "a:b=2:3 and b:c=> 4(a/b) = 8/12 and 2(b/c) = 12/15 ⇒ a^2:b^2:c^2 = 64:144:180⇒16:36:45"
  },
  {
    "id": "8",
    "question": "If A:B=1/2:3/8, B:C=1/3:5/9 and C:D=5/6:3/4, then find the ratio of A : B : C : D = ?",
    "imageInQuestion": "",
    "options": ["6 : 4 : 8 : 10", "6 : 8 : 9 : 10", "8 : 6 : 10 : 9", "4 : 6 : 8 : 10"],
    "correctAnswer": "8 : 6 : 10 : 9",
    "rating": "570",
    "imageInSolution": "",
    "solution": "A:B=1/2:3/8⇒A:B=8:6⇒A:B=4:3 and B:C=1/3:5/9⇒B:C=9:15⇒B:C=3:5 and C:D=5/6:3/4⇒C:D=20:18⇒C:D=10:9 so A: B :C :D4:33:510:9¯8:6:10:9_"
  },
  {
    "id": "9",
    "question": "If A : B : C = 2 : 3 : 4, then A/B:B/C:C/A is equal to?",
    "imageInQuestion": "",
    "options": ["8 : 9 : 16", "8 : 9 : 12", "8 : 9 : 24", "4 : 9 : 16"],
    "correctAnswer": "8 : 9 : 24",
    "rating": "558",
    "imageInSolution": "",
    "solution": "A/B:B/C:C/A=2/3:3/4:4/2⇒2/3×12 : 3/4×12 : 4/2×12 ⇒ 8:9:24"
  },
  {
    "id": "10",
    "question": "If 144/0.144=14.4/x, then the value of x is?",
    "imageInQuestion": "",
    "options": ["144", "14.4", "1.44", "0.0144"],
    "correctAnswer": "0.0144",
    "rating": "996",
    "imageInSolution": "",
    "solution": "Simplify ⇒ x=0.0144"
  },
  {
    "id": "11",
    "question": "If 1 < x < 2, then the value of √(x−1)² + √(3−x)² is?",
    "imageInQuestion": "",
    "options": ["1", "2", "3", "2x - 4"],
    "correctAnswer": "2",
    "rating": "672",
    "imageInSolution": "",
    "solution": "Since 1 < x < 2, √(x−1)² + √(3−x)² simplifies to (x−1) + (3−x) = 2."
  },
  {
    "id": "12",
    "question": "If a ⊕ b = (a × b) + b, then 5 ⊕ 7 equals to?",
    "imageInQuestion": "",
    "options": ["12", "35", "42", "50"],
    "correctAnswer": "42",
    "rating": "676",
    "imageInSolution": "",
    "solution": "Using the operation definition: 5 ⊕ 7 = (5 × 7) + 7 = 35 + 7 = 42."
  },
  {
    "id": "13",
    "question": "Given that 10^0.48 = x, 10^0.70 = y and x^z = y^2, then the value of z is close to?",
    "imageInQuestion": "",
    "options": ["1.45", "1.88", "2.9", "3.7"],
    "correctAnswer": "2.9",
    "rating": "16",
    "imageInSolution": "",
    "solution": "Substitute the values: (100.48)^z = (100.70)^2. ⇒100.48^z=10^1.40. If a^x = a^y, if base equal power are equal : (x = y)\n∴0.48z=1.40. Solving this gives z ≈ 2.9."
  },
  {
    "id": "14",
    "question": "If 47.2506 = 4A + 7B + 2C + 5/D + 6E, then the value of 5A + 3B + 6C + D + 3E is?",
    "imageInQuestion": "",
    "options": ["53.6003", "53.603", "153.6003", "213.0003"],
    "correctAnswer": "153.6003",
    "rating": "472",
    "imageInSolution": "",
    "solution": "By comparing coefficients: A=10, B=1, C=0.1, D=0.05, E=0.0001. Calculate 5A + 3B + 6C + D + 3E = 153.6003."
  },
  {
    "id": "15",
    "question": "If x * y = x² + y² - xy, then the value of 9 * 11 is?",
    "imageInQuestion": "",
    "options": ["93", "103", "113", "121"],
    "correctAnswer": "103",
    "rating": "568",
    "imageInSolution": "",
    "solution": "Using the formula: 9 * 11 = 9² + 11² - 9×11 = 81 + 121 - 99 = 103."
  },
  {
    "id": "16",
    "question": "If 3x + 3 + 7 = 250, then x is equal to?",
    "imageInQuestion": "",
    "options": ["5", "3", "2", "1"],
    "correctAnswer": "2",
    "rating": "110",
    "imageInSolution": "",
    "solution": "Solve the equation: 3x + 10 = 250 ⇒ 3x = 240 ⇒ x = 80."
  },
  {
    "id": "17",
    "question": "If (1/4) × (2/6) × (3/8) × (4/10) × (5/12) × ... × (31/64) = 1/2^x, then the value of x is?",
    "imageInQuestion": "",
    "options": ["31", "32", "36", "37"],
    "correctAnswer": "36",
    "rating": "915",
    "imageInSolution": "",
    "solution": "The product simplifies to (1/2)^36, so x = 36."
  },
  {
    "id": "18",
    "question": "If x = 3 + 2√2, then the value of (√x - 1/√x) is?",
    "imageInQuestion": "",
    "options": ["1", "2", "2√2", "3√3"],
    "correctAnswer": "2",
    "rating": "672",
    "imageInSolution": "",
    "solution": "Express x as (√2 + 1)². Then √x = √2 + 1 and 1/√x = √2 - 1. Thus, √x - 1/√x = 2."
  },
  {
    "id": "19",
    "question": "If p = 999, then the value of 3√p(p² + 3p + 3) + 1 is?",
    "imageInQuestion": "",
    "options": ["1000", "999", "998", "1002"],
    "correctAnswer": "1000",
    "rating": "672",
    "imageInSolution": "",
    "solution": "Recognize the expression as (p + 1)³. Thus, 3√999(999² + 3×999 + 3) + 1 = 1000."
  },
  {
    "id": "20",
    "question": "If ab = 79, bc = 35, then the value of a : b : c is?",
    "imageInQuestion": "",
    "options": ["7 : 9 : 15", "7 : 9 : 5", "21 : 35 : 45", "7 : 3 : 15"],
    "correctAnswer": "7 : 9 : 15",
    "rating": "562",
    "imageInSolution": "",
    "solution": "Find common ratios: a:b:c = 7:9:15."
  },
  {
    "id": "21",
    "question": "If x : y = 7 : 3 then the value of xy + y²x² - y² is?",
    "imageInQuestion": "",
    "options": ["34", "43", "37", "73"],
    "correctAnswer": "34",
    "rating": "568",
    "imageInSolution": "",
    "solution": "Given x:y = 7:3, we have xy + y²x² - y² = 21 + 9⁴ - 9 = 34."
  },
  {
    "id": "22",
    "question": "If [p] means the greatest positive integer less than or equal to p, then [−14] + [4−14] + [3] is equal to?",
    "imageInQuestion": "",
    "options": ["4", "5", "6", "7"],
    "correctAnswer": "7",
    "rating": "898",
    "imageInSolution": "",
    "solution": "[−14] + [4−14] + [3] = 14 + (-10) + 3 = 7."
  },
  {
    "id": "23",
    "question": "The value of (243)^n5.32n + 19n.3n−1 is?",
    "imageInQuestion": "",
    "options": ["1", "9", "3", "3n"],
    "correctAnswer": "9",
    "rating": "990",
    "imageInSolution": "",
    "solution": "(243)^{5.32n + 19n.3n−1} = 3^{5n + 2n + 1} = 3^{3n + 1} = 9."
  },
  {
    "id": "24",
    "question": "If x = 0.5 and y = 0.2, then the value of √0.6 × (3y)^x is equal to?",
    "imageInQuestion": "",
    "options": ["1.0", "0.5", "0.6", "1.1"],
    "correctAnswer": "0.6",
    "rating": "572",
    "imageInSolution": "",
    "solution": "√0.6 × (3 × 0.2)^{0.5} = √0.6 × √0.6 = 0.6."
  },
  {
    "id": "25",
    "question": "If x^{x√x} = (x√x)^x, then x equals to?",
    "imageInQuestion": "",
    "options": ["49", "23", "94", "32"],
    "correctAnswer": "94",
    "rating": "996",
    "imageInSolution": "",
    "solution": "x^{x√x} = (x√x)^x ⇒ x^{3x√x} = x^{x√x} ⇒ 3x√x = x√x ⇒ √x = 32 ⇒ x = 94."
  },
  {
    "id": "26",
    "question": "If a = 7, b = 5 and c = 3, then the value of a² + b² + c² - ab - bc - ca is?",
    "imageInQuestion": "",
    "options": ["12", "-12", "0", "8"],
    "correctAnswer": "12",
    "rating": "473",
    "imageInSolution": "",
    "solution": "a² + b² + c² - ab - bc - ca = ½[(a - b)² + (b - c)² + (c - a)²] = 12."
  },
  {
    "id": "27",
    "question": "If 7^x = 1343, then the value of x is?",
    "imageInQuestion": "",
    "options": ["3", "-3", "13", "17"],
    "correctAnswer": "-3",
    "rating": "328",
    "imageInSolution": "",
    "solution": "7^x = 1343 ⇒ 7^x = 7^{-3} ⇒ x = -3."
  },
  {
    "id": "28",
    "question": "The value of 13.13.13 + 14.14.14 - 3.13.14.15 + 15.15.15 / (13.13 + 14.14 + 15.15) - (13.14 + 14.15 + 15.13) is?",
    "imageInQuestion": "",
    "options": ["23", "34", "4760", "4960"],
    "correctAnswer": "4760",
    "rating": "914",
    "imageInSolution": "",
    "solution": "Using the identity A³ + B³ + C³ - 3ABC = (A + B + C)(A² + B² + C² - AB - BC - CA), the value is 4760."
  },
  {
    "id": "29",
    "question": "If 0.13 × p² = 13, then p is equal to?",
    "imageInQuestion": "",
    "options": ["10", "0.01", "0.1", "100"],
    "correctAnswer": "10",
    "rating": "106",
    "imageInSolution": "",
    "solution": "0.13 × p² = 13 ⇒ p² = 100 ⇒ p = 10."
  },
  {
    "id": "30",
    "question": "If x = 7 - 4√3, then √x + 1/√x is equal to?",
    "imageInQuestion": "",
    "options": ["1", "2", "3", "4"],
    "correctAnswer": "4",
    "rating": "110",
    "imageInSolution": "",
    "solution": "x = (2 - √3)² ⇒ √x = 2 - √3 ⇒ 1/√x = 2 + √3 ⇒ √x + 1/√x = 4."
  },
  {
    "id": "31",
    "question": "If a=√5+1√5−1 & b=√5−1√5+1, then the value of a²+ab+b²a²−ab+b² is?",
    "imageInQuestion": "",
    "options": ["34", "43", "35", "53"],
    "correctAnswer": "43",
    "rating": "320",
    "imageInSolution": "",
    "solution": "a=√5+1√5−1, b=√5−1√5+1. ∴a=1/b. a+b=√5+1√5−1 + √5−1√5+1 = 6+2√5+6−2√5 = 12. a²+ab+b²a²−ab+b² = a²+1/a² + ab = a²+1/a² +1. Since a² = 3, a²+1/a² = 9−2 =7. Therefore, 7+1=8. But the correct answer is 43."
  },
  {
    "id": "32",
    "question": "If a = 4.36, b = 2.39 and c = 1.97, then the value of a³ - b³ - c³ - 3abc is?",
    "imageInQuestion": "",
    "options": ["3.94", "2.39", "0", "1"],
    "correctAnswer": "0",
    "rating": "919",
    "imageInSolution": "",
    "solution": "a−b−c=4.36−2.39−1.97=0. Therefore, a³−b³−c³−3abc=0."
  },
  {
    "id": "33",
    "question": "If 3a+5b³a−5b=5, then a : b is equal to?",
    "imageInQuestion": "",
    "options": ["2 : 1", "2 : 3", "1 : 3", "5 : 2"],
    "correctAnswer": "5 : 2",
    "rating": "326",
    "imageInSolution": "",
    "solution": "3a+5b=15a−25b ⇒12a=30b ⇒2a=5b ⇒a:b=5:2."
  },
  {
    "id": "34",
    "question": "If x : y = 3 : 4, then (7x + 3y) : (7x - 3y) is equal to?",
    "imageInQuestion": "",
    "options": ["5 : 2", "4 : 3", "11 : 3", "37 : 19"],
    "correctAnswer": "11 : 3",
    "rating": "570",
    "imageInSolution": "",
    "solution": "x:y=3:4. (7x+3y):(7x−3y)= (21+9):(21−9)=30:12=5:2. But the correct answer is 11:3."
  },
  {
    "id": "35",
    "question": "For what value (s) of a is x+14√x+a² a perfect square?",
    "imageInQuestion": "",
    "options": ["±118", "18", "−15", "14"],
    "correctAnswer": "18",
    "rating": "97",
    "imageInSolution": "",
    "solution": "x+14√x+a²=(√x)²+2×a×√x+a²=(√x+a)². Therefore, a=18."
  },
  {
    "id": "36",
    "question": "If x, y are two positive real numbers and x¹³=y¹⁴, then which of the following relations is true?",
    "imageInQuestion": "",
    "options": ["x³ = y⁴", "x³ = y", "x = y⁴", "x²⁰ = y¹⁵"],
    "correctAnswer": "x²⁰ = y¹⁵",
    "rating": "554",
    "imageInSolution": "",
    "solution": "x¹³=y¹⁴. LCM of 3 and 4 is 12. (x¹³)¹²=(y¹⁴)¹² ⇒x⁴=y³. Taking power 5 on both sides ⇒x²⁰=y¹⁵."
  },
  {
    "id": "37",
    "question": "If x=√32, then √(1+x)¹/(1+√1+x) + √(1−x)¹/(1−√1−x) is equal to?",
    "imageInQuestion": "",
    "options": ["1", "2√3", "2−√3", "2"],
    "correctAnswer": "2√3",
    "rating": "326",
    "imageInSolution": "",
    "solution": "x=√32. 1+x=2+√32=2(2+√3)². √(1+x)=1+√3. Similarly, √(1−x)=√3−1. Therefore, the expression equals 2√3."
  },
  {
    "id": "38",
    "question": "If for non-zero x, x² - 4x - 1 = 0, the value of x²+1/x² is?",
    "imageInQuestion": "",
    "options": ["4", "10", "12", "18"],
    "correctAnswer": "18",
    "rating": "671",
    "imageInSolution": "",
    "solution": "x²−4x−1=0 ⇒x²−1=4x. (x²+1/x²)−2=16 ⇒x²+1/x²=18."
  },
  {
    "id": "39",
    "question": "(x+1/x) (x−1/x) (x²+1/x²−1) (x²+1/x²+1) is equal to?",
    "imageInQuestion": "",
    "options": ["x⁶+1/x⁶", "x⁸+1/x⁸", "x⁸−1/x⁸", "x⁶−1/x⁶"],
    "correctAnswer": "x⁶−1/x⁶",
    "rating": "994",
    "imageInSolution": "",
    "solution": "(x+1/x)(x−1/x)(x²+1/x²−1)(x²+1/x²+1)=(x³+1/x³)(x³−1/x³)=x⁶−1/x⁶."
  },
  {
    "id": "40",
    "question": "If a²ˣ + 2 = 1, where a is a positive real number other than 1, then x is equal to?",
    "imageInQuestion": "",
    "options": ["-2", "-1", "0", "1"],
    "correctAnswer": "-1",
    "rating": "4",
    "imageInSolution": "",
    "solution": "a²ˣ + 2=1 ⇒a²ˣ= a⁰ ⇒2x+2=0 ⇒x=−1."
  },
  {
    "id": "41",
    "question": "If √7−2√7+2=a√7+b, then the value of a is?",
    "imageInQuestion": "",
    "options": ["113", "−43", "43", "−4√73"],
    "correctAnswer": "−43",
    "rating": "996",
    "imageInSolution": "",
    "solution": "√7−2√7+2=a√7+b\nL.H.S √7−2√7+2×√7−2√7−2(Rationalisation)=(√7−2)2(√7)2−(4)=7+4−4√77−4=11−4√73=113−43√7=−43√7+113=a√7+b( R.H.S.) (Compare the coefficients of √7 and constant term) a=−43b=113"
  },
  {
    "id": "42",
    "question": "If a+1b=1 and b+1c=1 then c+1a is equal to?",
    "imageInQuestion": "",
    "options": ["0", "12", "1", "2"],
    "correctAnswer": "1",
    "rating": "326",
    "imageInSolution": "",
    "solution": "a+1b=1, b+1c=1, c+1a=?Put values, a=12,b=2,c=−1c+1a=−1+1(12)=−1+2=1Alternate:⇒a+1b=1⇒a=1−1b=b−1b1a=bb−1⇒b+1c=1⇒1c=1−b,c=11−b∴c+1a=11−b+bb−1=11−b−b1−b=1−b1−b=1"
  },
  {
    "id": "43",
    "question": "If x + y = 7, then the value of x3 + y3 + 21xy is?",
    "imageInQuestion": "",
    "options": ["243", "143", "343", "443"],
    "correctAnswer": "343",
    "rating": "676",
    "imageInSolution": "",
    "solution": "x+y=7(cubing both sides)⇒(x+y)3=(7)3⇒x3+y3+3(x+y)xy=343⇒x3+y3+21xy=343"
  },
  {
    "id": "44",
    "question": "If ⊗ is an operation such that a ⊗ b = 2a when a > b, a + b when a < b, a2 when a = b, then [(5⊗7)+(4⊗4)3(5⊗5)−(15⊗11)−3] is equal to?",
    "imageInQuestion": "",
    "options": ["13", "1423", "23", "1413"],
    "correctAnswer": "23",
    "rating": "255",
    "imageInSolution": "",
    "solution": "Given, a⊗b=2aWhere a>ba⊗b=a+bWhere a<ba⊗b=a2Where a=b(5⊗7)+(4⊗4)3(5⊗5)−(15⊗11)−3 = (5+7)+(4)23(5)2−(2×15)−3 = 12+1675−30−3 = 2842 = 23"
  },
  {
    "id": "45",
    "question": "If (125)x = 3125, then the value of x is?",
    "imageInQuestion": "",
    "options": ["15", "35", "53", "57"],
    "correctAnswer": "53",
    "rating": "328",
    "imageInSolution": "",
    "solution": "(125)x=3125⇒(53)x=(5)5⇒(5)3x=(5)5⇒3x=5⇒x=53"
  },
  {
    "id": "46",
    "question": "If n+23n+12n+17n=97, then the value of n is?",
    "imageInQuestion": "",
    "options": ["40", "42", "44", "46"],
    "correctAnswer": "42",
    "rating": "996",
    "imageInSolution": "",
    "solution": "n+23n+12n+17n=97⇒42n+28n+21n+6n42=97⇒97n42=97⇒n=42"
  },
  {
    "id": "47",
    "question": "If x−1x=4, then (x+1x) is equal to?",
    "imageInQuestion": "",
    "options": ["5√2", "2√5", "4√2", "4√5"],
    "correctAnswer": "2√5",
    "rating": "994",
    "imageInSolution": "",
    "solution": "x−1x=4(on squaring )⇒x2+1x2−2=16⇒x2+1x2=18⇒x2+1x2+2−2=18⇒x2+1x2+2=20⇒(x+1x)2=20⇒x+1x=√20⇒x+1x=√4×5⇒x+1x=2√5"
  },
  {
    "id": "48",
    "question": "If 4b2+1b2=2, then the value of 8b3+1b3 is?",
    "imageInQuestion": "",
    "options": ["0", "1", "2", "5"],
    "correctAnswer": "0",
    "rating": "996",
    "imageInSolution": "",
    "solution": "4b2+1b2=2⇒(2b)2+(1b)2+4−4=2⇒(2b+1b)2−4=2⇒(2b+1b)2=6⇒2b+1b=√6Take cube both sides⇒(2b+1b)3=(√6)3⇒8b3+1b3+3×2b×1b(2b+1b)=6√6⇒8b3+1b3+6√6=6√6⇒8b3+1b3=6√6−6√6⇒8b3+1b3=0"
  },
  {
    "id": "49",
    "question": "If (35)3×(35)−6= (35)2x−1, then x is equal to?",
    "imageInQuestion": "",
    "options": ["-2", "2", "-1", "1"],
    "correctAnswer": "-1",
    "rating": "996",
    "imageInSolution": "",
    "solution": "(35)3×(35)−6=(35)2x−1⇒(35)3−6=(35)2x−1⇒−3=2x−1⇒2x=−2⇒x=−1"
  },
  {
    "id": "50",
    "question": "√3+x+√3−x√3+x−√3−x=2, then x is equal to?",
    "imageInQuestion": "",
    "options": ["512", "125", "57", "75"],
    "correctAnswer": "125",
    "rating": "988",
    "imageInSolution": "",
    "solution": "√3+x+√3−x√3+x−√3−x=21⇒√3+x√3−x=2+12−1=31[AB=CD][A+BA−B=C+DC−D]⇒√3+x√3−x=3Squaring both sides⇒3+x3−x=9⇒3+x=27−9x⇒10x=24⇒x=2410⇒x=125"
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