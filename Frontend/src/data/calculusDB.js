const calculusQuestions = [
  {
     "id": "C1",
    "question": "What is the value of limx→0y→0xyx2+y2?",
    "imageInQuestion": "",
    "options": ["1", "-1", "0", "Limit does not exist"],
    "correctAnswer": "Limit does not exist",
    "rating": "1",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C2",
    "question": "The Taylor series expansion of 3 sinx + 2 cosx is . . . . . . . .",
    "imageInQuestion": "",
    "options": ["2 + 3x - x2 - x32 + ...", "2 - 3x + x2 - x32 + ...", "2 + 3x + x2 + x32 + ...", "2 - 3x - x2 + x32 + ..."],
    "correctAnswer": "2 + 3x - x2 - x32 + ...",
    "rating": "2",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C3",
    "question": "limx→∞√x2+x−1−x",
    "imageInQuestion": "",
    "options": ["0", "∞", "12", "−∞"],
    "correctAnswer": "12",
    "rating": "3",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C4",
    "question": "The Taylor series expansion of sinxx−π at x=π is given by",
    "imageInQuestion": "",
    "options": ["1+(x−π)23!+...", "−1−(x−π)23!+...", "1−(x−π)23!+...", "−1+(x−π)23!+..."],
    "correctAnswer": "−1−(x−π)23!+...",
    "rating": "4",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C5",
    "question": "If x = a (θ + sin θ) and y = a (1 - cos θ), then dydx will be equal to",
    "imageInQuestion": "",
    "options": ["sin(θ2)", "cos(θ2)", "tan(θ2)", "cot(θ2)"],
    "correctAnswer": "tan(θ2)",
    "rating": "5",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C6",
    "question": "Consider the line integral ∫C(xdy−ydx) the integral being taken in a counterclockwise direction over the closed curve C that forms the boundary of the region R shown in the figure below. The region R is the area enclosed by the union of a 2 × 3 rectangle and a semi-circle of radius 1. The line integral evaluates to",
    "imageInQuestion": "https://www.examveda.com/images/question-image/engineering-maths/calculus/1689165544-consider-the-line-integral-intlimitstextc-left-textxdy.png",
    "options": ["12+π", "16+π", "6+π2", "8+π"],
    "correctAnswer": "12+π",
    "rating": "6",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C7",
    "question": "Consider the shaded triangular region P shown in the figure. What is If ∬Pxydxdy?",
    "imageInQuestion": "https://www.examveda.com/images/question-image/engineering-maths/calculus/1689166127-consider-the-shaded-triangular-region-p-shown.png",
    "options": ["16", "29", "716", "1"],
    "correctAnswer": "16",
    "rating": "7",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C8",
    "question": "Let ϕ be an arbitrary smooth real valued scalar function and V be an arbitrary smooth vector valued function in a three-dimensional space. Which one of the following is an identity?",
    "imageInQuestion": "",
    "options": ["Curl(ϕ→V)=∇(ϕDiv→V)", "Div →V=0", "Div Curl →V=0", "Div(ϕ→V)=ϕDiv →V"],
    "correctAnswer": "Div Curl →V=0",
    "rating": "8",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C9",
    "question": "The magnitude of the directional derivative of the function f(x, y) = x² + 3y² in a direction normal to the circle x² + y² = 2, at the point (1, 1), is",
    "imageInQuestion": "",
    "options": ["4√2", "5√2", "7√2", "9√2"],
    "correctAnswer": "4√2",
    "rating": "9",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C10",
    "question": "If S=∞∫1x−3dx, then S has the value",
    "imageInQuestion": "",
    "options": ["−13", "14", "12", "1"],
    "correctAnswer": "12",
    "rating": "10",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C11",
    "question": "The function f(x) = 2x³ - 3x² - 36x + 2 has its maxima at",
    "imageInQuestion": "",
    "options": ["x = -2 only", "x = 0 only", "x = 3 only", "both x = -2 and x = 3"],
    "correctAnswer": "x = -2 only",
    "rating": "11",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C12",
    "question": "The minimum value of the function f(x) = (x³) − x occurs at",
    "imageInQuestion": "",
    "options": ["x = 1", "x = -1", "x = 0", "x = 1√3"],
    "correctAnswer": "x = 1",
    "rating": "12",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C13",
    "question": "The function f(x) = 2x - x² + 3 has",
    "imageInQuestion": "",
    "options": ["a maxima at x = 1 and a minima at x = 5", "a maxima at x = 1 and a minima at x = -5", "only a maxima at x = 1", "only a minima at x = 1"],
    "correctAnswer": "only a maxima at x = 1",
    "rating": "13",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C14",
    "question": "The function y = |2 - 3x|",
    "imageInQuestion": "",
    "options": ["is continuous ∀x∈R and differentiable ∀x∈R", "is continuous ∀x∈R and differentiable ∀x∈R except at x = 3/2", "is continuous ∀x∈R and differentiable ∀x∈R except at x = 2/3", "is continuous ∀x∈R except x = 3 and differentiable ∀x∈R"],
    "correctAnswer": "is continuous ∀x∈R and differentiable ∀x∈R except at x = 2/3",
    "rating": "14",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C15",
    "question": "Which of the following is correct?",
    "imageInQuestion": "",
    "options": ["limₓ→0 (sin4x sin2x) = 1 and limₓ→0 (tanx/x) = 1", "limₓ→0 (sin4x sin2x) = ∞ and limₓ→0 (tanx/x) = 1", "limₓ→0 (sin4x sin2x) = 2 and limₓ→0 (tanx/x) = ∞", "limₓ→0 (sin4x sin2x) = 2 and limₓ→0 (tanx/x) = 1"],
    "correctAnswer": "limₓ→0 (sin4x sin2x) = 2 and limₓ→0 (tanx/x) = 1",
    "rating": "15",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C16",
    "question": "The double integral ∫₀^a ∫₀^y f(x, y) dx dy is equivalent to",
    "imageInQuestion": "",
    "options": ["∫₀^y ∫₀^f(x, y) dx dy", "∫₀^y ∫ₓ^f(x, y) dx dy", "∫₀^a ∫ₓ^f(x, y) dy dx", "∫₀^a ∫₀^f(x, y) dx dy"],
    "correctAnswer": "∫₀^a ∫ₓ^f(x, y) dy dx",
    "rating": "16",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C17",
    "question": "The values of the integrals 1∫0(1∫0x−y(x+y)3dy)dx and 1∫0(1∫0x−y(x+y)3dx)dy are",
    "imageInQuestion": "",
    "options": ["same and equal to 0.5", "same and equal to -0.5", "0.5 and -0.5 respectively", "-0.5 and 0.5 respectively"],
    "correctAnswer": "0.5 and -0.5 respectively",
    "rating": "17",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C18",
    "question": "The expression V = ∫₀^H πR²(1 − h/H)² dh for the volume of a cone is equal to",
    "imageInQuestion": "",
    "options": ["∫₀^R πR²(1 − h/H)² dr", "∫₀^R πR²(1 − h/H)² dh", "∫₀^H 2πr H(1 − r/R)² dh", "4∫₀^R πr H(1 − r/R)² dr"],
    "correctAnswer": "4∫₀^R πr H(1 − r/R)² dr",
    "rating": "18",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C19",
    "question": "Consider the function f(x) = |x| in the interval -1 < x ≤ 1. At the point x = 0, f(x) is",
    "imageInQuestion": "",
    "options": ["continuous and differentiable", "non continuous and differentiable", "continuous and non-differentiable", "neither continuous nor differentiable"],
    "correctAnswer": "continuous and non-differentiable",
    "rating": "19",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C20",
    "question": "For a scalar function f(x, y, z) = x² + 3y² + 2z², the gradient at the point P(1, 2, -1) is",
    "imageInQuestion": "",
    "options": ["2i + 6j + 4k", "2i + 12j − 4k", "2i + 12j + 4k", "√56"],
    "correctAnswer": "2i + 12j − 4k",
    "rating": "20",
    "imageInSolution": "",
    "solution": "No explanation is given for this question."
  },
  {
     "id": "C21",
    "question": "The value of the quantity P, where P=1∫0xexdx, is equal to",
    "imageInQuestion": "",
    "options": ["0", "1", "e", "1e"],
    "correctAnswer": "1",
    "rating": "21",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C22",
    "question": "What is the value of limx→π4cosx−sinxx−π4",
    "imageInQuestion": "",
    "options": ["√2", "0", "-√2", "Limit does not exist"],
    "correctAnswer": "-√2",
    "rating": "22",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C23",
    "question": "The value of limx→∞(1+x2)e−x is",
    "imageInQuestion": "",
    "options": ["0", "12", "1", "∞"],
    "correctAnswer": "1",
    "rating": "23",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C24",
    "question": "For a right angled triangle, if the sum of the lengths of the hypotenuse and a side is kept constant, in order to have maximum area of the triangle, the angle between the hypotenuse and the side is",
    "imageInQuestion": "",
    "options": ["12°", "36°", "60°", "45°"],
    "correctAnswer": "60°",
    "rating": "24",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C25",
    "question": "The value of limx→8x13−2(x−8)",
    "imageInQuestion": "",
    "options": ["116", "112", "18", "14"],
    "correctAnswer": "112",
    "rating": "25",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C26",
    "question": "The vector that is NOT perpendicular to the vectors (i + j + k) and (i + 2j + 3k) is . . . . . . . .",
    "imageInQuestion": "",
    "options": ["(i - 2j + k)", "(-i + 2j - k)", "(0i + 0j + 0k)", "(4i + 3j + 5k)"],
    "correctAnswer": "(4i + 3j + 5k)",
    "rating": "26",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C27",
    "question": "Given i=√−1, what will be the evaluation of the definite integral ∫π20cosx+isinxcosx−isinxdx?",
    "imageInQuestion": "",
    "options": ["0", "2", "-i", "i"],
    "correctAnswer": "i",
    "rating": "27",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C28",
    "question": "At x = 0, the function f(x)=|sin2πxL| , (-∞ < x < ∞, L > 0) is",
    "imageInQuestion": "",
    "options": ["continuous and differentiable", "Not continuous and not differentiable", "Not continuous but differentiable", "Continuous but not differentiable"],
    "correctAnswer": "Continuous but not differentiable",
    "rating": "28",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C29",
    "question": "The value of ∫∞011+x2dx+∫∞0sinxxdx is",
    "imageInQuestion": "",
    "options": ["π2", "π", "3π2", "1"],
    "correctAnswer": "π",
    "rating": "29",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
  {
     "id": "C30",
    "question": "The values of the integrals 1∫0(1∫0x−y(x+y)3dy)dx and 1∫0(1∫0x−y(x+y)3dx)dy are",
    "imageInQuestion": "",
    "options": ["same and equal to 0.5", "same and equal to -0.5", "0.5 and -0.5 respectively", "-0.5 and 0.5 respectively"],
    "correctAnswer": "0.5 and -0.5 respectively",
    "rating": "30",
    "imageInSolution": "",
    "solution": "No explanation is given for this question"
  },
]
// Export the questions array
export default calculusQuestions;

// Helper function to get questions by rating range
export const getQuestionsByRating = (minRating, maxRating) => {
  return calculusQuestions.filter(q => q.rating >= minRating && q.rating <= maxRating);
};

// Helper function to get a question by ID
export const getQuestionById = (id) => {
  return calculusQuestions.find(q => q.id === id);
};

// Helper function to get random question from rating range
export const getRandomQuestionInRange = (minRating, maxRating, excludeIds = []) => {
  // First try to get questions within the specified range
  let availableQuestions = calculusQuestions.filter(
    q => q.rating >= minRating && 
    q.rating <= maxRating && 
    !excludeIds.includes(q.id)
  );
  
  // If no questions in range, find the next available question after the range
  if (availableQuestions.length === 0) {
    availableQuestions = calculusQuestions.filter(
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
    availableQuestions = calculusQuestions.filter(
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