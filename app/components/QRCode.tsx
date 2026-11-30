"use client";

import React, { useMemo } from 'react';
import QRCodeLib from 'qrcode';

interface QRCodeProps {
  value: string;
  size?: number;
  className?: string;
}

export const QRCode: React.FC<QRCodeProps> = ({
  value,
  size = 132,
  className = '',
}) => {
  const qrData = useMemo(() => {
    const cleanVal = (value || 'KFC-RECEIPT').trim();
    try {
      const qr = QRCodeLib.create(cleanVal, { errorCorrectionLevel: 'M' });
      const count = qr.modules.size;
      const cells: { x: number; y: number }[] = [];

      for (let y = 0; y < count; y++) {
        for (let x = 0; x < count; x++) {
          if (qr.modules.get(x, y)) {
            cells.push({ x, y });
          }
        }
      }

      return { count, cells };
    } catch {
      return { count: 21, cells: [] };
    }
  }, [value]);

  const quietZone = 2;
  const viewBoxSize = qrData.count + quietZone * 2;

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        xmlns="http://www.w3.org/2000/svg"
        shapeRendering="crispEdges"
        style={{ display: 'block', backgroundColor: '#ffffff' }}
      >
        <rect x={0} y={0} width={viewBoxSize} height={viewBoxSize} fill="#ffffff" />
        {qrData.cells.map((cell) => (
          <rect
            key={`${cell.x}-${cell.y}`}
            x={cell.x + quietZone}
            y={cell.y + quietZone}
            width={1}
            height={1}
            fill="#111111"
          />
        ))}
      </svg>
    </div>
  );
};

export default QRCode;
