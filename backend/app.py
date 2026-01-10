from flask import Flask, request, jsonify
from flask_cors import CORS
from utils import parse_pdf
from llm_service import analyze_resume, generate_interview_questions
from db import get_db
import os

app = Flask(__name__)
CORS(app)

@app.route('/')
def hello():
    return jsonify({"message": "Resume Matcher API is running"})

@app.route('/api/parse_resume', methods=['POST'])
def parse_resume_endpoint():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400
        
    if file and file.filename.endswith('.pdf'):
        text = parse_pdf(file)
        if text is not None:
            return jsonify({"text": text})
        else:
            return jsonify({"error": "Failed to parse PDF"}), 500
    else:
        return jsonify({"error": "Invalid file type. Only PDF is supported"}), 400

@app.route('/api/match', methods=['POST'])
def match_resume():
    data = request.json
    resume_text = data.get('resume_text')
    job_description = data.get('job_description')
    
    if not resume_text or not job_description:
        return jsonify({"error": "Missing resume_text or job_description"}), 400
    
    result = analyze_resume(resume_text, job_description)
    
    # Save to DB (Optional for now)
    db = get_db()
    if db is not None:
        db.matches.insert_one({
            "resume_text": resume_text[:100] + "...",
            "job_description": job_description[:100] + "...",
            "result": result
        })
    
    return jsonify(result)

@app.route('/api/interview', methods=['POST'])
def interview_questions():
    data = request.json
    resume_text = data.get('resume_text')
    
    if not resume_text:
        return jsonify({"error": "Missing resume_text"}), 400
        
    questions = generate_interview_questions(resume_text)
    return jsonify({"questions": questions})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
