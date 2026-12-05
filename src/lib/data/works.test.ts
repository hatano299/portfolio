import { describe, expect, it } from "vitest";
import works from "@/lib/data/works.json";
import { ROUTES } from "@/lib/data/routes";

describe("works.json", () => {
  it("work(/about)のタイトル、画像が正しい", () => {
    // Arrange
    const aboutWork = works.find((work) => work.link_url === ROUTES.ABOUT);

    // Assert
    expect(aboutWork).toBeDefined();
    expect(aboutWork?.title).toBe("about");
    expect(aboutWork?.image_url).toBe("/favicon/apple-touch-icon.png");
  });

  const internalWorks = works.filter((work) => work.link_url.startsWith("/"));
  it.each(internalWorks)("work(id=$id)の内部リンクは実在するルートを指す", (work) => {
    // Assert
    expect(Object.values(ROUTES)).toContain(work.link_url);
  });
});
