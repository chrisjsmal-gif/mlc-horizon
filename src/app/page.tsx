"use client";

import { useState } from "react";

type MenuKey =
  | "home"
  | "portfolio"
  | "statements"
  | "personal"
  | "report"
  | "beneficiaries";

export default function HomePage() {
  const [active, setActive] = useState<MenuKey>("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const locked = (key: MenuKey) => key !== "home" && !isLoggedIn;

  const renderContent = () => {
    if (active === "home") {
      return <div>Home</div>;
    }

    if (active === "portfolio") {
      return <div>Portfolio</div>;
    }

    if (active === "statements") {
      return <div>Statements</div>;
    }

    if (active === "personal") {
      return <div>Personal</div>;
    }

    if (active === "report") {
      return <div>Report</div>;
    }

    if (active === "beneficiaries") {
      return <div>Beneficiaries</div>;
    }

    return null;
  };

  return (
    <main>
      <nav>
        {(
          [
            "home",
            "portfolio",
            "statements",
            "personal",
            "report",
            "beneficiaries",
          ] as MenuKey[]
        ).map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            disabled={locked(key)}
          >
            {key}
          </button>
        ))}
      </nav>

      <section>{renderContent()}</section>

      <button onClick={() => setIsLoggedIn((v) => !v)}>
        Toggle Login
      </button>
    </main>
  );
}