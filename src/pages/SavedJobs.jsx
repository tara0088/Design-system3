import { useMemo } from 'react';
import { jobs } from '../data/jobs';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Navbar } from '../components/Navbar';
import { JobCard } from '../components/JobCard';
import { Modal } from '../components/Modal';
import { EmptyState } from '../components/EmptyState';
import { useState } from 'react';
import './SavedJobs.css';

export function SavedJobs() {
  const [savedJobs, setSavedJobs] = useLocalStorage('savedJobs', []);
  const [selectedJob, setSelectedJob] = useState(null);

  const savedJobsList = useMemo(() => {
    return jobs.filter(job => savedJobs.includes(job.id));
  }, [savedJobs]);

  const handleSave = (jobId) => {
    setSavedJobs(prev => prev.filter(id => id !== jobId));
  };

  const handleApply = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const isJobSaved = (jobId) => savedJobs.includes(jobId);

  return (
    <div className="saved-jobs">
      <Navbar />
      
      <main className="saved-jobs-main">
        <div className="container">
          <header className="saved-jobs-header">
            <h1 className="saved-jobs-title">Saved Jobs</h1>
            <p className="saved-jobs-subtitle">
              {savedJobsList.length} job{savedJobsList.length !== 1 ? 's' : ''} saved
            </p>
          </header>

          {savedJobsList.length > 0 ? (
            <div className="jobs-grid">
              {savedJobsList.map(job => (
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
              icon="bookmark"
              title="No saved jobs yet"
              message="Browse jobs on the dashboard and save the ones you're interested in. Your saved jobs will appear here."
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
