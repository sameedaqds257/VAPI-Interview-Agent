import type { LiveCaption } from '../hooks/useVapiInterview';
import { SubtitleCaption } from './SubtitleCaption';

interface InterviewRoomProps {
  isSpeaking: boolean;
  isConnecting: boolean;
  liveCaption: LiveCaption | null;
  onEnd: () => void;
}

export function InterviewRoom({
  isSpeaking,
  isConnecting,
  liveCaption,
  onEnd,
}: InterviewRoomProps) {
  const statusLabel = isConnecting
    ? 'Connecting…'
    : isSpeaking
      ? 'Interviewer speaking'
      : 'Listening…';

  const statusClass = isConnecting ? 'connecting' : isSpeaking ? 'speaking' : 'listening';

  return (
    <div className="card interview-room">
      <div className="status-bar">
        <div className={`status-indicator ${statusClass}`}>
          <span className="status-dot" />
          <span>{statusLabel}</span>
        </div>
        <button className="btn btn-danger" onClick={onEnd}>
          End Interview
        </button>
      </div>

      <SubtitleCaption caption={liveCaption} />
    </div>
  );
}
