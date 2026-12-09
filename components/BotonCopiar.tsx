'use client';
import { useState } from 'react';

export default function BotonCopiar({ texto }: { texto: string }) {
  const [ok, setOk] = useState(false);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const t = document.createElement('textarea');
      t.value = texto;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setOk(true);
    setTimeout(() => setOk(false), 2500);
  }
  return (
    <button type="button" className="copiar" onClick={copiar} data-ok={ok ? '1' : '0'} aria-live="polite">
      {ok ? 'Prompt copiado' : 'Copiar prompt'}
    </button>
  );
}
