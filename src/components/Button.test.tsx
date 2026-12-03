import { render, screen } from "@testing-library/react";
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
});
