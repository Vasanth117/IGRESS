import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 'medium', color = 'primary' }) => {
  return (
    <div className={`loading-spinner ${size} ${color}`}>
      <div className="spinner-ring">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
      <div className="loading-text animate-pulse">Loading...</div>
    </div>
  );
};

export const SkeletonLoader = ({ width = '100%', height = '20px', className = '' }) => {
  return (
    <div 
      className={`skeleton-loader shimmer ${className}`}
      style={{ width, height }}
    />
  );
};

export const CardSkeleton = () => {
  return (
    <div className="card-skeleton animate-fade-in-up">
      <SkeletonLoader height="200px" className="mb-3" />
      <SkeletonLoader height="24px" width="80%" className="mb-2" />
      <SkeletonLoader height="16px" width="60%" className="mb-2" />
      <SkeletonLoader height="16px" width="40%" />
    </div>
  );
};

export default LoadingSpinner;
