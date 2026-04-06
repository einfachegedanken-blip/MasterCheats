import { cn } from '../lib/utils';

interface StatusIndicatorProps {
  status: 'Undetected' | 'Updating' | 'In Maintenance' | 'Safe';
  className?: string;
}

export const StatusIndicator = ({ status, className }: StatusIndicatorProps) => {
  const isSafe = status === 'Undetected' || status === 'Safe';
  const isUpdating = status === 'Updating';
  
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className={cn(
        "h-3 w-3 rounded-full animate-pulse",
        isSafe ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : 
        isUpdating ? "bg-yellow-500 shadow-[0_0_10px_#eab308]" : 
        "bg-red-500 shadow-[0_0_10px_#ef4444]"
      )} />
      <span className={cn(
        "text-xs font-bold uppercase",
        isSafe ? "text-green-500" : 
        isUpdating ? "text-yellow-500" : 
        "text-red-500"
      )}>
        {status}
      </span>
    </div>
  );
};
