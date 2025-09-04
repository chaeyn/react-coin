export type ITheme = "light" | "dark";

export interface IThemeContext {
  theme: ITheme;
  toggleTheme: () => void;
  setTheme: (theme: ITheme) => void;
}
