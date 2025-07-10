import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import { offlineStorage } from "@/lib/offline-storage";
import { apiRequest } from "@/lib/queryClient";

export function useOfflineSync() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<Date | null>(null);
  const [pendingChanges, setPendingChanges] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      syncOfflineData();
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast({
        title: "Connection Lost",
        description: "You're now offline. Changes will be saved locally.",
        variant: "destructive",
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    const updatePendingChanges = async () => {
      const pending = await offlineStorage.getPendingChanges();
      setPendingChanges(pending.length);
    };

    updatePendingChanges();
    const interval = setInterval(updatePendingChanges, 5000);

    return () => clearInterval(interval);
  }, []);

  const syncOfflineData = useCallback(async () => {
    if (!isOnline || isSyncing) return;

    setIsSyncing(true);
    try {
      const pendingOperations = await offlineStorage.getPendingChanges();
      
      if (pendingOperations.length > 0) {
        const response = await apiRequest("POST", "/api/sync", {
          operations: pendingOperations,
        });

        if (response.ok) {
          await offlineStorage.clearPendingChanges();
          setLastSync(new Date());
          setPendingChanges(0);
          
          toast({
            title: "Data Synchronized",
            description: "All offline changes have been saved.",
          });
        }
      } else {
        setLastSync(new Date());
      }
    } catch (error) {
      console.error("Sync failed:", error);
      toast({
        title: "Sync Failed",
        description: "Unable to sync offline data. Will retry automatically.",
        variant: "destructive",
      });
    } finally {
      setIsSyncing(false);
    }
  }, [isOnline, isSyncing, toast]);

  const saveOfflineData = useCallback(async (
    tableName: string,
    recordId: string,
    operation: "create" | "update" | "delete",
    data?: any
  ) => {
    await offlineStorage.saveChange({
      tableName,
      recordId,
      operation,
      data,
      timestamp: new Date(),
    });
    setPendingChanges(prev => prev + 1);
  }, []);

  return {
    isOnline,
    isSyncing,
    lastSync,
    pendingChanges,
    syncOfflineData,
    saveOfflineData,
  };
}
