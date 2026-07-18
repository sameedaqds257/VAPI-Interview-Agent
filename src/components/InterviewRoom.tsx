import type { LiveCaption } from '../hooks/useVapiInterview';
import { SubtitleCaption } from './SubtitleCaption';

interface InterviewRoomProps {
  isSpeaking: boolean;
  isConnecting: boolean;
  liveCaption: LiveCaption | null;
  onEnd: () => void;
  roleTitle?: string;
}

export function InterviewRoom({
  isSpeaking,
  isConnecting,
  liveCaption,
  onEnd,
  roleTitle,
}: InterviewRoomProps) {
  const statusLabel = isConnecting
    ? 'Connecting…'
    : isSpeaking
      ? 'Interviewer speaking'
      : 'Listening…';

  const statusClass = isConnecting ? 'connecting' : isSpeaking ? 'speaking' : 'listening';

  return (
    <div className="interview-stage">
      <span className="go-watermark" aria-hidden="true">
        GO!
      </span>

      <section className="hero-panel interview-room">
        {roleTitle && <p className="eyebrow">{roleTitle}</p>}

        <div className="status-bar">
          <div className={`status-indicator ${statusClass}`}>
            <span className="status-dot" />
            <span>{statusLabel}</span>
          </div>
          <button className="btn btn-danger" onClick={onEnd}>
            end interview
          </button>
        </div>

        <div className="voice-orb-wrap">
          <div className={`voice-orb ${statusClass}`} aria-hidden="true">
            <span className="voice-orb-core" />
          </div>
          <div className={`voice-bars ${isSpeaking ? 'is-active' : ''}`} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>

        <SubtitleCaption caption={liveCaption} />
      </section>
    </div>
  );
}
