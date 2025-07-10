interface OfflineChange {
  id?: string;
  tableName: string;
  recordId: string;
  operation: "create" | "update" | "delete";
  data?: any;
  timestamp: Date;
}

class OfflineStorage {
  private dbName = "LabSyncOffline";
  private version = 1;
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        if (!db.objectStoreNames.contains("changes")) {
          const store = db.createObjectStore("changes", { keyPath: "id", autoIncrement: true });
          store.createIndex("timestamp", "timestamp");
          store.createIndex("tableName", "tableName");
        }
      };
    });
  }

  async saveChange(change: OfflineChange): Promise<void> {
    await this.ensureDB();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["changes"], "readwrite");
      const store = transaction.objectStore("changes");
      
      const request = store.add(change);
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  async getPendingChanges(): Promise<OfflineChange[]> {
    await this.ensureDB();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["changes"], "readonly");
      const store = transaction.objectStore("changes");
      const index = store.index("timestamp");
      
      const request = index.getAll();
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  async clearPendingChanges(): Promise<void> {
    await this.ensureDB();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["changes"], "readwrite");
      const store = transaction.objectStore("changes");
      
      const request = store.clear();
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  async savePatientData(patient: any): Promise<void> {
    await this.ensureDB();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["patients"], "readwrite");
      const store = transaction.objectStore("patients");
      
      const request = store.put(patient);
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  }

  async getPatientData(id: string): Promise<any> {
    await this.ensureDB();
    
    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(["patients"], "readonly");
      const store = transaction.objectStore("patients");
      
      const request = store.get(id);
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
    });
  }

  private async ensureDB(): Promise<void> {
    if (!this.db) {
      await this.init();
    }
  }
}

export const offlineStorage = new OfflineStorage();
