"use client";

import { useMemo, useState } from "react";
import { Project } from "@/types";
import { PROJECT_CATEGORIES } from "@/lib/constants";
import { filterProjectsByCategory, sortProjectsByFeatured } from "@/lib/projectData";
import { ProjectListCard } from "../_components/projects/ProjectListCard";
import { cn } from "@/lib/utils";

/** The grid's first row at its widest: the images in view when the page opens. */
const EAGER_CARDS = 2;

export function ProjectsCatalog({ projects }: { projects: Project[] }) {
  const [category, setCategory] =
    useState<(typeof PROJECT_CATEGORIES)[number]>("all");

  // Only categories that have something in them. "desktop" and "other" have
  // no projects today, so as buttons they could only ever lead to an empty list.
  const categories = useMemo(
    () =>
      PROJECT_CATEGORIES.filter(
        (cat) => cat === "all" || projects.some((p) => p.category === cat)
      ),
    [projects]
  );

  const filtered = useMemo(() => {
    const list = filterProjectsByCategory(projects, category);
    return sortProjectsByFeatured(list);
  }, [projects, category]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 mb-10 md:mb-12"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={category === cat}
            onClick={() => setCategory(cat)}
            className={cn(
              "rounded-control px-4 py-1.5 text-xs font-medium transition-colors active:translate-y-px",
              "border border-border-subtle",
              category === cat
                ? "bg-surface-inverse text-content-inverse border-surface-inverse"
                : "bg-surface-elevated text-content-secondary hover:border-accent hover:text-content-primary"
            )}
          >
            {cat === "all" ? "All" : cat}
          </button>
        ))}
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
        {filtered.map((project, index) => (
          <ProjectListCard
            key={project.id}
            project={project}
            eager={index < EAGER_CARDS}
          />
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="text-content-muted text-center py-16">
          No projects in this category.
        </p>
      ) : null}
    </div>
  );
}
