import React from 'react';

function normalizeMathOperators(input: string): string {
  // Replace multiplication asterisk between math tokens (e.g., 2 * 3, l * b, (a)*(b)) with ×
  return input
    .replace(/([0-9a-zA-Z\)])\s+\*\s+([0-9a-zA-Z\(])/g, '$1 × $2')
    .replace(/(\d|\))\s*\*\s*(\d|\()/g, '$1 × $2');
}

function stripResidualSymbols(text: string): string {
  return normalizeMathOperators(text)
    .replace(/```[a-zA-Z0-9_-]*\n?/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\*/g, '')
    .replace(/#/g, '')
    .replace(/`/g, '');
}

export function cleanTutorPlainText(raw: string): string {
  if (!raw) return '';
  const lines = raw
    .replace(/\r\n/g, '\n')
    .replace(/```[a-zA-Z0-9_-]*\n?/g, '')
    .replace(/```/g, '')
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      const headingMatch = trimmed.match(/^#{1,6}\s+(.+)$/);
      if (headingMatch) {
        return stripResidualSymbols(headingMatch[1]);
      }
      const bulletMatch = line.match(/^(\s*)[-*+]\s+(.+)$/);
      if (bulletMatch) {
        return `${bulletMatch[1]}• ${stripResidualSymbols(bulletMatch[2])}`;
      }
      return stripResidualSymbols(line);
    });
  return lines.join('\n').trim();
}

