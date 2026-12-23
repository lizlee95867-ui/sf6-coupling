"use client";

import { useEffect, useState } from "react";

type TooltipState = {
  label: string;
  x: number;
  y: number;
};

function extractFilenameFromSrc(src: string): string {
  if (!src) return "";
  try {
    const parsed = new URL(src, window.location.origin);
    const actualUrl =
      parsed.pathname === "/_next/image"
        ? parsed.searchParams.get("url") || ""
        : parsed.pathname;
    const decoded = decodeURIComponent(actualUrl);
    const segment = decoded.split("/").pop() || "";
    return segment.replace(/\.[^.]+$/, "");
  } catch {
    return "";
  }
}

function formatImageLabel(img: HTMLImageElement): string {
  const explicit = img.dataset.imageName?.trim();
  if (explicit) return explicit;

  const src = img.currentSrc || img.getAttribute("src") || "";
  const filename = extractFilenameFromSrc(src);

  if (
    !filename ||
    filename.toLowerCase() === "logo" ||
    filename.toLowerCase().endsWith("-icon") ||
    img.dataset.noHoverName === "true"
  ) {
    return "";
  }

  const rect = img.getBoundingClientRect();
  if (rect.width < 36 || rect.height < 36) {
    return "";
  }

  const alt = img.getAttribute("alt")?.trim();
  if (alt && alt.length <= 90) {
    return alt;
  }

  return filename
    .replace(/[-_]+/g, " ")
    .replace(
      /\b(sf6|gis|uhv|mv|hv|ndir|o2|la\d+|ll\d+|lr\d+|lt\d+[a-z]?|lk)\b/gi,
      (m) => m.toUpperCase()
    )
    .replace(/\b([a-z])/g, (c) => c.toUpperCase());
}

function isTextOrControlElement(el: Element): boolean {
  const tag = el.tagName.toLowerCase();
  if (
    [
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "p",
      "span",
      "strong",
      "em",
      "input",
      "textarea",
      "select",
      "label",
      "nav",
      "header",
      "footer",
      "form",
      "li",
      "td",
      "th",
    ].includes(tag)
  ) {
    return true;
  }
  return false;
}

export function ImageHoverTitle() {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia("(hover: hover)").matches) {
      return;
    }

    let activeImg: HTMLImageElement | null = null;

    const findImageAtPoint = (
      target: EventTarget | null,
      clientX: number,
      clientY: number
    ): HTMLImageElement | null => {
      if (target instanceof HTMLImageElement) return target;
      if (!(target instanceof Element)) return null;

      // Avoid showing background image tooltips while hovering over hero text/forms/nav
      if (isTextOrControlElement(target)) return null;

      // Allow hovering anywhere inside a product image box that has data-image-name
      const namedBox = target.closest<HTMLElement>("[data-image-name]");
      if (namedBox) {
        const innerImg = namedBox.querySelector("img");
        if (innerImg) return innerImg;
      }

      // Allow gradient/scrim overlay divs covering an image inside a card/photo box
      const elements = document.elementsFromPoint(clientX, clientY);
      for (const el of elements) {
        if (el instanceof HTMLImageElement) {
          // Only pick an image whose bounding box closely matches or is directly under the overlay
          const rect = el.getBoundingClientRect();
          if (
            clientX >= rect.left &&
            clientX <= rect.right &&
            clientY >= rect.top &&
            clientY <= rect.bottom
          ) {
            return el;
          }
        }
      }
      return null;
    };

    const handleMouseMove = (event: MouseEvent) => {
      const img = findImageAtPoint(event.target, event.clientX, event.clientY);
      if (!img) {
        if (activeImg) {
          activeImg = null;
          setTooltip(null);
        }
        return;
      }

      const label = formatImageLabel(img);
      if (!label) {
        if (activeImg) {
          activeImg = null;
          setTooltip(null);
        }
        return;
      }

      activeImg = img;
      const offsetX = 14;
      const offsetY = 18;
      const maxX = window.innerWidth - 300;
      const maxY = window.innerHeight - 52;
      const x = Math.min(Math.max(12, event.clientX + offsetX), Math.max(12, maxX));
      const y = Math.min(Math.max(12, event.clientY + offsetY), Math.max(12, maxY));

      setTooltip({ label, x, y });
    };

    const handleClear = () => {
      activeImg = null;
      setTooltip(null);
    };

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleClear);
    window.addEventListener("scroll", handleClear, { passive: true });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleClear);
      window.removeEventListener("scroll", handleClear);
    };
  }, []);

  if (!tooltip) return null;

  return (
    <div
      role="tooltip"
      className="pointer-events-none fixed z-[120] max-w-sm truncate rounded border border-white/15 bg-[#004d28]/95 px-2.5 py-1.5 text-[12px] font-semibold text-white shadow-lg backdrop-blur-sm"
      style={{ left: tooltip.x, top: tooltip.y }}
    >
      {tooltip.label}
    </div>
  );
}
