import { describe, expect, it } from "vitest";
import { config } from "../proxy";

const gated = (path: string) => new RegExp(`^${config.matcher[0]}$`).test(path);

describe("proxy matcher", () => {
  it("leaves the files search engines read open to anonymous visitors", () => {
    for (const path of ["/robots.txt", "/sitemap.xml", "/llms.txt", "/BingSiteAuth.xml", "/og.jpg", "/yandex_98347338897e5208.html"]) expect(gated(path)).toBe(false);
  });

  it("leaves the privacy policy open", () => {
    expect(gated("/privacy")).toBe(false);
  });

  it("still gates the app's pages", () => {
    for (const path of ["/", "/projects", "/profile", "/projects/1/documents/robots.txt-notes"]) expect(gated(path)).toBe(true);
  });
});
