import { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { BUSINESS_CONFIG } from '../config/BusinessConfig';

interface WhatsAppQRCodeProps {
  size?: number;
  className?: string;
}

export function WhatsAppQRCode({ size = 148, className = '' }: WhatsAppQRCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    QRCode.toCanvas(
      canvas,
      BUSINESS_CONFIG.whatsappUrl,
      {
        width: size,
        margin: 1,
        color: {
          dark: '#211C19',
          light: '#FFFDF8',
        },
        errorCorrectionLevel: 'M',
      },
      () => {}
    );
  }, [size]);

  return (
    <div
      className={`inline-flex flex-col items-center p-3 bg-[#FFFDF8] border border-[#C6A46A]/40 ${className}`}
    >
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        aria-label={`QR code linking to Islo Wedding WhatsApp at ${BUSINESS_CONFIG.whatsappUrl}`}
        className="block"
      />
    </div>
  );
}
