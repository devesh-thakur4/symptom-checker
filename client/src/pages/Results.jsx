import { useLocation, useNavigate, Link } from 'react-router-dom';

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.data;

  // If no data, redirect to home
  if (!data) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 animate-fade-in">
        <div className="w-20 h-20 rounded-[20px] bg-surface-container flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-outline text-4xl" data-icon="search_off">search_off</span>
        </div>
        <h2 className="font-hero-heading-mobile text-hero-heading-mobile text-on-surface mb-2">No Analysis Found</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">Please submit your symptoms first to see results.</p>
        <Link
          to="/"
          className="px-8 py-4 rounded-full primary-gradient text-white font-bold hover:opacity-90 transition-all scale-100 active:scale-95 shadow-md"
        >
          Go to Symptom Checker
        </Link>
      </div>
    );
  }

  const { analysis } = data;

  if (!analysis) return null;

  const getSeverityStyle = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high':
        return {
          bg: 'bg-error-container',
          text: 'text-error',
          icon: 'warning',
          desc: 'Requires immediate attention from a healthcare provider or urgent care facility.'
        };
      case 'medium':
        return {
          bg: 'bg-[#fff0c2]', // custom yellow container
          text: 'text-[#7d5700]', // custom yellow on-container
          icon: 'info',
          desc: 'Should be evaluated by a healthcare professional soon.'
        };
      case 'low':
      default:
        return {
          bg: 'bg-[#c4edd0]', // custom green container
          text: 'text-[#005227]', // custom green on-container
          icon: 'check_circle',
          desc: 'Monitor symptoms and consult a doctor if they persist or worsen.'
        };
    }
  };

  const severityStyle = getSeverityStyle(analysis.severity);

  return (
    <div className="flex-grow w-full max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop py-12 animate-fade-in">
      {/* Results Header */}
      <section className="mb-section-gap">
        <h1 className="font-hero-heading text-hero-heading text-on-surface mb-4">Analysis Results</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Based on the symptoms provided, our AI has analyzed potential health conditions. Please review these results carefully and consult a medical professional for a formal diagnosis.
        </p>
      </section>

      {/* Bento Grid Results */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Severity Level */}
        <div className="md:col-span-4 bg-surface-container-lowest p-6 rounded-[24px] border border-outline-variant shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col relative overflow-hidden group">
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className={`material-symbols-outlined ${severityStyle.text} text-2xl`} data-icon={severityStyle.icon} style={{fontVariationSettings: "'FILL' 1"}}>{severityStyle.icon}</span>
                <h3 className="font-card-title text-card-title text-on-surface">Severity Level</h3>
              </div>
              <div className={`inline-flex items-center px-4 py-2 rounded-full ${severityStyle.bg} ${severityStyle.text} font-bold text-label-sm uppercase tracking-wider mb-4`}>
                {analysis.severity} Risk
              </div>
            </div>
            <p className="text-on-surface-variant font-body-md mt-4">{severityStyle.desc}</p>
          </div>
          {/* Large subtle background icon */}
          <div className={`absolute -right-8 -bottom-8 opacity-[0.08] transition-transform duration-500 group-hover:scale-110 ${severityStyle.text}`}>
            <span className="material-symbols-outlined text-[160px]" style={{fontVariationSettings: "'FILL' 1"}} data-icon={severityStyle.icon}>{severityStyle.icon}</span>
          </div>
        </div>

        {/* Possible Conditions */}
        <div className="md:col-span-8 bg-surface-container-lowest p-6 rounded-[24px] border border-outline-variant shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary text-2xl" data-icon="clinical_notes" style={{fontVariationSettings: "'FILL' 1"}}>clinical_notes</span>
            <h3 className="font-card-title text-card-title text-on-surface">Possible Conditions</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
            {analysis.possibleConditions.map((condition, index) => {
              const matchPercentage = Math.max(85 - (index * 15), 45); 
              return (
                <div key={index} className="flex flex-col justify-between p-4 bg-surface-container-low rounded-2xl border border-transparent hover:border-primary-fixed transition-all animate-slide-up hover:shadow-sm" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="mb-3">
                    <h4 className="font-card-title text-body-md font-bold text-on-surface mb-1">{condition}</h4>
                    <p className="text-on-surface-variant text-[13px]">Based on reported symptoms</p>
                  </div>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="w-full bg-surface-variant rounded-full h-2 mr-3 overflow-hidden">
                      <div className="bg-primary h-full rounded-full transition-all duration-1000" style={{ width: `${matchPercentage}%` }}></div>
                    </div>
                    <span className="text-primary font-bold text-[13px] whitespace-nowrap">{matchPercentage}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommended Doctor */}
        <div className="md:col-span-5 bg-surface-container-lowest p-6 rounded-[24px] border border-outline-variant shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden relative group">
          <div className="flex items-center gap-2 mb-6 relative z-10">
            <span className="material-symbols-outlined text-secondary text-2xl" data-icon="stethoscope" style={{fontVariationSettings: "'FILL' 1"}}>stethoscope</span>
            <h3 className="font-card-title text-card-title text-on-surface">Recommended Specialist</h3>
          </div>
          <div className="flex items-center gap-4 relative z-10 bg-surface-container-low p-4 rounded-2xl">
            <div className="relative shrink-0">
              <img 
                alt="Doctor" 
                className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcbd8HqcG8xBDUTCu4n0LxM-s13q_r2WoFBOKBUtE5gcpgz2k6dSPP9-ymxjVIse1xNZPiWJYiYYq5xGgCfp-S69_2UrvoSXjTJubBiM-pId5k2sWLAcEJw5auHzZ8BRD_6WnE9y2ONV1zA7tTj2HUutsiBN8y4u29kdd-N2W6nbgVVVmWw48brxbbbTmcP-lQLilq5l91e1bcY1QKggvP1qevMDyjJ8i-F9V27-PBLBB7DJal5WNHdNq9lRzHaEvehq-pO0IV"
              />
              <div className="absolute -bottom-1 -right-1 bg-[#10B981] w-4 h-4 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <p className="font-card-title text-body-md font-bold text-on-surface leading-tight">{analysis.recommendedDoctor}</p>
              <div className="flex items-center gap-1 text-secondary mt-1">
                <span className="material-symbols-outlined text-[16px]" data-icon="star" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                <span className="font-bold text-[13px]">Highly Recommended</span>
              </div>
            </div>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-[0.03] transition-transform duration-500 group-hover:scale-110">
            <span className="material-symbols-outlined text-[120px]" data-icon="medical_services" style={{fontVariationSettings: "'FILL' 1"}}>medical_services</span>
          </div>
        </div>

        {/* Precautions */}
        <div className="md:col-span-7 bg-surface-container-lowest p-6 rounded-[24px] border border-outline-variant shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center gap-2 mb-5">
            <span className="material-symbols-outlined text-tertiary text-2xl" data-icon="shield_with_heart" style={{fontVariationSettings: "'FILL' 1"}}>shield_with_heart</span>
            <h3 className="font-card-title text-card-title text-on-surface">Precautions</h3>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {analysis.precautions.map((precaution, index) => (
              <li key={index} className="flex items-start gap-3 p-3 bg-surface-container-low rounded-xl animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <span className="material-symbols-outlined text-tertiary text-[20px] shrink-0" data-icon="check_circle" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                <span className="text-on-surface-variant text-[14px] leading-snug pt-0.5">{precaution}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Urgent Care Advice */}
        <div className="md:col-span-12 primary-gradient p-8 rounded-[24px] shadow-md flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden mt-2">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
          <div className="flex items-start gap-5 text-white relative z-10">
            <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm shrink-0">
              <span className="material-symbols-outlined text-[32px]" data-icon="emergency" style={{fontVariationSettings: "'FILL' 1"}}>emergency</span>
            </div>
            <div>
              <h3 className="font-section-heading text-[22px] font-bold mb-2">Urgent Care Advice</h3>
              <p className="max-w-3xl text-white/90 font-body-md leading-relaxed">{analysis.urgentCareAdvice}</p>
            </div>
          </div>
          <button 
            className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-surface-container-low transition-all scale-100 active:scale-95 shadow-lg whitespace-nowrap mt-4 md:mt-0 relative z-10 flex items-center gap-2"
            onClick={() => window.open(`https://www.google.com/maps/search/nearest+hospital`, '_blank')}
          >
            <span className="material-symbols-outlined text-[20px]" data-icon="directions" style={{fontVariationSettings: "'FILL' 1"}}>directions</span>
            Find Nearest Hospital
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-section-gap flex flex-col sm:flex-row items-center justify-center gap-gutter">
        <button 
          onClick={() => navigate('/')}
          className="w-full sm:w-auto px-10 py-4 rounded-xl border border-secondary text-secondary font-bold hover:bg-secondary-fixed transition-all scale-100 active:scale-95"
        >
          Check Another Symptom
        </button>
        <Link 
          to="/history"
          className="w-full sm:w-auto px-10 py-4 rounded-xl primary-gradient text-white font-bold hover:opacity-90 transition-all scale-100 active:scale-95 shadow-md text-center"
        >
          View History
        </Link>
      </div>
    </div>
  );
}
