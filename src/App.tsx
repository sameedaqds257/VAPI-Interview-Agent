import { InterviewComplete } from './components/InterviewComplete';
import { InterviewLanding } from './components/InterviewLanding';
import { InterviewRoom } from './components/InterviewRoom';
import { useVapiInterview } from './hooks/useVapiInterview';

export default function App() {
  const { status, isSpeaking, liveCaption, error, startInterview, endInterview, reset } =
    useVapiInterview();

  const isActive = status === 'connecting' || status === 'in_progress';

  return (
    <div className="app">
      <header className="app-header">
        <span className="logo">Interview Portal</span>
      </header>

      <main className="app-main">
        {status === 'idle' && (
          <InterviewLanding onStart={startInterview} isLoading={false} />
        )}

        {isActive && (
          <InterviewRoom
            isSpeaking={isSpeaking}
            isConnecting={status === 'connecting'}
            liveCaption={liveCaption}
            onEnd={endInterview}
          />
        )}

        {status === 'complete' && <InterviewComplete onDone={reset} />}

        {status === 'error' && (
          <div className="card error-card">
            <h1>Something went wrong</h1>
            <p className="error-message">{error}</p>
            <button className="btn btn-primary" onClick={reset}>
              Try Again
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
