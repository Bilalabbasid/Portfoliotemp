import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TiltedCard = ({
  imageSrc,
  altText = '',
  captionText = '',
  containerHeight = '300px',
  containerWidth = '300px',
  imageHeight = '300px',
  imageWidth = '300px',
  rotateAmplitude = 12,
  scaleOnHover = 1.12,
  showMobileWarning = true,
  showTooltip = false,
  displayOverlayContent = false,
  overlayContent = null,
}) => {
  const ref = useRef(null);
  const [style, setStyle] = useState({ transform: 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)' });
  const [hovered, setHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    const rotateY = (px - 0.5) * rotateAmplitude * 2; // -amp..amp
    const rotateX = -(py - 0.5) * rotateAmplitude * 2;

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${hovered ? scaleOnHover : 1})`,
      transition: 'transform 120ms ease-out',
    });
  };

  const handleLeave = () => {
    setHovered(false);
    setStyle({ transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)', transition: 'transform 400ms cubic-bezier(.2,.9,.2,1)' });
  };

  return (
    <div className="tilted-card-wrapper relative inline-block" style={{ width: containerWidth, height: containerHeight }}>
      {showMobileWarning && isMobile && (
        <div className="absolute z-30 top-2 left-2 bg-yellow-400 text-black text-xs px-2 py-1 rounded-md shadow-sm">Mobile: tilt disabled</div>
      )}

      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleLeave}
        style={style}
        className="relative rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-black/20"
        whileTap={{ scale: 0.98 }}
      >
        <img
          src={imageSrc}
          alt={altText}
          width={imageWidth}
          height={imageHeight}
          className="object-cover w-full h-full block"
          style={{ width: '100%', height: '100%' }}
        />

        {displayOverlayContent && (
          <div className="absolute inset-0 flex items-end justify-start p-4 bg-gradient-to-t from-black/50 to-transparent">
            <div className="text-white text-sm font-semibold drop-shadow">{overlayContent}</div>
          </div>
        )}

        {captionText && (
          <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-3 py-1 rounded-md backdrop-blur-sm">
            {captionText}
          </div>
        )}

        {showTooltip && (
          <div className="tilted-card-tooltip pointer-events-none absolute -top-10 left-1/2 transform -translate-x-1/2 bg-black/75 text-white text-xs px-2 py-1 rounded">
            {altText || captionText}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default TiltedCard;
