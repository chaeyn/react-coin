import { createContext, useContext } from "react";
import type { ITheme } from "../types/theme";

export const ThemeContext = createContext({
  theme: "dark",
  // 기본값 dark
  toggleTheme: () => {},
  // 실행 가능한 함수 미리 지정
  setTheme: (_theme: ITheme) => {},
  // _(언더스코어)는 사용되지 않는 변수 나타냄
});

export const useTheme = () => useContext(ThemeContext);
