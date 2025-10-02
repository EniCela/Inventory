import { render, screen, fireEvent } from "@testing-library/react";
import Sidebar from "../components/Sidebar";
import { categories } from "../constant/Categories";

describe("Sidebar component", () => {
  let selectedCategories: string[];
  let setSelectedCategories: jest.Mock;

  beforeEach(() => {
    selectedCategories = [];
    setSelectedCategories = jest.fn();
  });

  it("renders all categories", () => {
    render(
      <Sidebar
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
      />
    );

    categories.forEach((cat) => {
      expect(screen.getByText(cat.label)).toBeInTheDocument();
    });
  });

  it("selects and deselects a category when clicked", () => {
    render(
      <Sidebar
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
      />
    );

    const firstCategoryButton = screen.getByText(categories[0].label);

    // Click to select
    fireEvent.click(firstCategoryButton);
    expect(setSelectedCategories).toHaveBeenCalledWith([categories[0].value]);

    // Simulate that the category is already selected and click again to deselect
    selectedCategories = [categories[0].value];
    render(
      <Sidebar
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
      />
    );

    fireEvent.click(screen.getByText(categories[0].label));
    expect(setSelectedCategories).toHaveBeenCalledWith([]);
  });

  it("shows CheckIcon when a category is selected", () => {
    selectedCategories = [categories[1].value]; 
    render(
      <Sidebar
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
      />
    );

    const secondCategoryButton = screen.getByText(categories[1].label);
    expect(secondCategoryButton.querySelector("svg")).toBeInTheDocument();
  });

  it("Go Back button exists and can be clicked", () => {
    render(
      <Sidebar
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
      />
    );

    const goBackButton = screen.getByText(/Go Back/i);
    expect(goBackButton).toBeInTheDocument();

    fireEvent.click(goBackButton);
  });
});
