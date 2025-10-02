export interface InventoryItem {
  inventory: any;
  category: any;
  id: string;
  item: string;
  quantity: number;
  description: string;
  notes: string;
}

export interface Jobsite {
  id: string;
  name: string;
  status: "On Road" | "Completed" | "On Hold" | "In Progress";  
  category: String[];
  inventory: InventoryItem[];
}
