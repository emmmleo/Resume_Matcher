import os
import json
from openai import OpenAI

# Initialize the client
client = OpenAI(
    base_url="https://ark.cn-beijing.volces.com/api/v3",
    api_key=os.environ.get("ARK_API_KEY"),
)

MODEL_ID = "deepseek-v3-2-251201"

def analyze_resume(resume_text, job_description):
    """
    Analyze resume against job description using DeepSeek LLM.
    """
    try:
        prompt = f"""
        You are an expert HR and Technical Recruiter. Analyze the following resume against the job description.
        
        Resume:
        {resume_text[:2000]}... (truncated)

        Job Description:
        {job_description[:2000]}... (truncated)

        Provide the output in valid JSON format with the following structure:
        {{
            "score": <integer between 0-100>,
            "summary": "<brief summary of the match>",
            "suggestions": ["<suggestion 1>", "<suggestion 2>", ...],
            "missing_keywords": ["<keyword 1>", "<keyword 2>", ...]
        }}
        Do not output any markdown formatting or explanations, just the raw JSON.
        """

        completion = client.chat.completions.create(
            model=MODEL_ID,
            messages=[
                {"role": "system", "content": "You are a helpful assistant that outputs only JSON."},
                {"role": "user", "content": prompt},
            ],
        )
        
        content = completion.choices[0].message.content
        # Strip markdown code blocks if present
        if content.startswith("```json"):
            content = content.replace("```json", "").replace("```", "")
        elif content.startswith("```"):
            content = content.replace("```", "")
            
        return json.loads(content)

    except Exception as e:
        print(f"Error in analyze_resume: {e}")
        # Fallback to mock data on error
        return {
            "score": 0,
            "summary": "Error analyzing resume with AI.",
            "suggestions": ["Please try again later."],
            "missing_keywords": []
        }

def generate_interview_questions(resume_text):
    """
    Generate interview questions based on resume using DeepSeek LLM.
    """
    try:
        prompt = f"""
        Based on the following resume, generate 3 technical interview questions.
        
        Resume:
        {resume_text[:2000]}... (truncated)

        Provide the output in valid JSON format with the following structure:
        {{
            "questions": ["<question 1>", "<question 2>", "<question 3>"]
        }}
        Do not output any markdown formatting or explanations, just the raw JSON.
        """

        completion = client.chat.completions.create(
            model=MODEL_ID,
            messages=[
                {"role": "system", "content": "You are a helpful assistant that outputs only JSON."},
                {"role": "user", "content": prompt},
            ],
        )

        content = completion.choices[0].message.content
        if content.startswith("```json"):
            content = content.replace("```json", "").replace("```", "")
        elif content.startswith("```"):
            content = content.replace("```", "")
            
        data = json.loads(content)
        return data.get("questions", [])

    except Exception as e:
        print(f"Error in generate_interview_questions: {e}")
        return [
            "Could not generate questions at this time.",
            "Please check your network connection.",
            "Try again later."
        ]
