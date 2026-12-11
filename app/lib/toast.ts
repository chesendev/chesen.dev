import { toast as glassToast } from "@/components/liquid-glass/glass-toast";

/** Compatibility wrapper forwarding notifications to GlassToaster. */
export function toast(message: string) {
  if (document.documentElement.dataset.mode) {
    window.dispatchEvent(new CustomEvent("chesen:toast", { detail: message }));
    return;
  }
  glassToast(message);
}
