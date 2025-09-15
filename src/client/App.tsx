import { useState } from 'react';
import { useCanvas } from './hooks/useCanvas';
import { MagicSnoo } from './MagicSnoo';

const PALETTE = [
  '#FF4500',
  '#5A9D24',
  '#24A0ED',
  '#FFD635',
  '#9400D3',
  '#FFFFFF',
  '#000000',
  '#e1e1e1',
  '#b0b0b0',
];

export const App = () => {
  const { colors, lastPainter, saveColor, isLoading } = useCanvas();
  const [selectedColor, setSelectedColor] = useState<string>(PALETTE[0] ?? '#FF4500');

  const handleShapeClick = (shapeId: string) => {
    saveColor(shapeId, selectedColor);
  };

  if (isLoading) {
    return <h1 className="text-2xl font-bold text-center">Loading Canvas...</h1>;
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        fontFamily: 'sans-serif',
        height: '100vh', 
        justifyContent: 'center', 
      }}
    >
      <h1 className="text-2xl font-bold text-center">Community Canvas: Magic Snoo</h1>
      <p className="text-base text-center">1. Select a color. 2. Click a shape to paint it!</p>

      <MagicSnoo colors={colors} onShapeClick={handleShapeClick} />

      {lastPainter && <p className="italic text-gray-600">Last colored by: u/{lastPainter}</p>}

      <div>
        <h3 className="text-lg font-semibold text-center mb-2">Choose a color:</h3>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px',
            border: '1px solid #ccc',
            padding: '8px',
            borderRadius: '8px',
          }}
        >
          {PALETTE.map((color) => (
            <div
              key={color}
              onClick={() => setSelectedColor(color)}
              style={{ backgroundColor: color }}
              className={`w-10 h-10 rounded-full cursor-pointer border-2 ${
                selectedColor === color ? 'border-blue-500 scale-110' : 'border-gray-300'
              } transition-transform`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
