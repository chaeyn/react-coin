import { ThemeToggle } from "./components/ThemeToggleButton";
import { ThemeProvider } from "./theme/ThemeProvider";
import "./style/global.css";

function AppContent() {
  return (
    <>
      <div className='bg-primary min-h-screen transition-colors duration-300'></div>
      <div className='absolute bottom-8 left-8 h-8 w-8'>
        <ThemeToggle />
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
