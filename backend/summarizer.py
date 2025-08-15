import re
import json
import random
import requests
from collections import Counter
import concurrent.futures
from youtube_transcript_api import YouTubeTranscriptApi, NoTranscriptFound, TranscriptsDisabled
from pytube import YouTube

# Lightweight sentence splitter using nltk or regex fallback
try:
    import nltk
    nltk.data.find('tokenizers/punkt')
except (ImportError, LookupError):
    import subprocess
    subprocess.call(['python', '-m', 'nltk.downloader', 'punkt'])
from nltk.tokenize import sent_tokenize

def sentence_splitter(text):
    print(f"Splitting text: {text[:100]}...")  # Log first 100 chars
    try:
        sentences = sent_tokenize(text)
        print(f"Sentences: {sentences}")
        return sentences
    except Exception as e:
        print(f"Error in NLTK sentence splitting: {str(e)}")
        pattern = r'(?<!\w\.\w.)(?<![A-Z][a-z]\.)(?<=\.|\?|\!)\s'
        sentences = re.split(pattern, text)
        sentences = [s.strip() for s in sentences if s.strip()]
        print(f"Fallback sentences: {sentences}")
        return sentences

def get_video_id(url):
    print(f"Parsing video_url: {url}")
    try:
        pattern = r'(?:v=|youtu\.be/|youtube\.com/watch\?v=)([A-Za-z0-9_-]{11})'
        match = re.search(pattern, url)
        if match:
            video_id = match.group(1)
            print(f"Extracted video_id: {video_id}")
            return video_id
        raise ValueError("Invalid YouTube URL")
    except Exception as e:
        print(f"Error parsing YouTube URL: {str(e)}")
        raise ValueError(f"Error parsing YouTube URL: {str(e)}")

def get_video_duration(video_id):
    print(f"Getting duration for video_id: {video_id}")
    try:
        url = f"https://www.youtube.com/watch?v={video_id}"
        yt = YouTube(url)
        duration = yt.length
        print(f"Video duration: {duration} seconds")
        return duration
    except Exception as e:
        print(f"Error getting video duration: {str(e)}")
        return 600  # Default to 10 minutes

def get_transcript_segment(video_id, start_time, segment_length=30):
    print(f"Fetching transcript segment for video_id: {video_id}, start_time: {start_time}, segment_length: {segment_length}")
    try:
        full_transcript = YouTubeTranscriptApi.get_transcript(video_id)
        print(f"Full transcript length: {len(full_transcript)} entries")
        
        segment_text = ""
        for item in full_transcript:
            if start_time <= item['start'] < start_time + segment_length:
                segment_text += item['text'] + " "
        
        segment_text = segment_text.strip()
        print(f"Segment text: {segment_text[:100]}...")  # Log first 100 chars
        return segment_text
    except (NoTranscriptFound, TranscriptsDisabled) as e:
        print(f"No transcript available for video_id: {video_id}, error: {str(e)}")
        return ""
    except Exception as e:
        print(f"Error fetching transcript segment: {str(e)}")
        return ""

def extract_segments_at_timestamps(video_id, num_segments=5, segment_length=30):
    print(f"Extracting {num_segments} segments for video_id: {video_id}")
    try:
        duration = get_video_duration(video_id)
        print(f"Video duration: {duration} seconds")
        transcript = YouTubeTranscriptApi.get_transcript(video_id)
        print(f"Transcript retrieved, length: {len(transcript)} entries")
        
        if not transcript:
            print("No transcript available")
            raise ValueError("No transcript available")
            
        transcript_duration = transcript[-1]['start'] + transcript[-1]['duration']
        effective_duration = min(duration, transcript_duration)
        max_start_time = effective_duration - segment_length
        
        print(f"Effective duration: {effective_duration}, max_start_time: {max_start_time}")
        
        if max_start_time <= 0:
            segments_text = [' '.join(item['text'] for item in transcript)]
            print(f"Single segment: {segments_text}")
            return segments_text
            
        num_segments = min(num_segments, max(1, int(effective_duration / 60)))
        section_size = max_start_time / num_segments
        
        timestamps = []
        for i in range(num_segments):
            section_start = i * section_size
            section_end = (i + 1) * section_size
            random_point = random.uniform(section_start, section_end)
            timestamps.append(random_point)
            
        timestamps.sort()
        print(f"Timestamps: {timestamps}")
        
        segments_text = []
        with concurrent.futures.ThreadPoolExecutor() as executor:
            futures = [
                executor.submit(get_transcript_segment, video_id, start_time, segment_length)
                for start_time in timestamps
            ]
            
            for future in concurrent.futures.as_completed(futures):
                segment = future.result()
                if segment.strip():
                    segments_text.append(segment.strip())
                    print(f"Segment added: {segment[:100]}...")
        
        if len(segments_text) < num_segments / 2:
            middle_time = effective_duration / 2
            middle_segment = get_transcript_segment(video_id, middle_time - 15, 30)
            if middle_segment.strip():
                segments_text.append(middle_segment.strip())
                print(f"Middle segment added: {middle_segment[:100]}...")
        
        print(f"Extracted segments: {len(segments_text)} segments")
        return segments_text
                
    except (NoTranscriptFound, TranscriptsDisabled) as e:
        print(f"Error: No transcript available - {str(e)}")
        raise ValueError("No transcript available for this video")
    except Exception as e:
        print(f"Error extracting segments: {str(e)}")
        raise ValueError(f"Could not extract video segments: {str(e)}")

