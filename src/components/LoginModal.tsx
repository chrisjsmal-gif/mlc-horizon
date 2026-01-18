"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type LoginModalProps = {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

export default function LoginModal({ open, onClose, onSuccess }: LoginModalProps) {
  const emailExpected = useMemo(
    () => process.env.NEXT_PUBLIC_LOGIN_EMAIL ?? "",
    []
  );
  const passwordExpected = useMemo(
    () => process.env.NEXT_PUBLIC_LOGIN_PASSWORD ?? "",
    []
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const emailRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setErr(null);
    // Keep values so user can reopen without losing typing
    // Autofocus without shifting layout:
    requestAnimationFrame(() => emailRef.current?.focus());
  }, [open]);

  useEffect(() => {
    // Prevent background scroll when modal open
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);

    const ok =
      email.trim().toLowerCase() === emailExpected.trim().toLowerCase() &&
      password === passwordExpected;

    if (!ok) {
      setErr("Incorrect email or password.");
      return;
    }

    onSuccess();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close login modal"
        className="absolute inset-0 cursor-default bg-black/50"
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-xl ring-1 ring-black/10">
        <div className="rounded-2xl bg-gradient-to-r from-orange-400 to-yellow-300 p-[1px]">
          <div className="rounded-2xl bg-white">
            <div className="flex items-start justify-between gap-4 px-5 py-4">
              <div>
                <div className="text-lg font-extrabold text-black">Login</div>
                <div className="text-sm text-black/60">
                  Access your secure account information
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-black/10 px-3 py-2 text-sm font-semibold text-black hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                Close
              </button>
            </div>

            <form onSubmit={submit} className="px-5 pb-5">
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-black">
                    Email
                  </label>
                  <input
                    ref={emailRef}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    inputMode="email"
                    autoComplete="username"
                    className="w-full rounded-xl border border-black/15 px-4 py-3 text-sm text-black outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold text-black">
                    Password
                  </label>
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-black/15 px-4 py-3 text-sm text-black outline-none focus:ring-2 focus:ring-orange-400"
                    placeholder="••••••••"
                  />
                </div>

                {err ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    {err}
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-black px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  Sign In
                </button>

                <div className="text-xs text-black/60">
                  Tip: Your login details are stored via <code>.env.local</code>.
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}