import React from "react";
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { ProjectsSection } from "../sections/ProjectsSection";
import { Project } from "@/types";

vi.mock("next/image", () => ({
  __esModule: true,
  default (props: { alt: string; src: string }) {
    return <img alt={props.alt} src={props.src} />;
  },
}));

vi.mock("motion/react", () => {
  const React = require("react");
  return {
    motion: { div: ({ children, ...p }: { children?: React.ReactNode }) => <div {...p}>{children}</div> },
    useReducedMotion: () => true,
  };
});

const mockProjects: Project[] = [
  {
    id: "test-1",
    title: "Test Web Project",
    description: "A test web project description",
    longDescription: "Longer text",
    technologies: ["React", "TypeScript", "Next.js"],
    category: "web",
    images: ["/test-image-1.jpg"],
    liveUrl: "https://test-web.example.com",
    githubUrl: "https://github.com/test/web-project",
    featured: true,
    completedAt: new Date("2024-01-15"),
  },
  {
    id: "test-2",
    title: "Test Mobile App",
    description: "A test mobile app description",
    technologies: ["React Native", "TypeScript"],
    category: "mobile",
    images: ["/test-image-2.jpg"],
    featured: true,
    completedAt: new Date("2023-06-01"),
  },
];

describe("ProjectsSection", () => {
  it("renders featured work heading", () => {
    render(<ProjectsSection projects={mockProjects} limit={3} />);
    expect(
      screen.getByText("Selected work")
    ).toBeInTheDocument();
  });

  it("links to project detail and index", () => {
    render(<ProjectsSection projects={mockProjects} limit={3} />);
    expect(screen.getByRole("link", { name: /View all projects/i })).toHaveAttribute(
      "href",
      "/projects"
    );
    expect(screen.getByRole("link", { name: /Test Web Project/i })).toHaveAttribute(
      "href",
      "/projects/test-1"
    );
  });
});


it("shows every phone screen on a portrait project, but one image otherwise", () => {
  const images = ["/screen-1.jpg", "/screen-2.jpg", "/screen-3.jpg"];
  const [landscape, portrait] = mockProjects;
  const { container } = render(
    <ProjectsSection
      projects={[
        { ...landscape, images },
        { ...portrait, images, portraitImages: true },
      ]}
    />
  );

  const [first, second] = container.querySelectorAll("article");
  expect(first.querySelectorAll("img")).toHaveLength(1);
  expect(
    [...second.querySelectorAll("img")].map((img) => img.getAttribute("src"))
  ).toEqual(images);
});

it("leads selected work with Passaggio and its poster", () => {
  const { container } = render(<ProjectsSection />);
  const first = container.querySelector("article");
  expect(first).toHaveTextContent("Passaggio");
  expect(first?.querySelector("img")).toHaveAttribute("src", "/projects/passaggio/poster.webp");
  expect(container.querySelectorAll("article")).toHaveLength(3);
});
