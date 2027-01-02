import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import OscarInteractiveHome from "./OscarInteractiveHome";

describe("Study Hub homepage",()=>{
  const html=renderToStaticMarkup(<OscarInteractiveHome />);
  it("presents the Study Hub and separates exam revision from fun learning",()=>{
    expect(html).toContain("Study Hub");
    expect(html).toContain("Exam Revision");
    expect(html).toContain("Fun Learn");
    expect(html).not.toContain("Project Centre");
  });
  it("lists Exam Race before Exam Paper Practice",()=>{
    const race=html.indexOf("Exam Race");
    const papers=html.indexOf("Exam Paper Practice");
    expect(race).toBeGreaterThan(-1);
    expect(papers).toBeGreaterThan(-1);
    expect(race).toBeLessThan(papers);
  });
  it("keeps the three live activities and removes the retired bank review",()=>{
    expect(html).toContain("/exam-race");
    expect(html).toContain("/exam-simulator");
    expect(html).toContain("triviaoscar.rork.app");
    expect(html).not.toContain("Small banks, big questions");
    expect(html).not.toContain("/bank-review");
  });
});
