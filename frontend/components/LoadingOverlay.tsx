'use client';

import { useLoading } from './LoadingProvider';

export default function LoadingOverlay() {
  const { isLoading } = useLoading();

  if (!isLoading) {
    return null;
  }

  return (
    <div
      className="loading-overlay"
      role="status"
      aria-live="polite"
      aria-label="Loading project"
    >
      <div className="loading-content">
        <div className="loading-spinner" aria-hidden="true"></div>
        <p className="loading-text">Loading project...</p>
        <span className="sr-only">Loading project, please wait</span>
      </div>
    </div>
  );
}
