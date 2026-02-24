import { useState, useMemo } from 'react';
import { jobs } from '../data/jobs';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Navbar } from '../components/Navbar';
import { FilterBar } from '../components/FilterBar';
import { JobCard } from '../components/JobCard';
import { Modal } from '../components/Modal';
import { EmptyState } from '../components/EmptyState';
import './Dashboard.css';

function parseSalary(salaryRange) {
  if (salaryRange.includes('LPA')) {
    const match = salaryRange.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  }
  if (salaryRange.includes('month')) {
    const match = salaryRange.match(/₹(\d+)k/);
    return match ? parseInt(match[1]) * 12 / 100 : 0;
  }
  return 0;
}

export function Dashboard() {
  const [savedJobs, setSavedJobs] = useLocalStorage('savedJobs', []);
  const [selectedJob, setSelectedJob] = useState(null);
  const [filters, setFilters] = useState({
    keyword: '',
    location: '',
    mode: '',
    experience: '',
    source: '',
    sort: 'latest'
  });

  const filteredJobs = useMemo(() => {
    let result = jobs.filter(job => {
      const matchesKeyword = !filters.keyword || 
        job.title.toLowerCase().includes(filters.keyword.toLowerCase()) ||
        job.company.toLowerCase().includes(filters.keyword.toLowerCase());
      
      const matchesLocation = !filters.location || job.location === filters.location;
      const matchesMode = !filters.mode || job.mode === filters.mode;
      const matchesExperience = !filters.experience || job.experience === filters.experience;
      const matchesSource = !filters.source || job.source === filters.source;

      return matchesKeyword && matchesLocation && matchesMode && matchesExperience && matchesSource;
    });

    switch (filters.sort) {
      case 'latest':
        result = result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
        break;
      case 'oldest':
        result = result.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo);
        break;
      case 'salary-high':
        result = result.sort((a, b) => parseSalary(b.salaryRange) - parseSalary(a.salaryRange));
        break;
      case 'salary-low':
        result = result.sort((a, b) => parseSalary(a.salaryRange) - parseSalary(b.salaryRange));
        break;
      default:
        break;
    }

    return result;
  }, [filters]);

  const handleSave = (jobId) => {
    setSavedJobs(prev => {
      if (prev.includes(jobId)) {
        return prev.filter(id => id !== jobId);
      }
      return [...prev, jobId];
    });
  };

  const handleApply = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const isJobSaved = (jobId) => savedJobs.includes(jobId);

  return (
    <div className="dashboard">
      <Navbar />
      
      <main className="dashboard-main">
        <div className="container">
          <header className="dashboard-header">
            <h1 className="dashboard-title">Discover Your Next Opportunity</h1>
            <p className="dashboard-subtitle">
              {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} available
            </p>
          </header>

          <FilterBar filters={filters} onFilterChange={setFilters} />

          {filteredJobs.length > 0 ? (
            <div className="jobs-grid">
              {filteredJobs.map(job => (
                <JobCard
                  key={job.id}
                  job={job}
                  isSaved={isJobSaved(job.id)}
                  onView={setSelectedJob}
                  onSave={handleSave}
                  onApply={handleApply}
                />
              ))}
            </div>
          ) : (
            <EmptyState 
              title="No jobs match your search"
              message="Try adjusting your filters or search terms to find more opportunities."
            />
          )}
        </div>
      </main>

      <Modal 
        job={selectedJob} 
        onClose={() => setSelectedJob(null)} 
      />
    </div>
  );
}
