'use client';

import React from 'react';

interface JelloTitleProps {
  text: string;
  className?: string;
  dataText?: string;
  bubbleDrop?: boolean;
  delayOffset?: number;
}

export default function JelloTitle({
  text,
  className = '',
  dataText,
  bubbleDrop = false,
  delayOffset = 0,
}: JelloTitleProps) {
  return (
    <span className={`jello-title ${className}`} data-text={dataText || text}>
      {Array.from(text).map((char, index) => {
        const isSpace = char === ' ';
        const delay = bubbleDrop ? `${delayOffset + index * 0.055}s` : undefined;
        return (
          <span
            key={index}
            className={
              isSpace
                ? 'jello-space'
                : bubbleDrop
                  ? 'bubble-char'
                  : 'jello'
            }
            style={delay ? { animationDelay: delay } : undefined}
          >
            {isSpace ? '\u00A0' : char}
          </span>
        );
      })}
    </span>
  );
}
