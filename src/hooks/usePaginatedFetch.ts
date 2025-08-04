/* eslint-disable react-hooks/exhaustive-deps */
import { useCallback, useEffect, useRef, useState } from "react";
import usePaginationBuffer, { BufferDirection } from "./usePaginationBuffer";
import useIntersectionObserver from "./useIntersectionObserver";

type FetchCallback<T> = (limit: number, offset: number) => Promise<{ prevData: T[], newData: T[], setData: (data: T[]) => void }>;

const limit = 50;

const usePaginatedFetch = <T>(
  fetchCallback: FetchCallback<T>,
) => {
  const [isLoading, setIsLoading] = useState(false);
  const hasMoreData = useRef({ prev: false, next: true });

  const [{ firstBufferItem, lastBufferItem }, { addItems, isBufferFull }] = usePaginationBuffer();

  const [{
    isIntersects: isIntersectsTop,
    handleSetObservableNode: handleSetTopNode
  }] = useIntersectionObserver();
  const [{
    isIntersects: isIntersectsBottom,
    handleSetObservableNode: handleSetBottomNode
  }] = useIntersectionObserver();

  const fetchMore = useCallback(async (offset: number, direction: BufferDirection) => {
    setIsLoading(true);

    try {
      const {newData, setData, prevData} = await fetchCallback(limit, offset);

      if (direction === BufferDirection.NEXT) {
        hasMoreData.current.next = newData.length === limit;
        hasMoreData.current.prev = isBufferFull;
        if (isBufferFull) {
          setData([...prevData.slice(newData.length), ...newData]);
        } else {
          setData([...prevData, ...newData]);
        }
        if (newData.length !== 0) addItems(offset);
      } else {
        hasMoreData.current.prev = offset > 0;
        hasMoreData.current.next = true;
        setData([...newData, ...prevData.slice(0, -newData.length)]);
        if (newData.length !== 0) addItems(offset, BufferDirection.PREV);;
        changeScrollPosition()
      }
    } catch (error) {
      console.error("Fetching error:", error);
    } finally {
      setIsLoading(false);
    }
  }, [addItems, fetchCallback, isBufferFull]);

  useEffect(() => {
    if (isLoading) return;

    if (isIntersectsBottom && hasMoreData.current.next) {
      fetchMore(lastBufferItem + limit, BufferDirection.NEXT);
    }

    if (isIntersectsTop && hasMoreData.current.prev) {
      fetchMore(firstBufferItem - limit, BufferDirection.PREV);
    }
  }, [isIntersectsTop, isIntersectsBottom]);

  useEffect(() => {
    fetchMore(0, BufferDirection.NEXT);
  }, []);

  const changeScrollPosition = useCallback(() => {
    document.documentElement.scrollTop = 500;
  }, [])

  return {
    isLoading,
    handleSetTopNode,
    handleSetBottomNode,
  };
};

export default usePaginatedFetch;
