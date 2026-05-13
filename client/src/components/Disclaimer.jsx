export default function Disclaimer() {
  return (
    <div className="p-5 rounded-2xl bg-amber-50 border border-amber-100">
      <div className="flex items-start gap-3">
        <span className="material-icons-round text-amber-600 text-lg mt-0.5">report_problem</span>
        <div>
          <h4 className="text-sm font-bold text-amber-800 mb-1">Medical Disclaimer</h4>
          <p className="text-xs text-amber-700 leading-relaxed">
            This tool provides educational health insights only and does not constitute medical advice,
            diagnosis, or treatment. Always consult a qualified healthcare professional for medical concerns.
          </p>
        </div>
      </div>
    </div>
  );
}
