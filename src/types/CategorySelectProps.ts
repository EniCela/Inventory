import type { Category } from "./Category";

export interface CategoryOptionProps {
  value: string;
  label: string;
  color: string;
  isSelected: boolean;
  onSelect: (value: string) => void;
}

export interface CategorySelectProps {
  categories: Category[];
  selectedCategories: string[];
  setSelectedCategories: (value: string[]) => void;
  width?: string | number;
}