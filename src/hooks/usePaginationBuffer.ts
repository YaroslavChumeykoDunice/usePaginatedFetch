import { useCallback, useMemo, useState } from 'react';

export const DEFAULT_BUFFER_SIZE = 3;

export const enum BufferDirection {
  PREV = 'prev',
  NEXT = 'next',
}
const usePaginationBuffer = (initialBufferSize = DEFAULT_BUFFER_SIZE) => {
  const [buffer, setBuffer] = useState<number[]>([0]);

  const isBufferFull = useMemo(
    () => buffer.length === initialBufferSize,
    [buffer.length, initialBufferSize],
  );

  const addItems = useCallback((
    bufferValue: number,
    direction: BufferDirection = BufferDirection.NEXT,
  ) => {
    setBuffer((prev) => {
      if (prev.includes(bufferValue)) {
        return prev;
      }

      if (direction === BufferDirection.NEXT) {
        return [...prev.slice(Number(isBufferFull)), bufferValue];
      }

      const newBuffer = [bufferValue, ...prev];
      return isBufferFull
        ? newBuffer.slice(0, -1)
        : newBuffer;
    });
  }, [isBufferFull]);
  
  const clearBuffer = useCallback(() => {
    setBuffer([0]);
  }, []);

  return [
    {
      buffer,
      firstBufferItem: buffer[0],
      lastBufferItem: buffer[buffer.length - 1],
    },
    {
      isBufferFull,
      addItems,
      setBuffer,
      clearBuffer,
    },
  ] as const;
};

export default usePaginationBuffer;
