import type { InventoryItem } from "./JobsType";

export  interface EditItemJobsModalProps {
  open: boolean;
  onClose: () => void;
  row: InventoryItem | null;
  service: InventoryItem[];
};
