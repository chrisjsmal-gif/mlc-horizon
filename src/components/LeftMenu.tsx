"use client";

export type MenuKey =
  | "home"
  | "portfolio"
  | "statements"
  | "personal"
  | "report"
  | "beneficiaries";

type LeftMenuProps = {
  active: MenuKey;
  setActive: (k: MenuKey) => void;
};

const items: { key: MenuKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "portfolio", label: "Portfolio Details" },
  { key: "statements", label: "Statements" },
  { key: "personal", label: "Personal Details" },
  { key: "beneficiaries", label: "Beneficiary Listing" },
  { key: "report", label: "Investment Report" },
];

export default function LeftMenu({ active, setActive }: LeftMenuProps) {
  return (
    <aside className="w-full border-b border-black/10 bg-white md:w-72 md:border-b-0 md:border-r">
      <div className="px-4 py-4">
        <div className="mb-3 rounded-2xl bg-gradient-to-r from-orange-400 to-yellow-300 p-[1px]">
          <div className="rounded-2xl bg-white px-4 py-3">
            <div className="text-xs font-semibold uppercase tracking-wide text-black/60">
              Menu
            </div>
            <div className="text-sm font-bold text-black">
              Client Portal Navigation
            </div>
          </div>
        </div>

        <nav className="space-y-2">
          {items.map((it) => {
            const isActive = it.key === active;
            return (
              <button
                key={it.key}
                type="button"
                onClick={() => setActive(it.key)}
                className={[
                  "w-full rounded-xl px-4 py-3 text-left text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-orange-400",
                  isActive
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-orange-50 border border-black/10",
                ].join(" ")}
              >
                {it.label}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}