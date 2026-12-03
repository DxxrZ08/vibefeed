import React from 'react';
import './VibeLoader.css';

const VibeLoader = ({
  title = 'Syncing live signals...',
  subtitle = '',
  steps = [],
  compact = false,
}) => {
  return (
    <div className={`vibe-loader ${compact ? 'vibe-loader--compact' : ''}`} role="status" aria-live="polite">
      <div className="vibe-loader-emblem" aria-hidden="true">
        <span className="vibe-loader-ring vibe-loader-ring--outer" />
        <span className="vibe-loader-ring vibe-loader-ring--inner" />
        <div className="vibe-loader-core">
          <span className="vibe-bar" />
          <span className="vibe-bar" />
          <span className="vibe-bar" />
          <span className="vibe-bar" />
        </div>
      </div>

      {title && <p className="vibe-loader-title">{title}</p>}
      {subtitle && <span className="vibe-loader-subtitle">{subtitle}</span>}

      {steps.length > 0 && (
        <div className="vibe-loader-steps">
          {steps.map((step, index) => (
            <span key={index} className="vibe-loader-step">
              {step}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default VibeLoader;