function renderInlineBoldAndClean(text: string, keyPrefix: string): React.ReactNode[] {
  const prepared = normalizeMathOperators(text)
    .replace(/```[a-zA-Z0-9_-]*\n?/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/__/g, '**');

  const nodes: React.ReactNode[] = [];
  // Match complete **bold** segments
  const boldRegex = /\*\*([^\n*]+?)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let partIdx = 0;

  while ((match = boldRegex.exec(prepared)) !== null) {
    if (match.index > lastIndex) {
      const plainBefore = stripResidualSymbols(prepared.slice(lastIndex, match.index));
      if (plainBefore) {
        nodes.push(
          <React.Fragment key={`${keyPrefix}-t-${partIdx++}`}>{plainBefore}</React.Fragment>
        );
      }
    }
    const boldInner = stripResidualSymbols(match[1]);
    if (boldInner) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${partIdx++}`} className="font-bold text-slate-900">
          {boldInner}
        </strong>
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < prepared.length) {
    const plainAfter = stripResidualSymbols(prepared.slice(lastIndex));
    if (plainAfter) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-t-${partIdx++}`}>{plainAfter}</React.Fragment>
      );
    }
  }

  if (nodes.length === 0) {
    const cleaned = stripResidualSymbols(prepared);
    if (cleaned) {
      nodes.push(<React.Fragment key={`${keyPrefix}-empty`}>{cleaned}</React.Fragment>);
    }
  }

  return nodes;
}

type ParsedBlock =
  | {type: 'heading'; text: string}
  | {type: 'bullet'; items: string[]}
  | {type: 'numbered'; items: Array<{num: string; text: string}>}
  | {type: 'paragraph'; lines: string[]};

function parseTutorBlocks(raw: string): ParsedBlock[] {
  const cleanedRaw = raw
    .replace(/\r\n/g, '\n')
    .replace(/```[a-zA-Z0-9_-]*\n?/g, '')
    .replace(/```/g, '');

  const lines = cleanedRaw.split('\n');
  const blocks: ParsedBlock[] = [];

  let currentBullets: string[] = [];
  let currentNumbered: Array<{num: string; text: string}> = [];
  let currentParagraph: string[] = [];

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      blocks.push({type: 'paragraph', lines: currentParagraph});
      currentParagraph = [];
    }
  };
  const flushBullets = () => {
    if (currentBullets.length > 0) {
      blocks.push({type: 'bullet', items: currentBullets});
      currentBullets = [];
    }
  };
  const flushNumbered = () => {
    if (currentNumbered.length > 0) {
      blocks.push({type: 'numbered', items: currentNumbered});
      currentNumbered = [];
    }
  };
  const flushAll = () => {
    flushParagraph();
    flushBullets();
    flushNumbered();
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushAll();
      continue;
    }

    // Markdown # heading
    const mdHeading = trimmed.match(/^#{1,6}\s+(.+)$/);
    if (mdHeading) {
      flushAll();
      blocks.push({type: 'heading', text: mdHeading[1].trim()});
      continue;
    }

    // Standalone bold line acting as section heading (e.g., **Exam Tip:** or **Step 1: Formula**)
    const standaloneBoldHeading = trimmed.match(/^\*\*([^*\n]{2,80})\*\*:?$/);
    if (standaloneBoldHeading) {
      flushAll();
      const suffix = trimmed.endsWith(':') && !standaloneBoldHeading[1].endsWith(':') ? ':' : '';
      blocks.push({type: 'heading', text: `${standaloneBoldHeading[1].trim()}${suffix}`});
      continue;
    }

    // Bullet item (-, *, +, •)
    const bulletMatch = trimmed.match(/^[-*+•]\s+(.+)$/);
    if (bulletMatch) {
      flushParagraph();
      flushNumbered();
      currentBullets.push(bulletMatch[1]);
      continue;
    }

    // Numbered item (1. or 1))
    const numberedMatch = trimmed.match(/^(\d+)[\.\)]\s+(.+)$/);
    if (numberedMatch) {
      flushParagraph();
      flushBullets();
      currentNumbered.push({num: numberedMatch[1], text: numberedMatch[2]});
      continue;
    }

    flushBullets();
    flushNumbered();
    currentParagraph.push(trimmed);
  }

  flushAll();
  return blocks;
}

interface TutorMessageContentProps {
  text: string;
  isUser?: boolean;
}

export const TutorMessageContent: React.FC<TutorMessageContentProps> = ({text, isUser = false}) => {
  if (isUser) {
    return (
      <div className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words">
        {text}
      </div>
    );
  }

  const blocks = parseTutorBlocks(text);

  if (blocks.length === 0) {
    return (
      <div className="text-sm sm:text-base leading-relaxed break-words">
        {stripResidualSymbols(text)}
      </div>
    );
  }

  return (
    <div className="text-sm sm:text-base leading-relaxed text-slate-800 space-y-2.5 break-words">
      {blocks.map((block, bIdx) => {
        if (block.type === 'heading') {
          return (
            <h4
              key={`h-${bIdx}`}
              className="text-[15px] sm:text-base font-bold text-slate-900 pt-1 first:pt-0"
            >
              {stripResidualSymbols(block.text)}
            </h4>
          );
        }

        if (block.type === 'bullet') {
          return (
            <ul key={`ul-${bIdx}`} className="space-y-1.5 pl-1">
              {block.items.map((item, iIdx) => (
                <li key={`li-${bIdx}-${iIdx}`} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-700 shrink-0"
                  />
                  <span className="flex-1 min-w-0">
                    {renderInlineBoldAndClean(item, `b-${bIdx}-${iIdx}`)}
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === 'numbered') {
          return (
            <ol key={`ol-${bIdx}`} className="space-y-2 pl-0.5">
              {block.items.map((item, iIdx) => (
                <li key={`oli-${bIdx}-${iIdx}`} className="flex items-start gap-2.5">
                  <span className="font-bold text-emerald-800 tabular-nums shrink-0 min-w-[1.25rem]">
                    {item.num}.
                  </span>
                  <span className="flex-1 min-w-0">
                    {renderInlineBoldAndClean(item.text, `n-${bIdx}-${iIdx}`)}
                  </span>
                </li>
              ))}
            </ol>
          );
        }

        return (
          <div key={`p-${bIdx}`} className="space-y-1">
            {block.lines.map((line, lIdx) => (
              <p key={`pl-${bIdx}-${lIdx}`}>
                {renderInlineBoldAndClean(line, `p-${bIdx}-${lIdx}`)}
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
};
