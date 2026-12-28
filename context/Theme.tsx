// import { ThemeProvider as NextThemesProvider } from "next-themes";
// import { ThemeProviderProps } from "next-themes";
// import React from "react";

// const ThemeProvider = ({ children, ...props }: ThemeProviderProps) => {
//   return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
// };

// export default ThemeProvider;

"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes";

const ThemeProvider = ({ children, ...props }: ThemeProviderProps) => {
  const scriptProps =
    typeof window === "undefined"
      ? undefined
      : ({ type: "application/json" } as const);

  return (
    <NextThemesProvider {...props} scriptProps={scriptProps}>
      {children}
    </NextThemesProvider>
  );
};

export default ThemeProvider;
