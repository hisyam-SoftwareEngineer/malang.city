"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface A11yContextValue {
  largeText: boolean;
  toggleLargeText: () => void;
}

const A11yContext = createContext<A11yContextValue>({
  largeText: false,
  toggleLargeText: () => {},
});

/**
 * MOD-01 (US-15, US-40): Accessibility shell supporting 1-click Large Text mode
 * for elderly and non-technical tourists.
 */
export function A11yProvider({ children }: { children: ReactNode }) {
  const [largeText, setLargeText] = useState(false);

  return (
    <A11yContext.Provider
      value={{
        largeText,
        toggleLargeText: () => setLargeText((prev) => !prev),
      }}
    >
      <div className={largeText ? "text-lg leading-relaxed" : "text-base"}>
        {children}
      </div>
    </A11yContext.Provider>
  );
}

export function useA11y() {
  return useContext(A11yContext);
}

