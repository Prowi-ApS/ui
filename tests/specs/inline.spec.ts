import type { Locator, Page } from "@playwright/test"
import { expect, test } from "../fixtures"

// Popups with `inline` stay where they render, inside a positioned frame, and
// are still placed against their trigger, flipped and shifted within the frame.

const frame = (page: Page) => page.getByTestId("frame")

async function boxes(frame: Locator, popup: Locator, trigger: Locator) {
  const [frameBox, popupBox, triggerBox] = await Promise.all([
    frame.boundingBox(),
    popup.boundingBox(),
    trigger.boundingBox(),
  ])
  return { frameBox: frameBox!, popupBox: popupBox!, triggerBox: triggerBox! }
}

async function expectInlineBeside(
  page: Page,
  popup: Locator,
  trigger: Locator,
  side: "below" | "above" = "below"
) {
  await expect(popup).toBeVisible()
  expect(
    await popup.evaluate((el) => ({
      topLayer: el.matches(":popover-open"),
      inFrame: !!el.closest("[data-testid=frame]"),
      inline: el.closest("[data-inline]") !== null,
    }))
  ).toEqual({ topLayer: false, inFrame: true, inline: true })
  const { frameBox, popupBox, triggerBox } = await boxes(
    frame(page),
    popup,
    trigger
  )
  expect(popupBox.x).toBeGreaterThanOrEqual(frameBox.x)
  expect(popupBox.y).toBeGreaterThanOrEqual(frameBox.y)
  expect(popupBox.x + popupBox.width).toBeLessThanOrEqual(
    frameBox.x + frameBox.width
  )
  expect(popupBox.y + popupBox.height).toBeLessThanOrEqual(
    frameBox.y + frameBox.height
  )
  if (side === "below") {
    expect(popupBox.y).toBeGreaterThanOrEqual(triggerBox.y + triggerBox.height)
  } else {
    expect(popupBox.y + popupBox.height).toBeLessThanOrEqual(triggerBox.y)
  }
}

test.beforeEach(async ({ open }) => {
  await open("inline-frame")
})

test("a menu opens below its trigger inside the frame, with its submenu", async ({
  page,
}) => {
  const trigger = page.getByRole("button", { name: "Edit" })
  await trigger.click()
  const menu = page.getByRole("menu").first()
  await expectInlineBeside(page, menu, trigger)
  await page.getByRole("menuitem", { name: "Find" }).hover()
  const sub = page.getByRole("menu").nth(1)
  await expect(sub).toBeVisible()
  expect(
    await sub.evaluate((el) => ({
      topLayer: el.matches(":popover-open"),
      inFrame: !!el.closest("[data-testid=frame]"),
    }))
  ).toEqual({ topLayer: false, inFrame: true })
  const parent = await menu.boundingBox()
  const child = await sub.boundingBox()
  expect(child!.x).toBeGreaterThan(parent!.x + parent!.width / 2)
  await page.keyboard.press("Escape")
})

test("a select lists its options inside the frame, and flips up at the bottom", async ({
  page,
}) => {
  const top = page.getByRole("combobox").first()
  await top.click()
  await expectInlineBeside(page, page.getByRole("listbox"), top)
  await page.keyboard.press("Escape")
  const bottom = page.getByTestId("bottom-select")
  await bottom.click()
  await expectInlineBeside(page, page.getByRole("listbox"), bottom, "above")
  await page.getByRole("option", { name: "Green" }).click()
  await expect(bottom).toHaveText("Green")
})

test("a combobox filters its list inside the frame", async ({ page }) => {
  const input = page.getByRole("combobox", { name: "Color" })
  await input.fill("gr")
  const list = page.getByRole("listbox")
  await expectInlineBeside(page, list, input)
  await expect(page.getByRole("option")).toHaveCount(1)
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(input).toHaveValue("Green")
})

test("an autocomplete suggests inside the frame", async ({ page }) => {
  const input = page.getByRole("combobox", { name: "Search" })
  await input.fill("bl")
  await expectInlineBeside(page, page.getByRole("listbox"), input)
  await expect(page.getByRole("option")).toHaveCount(1)
})

test("a tooltip and a popover stay in the frame beside their triggers", async ({
  page,
}) => {
  const hint = page.getByRole("button", { name: "Hint" })
  await hint.hover()
  await expectInlineBeside(page, page.getByRole("tooltip"), hint, "below")
  const panel = page.getByRole("button", { name: "Panel" })
  await panel.click()
  await expectInlineBeside(
    page,
    page.getByRole("dialog").filter({ hasText: "Panel text" }),
    panel
  )
})

test("a date picker opens its calendar inside the frame", async ({ page }) => {
  const trigger = page.getByRole("button", { name: /Choose date/ })
  await trigger.click()
  await expectInlineBeside(
    page,
    page.getByRole("dialog").filter({ has: page.getByRole("grid") }),
    trigger
  )
  await page.getByRole("gridcell", { name: /17/ }).first().click()
})

test("a container picks the frame, not the nearest positioned ancestor", async ({
  page,
}) => {
  const trigger = page.getByRole("button", { name: "Actions" })
  await trigger.click()
  const menu = page.getByRole("menu")
  await expect(menu).toBeVisible()
  const outer = page.getByTestId("container-frame")
  expect(
    await menu.evaluate((el) => ({
      topLayer: el.matches(":popover-open"),
      parent: el.parentElement?.getAttribute("data-testid"),
    }))
  ).toEqual({ topLayer: false, parent: "container-frame" })
  const { frameBox, popupBox } = await boxes(outer, menu, trigger)
  expect(popupBox.x + popupBox.width).toBeLessThanOrEqual(
    frameBox.x + frameBox.width
  )
  expect(popupBox.width).toBeGreaterThan(100)
})
