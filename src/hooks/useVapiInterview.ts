import { useCallback, useEffect, useRef, useState } from 'react';
import { getAssistantId, getVapi } from '../lib/vapi';

export type InterviewStatus =
  | 'idle'
  | 'connecting'
  | 'in_progress'
  | 'complete'
  | 'error';

export interface LiveCaption {
  role: 'user' | 'assistant';
  text: string;
}

interface TranscriptEvent {
  type?: string;
  role?: string;
  transcript?: string;
  transcriptType?: 'partial' | 'final';
}

function isTranscriptMessage(message: TranscriptEvent): boolean {
  return (
    message.type === 'transcript' ||
    message.type === "transcript[transcriptType='final']"
  );
}

export function useVapiInterview() {
  const [status, setStatus] = useState<InterviewStatus>('idle');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [liveCaption, setLiveCaption] = useState<LiveCaption | null>(null);
  const [error, setError] = useState<string | null>(null);
  const vapiRef = useRef(getVapi());

  useEffect(() => {
    const vapi = vapiRef.current;

    const onCallStart = () => {
      setStatus('in_progress');
      setError(null);
    };

    const onCallEnd = () => {
      setStatus('complete');
      setIsSpeaking(false);
    };

    const onSpeechStart = () => setIsSpeaking(true);
    const onSpeechEnd = () => setIsSpeaking(false);

    const onMessage = (message: TranscriptEvent) => {
      if (!isTranscriptMessage(message) || !message.transcript || !message.role) {
        return;
      }

      const role = message.role === 'user' ? 'user' : 'assistant';

      // Partial chunks stream in — replace the current line instead of stacking.
      // Final transcript replaces the partial with the completed sentence.
      setLiveCaption({ role, text: message.transcript });
    };

    const onError = (err: unknown) => {
      const message =
        err instanceof Error ? err.message : 'An unexpected error occurred during the interview.';
      setError(message);
      setStatus('error');
      setIsSpeaking(false);
    };

    vapi.on('call-start', onCallStart);
    vapi.on('call-end', onCallEnd);
    vapi.on('speech-start', onSpeechStart);
    vapi.on('speech-end', onSpeechEnd);
    vapi.on('message', onMessage);
    vapi.on('error', onError);

    return () => {
      vapi.removeListener('call-start', onCallStart);
      vapi.removeListener('call-end', onCallEnd);
      vapi.removeListener('speech-start', onSpeechStart);
      vapi.removeListener('speech-end', onSpeechEnd);
      vapi.removeListener('message', onMessage);
      vapi.removeListener('error', onError);
      vapi.stop();
    };
  }, []);

  const startInterview = useCallback(async () => {
    setError(null);
    setLiveCaption(null);
    setStatus('connecting');

    try {
      const params = new URLSearchParams(window.location.search);
      const email = params.get('email') ?? '';
      const roleTitle = params.get('roleTitle') ?? '';
      await navigator.mediaDevices.getUserMedia({ audio: true });
      await vapiRef.current.start(getAssistantId(), {
        variableValues: {
          candidateEmail: email,
          RoleTitle: roleTitle,
        },
        metadata: {
          candidateEmail: email,
          RoleTitle: roleTitle,
        },
      });
    } catch (err) {
      let message = 'Failed to start the interview.';
      if (err instanceof DOMException && err.name === 'NotAllowedError') {
        message =
          'Microphone access was denied. Please allow microphone access in your browser settings and try again.';
      } else if (err instanceof Error) {
        message = err.message;
      }
      setError(message);
      setStatus('error');
    }
  }, []);

  const endInterview = useCallback(() => {
    vapiRef.current.stop();
    setStatus('complete');
    setIsSpeaking(false);
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setLiveCaption(null);
    setError(null);
    setIsSpeaking(false);
  }, []);

  return {
    status,
    isSpeaking,
    liveCaption,
    error,
    startInterview,
    endInterview,
    reset,
  };
}
