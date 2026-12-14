import React, { useState } from 'react';
import { AlertTriangle, Info, ShieldCheck } from 'lucide-react';
import { DocSection, DocSectionBlock } from '../types/docs';
import { CodeBlock } from './CodeBlock';

const ImageBlock: React.FC<{ src: string; alt: string; caption?: string }> = ({
  src,
  alt,
  caption,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-slate-200 dark:border-cyan-500/20 bg-slate-100 dark:bg-[#081022]">
      {failed ? (
        <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
          Visual preview: {alt}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="w-full h-auto object-cover"
          loading="lazy"
        />
      )}
      {caption && (
        <figcaption className="px-4 py-2.5 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800/80">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

const renderBlock = (block: DocSectionBlock, idx: number) => {
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={idx} className="text-[15px] leading-7 text-slate-700 dark:text-slate-300 my-4">
          {block.content}
        </p>
      );

    case 'list':
      return (
        <ul key={idx} className="my-4 space-y-2.5 pl-5 list-disc marker:text-blue-600 dark:marker:text-cyan-400">
          {block.items?.map((item, i) => (
            <li key={i} className="text-[15px] leading-7 text-slate-700 dark:text-slate-300">
              {item}
            </li>
          ))}
        </ul>
      );

    case 'code':
      return block.codeBlock ? <CodeBlock key={idx} block={block.codeBlock} /> : null;

    case 'table':
      if (!block.table) return null;
      return (
        <div
          key={idx}
          className="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/80"
        >
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1429]">
                {block.table.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-3 text-xs font-semibold text-slate-900 dark:text-cyan-300"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80">
              {block.table.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40 transition-colors"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 text-[13.5px] leading-6 text-slate-700 dark:text-slate-300 ${
                        cIdx === 0 ? 'font-mono text-xs text-slate-900 dark:text-slate-100' : ''
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'callout':
      if (!block.callout) return null;
      const { tone, title, body } = block.callout;
      const toneStyles =
        tone === 'warning'
          ? 'border-amber-300/80 dark:border-amber-500/35 bg-amber-50/80 dark:bg-amber-950/20 text-amber-900 dark:text-amber-100'
          : tone === 'security'
          ? 'border-emerald-300/80 dark:border-emerald-500/35 bg-emerald-50/80 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-100'
          : 'border-blue-200 dark:border-cyan-500/30 bg-blue-50/70 dark:bg-cyan-950/20 text-slate-900 dark:text-slate-100';

      const IconComp =
        tone === 'warning' ? AlertTriangle : tone === 'security' ? ShieldCheck : Info;
      const iconColor =
        tone === 'warning'
          ? 'text-amber-600 dark:text-amber-400'
          : tone === 'security'
          ? 'text-emerald-600 dark:text-emerald-400'
          : 'text-blue-600 dark:text-cyan-400';

      return (
        <div key={idx} className={`my-5 rounded-xl border p-4 ${toneStyles}`}>
          <div className="flex items-start gap-3">
            <IconComp className={`w-5 h-5 mt-0.5 shrink-0 ${iconColor}`} />
            <div className="space-y-1">
              <div className="text-sm font-semibold">{title}</div>
              <p className="text-sm leading-6 opacity-90">{body}</p>
            </div>
          </div>
        </div>
      );

    case 'image':
      return block.image ? (
        <ImageBlock
          key={idx}
          src={block.image.src}
          alt={block.image.alt}
          caption={block.image.caption}
        />
      ) : null;

    case 'steps':
      if (!block.steps) return null;
      return (
        <ol key={idx} className="my-6 space-y-5">
          {block.steps.map((step, sIdx) => (
            <li
              key={sIdx}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#081022]/80 p-4 sm:p-5"
            >
              <div className="flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-blue-600 dark:bg-cyan-500/20 text-white dark:text-cyan-300 border border-transparent dark:border-cyan-500/40 font-mono text-xs font-bold shrink-0 tabular-nums">
                  {sIdx + 1}
                </span>
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {step.title}
                  </div>
                  <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {step.detail}
                  </p>
                  {step.code && (
                    <pre className="mt-2 p-3 rounded-lg bg-slate-900 dark:bg-[#050914] border border-slate-800 text-xs text-cyan-200 font-mono overflow-x-auto">
                      <code>{step.code}</code>
                    </pre>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      );

    default:
      return null;
  }
};

export const DocRenderer: React.FC<{ sections: DocSection[] }> = ({ sections }) => {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-24">
          {section.level === 3 ? (
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-6 mb-3">
              {section.title}
            </h3>
          ) : (
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white pb-2.5 border-b border-slate-200 dark:border-slate-800/90 mb-4">
              {section.title}
            </h2>
          )}
          <div>{section.blocks.map((b, i) => renderBlock(b, i))}</div>
        </section>
      ))}
    </div>
  );
};
