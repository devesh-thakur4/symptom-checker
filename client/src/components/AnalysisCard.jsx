export default function AnalysisCard({ analysis }) {
  if (!analysis) return null;

  const severityClass = {
    Low: 'severity-low',
    Medium: 'severity-medium',
    High: 'severity-high',
  }[analysis.severity] || 'severity-low';

  const severityIcon = {
    Low: 'check_circle',
    Medium: 'warning',
    High: 'error',
  }[analysis.severity] || 'check_circle';

  return (
    <div className="space-y-5 animate-slide-up">
      {/* Severity Badge */}
      <div className="flex items-center justify-center">
        <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold ${severityClass}`}>
          <span className="material-icons-round text-lg">{severityIcon}</span>
          Severity: {analysis.severity}
        </div>
      </div>

      {/* Possible Conditions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center shadow-md">
            <span className="material-icons-round text-white text-xl">biotech</span>
          </div>
          <h3 className="text-base font-display font-semibold text-slate-800">Possible Conditions</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {analysis.possibleConditions.map((condition, index) => (
            <span
              key={index}
              className="px-3 py-1.5 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium border border-primary-100 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {condition}
            </span>
          ))}
        </div>
      </div>

      {/* Recommended Doctor */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-md">
            <span className="material-icons-round text-white text-xl">person</span>
          </div>
          <h3 className="text-base font-display font-semibold text-slate-800">Recommended Specialist</h3>
        </div>
        <p className="text-emerald-700 font-medium text-lg ml-[52px]">
          {analysis.recommendedDoctor}
        </p>
      </div>

      {/* Precautions */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-violet-500 flex items-center justify-center shadow-md">
            <span className="material-icons-round text-white text-xl">verified</span>
          </div>
          <h3 className="text-base font-display font-semibold text-slate-800">Precautions</h3>
        </div>
        <ul className="space-y-2.5 ml-[52px]">
          {analysis.precautions.map((precaution, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-slate-700 animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-violet-100 flex items-center justify-center mt-0.5">
                <span className="text-xs text-violet-600 font-bold">{index + 1}</span>
              </span>
              {precaution}
            </li>
          ))}
        </ul>
      </div>

      {/* Urgent Care Advice */}
      <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-200/60 rounded-2xl p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center shadow-md">
            <span className="material-icons-round text-white text-xl">emergency</span>
          </div>
          <div>
            <h3 className="text-base font-display font-semibold text-red-800 mb-1">When to Seek Urgent Care</h3>
            <p className="text-sm text-red-700 leading-relaxed">
              {analysis.urgentCareAdvice}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
