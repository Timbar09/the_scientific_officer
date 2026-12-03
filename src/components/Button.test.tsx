import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Button from "./Button";

describe("Button", () => {
  it("passes the filled state to its icon", () => {
    render(
      <Button icon={{ name: "dark_mode", filled: true }}>
        Toggle theme
      </Button>,
    );

    expect(screen.getByText("dark_mode")).toHaveClass("is-filled");
  });

  it("fills its icon while hovered and restores the prop state on leave", () => {
    render(
      <Button icon={{ name: "dark_mode" }}>
        Toggle theme
      </Button>,
    );

    const button = screen.getByRole("button");
    const icon = screen.getByText("dark_mode");

    expect(icon).not.toHaveClass("is-filled");

    fireEvent.mouseEnter(button);
    expect(icon).toHaveClass("is-filled");

    fireEvent.mouseLeave(button);
    expect(icon).not.toHaveClass("is-filled");
  });

  it("keeps the icon filled when its prop is true after hover ends", () => {
    render(
      <Button icon={{ name: "dark_mode", filled: true }}>
        Toggle theme
      </Button>,
    );

    const button = screen.getByRole("button");
    const icon = screen.getByText("dark_mode");

    fireEvent.mouseEnter(button);
    fireEvent.mouseLeave(button);

    expect(icon).toHaveClass("is-filled");
  });
});
