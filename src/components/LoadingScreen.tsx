import { useProgress } from '@react-three/drei';

interface LoadingScreenProps {
  visible: boolean;
  error: string | null;
  onRetry?: () => void;
}

export function LoadingScreen({ visible, error, onRetry }: LoadingScreenProps) {
  const { progress, active, loaded, total } = useProgress();

  if (!visible && !error) return null;

  const pct = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div className="museum-overlay loading-overlay" role="status" aria-live="polite">
      <div className="loading-card">
        <div className="museum-crest" aria-hidden="true">
          <span className="crest-line" />
          <span className="crest-diamond" />
          <span className="crest-line" />
        </div>

        <p className="eyebrow-label">PREPARING EXHIBITION GROUNDS</p>
        <h2 className="loading-title">VIRTUAL MUSEUM</h2>

        {error ? (
          <div className="error-box" role="alert">
            <p className="error-heading">Unable to Load Museum Environment</p>
            <p className="error-detail">{error}</p>
            {onRetry && (
              <button type="button" className="museum-btn" onClick={onRetry}>
                RETRY LOADING
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="progress-track" aria-label={`Loading progress ${pct}%`}>
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="progress-meta">
              <span>
                {active ? 'Loading 3D Architecture & Galleries...' : 'Initializing Scene...'}
              </span>
              <span className="progress-pct">
                {pct}%{total > 0 ? ` (${loaded}/${total})` : ''}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
