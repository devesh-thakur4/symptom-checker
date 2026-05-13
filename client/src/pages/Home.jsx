import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeSymptoms } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Home() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    symptomType: '',
    symptoms: '',
    severity: '',
    duration: '',
    age: '',
    gender: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const symptomTypes = [
    "General (Fever, Fatigue, Weakness)",
    "Head & Neck (Headache, Vision, Throat)",
    "Respiratory (Cough, Breathing issues)",
    "Digestive/Gastrointestinal (Nausea, Stomach pain)",
    "Musculoskeletal (Joint pain, Muscle ache)",
    "Neurological (Dizziness, Numbness)",
    "Skin (Rash, Itching)",
    "Cardiovascular (Chest pain, Heart palpitations)",
    "Other"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.symptomType) {
      setError('Please select a symptom category.');
      return;
    }
    if (!formData.severity) {
      setError('Please select the severity of your symptoms.');
      return;
    }
    if (!formData.duration) {
      setError('Please select how long you have had these symptoms.');
      return;
    }
    if (!formData.symptoms.trim()) {
      setError('Please describe your symptoms.');
      return;
    }
    if (!formData.age || formData.age < 0 || formData.age > 150) {
      setError('Please enter a valid age.');
      return;
    }
    if (!formData.gender) {
      setError('Please select your gender.');
      return;
    }

    setLoading(true);
    
    // Combine category and description for the AI
    const combinedSymptoms = `[Category: ${formData.symptomType}] [Severity: ${formData.severity}] [Duration: ${formData.duration}] ${formData.symptoms.trim()}`;

    try {
      const result = await analyzeSymptoms(
        combinedSymptoms,
        parseInt(formData.age),
        formData.gender
      );
      navigate('/results', { state: { data: result.data } });
    } catch (err) {
      const message =
        err.response?.data?.error || err.message || 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Disclaimer Banner */}
      <div className="bg-amber-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex items-center justify-center gap-3">
          <span className="material-icons-round text-amber-600 text-sm">report_problem</span>
          <p className="text-xs sm:text-sm font-medium text-amber-800 text-center">
            This tool is for educational purposes only and does not provide medical diagnoses.
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <main className="gradient-bg min-h-screen">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-600/10 text-primary-600 text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-600 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-600"></span>
                </span>
                Powered by Advanced Medical AI
              </div>

              <h1 className="text-5xl sm:text-6xl font-display font-extrabold leading-[1.1] tracking-tight text-slate-900">
                Check Your <span className="text-primary-600">Symptoms</span> with AI
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-xl">
                Enter your symptoms and receive instant educational health insights. Understand potential conditions and next steps in seconds.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#input-section"
                  className="px-8 py-4 bg-primary-600 text-white font-bold rounded-2xl shadow-lg shadow-primary-600/25 hover:shadow-primary-600/40 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  Analyze Symptoms
                  <span className="material-icons-round">arrow_forward</span>
                </a>
                <button className="px-8 py-4 bg-white text-slate-700 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all">
                  View Sample Report
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-2">
                  <div className="h-10 w-10 rounded-full border-2 border-white bg-primary-200 flex items-center justify-center">
                    <span className="material-icons-round text-primary-600 text-sm">person</span>
                  </div>
                  <div className="h-10 w-10 rounded-full border-2 border-white bg-emerald-200 flex items-center justify-center">
                    <span className="material-icons-round text-emerald-600 text-sm">person</span>
                  </div>
                  <div className="h-10 w-10 rounded-full border-2 border-white bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center">
                    +12k
                  </div>
                </div>
                <p className="text-sm text-slate-500 font-medium">Trusted by 12,000+ users monthly</p>
              </div>
            </div>

            {/* Right: Health Dashboard Card */}
            <div className="relative hidden lg:block">
              <div className="absolute -top-10 -left-10 w-72 h-72 bg-primary-600/20 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl opacity-50"></div>

              <div className="relative glass rounded-3xl border border-white/50 shadow-2xl p-6 overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="font-bold text-slate-900">Health Dashboard</h3>
                    <p className="text-xs text-slate-500">Overview for June 2025</p>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <span className="material-icons-round text-slate-500">notifications</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                    <span className="material-icons-round text-emerald-500 mb-2">favorite</span>
                    <div className="text-2xl font-bold">72 bpm</div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">Resting Heart Rate</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                    <span className="material-icons-round text-blue-500 mb-2">water_drop</span>
                    <div className="text-2xl font-bold">98%</div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">Oxygen Saturation</div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-600/20">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-bold">Next Checkup</h4>
                      <p className="text-xs text-white/80">In 2 days, 10:00 AM</p>
                    </div>
                    <span className="material-icons-round">calendar_today</span>
                  </div>
                  <div className="flex -space-x-1">
                    <div className="h-6 w-6 rounded-full border border-white/30 bg-white/20"></div>
                    <div className="h-6 w-6 rounded-full border border-white/30 bg-white/20"></div>
                  </div>
                </div>

                {/* Floating Icons */}
                <div className="absolute -right-4 top-1/4 animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="h-12 w-12 rounded-2xl glass shadow-lg flex items-center justify-center text-primary-600 border border-white/50">
                    <span className="material-icons-round">medication</span>
                  </div>
                </div>
                <div className="absolute -left-2 bottom-1/4 animate-bounce" style={{ animationDuration: '4s' }}>
                  <div className="h-10 w-10 rounded-2xl glass shadow-lg flex items-center justify-center text-rose-500 border border-white/50">
                    <span className="material-icons-round">emergency</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="max-w-4xl mx-auto px-4 pb-32" id="input-section">
          <div className="bg-white rounded-[2rem] border border-slate-200 shadow-2xl p-8 sm:p-12 transition-all">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-display font-bold mb-4">Start Your Analysis</h2>
              <p className="text-slate-500">Please provide as much detail as possible for accurate insights.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8" id="symptom-form">
              {/* Error Message */}
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-sm text-red-700 flex items-start gap-2 animate-scale-in">
                  <span className="material-icons-round text-red-500 text-lg">error_outline</span>
                  {error}
                </div>
              )}

              {/* Symptom Category */}
              <div className="space-y-3">
                <label className="block text-sm font-bold text-slate-700 ml-1">Symptom Category</label>
                <select
                  name="symptomType"
                  value={formData.symptomType}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary-600 focus:border-primary-600 text-slate-700 transition-all text-sm"
                >
                  <option value="" disabled>Select the main category of your symptom</option>
                  {symptomTypes.map((type, idx) => (
                    <option key={idx} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Severity & Duration */}
              <div className="grid sm:grid-cols-2 gap-6">
                {/* Severity */}
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Severity</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Mild", "Moderate", "Severe"].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setFormData({ ...formData, severity: level })}
                        className={`py-3 px-2 rounded-2xl border text-sm font-semibold transition-all ${
                          formData.severity === level
                            ? "bg-primary-600 border-primary-600 text-white shadow-md shadow-primary-600/20"
                            : "bg-white border-slate-200 text-slate-600 hover:border-primary-300 hover:bg-primary-50"
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Duration</label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary-600 focus:border-primary-600 text-slate-700 transition-all text-sm"
                  >
                    <option value="" disabled>How long have you felt this way?</option>
                    <option value="Less than 24 hours">Less than 24 hours</option>
                    <option value="1 to 3 days">1 to 3 days</option>
                    <option value="4 to 7 days">4 to 7 days</option>
                    <option value="1 to 2 weeks">1 to 2 weeks</option>
                    <option value="More than 2 weeks">More than 2 weeks</option>
                    <option value="More than a month">More than a month</option>
                  </select>
                </div>
              </div>

              {/* Symptoms */}
              <div className="space-y-3">
                <label className="block text-sm font-bold text-slate-700 ml-1">Describe your symptoms in detail</label>
                
                {/* Quick Symptom Suggestions */}
                <div className="flex flex-wrap gap-2 pb-2">
                  {[
                    "Sharp headache and occasional dizziness",
                    "Persistent cough with mild fever",
                    "Stomach pain and bloating after eating",
                    "Lower back pain that radiates to my leg",
                    "Feeling unusually tired and short of breath"
                  ].map((symptom, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, symptoms: symptom }))}
                      className="px-3 py-1.5 bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-200 rounded-lg text-xs font-medium transition-colors text-left"
                    >
                      {symptom}
                    </button>
                  ))}
                </div>

                <textarea
                  name="symptoms"
                  rows={5}
                  placeholder="Example: I've been having a sharp headache behind my left eye and occasional dizziness for the last two days..."
                  value={formData.symptoms}
                  onChange={handleChange}
                  className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary-600 focus:border-primary-600 placeholder:text-slate-400 transition-all text-sm resize-none"
                />
              </div>

              {/* Age & Gender */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Age</label>
                  <input
                    name="age"
                    type="number"
                    min="0"
                    max="120"
                    placeholder="e.g. 28"
                    value={formData.age}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary-600 focus:border-primary-600 placeholder:text-slate-400 transition-all text-sm"
                  />
                </div>
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-700 ml-1">Gender Assigned at Birth</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary-600 focus:border-primary-600 text-slate-700 transition-all text-sm"
                  >
                    <option value="" disabled>Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Prefer not to say</option>
                  </select>
                </div>
              </div>

              {/* Info Note */}
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-icons-round text-primary-600">info</span>
                  <span className="text-sm font-bold text-slate-700">Important Note</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Adding information about existing medical conditions or current medications can help provide more tailored educational results.
                </p>
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  id="analyze-btn"
                  className="w-full py-5 bg-primary-600 text-white text-lg font-bold rounded-2xl shadow-xl shadow-primary-600/25 hover:shadow-primary-600/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                >
                  Analyze & Generate Report
                  <span className="material-icons-round">science</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
