interface WelcomeScreenProps {
  visible: boolean;
  modelReady: boolean;
  onStartExploring: () => void;
  onStartFreeCursor: () => void;
}

export function WelcomeScreen({
  visible,
  modelReady,
  onStartExploring,
  onStartFreeCursor,
}: WelcomeScreenProps) {
  if (!visible) return null;

  return (
    <div className="museum-overlay welcome-overlay">
      <div className="welcome-backdrop-vignette" aria-hidden="true" />
      <main className="welcome-card">
        <div className="museum-crest" aria-hidden="true">
          <span className="crest-line" />
          <span className="crest-diamond" />
          <span className="crest-line" />
        </div>

        <p className="eyebrow-label">FIRST-PERSON ARCHITECTURAL WALKTHROUGH</p>
        <h1 className="welcome-title">VIRTUAL MUSEUM</h1>
        <p className="welcome-subtitle">
          Explore History Through an Immersive 3D Experience
        </p>

        <div className="welcome-divider" aria-hidden="true" />

        <div className="welcome-controls-preview">
          <div className="preview-item">
            <kbd>W A S D</kbd>
            <span>Walk</span>
          </div>
          <div className="preview-item">
            <kbd>Mouse</kbd>
            <span>Look / Drag</span>
          </div>
          <div className="preview-item">
            <kbd>Shift</kbd>
            <span>Move Faster</span>
          </div>
          <div className="preview-item">
            <kbd>Tab / ESC</kbd>
            <span>Free Cursor</span>
          </div>
        </div>

        <div className="welcome-cta-group">
          <button
            type="button"
            className="museum-btn welcome-cta"
            onClick={onStartExploring}
            disabled={!modelReady}
          >
            {modelReady ? 'START EXPLORING' : 'PREPARING MUSEUM...'}
          </button>

          <button
            type="button"
            className="museum-btn-outline welcome-cta-secondary"
            onClick={onStartFreeCursor}
            disabled={!modelReady}
          >
            FREE CURSOR MODE (DRAG TO LOOK)
          </button>
        </div>

        <p className="welcome-footnote">
          Switch anytime between Locked FPS and Free Cursor mode using Tab or the top-right toggle.
        </p>
      </main>
    </div>
  );
}
