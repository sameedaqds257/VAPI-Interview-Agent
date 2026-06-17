interface InterviewCompleteProps {
  onDone?: () => void;
}

export function InterviewComplete({ onDone }: InterviewCompleteProps) {
  return (
    <div className="card complete">
      <div className="complete-icon">✓</div>
      <h1>Interview Complete</h1>
      <p className="subtitle">
        Thank you for completing your interview. Your responses have been recorded and will be
        reviewed by our team.
      </p>
      <p className="hint">You may now close this window.</p>
      {onDone && (
        <button className="btn btn-secondary" onClick={onDone}>
          Start Over
        </button>
      )}
    </div>
  );
}
