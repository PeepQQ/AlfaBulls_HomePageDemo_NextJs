'use client';

import clsx from 'clsx';
import styles from './Draggable.module.scss';
import { useRef, useState, useEffect } from 'react';

interface DraggableProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
}

export const Draggable = ({ className, children, ...props }: DraggableProps) => {
  const ourRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const DRAG_MULTIPLIER = 1.5;
  const mouseCoords = useRef({
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    scrollTop: 0,
  });

  // Очистка при демонтировании
  useEffect(() => {
    return () => {
      document.body.style.cursor = 'default';
    };
  }, []);

  const handleDragStart = (e: React.MouseEvent) => {
    if (!ourRef.current) return;
    const slider = ourRef.current;
    const startX = e.pageX - slider.offsetLeft;
    const startY = e.pageY - slider.offsetTop;
    const scrollLeft = slider.scrollLeft;
    const scrollTop = slider.scrollTop;
    mouseCoords.current = { startX, startY, scrollLeft, scrollTop };
    setIsMouseDown(true);
    document.body.style.cursor = 'grabbing';
  };

  const handleDragEnd = () => {
    setIsMouseDown(false);
    if (!ourRef.current) return;
    document.body.style.cursor = 'default';
  };

  const handleDrag = (e: React.MouseEvent) => {
    if (!isMouseDown || !ourRef.current) return;
    e.preventDefault();
    const slider = ourRef.current;
    const x = e.pageX - slider.offsetLeft;
    const y = e.pageY - slider.offsetTop;
    const walkX = (x - mouseCoords.current.startX) * DRAG_MULTIPLIER;
    const walkY = (y - mouseCoords.current.startY) * DRAG_MULTIPLIER;
    slider.scrollLeft = mouseCoords.current.scrollLeft - walkX;
    slider.scrollTop = mouseCoords.current.scrollTop - walkY;
  };

  const handleMouseLeave = () => {
    if (isMouseDown) {
      handleDragEnd();
    }
  };

  return (
    <div
      ref={ourRef}
      onMouseDown={handleDragStart}
      onMouseUp={handleDragEnd}
      onMouseMove={handleDrag}
      onMouseLeave={handleMouseLeave}
      className={clsx(styles.draggableWrapper, className)}
      {...props}
    >
      {children}
    </div>
  );
};
