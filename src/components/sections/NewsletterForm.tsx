'use client';

import { useState, useId } from 'react';

type FormState = 'idle' | 'loading' | 'success' | 'error';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<FormState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const inputId = useId();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error ?? 'Algo salio mal. Intenta de nuevo.');
        setState('error');
        return;
      }

      setState('success');
      setEmail('');
    } catch {
      setErrorMessage('No se pudo conectar. Intenta mas tarde.');
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-3 py-4"
      >
        <div
          className="w-12 h-12 rounded-full bg-white/30 flex items-center justify-center"
          aria-hidden="true"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <p className="text-white font-semibold text-lg">Suscripcion confirmada</p>
        <p className="text-white/80 text-sm">Ya estas en la lista. Te llegaran nuestras novedades pronto.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Formulario de suscripcion al newsletter"
      className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
    >
      <div className="flex-1">
        <label htmlFor={inputId} className="sr-only">
          Tu email
        </label>
        <input
          id={inputId}
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="tu@email.com"
          required
          autoComplete="email"
          aria-describedby={state === 'error' ? `${inputId}-error` : undefined}
          aria-invalid={state === 'error'}
          disabled={state === 'loading'}
          className="w-full px-5 py-3.5 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200 disabled:opacity-60 min-h-[52px]"
        />
        {state === 'error' && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="mt-2 text-xs text-white/90 font-medium"
          >
            {errorMessage}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={state === 'loading'}
        className="px-8 py-3.5 rounded-lg bg-white text-[--color-accent] font-semibold text-sm tracking-wide hover:bg-white/90 transition-all duration-200 min-h-[52px] disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[--color-accent] whitespace-nowrap"
        aria-label={state === 'loading' ? 'Enviando suscripcion...' : 'Suscribirme al newsletter'}
      >
        {state === 'loading' ? 'Enviando...' : 'Suscribirme'}
      </button>
    </form>
  );
}
