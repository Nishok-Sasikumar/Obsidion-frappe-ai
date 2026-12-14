/**
 * OBSIDION AI — Manufacturing Intelligence Studio
 * Complete Frontend Workspace for ERPNext BOM Copilot
 * "Imagine. Design. Simulate. Manufacture."
 */

frappe.provide("obsidian.ai_bom");

(() => {
    const OBS_ICONS = {
        orb: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>`,
        compact: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="15" y1="4" x2="15" y2="20"/></svg>`,
        expanded: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="11" y1="4" x2="11" y2="20"/></svg>`,
        focus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>`,
        memory: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/></svg>`,
        history: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
        plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
        close: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
        send: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
        stop: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
        chevron: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>`,
        copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
        retry: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
        undo: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>`,
        bom: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
        cutting: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 10h11v11"/><path d="M14 3v7h7" stroke-dasharray="2 2"/></svg>`,
        assembly: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/></svg>`,
        twin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
        cost: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
        grading: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 18h18"/><path d="M4 14h4v4H4z"/><path d="M10 10h4v8h-4z"/><path d="M16 6h4v12h-4z"/></svg>`,
        flow: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="8" width="5" height="8" rx="1"/><rect x="10" y="8" width="5" height="8" rx="1"/><rect x="18" y="8" width="4" height="8" rx="1"/><line x1="7" y1="12" x2="10" y2="12"/><line x1="15" y1="12" x2="18" y2="12"/></svg>`,
        whatif: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`,
        spark: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>`,
        external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
        check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="20 6 9 17 4 12"/></svg>`,
        reset: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`,
    };

    const esc = (v) => frappe.utils.escape_html(v == null ? "" : String(v));
    const fmt_curr = (v, company) => {
        if (v === null || v === undefined || Number.isNaN(Number(v))) return "—";
        const cur = company ? frappe.get_doc(":Company", company)?.default_currency : null;
        return frappe.format(flt(v), { fieldtype: "Currency", options: cur || "INR" });
    };
    const fmt_num = (v, dec = 2) => {
        if (v === null || v === undefined || Number.isNaN(Number(v))) return "0";
        return Number(v).toLocaleString(undefined, { maximumFractionDigits: dec });
    };

    function render_markdown(raw) {
        if (!raw) return "";
        const lines = String(raw).replace(/\r\n/g, "\n").split("\n");
        const out = [];
        let i = 0;

        const inline = (txt) => {
            let s = esc(txt);
            s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
            s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
            s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
            return s;
        };

        while (i < lines.length) {
            const line = lines[i];
            if (!line.trim()) { i++; continue; }

            // Code fence
            if (line.trim().startsWith("```")) {
                const code = [];
                i++;
                while (i < lines.length && !lines[i].trim().startsWith("```")) {
                    code.push(esc(lines[i]));
                    i++;
                }
                i++;
                out.push(`<pre class="obs-code-block"><code>${code.join("\n")}</code></pre>`);
                continue;
            }

            // Markdown table
            if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
                const parseRow = (r) => r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
                const headers = parseRow(line);
                i += 2;
                const rows = [];
                while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
                    rows.push(parseRow(lines[i]));
                    i++;
                }
                out.push(
                    `<div class="obs-md-table-wrap"><table class="obs-table"><thead><tr>${
                        headers.map(h => `<th>${inline(h)}</th>`).join("")
                    }</tr></thead><tbody>${
                        rows.map(r => `<tr>${headers.map((_, idx) => `<td>${inline(r[idx] || "")}</td>`).join("")}</tr>`).join("")
                    }</tbody></table></div>`
                );
                continue;
            }

            // Headings
            const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
            if (hMatch) {
                const lvl = Math.min(3, hMatch[1].length) + 2;
                out.push(`<h${lvl} class="obs-md-h">${inline(hMatch[2])}</h${lvl}>`);
                i++;
                continue;
            }

            // Blockquote
            if (line.trim().startsWith("> ")) {
                const q = [];
                while (i < lines.length && lines[i].trim().startsWith("> ")) {
                    q.push(inline(lines[i].trim().slice(2)));
                    i++;
                }
                out.push(`<blockquote class="obs-md-quote">${q.join("<br>")}</blockquote>`);
                continue;
            }

            // Lists
            if (/^\s*[-*]\s+/.test(line)) {
                const items = [];
                while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
                    items.push(`<li>${inline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>`);
                    i++;
                }
                out.push(`<ul class="obs-md-list">${items.join("")}</ul>`);
                continue;
            }
            if (/^\s*\d+\.\s+/.test(line)) {
                const items = [];
                while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
                    items.push(`<li>${inline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`);
                    i++;
                }
                out.push(`<ol class="obs-md-list">${items.join("")}</ol>`);
                continue;
            }

            // Paragraph
            const p = [];
            while (
                i < lines.length && lines[i].trim() &&
                !/^(#{1,3}\s+|>\s+|```|\s*[-*]\s+|\s*\d+\.\s+)/.test(lines[i]) &&
                !(lines[i].includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1]))
            ) {
                p.push(inline(lines[i]));
                i++;
            }
            out.push(`<p>${p.join("<br>")}</p>`);
        }
        return out.join("");
    }

    function classify_material(code = "", name = "") {
        const t = `${code} ${name}`.toLowerCase();
        if (t.includes("leather") || t.includes("upper")) return "leather";
        if (t.includes("lining") || t.includes("inner")) return "lining";
        if (t.includes("insole") || t.includes("sock") || t.includes("footbed")) return "insole";
        if (t.includes("outsole") || t.includes("sole")) return "outsole";
        if (t.includes("lace") || t.includes("shoelace")) return "laces";
        if (t.includes("box") || t.includes("packag") || t.includes("carton") || t.includes("label") || t.includes("tag")) return "packaging";
        return "generic";
    }

    const OBS_STYLES = `
        .obs-backdrop {
            position: fixed;
            inset: 0;
            background: rgba(8, 10, 16, 0.45);
            backdrop-filter: blur(2px);
            z-index: 1040;
            opacity: 0;
            pointer-events: none;
            transition: opacity 220ms ease;
        }
        .obs-backdrop.active { opacity: 1; pointer-events: auto; }

        .obs-studio {
            --obs-bg: var(--bg-color, #f4f5f7);
            --obs-surface: var(--card-bg, #ffffff);
            --obs-surface-2: var(--subtle-bg, #f8fafc);
            --obs-surface-3: var(--control-bg, #eef1f5);
            --obs-border: var(--border-color, rgba(15, 23, 42, 0.1));
            --obs-border-strong: rgba(15, 23, 42, 0.18);
            --obs-text: var(--text-color, #111827);
            --obs-text-2: var(--text-muted, #4b5563);
            --obs-muted: #6b7280;
            --obs-violet: #6d28d9;
            --obs-violet-hover: #5b21b6;
            --obs-violet-soft: rgba(109, 40, 217, 0.1);
            --obs-blue: #2563eb;
            --obs-blue-soft: rgba(37, 99, 235, 0.1);
            --obs-green: #059669;
            --obs-green-soft: rgba(5, 150, 105, 0.12);
            --obs-amber: #d97706;
            --obs-amber-soft: rgba(217, 119, 6, 0.12);
            --obs-red: #dc2626;
            --obs-red-soft: rgba(220, 38, 38, 0.12);
            --obs-shadow: 0 18px 50px rgba(15, 23, 42, 0.16), 0 2px 10px rgba(15, 23, 42, 0.08);
            --obs-card-shadow: 0 1px 3px rgba(15, 23, 42, 0.06);
            --obs-radius: 12px;
            --obs-mono: var(--font-monospace, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);

            position: fixed;
            top: var(--navbar-height, 48px);
            right: 0;
            bottom: 0;
            width: 470px;
            height: auto;
            max-height: 100dvh;
            background: var(--obs-bg);
            color: var(--obs-text);
            border-left: 1px solid var(--obs-border);
            box-shadow: var(--obs-shadow);
            z-index: 1050;
            display: flex;
            flex-direction: column;
            font-family: var(--font-stack, Inter, system-ui, -apple-system, sans-serif);
            transform: translateX(104%);
            opacity: 0;
            pointer-events: none;
            transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms ease, width 240ms ease, inset 240ms ease;
            overflow: hidden;
        }
        [data-theme="dark"] .obs-studio {
            --obs-bg: #0e1017;
            --obs-surface: #151822;
            --obs-surface-2: #1b1f2c;
            --obs-surface-3: #232838;
            --obs-border: rgba(255, 255, 255, 0.08);
            --obs-border-strong: rgba(255, 255, 255, 0.16);
            --obs-text: #f1f5f9;
            --obs-text-2: #a1acc0;
            --obs-muted: #6e788d;
            --obs-violet: #8b5cf6;
            --obs-violet-hover: #7c3aed;
            --obs-violet-soft: rgba(139, 92, 246, 0.14);
            --obs-blue: #38bdf8;
            --obs-blue-soft: rgba(56, 189, 248, 0.13);
            --obs-green: #10b981;
            --obs-green-soft: rgba(16, 185, 129, 0.14);
            --obs-amber: #f59e0b;
            --obs-amber-soft: rgba(245, 158, 11, 0.14);
            --obs-red: #ef4444;
            --obs-red-soft: rgba(239, 68, 68, 0.14);
            --obs-shadow: 0 24px 64px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.06);
            --obs-card-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
        }
        .obs-studio.open {
            transform: translateX(0);
            opacity: 1;
            pointer-events: auto;
        }
        .obs-studio[data-mode="expanded"] {
            top: calc(var(--navbar-height, 48px) + 10px);
            right: 16px;
            left: 16px;
            bottom: 16px;
            width: auto;
            height: auto;
            border: 1px solid var(--obs-border-strong);
            border-radius: 14px;
        }
        .obs-studio[data-mode="focus"] {
            top: 12px;
            right: 12px;
            left: 12px;
            bottom: 12px;
            width: auto;
            height: auto;
            border: 1px solid var(--obs-border-strong);
            border-radius: 16px;
        }

        .obs-studio * { box-sizing: border-box; }
        .obs-studio button:focus-visible,
        .obs-studio input:focus-visible,
        .obs-studio select:focus-visible,
        .obs-studio textarea:focus-visible {
            outline: 2px solid var(--obs-violet);
            outline-offset: 1px;
        }

        /* Header */
        .obs-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 10px 14px;
            background: var(--obs-surface);
            border-bottom: 1px solid var(--obs-border);
            flex-shrink: 0;
        }
        .obs-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .obs-brand-mark {
            width: 32px; height: 32px; border-radius: 9px;
            background: var(--obs-violet-soft);
            border: 1px solid rgba(139, 92, 246, 0.3);
            color: var(--obs-violet);
            display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .obs-brand-text { min-width: 0; }
        .obs-brand-title {
            font-size: 13px; font-weight: 700; letter-spacing: 0.04em;
            color: var(--obs-text); line-height: 1.2; display: flex; align-items: center; gap: 6px;
        }
        .obs-brand-sub {
            font-size: 11px; color: var(--obs-muted); white-space: nowrap;
            overflow: hidden; text-overflow: ellipsis;
        }
        .obs-header-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }

        .obs-mode-switch {
            display: inline-flex;
            background: var(--obs-surface-2);
            border: 1px solid var(--obs-border);
            border-radius: 8px;
            padding: 2px;
            gap: 2px;
        }
        .obs-mode-btn {
            border: none; background: transparent; color: var(--obs-text-2);
            font-size: 11px; font-weight: 600; padding: 4px 8px; border-radius: 6px;
            display: inline-flex; align-items: center; gap: 4px; cursor: pointer;
            transition: background 150ms ease, color 150ms ease;
        }
        .obs-mode-btn:hover { color: var(--obs-text); background: var(--obs-surface-3); }
        .obs-mode-btn.active {
            background: var(--obs-surface); color: var(--obs-violet);
            box-shadow: 0 1px 2px rgba(0,0,0,0.12);
        }
        .obs-studio[data-mode="compact"] .obs-mode-btn span { display: none; }

        .obs-icon-btn {
            position: relative;
            width: 30px; height: 30px; border-radius: 8px;
            border: 1px solid var(--obs-border);
            background: var(--obs-surface-2); color: var(--obs-text-2);
            display: inline-flex; align-items: center; justify-content: center;
            cursor: pointer; transition: all 150ms ease;
        }
        .obs-icon-btn:hover { color: var(--obs-text); background: var(--obs-surface-3); border-color: var(--obs-border-strong); }
        .obs-icon-btn.active { color: var(--obs-violet); border-color: var(--obs-violet); background: var(--obs-violet-soft); }
        .obs-badge-dot {
            position: absolute; top: -4px; right: -4px;
            min-width: 15px; height: 15px; padding: 0 4px;
            border-radius: 999px; background: var(--obs-violet); color: #fff;
            font-size: 9px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center;
        }

        /* Context Bar */
        .obs-context-wrap {
            background: var(--obs-surface);
            border-bottom: 1px solid var(--obs-border);
            flex-shrink: 0;
        }
        .obs-context-bar {
            display: flex; align-items: center; justify-content: space-between; gap: 8px;
            padding: 7px 14px; font-size: 11px;
        }
        .obs-ctx-pills {
            display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; flex: 1;
        }
        .obs-ctx-pill {
            display: inline-flex; align-items: center; gap: 5px;
            padding: 3px 8px; border-radius: 999px;
            background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            color: var(--obs-text-2); font-size: 11px; line-height: 1.3;
            max-width: 100%; white-space: nowrap;
        }
        .obs-ctx-pill strong { color: var(--obs-text); font-weight: 600; font-variant-numeric: tabular-nums; }
        .obs-ctx-pill.status-draft { background: var(--obs-amber-soft); color: var(--obs-amber); border-color: rgba(245,158,11,0.28); }
        .obs-ctx-pill.status-submitted { background: var(--obs-green-soft); color: var(--obs-green); border-color: rgba(16,185,129,0.28); }
        .obs-ctx-pill.status-unsaved { background: var(--obs-violet-soft); color: var(--obs-violet); border-color: rgba(139,92,246,0.28); }
        .obs-ctx-expand {
            border: 1px solid var(--obs-border); background: var(--obs-surface-2); color: var(--obs-text-2);
            border-radius: 6px; padding: 3px 7px; font-size: 11px; cursor: pointer;
            display: inline-flex; align-items: center; gap: 3px; flex-shrink: 0;
        }
        .obs-ctx-expand svg { transition: transform 180ms ease; }
        .obs-ctx-expand.open svg { transform: rotate(180deg); }
        .obs-context-details {
            display: none;
            padding: 10px 14px 12px;
            border-top: 1px solid var(--obs-border);
            background: var(--obs-surface-2);
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 8px;
            font-size: 11px;
        }
        .obs-context-details.open { display: grid; max-height: 32vh; overflow-y: auto; }
        .obs-ctx-kv { display: flex; flex-direction: column; gap: 2px; }
        .obs-ctx-kv span { color: var(--obs-muted); font-size: 10px; text-transform: uppercase; letter-spacing: 0.04em; }
        .obs-ctx-kv strong { color: var(--obs-text); font-weight: 600; font-variant-numeric: tabular-nums; }

        /* Body Layout */
        .obs-body {
            flex: 1;
            min-height: 0;
            display: flex;
            position: relative;
            overflow: hidden;
        }
        .obs-chat-pane {
            flex: 1;
            min-width: 0;
            min-height: 0;
            display: flex;
            flex-direction: column;
            position: relative;
            overflow: hidden;
        }
        .obs-canvas-pane {
            display: none;
            flex-direction: column;
            min-width: 0;
            min-height: 0;
            overflow: hidden;
            background: var(--obs-bg);
            border-left: 1px solid var(--obs-border);
        }
        .obs-studio[data-mode="expanded"] .obs-chat-pane { flex: 0 0 42%; max-width: 560px; }
        .obs-studio[data-mode="expanded"] .obs-canvas-pane { display: flex; flex: 1; }
        .obs-studio[data-mode="focus"] .obs-chat-pane { display: none; }
        .obs-studio[data-mode="focus"] .obs-canvas-pane { display: flex; flex: 1; border-left: none; }
        .obs-studio[data-mode="focus"] .obs-context-wrap,
        .obs-studio[data-mode="focus"] .obs-focus-hide { display: none !important; }

        .obs-focus-bar {
            display: none;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 10px 16px;
            background: var(--obs-surface);
            border-bottom: 1px solid var(--obs-border);
            flex-shrink: 0;
        }
        .obs-studio[data-mode="focus"] .obs-focus-bar { display: flex; }
        .obs-focus-kpis { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
        .obs-focus-kpi {
            background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            border-radius: 8px; padding: 5px 10px; font-size: 11px;
        }
        .obs-focus-kpi span { color: var(--obs-muted); margin-right: 6px; }
        .obs-focus-kpi strong { font-variant-numeric: tabular-nums; color: var(--obs-text); }

        /* Chat Stream */
        .obs-chat-scroll {
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 14px;
        }
        .obs-chat-scroll > *,
        .obs-canvas-scroll > *,
        .obs-drawer-body > * {
            flex-shrink: 0;
        }
        .obs-jump-latest {
            position: absolute;
            left: 50%;
            bottom: 126px;
            transform: translateX(-50%);
            z-index: 20;
            border: 1px solid var(--obs-border-strong);
            background: var(--obs-surface);
            color: var(--obs-text);
            border-radius: 999px;
            padding: 5px 12px;
            font-size: 11px;
            font-weight: 600;
            box-shadow: var(--obs-card-shadow);
            cursor: pointer;
            display: none;
        }
        .obs-jump-latest.visible { display: inline-flex; align-items: center; gap: 5px; }

        /* Welcome Screen */
        .obs-welcome {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 14px 4px 10px;
            gap: 14px;
            animation: obsFadeUp 220ms ease;
        }
        .obs-orb-wrap {
            position: relative;
            width: 68px; height: 68px;
            display: flex; align-items: center; justify-content: center;
        }
        .obs-orb-ring {
            position: absolute; inset: 0; border-radius: 50%;
            border: 1px solid rgba(139, 92, 246, 0.35);
            animation: obsPulseRing 3.6s ease-in-out infinite;
        }
        .obs-orb-core {
            width: 48px; height: 48px; border-radius: 50%;
            background: radial-gradient(circle at 32% 30%, #a78bfa, #6d28d9 62%, #1e1b4b);
            box-shadow: 0 8px 24px rgba(109, 40, 217, 0.35);
            display: flex; align-items: center; justify-content: center; color: #fff;
        }
        @keyframes obsPulseRing {
            0%, 100% { transform: scale(0.94); opacity: 0.55; }
            50% { transform: scale(1.08); opacity: 0.9; }
        }
        @keyframes obsFadeUp {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .obs-welcome-kicker {
            font-size: 10px; font-weight: 700; letter-spacing: 0.14em;
            text-transform: uppercase; color: var(--obs-violet);
        }
        .obs-welcome-title {
            margin: 2px 0 0; font-size: 20px; font-weight: 700;
            letter-spacing: -0.02em; color: var(--obs-text); line-height: 1.25;
        }
        .obs-welcome-desc {
            font-size: 12px; color: var(--obs-text-2); max-width: 390px; line-height: 1.5; margin: 0;
        }
        .obs-welcome-ctx-chip {
            display: inline-flex; flex-wrap: wrap; justify-content: center; gap: 6px;
            padding: 6px 12px; border-radius: 999px;
            background: var(--obs-surface); border: 1px solid var(--obs-border);
            font-size: 11px; color: var(--obs-text-2);
        }
        .obs-welcome-grid {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
            text-align: left;
        }
        .obs-action-card {
            background: var(--obs-surface);
            border: 1px solid var(--obs-border);
            border-radius: 11px;
            padding: 11px 12px;
            cursor: pointer;
            display: flex; flex-direction: column; gap: 6px;
            transition: border-color 160ms ease, transform 160ms ease, background 160ms ease;
            text-align: left;
        }
        .obs-action-card:hover {
            border-color: var(--obs-violet);
            background: var(--obs-surface-2);
            transform: translateY(-1px);
        }
        .obs-action-card-icon {
            width: 28px; height: 28px; border-radius: 8px;
            background: var(--obs-violet-soft); color: var(--obs-violet);
            display: inline-flex; align-items: center; justify-content: center;
        }
        .obs-action-card[data-tone="blue"] .obs-action-card-icon { background: var(--obs-blue-soft); color: var(--obs-blue); }
        .obs-action-card[data-tone="green"] .obs-action-card-icon { background: var(--obs-green-soft); color: var(--obs-green); }
        .obs-action-card[data-tone="amber"] .obs-action-card-icon { background: var(--obs-amber-soft); color: var(--obs-amber); }
        .obs-action-card-title { font-size: 12px; font-weight: 600; color: var(--obs-text); }
        .obs-action-card-sub { font-size: 11px; color: var(--obs-muted); line-height: 1.35; }

        .obs-welcome-chips {
            display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; width: 100%;
        }
        .obs-chip-btn {
            border: 1px solid var(--obs-border); background: var(--obs-surface);
            color: var(--obs-text-2); border-radius: 999px;
            padding: 5px 10px; font-size: 11px; font-weight: 500;
            display: inline-flex; align-items: center; gap: 5px; cursor: pointer;
            transition: all 150ms ease;
        }
        .obs-chip-btn:hover { color: var(--obs-text); border-color: var(--obs-blue); background: var(--obs-blue-soft); }

        /* Messages */
        .obs-msg {
            display: flex;
            flex-direction: column;
            gap: 5px;
            animation: obsFadeUp 180ms ease;
        }
        .obs-msg.user { align-items: flex-end; }
        .obs-msg.assistant { align-items: flex-start; }

        .obs-msg-user-bubble {
            max-width: 86%;
            padding: 9px 13px;
            border-radius: 14px 14px 4px 14px;
            background: var(--obs-violet-soft);
            border: 1px solid rgba(139, 92, 246, 0.28);
            color: var(--obs-text);
            font-size: 12.5px;
            line-height: 1.5;
            white-space: pre-wrap;
            word-break: break-word;
        }
        .obs-msg-assistant-row {
            display: flex;
            gap: 10px;
            width: 100%;
            align-items: flex-start;
        }
        .obs-msg-ai-icon {
            width: 26px; height: 26px; border-radius: 8px;
            background: var(--obs-violet-soft); border: 1px solid rgba(139, 92, 246, 0.28);
            color: var(--obs-violet);
            display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px;
        }
        .obs-msg-assistant-body { flex: 1; min-width: 0; }
        .obs-msg-md {
            font-size: 12.5px; line-height: 1.6; color: var(--obs-text); word-break: break-word;
        }
        .obs-msg-md p { margin: 0 0 8px; }
        .obs-msg-md p:last-child { margin-bottom: 0; }
        .obs-msg-md code {
            font-family: var(--obs-mono); font-size: 11px;
            background: var(--obs-surface-3); padding: 1px 5px; border-radius: 4px;
        }
        .obs-code-block {
            background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            border-radius: 8px; padding: 8px 10px; overflow-x: auto; font-size: 11px; margin: 6px 0;
        }
        .obs-md-h { margin: 8px 0 4px; font-weight: 700; color: var(--obs-text); }
        .obs-md-list { margin: 4px 0 8px; padding-left: 18px; }
        .obs-md-quote {
            margin: 6px 0; padding: 4px 10px;
            border-left: 3px solid var(--obs-violet); background: var(--obs-surface-2);
            color: var(--obs-text-2); border-radius: 0 6px 6px 0;
        }
        .obs-md-table-wrap { overflow-x: auto; margin: 6px 0; border: 1px solid var(--obs-border); border-radius: 8px; }

        .obs-msg.is-error .obs-msg-md {
            color: var(--obs-red);
            background: var(--obs-red-soft);
            border: 1px solid rgba(239, 68, 68, 0.25);
            padding: 8px 11px; border-radius: 9px;
        }
        .obs-msg-meta {
            display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
            margin-top: 5px; font-size: 10.5px; color: var(--obs-muted);
        }
        .obs-msg-actions { display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap; }
        .obs-msg-act-btn {
            border: 1px solid var(--obs-border); background: var(--obs-surface);
            color: var(--obs-text-2); border-radius: 6px; padding: 2px 7px;
            font-size: 10.5px; display: inline-flex; align-items: center; gap: 4px; cursor: pointer;
            transition: all 140ms ease;
        }
        .obs-msg-act-btn:hover { color: var(--obs-text); border-color: var(--obs-border-strong); background: var(--obs-surface-2); }
        .obs-mem-pill {
            display: inline-flex; align-items: center; gap: 4px;
            padding: 1px 7px; border-radius: 999px;
            background: var(--obs-green-soft); color: var(--obs-green);
            font-size: 10px; font-weight: 600;
        }

        /* AI Activity Card */
        .obs-activity-card {
            display: none;
            align-items: center;
            gap: 12px;
            padding: 10px 12px;
            border-radius: 12px;
            background: var(--obs-surface);
            border: 1px solid rgba(139, 92, 246, 0.3);
            box-shadow: var(--obs-card-shadow);
            margin-top: 4px;
        }
        .obs-activity-card.active { display: flex; animation: obsFadeUp 180ms ease; }
        .obs-activity-orb {
            width: 30px; height: 30px; border-radius: 50%;
            background: radial-gradient(circle at 35% 30%, #a78bfa, #6d28d9);
            position: relative; flex-shrink: 0;
            display: flex; align-items: center; justify-content: center; color: #fff;
        }
        .obs-activity-orb::after {
            content: ""; position: absolute; inset: -4px; border-radius: 50%;
            border: 1.5px solid var(--obs-violet);
            animation: obsPulseRing 1.6s ease-in-out infinite;
        }
        .obs-activity-info { flex: 1; min-width: 0; }
        .obs-activity-stage { font-size: 12px; font-weight: 600; color: var(--obs-text); }
        .obs-activity-sub { font-size: 10.5px; color: var(--obs-muted); display: flex; gap: 8px; margin-top: 2px; font-variant-numeric: tabular-nums; }

        /* Composer */
        .obs-composer-wrap {
            padding: 10px 14px 12px;
            background: linear-gradient(to top, var(--obs-bg) 82%, transparent);
            flex-shrink: 0;
        }
        .obs-composer {
            background: var(--obs-surface);
            border: 1px solid var(--obs-border-strong);
            border-radius: 14px;
            padding: 8px 10px;
            box-shadow: var(--obs-card-shadow);
            transition: border-color 150ms ease;
        }
        .obs-composer:focus-within { border-color: var(--obs-violet); }
        .obs-composer-row { display: flex; align-items: flex-end; gap: 8px; }
        .obs-input {
            flex: 1; min-height: 36px; max-height: 150px;
            border: none; background: transparent; color: var(--obs-text);
            font-size: 12.5px; line-height: 1.45; resize: none; padding: 6px 4px;
            font-family: inherit;
        }
        .obs-input:focus { outline: none; }
        .obs-input::placeholder { color: var(--obs-muted); }
        .obs-send-btn {
            width: 34px; height: 34px; border-radius: 10px; border: none;
            background: var(--obs-violet); color: #fff;
            display: inline-flex; align-items: center; justify-content: center;
            cursor: pointer; flex-shrink: 0; transition: background 150ms ease, transform 100ms ease;
        }
        .obs-send-btn:hover:not(:disabled) { background: var(--obs-violet-hover); }
        .obs-send-btn:active:not(:disabled) { transform: scale(0.96); }
        .obs-send-btn:disabled { opacity: 0.45; cursor: not-allowed; }
        .obs-send-btn.stop-mode { background: var(--obs-red); }

        .obs-composer-foot {
            display: flex; align-items: center; justify-content: space-between; gap: 8px;
            margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--obs-border);
            font-size: 10.5px; color: var(--obs-muted);
        }
        .obs-composer-meta { display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; }
        .obs-model-pill {
            display: inline-flex; align-items: center; gap: 4px;
            padding: 2px 7px; border-radius: 999px;
            background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            color: var(--obs-text-2); font-family: var(--obs-mono); font-size: 10px;
            white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 190px;
        }
        .obs-composer-tools { display: flex; align-items: center; gap: 4px; flex-shrink: 0; position: relative; }
        .obs-mini-btn {
            border: 1px solid var(--obs-border); background: var(--obs-surface-2);
            color: var(--obs-text-2); border-radius: 6px; padding: 2px 7px;
            font-size: 10.5px; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;
        }
        .obs-mini-btn:hover { color: var(--obs-text); background: var(--obs-surface-3); }

        .obs-quick-menu {
            position: absolute; bottom: 34px; right: 0; width: 230px;
            background: var(--obs-surface); border: 1px solid var(--obs-border-strong);
            border-radius: 11px; box-shadow: var(--obs-shadow); padding: 6px;
            z-index: 40; display: none; flex-direction: column; gap: 2px;
        }
        .obs-quick-menu.open { display: flex; }
        .obs-quick-menu-item {
            border: none; background: transparent; color: var(--obs-text);
            text-align: left; padding: 7px 9px; border-radius: 7px;
            font-size: 11.5px; cursor: pointer; display: flex; align-items: center; gap: 8px;
        }
        .obs-quick-menu-item:hover { background: var(--obs-surface-2); color: var(--obs-violet); }

        /* Studio Canvas Pane & Shared Card Shell */
        .obs-canvas-scroll {
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
            padding: 16px;
            display: flex;
            flex-direction: column;
            gap: 14px;
        }
        .obs-canvas-placeholder {
            border: 1px dashed var(--obs-border-strong); border-radius: 14px;
            padding: 28px 20px; text-align: center; background: var(--obs-surface);
            display: flex; flex-direction: column; align-items: center; gap: 10px;
        }
        .obs-card {
            flex-shrink: 0;
            background: var(--obs-surface);
            border: 1px solid var(--obs-border);
            border-radius: var(--obs-radius);
            box-shadow: var(--obs-card-shadow);
            overflow: visible;
        }
        .obs-card-head {
            display: flex; align-items: center; justify-content: space-between; gap: 10px;
            padding: 10px 14px;
            background: var(--obs-surface-2);
            border-bottom: 1px solid var(--obs-border);
            border-radius: calc(var(--obs-radius) - 1px) calc(var(--obs-radius) - 1px) 0 0;
        }
        .obs-card-title {
            display: flex; align-items: center; gap: 8px;
            font-size: 12.5px; font-weight: 700; color: var(--obs-text);
        }
        .obs-card-icon {
            width: 26px; height: 26px; border-radius: 7px;
            background: var(--obs-blue-soft); color: var(--obs-blue);
            display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .obs-card-icon.violet { background: var(--obs-violet-soft); color: var(--obs-violet); }
        .obs-card-icon.green { background: var(--obs-green-soft); color: var(--obs-green); }
        .obs-card-head-right { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
        .obs-card-body { padding: 14px; }

        .obs-pill {
            display: inline-flex; align-items: center; gap: 4px;
            padding: 2px 8px; border-radius: 999px; font-size: 10.5px; font-weight: 600;
            background: var(--obs-surface-3); color: var(--obs-text-2);
        }
        .obs-pill.blue { background: var(--obs-blue-soft); color: var(--obs-blue); }
        .obs-pill.green { background: var(--obs-green-soft); color: var(--obs-green); }
        .obs-pill.amber { background: var(--obs-amber-soft); color: var(--obs-amber); }
        .obs-pill.red { background: var(--obs-red-soft); color: var(--obs-red); }
        .obs-pill.violet { background: var(--obs-violet-soft); color: var(--obs-violet); }

        /* Buttons & Inputs inside cards */
        .obs-btn {
            border: 1px solid var(--obs-border-strong); background: var(--obs-surface-2);
            color: var(--obs-text); border-radius: 8px; padding: 6px 11px;
            font-size: 11.5px; font-weight: 600; cursor: pointer;
            display: inline-flex; align-items: center; gap: 5px;
            transition: all 150ms ease;
        }
        .obs-btn:hover:not(:disabled) { background: var(--obs-surface-3); }
        .obs-btn:disabled { opacity: 0.45; cursor: not-allowed; }
        .obs-btn.primary { background: var(--obs-violet); border-color: var(--obs-violet); color: #fff; }
        .obs-btn.primary:hover:not(:disabled) { background: var(--obs-violet-hover); }
        .obs-btn.electric { background: var(--obs-blue); border-color: var(--obs-blue); color: #fff; }
        .obs-btn.success { background: var(--obs-green); border-color: var(--obs-green); color: #fff; }
        .obs-btn.danger { background: var(--obs-red); border-color: var(--obs-red); color: #fff; }
        .obs-btn.sm { padding: 4px 8px; font-size: 11px; border-radius: 6px; }
        .obs-action-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; align-items: center; }

        .obs-ctrl-bar {
            display: flex; flex-wrap: wrap; gap: 10px; align-items: center;
            padding: 10px 12px; border-radius: 10px;
            background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            margin-bottom: 12px;
        }
        .obs-ctrl-group { display: flex; align-items: center; gap: 6px; font-size: 11px; }
        .obs-ctrl-group label { color: var(--obs-text-2); margin: 0; font-weight: 500; white-space: nowrap; }
        .obs-field {
            padding: 5px 8px; border-radius: 7px;
            border: 1px solid var(--obs-border-strong);
            background: var(--obs-surface); color: var(--obs-text);
            font-size: 11.5px; font-family: inherit;
        }
        .obs-field.num { width: 72px; font-family: var(--obs-mono); font-variant-numeric: tabular-nums; }
        .obs-range { accent-color: var(--obs-blue); cursor: pointer; min-width: 110px; }

        /* Tables & Diff */
        .obs-table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
        .obs-table th, .obs-table td {
            padding: 7px 9px; text-align: left; border-bottom: 1px solid var(--obs-border);
            vertical-align: middle;
        }
        .obs-table th {
            background: var(--obs-surface-2); color: var(--obs-muted);
            font-size: 10.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em;
        }
        .obs-table td.mono, .obs-mono { font-family: var(--obs-mono); font-variant-numeric: tabular-nums; }
        .obs-table tr.diff-added { background: var(--obs-green-soft); }
        .obs-table tr.diff-removed { background: var(--obs-red-soft); opacity: 0.85; }
        .obs-table tr.diff-modified { background: var(--obs-amber-soft); }
        .obs-diff-toolbar {
            display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
            gap: 8px; margin-bottom: 10px;
        }
        .obs-seg {
            display: inline-flex; background: var(--obs-surface-2);
            border: 1px solid var(--obs-border); border-radius: 7px; padding: 2px; gap: 2px;
        }
        .obs-seg button {
            border: none; background: transparent; color: var(--obs-text-2);
            font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 5px; cursor: pointer;
        }
        .obs-seg button.active { background: var(--obs-surface); color: var(--obs-text); box-shadow: 0 1px 2px rgba(0,0,0,0.1); }

        /* KPI grid */
        .obs-kpi-grid {
            display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 8px; margin-top: 10px;
        }
        .obs-kpi {
            background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            border-radius: 9px; padding: 8px 10px;
        }
        .obs-kpi-label { font-size: 10px; color: var(--obs-muted); text-transform: uppercase; letter-spacing: 0.04em; }
        .obs-kpi-val { font-size: 13.5px; font-weight: 700; color: var(--obs-text); margin-top: 2px; font-variant-numeric: tabular-nums; }

        /* SVG Canvas */
        .obs-svg-stage {
            width: 100%; background: var(--obs-surface-2);
            border: 1px solid var(--obs-border); border-radius: 10px;
            overflow: auto; padding: 10px; position: relative;
        }
        .obs-svg-stage svg { display: block; width: 100%; height: auto; }
        .obs-cut-piece { cursor: pointer; transition: opacity 150ms ease, stroke-width 150ms ease; }
        .obs-cut-piece:hover, .obs-cut-piece.selected { stroke-width: 2.2 !important; filter: brightness(1.08); }

        /* Virtual Shoe Assembly */
        .obs-asm-layer { transition: transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease; cursor: pointer; }
        .obs-asm-layer:hover { filter: brightness(1.08); }
        .obs-asm-layer.selected path, .obs-asm-layer.selected ellipse, .obs-asm-layer.selected rect {
            stroke: var(--obs-blue) !important; stroke-width: 2.4 !important;
        }
        .obs-asm-legend { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
        .obs-asm-chip {
            border: 1px solid var(--obs-border); background: var(--obs-surface-2);
            color: var(--obs-text-2); border-radius: 999px; padding: 4px 10px;
            font-size: 11px; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
        }
        .obs-asm-chip.active { border-color: var(--obs-blue); background: var(--obs-blue-soft); color: var(--obs-text); font-weight: 600; }
        .obs-swatch { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }

        /* Digital Twin Inventory Bars */
        .obs-dt-list { display: flex; flex-direction: column; gap: 8px; }
        .obs-dt-item {
            background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            border-radius: 9px; padding: 9px 11px;
        }
        .obs-dt-item.limiting { border-color: var(--obs-amber); }
        .obs-dt-item.shortage { border-color: rgba(239, 68, 68, 0.45); }
        .obs-dt-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 11.5px; margin-bottom: 6px; }
        .obs-dt-track { height: 10px; border-radius: 999px; background: var(--obs-surface-3); overflow: hidden; }
        .obs-dt-fill { height: 100%; border-radius: 999px; transition: width 300ms ease; }
        .obs-dt-fill.ok { background: var(--obs-green); }
        .obs-dt-fill.low { background: var(--obs-amber); }
        .obs-dt-fill.shortage { background: var(--obs-red); }
        .obs-dt-sub { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; font-size: 10.5px; color: var(--obs-muted); margin-top: 5px; font-variant-numeric: tabular-nums; }

        /* Cost Optimization & Size Grading Cards */
        .obs-cost-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; }
        .obs-cost-card {
            background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            border-radius: 10px; padding: 11px; cursor: pointer; transition: all 160ms ease;
        }
        .obs-cost-card:hover { border-color: var(--obs-border-strong); }
        .obs-cost-card.selected { border-color: var(--obs-blue); background: var(--obs-blue-soft); }

        .obs-size-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(122px, 1fr)); gap: 8px; }
        .obs-size-card {
            background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            border-radius: 10px; padding: 10px; text-align: center; cursor: pointer;
            transition: all 160ms ease; position: relative;
        }
        .obs-size-card.selected { border-color: var(--obs-blue); background: var(--obs-blue-soft); }

        /* Production Flow */
        .obs-flow-rail { display: flex; align-items: center; gap: 6px; overflow-x: auto; padding: 8px 2px; }
        .obs-flow-node {
            flex: 0 0 156px; background: var(--obs-surface-2); border: 1px solid var(--obs-border);
            border-radius: 10px; padding: 10px; cursor: pointer; transition: all 200ms ease;
        }
        .obs-flow-node.reached { border-color: rgba(56, 189, 248, 0.45); }
        .obs-flow-node.active {
            border-color: var(--obs-blue); background: var(--obs-blue-soft);
            transform: translateY(-2px); box-shadow: 0 4px 12px rgba(37, 99, 235, 0.16);
        }
        .obs-flow-link {
            flex: 0 0 22px; height: 2px; background: var(--obs-border-strong); position: relative; transition: background 200ms ease;
        }
        .obs-flow-link.lit { background: var(--obs-blue); }

        /* Drawers (Memory & History) */
        .obs-drawer {
            position: absolute; top: 0; right: 0; bottom: 0; width: min(400px, 100%);
            min-height: 0; overflow: hidden;
            background: var(--obs-surface); border-left: 1px solid var(--obs-border-strong);
            box-shadow: -10px 0 30px rgba(0,0,0,0.24);
            z-index: 60; display: flex; flex-direction: column;
            transform: translateX(102%); transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .obs-drawer.open { transform: translateX(0); }
        .obs-drawer-head {
            display: flex; align-items: center; justify-content: space-between;
            padding: 12px 14px; border-bottom: 1px solid var(--obs-border);
            background: var(--obs-surface-2);
            flex-shrink: 0;
        }
        .obs-drawer-body {
            flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden;
            overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
            padding: 12px 14px; display: flex; flex-direction: column; gap: 10px;
        }

        /* Form Grid Highlight */
        .highlight-row {
            background: rgba(56, 189, 248, 0.16) !important;
            outline: 2px solid #38bdf8;
            transition: background 250ms ease;
        }

        @media (max-width: 1024px) {
            .obs-studio[data-mode="expanded"] { inset: var(--navbar-height, 48px) 0 0 0; border-radius: 0; }
            .obs-studio[data-mode="expanded"] .obs-body { flex-direction: column; }
            .obs-studio[data-mode="expanded"] .obs-chat-pane { flex: 1; max-width: none; }
            .obs-studio[data-mode="expanded"] .obs-canvas-pane { flex: 0 0 48%; border-left: none; border-top: 1px solid var(--obs-border); }
        }
        @media (max-width: 640px) {
            .obs-studio { width: 100vw; }
            .obs-welcome-grid { grid-template-columns: 1fr; }
        }
        @media (prefers-reduced-motion: reduce) {
            .obs-studio, .obs-orb-ring, .obs-activity-orb::after, .obs-asm-layer,
            .obs-dt-fill, .obs-drawer, .obs-welcome, .obs-msg {
                animation: none !important; transition: none !important;
            }
        }
    `;

    obsidian.ai_bom.Copilot = class Copilot {
        constructor(frm) {
            this.frm = frm;
            this.docname = frm.doc.name;
            this.is_open = false;
            this.mode = "compact"; // compact | expanded | focus
            this.active_drawer = null; // memory | history | null
            this.context_expanded = false;

            this.messages = [];
            this.snapshots = [];
            this.pending_proposal = null;
            this.current_simulation = null;
            this.simulation_timers = [];
            this.memory_items = [];
            this.ai_status = null;
            this.context = null;
            this.context_key = null;

            this.$panel = null;
            this.$backdrop = null;
            this.$chat_scroll = null;
            this.$canvas_scroll = null;
            this.$sim_node = null;
            this.$input = null;
            this.last_user_prompt = "";

            this.setup_styles();
        }

        setup_styles() {
            if (document.getElementById("ai-bom-copilot-styles")) return;
            const style = document.createElement("style");
            style.id = "ai-bom-copilot-styles";
            style.textContent = OBS_STYLES;
            document.head.appendChild(style);
        }

        add_copilot_button() {
            const btn = this.frm.add_custom_button(__("AI BOM Copilot"), () => this.toggle(), "Obsidion");
            btn?.addClass("btn-primary ai-bom-copilot-btn");
            btn?.attr("title", __("Open Obsidion AI — Manufacturing Intelligence Studio"));
        }

        context_args() {
            const d = this.frm.doc;
            const args = { bom_name: this.frm.is_new() ? null : d.name };
            if (this.frm.is_new() || (!d.docstatus && this.frm.is_dirty())) {
                args.form_values = {
                    item: d.item || null,
                    company: d.company,
                    quantity: d.quantity,
                    items: (d.items || []).filter(r => r.item_code).map(({ item_code, qty, uom }) => ({ item_code, qty, uom })),
                    operations: (d.operations || []).filter(r => r.operation).map(({ operation, workstation, time_in_mins }) => ({ operation, workstation, time_in_mins })),
                };
            }
            return args;
        }

        guard(callback) {
            const key = JSON.stringify(this.context_args());
            const sim = this.current_simulation;
            return (...args) => {
                if (this.current(key) && sim === this.current_simulation) return callback(...args);
            };
        }

        current(key) {
            return this.is_open && this.frm.ai_bom_copilot === this && this.docname === this.frm.doc.name &&
                frappe.get_route()[2] === this.docname && key === JSON.stringify(this.context_args());
        }

        load_context() {
            if (!this.is_open) return;
            const args = this.context_args();
            const key = JSON.stringify(args);
            if (this.context_key === key) return this.pending_context;
            this.context_key = key;
            this.context = null;
            this.$panel?.find(".obs-ctx-pills").html(`<span class="obs-ctx-pill">${__("Syncing ERP context…")}</span>`);
            this.pending_context = frappe.call("obsidian.ai_bom.get_copilot_context", args).then(r => {
                if (this.current(key)) {
                    this.context = r.message;
                    this.update_context_display();
                    this.render_welcome_context();
                } else if (this.is_open && this.context_key === key && this.docname === this.frm.doc.name &&
                    frappe.get_route()[2] === this.docname) {
                    return this.load_context();
                }
            }).catch(() => {
                if (this.current(key)) {
                    this.context_key = null;
                    this.$panel?.find(".obs-ctx-pills").html(`<span class="obs-ctx-pill">${__("ERP context unavailable")}</span>`);
                }
            });
            return this.pending_context;
        }

        load_ai_status() {
            if (this.ai_status) return Promise.resolve(this.ai_status);
            return frappe.call("obsidian.ai_bom.get_ai_config_status").then(r => {
                this.ai_status = r.message || {};
                this.update_model_indicator();
                return this.ai_status;
            }).catch(() => null);
        }

        update_model_indicator() {
            if (!this.$panel || !this.ai_status) return;
            const m = this.ai_status.model || "";
            const short = m.includes("/") ? m.split("/").pop() : m;
            const label = this.ai_status.configured
                ? `${(this.ai_status.provider || "ai").toUpperCase()} · ${short || "Configured"}`
                : __("AI not configured");
            this.$panel.find(".obs-model-pill").text(label).attr("title", m || label);
        }

        toggle() {
            if (!this.$panel) this.create_panel();
            this.is_open = !this.is_open;
            if (!this.is_open) {
                this.cleanup_simulation_timers();
                this.stop_waiting(false);
                this.close_drawer();
                if (!this.context) this.context_key = null;
            }
            this.$panel.toggleClass("open", this.is_open);
            this.$backdrop.toggleClass("active", this.is_open && this.mode !== "compact");
            if (this.is_open) {
                this.focus_input();
                this.load_ai_status();
                this.load_memory();
                this.load_context();
                this.update_snapshot_badge();
            }
        }

        set_mode(mode) {
            if (!["compact", "expanded", "focus"].includes(mode)) return;
            this.mode = mode;
            if (!this.$panel) return;
            this.$panel.attr("data-mode", mode);
            this.$panel.find(".obs-mode-btn").removeClass("active").filter(`[data-mode="${mode}"]`).addClass("active");
            this.$backdrop.toggleClass("active", this.is_open && mode !== "compact");
            if (mode === "focus") this.close_drawer();
            this.sync_canvas_slot();
            this.update_focus_kpis();
        }

        create_panel() {
            this.$backdrop = $(`<div class="obs-backdrop"></div>`).appendTo("body");
            const html = `
                <div class="obs-studio" id="ai-bom-copilot-panel" data-mode="${this.mode}" role="dialog" aria-label="Obsidion AI Studio">
                    <header class="obs-header">
                        <div class="obs-brand">
                            <div class="obs-brand-mark">${OBS_ICONS.orb}</div>
                            <div class="obs-brand-text">
                                <div class="obs-brand-title">OBSIDION AI</div>
                                <div class="obs-brand-sub">Manufacturing Intelligence Studio</div>
                            </div>
                        </div>
                        <div class="obs-header-right">
                            <div class="obs-mode-switch" role="tablist" aria-label="Workspace mode">
                                <button type="button" class="obs-mode-btn active" data-mode="compact" title="Compact Panel">${OBS_ICONS.compact}<span>Compact</span></button>
                                <button type="button" class="obs-mode-btn" data-mode="expanded" title="Expanded Studio">${OBS_ICONS.expanded}<span>Studio</span></button>
                                <button type="button" class="obs-mode-btn" data-mode="focus" title="Focus Mode">${OBS_ICONS.focus}<span>Focus</span></button>
                            </div>
                            <button type="button" class="obs-icon-btn obs-focus-hide obs-btn-memory" title="Manufacturing Memory">${OBS_ICONS.memory}<span class="obs-badge-dot obs-mem-count" style="display:none;">0</span></button>
                            <button type="button" class="obs-icon-btn obs-focus-hide obs-btn-history" title="Snapshot History">${OBS_ICONS.history}<span class="obs-badge-dot obs-snap-count" style="display:none;">0</span></button>
                            <button type="button" class="obs-icon-btn obs-focus-hide obs-btn-new" title="New Conversation">${OBS_ICONS.plus}</button>
                            <button type="button" class="obs-icon-btn obs-btn-close" title="Close Studio">${OBS_ICONS.close}</button>
                        </div>
                    </header>

                    <div class="obs-context-wrap">
                        <div class="obs-context-bar">
                            <div class="obs-ctx-pills" id="ai-bom-context-bar"></div>
                            <button type="button" class="obs-ctx-expand" title="Toggle ERP details">
                                <span>Details</span>${OBS_ICONS.chevron}
                            </button>
                        </div>
                        <div class="obs-context-details"></div>
                    </div>

                    <div class="obs-focus-bar">
                        <div class="obs-focus-kpis"></div>
                        <div style="display:flex;gap:6px;">
                            <button type="button" class="obs-btn sm obs-exit-focus">Exit Focus</button>
                        </div>
                    </div>

                    <div class="obs-body">
                        <section class="obs-chat-pane">
                            <div class="obs-chat-scroll" id="ai-bom-chat-area">
                                <div class="obs-welcome"></div>
                                <div class="obs-activity-card" id="ai-bom-loading" aria-live="polite">
                                    <div class="obs-activity-orb">${OBS_ICONS.spark}</div>
                                    <div class="obs-activity-info">
                                        <div class="obs-activity-stage ai-bom-stage" role="status">Preparing…</div>
                                        <div class="obs-activity-sub">
                                            <span class="ai-bom-elapsed">0.0 s</span>
                                            <span>·</span>
                                            <span>Live ERP-grounded processing</span>
                                        </div>
                                    </div>
                                    <button type="button" class="obs-btn sm ai-bom-stop">${OBS_ICONS.stop} Cancel</button>
                                </div>
                            </div>
                            <button type="button" class="obs-jump-latest">↓ Jump to latest</button>
                            <div class="obs-composer-wrap">
                                <div class="obs-composer">
                                    <div class="obs-composer-row">
                                        <textarea class="obs-input" id="ai-bom-input" placeholder="Describe what you want to manufacture..." rows="1"></textarea>
                                        <button type="button" class="obs-send-btn" id="ai-bom-send" title="Send (Enter)">${OBS_ICONS.send}</button>
                                    </div>
                                    <div class="obs-composer-foot">
                                        <div class="obs-composer-meta">
                                            <span class="obs-model-pill" title="Active AI Model">Checking model…</span>
                                            <span class="obs-composer-ctx"></span>
                                        </div>
                                        <div class="obs-composer-tools">
                                            <button type="button" class="obs-mini-btn obs-quick-trigger">${OBS_ICONS.spark} Studios</button>
                                            <button type="button" class="obs-mini-btn obs-mem-trigger">${OBS_ICONS.memory} Memory</button>
                                            <div class="obs-quick-menu"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <aside class="obs-canvas-pane">
                            <div class="obs-canvas-scroll"></div>
                        </aside>

                        <aside class="obs-drawer obs-drawer-memory" aria-label="Manufacturing Memory"></aside>
                        <aside class="obs-drawer obs-drawer-history" aria-label="Snapshot History"></aside>
                    </div>
                </div>
            `;
            this.$panel = $(html).appendTo("body");
            this.$chat_scroll = this.$panel.find("#ai-bom-chat-area");
            this.$canvas_scroll = this.$panel.find(".obs-canvas-scroll");
            this.$input = this.$panel.find("#ai-bom-input");
            obsidian.ai_bom.current_instance = this;

            this.render_welcome();
            this.render_quick_menu();
            this.render_canvas_placeholder();
            this.bind_events();
        }

        bind_events() {
            const $p = this.$panel;
            $p.find(".obs-btn-close").on("click", () => this.toggle());
            $p.find(".obs-btn-new").on("click", () => this.new_conversation());
            $p.find(".obs-btn-memory, .obs-mem-trigger").on("click", () => this.toggle_drawer("memory"));
            $p.find(".obs-btn-history").on("click", () => this.toggle_drawer("history"));
            $p.find(".obs-mode-btn").on("click", (e) => this.set_mode($(e.currentTarget).data("mode")));
            $p.find(".obs-exit-focus").on("click", () => this.set_mode("expanded"));
            this.$backdrop.on("click", () => { if (this.mode !== "compact") this.set_mode("compact"); });

            $p.find(".obs-ctx-expand").on("click", () => {
                this.context_expanded = !this.context_expanded;
                $p.find(".obs-ctx-expand").toggleClass("open", this.context_expanded);
                $p.find(".obs-context-details").toggleClass("open", this.context_expanded);
            });

            $p.find(".obs-quick-trigger").on("click", (e) => {
                e.stopPropagation();
                $p.find(".obs-quick-menu").toggleClass("open");
            });
            $p.on("click", (e) => {
                if (!$(e.target).closest(".obs-composer-tools").length) {
                    $p.find(".obs-quick-menu").removeClass("open");
                }
            });

            $p.find(".ai-bom-stop").on("click", () => this.stop_waiting(true));
            $p.find("#ai-bom-send").on("click", () => {
                if (this.sending) this.stop_waiting(true);
                else this.send_message();
            });
            this.$input.on("keydown", (e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    if (!this.sending) this.send_message();
                }
            });
            this.$input.on("input", () => this.auto_resize_input());

            this.$chat_scroll.on("scroll", () => {
                const el = this.$chat_scroll[0];
                const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 90;
                $p.find(".obs-jump-latest").toggleClass("visible", !nearBottom && this.messages.length > 0);
            });
            $p.find(".obs-jump-latest").on("click", () => this.scroll_to_bottom(true));

            this.on_progress = ({ id, stage }) => {
                if (this.sending !== id.replace(/-/g, "")) return;
                this.$panel?.find(".ai-bom-stage").text(__(stage));
                if (stage === "Ready") this.wake_job?.();
            };
            frappe.realtime.on("ai_bom_progress", this.on_progress);
        }

        auto_resize_input() {
            const el = this.$input[0];
            if (!el) return;
            el.style.height = "auto";
            el.style.height = Math.min(el.scrollHeight, 150) + "px";
        }

        focus_input() {
            setTimeout(() => this.$input?.focus(), 80);
        }

        get_shoe_size() {
            const attrs = this.context?.current_item?.attributes || [];
            const match = attrs.find(a => a.attribute === "Shoe Size" || a.attribute === "Size");
            return match?.attribute_value || null;
        }

        update_context_display() {
            if (!this.context || !this.$panel) return;
            const ctx = this.context;
            const bom = ctx.current_bom || {};
            const item = ctx.current_item;
            const size = this.get_shoe_size();
            const ref = ctx.reference_boms?.[0]?.name;
            const statusText = !bom.name ? __("Unsaved") : (bom.docstatus === 1 ? __("Submitted") : __("Draft"));
            const statusClass = !bom.name ? "status-unsaved" : (bom.docstatus === 1 ? "status-submitted" : "status-draft");

            const pills = [
                `<span class="obs-ctx-pill ${statusClass}"><strong>${esc(statusText)}</strong></span>`,
                `<span class="obs-ctx-pill">Item: <strong>${esc(item?.item_code || bom.item || __("Not set"))}</strong></span>`,
                `<span class="obs-ctx-pill">BOM: <strong>${esc(bom.name || __("New"))}</strong></span>`,
                size ? `<span class="obs-ctx-pill">Size: <strong>${esc(size)}</strong></span>` : "",
                ref ? `<span class="obs-ctx-pill">Ref: <strong>${esc(ref)}</strong></span>` : "",
                `<span class="obs-ctx-pill">Materials: <strong>${(bom.items || []).length}</strong></span>`,
                `<span class="obs-ctx-pill">Mat Cost: <strong>${fmt_curr(bom.raw_material_cost || 0, ctx.company)}</strong></span>`,
                `<span class="obs-ctx-pill">Ops: <strong>${(bom.operations || []).length}</strong></span>`,
            ].filter(Boolean).join("");

            this.$panel.find("#ai-bom-context-bar").html(pills);

            const details = `
                <div class="obs-ctx-kv"><span>${__("Finished Item")}</span><strong>${esc(item?.item_name || item?.item_code || "—")}</strong></div>
                <div class="obs-ctx-kv"><span>${__("Batch Qty")}</span><strong>${flt(bom.quantity || 1)} ${esc(bom.uom || "")}</strong></div>
                <div class="obs-ctx-kv"><span>${__("Operating Cost")}</span><strong>${fmt_curr(bom.operating_cost || 0, ctx.company)}</strong></div>
                <div class="obs-ctx-kv"><span>${__("Total BOM Cost")}</span><strong>${fmt_curr(bom.total_cost || 0, ctx.company)}</strong></div>
                <div class="obs-ctx-kv"><span>${__("Approved References")}</span><strong>${ctx.reference_boms?.length || 0}</strong></div>
                <div class="obs-ctx-kv"><span>${__("Size Rules")}</span><strong>${ctx.size_rules?.length || 0}</strong></div>
                <div class="obs-ctx-kv"><span>${__("Company")}</span><strong>${esc(ctx.company || "—")}</strong></div>
            `;
            this.$panel.find(".obs-context-details").html(details);

            const compCtx = `${item?.item_code || __("No item")} · ${statusText}`;
            this.$panel.find(".obs-composer-ctx").text(compCtx);
            this.update_focus_kpis();
            if (!this.current_simulation && this.mode !== "compact") this.render_canvas_placeholder();
        }

        update_focus_kpis() {
            if (!this.$panel || !this.context) return;
            const bom = this.context.current_bom || {};
            const ctx = this.context;
            this.$panel.find(".obs-focus-kpis").html(`
                <div class="obs-focus-kpi"><span>Item</span><strong>${esc(bom.item || "—")}</strong></div>
                <div class="obs-focus-kpi"><span>Materials</span><strong>${(bom.items || []).length}</strong></div>
                <div class="obs-focus-kpi"><span>Material Cost</span><strong>${fmt_curr(bom.raw_material_cost || 0, ctx.company)}</strong></div>
                <div class="obs-focus-kpi"><span>Total Cost</span><strong>${fmt_curr(bom.total_cost || 0, ctx.company)}</strong></div>
            `);
        }

        // ----- Welcome Experience -----
        render_welcome() {
            const $w = this.$panel.find(".obs-welcome");
            if (this.messages.length > 0) {
                $w.hide();
                return;
            }
            $w.html(`
                <div class="obs-orb-wrap">
                    <div class="obs-orb-ring"></div>
                    <div class="obs-orb-core">${OBS_ICONS.orb}</div>
                </div>
                <div>
                    <div class="obs-welcome-kicker">OBSIDION AI · Imagine. Design. Simulate. Manufacture.</div>
                    <h2 class="obs-welcome-title">${__("What shall we manufacture today?")}</h2>
                </div>
                <p class="obs-welcome-desc">${__("Configure size-accurate BOMs, inspect live warehouse stock, optimize material costs, and simulate footwear assembly grounded in your ERPNext data.")}</p>
                <div class="obs-welcome-ctx-chip"></div>
                <div class="obs-welcome-grid">
                    <button type="button" class="obs-action-card" data-action="generate_bom" data-tone="violet">
                        <span class="obs-action-card-icon">${OBS_ICONS.bom}</span>
                        <span class="obs-action-card-title">${__("Design a BOM")}</span>
                        <span class="obs-action-card-sub">${__("Build from an approved reference with size-matched components.")}</span>
                    </button>
                    <button type="button" class="obs-action-card" data-action="calculate" data-tone="blue">
                        <span class="obs-action-card-icon">${OBS_ICONS.cutting}</span>
                        <span class="obs-action-card-title">${__("Material Studio")}</span>
                        <span class="obs-action-card-sub">${__("Calculate cut piece area, allowance & batch sheets.")}</span>
                    </button>
                    <button type="button" class="obs-action-card" data-action="simulate" data-tone="green">
                        <span class="obs-action-card-icon">${OBS_ICONS.twin}</span>
                        <span class="obs-action-card-title">${__("Simulate Production")}</span>
                        <span class="obs-action-card-sub">${__("Run live warehouse Digital Twin & shortage checks.")}</span>
                    </button>
                    <button type="button" class="obs-action-card" data-action="optimize_cost" data-tone="amber">
                        <span class="obs-action-card-icon">${OBS_ICONS.cost}</span>
                        <span class="obs-action-card-title">${__("Optimize Manufacturing")}</span>
                        <span class="obs-action-card-sub">${__("Compare Economy, Premium & Target cost alternatives.")}</span>
                    </button>
                </div>
                <div class="obs-welcome-chips">
                    <button type="button" class="obs-chip-btn" data-action="size_grade">${OBS_ICONS.grading} ${__("Size Grading")}</button>
                    <button type="button" class="obs-chip-btn" data-action="visual_assembly">${OBS_ICONS.assembly} ${__("Virtual Assembly")}</button>
                    <button type="button" class="obs-chip-btn" data-action="production_flow">${OBS_ICONS.flow} ${__("Production Flow")}</button>
                    <button type="button" class="obs-chip-btn" data-action="memory">${OBS_ICONS.memory} ${__("Manufacturing Memory")}</button>
                    <button type="button" class="obs-chip-btn" data-action="compare_boms">${OBS_ICONS.whatif} ${__("BOM Comparison")}</button>
                </div>
            `).show();

            $w.find("[data-action]").on("click", (e) => {
                const action = $(e.currentTarget).data("action");
                this.handle_quick_action(action);
            });
            this.render_welcome_context();
        }

        render_welcome_context() {
            if (!this.$panel) return;
            const $chip = this.$panel.find(".obs-welcome-ctx-chip");
            if (!$chip.length) return;
            if (!this.context) {
                $chip.text(__("Loading live BOM context…"));
                return;
            }
            const bom = this.context.current_bom || {};
            const size = this.get_shoe_size();
            const parts = [
                bom.item ? `${__("Item")}: ${bom.item}` : __("No Item selected"),
                bom.name ? bom.name : __("Unsaved Draft"),
                size ? `${__("Size")} ${size}` : null,
                `${(bom.items || []).length} ${__("materials")}`,
            ].filter(Boolean);
            $chip.text(parts.join(" · "));
        }

        render_quick_menu() {
            const items = [
                { action: "generate_bom", label: __("Design / Generate BOM"), icon: OBS_ICONS.bom },
                { action: "visual_assembly", label: __("Virtual Shoe Assembly"), icon: OBS_ICONS.assembly },
                { action: "calculate", label: __("Material Cutting Studio"), icon: OBS_ICONS.cutting },
                { action: "simulate", label: __("Manufacturing Digital Twin"), icon: OBS_ICONS.twin },
                { action: "optimize_cost", label: __("Cost Optimization Studio"), icon: OBS_ICONS.cost },
                { action: "size_grade", label: __("Size Grading Studio"), icon: OBS_ICONS.grading },
                { action: "production_flow", label: __("Virtual Production Flow"), icon: OBS_ICONS.flow },
                { action: "what_if", label: __("What-If Simulator"), icon: OBS_ICONS.whatif },
                { action: "compare_boms", label: __("Compare with Reference"), icon: OBS_ICONS.bom },
            ];
            const $menu = this.$panel.find(".obs-quick-menu");
            $menu.html(items.map(i => `<button type="button" class="obs-quick-menu-item" data-action="${i.action}">${i.icon}<span>${i.label}</span></button>`).join(""));
            $menu.find(".obs-quick-menu-item").on("click", (e) => {
                $menu.removeClass("open");
                this.handle_quick_action($(e.currentTarget).data("action"));
            });
        }

        async handle_quick_action(action) {
            if (this.sending) return;
            if (action === "memory") {
                this.toggle_drawer("memory");
                return;
            }
            const simMap = {
                simulate: "digital_twin",
                visual_assembly: "virtual_assembly",
                calculate: "material_cutting",
                optimize_cost: "cost_optimization",
                size_grade: "size_grading",
                production_flow: "production_flow",
                what_if: "what_if",
            };
            if (simMap[action]) {
                await this.load_context();
                if (!this.is_open || !this.context) return;
                this.$panel.find(".obs-welcome").hide();
                const params = action === "size_grade" ? { target_sizes: ["7", "8", "9", "10"] } : {};
                return this.render_simulation(simMap[action], params, {});
            }
            const prompts = {
                generate_bom: "Create a BOM for the current item using the approved reference BOM. Adjust materials for the target size.",
                compare_boms: "Compare the current BOM with another approved BOM and show differences.",
            };
            if (action === "compare_boms" && this.context?.current_bom?.items?.length && this.context?.reference_boms?.length) {
                const refName = this.context.reference_boms[0].name;
                this.$panel.find(".obs-welcome").hide();
                this.add_message(`Compare current BOM with approved reference ${refName}.`, "user");
                const r = await frappe.call("obsidian.ai_bom.get_copilot_context", { bom_name: refName });
                if (r.message?.current_bom) {
                    this.add_message(`Comparing current BOM against approved reference **${refName}**.`, "assistant");
                    this.render_bom_diff({ item_code: this.context.current_bom.item, reference_bom: refName, items: r.message.current_bom.items }, __("BOM Comparison vs ") + refName);
                    return;
                }
            }
            this.send_message(prompts[action] || action);
        }

        // ----- Messaging & AI Activity -----
        async send_message(prompt) {
            const text = (prompt || this.$input.val()).trim();
            if (!text || this.sending) return;
            this.last_user_prompt = text;

            const id = this.sending = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, "0")).join("");
            const started = performance.now();
            const elapsed = () => `${((performance.now() - started) / 1000).toFixed(1)} s`;

            this.$panel.find(".obs-welcome").hide();
            this.$panel.find(".ai-bom-stage").text(__("Retrieving BOM information"));
            this.$panel.find(".ai-bom-elapsed").text(elapsed());
            this.clock = setInterval(() => this.$panel?.find(".ai-bom-elapsed").text(elapsed()), 200);
            const key = JSON.stringify(this.context_args());

            if (!prompt) this.$input.val("").css("height", "auto");
            this.add_message(text, "user");
            this.set_loading(true);

            try {
                await this.load_context();
                if (!this.current(key) || !this.context || this.sending !== id) return;
                this.$panel.find(".ai-bom-stage").text(__("Processing request"));
                const past = this.messages.slice(0, -1);
                const constraints = past.slice(0, -6).filter(m => m.role === "user" &&
                    /approved|must|never|only|without|unchanged|constraint/i.test(m.content)).slice(-5);

                const response = await frappe.call("obsidian.ai_bom.send_message", {
                    message: text,
                    request_id: id,
                    conversation_history: [...constraints, ...past.slice(-6)],
                    ...this.context_args(),
                });

                let result = response.message;
                while (result.pending && this.current(key) && this.sending === id) {
                    if (performance.now() - started > 305000) throw new Error("Request expired");
                    await new Promise(resolve => {
                        this.wake_job = resolve;
                        this.job_timer = setTimeout(resolve, 5000);
                    });
                    clearTimeout(this.job_timer);
                    this.wake_job = null;
                    if (this.sending !== id || !this.current(key)) return;
                    result = (await frappe.call("obsidian.ai_bom.get_chat_result", { request_id: id })).message;
                }
                if (this.current(key) && this.sending === id) {
                    this.handle_ai_response(result, elapsed());
                }
            } catch (e) {
                if (this.sending === id && this.current(key)) {
                    this.add_message(__("Failed to get AI response. Please verify connectivity and try again."), "assistant", { is_error: true, retryable: true });
                }
            } finally {
                if (this.sending === id) this.stop_waiting(false);
            }
        }

        stop_waiting(notify) {
            this.sending = null;
            this.wake_job?.();
            clearTimeout(this.job_timer);
            clearInterval(this.clock);
            this.set_loading(false);
            if (notify) {
                this.add_message(__("Request cancelled by user. Any in-flight server reply will be ignored."), "assistant", { is_error: false });
            }
        }

        set_loading(loading) {
            if (!this.$panel) return;
            this.$panel.find("#ai-bom-loading").toggleClass("active", Boolean(loading));
            const $send = this.$panel.find("#ai-bom-send");
            $send.toggleClass("stop-mode", Boolean(loading))
                .attr("title", loading ? __("Stop waiting") : __("Send (Enter)"))
                .html(loading ? OBS_ICONS.stop : OBS_ICONS.send);
            if (loading) this.scroll_to_bottom(true);
        }

        add_message(content, role, opts = {}) {
            this.$panel.find(".obs-welcome").hide();
            const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
            const $loading = this.$panel.find("#ai-bom-loading");
            const hasMemory = role === "assistant" && !opts.is_error && (this.memory_items || []).some(m => m.is_active);

            let $msg;
            if (role === "user") {
                $msg = $(`
                    <div class="obs-msg user">
                        <div class="obs-msg-user-bubble">${esc(content)}</div>
                        <div class="obs-msg-meta"><span>${time}</span></div>
                    </div>
                `);
            } else {
                const actions = [];
                actions.push(`<button type="button" class="obs-msg-act-btn obs-act-copy" title="Copy response">${OBS_ICONS.copy} ${__("Copy")}</button>`);
                if (opts.retryable || opts.is_error) {
                    actions.push(`<button type="button" class="obs-msg-act-btn obs-act-retry">${OBS_ICONS.retry} ${__("Retry")}</button>`);
                }
                if (opts.proposal) {
                    actions.push(`<button type="button" class="obs-msg-act-btn obs-act-view-prop">${OBS_ICONS.bom} ${__("View Proposal")}</button>`);
                }
                if (opts.sim_type) {
                    actions.push(`<button type="button" class="obs-msg-act-btn obs-act-view-sim">${OBS_ICONS.spark} ${__("Focus Studio")}</button>`);
                }
                if (this.snapshots.length > 0 && (opts.has_diff || opts.applied)) {
                    actions.push(`<button type="button" class="obs-msg-act-btn obs-act-undo">${OBS_ICONS.undo} ${__("Undo")}</button>`);
                }
                $msg = $(`
                    <div class="obs-msg assistant ${opts.is_error ? "is-error" : ""}">
                        <div class="obs-msg-assistant-row">
                            <div class="obs-msg-ai-icon">${OBS_ICONS.orb}</div>
                            <div class="obs-msg-assistant-body">
                                <div class="obs-msg-md">${render_markdown(content)}</div>
                                <div class="obs-msg-meta">
                                    <span>${time}${opts.elapsed ? ` · ${esc(opts.elapsed)}` : ""}</span>
                                    ${hasMemory ? `<span class="obs-mem-pill" title="Approved manufacturing memory active in context">${OBS_ICONS.memory} ${__("Memory Aware")}</span>` : ""}
                                    <div class="obs-msg-actions">${actions.join("")}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                `);

                $msg.find(".obs-act-copy").on("click", (e) => {
                    navigator.clipboard?.writeText(content);
                    const $b = $(e.currentTarget);
                    $b.html(`${OBS_ICONS.check} ${__("Copied")}`);
                    setTimeout(() => $b.html(`${OBS_ICONS.copy} ${__("Copy")}`), 1400);
                });
                $msg.find(".obs-act-retry").on("click", () => {
                    if (this.last_user_prompt) this.send_message(this.last_user_prompt);
                });
                $msg.find(".obs-act-view-prop").on("click", () => {
                    this.$panel.find(".obs-proposal-card").last()[0]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                });
                $msg.find(".obs-act-view-sim").on("click", () => {
                    if (this.mode === "compact") this.set_mode("expanded");
                    this.$sim_node?.[0]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                });
                $msg.find(".obs-act-undo").on("click", () => this.undo_last_snapshot());
            }

            $msg.insertBefore($loading);
            this.messages.push({ role, content });
            this.scroll_to_bottom(role === "user");
            return $msg;
        }

        scroll_to_bottom(force = false) {
            const el = this.$chat_scroll?.[0];
            if (!el) return;
            const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 140;
            if (force || nearBottom) {
                el.scrollTop = el.scrollHeight;
                this.$panel.find(".obs-jump-latest").removeClass("visible");
            }
        }

        handle_ai_response(response, elapsed) {
            if (response.error) {
                this.add_message("AI Error: " + response.error, "assistant", { is_error: true, retryable: true, elapsed });
                return;
            }
            const action = response.action;
            const params = response.parameters || {};
            const sim_type = response.simulation_type;

            this.add_message(response.message, "assistant", {
                elapsed,
                proposal: Boolean(response.bom_proposal),
                sim_type,
                has_diff: action === "edit_bom",
            });

            if (action === "clarify" && response.clarification) {
                this.render_clarification(response.clarification);
            } else if (action === "generate_bom" && response.bom_proposal) {
                this.render_bom_proposal(response.bom_proposal, response);
            } else if (action === "edit_bom" && response.bom_proposal) {
                this.render_bom_diff(response.bom_proposal);
            } else if (sim_type) {
                this.render_simulation(sim_type, params, response);
            } else if (action === "memory_store" || action === "memory_recall") {
                this.open_drawer("memory");
            } else if (action === "snapshot" || action === "undo") {
                this.handle_snapshot_action(response);
            }
        }

        insert_chat_card($card) {
            $card.insertBefore(this.$panel.find("#ai-bom-loading"));
            this.scroll_to_bottom();
        }

        // ----- Clarification Form -----
        render_clarification(clarification) {
            const fieldsHtml = (clarification.fields || []).map(field => {
                const type = field.type || "text";
                let input = "";
                if (type === "select" && field.options?.length) {
                    input = `<select class="obs-field" data-field="${esc(field.key)}">
                        <option value="">${__("Select…")}</option>
                        ${field.options.map(o => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join("")}
                    </select>`;
                } else if (type === "link" && field.options?.length) {
                    input = `<input type="text" class="obs-field awesomplete" data-field="${esc(field.key)}" data-options='${esc(JSON.stringify(field.options.map(o => o.value)))}'>`;
                } else if (type === "number") {
                    input = `<input type="number" class="obs-field" data-field="${esc(field.key)}" step="${esc(field.step || "any")}" placeholder="${esc(field.placeholder || "")}">`;
                } else {
                    input = `<input type="text" class="obs-field" data-field="${esc(field.key)}" placeholder="${esc(field.placeholder || "")}">`;
                }
                return `<div style="display:flex;flex-direction:column;gap:4px;">
                    <label style="font-size:11px;font-weight:600;color:var(--obs-text-2);margin:0;">${esc(field.label)}</label>
                    ${input}
                </div>`;
            }).join("");

            const $card = $(`
                <div class="obs-card obs-clarify-card">
                    <div class="obs-card-head">
                        <div class="obs-card-title"><span class="obs-card-icon violet">${OBS_ICONS.spark}</span>${__("Input Required")}</div>
                    </div>
                    <div class="obs-card-body">
                        <p style="font-size:12px;color:var(--obs-text-2);margin:0 0 10px;">${esc(clarification.question || __("Please provide the missing parameters:"))}</p>
                        <div style="display:flex;flex-direction:column;gap:9px;">${fieldsHtml}</div>
                        <div class="obs-action-bar">
                            <button type="button" class="obs-btn primary sm obs-clarify-submit">${__("Continue")}</button>
                            <button type="button" class="obs-btn sm obs-clarify-cancel">${__("Dismiss")}</button>
                        </div>
                    </div>
                </div>
            `);
            $card.find(".obs-clarify-submit").on("click", () => {
                const values = {};
                $card.find("[data-field]").each((_, el) => { values[$(el).data("field")] = $(el).val(); });
                $card.remove();
                this.send_message(`Clarification provided: ${JSON.stringify(values)}`);
            });
            $card.find(".obs-clarify-cancel").on("click", () => $card.remove());
            this.insert_chat_card($card);
        }

        // ----- Smart Final Result Card + Proposal + Visual Diff Viewer -----
        render_bom_proposal(proposal) {
            this.pending_proposal = proposal;
            const items = proposal.items || [];
            const ops = proposal.operations || [];
            const matCost = items.reduce((s, r) => s + flt(r.amount || flt(r.qty) * flt(r.rate)), 0);
            const opCost = ops.reduce((s, o) => s + flt(o.operating_cost), 0);
            const totalCost = matCost + opCost;
            const company = proposal.company || this.context?.company;

            const $card = $(`
                <div class="obs-card obs-proposal-card">
                    <div class="obs-card-head">
                        <div class="obs-card-title">
                            <span class="obs-card-icon green">${OBS_ICONS.bom}</span>
                            <span>${__("BOM Proposal Ready")}</span>
                        </div>
                        <span class="obs-pill ${proposal.validated ? "green" : "amber"}">${proposal.validated ? __("Validated") : __("Preview")}</span>
                    </div>
                    <div class="obs-card-body">
                        <div class="obs-kpi-grid" style="margin-top:0;margin-bottom:10px;">
                            <div class="obs-kpi"><div class="obs-kpi-label">${__("Finished Item")}</div><div class="obs-kpi-val" style="font-size:12px;">${esc(proposal.item_code || "—")}</div></div>
                            <div class="obs-kpi"><div class="obs-kpi-label">${__("Materials / Ops")}</div><div class="obs-kpi-val">${items.length} / ${ops.length}</div></div>
                            <div class="obs-kpi"><div class="obs-kpi-label">${__("Estimated Cost")}</div><div class="obs-kpi-val">${fmt_curr(totalCost, company)}</div></div>
                        </div>
                        ${proposal.reference_bom ? `<div style="font-size:11px;color:var(--obs-muted);margin-bottom:8px;">${__("Reference BOM")}: <span class="obs-mono">${esc(proposal.reference_bom)}</span></div>` : ""}
                        <div class="obs-proposal-preview" style="display:none;max-height:260px;overflow:auto;border:1px solid var(--obs-border);border-radius:8px;margin-bottom:8px;">
                            ${this.build_simple_material_table(items, company)}
                        </div>
                        <div class="obs-action-bar">
                            <button type="button" class="obs-btn sm obs-prop-toggle">${__("Preview Materials")}</button>
                            <button type="button" class="obs-btn sm obs-prop-compare">${__("Compare Changes")}</button>
                            <button type="button" class="obs-btn sm obs-prop-sim">${__("Open Assembly")}</button>
                            ${!this.frm.doc.docstatus ? `<button type="button" class="obs-btn primary sm obs-prop-apply">${__("Apply to Current BOM")}</button>` : ""}
                            <button type="button" class="obs-btn success sm obs-prop-create">${__("Create Draft BOM")}</button>
                            <button type="button" class="obs-btn sm obs-prop-discard">${__("Discard")}</button>
                        </div>
                    </div>
                </div>
            `);

            $card.find(".obs-prop-toggle").on("click", (e) => {
                const $pv = $card.find(".obs-proposal-preview").slideToggle(160);
                $(e.currentTarget).text($pv.is(":visible") ? __("Preview Materials") : __("Hide Materials"));
            });
            $card.find(".obs-prop-compare").on("click", () => this.render_bom_diff(proposal, __("Proposal vs Current BOM")));
            $card.find(".obs-prop-sim").on("click", () => this.render_simulation("virtual_assembly", {}, {}));
            $card.find(".obs-prop-apply").on("click", () => this.apply_bom_proposal(proposal));
            $card.find(".obs-prop-create").on("click", () => this.create_new_bom(proposal, $card));
            $card.find(".obs-prop-discard").on("click", () => $card.remove());

            this.insert_chat_card($card);
        }

        build_simple_material_table(items, company) {
            const rows = items.map(item => `
                <tr>
                    <td class="mono">${esc(item.item_code)}</td>
                    <td>${esc(item.item_name || "")}</td>
                    <td class="mono">${flt(item.qty || item.calculated_quantity || 0)} ${esc(item.uom || "")}</td>
                    <td class="mono">${fmt_curr(item.rate || 0, company)}</td>
                    <td class="mono">${fmt_curr(flt(item.qty || item.calculated_quantity || 0) * flt(item.rate || 0), company)}</td>
                </tr>
            `).join("");
            return `<table class="obs-table"><thead><tr><th>Item</th><th>Name</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table>`;
        }

        compute_bom_diff(current, proposed) {
            const diff = [];
            const curMap = {};
            current.forEach((item, idx) => { curMap[item.item_code] = { ...item, _idx: idx }; });
            proposed.forEach((item, idx) => {
                const ex = curMap[item.item_code];
                if (!ex) {
                    diff.push({ ...item, _diff: "added", _proposed_idx: idx, _selected: true });
                } else {
                    const qtyChanged = Math.abs(flt(ex.qty) - flt(item.qty)) > 1e-6;
                    const rateChanged = Math.abs(flt(ex.rate) - flt(item.rate)) > 1e-6;
                    diff.push({
                        ...item,
                        _diff: (qtyChanged || rateChanged) ? "modified" : "unchanged",
                        _old_qty: ex.qty,
                        _old_rate: ex.rate,
                        _current_idx: ex._idx,
                        _proposed_idx: idx,
                        _selected: qtyChanged || rateChanged,
                    });
                    delete curMap[item.item_code];
                }
            });
            Object.values(curMap).forEach(item => {
                diff.push({ ...item, _diff: "removed", _current_idx: item._idx, _selected: true });
            });
            return diff;
        }

        render_bom_diff(proposal, title = __("BOM Changes Diff")) {
            const currentItems = this.context?.current_bom?.items || [];
            const proposedItems = proposal.items || [];
            const diff = this.compute_bom_diff(currentItems, proposedItems);
            this.current_diff = diff;

            const added = diff.filter(d => d._diff === "added").length;
            const removed = diff.filter(d => d._diff === "removed").length;
            const modified = diff.filter(d => d._diff === "modified").length;
            const curCost = currentItems.reduce((s, r) => s + flt(r.qty) * flt(r.rate), 0);
            const propCost = proposedItems.reduce((s, r) => s + flt(r.qty) * flt(r.rate), 0);
            const deltaCost = propCost - curCost;
            const company = this.context?.company;

            let viewMode = "all"; // all | changes | side
            const $card = $(`
                <div class="obs-card obs-diff-card">
                    <div class="obs-card-head">
                        <div class="obs-card-title"><span class="obs-card-icon violet">${OBS_ICONS.bom}</span><span>${esc(title)}</span></div>
                        <div class="obs-card-head-right">
                            ${added ? `<span class="obs-pill green">+${added} Added</span>` : ""}
                            ${modified ? `<span class="obs-pill amber">~${modified} Modified</span>` : ""}
                            ${removed ? `<span class="obs-pill red">-${removed} Removed</span>` : ""}
                            <span class="obs-pill ${deltaCost <= 0 ? "green" : "amber"}">${deltaCost >= 0 ? "+" : ""}${fmt_curr(deltaCost, company)}</span>
                        </div>
                    </div>
                    <div class="obs-card-body">
                        <div class="obs-diff-toolbar">
                            <div class="obs-seg">
                                <button type="button" class="active" data-view="all">${__("Full BOM")}</button>
                                <button type="button" data-view="changes">${__("Changes Only")}</button>
                                <button type="button" data-view="side">${__("Side-by-Side")}</button>
                            </div>
                            <span style="font-size:11px;color:var(--obs-muted);">${__("Select rows to apply selectively")}</span>
                        </div>
                        <div class="obs-diff-table-host" style="overflow-x:auto;max-height:300px;overflow-y:auto;border:1px solid var(--obs-border);border-radius:8px;"></div>
                        <div class="obs-action-bar">
                            ${this.frm.doc.docstatus
                                ? `<button type="button" class="obs-btn primary sm obs-diff-draft">${__("Create Separate Draft BOM")}</button>`
                                : `<button type="button" class="obs-btn primary sm obs-diff-apply-all">${__("Apply All Changes")}</button>
                                   <button type="button" class="obs-btn sm obs-diff-apply-sel">${__("Apply Selected")}</button>
                                   ${this.snapshots.length ? `<button type="button" class="obs-btn sm obs-diff-undo">${OBS_ICONS.undo} ${__("Undo Last")}</button>` : ""}`
                            }
                            <button type="button" class="obs-btn sm obs-diff-discard">${__("Discard")}</button>
                        </div>
                    </div>
                </div>
            `);

            const paint = () => {
                const $host = $card.find(".obs-diff-table-host");
                const list = viewMode === "changes" ? diff.filter(d => d._diff !== "unchanged") : diff;
                if (!list.length) {
                    $host.html(`<div style="padding:18px;text-align:center;font-size:12px;color:var(--obs-muted);">${__("No differences found between current BOM and proposal.")}</div>`);
                    return;
                }
                if (viewMode === "side") {
                    const rows = list.map(d => `
                        <tr class="diff-${d._diff}">
                            <td><span class="obs-pill ${d._diff === "added" ? "green" : d._diff === "removed" ? "red" : d._diff === "modified" ? "amber" : ""}">${esc(d._diff.toUpperCase())}</span></td>
                            <td class="mono">${esc(d.item_code)}</td>
                            <td class="mono">${d._diff === "added" ? "—" : `${flt(d._old_qty ?? d.qty)} ${esc(d.uom || "")}`}</td>
                            <td class="mono">${d._diff === "removed" ? "—" : `${flt(d.qty)} ${esc(d.uom || "")}`}</td>
                            <td class="mono">${d._diff === "added" ? "—" : fmt_curr(flt(d._old_qty ?? d.qty) * flt(d._old_rate ?? d.rate), company)}</td>
                            <td class="mono">${d._diff === "removed" ? "—" : fmt_curr(flt(d.qty) * flt(d.rate), company)}</td>
                        </tr>
                    `).join("");
                    $host.html(`<table class="obs-table"><thead><tr><th>Status</th><th>Item</th><th>Current Qty</th><th>Proposed Qty</th><th>Current Amt</th><th>Proposed Amt</th></tr></thead><tbody>${rows}</tbody></table>`);
                    return;
                }

                const rows = list.map((d, i) => {
                    const origIdx = diff.indexOf(d);
                    const changed = d._diff !== "unchanged";
                    const qtyCell = d._diff === "modified" && d._old_qty !== undefined
                        ? `<del style="color:var(--obs-muted);margin-right:4px;">${flt(d._old_qty)}</del><strong>${flt(d.qty)}</strong> ${esc(d.uom || "")}`
                        : `${flt(d.qty)} ${esc(d.uom || "")}`;
                    return `
                        <tr class="diff-${d._diff}" data-diff-idx="${origIdx}">
                            <td>${changed ? `<input type="checkbox" class="obs-diff-chk" ${d._selected ? "checked" : ""}>` : ""}</td>
                            <td><span class="obs-pill ${d._diff === "added" ? "green" : d._diff === "removed" ? "red" : d._diff === "modified" ? "amber" : ""}">${esc(d._diff.toUpperCase())}</span></td>
                            <td class="mono">${esc(d.item_code)}<div style="font-size:10px;color:var(--obs-muted);font-family:inherit;">${esc(d.item_name || "")}</div></td>
                            <td class="mono">${qtyCell}</td>
                            <td class="mono">${fmt_curr(flt(d.qty) * flt(d.rate), company)}</td>
                            <td>${changed ? `<button type="button" class="obs-btn sm obs-diff-revert" title="Exclude row">${OBS_ICONS.undo}</button>` : ""}</td>
                        </tr>
                    `;
                }).join("");
                $host.html(`<table class="obs-table"><thead><tr><th style="width:28px;"></th><th>Change</th><th>Material</th><th>Quantity</th><th>Amount</th><th style="width:36px;"></th></tr></thead><tbody>${rows}</tbody></table>`);

                $host.find(".obs-diff-chk").on("change", (e) => {
                    const idx = Number($(e.currentTarget).closest("tr").data("diff-idx"));
                    diff[idx]._selected = e.currentTarget.checked;
                });
                $host.find(".obs-diff-revert").on("click", (e) => {
                    const idx = Number($(e.currentTarget).closest("tr").data("diff-idx"));
                    diff[idx]._diff = "unchanged";
                    diff[idx]._selected = false;
                    paint();
                });
            };

            paint();
            $card.find(".obs-seg button").on("click", (e) => {
                $card.find(".obs-seg button").removeClass("active");
                $(e.currentTarget).addClass("active");
                viewMode = $(e.currentTarget).data("view");
                paint();
            });
            $card.find(".obs-diff-apply-all").on("click", () => this.apply_bom_diff(diff, true));
            $card.find(".obs-diff-apply-sel").on("click", () => this.apply_bom_diff(diff, false));
            $card.find(".obs-diff-undo").on("click", () => this.undo_last_snapshot());
            $card.find(".obs-diff-draft").on("click", () => this.create_new_bom(proposal, $card));
            $card.find(".obs-diff-discard").on("click", () => $card.remove());

            this.insert_chat_card($card);
        }

        remember_rows() {
            const { quantity, with_operations, items, operations } = this.frm.doc;
            this.snapshots.push({
                ts: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
                quantity,
                with_operations,
                items: JSON.parse(JSON.stringify(items || [])),
                operations: JSON.parse(JSON.stringify(operations || [])),
            });
            this.update_snapshot_badge();
        }

        update_snapshot_badge() {
            if (!this.$panel) return;
            const n = this.snapshots.length;
            this.$panel.find(".obs-snap-count").text(n).toggle(n > 0);
        }

        async undo_last_snapshot() {
            if (this.frm.doc.docstatus) return frappe.msgprint(__("Undo is available on draft BOMs only."));
            if (!this.snapshots.length) return frappe.show_alert(__("No draft snapshot to undo."));
            const snap = this.snapshots.pop();
            this.update_snapshot_badge();
            await this.frm.set_value("quantity", snap.quantity);
            await this.frm.set_value("with_operations", snap.with_operations || 0);
            this.replace_rows(snap.operations || [], "operations");
            this.replace_rows(snap.items || [], "items");
            frappe.show_alert({ message: __("Restored previous draft BOM state."), indicator: "green" });
        }

        replace_rows(rows, table = "items") {
            this.frm.clear_table(table);
            for (const row of rows) {
                const { name, parent, parenttype, parentfield, idx, doctype, ...values } = row;
                this.frm.add_child(table, values);
            }
            this.frm.refresh_field(table);
            this.frm.dirty();
            refresh_open_bom_context(this.frm);
        }

        async apply_bom_proposal(proposal) {
            if (this.frm.doc.docstatus) return this.create_new_bom(proposal);
            if (this.frm.doc.item && this.frm.doc.item !== proposal.item_code) {
                return frappe.msgprint(__("Select the proposal's finished Item first."));
            }
            const key = JSON.stringify(this.context_args());
            const r = await frappe.call("obsidian.ai_bom.preview_proposal", { proposal, ...this.context_args() });
            if (!this.current(key)) return;
            proposal = r.message;
            if (!this.frm.doc.item) await this.frm.set_value("item", proposal.item_code);
            this.remember_rows();
            await this.frm.set_value("quantity", proposal.quantity);
            this.replace_rows(proposal.items);
            frappe.show_alert({ message: __("Proposal applied to draft BOM. Review and save."), indicator: "green" });
        }

        async create_new_bom(proposal, $sourceCard = null, silent = false) {
            const key = JSON.stringify(this.context_args());
            if (!silent && !window.confirm(__("Create a separate inactive draft BOM?"))) return null;
            this.set_loading(true);
            try {
                const result = await frappe.call("obsidian.ai_bom.execute_action", {
                    action: "generate_bom",
                    parameters: { bom_proposal: proposal },
                });
                const docName = result.message?.name;
                if (docName && this.current(key)) {
                    frappe.show_alert({ message: __("Draft BOM created: {0}", [docName]), indicator: "green" });
                    if (!silent) this.render_created_bom_card(docName, proposal);
                    return docName;
                }
            } catch (e) {
                frappe.msgprint(__("Failed to create BOM: {0}", [e.message || e]));
            } finally {
                this.set_loading(false);
            }
            return null;
        }

        render_created_bom_card(docName, proposal) {
            const $card = $(`
                <div class="obs-card">
                    <div class="obs-card-head">
                        <div class="obs-card-title"><span class="obs-card-icon green">${OBS_ICONS.check}</span>${__("Draft BOM Created")}</div>
                        <span class="obs-pill green">${__("Draft")}</span>
                    </div>
                    <div class="obs-card-body">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                            <div>
                                <div class="obs-mono" style="font-size:13px;font-weight:700;">${esc(docName)}</div>
                                <div style="font-size:11px;color:var(--obs-muted);">${esc(proposal.item_code || "")} · ${(proposal.items || []).length} ${__("materials")}</div>
                            </div>
                            <button type="button" class="obs-btn primary sm obs-open-bom">${OBS_ICONS.external} ${__("Open BOM")}</button>
                        </div>
                    </div>
                </div>
            `);
            $card.find(".obs-open-bom").on("click", () => frappe.set_route("Form", "BOM", docName));
            this.insert_chat_card($card);
        }

        async apply_bom_diff(diff, apply_all) {
            const changes = diff.filter(d => apply_all ? d._diff !== "unchanged" : (d._selected && d._diff !== "unchanged")).map(d => {
                if (d._diff === "added") return { action: "add_item", item_code: d.item_code, qty: d.qty, rate: d.rate };
                if (d._diff === "removed") return { action: "remove_item", idx: d._current_idx };
                if (d._diff === "modified") return { action: "update_qty", idx: d._current_idx, new_qty: d.qty };
                return null;
            }).filter(Boolean);

            if (!changes.length) return frappe.show_alert(__("No changes selected to apply."));
            if (this.frm.doc.docstatus) return frappe.msgprint(__("Create a separate draft for a submitted BOM."));

            this.remember_rows();
            const rows = (this.frm.doc.items || []).map(row => ({ ...row }));
            for (const change of changes) {
                if (change.action === "update_qty" && rows[change.idx]) rows[change.idx].qty = change.new_qty;
                if (change.action === "remove_item") rows[change.idx] = null;
                if (change.action === "add_item") {
                    const src = diff.find(r => r.item_code === change.item_code);
                    if (src) rows.push(src);
                }
            }
            this.replace_rows(rows.filter(Boolean));
            frappe.show_alert({ message: __("Applied {0} material change(s) to draft BOM.", [changes.length]), indicator: "green" });
        }

        // =====================================================================
        // SHARED STUDIO CANVAS & SIMULATION HOST
        // =====================================================================

        render_canvas_placeholder() {
            if (!this.$canvas_scroll || this.current_simulation) return;
            const bom = this.context?.current_bom || {};
            const company = this.context?.company;
            const items = bom.items || [];
            const ops = bom.operations || [];

            const quickCards = [
                { sim: "virtual_assembly", title: __("Virtual Shoe Assembly"), desc: __("Exploded & assembled schematic layers"), icon: OBS_ICONS.assembly },
                { sim: "material_cutting", title: __("Material Cutting Studio"), desc: __("Sheet layout, area & allowance math"), icon: OBS_ICONS.cutting },
                { sim: "digital_twin", title: __("Manufacturing Digital Twin"), desc: __("Live stock capacity & bottleneck analysis"), icon: OBS_ICONS.twin },
                { sim: "cost_optimization", title: __("Cost Optimization Studio"), desc: __("Compare Economy, Premium & Target BOMs"), icon: OBS_ICONS.cost },
                { sim: "size_grading", title: __("Size Grading Studio"), desc: __("Multi-size materials & draft generation"), icon: OBS_ICONS.grading },
                { sim: "production_flow", title: __("Virtual Production Flow"), desc: __("Animated workstation routing & timing"), icon: OBS_ICONS.flow },
                { sim: "what_if", title: __("What-If Simulator"), desc: __("Instant sensitivity on qty, allowance & price"), icon: OBS_ICONS.whatif },
            ];

            this.$canvas_scroll.html(`
                <div class="obs-card">
                    <div class="obs-card-head">
                        <div class="obs-card-title"><span class="obs-card-icon violet">${OBS_ICONS.bom}</span><span>${__("Active Manufacturing Configuration")}</span></div>
                        <span class="obs-pill">${esc(bom.name || __("Unsaved Draft"))}</span>
                    </div>
                    <div class="obs-card-body">
                        <div class="obs-kpi-grid" style="margin-top:0;">
                            <div class="obs-kpi"><div class="obs-kpi-label">${__("Finished Item")}</div><div class="obs-kpi-val" style="font-size:12px;">${esc(bom.item || __("Not set"))}</div></div>
                            <div class="obs-kpi"><div class="obs-kpi-label">${__("Materials")}</div><div class="obs-kpi-val">${items.length}</div></div>
                            <div class="obs-kpi"><div class="obs-kpi-label">${__("Operations")}</div><div class="obs-kpi-val">${ops.length}</div></div>
                            <div class="obs-kpi"><div class="obs-kpi-label">${__("Total Cost")}</div><div class="obs-kpi-val">${fmt_curr(bom.total_cost || 0, company)}</div></div>
                        </div>
                        ${items.length ? `<div style="margin-top:12px;max-height:200px;overflow:auto;border:1px solid var(--obs-border);border-radius:8px;">${this.build_simple_material_table(items, company)}</div>` : ""}
                    </div>
                </div>
                <div class="obs-card">
                    <div class="obs-card-head">
                        <div class="obs-card-title"><span class="obs-card-icon">${OBS_ICONS.spark}</span><span>${__("Launch Interactive Studio")}</span></div>
                    </div>
                    <div class="obs-card-body">
                        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:8px;">
                            ${quickCards.map(c => `
                                <button type="button" class="obs-action-card obs-launch-sim" data-sim="${c.sim}">
                                    <span class="obs-action-card-icon">${c.icon}</span>
                                    <span class="obs-action-card-title">${c.title}</span>
                                    <span class="obs-action-card-sub">${c.desc}</span>
                                </button>
                            `).join("")}
                        </div>
                    </div>
                </div>
            `);
            this.$canvas_scroll.find(".obs-launch-sim").on("click", (e) => {
                const sim = $(e.currentTarget).data("sim");
                const params = sim === "size_grading" ? { target_sizes: ["7", "8", "9", "10"] } : {};
                this.render_simulation(sim, params, {});
            });
        }

        sync_canvas_slot() {
            if (!this.$sim_node || !this.$panel) return;
            if (this.mode === "compact") {
                this.$sim_node.insertBefore(this.$panel.find("#ai-bom-loading"));
            } else {
                this.$canvas_scroll.empty().append(this.$sim_node);
            }
        }

        cleanup_simulation_timers() {
            this.simulation_timers.forEach(t => clearInterval(t));
            this.simulation_timers = [];
        }

        render_simulation(sim_type, params = {}, response = {}) {
            this.current_simulation = { type: sim_type, params, response };
            this.cleanup_simulation_timers();
            if (this.$sim_node) {
                this.$sim_node.remove();
                this.$sim_node = null;
            }

            const meta = {
                material_cutting: { title: __("Material Cutting Studio"), icon: OBS_ICONS.cutting, badge: __("Simplified Geometric Model") },
                virtual_assembly: { title: __("Virtual Shoe Assembly"), icon: OBS_ICONS.assembly, badge: __("Interactive Schematic") },
                digital_twin: { title: __("Manufacturing Digital Twin"), icon: OBS_ICONS.twin, badge: __("Live ERP Stock") },
                cost_optimization: { title: __("Cost Optimization Studio"), icon: OBS_ICONS.cost, badge: __("Alternative Configurations") },
                size_grading: { title: __("Size Grading Studio"), icon: OBS_ICONS.grading, badge: __("Approved Scaling Rules") },
                production_flow: { title: __("Virtual Production Flow"), icon: OBS_ICONS.flow, badge: __("BOM Operation Routing") },
                what_if: { title: __("What-If Simulator"), icon: OBS_ICONS.whatif, badge: __("Deterministic Sensitivity") },
            }[sim_type];
            if (!meta) return;

            const $node = $(`
                <div class="obs-card obs-sim-card" data-sim-type="${esc(sim_type)}">
                    <div class="obs-card-head">
                        <div class="obs-card-title">
                            <span class="obs-card-icon">${meta.icon}</span>
                            <span>${meta.title}</span>
                        </div>
                        <div class="obs-card-head-right">
                            <span class="obs-pill blue">${meta.badge}</span>
                            <button type="button" class="obs-btn sm obs-sim-reset" title="Reset">${OBS_ICONS.reset}</button>
                            <button type="button" class="obs-btn sm obs-sim-expand" title="Toggle Studio View">${OBS_ICONS.expanded}</button>
                        </div>
                    </div>
                    <div class="obs-card-body obs-sim-body"></div>
                </div>
            `);

            $node.find(".obs-sim-expand").on("click", () => {
                this.set_mode(this.mode === "compact" ? "expanded" : "compact");
            });
            $node.find(".obs-sim-reset").on("click", () => {
                this.render_simulation(sim_type, params, response);
            });

            this.$sim_node = $node;
            this.sync_canvas_slot();

            const $body = $node.find(".obs-sim-body");
            if (sim_type === "material_cutting") this.mount_material_cutting($body, params);
            else if (sim_type === "virtual_assembly") this.mount_virtual_assembly($body, params);
            else if (sim_type === "digital_twin") this.mount_digital_twin($body, params);
            else if (sim_type === "cost_optimization") this.mount_cost_optimization($body, params, response);
            else if (sim_type === "size_grading") this.mount_size_grading($body, params, response);
            else if (sim_type === "production_flow") this.mount_production_flow($body, params, response);
            else if (sim_type === "what_if") this.mount_what_if($body, params, response);

            if (this.mode === "compact") this.scroll_to_bottom(true);
        }

        // =====================================================================
        // 1. MATERIAL CUTTING STUDIO
        // =====================================================================
        mount_material_cutting($root, params) {
            const palette = ["#38bdf8", "#8b5cf6", "#10b981", "#f59e0b", "#ec4899", "#06b6d4"];
            const initialPieces = (params.pieces && params.pieces.length)
                ? params.pieces.map(p => ({ quantity: cint(p.quantity || 1), length_cm: flt(p.length_cm || 30), width_cm: flt(p.width_cm || 15) }))
                : [{ quantity: 2, length_cm: 30, width_cm: 15 }, { quantity: 4, length_cm: 20, width_cm: 10 }];
            const allowanceInit = params.allowance_percentage ?? 8;
            const qtyInit = params.production_quantity || 1;
            let selectedPieceIdx = 0;

            $root.html(`
                <div class="obs-ctrl-bar">
                    <div class="obs-ctrl-group"><label>${__("Prod Qty")}</label><input type="number" class="obs-field num mc-qty" value="${qtyInit}" min="1"></div>
                    <div class="obs-ctrl-group"><label>${__("Allowance %")}</label><input type="range" class="obs-range mc-allow-range" min="0" max="50" step="0.5" value="${allowanceInit}"><input type="number" class="obs-field num mc-allow" value="${allowanceInit}" min="0" max="50" step="0.5"></div>
                    <div class="obs-ctrl-group"><label>${__("Sheet (cm)")}</label><input type="number" class="obs-field num mc-sw" value="150" min="10"><span>×</span><input type="number" class="obs-field num mc-sh" value="100" min="10"></div>
                </div>
                <div style="margin-bottom:10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                        <span style="font-size:11px;font-weight:600;color:var(--obs-text-2);">${__("Cutting Pieces (Click piece to inspect)")}</span>
                        <button type="button" class="obs-btn sm mc-add-piece">${OBS_ICONS.plus} ${__("Add Piece")}</button>
                    </div>
                    <div class="mc-piece-list" style="display:flex;flex-direction:column;gap:5px;"></div>
                </div>
                <div class="obs-svg-stage mc-svg"></div>
                <div class="mc-selected-banner" style="margin-top:8px;padding:7px 10px;border-radius:8px;background:var(--obs-surface-2);border:1px solid var(--obs-border);font-size:11px;"></div>
                <div class="obs-kpi-grid mc-kpis"></div>
                <div class="mc-formula" style="font-size:10.5px;color:var(--obs-muted);margin-top:6px;font-family:var(--obs-mono);"></div>
                <div class="obs-action-bar">
                    <button type="button" class="obs-btn primary sm mc-apply">${__("Apply Material Quantity")}</button>
                    <button type="button" class="obs-btn sm mc-save-pref">${__("Save Allowance Preference")}</button>
                </div>
            `);

            const $list = $root.find(".mc-piece-list");
            const addRow = (p, idx) => {
                const col = palette[idx % palette.length];
                const $row = $(`
                    <div class="mc-piece-row" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:4px 8px;border-radius:7px;background:var(--obs-surface-2);border:1px solid var(--obs-border);">
                        <span class="obs-swatch" style="background:${col};width:10px;height:10px;"></span>
                        <span style="font-size:11px;font-weight:600;min-width:24px;">P${idx + 1}</span>
                        <input type="number" class="obs-field num mc-p-qty" value="${p.quantity || 1}" min="1" title="Qty" style="width:54px;">
                        <span style="font-size:11px;color:var(--obs-muted);">×</span>
                        <input type="number" class="obs-field num mc-p-l" value="${p.length_cm || 20}" min="1" step="0.5" title="Length cm" style="width:62px;">
                        <span style="font-size:11px;color:var(--obs-muted);">×</span>
                        <input type="number" class="obs-field num mc-p-w" value="${p.width_cm || 10}" min="1" step="0.5" title="Width cm" style="width:62px;">
                        <span style="font-size:10.5px;color:var(--obs-muted);">cm</span>
                        <button type="button" class="obs-btn sm mc-rm-piece" style="margin-left:auto;">✕</button>
                    </div>
                `);
                $list.append($row);
            };
            initialPieces.forEach((p, idx) => addRow(p, idx));

            const readInputs = () => {
                const pieces = [];
                $list.find(".mc-piece-row").each((_, el) => {
                    const $el = $(el);
                    pieces.push({
                        quantity: Math.max(1, cint($el.find(".mc-p-qty").val()) || 1),
                        length_cm: Math.max(0, flt($el.find(".mc-p-l").val())),
                        width_cm: Math.max(0, flt($el.find(".mc-p-w").val())),
                    });
                });
                return {
                    pieces,
                    allowance_percentage: Math.max(0, flt($root.find(".mc-allow").val())),
                    production_quantity: Math.max(1, cint($root.find(".mc-qty").val()) || 1),
                    sheet_w: Math.max(10, flt($root.find(".mc-sw").val()) || 150),
                    sheet_h: Math.max(10, flt($root.find(".mc-sh").val()) || 100),
                };
            };

            const paint = () => {
                const inp = readInputs();
                const netCm2 = inp.pieces.reduce((s, p) => s + p.quantity * p.length_cm * p.width_cm, 0);
                const netM2 = netCm2 / 10000;
                const allowM2 = netM2 * (inp.allowance_percentage / 100);
                const grossM2 = netM2 + allowM2;
                const batchM2 = grossM2 * inp.production_quantity;
                const sheetAreaCm2 = inp.sheet_w * inp.sheet_h;
                const geomRatio = sheetAreaCm2 > 0 ? Math.min(100, (netCm2 / sheetAreaCm2) * 100) : 0;

                const areaItem = (this.context?.current_bom?.items || []).find(r => r.uom === "Square Meter");
                const estCost = areaItem ? batchM2 * flt(areaItem.rate) : null;

                // Render engineering SVG
                const pad = 28;
                const viewW = 540;
                const scale = Math.min((viewW - pad * 2) / inp.sheet_w, 260 / inp.sheet_h);
                const sw = inp.sheet_w * scale;
                const sh = inp.sheet_h * scale;
                const viewH = Math.max(sh + pad * 2 + 24, 180);

                let curX = pad + 6;
                let curY = pad + 6;
                let colMaxW = 0;
                let piecesSvg = "";
                const pieceMeta = [];

                inp.pieces.forEach((p, pIdx) => {
                    const col = palette[pIdx % palette.length];
                    const pw = Math.max(6, p.length_cm * scale);
                    const ph = Math.max(6, p.width_cm * scale);
                    pieceMeta.push({ pIdx, ...p, col, singleArea: p.length_cm * p.width_cm, totalArea: p.quantity * p.length_cm * p.width_cm });

                    for (let i = 0; i < Math.min(p.quantity, 48); i++) {
                        if (curY + ph > pad + sh - 4) {
                            curY = pad + 6;
                            curX += colMaxW + 6;
                            colMaxW = 0;
                        }
                        colMaxW = Math.max(colMaxW, pw);
                        const isSel = selectedPieceIdx === pIdx;
                        const clipped = curX + pw > pad + sw;
                        piecesSvg += `
                            <g class="obs-cut-piece ${isSel ? "selected" : ""}" data-pidx="${pIdx}">
                                <rect x="${curX}" y="${curY}" width="${pw}" height="${ph}" rx="2"
                                    fill="${col}" fill-opacity="${isSel ? 0.38 : 0.22}"
                                    stroke="${clipped ? "#ef4444" : col}" stroke-width="${isSel ? 2 : 1.2}" />
                                ${pw > 26 && ph > 14 ? `<text x="${curX + pw / 2}" y="${curY + ph / 2 + 3.5}" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--obs-text)">P${pIdx + 1}</text>` : ""}
                            </g>
                        `;
                        curY += ph + 5;
                    }
                });

                // Allowance strip
                const allowW = Math.min(sw, Math.max(24, sw * Math.min(1, (inp.allowance_percentage / 100))));
                piecesSvg += `
                    <rect x="${pad}" y="${pad + sh + 8}" width="${allowW}" height="12" rx="2" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" stroke-dasharray="3,2"/>
                    <text x="${pad + allowW + 6}" y="${pad + sh + 17}" font-size="10" fill="var(--obs-text-2)">+${inp.allowance_percentage}% allowance (${allowM2.toFixed(4)} m²/unit)</text>
                `;

                $root.find(".mc-svg").html(`
                    <svg viewBox="0 0 ${viewW} ${viewH}" role="img" aria-label="Material Cutting Sheet">
                        <defs>
                            <pattern id="obs-cut-grid" width="${10 * scale}" height="${10 * scale}" patternUnits="userSpaceOnUse">
                                <path d="M ${10 * scale} 0 L 0 0 0 ${10 * scale}" fill="none" stroke="var(--obs-border)" stroke-width="0.6"/>
                            </pattern>
                        </defs>
                        <rect x="${pad}" y="${pad}" width="${sw}" height="${sh}" fill="url(#obs-cut-grid)" stroke="var(--obs-border-strong)" stroke-width="1.5" rx="3"/>
                        <line x1="${pad}" y1="${pad - 10}" x2="${pad + sw}" y2="${pad - 10}" stroke="var(--obs-muted)" stroke-width="1"/>
                        <text x="${pad + sw / 2}" y="${pad - 14}" text-anchor="middle" font-size="10" fill="var(--obs-text-2)">${inp.sheet_w} cm</text>
                        <text x="${pad - 10}" y="${pad + sh / 2}" text-anchor="middle" font-size="10" fill="var(--obs-text-2)" transform="rotate(-90 ${pad - 10} ${pad + sh / 2})">${inp.sheet_h} cm</text>
                        ${piecesSvg}
                    </svg>
                `);

                const sel = pieceMeta[selectedPieceIdx] || pieceMeta[0];
                $root.find(".mc-selected-banner").html(sel
                    ? `<span class="obs-swatch" style="background:${sel.col};margin-right:6px;"></span><strong>Piece P${sel.pIdx + 1}</strong>: ${sel.quantity} × (${sel.length_cm} × ${sel.width_cm} cm) = <span class="obs-mono">${sel.singleArea.toFixed(1)} cm²</span> each · <span class="obs-mono">${(sel.totalArea / 10000).toFixed(4)} m²</span> total`
                    : __("Add a piece above to calculate cutting area."));

                $root.find(".mc-kpis").html(`
                    <div class="obs-kpi"><div class="obs-kpi-label">${__("Net Area / Unit")}</div><div class="obs-kpi-val">${netM2.toFixed(4)} m²</div></div>
                    <div class="obs-kpi"><div class="obs-kpi-label">${__("Gross / Unit")}</div><div class="obs-kpi-val">${grossM2.toFixed(4)} m²</div></div>
                    <div class="obs-kpi"><div class="obs-kpi-label">${__("Batch Total")}</div><div class="obs-kpi-val">${batchM2.toFixed(4)} m²</div></div>
                    <div class="obs-kpi"><div class="obs-kpi-label">${__("Piece/Sheet Ratio")}</div><div class="obs-kpi-val">${geomRatio.toFixed(1)}%</div></div>
                    <div class="obs-kpi"><div class="obs-kpi-label">${__("Est. Material Cost")}</div><div class="obs-kpi-val">${estCost !== null ? fmt_curr(estCost, this.context?.company) : __("No m² rate")}</div></div>
                `);
                $root.find(".mc-formula").text(`Σ(qty × L × W) = ${netCm2.toFixed(0)} cm² (${netM2.toFixed(6)} m²) × (1 + ${inp.allowance_percentage}%) × ${inp.production_quantity} = ${batchM2.toFixed(6)} m²`);

                $root.find(".obs-cut-piece").on("click", (e) => {
                    selectedPieceIdx = Number($(e.currentTarget).data("pidx"));
                    paint();
                });
            };

            $root.find(".mc-allow-range").on("input", (e) => { $root.find(".mc-allow").val(e.currentTarget.value); paint(); });
            $root.find(".mc-allow").on("input", (e) => { $root.find(".mc-allow-range").val(e.currentTarget.value); paint(); });
            $root.on("input", ".mc-qty, .mc-sw, .mc-sh, .mc-p-qty, .mc-p-l, .mc-p-w", frappe.utils.debounce(paint, 30));
            $root.find(".mc-add-piece").on("click", () => {
                addRow({ quantity: 2, length_cm: 20, width_cm: 12 }, $list.find(".mc-piece-row").length);
                paint();
            });
            $root.on("click", ".mc-rm-piece", (e) => {
                $(e.currentTarget).closest(".mc-piece-row").remove();
                selectedPieceIdx = 0;
                paint();
            });
            $root.find(".mc-apply").on("click", () => {
                if (this.frm.doc.docstatus) return frappe.msgprint(__("Apply calculated quantities on a draft BOM."));
                const inp = readInputs();
                const choices = (this.frm.doc.items || []).filter(r => r.uom === "Square Meter");
                if (!choices.length || !inp.pieces.length) return frappe.msgprint(__("Enter piece dimensions and add a Square Meter material row first."));
                frappe.prompt({
                    fieldname: "row", label: __("Target Area Material Row"), fieldtype: "Select", reqd: 1,
                    options: choices.map(r => ({ value: r.name, label: `${r.idx}: ${r.item_code}` })),
                }, this.guard(async ({ row }) => {
                    const r = await frappe.call("obsidian.ai_bom.calculate_materials", {
                        params: { pieces: inp.pieces, allowance_percentage: inp.allowance_percentage, production_quantity: inp.production_quantity },
                    });
                    const cur = (this.frm.doc.items || []).find(i => i.name === row && i.uom === "Square Meter");
                    if (!cur || !r.message) return;
                    this.remember_rows();
                    frappe.model.set_value(cur.doctype, row, "qty", r.message.gross_area_per_unit_m2 * (this.frm.doc.quantity || 1));
                    frappe.show_alert({ message: __("Updated material quantity from cutting studio."), indicator: "green" });
                }), __("Apply Area per Finished Unit"));
            });
            $root.find(".mc-save-pref").on("click", () => {
                const inp = readInputs();
                this.open_drawer("memory", {
                    memory_type: "Process Parameter",
                    key: `cutting_allowance_${this.context?.current_item?.variant_of || "default"}`.toLowerCase().replace(/[^a-z0-9_]/g, "_"),
                    value: JSON.stringify({ allowance_percentage: inp.allowance_percentage }),
                    description: `Cutting allowance ${inp.allowance_percentage}% from Material Cutting Studio`,
                    material_category: "leather",
                });
            });

            paint();
        }

        // =====================================================================
        // 2. VIRTUAL SHOE ASSEMBLY (Flagship Layered SVG Schematic)
        // =====================================================================
        mount_virtual_assembly($root) {
            const stages = [
                { name: __("Exploded View"), mode: "exploded", active: ["outsole", "insole", "leather", "lining", "laces", "packaging"] },
                { name: __("Base: Outsole + Insole"), mode: "step", active: ["outsole", "insole"] },
                { name: __("Upper + Inner Lining"), mode: "step", active: ["leather", "lining"] },
                { name: __("Lasting Alignment"), mode: "step", active: ["outsole", "insole", "leather", "lining"] },
                { name: __("Sole Bonding"), mode: "assembled", active: ["outsole", "insole", "leather", "lining"] },
                { name: __("Lacing & Finishing"), mode: "assembled", active: ["outsole", "insole", "leather", "lining", "laces"] },
                { name: __("Assembled & Packaged"), mode: "assembled", active: ["outsole", "insole", "leather", "lining", "laces", "packaging"] },
            ];
            const compMeta = [
                { key: "outsole", label: __("Outsole"), color: "#475569" },
                { key: "insole", label: __("Insole"), color: "#94a3b8" },
                { key: "leather", label: __("Upper"), color: "#b45309" },
                { key: "lining", label: __("Lining"), color: "#38bdf8" },
                { key: "laces", label: __("Shoelaces"), color: "#8b5cf6" },
                { key: "packaging", label: __("Packaging"), color: "#10b981" },
            ];

            let curStage = 0;
            let selectedComp = null;
            let playing = false;
            let timer = null;
            let speedMs = 1800;

            $root.html(`
                <div class="obs-ctrl-bar" style="justify-content:space-between;">
                    <div class="obs-seg asm-view-toggle">
                        <button type="button" class="active" data-view="0">${__("Exploded View")}</button>
                        <button type="button" data-view="6">${__("Assembled View")}</button>
                    </div>
                    <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
                        <button type="button" class="obs-btn sm asm-restart" title="Restart">⏮</button>
                        <button type="button" class="obs-btn sm asm-prev" title="Previous">⏪</button>
                        <button type="button" class="obs-btn primary sm asm-play" title="Play">▶ ${__("Play")}</button>
                        <button type="button" class="obs-btn danger sm asm-pause" style="display:none;" title="Pause">⏸ ${__("Pause")}</button>
                        <button type="button" class="obs-btn sm asm-next" title="Next">⏩</button>
                        <select class="obs-field asm-speed" title="Playback speed" style="padding:3px 6px;">
                            <option value="2600">0.5×</option>
                            <option value="1800" selected>1×</option>
                            <option value="900">2×</option>
                        </select>
                    </div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                    <input type="range" class="obs-range asm-seek" min="0" max="${stages.length - 1}" value="0" style="flex:1;">
                    <span class="obs-pill blue asm-stage-pill">${stages[0].name}</span>
                </div>
                <div class="obs-svg-stage asm-svg"></div>
                <div class="obs-asm-legend">
                    ${compMeta.map(c => `<button type="button" class="obs-asm-chip" data-comp="${c.key}"><span class="obs-swatch" style="background:${c.color};"></span>${c.label}</button>`).join("")}
                </div>
                <div class="asm-inspector" style="margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--obs-surface-2);border:1px solid var(--obs-border);font-size:11.5px;">
                    <span style="color:var(--obs-muted);">${__("Click any shoe layer or component chip to inspect live BOM item details and highlight its row.")}</span>
                </div>
            `);

            // Offsets per layer when exploded vs assembled (smooth CSS transform transitions!)
            const explodedOffsets = {
                packaging: "translate(175px, -42px)",
                laces: "translate(-10px, -62px)",
                lining: "translate(28px, -36px)",
                leather: "translate(-18px, -16px)",
                insole: "translate(12px, 28px)",
                outsole: "translate(-8px, 66px)",
            };
            const assembledOffsets = {
                packaging: "translate(175px, 10px)",
                laces: "translate(0px, 0px)",
                lining: "translate(0px, 0px)",
                leather: "translate(0px, 0px)",
                insole: "translate(0px, 0px)",
                outsole: "translate(0px, 0px)",
            };

            $root.find(".asm-svg").html(`
                <svg viewBox="0 0 600 320" role="img" aria-label="Schematic Footwear Assembly">
                    <defs>
                        <pattern id="obs-asm-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--obs-border)" stroke-width="0.6"/>
                        </pattern>
                    </defs>
                    <rect width="600" height="320" fill="url(#obs-asm-grid)" rx="8"/>
                    <text x="14" y="20" font-size="10" font-weight="600" fill="var(--obs-muted)">2D SCHEMATIC FOOTWEAR ASSEMBLY · CLICK COMPONENT TO INSPECT</text>

                    <!-- Packaging Layer (Right schematic box) -->
                    <g class="obs-asm-layer" data-component="packaging">
                        <rect x="315" y="135" width="90" height="62" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.5" stroke-dasharray="4,2"/>
                        <path d="M315 152 L405 152 M345 135 L345 152" stroke="#10b981" stroke-width="1.2"/>
                        <text x="360" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">BOX / TAG</text>
                    </g>

                    <!-- Outsole Layer -->
                    <g class="obs-asm-layer" data-component="outsole">
                        <path d="M115 206 C115 198, 175 196, 225 198 C275 200, 330 198, 368 192 C382 190, 392 198, 390 212 C386 222, 355 224, 295 224 C235 224, 175 224, 128 220 C116 218, 113 212, 115 206 Z"
                              fill="#334155" stroke="#64748b" stroke-width="1.6"/>
                        <path d="M132 222 L144 226 L156 222 L168 226 L180 222 M310 224 L322 228 L334 224 L346 228 L358 224"
                              fill="none" stroke="#94a3b8" stroke-width="1.4"/>
                    </g>

                    <!-- Insole / Footbed Layer -->
                    <g class="obs-asm-layer" data-component="insole">
                        <path d="M126 195 C165 186, 225 188, 285 190 C328 191, 362 184, 376 186 C381 189, 378 196, 364 198 C312 203, 220 202, 132 201 C124 200, 123 197, 126 195 Z"
                              fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>
                    </g>

                    <!-- Inner Lining Layer -->
                    <g class="obs-asm-layer" data-component="lining">
                        <path d="M132 108 C144 102, 166 116, 194 128 C218 138, 232 130, 246 114 L256 122 C240 144, 214 152, 184 142 C156 132, 140 120, 132 136 Z"
                              fill="rgba(56,189,248,0.35)" stroke="#38bdf8" stroke-width="1.4"/>
                    </g>

                    <!-- Upper (Leather) Layer -->
                    <g class="obs-asm-layer" data-component="leather">
                        <path d="M122 194 L126 112 C136 105, 160 124, 188 134 C214 142, 234 122, 250 112 C282 140, 326 154, 368 164 C384 168, 390 182, 384 192 C332 198, 225 200, 122 194 Z"
                              fill="#9a3412" stroke="#fdba74" stroke-width="1.4"/>
                        <!-- Quarter & Vamp stitching lines -->
                        <path d="M150 182 C175 162, 206 154, 244 160 M280 156 C306 168, 328 178, 344 188"
                              fill="none" stroke="rgba(255,237,213,0.6)" stroke-width="1.1" stroke-dasharray="3,2"/>
                    </g>

                    <!-- Shoelaces Layer -->
                    <g class="obs-asm-layer" data-component="laces">
                        <path d="M254 118 L272 128 M268 126 L286 136 M282 135 L300 145 M296 144 L312 153"
                              stroke="#a78bfa" stroke-width="3" stroke-linecap="round"/>
                        <circle cx="254" cy="118" r="2.2" fill="#fff"/>
                        <circle cx="272" cy="128" r="2.2" fill="#fff"/>
                        <circle cx="290" cy="138" r="2.2" fill="#fff"/>
                        <circle cx="308" cy="148" r="2.2" fill="#fff"/>
                    </g>
                </svg>
            `);

            const applyStage = (idx) => {
                curStage = idx;
                const st = stages[idx];
                $root.find(".asm-seek").val(idx);
                $root.find(".asm-stage-pill").text(st.name);
                $root.find(".asm-view-toggle button").removeClass("active");
                if (idx === 0) $root.find(".asm-view-toggle button[data-view='0']").addClass("active");
                if (idx === stages.length - 1) $root.find(".asm-view-toggle button[data-view='6']").addClass("active");

                const offsets = st.mode === "exploded" ? explodedOffsets : assembledOffsets;
                $root.find(".obs-asm-layer").each((_, el) => {
                    const comp = $(el).data("component");
                    const visible = st.active.includes(comp);
                    el.style.transform = offsets[comp] || "translate(0,0)";
                    el.style.opacity = visible ? "1" : "0.14";
                });
            };

            const inspectComponent = (comp) => {
                selectedComp = comp;
                $root.find(".obs-asm-layer").removeClass("selected").filter(`[data-component="${comp}"]`).addClass("selected");
                $root.find(".obs-asm-chip").removeClass("active").filter(`[data-comp="${comp}"]`).addClass("active");

                const items = this.context?.current_bom?.items || [];
                const bomItem = items.find(row => classify_material(row.item_code, row.item_name) === comp || `${row.item_code} ${row.item_name}`.toLowerCase().includes(comp === "laces" ? "lace" : comp));
                const $ins = $root.find(".asm-inspector");
                if (!bomItem) {
                    $ins.html(`<strong>${esc(comp.toUpperCase())}</strong> — <span style="color:var(--obs-muted);">${__("No matching component row in the current BOM.")}</span>`);
                    return;
                }
                const size = this.get_shoe_size();
                $ins.html(`
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;">
                        <div><span style="font-size:10px;color:var(--obs-muted);display:block;">${__("ITEM CODE")}</span><strong class="obs-mono">${esc(bomItem.item_code)}</strong></div>
                        <div><span style="font-size:10px;color:var(--obs-muted);display:block;">${__("COMPONENT")}</span><strong>${esc(bomItem.item_name || comp)}</strong></div>
                        <div><span style="font-size:10px;color:var(--obs-muted);display:block;">${__("QTY / UOM")}</span><strong class="obs-mono">${flt(bomItem.qty)} ${esc(bomItem.uom || "")}</strong></div>
                        <div><span style="font-size:10px;color:var(--obs-muted);display:block;">${__("SIZE / COST")}</span><strong class="obs-mono">${size ? `Size ${esc(size)} · ` : ""}${fmt_curr(bomItem.amount || flt(bomItem.qty) * flt(bomItem.rate), this.context?.company)}</strong></div>
                    </div>
                `);
                this.highlight_bom_row(bomItem.item_code);
            };

            const pause = () => {
                playing = false;
                $root.find(".asm-play").show();
                $root.find(".asm-pause").hide();
                if (timer) clearInterval(timer);
                timer = null;
            };
            const play = () => {
                pause();
                playing = true;
                $root.find(".asm-play").hide();
                $root.find(".asm-pause").show();
                timer = setInterval(() => {
                    if (curStage < stages.length - 1) applyStage(curStage + 1);
                    else pause();
                }, speedMs);
                this.simulation_timers.push(timer);
            };

            $root.find(".asm-play").on("click", play);
            $root.find(".asm-pause").on("click", pause);
            $root.find(".asm-restart").on("click", () => { pause(); applyStage(0); });
            $root.find(".asm-prev").on("click", () => { pause(); applyStage(Math.max(0, curStage - 1)); });
            $root.find(".asm-next").on("click", () => { pause(); applyStage(Math.min(stages.length - 1, curStage + 1)); });
            $root.find(".asm-seek").on("input", (e) => { pause(); applyStage(parseInt(e.currentTarget.value, 10)); });
            $root.find(".asm-speed").on("change", (e) => {
                speedMs = parseInt(e.currentTarget.value, 10) || 1800;
                if (playing) play();
            });
            $root.find(".asm-view-toggle button").on("click", (e) => {
                pause();
                applyStage(parseInt($(e.currentTarget).data("view"), 10));
            });
            $root.find(".obs-asm-layer").on("click", (e) => inspectComponent($(e.currentTarget).data("component")));
            $root.find(".obs-asm-chip").on("click", (e) => inspectComponent($(e.currentTarget).data("comp")));

            applyStage(0);
        }

        highlight_bom_row(item_code) {
            const grid = this.frm.fields_dict?.items?.grid;
            if (!grid) return;
            grid.grid_rows.forEach(row => {
                if (row.doc.item_code === item_code) {
                    $(row.wrapper).addClass("highlight-row");
                    setTimeout(() => $(row.wrapper).removeClass("highlight-row"), 3000);
                }
            });
        }

        // =====================================================================
        // 3. MANUFACTURING DIGITAL TWIN
        // =====================================================================
        mount_digital_twin($root, params) {
            const initQty = params.production_quantity || 100;
            let lastSig = null;
            let showDetails = false;

            $root.html(`
                <div class="obs-ctrl-bar">
                    <div class="obs-ctrl-group" style="flex:1;min-width:190px;">
                        <label>${__("Prod Qty")}</label>
                        <input type="range" class="obs-range dt-slider" min="1" max="1000" value="${initQty}" style="flex:1;">
                        <input type="number" class="obs-field num dt-qty" min="1" max="100000" value="${initQty}">
                    </div>
                    <div class="obs-ctrl-group">
                        <label>${__("Warehouse")}</label>
                        <select class="obs-field dt-wh" style="min-width:160px;"></select>
                    </div>
                    <button type="button" class="obs-btn sm dt-refresh">${OBS_ICONS.retry} ${__("Refresh")}</button>
                </div>
                <div class="obs-kpi-grid dt-kpis" style="margin-top:0;margin-bottom:10px;"></div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <span style="font-size:11px;font-weight:600;color:var(--obs-text-2);">${__("Material Inventory Readiness")}</span>
                    <button type="button" class="obs-btn sm dt-toggle-details">${__("Show Detail Columns")}</button>
                </div>
                <div class="obs-dt-list dt-bars"></div>
                <div class="dt-detail-wrap" style="display:none;margin-top:10px;overflow-x:auto;border:1px solid var(--obs-border);border-radius:8px;"></div>
                <div class="obs-action-bar">
                    <button type="button" class="obs-btn primary sm dt-mr">${__("Prepare Material Request for Shortages")}</button>
                </div>
            `);

            const renderRes = (res) => {
                if (res.error) {
                    $root.find(".dt-bars").html(`<div style="color:var(--obs-red);font-size:12px;padding:8px;">${esc(res.error)}</div>`);
                    return;
                }
                const company = this.context?.company;
                $root.find(".dt-kpis").html(`
                    <div class="obs-kpi"><div class="obs-kpi-label">${__("Max Producible")}</div><div class="obs-kpi-val">${fmt_num(res.max_material_limited_qty, 0)} pairs</div></div>
                    <div class="obs-kpi"><div class="obs-kpi-label">${__("Limiting Material")}</div><div class="obs-kpi-val" style="font-size:11.5px;color:${res.limiting_material ? "var(--obs-amber)" : "var(--obs-green)"};">${esc(res.limiting_material || __("None"))}</div></div>
                    <div class="obs-kpi"><div class="obs-kpi-label">${__("Shortages")}</div><div class="obs-kpi-val" style="color:${res.shortage_count ? "var(--obs-red)" : "var(--obs-green)"};">${res.shortage_count}</div></div>
                    <div class="obs-kpi"><div class="obs-kpi-label">${__("Est. Batch Cost")}</div><div class="obs-kpi-val">${fmt_curr(res.total_material_cost, company)}</div></div>
                `);

                const bars = (res.materials || []).map(m => {
                    const pct = m.total_required > 0 ? Math.min(100, (m.available_for_allocation / m.total_required) * 100) : 100;
                    const rem = m.available_for_allocation - m.total_required;
                    const isLim = res.limiting_material === m.item_code;
                    return `
                        <div class="obs-dt-item ${isLim ? "limiting" : ""} ${m.status === "shortage" ? "shortage" : ""}">
                            <div class="obs-dt-top">
                                <div>
                                    <strong class="obs-mono">${esc(m.item_code)}</strong>
                                    <span style="color:var(--obs-text-2);margin-left:4px;">${esc(m.item_name || "")}</span>
                                    ${isLim ? `<span class="obs-pill amber" style="margin-left:6px;">${__("Limiting")}</span>` : ""}
                                </div>
                                <span class="obs-pill ${m.status === "ok" ? "green" : m.status === "low" ? "amber" : "red"}">
                                    ${m.shortage > 0 ? `${__("Short")} ${fmt_num(m.shortage, 2)}` : __("Sufficient")}
                                </span>
                            </div>
                            <div class="obs-dt-track"><div class="obs-dt-fill ${m.status}" style="width:${pct}%;"></div></div>
                            <div class="obs-dt-sub">
                                <span>${__("Available")}: <strong>${fmt_num(m.available_for_allocation, 2)}</strong> / ${__("Req")}: <strong>${fmt_num(m.total_required, 2)}</strong> ${esc(m.uom)}</span>
                                <span>${rem >= 0 ? `${__("Remaining")}: +${fmt_num(rem, 2)}` : `${__("Deficit")}: ${fmt_num(rem, 2)}`} ${esc(m.uom)}</span>
                            </div>
                        </div>
                    `;
                }).join("");
                $root.find(".dt-bars").html(bars || `<div style="color:var(--obs-muted);font-size:12px;">${__("No BOM materials to check.")}</div>`);

                const rows = (res.materials || []).map(m => `
                    <tr>
                        <td class="mono">${esc(m.item_code)}</td>
                        <td class="mono">${fmt_num(m.qty_per_unit, 4)}</td>
                        <td class="mono">${fmt_num(m.total_required, 2)}</td>
                        <td class="mono">${fmt_num(m.current_stock, 2)}</td>
                        <td class="mono">${fmt_num(m.committed_stock, 2)}</td>
                        <td class="mono">${fmt_num(m.projected_stock, 2)}</td>
                        <td class="mono">${fmt_curr(m.total_required * flt(m.rate), company)}</td>
                    </tr>
                `).join("");
                $root.find(".dt-detail-wrap").html(`<table class="obs-table"><thead><tr><th>Item</th><th>/Unit</th><th>Required</th><th>Available</th><th>Reserved</th><th>Projected</th><th>Batch Cost</th></tr></thead><tbody>${rows}</tbody></table>`);
            };

            const run = frappe.utils.debounce((qty, wh, force = false) => {
                const sig = JSON.stringify([qty, wh, this.context_args()]);
                if (!wh || (!force && sig === lastSig)) return;
                lastSig = sig;
                frappe.call("obsidian.ai_bom.execute_action", {
                    action: "simulate",
                    parameters: { simulation_type: "digital_twin", ...this.context_args(), production_quantity: qty, warehouse: wh },
                }).then(this.guard(r => {
                    if (lastSig === sig) renderRes(r.message);
                }));
            }, 350);

            frappe.call("frappe.client.get_list", {
                doctype: "Warehouse", fields: ["name"], filters: { is_group: 0, disabled: 0, company: this.context?.company }, limit: 50,
            }).then(this.guard(r => {
                const list = r.message || [];
                const $wh = $root.find(".dt-wh");
                $wh.html(list.map(w => `<option value="${esc(w.name)}">${esc(w.name)}</option>`).join(""));
                $wh.val(params.warehouse || frappe.defaults.get_user_default("Warehouse") || list[0]?.name);
                if ($wh.val()) run($root.find(".dt-qty").val(), $wh.val());
                else $root.find(".dt-bars").html(`<div style="color:var(--obs-muted);font-size:12px;">${__("No warehouse found for this company.")}</div>`);
            }));

            $root.find(".dt-slider").on("input", (e) => {
                $root.find(".dt-qty").val(e.currentTarget.value);
                run(e.currentTarget.value, $root.find(".dt-wh").val());
            });
            $root.find(".dt-qty").on("change", (e) => {
                $root.find(".dt-slider").val(Math.min(1000, Math.max(1, cint(e.currentTarget.value))));
                run(e.currentTarget.value, $root.find(".dt-wh").val());
            });
            $root.find(".dt-wh").on("change", () => run($root.find(".dt-qty").val(), $root.find(".dt-wh").val()));
            $root.find(".dt-refresh").on("click", () => run($root.find(".dt-qty").val(), $root.find(".dt-wh").val(), true));
            $root.find(".dt-toggle-details").on("click", (e) => {
                showDetails = !showDetails;
                $root.find(".dt-detail-wrap").toggle(showDetails);
                $(e.currentTarget).text(showDetails ? __("Hide Detail Columns") : __("Show Detail Columns"));
            });
            $root.find(".dt-mr").on("click", () => this.prepare_material_request($root.find(".dt-qty").val(), $root.find(".dt-wh").val()));
        }

        prepare_material_request(qty, warehouse) {
            if (!warehouse) return frappe.msgprint(__("Select a warehouse first."));
            frappe.call("obsidian.ai_bom.execute_action", {
                action: "simulate",
                parameters: { simulation_type: "digital_twin", ...this.context_args(), production_quantity: qty, warehouse },
            }).then(this.guard(r => {
                const shortages = (r.message.materials || []).filter(m => m.shortage > 0);
                if (!shortages.length) return frappe.msgprint(__("No material shortages detected."));
                const mr = frappe.model.get_new_doc("Material Request");
                mr.material_request_type = "Purchase";
                mr.company = this.frm.doc.company;
                mr.schedule_date = frappe.datetime.add_days(frappe.datetime.get_today(), 7);
                shortages.forEach(s => {
                    const row = frappe.model.add_child(mr, "items");
                    row.item_code = s.item_code;
                    row.qty = s.shortage;
                    row.uom = s.uom;
                    row.warehouse = warehouse;
                });
                frappe.set_route("Form", "Material Request", mr.name);
            }));
        }

        // =====================================================================
        // 4. COST OPTIMIZATION STUDIO
        // =====================================================================
        mount_cost_optimization($root, params) {
            const curTotal = flt(this.context?.current_bom?.total_cost || 0);
            const sliderMin = Math.max(1, Math.round(curTotal * 0.5));
            const sliderMax = Math.max(10, Math.round(curTotal * 1.2) || 1000);
            const initTarget = params.target_cost || (params.reduction_pct && curTotal ? Math.round(curTotal * (1 - params.reduction_pct / 100)) : "");
            let selectedIdx = 1;
            let loadedProposals = [];
            let lastSig = null;

            $root.html(`
                <div class="obs-ctrl-bar">
                    <div class="obs-ctrl-group" style="flex:1;min-width:190px;">
                        <label>${__("Target Cost")}</label>
                        <input type="range" class="obs-range co-slider" min="${sliderMin}" max="${sliderMax}" value="${initTarget || Math.round(curTotal * 0.9) || sliderMin}" style="flex:1;">
                        <input type="number" class="obs-field num co-target" value="${initTarget}" placeholder="${__("Auto")}" style="width:82px;">
                    </div>
                    <div class="obs-ctrl-group">
                        <label>${__("Reduction %")}</label>
                        <input type="number" class="obs-field num co-red" value="${params.reduction_pct || ""}" placeholder="10" style="width:62px;">
                    </div>
                    <button type="button" class="obs-btn sm co-regen">${__("Analyze")}</button>
                </div>
                <div class="obs-svg-stage co-chart" style="margin-bottom:10px;"></div>
                <div class="obs-cost-grid co-cards"></div>
                <div class="co-compare-wrap" style="margin-top:12px;"></div>
                <div class="obs-action-bar">
                    <button type="button" class="obs-btn primary sm co-create">${__("Create Draft BOM from Selected")}</button>
                </div>
            `);

            const renderChart = (proposals) => {
                if (!proposals.length) return;
                const maxVal = Math.max(...proposals.map(p => flt(p.total_cost)), 1);
                const w = 520, rowH = 34, padL = 110, padR = 90, barW = w - padL - padR;
                const h = proposals.length * rowH + 28;
                const bars = proposals.map((p, i) => {
                    const y = 12 + i * rowH;
                    const matW = (flt(p.material_cost) / maxVal) * barW;
                    const opW = (flt(p.operating_cost) / maxVal) * barW;
                    return `
                        <g style="cursor:pointer;" class="co-bar-row" data-idx="${i}">
                            <text x="${padL - 8}" y="${y + 15}" text-anchor="end" font-size="11" font-weight="${i === selectedIdx ? 700 : 500}" fill="var(--obs-text)">${esc(p.name)}</text>
                            <rect x="${padL}" y="${y + 4}" width="${matW}" height="16" rx="3" fill="#38bdf8" fill-opacity="0.85"/>
                            <rect x="${padL + matW}" y="${y + 4}" width="${opW}" height="16" rx="2" fill="#8b5cf6" fill-opacity="0.85"/>
                            <text x="${padL + matW + opW + 6}" y="${y + 15}" font-size="10.5" font-weight="600" fill="var(--obs-text-2)">${fmt_curr(p.total_cost, this.context?.company)}</text>
                        </g>
                    `;
                }).join("");
                $root.find(".co-chart").html(`
                    <svg viewBox="0 0 ${w} ${h}">
                        ${bars}
                        <circle cx="${padL}" cy="${h - 8}" r="4" fill="#38bdf8"/><text x="${padL + 8}" y="${h - 4}" font-size="10" fill="var(--obs-muted)">Material</text>
                        <circle cx="${padL + 70}" cy="${h - 8}" r="4" fill="#8b5cf6"/><text x="${padL + 78}" y="${h - 4}" font-size="10" fill="var(--obs-muted)">Operations</text>
                    </svg>
                `);
                $root.find(".co-bar-row").on("click", (e) => selectCard(Number($(e.currentTarget).data("idx"))));
            };

            const renderComparisonTable = (proposal) => {
                if (!proposal) return;
                const company = this.context?.company;
                const curItems = this.context?.current_bom?.items || [];
                const curMap = Object.fromEntries(curItems.map(i => [i.item_code, i]));
                const rows = (proposal.items || []).map(item => {
                    const origCode = item.original_item || item.item_code;
                    const orig = curMap[origCode];
                    const changed = item.is_alternative || (orig && (flt(orig.rate) !== flt(item.rate) || flt(orig.qty) !== flt(item.qty)));
                    const delta = orig ? (flt(item.qty) * flt(item.rate)) - (flt(orig.qty) * flt(orig.rate)) : 0;
                    return `
                        <tr class="${changed ? "diff-modified" : ""}">
                            <td class="mono">${esc(origCode)}</td>
                            <td class="mono">${esc(item.item_code)}${item.is_alternative ? ` <span class="obs-pill blue">ALT</span>` : ""}</td>
                            <td class="mono">${orig ? fmt_curr(orig.rate, company) : "—"}</td>
                            <td class="mono">${fmt_curr(item.rate, company)}</td>
                            <td class="mono" style="color:${delta < 0 ? "var(--obs-green)" : delta > 0 ? "var(--obs-red)" : "var(--obs-muted)"};">${delta >= 0 ? "+" : ""}${fmt_curr(delta, company)}</td>
                        </tr>
                    `;
                }).join("");
                $root.find(".co-compare-wrap").html(`
                    <div style="font-size:11px;font-weight:600;color:var(--obs-text-2);margin-bottom:6px;">${__("Before vs After Material Table")} — ${esc(proposal.name)}</div>
                    <div style="overflow-x:auto;border:1px solid var(--obs-border);border-radius:8px;max-height:220px;overflow-y:auto;">
                        <table class="obs-table"><thead><tr><th>Current Item</th><th>Proposed Item</th><th>Old Rate</th><th>New Rate</th><th>Line Δ</th></tr></thead><tbody>${rows}</tbody></table>
                    </div>
                `);
            };

            const selectCard = (idx) => {
                selectedIdx = idx;
                $root.find(".obs-cost-card").removeClass("selected").filter(`[data-idx="${idx}"]`).addClass("selected");
                renderChart(loadedProposals);
                renderComparisonTable(loadedProposals[idx]);
            };

            const fetchProposals = (target, reduction) => {
                if (!target && reduction && curTotal > 0) target = Math.round(curTotal * (1 - reduction / 100));
                const sig = JSON.stringify([this.context_args(), target || null, reduction || null]);
                if (sig === lastSig) return;
                lastSig = sig;
                frappe.call("obsidian.ai_bom.execute_action", {
                    action: "optimize_cost",
                    parameters: { ...this.context_args(), target_cost: target || null, reduction_pct: reduction || null },
                }).then(this.guard(r => {
                    if (lastSig !== sig) return;
                    loadedProposals = r.message?.proposals || [];
                    const company = this.context?.company;
                    const anyChanged = loadedProposals.some(p => (p.items || []).some(i => i.is_alternative));

                    $root.find(".co-cards").html(loadedProposals.map((p, idx) => {
                        const altCount = (p.items || []).filter(i => i.is_alternative).length;
                        return `
                            <div class="obs-cost-card ${idx === selectedIdx ? "selected" : ""}" data-idx="${idx}">
                                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                                    <strong style="font-size:12.5px;">${esc(p.name)}</strong>
                                    <span class="obs-pill ${p.savings > 0 ? "green" : p.savings < 0 ? "red" : ""}">${p.savings > 0 ? `Save ${p.savings_pct}%` : p.savings < 0 ? `+${Math.abs(p.savings_pct)}%` : __("Baseline")}</span>
                                </div>
                                <div class="obs-mono" style="font-size:15px;font-weight:700;margin-bottom:4px;">${fmt_curr(p.total_cost, company)}</div>
                                <div style="font-size:10.5px;color:var(--obs-text-2);">${__("Mat")}: ${fmt_curr(p.material_cost, company)} · ${__("Ops")}: ${fmt_curr(p.operating_cost, company)}</div>
                                <div style="font-size:10.5px;color:var(--obs-muted);margin-top:4px;">${altCount ? `${altCount} ${__("substituted component(s)")}` : (!anyChanged ? __("No ERP Item Alternatives configured") : __("Unchanged components"))}</div>
                            </div>
                        `;
                    }).join(""));

                    $root.find(".obs-cost-card").on("click", (e) => selectCard(Number($(e.currentTarget).data("idx"))));
                    selectCard(Math.min(selectedIdx, Math.max(0, loadedProposals.length - 1)));
                })).catch(() => { lastSig = null; });
            };

            $root.find(".co-slider").on("input", (e) => {
                $root.find(".co-target").val(e.currentTarget.value);
            });
            $root.find(".co-slider").on("change", (e) => {
                fetchProposals(flt(e.currentTarget.value) || null, flt($root.find(".co-red").val()) || null);
            });
            $root.find(".co-regen").on("click", () => {
                fetchProposals(flt($root.find(".co-target").val()) || null, flt($root.find(".co-red").val()) || null);
            });
            $root.find(".co-create").on("click", () => {
                const chosen = loadedProposals[selectedIdx];
                if (!chosen) return;
                this.create_new_bom({
                    item_code: this.frm.doc.item,
                    reference_bom: this.context_args().bom_name,
                    items: chosen.items,
                });
            });

            fetchProposals(flt(initTarget) || null, flt(params.reduction_pct) || null);
        }

        // =====================================================================
        // 5. SIZE GRADING STUDIO
        // =====================================================================
        mount_size_grading($root, params, response) {
            const refSize = response.reference_size || params.reference_size || this.get_shoe_size() || "";
            const defaultTargets = (params.target_sizes && params.target_sizes.length)
                ? params.target_sizes.map(String)
                : ["7", "8", "9", "10"];
            let variants = response.variants || [];
            let activeSize = defaultTargets[0];
            let checkedSizes = new Set(defaultTargets);
            let lastSig = null;

            $root.html(`
                <div class="obs-ctrl-bar">
                    <div class="obs-ctrl-group"><label>${__("Ref Size")}</label><input type="text" class="obs-field num sg-ref" value="${esc(refSize)}" style="width:64px;"></div>
                    <div class="obs-ctrl-group" style="flex:1;min-width:170px;"><label>${__("Target Sizes")}</label><input type="text" class="obs-field sg-targets" value="${esc(defaultTargets.join(","))}" placeholder="7,8,9,10" style="width:100%;"></div>
                    <button type="button" class="obs-btn sm sg-regen">${__("Calculate Grading")}</button>
                </div>
                <div class="sg-error" style="display:none;padding:9px 11px;border-radius:8px;background:var(--obs-amber-soft);color:var(--obs-amber);font-size:11.5px;margin-bottom:10px;"></div>
                <div class="obs-size-grid sg-grid"></div>
                <div class="obs-svg-stage sg-chart" style="margin-top:10px;"></div>
                <div class="sg-inspector" style="margin-top:10px;"></div>
                <div class="obs-action-bar">
                    <button type="button" class="obs-btn primary sm sg-create-sel">${__("Create Selected Draft BOMs")}</button>
                    <button type="button" class="obs-btn sm sg-create-all">${__("Create All Sizes")}</button>
                </div>
            `);

            const shoeGlyph = (scale = 1) => `
                <svg width="${Math.round(46 * scale)}" height="${Math.round(24 * scale)}" viewBox="0 0 60 32" style="margin:2px auto;display:block;transition:transform 220ms ease;">
                    <path d="M6 25 L8 10 C12 9 18 14 24 15 C30 16 34 11 38 9 C45 16 51 19 56 22 C57 25 53 27 46 27 L8 27 Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.6"/>
                </svg>`;

            const renderChart = (list) => {
                if (!list.length) { $root.find(".sg-chart").empty(); return; }
                const w = 520, h = 150, pad = 34;
                const costs = list.map(v => flt(v.total_cost));
                const minC = Math.min(...costs), maxC = Math.max(...costs), range = (maxC - minC) || 1;
                const bw = Math.max(24, Math.min(54, (w - pad * 2) / list.length - 14));
                const step = (w - pad * 2) / list.length;

                const bars = list.map((v, i) => {
                    const x = pad + i * step + (step - bw) / 2;
                    const barH = 26 + ((flt(v.total_cost) - minC) / range) * (h - 70);
                    const y = h - 26 - barH;
                    const isSel = String(v.size) === String(activeSize);
                    return `
                        <g class="sg-bar" data-size="${esc(v.size)}" style="cursor:pointer;">
                            <rect x="${x}" y="${y}" width="${bw}" height="${barH}" rx="4" fill="${isSel ? "#38bdf8" : "#8b5cf6"}" fill-opacity="${isSel ? 0.9 : 0.55}"/>
                            <text x="${x + bw / 2}" y="${y - 5}" text-anchor="middle" font-size="9.5" fill="var(--obs-text-2)">${fmt_curr(v.total_cost, this.context?.company)}</text>
                            <text x="${x + bw / 2}" y="${h - 10}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--obs-text)">Size ${esc(v.size)}</text>
                        </g>
                    `;
                }).join("");
                $root.find(".sg-chart").html(`<svg viewBox="0 0 ${w} ${h}">${bars}</svg>`);
                $root.find(".sg-bar").on("click", (e) => selectSize(String($(e.currentTarget).data("size"))));
            };

            const selectSize = (size) => {
                activeSize = size;
                $root.find(".obs-size-card").removeClass("selected").filter(`[data-size="${size}"]`).addClass("selected");
                renderChart(variants);
                const v = variants.find(x => String(x.size) === String(size));
                if (!v) return;
                $root.find(".sg-inspector").html(`
                    <div style="font-size:11px;font-weight:600;color:var(--obs-text-2);margin-bottom:6px;">
                        ${__("Size")} ${esc(v.size)} — <span class="obs-mono">${esc(v.item_code)}</span>
                    </div>
                    <div style="overflow-x:auto;border:1px solid var(--obs-border);border-radius:8px;max-height:200px;overflow-y:auto;">
                        ${this.build_simple_material_table(v.materials || [], this.context?.company)}
                    </div>
                `);
            };

            const paint = (list) => {
                variants = list;
                const refCost = flt(this.context?.current_bom?.raw_material_cost || list[0]?.total_cost || 0);
                const minSz = Math.min(...list.map(v => flt(v.size) || 8), 8);
                $root.find(".sg-grid").html(list.map((v, idx) => {
                    const diff = flt(v.total_cost) - refCost;
                    const pct = refCost ? (diff / refCost) * 100 : 0;
                    const scale = 0.85 + Math.max(0, (flt(v.size) - minSz)) * 0.06;
                    return `
                        <div class="obs-size-card ${String(v.size) === String(activeSize) ? "selected" : ""}" data-size="${esc(v.size)}">
                            <input type="checkbox" class="sg-chk" data-size="${esc(v.size)}" ${checkedSizes.has(String(v.size)) ? "checked" : ""} style="position:absolute;top:7px;right:7px;">
                            <div style="color:var(--obs-blue);">${shoeGlyph(Math.min(1.2, scale))}</div>
                            <div style="font-size:14px;font-weight:700;">Size ${esc(v.size)}</div>
                            <div class="obs-mono" style="font-size:11.5px;margin-top:2px;">${fmt_curr(v.total_cost, this.context?.company)}</div>
                            <div style="font-size:10px;color:${diff <= 0 ? "var(--obs-green)" : "var(--obs-amber)"};margin-top:2px;">${diff >= 0 ? "+" : ""}${pct.toFixed(1)}%</div>
                        </div>
                    `;
                }).join(""));

                $root.find(".obs-size-card").on("click", (e) => {
                    if ($(e.target).hasClass("sg-chk")) return;
                    selectSize(String($(e.currentTarget).data("size")));
                });
                $root.find(".sg-chk").on("change", (e) => {
                    const sz = String($(e.currentTarget).data("size"));
                    if (e.currentTarget.checked) checkedSizes.add(sz);
                    else checkedSizes.delete(sz);
                });
                if (list.length) selectSize(list.some(v => String(v.size) === String(activeSize)) ? activeSize : String(list[0].size));
                else { $root.find(".sg-chart, .sg-inspector").empty(); }
            };

            const load = (ref, targets) => {
                const bomName = this.context_args().bom_name;
                if (!bomName) {
                    $root.find(".sg-error").text(__("Save this BOM as an approved reference first to generate size variants.")).show();
                    return;
                }
                const sig = JSON.stringify([bomName, ref, targets]);
                if (sig === lastSig) return;
                lastSig = sig;
                $root.find(".sg-error").hide();
                frappe.call("obsidian.ai_bom.execute_action", {
                    action: "size_grade",
                    parameters: { reference_bom: bomName, target_sizes: targets, reference_size: ref },
                }).then(this.guard(r => {
                    if (lastSig !== sig) return;
                    if (r.message?.error) {
                        $root.find(".sg-error").text(r.message.error).show();
                        paint([]);
                        return;
                    }
                    paint(r.message?.variants || []);
                })).catch(() => { lastSig = null; });
            };

            const batchCreate = async (sizes) => {
                const selected = variants.filter(v => sizes.includes(String(v.size)));
                if (!selected.length) return frappe.msgprint(__("Select at least one graded size."));
                if (!window.confirm(__("Create {0} separate Draft BOM(s)?", [selected.length]))) return;
                const created = [];
                for (const v of selected) {
                    const name = await this.create_new_bom({
                        reference_bom: this.context_args().bom_name,
                        item_code: v.item_code,
                        items: v.materials,
                        operations: this.context?.current_bom?.operations || [],
                        quantity: 1,
                        uom: this.context?.current_bom?.uom || "Pair",
                        company: this.frm.doc.company,
                    }, null, true);
                    if (name) created.push({ size: v.size, name });
                }
                if (created.length) {
                    const $res = $(`
                        <div class="obs-card"><div class="obs-card-head"><div class="obs-card-title"><span class="obs-card-icon green">${OBS_ICONS.check}</span>${__("Batch Size BOMs Created")}</div></div>
                        <div class="obs-card-body">${created.map(c => `<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;"><span>Size ${esc(c.size)} · <strong class="obs-mono">${esc(c.name)}</strong></span><button type="button" class="obs-btn sm" onclick="frappe.set_route('Form','BOM','${esc(c.name)}')">${__("Open")}</button></div>`).join("")}</div></div>
                    `);
                    this.insert_chat_card($res);
                }
            };

            $root.find(".sg-regen").on("click", () => {
                const targets = $root.find(".sg-targets").val().split(",").map(s => s.trim()).filter(Boolean);
                checkedSizes = new Set(targets);
                load($root.find(".sg-ref").val(), targets);
            });
            $root.find(".sg-create-sel").on("click", () => batchCreate(Array.from(checkedSizes)));
            $root.find(".sg-create-all").on("click", () => batchCreate(variants.map(v => String(v.size))));

            if (variants.length) paint(variants);
            else load(refSize, defaultTargets);
        }

        // =====================================================================
        // 6. VIRTUAL PRODUCTION FLOW
        // =====================================================================
        mount_production_flow($root, params, response) {
            const ops = params.operations || response.operations || this.context?.current_bom?.operations || [];
            if (!ops.length) {
                $root.html(`<div style="padding:16px;text-align:center;font-size:12px;color:var(--obs-muted);">${__("No BOM operations defined yet. Add operations to visualize the production line.")}</div>`);
                return;
            }
            const totalMins = ops.reduce((s, o) => s + flt(o.time_in_mins), 0);
            const totalCost = ops.reduce((s, o) => s + flt(o.operating_cost), 0);
            let cur = 0, playing = false, timer = null, speedMs = 1500;

            const opIcon = (name = "") => {
                const t = name.toLowerCase();
                if (t.includes("cut")) return OBS_ICONS.cutting;
                if (t.includes("stitch") || t.includes("sew")) return OBS_ICONS.flow;
                if (t.includes("assem") || t.includes("last")) return OBS_ICONS.assembly;
                if (t.includes("pack")) return OBS_ICONS.twin;
                return OBS_ICONS.spark;
            };

            $root.html(`
                <div class="obs-ctrl-bar" style="justify-content:space-between;">
                    <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">
                        <button type="button" class="obs-btn sm pf-restart">⏮</button>
                        <button type="button" class="obs-btn sm pf-prev">⏪</button>
                        <button type="button" class="obs-btn primary sm pf-play">▶ ${__("Simulate")}</button>
                        <button type="button" class="obs-btn danger sm pf-pause" style="display:none;">⏸ ${__("Pause")}</button>
                        <button type="button" class="obs-btn sm pf-next">⏩</button>
                        <select class="obs-field pf-speed" style="padding:3px 6px;">
                            <option value="2200">0.5×</option>
                            <option value="1500" selected>1×</option>
                            <option value="750">2×</option>
                        </select>
                    </div>
                    <div style="font-size:11px;color:var(--obs-text-2);font-variant-numeric:tabular-nums;">
                        <strong>${__("Total Operation Time")}:</strong> ${fmt_num(totalMins, 1)} min · <strong>${fmt_curr(totalCost, this.context?.company)}</strong>
                    </div>
                </div>
                <input type="range" class="obs-range pf-seek" min="0" max="${ops.length - 1}" value="0" style="width:100%;margin-bottom:8px;">
                <div class="obs-flow-rail pf-rail">
                    ${ops.map((op, i) => `
                        ${i > 0 ? `<div class="obs-flow-link" data-link="${i - 1}"></div>` : ""}
                        <div class="obs-flow-node ${i === 0 ? "active reached" : ""}" data-step="${i}">
                            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
                                <span style="color:var(--obs-blue);">${opIcon(op.operation)}</span>
                                <span class="obs-pill">#${i + 1}</span>
                            </div>
                            <div style="font-size:12px;font-weight:700;">${esc(op.operation)}</div>
                            <div style="font-size:10.5px;color:var(--obs-muted);margin-top:2px;">${esc(op.workstation || __("Unassigned WS"))}</div>
                            <div class="obs-mono" style="font-size:10.5px;margin-top:4px;color:var(--obs-text-2);">${flt(op.time_in_mins)} min · ${fmt_curr(op.operating_cost, this.context?.company)}</div>
                        </div>
                    `).join("")}
                </div>
                <div class="pf-inspector" style="margin-top:10px;padding:10px 12px;border-radius:10px;background:var(--obs-surface-2);border:1px solid var(--obs-border);font-size:11.5px;"></div>
                <div class="obs-action-bar">
                    <button type="button" class="obs-btn primary sm pf-apply">${__("Apply Operations to BOM")}</button>
                </div>
            `);

            const setStep = (idx) => {
                cur = idx;
                $root.find(".pf-seek").val(idx);
                $root.find(".obs-flow-node").each((i, el) => {
                    $(el).toggleClass("active", i === idx).toggleClass("reached", i <= idx);
                });
                $root.find(".obs-flow-link").each((i, el) => {
                    $(el).toggleClass("lit", i < idx);
                });
                const op = ops[idx];
                const share = totalMins > 0 ? (flt(op.time_in_mins) / totalMins) * 100 : 0;
                $root.find(".pf-inspector").html(`
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;">
                        <div><span style="font-size:10px;color:var(--obs-muted);display:block;">${__("ACTIVE OPERATION")}</span><strong>${esc(op.operation)}</strong></div>
                        <div><span style="font-size:10px;color:var(--obs-muted);display:block;">${__("WORKSTATION")}</span><strong>${esc(op.workstation || "—")}</strong></div>
                        <div><span style="font-size:10px;color:var(--obs-muted);display:block;">${__("DURATION / SHARE")}</span><strong class="obs-mono">${flt(op.time_in_mins)} min (${share.toFixed(0)}%)</strong></div>
                        <div><span style="font-size:10px;color:var(--obs-muted);display:block;">${__("OP COST")}</span><strong class="obs-mono">${fmt_curr(op.operating_cost, this.context?.company)}</strong></div>
                    </div>
                `);
            };

            const pause = () => { playing = false; $root.find(".pf-play").show(); $root.find(".pf-pause").hide(); if (timer) clearInterval(timer); timer = null; };
            const play = () => {
                pause();
                playing = true;
                $root.find(".pf-play").hide(); $root.find(".pf-pause").show();
                timer = setInterval(() => { if (cur < ops.length - 1) setStep(cur + 1); else pause(); }, speedMs);
                this.simulation_timers.push(timer);
            };

            $root.find(".pf-play").on("click", play);
            $root.find(".pf-pause").on("click", pause);
            $root.find(".pf-restart").on("click", () => { pause(); setStep(0); });
            $root.find(".pf-prev").on("click", () => { pause(); setStep(Math.max(0, cur - 1)); });
            $root.find(".pf-next").on("click", () => { pause(); setStep(Math.min(ops.length - 1, cur + 1)); });
            $root.find(".pf-seek").on("input", (e) => { pause(); setStep(parseInt(e.currentTarget.value, 10)); });
            $root.find(".pf-speed").on("change", (e) => { speedMs = parseInt(e.currentTarget.value, 10) || 1500; if (playing) play(); });
            $root.find(".obs-flow-node").on("click", (e) => { pause(); setStep(Number($(e.currentTarget).data("step"))); });
            $root.find(".pf-apply").on("click", () => {
                if (this.frm.doc.docstatus !== 0) return frappe.msgprint(__("Cannot modify a submitted BOM."));
                this.remember_rows();
                this.frm.set_value("with_operations", 1);
                this.replace_rows(ops, "operations");
                frappe.show_alert({ message: __("Operations applied to draft BOM."), indicator: "green" });
            });

            setStep(0);
        }

        // =====================================================================
        // 7. WHAT-IF SIMULATOR
        // =====================================================================
        mount_what_if($root, params) {
            const initLeather = params.leather_allowance ?? 0;
            const initQty = params.production_qty || 100;
            const initPrice = params.price_change || 0;

            $root.html(`
                <div class="obs-ctrl-bar" style="flex-direction:column;align-items:stretch;gap:8px;">
                    <div class="obs-ctrl-group" style="justify-content:space-between;">
                        <label style="min-width:145px;">${__("Additional Leather %")}</label>
                        <input type="range" class="obs-range wi-l-r" min="0" max="30" step="0.5" value="${initLeather}" style="flex:1;">
                        <input type="number" class="obs-field num wi-l" min="0" max="30" step="0.5" value="${initLeather}">
                    </div>
                    <div class="obs-ctrl-group" style="justify-content:space-between;">
                        <label style="min-width:145px;">${__("Production Qty")}</label>
                        <input type="range" class="obs-range wi-q-r" min="1" max="1000" value="${initQty}" style="flex:1;">
                        <input type="number" class="obs-field num wi-q" min="1" max="100000" value="${initQty}">
                    </div>
                    <div class="obs-ctrl-group" style="justify-content:space-between;">
                        <label style="min-width:145px;">${__("Material Price Δ %")}</label>
                        <input type="range" class="obs-range wi-p-r" min="-50" max="100" step="1" value="${initPrice}" style="flex:1;">
                        <input type="number" class="obs-field num wi-p" min="-50" max="100" step="1" value="${initPrice}">
                    </div>
                </div>
                <div class="wi-results"></div>
                <div class="obs-action-bar">
                    <button type="button" class="obs-btn primary sm wi-apply">${__("Apply Simulation to Draft BOM")}</button>
                </div>
            `);

            let lastSimItems = [];
            const calc = () => {
                const leather = flt($root.find(".wi-l").val());
                const qty = Math.max(1, cint($root.find(".wi-q").val()) || 1);
                const price = flt($root.find(".wi-p").val());
                const orig = this.context?.current_bom || { items: [], operations: [], quantity: 1 };
                const company = this.context?.company;

                lastSimItems = (orig.items || []).map(item => {
                    let nq = flt(item.qty);
                    if (classify_material(item.item_code, item.item_name) === "leather") {
                        nq = nq * (1 + leather / 100);
                    }
                    const nr = flt(item.rate) * (1 + price / 100);
                    return { ...item, qty: nq, rate: nr, amount: nq * nr };
                });

                const factor = qty / (flt(orig.quantity) || 1);
                const origMat = (orig.items || []).reduce((s, i) => s + flt(i.qty) * flt(i.rate), 0) * factor;
                const simMat = lastSimItems.reduce((s, i) => s + i.amount, 0) * factor;
                const opCost = (orig.operations || []).reduce((s, o) => s + flt(o.operating_cost), 0) * factor;
                const origTot = origMat + opCost;
                const simTot = simMat + opCost;
                const deltaTot = simTot - origTot;
                const maxVal = Math.max(origTot, simTot, 1);

                const diffRows = (orig.items || []).map((o, idx) => {
                    const s = lastSimItems[idx];
                    if (!s) return "";
                    const dCost = (s.amount - flt(o.qty) * flt(o.rate)) * factor;
                    return `
                        <tr class="${Math.abs(dCost) > 1e-4 ? "diff-modified" : ""}">
                            <td class="mono">${esc(o.item_code)}</td>
                            <td class="mono">${fmt_num(flt(o.qty) * factor, 3)}</td>
                            <td class="mono">${fmt_num(s.qty * factor, 3)}</td>
                            <td class="mono">${fmt_curr(flt(o.qty) * flt(o.rate) * factor, company)}</td>
                            <td class="mono">${fmt_curr(s.amount * factor, company)}</td>
                            <td class="mono" style="color:${dCost > 0 ? "var(--obs-red)" : dCost < 0 ? "var(--obs-green)" : "var(--obs-muted)"};">${dCost >= 0 ? "+" : ""}${fmt_curr(dCost, company)}</td>
                        </tr>
                    `;
                }).join("");

                $root.find(".wi-results").html(`
                    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:10px;">
                        <div class="obs-kpi"><div class="obs-kpi-label">${__("Original Batch")} (${qty} units)</div><div class="obs-kpi-val">${fmt_curr(origTot, company)}</div><div style="font-size:10.5px;color:var(--obs-muted);">${__("Mat")}: ${fmt_curr(origMat, company)}</div></div>
                        <div class="obs-kpi" style="border-color:${deltaTot <= 0 ? "var(--obs-green)" : "var(--obs-amber)"};"><div class="obs-kpi-label">${__("Simulated Batch")}</div><div class="obs-kpi-val">${fmt_curr(simTot, company)} <span style="font-size:11px;color:${deltaTot <= 0 ? "var(--obs-green)" : "var(--obs-red)"};">(${deltaTot >= 0 ? "+" : ""}${fmt_curr(deltaTot, company)})</span></div><div style="font-size:10.5px;color:var(--obs-muted);">${__("Mat")}: ${fmt_curr(simMat, company)}</div></div>
                    </div>
                    <div class="obs-svg-stage" style="margin-bottom:10px;">
                        <svg viewBox="0 0 460 66">
                            <text x="6" y="20" font-size="10.5" fill="var(--obs-text-2)">Original</text>
                            <rect x="78" y="8" width="${(origTot / maxVal) * 280}" height="16" rx="3" fill="#64748b"/>
                            <text x="${84 + (origTot / maxVal) * 280}" y="20" font-size="10" fill="var(--obs-text)">${fmt_curr(origTot, company)}</text>
                            <text x="6" y="48" font-size="10.5" fill="var(--obs-text-2)">Simulated</text>
                            <rect x="78" y="36" width="${(simTot / maxVal) * 280}" height="16" rx="3" fill="${deltaTot <= 0 ? "#10b981" : "#38bdf8"}"/>
                            <text x="${84 + (simTot / maxVal) * 280}" y="48" font-size="10" fill="var(--obs-text)">${fmt_curr(simTot, company)}</text>
                        </svg>
                    </div>
                    <div style="overflow-x:auto;border:1px solid var(--obs-border);border-radius:8px;max-height:200px;overflow-y:auto;">
                        <table class="obs-table"><thead><tr><th>Item</th><th>Orig Qty</th><th>Sim Qty</th><th>Orig Cost</th><th>Sim Cost</th><th>Δ Cost</th></tr></thead><tbody>${diffRows}</tbody></table>
                    </div>
                `);
            };

            const bindPair = (rCls, nCls) => {
                $root.find(rCls).on("input", (e) => { $root.find(nCls).val(e.currentTarget.value); calc(); });
                $root.find(nCls).on("input", (e) => { $root.find(rCls).val(e.currentTarget.value); calc(); });
            };
            bindPair(".wi-l-r", ".wi-l");
            bindPair(".wi-q-r", ".wi-q");
            bindPair(".wi-p-r", ".wi-p");

            $root.find(".wi-apply").on("click", () => {
                if (this.frm.doc.docstatus !== 0) return frappe.msgprint(__("Submitted BOMs cannot be edited directly."));
                const leather = flt($root.find(".wi-l").val());
                if (leather <= 0) return frappe.msgprint(__("Adjust Additional Leather % above 0 to apply material quantity changes to the BOM."));
                this.remember_rows();
                const updated = (this.frm.doc.items || []).map(row => {
                    const next = { ...row };
                    if (classify_material(row.item_code, row.item_name) === "leather") {
                        next.qty = Math.round(flt(row.qty) * (1 + leather / 100) * 1e6) / 1e6;
                    }
                    return next;
                });
                this.replace_rows(updated, "items");
                frappe.show_alert({ message: __("Applied +{0}% leather allowance to draft BOM.", [leather]), indicator: "green" });
            });

            calc();
        }

        // =====================================================================
        // DRAWERS: MANUFACTURING MEMORY & SNAPSHOT HISTORY
        // =====================================================================
        toggle_drawer(name) {
            if (this.active_drawer === name) this.close_drawer();
            else this.open_drawer(name);
        }

        close_drawer() {
            this.active_drawer = null;
            this.$panel?.find(".obs-drawer").removeClass("open");
            this.$panel?.find(".obs-btn-memory, .obs-btn-history").removeClass("active");
        }

        open_drawer(name, prefill = null) {
            this.active_drawer = name;
            this.$panel.find(".obs-drawer").removeClass("open");
            this.$panel.find(".obs-btn-memory, .obs-btn-history").removeClass("active");
            if (name === "memory") {
                this.$panel.find(".obs-btn-memory").addClass("active");
                this.$panel.find(".obs-drawer-memory").addClass("open");
                this.render_memory_drawer(prefill);
            } else if (name === "history") {
                this.$panel.find(".obs-btn-history").addClass("active");
                this.$panel.find(".obs-drawer-history").addClass("open");
                this.render_history_drawer();
            }
        }

        async load_memory() {
            if (!frappe.model.can_read("AI BOM Memory")) {
                this.memory_items = [];
                return [];
            }
            const family = this.context?.current_item?.variant_of || this.frm.doc.item || null;
            try {
                const filters = {};
                if (this.frm.doc.company) filters.company = this.frm.doc.company;
                if (family) filters.product_family = ["in", [family, ""]];
                const r = await frappe.call("frappe.client.get_list", {
                    doctype: "AI BOM Memory",
                    filters,
                    fields: ["name", "memory_type", "key", "value", "description", "product_family", "material_category", "status", "is_active", "approved_by", "approved_on", "owner"],
                    order_by: "modified desc",
                    limit_page_length: 50,
                });
                this.memory_items = r.message || [];
            } catch (e) {
                try {
                    const r2 = await frappe.call("obsidian.ai_bom.get_manufacturing_memory", { company: this.frm.doc.company, product_family: family });
                    this.memory_items = r2.message || [];
                } catch (_) {
                    this.memory_items = [];
                }
            }
            const activeCount = this.memory_items.filter(m => m.is_active || m.status === "Active").length;
            this.$panel?.find(".obs-mem-count").text(activeCount).toggle(activeCount > 0);
            return this.memory_items;
        }

        async render_memory_drawer(prefill = null) {
            const $d = this.$panel.find(".obs-drawer-memory");
            $d.html(`
                <div class="obs-drawer-head">
                    <div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px;">${OBS_ICONS.memory}<span>${__("Manufacturing Memory")}</span></div>
                    <button type="button" class="obs-icon-btn obs-drawer-close">${OBS_ICONS.close}</button>
                </div>
                <div class="obs-drawer-body"><div style="font-size:12px;color:var(--obs-muted);">${__("Loading authorized knowledge…")}</div></div>
            `);
            $d.find(".obs-drawer-close").on("click", () => this.close_drawer());

            if (!frappe.model.can_read("AI BOM Memory")) {
                $d.find(".obs-drawer-body").html(`<div style="font-size:12px;color:var(--obs-muted);">${__("You do not have permission to view Manufacturing Memory records.")}</div>`);
                return;
            }

            const memories = await this.load_memory();
            let filter = "all";
            const canWrite = frappe.model.can_write("AI BOM Memory");
            const canCreate = frappe.model.can_create("AI BOM Memory");

            const formatVal = (raw) => {
                try {
                    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
                    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
                        return Object.entries(parsed).map(([k, v]) => `<div><span style="color:var(--obs-muted);">${esc(k)}:</span> <strong class="obs-mono">${esc(typeof v === "object" ? JSON.stringify(v) : v)}</strong></div>`).join("");
                    }
                    return `<span class="obs-mono">${esc(String(parsed))}</span>`;
                } catch (_) {
                    return `<span class="obs-mono">${esc(String(raw || ""))}</span>`;
                }
            };

            const paintList = () => {
                const list = memories.filter(m => {
                    const st = m.status || (m.is_active ? "Active" : "Pending Approval");
                    if (filter === "approved") return st === "Active" || m.is_active === 1;
                    if (filter === "pending") return st === "Pending Approval";
                    if (filter === "archived") return st === "Archived" || st === "Rejected";
                    return true;
                });

                const cards = list.map(m => {
                    const st = m.status || (m.is_active ? "Active" : "Pending Approval");
                    const tone = (st === "Active" || m.is_active) ? "green" : st === "Pending Approval" ? "amber" : "";
                    return `
                        <div class="obs-card" style="padding:10px 12px;">
                            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                                <strong style="font-size:12px;" class="obs-mono">${esc(m.key)}</strong>
                                <span class="obs-pill ${tone}">${esc(st === "Active" ? __("Approved") : st)}</span>
                            </div>
                            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">
                                <span class="obs-pill violet">${esc(m.memory_type)}</span>
                                ${m.product_family ? `<span class="obs-pill">${esc(m.product_family)}</span>` : ""}
                                ${m.material_category ? `<span class="obs-pill blue">${esc(m.material_category)}</span>` : ""}
                            </div>
                            <div style="font-size:11px;background:var(--obs-surface-2);padding:6px 8px;border-radius:6px;">${formatVal(m.value)}</div>
                            ${m.description ? `<div style="font-size:11px;color:var(--obs-text-2);margin-top:5px;">${esc(m.description)}</div>` : ""}
                            <div style="font-size:10px;color:var(--obs-muted);margin-top:5px;">
                                ${m.approved_by ? `${__("Approved by")} ${esc(m.approved_by)} · ${frappe.datetime.str_to_user(m.approved_on)}` : `${__("Created by")} ${esc(m.owner || "")}`}
                            </div>
                            ${canWrite && st === "Pending Approval" ? `
                                <div class="obs-action-bar" style="margin-top:8px;">
                                    <button type="button" class="obs-btn success sm mem-approve" data-name="${esc(m.name)}">${__("Approve")}</button>
                                    <button type="button" class="obs-btn danger sm mem-reject" data-name="${esc(m.name)}">${__("Reject")}</button>
                                </div>
                            ` : ""}
                        </div>
                    `;
                }).join("") || `<div style="padding:18px;text-align:center;font-size:12px;color:var(--obs-muted);">${__("No manufacturing memory entries in this filter.")}</div>`;

                $d.find(".mem-list-host").html(cards);
                $d.find(".mem-approve, .mem-reject").on("click", async (e) => {
                    const $b = $(e.currentTarget);
                    const name = $b.data("name");
                    const approve = $b.hasClass("mem-approve");
                    try {
                        await frappe.call("frappe.client.set_value", {
                            doctype: "AI BOM Memory",
                            name,
                            fieldname: approve
                                ? { status: "Active", is_active: 1, approved_by: frappe.session.user, approved_on: frappe.datetime.now_datetime() }
                                : { status: "Rejected", is_active: 0 },
                        });
                        frappe.show_alert({ message: approve ? __("Memory approved") : __("Memory rejected"), indicator: approve ? "green" : "orange" });
                        this.render_memory_drawer();
                    } catch (err) {
                        frappe.msgprint(err.message || __("Unable to update memory entry."));
                    }
                });
            };

            $d.find(".obs-drawer-body").html(`
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <div class="obs-seg mem-tabs">
                        <button type="button" class="active" data-f="all">${__("All")}</button>
                        <button type="button" data-f="approved">${__("Approved")}</button>
                        <button type="button" data-f="pending">${__("Pending")}</button>
                        <button type="button" data-f="archived">${__("Archived")}</button>
                    </div>
                    ${canCreate ? `<button type="button" class="obs-btn primary sm mem-new-btn">${OBS_ICONS.plus} ${__("Add")}</button>` : ""}
                </div>
                <div class="mem-form-host" style="display:${prefill ? "block" : "none"};"></div>
                <div class="mem-list-host" style="display:flex;flex-direction:column;gap:8px;"></div>
            `);

            const renderForm = (seed) => {
                const $fh = $d.find(".mem-form-host").show();
                $fh.html(`
                    <div class="obs-card" style="padding:10px 12px;display:flex;flex-direction:column;gap:7px;">
                        <strong style="font-size:12px;">${__("New Manufacturing Preference")}</strong>
                        <select class="obs-field mem-f-type">
                            <option value="Approved Preference">Approved Preference</option>
                            <option value="Size Grading Rule">Size Grading Rule</option>
                            <option value="Material Specification">Material Specification</option>
                            <option value="Cost Constraint">Cost Constraint</option>
                            <option value="Process Parameter">Process Parameter</option>
                        </select>
                        <input type="text" class="obs-field mem-f-key" placeholder="Preference key (e.g. leather_allowance)" value="${esc(seed?.key || "")}">
                        <textarea class="obs-field mem-f-val" rows="3" style="font-family:var(--obs-mono);font-size:11px;">${esc(seed?.value || "{}")}</textarea>
                        <input type="text" class="obs-field mem-f-desc" placeholder="Description" value="${esc(seed?.description || "")}">
                        <input type="text" class="obs-field mem-f-prod" placeholder="Product family" value="${esc(this.context?.current_item?.variant_of || this.context?.current_item?.item_code || "")}">
                        <input type="text" class="obs-field mem-f-cat" placeholder="Material category (e.g. leather)" value="${esc(seed?.material_category || "")}">
                        <div class="obs-action-bar" style="margin-top:4px;">
                            <button type="button" class="obs-btn primary sm mem-f-save">${__("Save Entry")}</button>
                            <button type="button" class="obs-btn sm mem-f-cancel">${__("Cancel")}</button>
                        </div>
                    </div>
                `);
                if (seed?.memory_type) $fh.find(".mem-f-type").val(seed.memory_type);
                $fh.find(".mem-f-cancel").on("click", () => $fh.hide());
                $fh.find(".mem-f-save").on("click", async () => {
                    await frappe.call("obsidian.ai_bom.save_manufacturing_memory", {
                        memory_type: $fh.find(".mem-f-type").val(),
                        key: $fh.find(".mem-f-key").val(),
                        value: $fh.find(".mem-f-val").val(),
                        description: $fh.find(".mem-f-desc").val(),
                        product_family: $fh.find(".mem-f-prod").val(),
                        material_category: $fh.find(".mem-f-cat").val(),
                        company: this.frm.doc.company,
                        requires_approval: true,
                    });
                    frappe.show_alert({ message: __("Manufacturing preference saved."), indicator: "green" });
                    this.render_memory_drawer();
                });
            };
            if (prefill) renderForm(prefill);
            $d.find(".mem-new-btn").on("click", () => renderForm({}));
            $d.find(".mem-tabs button").on("click", (e) => {
                $d.find(".mem-tabs button").removeClass("active");
                $(e.currentTarget).addClass("active");
                filter = $(e.currentTarget).data("f");
                paintList();
            });
            paintList();
        }

        async handle_snapshot_action(response) {
            if (this.frm.doc.docstatus) return this.add_message(__("Snapshots and undo are available on drafts."), "assistant");
            if (this.frm.is_new() || this.frm.is_dirty() || this.snapshots.length) {
                if (response.action === "snapshot") this.remember_rows();
                if (response.action === "undo" && this.snapshots.length && window.confirm(__("Restore previous draft BOM state?"))) {
                    await this.undo_last_snapshot();
                }
                return this.open_drawer("history");
            }
            if (response.action === "snapshot") {
                await frappe.call("obsidian.ai_bom.execute_action", {
                    action: "snapshot",
                    parameters: { bom_name: this.context_args().bom_name, instruction: "Copilot snapshot" },
                });
            }
            this.open_drawer("history");
        }

        async render_history_drawer() {
            const $d = this.$panel.find(".obs-drawer-history");
            $d.html(`
                <div class="obs-drawer-head">
                    <div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:13px;">${OBS_ICONS.history}<span>${__("Snapshots & History")}</span></div>
                    <button type="button" class="obs-icon-btn obs-drawer-close">${OBS_ICONS.close}</button>
                </div>
                <div class="obs-drawer-body"></div>
            `);
            $d.find(".obs-drawer-close").on("click", () => this.close_drawer());
            const $body = $d.find(".obs-drawer-body");

            const sessionHtml = `
                <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                        <span style="font-size:11px;font-weight:700;color:var(--obs-text-2);text-transform:uppercase;">${__("Session Draft Undo Stack")}</span>
                        <span class="obs-pill violet">${__("Session Only")}</span>
                    </div>
                    ${this.snapshots.length ? this.snapshots.slice().reverse().map((s, revIdx) => {
                        const idx = this.snapshots.length - 1 - revIdx;
                        return `
                            <div class="obs-card" style="padding:9px 11px;margin-bottom:6px;">
                                <div style="display:flex;justify-content:space-between;align-items:center;">
                                    <span class="obs-mono" style="font-size:11px;font-weight:600;">${esc(s.ts || "Draft")}</span>
                                    <span style="font-size:10.5px;color:var(--obs-muted);">${(s.items || []).length} ${__("items")}</span>
                                </div>
                                ${!this.frm.doc.docstatus ? `<div class="obs-action-bar" style="margin-top:6px;"><button type="button" class="obs-btn sm hist-undo-idx" data-idx="${idx}">${OBS_ICONS.undo} ${__("Restore Draft")}</button></div>` : ""}
                            </div>
                        `;
                    }).join("") : `<div style="font-size:11.5px;color:var(--obs-muted);padding:6px 0;">${__("No unsaved draft edits recorded in this session yet.")}</div>`}
                </div>
                <div class="hist-db-host">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                        <span style="font-size:11px;font-weight:700;color:var(--obs-text-2);text-transform:uppercase;">${__("Saved Database Snapshots")}</span>
                        <span class="obs-pill green">${__("Persistent")}</span>
                    </div>
                    <div class="hist-db-list" style="font-size:11.5px;color:var(--obs-muted);">${this.context_args().bom_name ? __("Loading database snapshots…") : __("Save this BOM to enable persistent database snapshots.")}</div>
                </div>
            `;
            $body.html(sessionHtml);

            $body.find(".hist-undo-idx").on("click", async (e) => {
                const idx = Number($(e.currentTarget).data("idx"));
                const snap = this.snapshots[idx];
                if (!snap || this.frm.doc.docstatus) return;
                this.snapshots = this.snapshots.slice(0, idx);
                this.update_snapshot_badge();
                await this.frm.set_value("quantity", snap.quantity);
                await this.frm.set_value("with_operations", snap.with_operations || 0);
                this.replace_rows(snap.operations || [], "operations");
                this.replace_rows(snap.items || [], "items");
                frappe.show_alert({ message: __("Restored draft state."), indicator: "green" });
                this.render_history_drawer();
            });

            const bomName = this.context_args().bom_name;
            if (!bomName) return;

            try {
                const r = await frappe.call("obsidian.ai_bom.get_snapshots", { bom_name: bomName });
                const list = r.message || [];
                const $db = $body.find(".hist-db-list");
                if (!list.length) {
                    $db.html(`<div style="padding:8px 0;">${__("No saved snapshots for this BOM yet.")}</div>`);
                    return;
                }
                $db.html(list.map(s => {
                    let changesCount = 0;
                    try { const p = JSON.parse(s.proposed_changes || "[]"); changesCount = Array.isArray(p) ? p.length : Object.keys(p).length; } catch (_) {}
                    return `
                        <div class="obs-card" style="padding:10px 11px;margin-bottom:6px;">
                            <div style="font-size:10.5px;color:var(--obs-muted);">${frappe.datetime.str_to_user(s.created_on)} · ${esc(s.created_by)}</div>
                            <div style="font-size:12px;font-weight:600;margin:3px 0;color:var(--obs-text);">${esc(s.user_instruction)}</div>
                            <div style="font-size:10.5px;color:var(--obs-text-2);">${changesCount ? `${changesCount} ${__("recorded change(s)")}` : __("Point-in-time BOM backup")}</div>
                            <div class="obs-action-bar" style="margin-top:7px;">
                                <button type="button" class="obs-btn sm hist-compare" data-name="${esc(s.name)}">${__("Compare")}</button>
                                ${!this.frm.doc.docstatus ? `<button type="button" class="obs-btn primary sm hist-restore" data-name="${esc(s.name)}">${__("Restore")}</button>` : ""}
                            </div>
                        </div>
                    `;
                }).join(""));

                $db.find(".hist-compare").on("click", async (e) => {
                    const name = $(e.currentTarget).data("name");
                    const res = await frappe.call("frappe.client.get_value", { doctype: "AI BOM Snapshot", filters: { name }, fieldname: "bom_data" });
                    const data = frappe.parse_json(res.message?.bom_data);
                    if (data) {
                        this.close_drawer();
                        this.render_bom_diff({ items: data.items || [] }, __("Snapshot vs Current BOM"));
                    }
                });
                $db.find(".hist-restore").on("click", (e) => {
                    const name = $(e.currentTarget).data("name");
                    if (!window.confirm(__("Restore BOM to this saved snapshot?"))) return;
                    frappe.call("obsidian.ai_bom.restore_snapshot", { snapshot_name: name }).then(this.guard(() => {
                        frappe.show_alert({ message: __("Restored from snapshot"), indicator: "green" });
                        this.frm.reload_doc();
                    }));
                });
            } catch (_) {
                $body.find(".hist-db-list").text(__("Unable to load saved snapshots."));
            }
        }

        // =====================================================================
        // CONVERSATION RESET & CLEANUP
        // =====================================================================
        new_conversation() {
            this.stop_waiting(false);
            this.cleanup_simulation_timers();
            this.current_simulation = null;
            if (this.$sim_node) { this.$sim_node.remove(); this.$sim_node = null; }
            this.messages = [];
            this.$panel?.find(".obs-msg, .obs-card:not(.obs-sim-card)").remove();
            this.render_welcome();
            this.render_canvas_placeholder();
        }

        cleanup() {
            this.is_open = false;
            this.stop_waiting(false);
            if (this.on_progress) frappe.realtime.off("ai_bom_progress", this.on_progress);
            clearTimeout(this.context_timer);
            $(document).off("page-change.ai_bom");
            this.cleanup_simulation_timers();
            if (this.$backdrop) { this.$backdrop.remove(); this.$backdrop = null; }
            if (this.$panel) { this.$panel.remove(); this.$panel = null; }
        }
    };

    // =========================================================================
    // ERPNext BOM FORM HOOKS
    // =========================================================================
    function refresh_open_bom_context(frm) {
        const copilot = frm.ai_bom_copilot;
        if (!copilot?.is_open) return;
        clearTimeout(copilot.context_timer);
        copilot.context_timer = setTimeout(() => copilot.load_context(), 150);
    }

    frappe.ui.form.on("BOM", {
        refresh(frm) {
            if (frm.ai_bom_copilot && frm.ai_bom_copilot.docname !== frm.doc.name) frm.ai_bom_copilot.cleanup();
            if (!frm.ai_bom_copilot || frm.ai_bom_copilot.docname !== frm.doc.name) {
                frm.ai_bom_copilot = new obsidian.ai_bom.Copilot(frm);
            }
            const copilot = frm.ai_bom_copilot;
            copilot.add_copilot_button();
            copilot.load_context();
            $(document).off("page-change.ai_bom").on("page-change.ai_bom", () => {
                if (frappe.get_route()[1] !== "BOM" || frappe.get_route()[2] !== frm.doc.name) {
                    copilot.cleanup();
                    frm.ai_bom_copilot = null;
                }
            });
        },
        item(frm) {
            const copilot = frm.ai_bom_copilot;
            if (copilot?.is_open) {
                copilot.new_conversation();
                copilot.snapshots = [];
                copilot.update_snapshot_badge();
                copilot.load_context();
            }
        },
        after_save(frm) {
            if (frm.ai_bom_copilot) {
                frm.ai_bom_copilot.docname = frm.doc.name;
                frm.ai_bom_copilot.snapshots = [];
                frm.ai_bom_copilot.update_snapshot_badge();
                frm.ai_bom_copilot.context_key = null;
                refresh_open_bom_context(frm);
            }
        },
        quantity: refresh_open_bom_context,
        company: refresh_open_bom_context,
    });

    frappe.ui.form.on("BOM Item", {
        item_code: refresh_open_bom_context,
        qty: refresh_open_bom_context,
        uom: refresh_open_bom_context,
        items_remove: refresh_open_bom_context,
    });

    frappe.ui.form.on("BOM Operation", {
        operation: refresh_open_bom_context,
        workstation: refresh_open_bom_context,
        time_in_mins: refresh_open_bom_context,
        operations_remove: refresh_open_bom_context,
    });
})();

