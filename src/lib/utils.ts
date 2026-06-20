import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function copyToClipboard(text: string): boolean {
  if (typeof document === "undefined") return false;

  let success = false;

  // 1. Create a temporary textarea and position it within the viewport but offscreen
  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;

    // Crucial for iOS/Safari: must be absolute and positioned near the current scroll height
    textArea.style.position = "absolute";
    textArea.style.left = "-9999px";
    textArea.style.top = (window.pageYOffset || document.documentElement.scrollTop) + "px";
    textArea.setAttribute("readonly", ""); // prevent iOS keyboard popup

    document.body.appendChild(textArea);

    // Select the text
    textArea.select();
    textArea.setSelectionRange(0, 99999); // support iOS selection

    success = document.execCommand("copy");
    document.body.removeChild(textArea);
  } catch (err) {
    console.warn("execCommand copy failed, trying navigator.clipboard", err);
  }

  // 2. Try modern navigator.clipboard as fallback if execCommand fails
  if (!success && typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      navigator.clipboard.writeText(text);
      success = true;
    } catch (err) {
      console.error("Fallback navigator.clipboard copy failed:", err);
    }
  }

  return success;
}
