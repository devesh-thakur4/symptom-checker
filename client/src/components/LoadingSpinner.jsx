export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center gap-6 py-20 animate-fade-in">
      {/* Spinner */}
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-primary-100"></div>
        <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-transparent border-t-primary-600 animate-spin"></div>
        <div className="absolute inset-2 w-12 h-12 rounded-full border-4 border-transparent border-b-primary-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>

      {/* Text */}
      <div className="text-center space-y-2">
        <h3 className="text-lg font-display font-bold text-slate-800">Analyzing Your Symptoms</h3>
        <p className="text-sm text-slate-500">Our AI is reviewing your health data...</p>
      </div>

      {/* Progress Dots */}
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2.5 h-2.5 rounded-full bg-primary-600 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
