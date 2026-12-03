// Hash-based lightbox dismissal (the mobile pattern): opening sets the
// location hash, the browser/gesture back button (or any history unwind
// that clears the hash) closes the overlay, and a user-initiated close
// unwinds history so the entry the open pushed is never left stranded.
// `enabled=false` (the exit-animation phase) detaches the listener and
// disables the unwind so a repeated close cannot re-walk history.

import { useEffect } from "react";

export function useHashDismiss(hash: string, onClose: () => void, enabled = true): () => void {
  useEffect(() => {
    const target = `#${hash}`;
    if (!enabled) {
      return;
    }
    if (window.location.hash !== target) {
      window.location.hash = hash;
    }
    const onHashChange = () => {
      if (window.location.hash !== target) {
        onClose();
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [enabled, hash, onClose]);
  return () => {
    // user-initiated close: unwind the pushed entry (the hashchange
    // listener calls onClose); when the hash already moved the unwind
    // happened elsewhere — close directly
    if (window.location.hash === `#${hash}`) {
      history.back();
    } else {
      onClose();
    }
  };
}
