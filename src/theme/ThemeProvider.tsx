import { useEffect, useState, type ReactNode } from "react";
import type { ITheme } from "../types/theme";
import { ThemeContext } from "./ThemeContext";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ITheme>(() => {
    const saved = localStorage.getItem("coin-theme");
    return (saved as ITheme) || "dark";
    // saved 존재하지 않을 시 기본값 dark return
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    // 원래 있던 테마 삭제
    root.classList.add(theme);
    localStorage.setItem("coin-theme", theme);
    // 새로운 테마 저장
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === "light" ? "dark" : "light"));
  };

  const setTheme = (newTheme: ITheme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
    // ThemeProvider 자식은 모두 theme, toggleTheme, setTheme에 접근 가능
  );
}
