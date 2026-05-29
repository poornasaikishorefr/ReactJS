import React from 'react';
import '../styles/SkeletonCard.css';

/**
 * SkeletonCard Component
 * 
 * @description A placeholder card that shows while content is loading
 * Creates a shimmer animation effect to indicate loading state
 * 
 * Usage:
 * {loading ? (
 *   <>
 *     <SkeletonCard />
 *     <SkeletonCard />
 *   </>
 * ) : (
 *   <RealContent />
 * )}
 */
const SkeletonCard = () => {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-title"></div>
      <div className="skeleton-description"></div>
    </div>
  );
};

export default SkeletonCard;
