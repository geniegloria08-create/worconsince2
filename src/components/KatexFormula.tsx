import React, { useEffect, useRef } from 'react';
import katex from 'katex';

interface KatexFormulaProps {
  math: string;
  block?: boolean;
}

export const KatexFormula: React.FC<KatexFormulaProps> = ({ math, block = false }) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      try {
        katex.render(math, containerRef.current, {
          displayMode: block,
          throwOnError: false,
        });
      } catch (err) {
        if (containerRef.current) {
          containerRef.current.innerText = math;
        }
      }
    }
  }, [math, block]);

  return <span ref={containerRef} className={block ? "block my-3 text-center" : "inline-block px-1"} />;
};
