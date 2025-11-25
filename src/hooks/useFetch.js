import { useState, useEffect } from 'react';

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // AbortController to cancel fetch on cleanup
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true); // Ensure loading is true on new URL
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json = await response.json();
        setData(json);
        setError(null); // Clear previous errors
      } catch (e) {
        if (e.name !== 'AbortError') {
          setError(e);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Cleanup function: abort the fetch if the component unmounts or URL changes
    return () => {
      controller.abort();
    };
  }, [url]); // Re-run the effect if the URL prop changes

  return { data, loading, error };
};