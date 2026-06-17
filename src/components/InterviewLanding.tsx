interface InterviewLandingProps {
  onStart: () => void;
  isLoading: boolean;
}

export function InterviewLanding({ onStart, isLoading }: InterviewLandingProps) {
  return (
    <div className="card landing">
      <div className="badge">Voice Interview</div>
      <h1>Welcome to Your Interview</h1>
      <p className="subtitle">
        You will speak with our AI interviewer. The conversation works like a phone call in your
        browser.
      </p>

      <ul className="instructions">
        <li>Find a quiet place with a stable internet connection</li>
        <li>Use headphones if possible to reduce echo</li>
        <li>Allow microphone access when prompted</li>
        <li>Speak clearly and take your time answering each question</li>
      </ul>

      <button className="btn btn-primary" onClick={onStart} disabled={isLoading}>
        {isLoading ? 'Connecting…' : 'Begin Interview'}
      </button>
    </div>
  );
}