def preprocess_text(text):
    print(f"Preprocessing text: {text[:100]}...")
    # Add more aggressive cleaning for transcription artifacts
    text = re.sub(r'\[.*?\]', '', text)  # Remove [Music], [Applause], etc.
    text = re.sub(r'\s+', ' ', text.strip())
    text = re.sub(r'[^\w\s.,?!\'"-]', '', text)  # Keep quotes and hyphens
    print(f"Preprocessed text: {text[:100]}...")
    return text

def generate_question_from_segment(segment, is_math_topic):
    print(f"Generating question from segment: {segment[:100]}..., is_math_topic: {is_math_topic}")
    segment = preprocess_text(segment)
    
    sentences = sentence_splitter(segment)
    
    if not sentences:
        print("No sentences found")
        return None
    
    # Filter for more contextual sentences that are less likely to have standalone pronouns
    valid_sentences = []
    for s in sentences:
        words = s.split()
        if len(words) >= 5:  # Longer sentences tend to have more context
            # Skip sentences that start with pronouns
            if not re.match(r'\b(he|she|it|they|we|I|you|this|that|these|those)\b', s.lower()):
                valid_sentences.append(s)
    
    if not valid_sentences:
        # Fallback to sentences with at least 5 words
        valid_sentences = [s for s in sentences if len(s.split()) >= 5]
    
    if not valid_sentences:
        print("No valid sentences found")
        return None
    
    # Score sentences based on content richness
    def score_sentence(sentence):
        # Higher score for sentences with named entities, numbers, specific terms
        score = 0
        if re.search(r'\b[A-Z][a-z]+\b', sentence):  # Has proper nouns
            score += 3
        if re.search(r'\b\d+(?:\.\d+)?\b', sentence):  # Has numbers
            score += 2
        if len(sentence.split()) > 10:  # Longer sentences
            score += 1
        # Penalize sentences with pronouns at the beginning
        if re.match(r'\b(he|she|it|they|we|I|you|this|that|these|those)\b', sentence.lower()):
            score -= 3
        return score
    
    # Sort by score and pick from top 3
    scored_sentences = [(s, score_sentence(s)) for s in valid_sentences]
    scored_sentences.sort(key=lambda x: x[1], reverse=True)
    
    # Select from top-scoring sentences for better quality
    top_sentences = [s[0] for s in scored_sentences[:min(3, len(scored_sentences))]]
    sentence = random.choice(top_sentences)
    print(f"Selected sentence: {sentence}")
    
    # Extract meaningful entities instead of just any capitalized word
    entities = []
    for word in re.findall(r'\b[A-Z][a-z]+\b', sentence):
        if word.lower() not in ['this', 'that', 'with', 'from', 'have', 'will', 'the', 'and', 'but', 'or']:
            entities.append(word)
    
    # Extract meaningful keywords, avoiding pronouns and common words
    common_words = {'this', 'that', 'with', 'from', 'have', 'will', 'has', 'had', 'are', 'were', 'was', 'is', 'be',
                   'the', 'and', 'but', 'or', 'he', 'she', 'it', 'they', 'we', 'you', 'i', 'his', 'her', 'their', 'our', 'your'}
    key_words = [word for word in re.findall(r'\b\w+\b', sentence) 
                 if len(word) > 3 and word.lower() not in common_words]
    
    print(f"Entities: {entities}, Keywords: {key_words}")
    
    # Extract relevant context for the question
    if entities:
        key_term = entities[0]
        entity_used = True
    elif key_words:
        key_term = key_words[0]
        entity_used = False
    else:
        # Fallback: use noun phrases
        noun_pattern = r'\b([A-Za-z]+)\b(?:\s+(?:of|in|for|with|on|by|the|a|an)\s+\b([A-Za-z]+)\b)?'
        noun_phrases = re.findall(noun_pattern, sentence)
        if noun_phrases:
            key_term = ' '.join(filter(None, noun_phrases[0]))
        else:
            key_term = sentence.split()[0]
        entity_used = False
    
    print(f"Key term: {key_term}")
    
    # Create more specific question text by including surrounding context
    if is_math_topic:
        numbers = re.findall(r'\b\d+(?:\.\d+)?\b', sentence)
        math_terms = re.findall(r'\b(equation|formula|theorem|function|variable|expression|integral|derivative|calculus|algebra|geometry|probability|statistics)\b', sentence.lower())
        
        print(f"Numbers: {numbers}, Math terms: {math_terms}")
        
        # Create more specific questions for math content
        if math_terms:
            question_text = f"According to the video, which statement about the {math_terms[0]} related to {key_term} is correct?"
        elif numbers:
            question_text = f"Which numerical fact about {key_term} is correctly stated according to the video?"
        else:
            question_text = f"Which mathematical concept related to {key_term} is correctly explained in the video?"
    else:
        # For non-math content, create more specific contextual questions
        if entity_used:
            question_text = f"According to this segment of the video, which of the following statements accurately describes {key_term}?"
        else:
            # Extract context around key_term to create more specific question
            context_words = sentence.split()
            context_index = next((i for i, word in enumerate(context_words) if key_term.lower() in word.lower()), -1)
            
            if context_index >= 0:
                # Get words around the key term for context
                start_idx = max(0, context_index - 2)
                end_idx = min(len(context_words), context_index + 3)
                context_phrase = ' '.join(context_words[start_idx:end_idx])
                question_text = f"Based on the video, which statement correctly explains the concept of {context_phrase}?"
            else:
                question_text = f"Which statement accurately reflects what the video says about {key_term}?"
    
    print(f"Question text: {question_text}")
    
    correct_answer = sentence
    incorrect_options = []
    
    # Generate better wrong answers by modifying the correct sentence meaningfully
    # 1. Change key facts or numbers
    numbers_in_sentence = re.findall(r'\b\d+(?:\.\d+)?\b', sentence)
    if numbers_in_sentence:
        modified = sentence
        for num in numbers_in_sentence:
            try:
                num_val = float(num)
                # Change by 10-50%
                changed_val = num_val * random.uniform(0.5, 1.5)
                if num_val.is_integer():
                    changed_str = str(int(changed_val))
                else:
                    changed_str = f"{changed_val:.2f}"
                modified = modified.replace(num, changed_str, 1)
            except ValueError:
                pass
        if modified != sentence:
            incorrect_options.append(modified)
    
    # 2. Negate or modify key statements
    negation_words = ['is', 'was', 'are', 'were', 'can', 'will', 'has', 'have']
    for word in negation_words:
        pattern = f" {word} "
        if pattern in sentence:
            modified = sentence.replace(pattern, f" {word} not ", 1)
            incorrect_options.append(modified)
            break
    
    # 3. Use other sentences from the same segment as wrong answers
    other_sentences = [s for s in valid_sentences if s != sentence]
    if other_sentences:
        # Sort by similarity to avoid too-obvious wrong answers
        from difflib import SequenceMatcher
        def similar(a, b):
            return SequenceMatcher(None, a, b).ratio()
        
        # Use sentences with moderate similarity (not too similar, not too different)
        similarity_scores = [(s, similar(s, sentence)) for s in other_sentences]
        moderate_similarity = sorted(similarity_scores, key=lambda x: abs(x[1] - 0.5))
        for s, _ in moderate_similarity[:2]:
            incorrect_options.append(s)
    
    # 4. Add a completely unrelated but plausible option
    topic_words = [w for w in key_words if w != key_term]
    if topic_words and len(topic_words) >= 2:
        unrelated = f"The video mentions {key_term} in relation to {topic_words[-1]}, but doesn't discuss {topic_words[0]}."
        incorrect_options.append(unrelated)
    else:
        incorrect_options.append(f"The speaker explicitly avoids discussing {key_term} in detail in this segment.")
    
    # Ensure we have exactly 3 incorrect options
    if len(incorrect_options) > 3:
        incorrect_options = incorrect_options[:3]
    
    while len(incorrect_options) < 3:
        generic_options = [
            f"The video does not mention any specific details about {key_term}.",
            f"The speaker expresses uncertainty about {key_term} in this segment.",
            f"According to external research, not this video, {key_term} has different properties.",
            f"This segment questions the validity of common beliefs about {key_term}."
        ]
        for option in generic_options:
            if option not in incorrect_options and len(incorrect_options) < 3:
                incorrect_options.append(option)
    
    all_options = [correct_answer] + incorrect_options
    random.shuffle(all_options)
    
    correct_index = all_options.index(correct_answer)
    option_labels = ["A", "B", "C", "D"]
    correct_letter = option_labels[correct_index]
    
    question_obj = {
        "question": question_text,
        "options": {
            "A": all_options[0],
            "B": all_options[1],
            "C": all_options[2],
            "D": all_options[3]
        },
        "correct_answer": correct_letter,
        "solution": f"The correct answer is {correct_letter}: {correct_answer}"
    }
    
    print(f"Generated question: {question_obj}")
    return question_obj

