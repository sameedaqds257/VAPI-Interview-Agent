import type { LiveCaption } from '../hooks/useVapiInterview';

interface SubtitleCaptionProps {
  caption: LiveCaption | null;
}

export function SubtitleCaption({ caption }: SubtitleCaptionProps) {
  return (
    <div className="subtitle-area">
      {caption ? (
        <p className={`subtitle-text ${caption.role}`}>{caption.text}</p>
      ) : (
        <p className="subtitle-placeholder">Subtitles will appear here…</p>
      )}
    </div>
  );
}
