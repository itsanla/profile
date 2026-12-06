"use client";
import { useState } from "react";
import Icon from "./Icon";

// Pil email di navbar: klik menyalin alamat (lebih cepat dari membuka aplikasi email), dengan konfirmasi singkat.
export default function EmailPill({ email, className }: { email: string; className: string }) {
  const [tersalin, setTersalin] = useState(false);

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setTersalin(true);
      window.setTimeout(() => setTersalin(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={salin} className={className} aria-label={`Copy email address ${email}`}>
      <Icon name={tersalin ? "check" : "copy"} size={16} />
      <span className="hidden sm:inline" aria-live="polite">
        {tersalin ? "Copied to clipboard" : email}
      </span>
    </button>
  );
}
