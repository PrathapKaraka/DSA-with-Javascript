import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="h-10 w-10 rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 smooth-transition group"
    >
      {theme === 'dark' ? (
        <Sun className="h-5 w-5 text-primary group-hover:scale-110 group-hover:rotate-12 smooth-transition" />
      ) : (
        <Moon className="h-5 w-5 text-primary group-hover:scale-110 group-hover:-rotate-12 smooth-transition" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
