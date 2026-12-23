import Image, { type ImageProps } from "next/image";
import { Project } from "@/types";

/**
 * Artwork that fills a card frame. The parent supplies the frame: positioned,
 * landscape, overflow hidden, inside a `group`.
 *
 * Phone screens stand side by side instead of filling the frame, because
 * covering a landscape frame with one would crop away most of the screen.
 */
export function ProjectCover({
  project,
  sizes,
  ...loadingProps
}: {
  project: Project;
  sizes: string;
} & Pick<ImageProps, "loading" | "priority">) {
  const cover = project.images[0] ?? project.video?.poster;
  if (!cover) return null;

  // Every alt is empty because the linked title beside the card already names
  // the project, so a screen reader would hear it twice.
  if (project.portraitImages) {
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-[4%] transition-transform duration-500 ease-out group-hover:scale-[1.015]">
        {project.images.slice(0, 3).map((src) => (
          <div
            key={src}
            className="relative aspect-phone h-[86%] overflow-hidden border border-border-subtle"
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 768px) 28vw, 16vw"
              className="object-cover"
              {...loadingProps}
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <Image
      src={cover}
      alt=""
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
      {...loadingProps}
    />
  );
}
