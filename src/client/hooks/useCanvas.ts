import { useState, useEffect, useCallback } from 'react';

type ShapeState = { color: string; username: string };
type CanvasState = { [shapeId: string]: ShapeState };

type InitialData = {
  canvasState: CanvasState;
  username: string;
  lastPainter: string | null;
};

export const useCanvas = () => {
  const [colors, setColors] = useState<CanvasState>({});
  const [lastPainter, setLastPainter] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Loading the initial canvas state, username, AND last painter from the server.
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const initialData: InitialData = await fetch('/api/loadColors').then((res) => res.json());
        setColors(initialData.canvasState);
        setCurrentUser(initialData.username);
        setLastPainter(initialData.lastPainter);
      } catch (e) {
        console.error('Failed to load initial data', e);
      } finally {
        setIsLoading(false);
      }
    };

    void fetchInitialData();
  }, []);

  const saveColor = useCallback(
    (shapeId: string, color: string) => {
      if (!currentUser) return;

      // Optimistic update for a snappy UI.
      setColors((currentColors) => ({
        ...currentColors,
        [shapeId]: { color, username: currentUser },
      }));
      setLastPainter(currentUser);

      // Sending the update to the server in the background.
      fetch('/api/saveColor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shapeId, color }),
      }).catch((e) => console.error('Failed to save color', e));
    },
    [currentUser]
  );

  return { colors, lastPainter, saveColor, isLoading };
};