def generate_math_mcqs_from_segments(segments, num_questions=5):
    print(f"Generating {num_questions} math MCQs from {len(segments)} segments")
    questions = []
    
    with concurrent.futures.ThreadPoolExecutor() as executor:
        futures = [
            executor.submit(generate_question_from_segment, segment, True)
            for segment in segments
        ]
        
        for future in concurrent.futures.as_completed(futures):
            try:
                question = future.result()
                if question:
                    questions.append(question)
                    print(f"Question added: {question['question']}")
            except Exception as e:
                print(f"Error generating math question: {str(e)}")
    
    print(f"Initial questions generated: {len(questions)}")
    
    if len(questions) < min(num_questions, len(segments)):
        segments_by_length = sorted(segments, key=len, reverse=True)
        for segment in segments_by_length[:3]:
            try:
                question = generate_question_from_segment(segment, True)
                if question and question not in questions:
                    questions.append(question)
                    print(f"Retry question added: {question['question']}")
                    if len(questions) >= num_questions:
                        break
            except Exception:
                continue
    
    print(f"Final questions: {len(questions)}")
    return questions[:num_questions]

def generate_general_mcqs_from_segments(segments, num_questions=5):
    print(f"Generating {num_questions} general MCQs from {len(segments)} segments")
    questions = []
    
    with concurrent.futures.ThreadPoolExecutor() as executor:
        futures = [
            executor.submit(generate_question_from_segment, segment, False)
            for segment in segments
        ]
        
        for future in concurrent.futures.as_completed(futures):
            try:
                question = future.result()
                if question:
                    questions.append(question)
                    print(f"Question added: {question['question']}")
            except Exception as e:
                print(f"Error generating general question: {str(e)}")
    
    print(f"Initial questions generated: {len(questions)}")
    
    if len(questions) < min(num_questions, len(segments)):
        segments_by_length = sorted(segments, key=len, reverse=True)
        for segment in segments_by_length[:3]:
            try:
                question = generate_question_from_segment(segment, False)
                if question and question not in questions:
                    questions.append(question)
                    print(f"Retry question added: {question['question']}")
                    if len(questions) >= num_questions:
                        break
            except Exception:
                continue
    
    print(f"Final questions: {len(questions)}")
    return questions[:num_questions]

def generate_questions_from_video(video_url, is_math_topic=True, num_questions=5):
    try:
        print(f"Processing video URL: {video_url}")
        video_id = get_video_id(video_url)
        
        num_segments = max(8, num_questions + 3)
        print(f"Requesting {num_segments} segments")
        segments = extract_segments_at_timestamps(video_id, num_segments, segment_length=30)
        
        print(f"Segments extracted: {len(segments)}")
        if not segments:
            print("No segments extracted")
            raise ValueError("Could not extract segments from the video. Check if transcripts are available.")
        
        if is_math_topic:
            questions = generate_math_mcqs_from_segments(segments, num_questions)
        else:
            questions = generate_general_mcqs_from_segments(segments, num_questions)
        
        print(f"Generated questions: {len(questions)}")
        if not questions:
            print("No questions generated")
            raise ValueError("Could not generate questions from this video.")
            
        return questions
        
    except Exception as e:
        print(f"Error processing video: {str(e)}")
        raise ValueError(f"Error processing video: {str(e)}")