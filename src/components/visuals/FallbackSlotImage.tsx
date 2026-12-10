import React, { useState } from 'react';

interface FallbackSlotImageProps {
  fileName: 'gambar-utama.png' | 'ilustrasi-1.png' | 'ilustrasi-2.png';
  alt: string;
  children: React.ReactNode;
  className?: string;
}

export const FallbackSlotImage: React.FC<FallbackSlotImageProps> = ({
  fileName,
  alt,
  children,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`}>
      {children}
      {!imgFailed && (
        <img
          src={`/assets/${fileName}`}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            setImgFailed(true);
          }}
          className="absolute inset-0 w-full h-full object-contain bg-white/95 rounded-xl pointer-events-none"
        />
      )}
    </div>
  );
};
