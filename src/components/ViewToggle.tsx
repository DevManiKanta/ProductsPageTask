import { LayoutGrid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ViewToggleProps {
  view: 'grid' | 'list';
  onViewChange: (view: 'grid' | 'list') => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center border rounded-lg p-1 bg-muted/50">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewChange('grid')}
        className={cn(
          'h-8 px-3 transition-all',
          view === 'grid' && 'bg-background shadow-sm'
        )}
      >
        <LayoutGrid className="h-4 w-4 mr-1.5" />
        <span className="hidden sm:inline">Grid</span>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewChange('list')}
        className={cn(
          'h-8 px-3 transition-all',
          view === 'list' && 'bg-background shadow-sm'
        )}
      >
        <List className="h-4 w-4 mr-1.5" />
        <span className="hidden sm:inline">List</span>
      </Button>
    </div>
  );
}
