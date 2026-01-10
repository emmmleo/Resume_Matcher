"use client";

import { useState } from "react";
import axios from "axios";
import { Upload, FileText, CheckCircle, AlertCircle, Briefcase, ChevronRight, RefreshCw } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function Home() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [interviewQuestions, setInterviewQuestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setLoading(true);
      setError("");

      const formData = new FormData();
      formData.append("file", selectedFile);

      try {
        const response = await axios.post(`${API_URL}/api/parse_resume`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setResumeText(response.data.text);
        setStep(2);
      } catch (err) {
        setError("Failed to parse resume. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleAnalyze = async () => {
    if (!resumeText || !jobDescription) return;
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(`${API_URL}/api/match`, {
        resume_text: resumeText,
        job_description: jobDescription,
      });
      setAnalysisResult(response.data);
      setStep(3);
    } catch (err) {
      setError("Analysis failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const generateInterviewQuestions = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/api/interview`, {
        resume_text: resumeText,
      });
      setInterviewQuestions(response.data.questions);
    } catch (err) {
      setError("Failed to generate questions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-indigo-600 p-6 text-white">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Briefcase className="w-8 h-8" />
            AI Smart Resume Matcher
          </h1>
          <p className="mt-2 opacity-90">Optimize your resume for your dream job with AI</p>
        </div>

        {/* Progress Steps */}
        <div className="flex border-b">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 p-4 text-center font-medium ${
                step === s ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-400"
              }`}
            >
              Step {s}: {s === 1 ? "Upload Resume" : s === 2 ? "Job Description" : "Analysis"}
            </div>
          ))}
        </div>

        <div className="p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              {error}
            </div>
          )}

          {/* Step 1: Upload */}
          {step === 1 && (
            <div className="text-center py-12">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 hover:border-indigo-500 transition-colors cursor-pointer relative">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                    {loading ? (
                      <RefreshCw className="w-8 h-8 animate-spin" />
                    ) : (
                      <Upload className="w-8 h-8" />
                    )}
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-gray-700">
                      {loading ? "Parsing Resume..." : "Drop your Resume PDF here"}
                    </p>
                    <p className="text-gray-500 mt-2">or click to browse</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: JD Input */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-blue-900">Resume Parsed Successfully</h3>
                  <p className="text-blue-700 text-sm mt-1 line-clamp-2">{resumeText.substring(0, 200)}...</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Paste Job Description (JD)
                </label>
                <textarea
                  className="w-full h-64 p-4 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                  placeholder="Paste the job description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                ></textarea>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleAnalyze}
                  disabled={!jobDescription || loading}
                  className={`px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium flex items-center gap-2 hover:bg-indigo-700 transition-colors ${
                    (!jobDescription || loading) && "opacity-50 cursor-not-allowed"
                  }`}
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" /> Analyzing...
                    </>
                  ) : (
                    <>
                      Analyze Match <ChevronRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Results */}
          {step === 3 && analysisResult && (
            <div className="space-y-8">
              {/* Score */}
              <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-white">
                <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-4xl font-bold backdrop-blur-sm">
                  {analysisResult.score}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Match Score</h2>
                  <p className="opacity-90 mt-1">{analysisResult.summary}</p>
                </div>
              </div>

              {/* Suggestions */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-4 text-gray-800 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    Suggestions
                  </h3>
                  <ul className="space-y-3">
                    {analysisResult.suggestions.map((item: string, i: number) => (
                      <li key={i} className="flex gap-3 text-gray-600">
                        <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm shrink-0">
                          {i + 1}
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border rounded-xl p-6">
                  <h3 className="font-semibold text-lg mb-4 text-gray-800 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-orange-500" />
                    Missing Keywords
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {analysisResult.missing_keywords.map((kw: string, i: number) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interview Questions */}
              <div className="border-t pt-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-semibold text-xl text-gray-800">Mock Interview</h3>
                  <button
                    onClick={generateInterviewQuestions}
                    disabled={loading}
                    className="text-indigo-600 font-medium hover:text-indigo-800"
                  >
                    {interviewQuestions.length > 0 ? "Regenerate Questions" : "Generate Questions"}
                  </button>
                </div>

                {interviewQuestions.length > 0 && (
                  <div className="space-y-4">
                    {interviewQuestions.map((q, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <span className="font-bold text-indigo-500 mr-2">Q{i + 1}.</span>
                        {q}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="flex justify-center pt-4">
                 <button 
                   onClick={() => {
                     setStep(1);
                     setFile(null);
                     setResumeText("");
                     setJobDescription("");
                     setAnalysisResult(null);
                     setInterviewQuestions([]);
                   }}
                   className="text-gray-500 hover:text-gray-800 underline"
                 >
                   Start Over
                 </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
