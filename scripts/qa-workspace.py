"""Optional local browser regression check. Requires Python Playwright and Chrome."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
origin = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4499").rstrip("/")
pages = sorted(root.glob("*.html")) + sorted((root / "articles").glob("*.html"))
errors = []

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(channel="chrome")
    page = browser.new_page(reduced_motion="reduce")
    page.set_default_timeout(5000)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.on("console", lambda m: errors.append(m.text[:180]) if m.type == "error" else None)
    # Never trigger a model download in automated tests.
    page.add_init_script('Object.defineProperty(window, "LanguageModel", {value: undefined, configurable: true})')

    def check_width(label):
        page.evaluate("()=>document.fonts.ready")
        assert page.evaluate("document.body.scrollWidth <= innerWidth + 1"), label

    for path in pages:
        page.goto(origin + "/" + path.relative_to(root).as_posix())
        if path.name == "ai-hub.html":
            search = page.locator("#hub-search")
            search.fill("plinta-no-match-987654321")
            page.locator("#hub-empty-reset").wait_for()
            search.fill("")
            page.locator("#hub-empty-reset").wait_for(state="hidden")
        else:
            assert page.locator(".pw-form").count() == 1, path
        for width in (320, 360, 390, 768, 1024, 1440, 1920):
            page.set_viewport_size({"width": width, "height": 900})
            check_width((path.name, width))
        for button in page.locator(".pw-starters button").all():
            button.click()
            page.locator(".pw-block").first.wait_for()
            check_width((path.name, button.inner_text()))

    page.goto(origin + "/")
    field = page.locator(".pw-form input")
    field.fill("Създай палитра #aa2244 и типографска скала 20px")
    field.press("Enter")
    page.locator('[data-component="type"]').wait_for()
    page.locator(".pw-block input[type=color]").fill("#217abc")
    field.fill("добави градиент")
    field.press("Enter")
    page.locator('[data-component="gradient"]').wait_for()
    assert page.locator(".pw-block").count() == 3
    assert page.locator(".pw-block input[type=color]").nth(1).input_value() == "#217abc"
    page.goto(origin + "/index.html#encyclopedia")
    page.locator(".term-item").first.wait_for()

    page.goto(origin + "/tools.html")
    tools = page.evaluate("PlintaCatalog.tools.map(row => row[0])")
    assert len(tools) == 47
    for tool in tools:
        page.evaluate("id=>location.hash=id", tool)
        page.locator(f'.os-side-tool-btn.is-active[data-open-tool="{tool}"]').wait_for(state="attached")
        page.locator("#os-tool-mount > *").first.wait_for(state="attached")
        assert "Workspace error:" not in page.locator("#os-tool-mount").inner_text(), tool
        check_width(tool)
    browser.close()

assert not errors, errors
print(f"Passed {len(pages)} routes, {len(tools)} tools and local composition checks.")
