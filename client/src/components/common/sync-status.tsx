import { useOfflineSync } from "@/hooks/use-offline-sync";
import { cn } from "@/lib/utils";
import { CheckCircle, AlertCircle, RotateCcw } from "lucide-react";

interface SyncStatusProps {
  compact?: boolean;
}

export default function SyncStatus({ compact = false }: SyncStatusProps) {
  const { isOnline, isSyncing, lastSync, pendingChanges } = useOfflineSync();

  const getStatusIcon = () => {
    if (isSyncing) return <RotateCcw className="h-3 w-3 animate-spin" />;
    if (!isOnline) return <AlertCircle className="h-3 w-3" />;
    return <CheckCircle className="h-3 w-3" />;
  };

  const getStatusColor = () => {
    if (isSyncing) return "text-orange-600";
    if (!isOnline) return "text-destructive";
    return "text-secondary";
  };

  const getStatusText = () => {
    if (isSyncing) return "Syncing...";
    if (!isOnline) return "Offline";
    return "Online - Synced";
  };

  const formatLastSync = () => {
    if (!lastSync) return "Never";
    const now = new Date();
    const diff = now.getTime() - lastSync.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    
    const days = Math.floor(hours / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  };

  if (compact) {
    return (
      <div className="flex items-center">
        <div className={cn("flex items-center", getStatusColor())}>
          {getStatusIcon()}
        </div>
        {pendingChanges > 0 && (
          <div className="w-2 h-2 bg-orange-500 rounded-full ml-1" />
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center text-sm">
      <div className={cn("flex items-center", getStatusColor())}>
        {getStatusIcon()}
        <span className="ml-2">{getStatusText()}</span>
      </div>
      {pendingChanges > 0 && (
        <div className="ml-2 text-orange-600">
          ({pendingChanges} pending)
        </div>
      )}
      <p className="text-xs text-muted-foreground mt-1">
        Last sync: {formatLastSync()}
      </p>
    </div>
  );
}
