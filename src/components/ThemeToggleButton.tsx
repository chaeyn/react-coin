import { useTheme } from "../theme/ThemeContext";
import { CgDarkMode } from "react-icons/cg";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className='rounded-full cursor-pointer transition-colors duration-300'
    >
      {theme === "light" ? (
        <CgDarkMode className='h-8 w-8 text-primary' />
      ) : (
        <CgDarkMode className='h-8 w-8 text-primary' />
      )}
    </button>
  );
}
