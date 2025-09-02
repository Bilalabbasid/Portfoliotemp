import React from 'react';
import { useSpring, animated, useTrail, config } from '@react-spring/web';
import { useGesture } from '@use-gesture/react';
import { useInView } from 'react-intersection-observer';

// Enhanced animated card with spring physics and gesture support
export const SpringCard = ({ children, className = '', demoEnabled = false }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [{ x, y, rotateX, rotateY, rotateZ, zoom, scale }, api] = useSpring(() => ({
    x: 0,
    y: 0,
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    zoom: 1,
    scale: inView ? 1 : 0.9,
    config: demoEnabled ? config.wobbly : config.gentle,
  }));

  const [{ opacity, transform }, fadeApi] = useSpring(() => ({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0px)' : 'translateY(40px)',
    config: config.slow,
  }));

  React.useEffect(() => {
    fadeApi.start({
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0px)' : 'translateY(40px)',
    });
  }, [inView, fadeApi]);

  const bind = useGesture({
    onHover: ({ hovering }) => {
      api.start({
        scale: hovering ? (demoEnabled ? 1.08 : 1.03) : 1,
        rotateZ: hovering ? (demoEnabled ? 2 : 0.5) : 0,
        config: config.wobbly,
      });
    },
    onMove: ({ xy: [px, py], dragging }) => {
      if (!dragging && demoEnabled) {
        const calc = (x, y) => [
          -(y - window.innerHeight / 2) / 20,
          (x - window.innerWidth / 2) / 20,
          1.05
        ];
        const [rotX, rotY, zoom] = calc(px, py);
        api.start({ rotateX: rotX, rotateY: rotY, zoom, config: config.fast });
      }
    },
    onLeave: () => {
      api.start({ rotateX: 0, rotateY: 0, zoom: 1, config: config.slow });
    }
  });

  return (
    <animated.div
      ref={ref}
      {...bind()}
      className={className}
      style={{
        opacity,
        transform,
        scale,
        rotateX,
        rotateY,
        rotateZ,
        zoom,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </animated.div>
  );
};

// Staggered list animation
export const SpringList = ({ items, renderItem, demoEnabled = false }) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const trail = useTrail(items.length, {
    config: demoEnabled ? config.wobbly : config.gentle,
    opacity: inView ? 1 : 0,
    transform: inView ? 'scale(1) translateY(0px)' : 'scale(0.95) translateY(20px)',
    delay: inView ? 0 : 200,
  });

  return (
    <div ref={ref}>
      {trail.map((style, index) => (
        <animated.div key={index} style={style}>
          {renderItem(items[index], index)}
        </animated.div>
      ))}
    </div>
  );
};

// Floating badge with continuous animation
export const FloatingBadge = ({ children, demoEnabled = false }) => {
  const springs = useSpring({
    from: { rotateZ: 0 },
    to: async (next) => {
      while (true) {
        await next({ rotateZ: demoEnabled ? 5 : 2 });
        await next({ rotateZ: demoEnabled ? -5 : -2 });
      }
    },
    config: demoEnabled ? config.slow : config.molasses,
  });

  const hoverSpring = useSpring({
    scale: 1,
    config: config.wobbly,
  });

  const bind = useGesture({
    onHover: ({ hovering }) => {
      hoverSpring.scale.start(hovering ? (demoEnabled ? 1.15 : 1.05) : 1);
    }
  });

  return (
    <animated.div
      {...bind()}
      style={{
        ...springs,
        scale: hoverSpring.scale,
        transformOrigin: 'center',
      }}
    >
      {children}
    </animated.div>
  );
};

export default { SpringCard, SpringList, FloatingBadge };
