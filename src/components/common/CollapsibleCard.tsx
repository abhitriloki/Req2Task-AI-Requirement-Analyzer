import { useState, ReactNode, useRef, useEffect } from 'react';
import { ChevronDown, Copy, Check } from 'lucide-react';

/**
 * CollapsibleCard component with expand/collapse functionality
 * Requirements: 4.1
 */

export interface CollapsibleCardProps {
  title: string;
  defaultExpanded?: boolean;
  copyContent?: string;
  children: ReactNode;
  className?: string;
}

export function CollapsibleCard({
  title,
  defaultExpanded = true,
  copyContent,
  children,
  className = '',
}: CollapsibleCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [isCopied, setIsCopied] = useState(false);
  const [contentHeight, setContentHeight] = useState<number | undefined>(undefined);
  const contentRef = useRef<HTMLDivElement>(null);

  // Measure content height for smooth animation
  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [children]);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!copyContent) return;

    try {
      await navigator.clipboard.writeText(copyContent);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      // Fallback for browsers without clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = copyContent;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div
      className={`
        bg-white dark:bg-surface-800
        rounded-xl shadow-sm
        border border-surface-200 dark:border-surface-700
        overflow-hidden
        ${className}
      `.trim().replace(/\s+/g, ' ')}
    >
      {/* Header */}
      <button
        type="button"
        onClick={handleToggle}
        className="
          w-full flex items-center justify-between
          px-4 py-3
          text-left
          hover:bg-surface-50 dark:hover:bg-surface-700/50
          transition-colors duration-150
          focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500
        "
        aria-expanded={isExpanded}
      >
        <span className="font-medium text-surface-900 dark:text-surface-100">
          {title}
        </span>
        <div className="flex items-center gap-2">
          {copyContent && (
            <button
              type="button"
              onClick={handleCopy}
              className="
                p-1.5 rounded-md
                text-surface-500 hover:text-surface-700
                dark:text-surface-400 dark:hover:text-surface-200
                hover:bg-surface-200 dark:hover:bg-surface-600
                transition-colors duration-150
              "
              aria-label={isCopied ? 'Copied!' : 'Copy to clipboard'}
              title={isCopied ? 'Copied!' : 'Copy to clipboard'}
            >
              {isCopied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>
          )}
          <ChevronDown
            className={`
              h-5 w-5 text-surface-500
              transition-transform duration-200 ease-out
              ${isExpanded ? 'rotate-180' : 'rotate-0'}
            `.trim().replace(/\s+/g, ' ')}
          />
        </div>
      </button>

      {/* Content with smooth animation */}
      <div
        className="overflow-hidden collapsible-content"
        style={{
          maxHeight: isExpanded ? contentHeight : 0,
          opacity: isExpanded ? 1 : 0,
        }}
      >
        <div
          ref={contentRef}
          className={`
            px-4 pb-4 pt-1 border-t border-surface-200 dark:border-surface-700
            ${isExpanded ? 'animate-fade-in-up' : ''}
          `.trim().replace(/\s+/g, ' ')}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default CollapsibleCard;
