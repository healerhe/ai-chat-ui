import { describe, expect, it } from "vitest";
import "../layout/layout";
import "../layout-header/layout-header";
import "../layout-content/layout-content";
import "../layout-footer/layout-footer";
import "../layout-sider/layout-sider";
import "./default-layout";
import type { SmWcDefaultLayout } from "./default-layout";

describe("sm-wc-default-layout", () => {
  it("renders core layout structure", async () => {
    const el = document.createElement(
      "sm-wc-default-layout",
    ) as SmWcDefaultLayout;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector("sm-wc-layout-header")).toBeTruthy();
    expect(el.shadowRoot?.querySelector("sm-wc-layout-content")).toBeTruthy();
    expect(el.shadowRoot?.querySelectorAll("sm-wc-layout-sider").length).toBe(
      2,
    );
    expect(
      el.shadowRoot?.querySelector(".default-layout-title")?.textContent,
    ).toContain("Default Title");
  });

  it("renders custom title and logo", async () => {
    const el = document.createElement(
      "sm-wc-default-layout",
    ) as SmWcDefaultLayout;
    el.headerTitle = "My App";
    el.logo = "/logo.png";
    document.body.appendChild(el);
    await el.updateComplete;

    expect(
      el.shadowRoot?.querySelector(".default-layout-title")?.textContent,
    ).toContain("My App");
    expect(
      el.shadowRoot
        ?.querySelector(".default-layout-logo-img")
        ?.getAttribute("src"),
    ).toBe("/logo.png");
  });

  it("renders logo slot when logo url is not provided", async () => {
    const el = document.createElement(
      "sm-wc-default-layout",
    ) as SmWcDefaultLayout;
    const slotLogo = document.createElement("span");
    slotLogo.slot = "logo";
    slotLogo.textContent = "SLOT-LOGO";
    el.appendChild(slotLogo);

    document.body.appendChild(el);
    await el.updateComplete;

    const logoSlot = el.shadowRoot?.querySelector('slot[name="logo"]') as HTMLSlotElement | null;
    const assigned = logoSlot?.assignedNodes({ flatten: true }) ?? [];

    expect(assigned.length).toBeGreaterThan(0);
    expect((assigned[0] as HTMLElement).textContent).toContain("SLOT-LOGO");
  });

  it("uses logo slot first when both slot and logo url exist", async () => {
    const el = document.createElement(
      "sm-wc-default-layout",
    ) as SmWcDefaultLayout;
    el.logo = "/logo.png";

    const slotLogo = document.createElement("span");
    slotLogo.slot = "logo";
    slotLogo.textContent = "SLOT-FIRST";
    el.appendChild(slotLogo);

    document.body.appendChild(el);
    await el.updateComplete;

    const logoSlot = el.shadowRoot?.querySelector('slot[name="logo"]') as HTMLSlotElement | null;
    const assigned = logoSlot?.assignedNodes({ flatten: true }) ?? [];

    expect(assigned.length).toBeGreaterThan(0);
    expect((assigned[0] as HTMLElement).textContent).toContain("SLOT-FIRST");
    expect(el.shadowRoot?.querySelector(".default-layout-logo-img")).toBeFalsy();
  });
});
