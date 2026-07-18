interface InterviewCompleteProps {
  candidateName?: string;
}

export function InterviewComplete({ candidateName }: InterviewCompleteProps) {
  return (
    <section className="hero-panel complete">
      <div className="complete-icon" aria-hidden="true">
        ✓
      </div>
      <h1 className="hero-title">Interview complete</h1>
      <p className="hero-lede">
        {candidateName
          ? `Thank you, ${candidateName}. Your conversation has been recorded and will be reviewed by our team.`
          : 'Thank you for completing your interview. Your responses have been recorded and will be reviewed by our team.'}
      </p>
      <p className="hint">You may close this window.</p>
    </section>
  );
}
