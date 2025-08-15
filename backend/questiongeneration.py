import google.generativeai as genai
import os
import json
import logging
import time
import random

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Configure the Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-1.5-flash')

# Static fallback questions
STATIC_QUESTIONS = [
    {
        "question_text": "What is the value of 2 + 2?",
        "options": ["A: 3", "B: 4", "C: 5", "D: 6"],
        "correct_answer": "B",
        "explanation": "2 + 2 equals 4, so the correct answer is B."
    },
    {
        "question_text": "What is the square root of 16?",
        "options": ["A: 2", "B: 4", "C: 8", "D: 16"],
        "correct_answer": "B",
        "explanation": "The square root of 16 is 4, so the correct answer is B."
    },
    {
        "question_text": "If x + y = 10 and x - y = 4, what is x?",
        "options": ["A: 3", "B: 7", "C: 5", "D: 14"],
        "correct_answer": "B",
        "explanation": "Add the equations: (x + y) + (x - y) = 10 + 4 => 2x = 14 => x = 7. Therefore, the correct answer is B."
    }
]

def generate_contest_questions(num_questions=10, max_retries=3):
    """
    Generate contest-level questions with solutions using Gemini API or fallback.
    Returns a list of questions, each question is a dict with:
    - question_text
    - options (list)
    - correct_answer
    - explanation
    """
    prompt = f"""
    Generate {num_questions} challenging math contest questions with multiple choice options.
    For each question, provide:
    1. The question text.
    2. Four answer options labeled A, B, C, D.
    3. The correct answer (one of A, B, C, D).
    4. A detailed explanation of the correct answer.

    Format the output as a valid JSON array of objects with keys:
    question_text, options, correct_answer, explanation.
    Ensure the output is valid JSON, properly escaped, and contains no additional text, comments, or backticks.
    Example:
    [
        {{
            "question_text": "What is 2 + 2?",
            "options": ["A: 3", "B: 4", "C: 5", "D: 6"],
            "correct_answer": "B",
            "explanation": "2 + 2 equals 4, so the correct answer is B."
        }}
    ]
    """

    for attempt in range(max_retries):
        try:
            logger.info(f"Attempt {attempt + 1}: Generating questions with Gemini API...")
            response = model.generate_content(
                prompt,
                generation_config={
                    "temperature": 0.7,
                    "max_output_tokens": 1500,
                    "top_p": 0.9,
                    "top_k": 40
                }
            )

            # Extract text from response
            generated_text = response.candidates[0].content.parts[0].text
            logger.info(f"Raw Gemini response: {generated_text}")

            # Clean backticks or extra formatting
            cleaned_text = generated_text.strip()
            if cleaned_text.startswith('```json') and cleaned_text.endswith('```'):
                cleaned_text = cleaned_text[7:-3].strip()
            elif cleaned_text.startswith('```') and cleaned_text.endswith('```'):
                cleaned_text = cleaned_text[3:-3].strip()

            # Parse JSON
            questions = json.loads(cleaned_text)
            if not isinstance(questions, list):
                raise ValueError("Generated response is not a list of questions")

            # Validate question structure
            for q in questions:
                required_keys = ["question_text", "options", "correct_answer", "explanation"]
                if not all(key in q for key in required_keys):
                    raise ValueError(f"Invalid question structure: {q}")
                if not isinstance(q["options"], list) or len(q["options"]) != 4:
                    raise ValueError(f"Invalid options in question: {q}")

            logger.info("Successfully generated questions with Gemini API")
            return questions

        except json.JSONDecodeError as e:
            logger.error(f"Attempt {attempt + 1}: JSON parsing error: {e}")
            logger.error(f"Failed text: {cleaned_text}")
            if attempt < max_retries - 1:
                logger.info("Retrying after 60 seconds...")
                time.sleep(60)
            else:
                logger.error("Max retries reached. Using fallback questions.")
                return fallback_questions(num_questions)
        except Exception as e:
            logger.error(f"Attempt {attempt + 1}: Error generating questions: {e}")
            if "429" in str(e) or "Resource exhausted" in str(e):
                logger.info("Quota limit hit. Retrying after 60 seconds...")
                time.sleep(60)
            elif "400" in str(e) or "Bad Request" in str(e):
                logger.error("Bad request error. Check prompt or API key.")
                return fallback_questions(num_questions)
            else:
                logger.error("Non-quota error. Using fallback questions.")
                return fallback_questions(num_questions)

    return fallback_questions(num_questions)

def fallback_questions(num_questions):
    """
    Return a random selection of static questions.
    """
    logger.warning(f"Using {min(num_questions, len(STATIC_QUESTIONS))} fallback questions")
    if num_questions > len(STATIC_QUESTIONS):
        return STATIC_QUESTIONS
    return random.sample(STATIC_QUESTIONS, num_questions)