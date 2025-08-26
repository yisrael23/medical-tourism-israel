import { useInView } from 'react-intersection-observer';

/**
 * Custom hook for lazy loading components
 * @param {Object} options - Options for the intersection observer
 * @param {number} options.threshold - Threshold for intersection observer
 * @param {boolean} options.triggerOnce - Whether to trigger only once
 * @returns {Object} - Object containing ref and inView status
 */
const useLazyLoad = (options = {}) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
    ...options
  });

  return { ref, inView };
};

export default useLazyLoad;