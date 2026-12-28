import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";

import { DeckViewer } from "@/components/decks/DeckViewer";
import { COMPANY_INTRO_SLIDES, WORKSHOP_DECK_SLIDES } from "@/lib/decks";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, className }: { to: string; children: ReactNode; className?: string }) => (
    <a href={to} className={className}>
      {children}
    </a>
  ),
}));

describe("Pitch Decks", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders DeckViewer and navigates slides via buttons and keyboard", () => {
    render(<DeckViewer title="Company Deck" slides={COMPANY_INTRO_SLIDES} />);
    expect(screen.getByText(`1 / ${COMPANY_INTRO_SLIDES.length}`)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: COMPANY_INTRO_SLIDES[0]!.title }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(screen.getByText(`2 / ${COMPANY_INTRO_SLIDES.length}`)).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: COMPANY_INTRO_SLIDES[1]!.title }),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByText(`3 / ${COMPANY_INTRO_SLIDES.length}`)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(screen.getByText(`2 / ${COMPANY_INTRO_SLIDES.length}`)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "End" });
    expect(
      screen.getByText(`${COMPANY_INTRO_SLIDES.length} / ${COMPANY_INTRO_SLIDES.length}`),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Home" });
    expect(screen.getByText(`1 / ${COMPANY_INTRO_SLIDES.length}`)).toBeInTheDocument();
  });

  it("contains zero cybersecurity tracks in workshop deck slides", () => {
    const text = JSON.stringify(WORKSHOP_DECK_SLIDES).toLowerCase();
    expect(text).not.toContain("cyber");
  });
});
