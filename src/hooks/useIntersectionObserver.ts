import { useCallback, useEffect, useState } from 'react';

const useIntersectionObserver = () => {
  const [isIntersects, setIsIntersects] = useState(false);
  const [observableNode, setObservableNode] = useState<Element | null>(null);

  const handleSetObservableNode = useCallback((node: Element | null) => {
    if (!node) {
      setObservableNode(null);
      setIsIntersects(false);
      return;
    }
    setIsIntersects(false);
    setObservableNode(node);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      setIsIntersects(entry.isIntersecting);
    }, { threshold: 0.1 });

    if (observableNode) observer.observe(observableNode);

    return () => {
      if (observableNode) observer.unobserve(observableNode);
      setIsIntersects(false);
    };
  }, [observableNode]);

  return [{ isIntersects, handleSetObservableNode, observableNode }];
};

export default useIntersectionObserver;
