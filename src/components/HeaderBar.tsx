"use client";

type HeaderBarProps = {
  isLoggedIn: boolean;
  onLoginClick: () => void;
  onLogoutClick: () => void;
};

export default function HeaderBar({
  isLoggedIn,
  onLoginClick,
  onLogoutClick,
}: HeaderBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <img
              src="/assets/logo.jpg"
              alt="MLC Horizon Logo"
              className="h-11 w-11 rounded-md object-cover ring-1 ring-black/10"
            />
            {/* Brand */}
            <div className="leading-tight">
              <div className="text-lg font-extrabold tracking-tight text-black">
                MLC Horizon Superannuation Fund
              </div>
              <div className="text-xs font-medium text-black/60">
                Secure client portal
              </div>
            </div>
          </div>
        </div>

        <div>
          {!isLoggedIn ? (
            <button
              type="button"
              onClick={onLoginClick}
              className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              Login
            </button>
          ) : (
            <button
              type="button"
              onClick={onLogoutClick}
              className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              Log Out
            </button>
          )}
        </div>
      </div>
    </header>
  );
}