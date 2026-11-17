import Link from "next/link";
import type { ReactNode } from "react";

function inline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const key = `${index}-${part.slice(0, 12)}`;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={key}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={key}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`")) return <code key={key} className="rounded bg-slate-100 px-1 py-0.5 text-[0.9em]">{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = link[2].replace(/^\/blog\//, "/guides/");
      return <Link key={key} href={href} className="font-medium text-cyan-800 underline underline-offset-4">{link[1]}</Link>;
    }
    return part;
  });
}

function cells(line: string) {
  return line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
}

export function GuideContent({ markdown }: { markdown: string }) {
  const lines = markdown.split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) { index++; continue; }

    if (line.startsWith("<!--")) {
      while (index < lines.length && !lines[index].includes("-->")) index++;
      index++;
      continue;
    }

    if (line.startsWith("``")) {
      const code: string[] = [];
      index++;
      while (index < lines.length && !lines[index].trim().startsWith("``")) code.push(lines[index++]);
      index++;
      blocks.push(<pre key={blocks.length} className="my-5 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm text-slate-50"><code>{code.join("\n")}</code></pre>);
      continue;
    }

    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        const row = cells(lines[index++]);
        if (!row.every((cell) => /^:?-{3,}:?$/.test(cell))) rows.push(row);
      }
      const [header, ...body] = rows;
      blocks.push(<div key={blocks.length} className="my-6 overflow-x-auto rounded-xl border border-cyan-100"><table className="w-full min-w-max text-left text-sm"><thead className="bg-cyan-50 text-slate-900"><tr>{header.map((cell, i) => <th key={i} className="p-3 font-semibold">{inline(cell)}</th>)}</tr></thead><tbody className="divide-y divide-cyan-100 text-slate-700">{body.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c} className="p-3 align-top">{inline(cell)}</td>)}</tr>)}</tbody></table></div>);
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const cls = level === 1 ? "mt-3 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl" : level === 2 ? "mt-12 text-2xl font-semibold text-slate-900" : "mt-7 text-lg font-semibold text-slate-900";
      const content = inline(heading[2]);
      blocks.push(level === 1 ? <h1 key={blocks.length} className={cls}>{content}</h1> : level === 2 ? <h2 key={blocks.length} className={cls}>{content}</h2> : <h3 key={blocks.length} className={cls}>{content}</h3>);
      index++; continue;
    }

    if (/^[-*+]\s/.test(line) || /^\d+\.\s/.test(line)) {
      const ordered = /^\d+\./.test(line);
      const items: ReactNode[] = [];
      while (index < lines.length && (ordered ? /^\s*\d+\.\s/.test(lines[index]) : /^\s*[-*+]\s/.test(lines[index]))) {
        items.push(<li key={items.length}>{inline(lines[index++].replace(/^\s*(?:[-*+]\s|\d+\.\s)/, ""))}</li>);
      }
      const cls = "my-4 space-y-2 pl-6 leading-7 text-slate-700";
      blocks.push(ordered ? <ol key={blocks.length} className={`${cls} list-decimal`}>{items}</ol> : <ul key={blocks.length} className={`${cls} list-disc`}>{items}</ul>);
      continue;
    }

    if (line.startsWith("> ")) {
      const quote: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith(">")) quote.push(lines[index++].trim().replace(/^>\s?/, ""));
      blocks.push(<blockquote key={blocks.length} className="my-6 border-l-4 border-cyan-300 bg-cyan-50/70 px-5 py-3 leading-7 text-slate-700">{inline(quote.join(" "))}</blockquote>);
      continue;
    }

    const paragraph = [line];
    index++;
    while (index < lines.length && lines[index].trim() && !/^(#{1,4}\s|[-*+]\s|\d+\.\s|\||>|```)/.test(lines[index].trim())) paragraph.push(lines[index++].trim());
    blocks.push(<p key={blocks.length} className="my-4 leading-7 text-slate-700">{inline(paragraph.join(" "))}</p>);
  }

  return <article className="prose-content">{blocks}</article>;
}
