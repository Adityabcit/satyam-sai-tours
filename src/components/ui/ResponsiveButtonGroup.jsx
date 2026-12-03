"use client";

import { useCallback, useLayoutEffect, useRef } from "react";

/**
 * Aligns wrapped CTA button rows so:
 * - When all buttons fit on 1 row, they stay at their natural inline widths.
 * - When 2-up + 1-down (or 1-up + 2-down), the narrower row matches the wider row's width.
 * - When all buttons stack into a single column, every button matches the widest button's width.
 */
export default function ResponsiveButtonGroup({
  children,
  className = "flex flex-wrap items-center gap-3",
  ...props
}) {
  const containerRef = useRef(null);

  const syncLayout = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = Array.from(container.children).filter(
      (el) => el instanceof HTMLElement && getComputedStyle(el).display !== "none"
    );
    if (items.length <= 1) return;

    // Reset previous inline overrides to measure true natural widths
    container.style.width = "";
    for (const el of items) {
      el.style.width = "";
      el.style.flex = "";
      el.style.justifyContent = "";
    }

    // Measure available width from container's parent/context
    container.style.width = "100%";
    const availableWidth = Math.floor(container.getBoundingClientRect().width);
    container.style.width = "";

    if (availableWidth <= 0) return;

    const computed = getComputedStyle(container);
    const gap = parseFloat(computed.columnGap) || parseFloat(computed.gap) || 0;
    const widths = items.map((el) => Math.ceil(el.getBoundingClientRect().width));

    // Pack items greedily into rows based on natural widths
    const rows = [];
    let currentRow = [];
    let currentRowWidth = 0;

    items.forEach((el, idx) => {
      const w = widths[idx];
      const nextWidth = currentRow.length === 0 ? w : currentRowWidth + gap + w;
      if (currentRow.length > 0 && nextWidth > availableWidth + 0.5) {
        rows.push({ indices: currentRow, width: currentRowWidth });
        currentRow = [idx];
        currentRowWidth = w;
      } else {
        currentRow.push(idx);
        currentRowWidth = nextWidth;
      }
    });
    if (currentRow.length > 0) {
      rows.push({ indices: currentRow, width: currentRowWidth });
    }

    // All buttons fit on a single row: leave natural widths intact
    if (rows.length <= 1) return;

    // Match every wrapped row to the widest row (capped at availableWidth)
    const targetWidth = Math.min(
      Math.max(...rows.map((r) => r.width)),
      availableWidth
    );

    container.style.width = `${targetWidth}px`;

    for (const row of rows) {
      if (row.indices.length === 1) {
        const el = items[row.indices[0]];
        el.style.width = `${targetWidth}px`;
        el.style.justifyContent = "center";
      } else if (row.width < targetWidth - 0.5) {
        // Expand multi-button row evenly to match targetWidth
        for (const idx of row.indices) {
          const el = items[idx];
          el.style.flex = "1 1 auto";
          el.style.justifyContent = "center";
        }
      }
    }
  }, []);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    syncLayout();

    let rafId = 0;
    const observerTarget = container.parentElement || container;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => syncLayout());
    });
    ro.observe(observerTarget);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) syncLayout();
      });
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [syncLayout]);

  return (
    <div ref={containerRef} className={className} {...props}>
      {children}
    </div>
  );
}
