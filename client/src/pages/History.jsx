import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getHistory } from '../services/api';

export default function History() {
  const [checks, setChecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const navigate = useNavigate();

  useEffect(() => { fetchHistory(); }, []);

  const fetchHistory = async () => {
    try {
      const result = await getHistory();
      setChecks(result.data || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load history.');
    } finally {
      setLoading(false);
    }
  };

  const getSeverityStyle = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high':
        return {
          badge: 'bg-error-container text-error',
          label: 'CRITICAL',
          icon: 'medical_services',
          iconBg: 'bg-error-container',
          iconColor: 'text-error'
        };
      case 'medium':
        return {
          badge: 'bg-[#fff0c2] text-[#7d5700]',
          label: 'MODERATE',
          icon: 'respiratory_rate',
          iconBg: 'bg-[#fff0c2]',
          iconColor: 'text-[#7d5700]'
        };
      case 'low':
      default:
        return {
          badge: 'bg-[#c4edd0] text-[#005227]',
          label: 'MILD',
          icon: 'check_circle',
          iconBg: 'bg-[#c4edd0]',
          iconColor: 'text-[#005227]'
        };
    }
  };

  const filteredChecks = checks.filter(check => {
    const matchesSearch = check.symptoms.toLowerCase().includes(search.toLowerCase());
    if (filter === 'All') return matchesSearch;
    if (filter === 'Critical' && check.analysis?.severity?.toLowerCase() === 'high') return matchesSearch;
    if (filter === 'Moderate' && check.analysis?.severity?.toLowerCase() === 'medium') return matchesSearch;
    if (filter === 'Mild' && (!check.analysis?.severity || check.analysis?.severity?.toLowerCase() === 'low')) return matchesSearch;
    return false;
  });

  return (
    <div className="w-full max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop py-12 animate-fade-in min-h-screen">
      {/* Header Section */}
      <div className="mb-section-gap">
        <h1 className="font-hero-heading text-hero-heading text-on-surface mb-4">Diagnostic History</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Review your previous health assessments and track changes in symptoms over time for better clinical insights.
        </p>
      </div>

      {/* Search & Filter Cluster */}
      <section className="mb-gutter">
        <div className="flex flex-col md:flex-row gap-gutter items-stretch md:items-center">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input 
              className="w-full h-[56px] pl-12 pr-4 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition-all duration-200 text-body-md" 
              placeholder="Search by symptoms..." 
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {/* Quick Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <span className="font-label-sm text-on-surface-variant whitespace-nowrap mr-2">Filter by:</span>
            {['All', 'Critical', 'Moderate', 'Mild'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-full font-label-sm whitespace-nowrap transition-colors ${
                  filter === f 
                    ? 'bg-primary-container text-on-primary-container' 
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-variant'
                }`}
              >
                {f === 'All' ? 'All Records' : f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {error && <div className="mb-6 p-4 bg-error-container border border-error rounded-xl text-sm text-error">{error}</div>}

      {/* History Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Main List */}
        <div className="lg:col-span-8 space-y-gutter">
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (<div key={i} className="rounded-[20px] p-6 bg-surface-container-high animate-pulse h-32" />))}
            </div>
          ) : filteredChecks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-section-gap text-center max-w-md mx-auto animate-fade-in">
              <div className="w-32 h-32 mb-8 bg-surface-container rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-[64px] text-outline-variant">history_off</span>
              </div>
              <h2 className="font-section-heading text-section-heading text-on-surface mb-4">No History Yet</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">You haven't run any diagnostic checks that match this filter. Start a new assessment to see your history here.</p>
              <Link to="/" className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-md hover:shadow-lg transition-all active:scale-95">
                Check Symptoms Now
              </Link>
            </div>
          ) : (
            filteredChecks.map((check, index) => {
              const style = getSeverityStyle(check.analysis?.severity);
              const date = new Date(check.created_at);
              const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
              const formattedTime = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
              
              // Extract a few main symptoms to show as tags
              const symptomTags = check.symptoms.split(',').slice(0, 3).map(s => s.trim());

              return (
                <div 
                  key={check.id}
                  onClick={() => navigate('/results', { state: { data: check } })}
                  className="bg-surface-container-lowest p-6 rounded-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:border-primary-container cursor-pointer transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex gap-4">
                      <div className={`w-12 h-12 shrink-0 rounded-xl ${style.iconBg} flex items-center justify-center`}>
                        <span className={`material-symbols-outlined ${style.iconColor}`} style={{fontVariationSettings: "'FILL' 1"}}>{style.icon}</span>
                      </div>
                      <div>
                        <h3 className="font-card-title text-card-title text-on-surface mb-1 line-clamp-1">
                          {check.analysis?.possibleConditions?.[0] || 'Health Assessment'}
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {symptomTags.map((tag, i) => (
                            <span key={i} className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm capitalize">
                              {tag}
                            </span>
                          ))}
                          {check.symptoms.split(',').length > 3 && (
                            <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm">
                              +{check.symptoms.split(',').length - 3} more
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-on-surface-variant font-label-sm">
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">calendar_today</span> {formattedDate}</span>
                          <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">schedule</span> {formattedTime}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-start md:items-end justify-between ml-16 md:ml-0">
                      <span className={`px-4 py-1 rounded-full ${style.badge} font-label-sm font-bold`}>{style.label}</span>
                      <button className="mt-4 md:mt-0 flex items-center gap-2 text-primary font-label-sm hover:underline">
                        View Details <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Sidebar Context Cards */}
        <aside className="lg:col-span-4 space-y-gutter">
          <div className="primary-gradient p-gutter rounded-[20px] text-white shadow-lg overflow-hidden relative">
            <div className="relative z-10">
              <h4 className="font-card-title text-card-title mb-4">Health Trends</h4>
              <p className="font-body-md mb-6 opacity-90">Based on your history, keep monitoring your symptoms. Stay consistent with your preventive care!</p>
              <button className="w-full bg-white text-primary font-bold py-3 rounded-xl transition-all hover:bg-surface-container-low active:scale-95 shadow-md">Download PDF Report</button>
            </div>
            {/* Decorative Element */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
          </div>

          <div className="bg-surface-container-low p-gutter rounded-[20px] border border-outline-variant">
            <h4 className="font-card-title text-card-title text-on-surface mb-4">Need Help?</h4>
            <p className="font-body-md text-on-surface-variant mb-6">If you are experiencing a medical emergency, please call 911 immediately or go to the nearest emergency room.</p>
            <div className="space-y-3">
              <a className="flex items-center gap-3 text-secondary font-label-sm hover:underline" href="#">
                <span className="material-symbols-outlined">contact_support</span> Talk to a specialist
              </a>
              <a className="flex items-center gap-3 text-secondary font-label-sm hover:underline" href="#">
                <span className="material-symbols-outlined">find_in_page</span> Find local clinics
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
