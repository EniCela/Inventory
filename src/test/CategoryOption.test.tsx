import { render, screen, fireEvent } from "@testing-library/react";
import CategoryOption from "../components/CategoriesButton";
import "@testing-library/jest-dom";

describe("CategoryOption component", () => {
  const mockOnSelect = jest.fn();

  it("displays the category label", () => {
    render(
      <CategoryOption
        value="scaffold"
        label="Scaffold"
        color="#EFD652"
        isSelected={false}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText("Scaffold")).toBeInTheDocument();
  });

  it("shows the CheckIcon when selected", () => {
    render(
      <CategoryOption
        value="scaffold"
        label="Scaffold"
        color="#EFD652"
        isSelected={true}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByTestId("check-icon")).toBeInTheDocument();
  });

  it("calls onSelect when clicked", () => {
    render(
      <CategoryOption
        value="scaffold"
        label="Scaffold"
        color="#EFD652"
        isSelected={false}
        onSelect={mockOnSelect}
      />
    );

    fireEvent.click(screen.getByText("Scaffold"));
    expect(mockOnSelect).toHaveBeenCalledWith("scaffold");
  });
});
