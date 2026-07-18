interface InterviewLandingProps {
  onStart: () => void;
  isLoading: boolean;
  candidateName?: string;
  roleTitle?: string;
}

export function InterviewLanding({
  onStart,
  isLoading,
  candidateName,
  roleTitle,
}: InterviewLandingProps) {
  const greeting = candidateName ? `Welcome, ${candidateName}` : 'Welcome to your interview';

  return (
    <section className="hero-panel landing">
      <p className="eyebrow">365 Adventures · Voice Interview</p>
      <h1 className="hero-title">{greeting}</h1>
      <p className="hero-lede">
        {roleTitle
          ? `You’re interviewing for ${roleTitle}. This is a live voice conversation in your browser — like a call.`
          : 'This is a live voice conversation in your browser. Find a quiet space and allow microphone access when prompted.'}
      </p>

      <ul className="prep-list">
        <li>Quiet place, stable connection</li>
        <li>Headphones help reduce echo</li>
        <li>Speak clearly — take your time</li>
      </ul>

      <button className="btn btn-primary" onClick={onStart} disabled={isLoading}>
        {isLoading ? 'connecting…' : 'begin interview'}
      </button>
    </section>
  );
}
