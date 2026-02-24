import './JobCard.css';

export function JobCard({ job, isSaved, onView, onSave, onApply }) {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="job-card-meta">
          <span className={`badge badge--source-${job.source.toLowerCase()}`}>
            {job.source}
          </span>
          <span className="posted-time">
            {job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo} days ago`}
          </span>
        </div>
      </div>

      <div className="job-card-content">
        <h3 className="job-title">{job.title}</h3>
        <p className="job-company">{job.company}</p>
        
        <div className="job-details">
          <div className="detail-row">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span>{job.location}</span>
            <span className="separator">•</span>
            <span className={`badge badge--mode-${job.mode.toLowerCase()}`}>
              {job.mode}
            </span>
          </div>
          
          <div className="detail-row">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span className="badge badge--experience">{job.experience}</span>
          </div>
          
          <div className="detail-row salary-row">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23"></line>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
            <span className="salary">{job.salaryRange}</span>
          </div>
        </div>
      </div>

      <div className="job-card-actions">
        <button className="btn-action btn-view" onClick={() => onView(job)}>
          View
        </button>
        <button 
          className={`btn-action btn-save ${isSaved ? 'saved' : ''}`}
          onClick={() => onSave(job.id)}
        >
          {isSaved ? (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
              Saved
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
              Save
            </>
          )}
        </button>
        <button className="btn-action btn-apply" onClick={() => onApply(job.applyUrl)}>
          Apply
        </button>
      </div>
    </div>
  );
}
