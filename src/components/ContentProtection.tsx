"use client";

import { useEffect } from "react";

export default function ContentProtection() {
  useEffect(() => {
    // 1. Disable console methods so no data/logs appear in browser console
    if (typeof window !== "undefined") {
      const noop = () => {};
      const consoleMethods = [
        "log",
        "debug",
        "info",
        "warn",
        "error",
        "table",
        "trace",
        "dir",
        "dirxml",
        "group",
        "groupCollapsed",
        "groupEnd",
        "time",
        "timeEnd",
        "profile",
        "profileEnd",
        "count",
      ] as const;

      consoleMethods.forEach((method) => {
        try {
          (window.console as any)[method] = noop;
        } catch {
          // ignore if read-only
        }
      });
    }

    // 2. Block right-click context menu (prevents Inspect, Save Image As, Copy Image)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // 3. Block copy, cut, paste
    const handleCopyCut = (e: ClipboardEvent) => {
      e.preventDefault();
      return false;
    };

    // 4. Block image & content dragging
    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
      return false;
    };

    // 5. Block DevTools, View Source, Save, Print, Copy & Screenshot keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      // PrintScreen key
      if (e.key === "PrintScreen") {
        e.preventDefault();
        document.body.style.filter = "blur(20px)";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText("").catch(() => {});
        }
        setTimeout(() => {
          document.body.style.filter = "";
        }, 1500);
        return false;
      }

      // macOS screenshot shortcuts (Cmd+Shift+3, Cmd+Shift+4, Cmd+Shift+5)
      if (e.metaKey && e.shiftKey && ["3", "4", "5"].includes(key)) {
        e.preventDefault();
        document.body.style.filter = "blur(20px)";
        setTimeout(() => {
          document.body.style.filter = "";
        }, 1500);
        return false;
      }

      // F12
      if (e.key === "F12") {
        e.preventDefault();
        return false;
      }

      // Ctrl/Cmd + Shift + I / J / C / K (DevTools)
      if (ctrlOrMeta && e.shiftKey && ["i", "j", "c", "k"].includes(key)) {
        e.preventDefault();
        return false;
      }

      // Ctrl/Cmd + U (View Source), S (Save), P (Print), C (Copy), X (Cut), A (Select All)
      if (ctrlOrMeta && ["u", "s", "p", "c", "x", "a"].includes(key)) {
        // Allow typing/copying inside form inputs & textareas if needed, otherwise block
        const target = e.target as HTMLElement | null;
        const isInput =
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable);

        if (!isInput || ["u", "s", "p"].includes(key)) {
          e.preventDefault();
          return false;
        }
      }
    };

    // 6. Blur content when window loses focus / tab hidden (deters snipping tools & screen capture)
    const handleBlur = () => {
      document.body.style.filter = "blur(16px)";
    };
    const handleFocus = () => {
      document.body.style.filter = "";
    };
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.body.style.filter = "blur(16px)";
      } else {
        document.body.style.filter = "";
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleCopyCut);
    document.addEventListener("cut", handleCopyCut);
    document.addEventListener("dragstart", handleDragStart);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleCopyCut);
      document.removeEventListener("cut", handleCopyCut);
      document.removeEventListener("dragstart", handleDragStart);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.body.style.filter = "";
    };
  }, []);

  return null;
}
