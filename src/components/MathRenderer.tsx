import React from 'react';
import katex from 'katex';

interface MathRendererProps {
  content: string;
  className?: string;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ content, className = '' }) => {
  // Parse content into text chunks and math chunks ($...$ or $$...$$)
  const renderFormattedContent = (text: string) => {
    if (!text) return null;

    // Split text by block math $$...$$ first, then inline math $...$
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;

    // Pattern for $$ block math $$ or $ inline math $
    const mathRegex = /(\$\$[\s\S]+?\$\$|\$[^\$\n]+?\$)/g;
    let match;

    while ((match = mathRegex.exec(text)) !== null) {
      // Push preceding plain text
      if (match.index > lastIndex) {
        const plainText = text.substring(lastIndex, match.index);
        parts.push(
          <span key={`text-${lastIndex}`} className="whitespace-pre-wrap">
            {plainText}
          </span>
        );
      }

      const matchStr = match[0];
      const isBlock = matchStr.startsWith('$$') && matchStr.endsWith('$$');
      const formula = isBlock ? matchStr.slice(2, -2) : matchStr.slice(1, -1);

      try {
        const html = katex.renderToString(formula.trim(), {
          displayMode: isBlock,
          throwOnError: false,
        });

        parts.push(
          <span
            key={`math-${match.index}`}
            className={isBlock ? 'block my-3 text-center overflow-x-auto py-1' : 'inline-block px-1'}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch (err) {
        parts.push(
          <code key={`err-${match.index}`} className="text-amber-700 bg-amber-50 px-1 font-mono text-sm">
            {matchStr}
          </code>
        );
      }

      lastIndex = match.index + matchStr.length;
    }

    // Push remaining plain text
    if (lastIndex < text.length) {
      parts.push(
        <span key={`text-${lastIndex}`} className="whitespace-pre-wrap">
          {text.substring(lastIndex)}
        </span>
      );
    }

    return parts;
  };

  return <div className={`math-content ${className}`}>{renderFormattedContent(content)}</div>;
};
