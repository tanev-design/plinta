"""Touch and recovery checks against localhost, Vercel or a Pages project URL."""
import sys
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
site = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4499").rstrip("/") + "/"
errors = []


def fits(page, label):
    page.evaluate("document.fonts.ready")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), label
    for selector in [".plinta-mobile-dock", ".cmdk-list", ".footer-meta-bar", ".os-metric-row"]:
        assert page.locator(selector).evaluate_all(
            "els => els.every(el => el.scrollWidth <= el.clientWidth + 1)"
        ), (label, selector)


with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome")
    context = browser.new_context(is_mobile=True, has_touch=True, reduced_motion="reduce",
                                  viewport={"width": 360, "height": 740})
    context.set_default_timeout(10000)
    page = context.new_page()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append((r.status, r.url))
            if r.status >= 400 and r.request.resource_type != "document" else None)
    page.on("requestfailed", lambda r: errors.append((r.failure, r.url))
            if r.failure != "net::ERR_ABORTED" else None)

    manifest = context.request.get(site + "manifest.webmanifest").json()
    for path in [manifest["start_url"], *(icon["src"] for icon in manifest["icons"])]:
        target = urljoin(site, path)
        assert target.startswith(site) and context.request.get(target).ok, target

    for path in ["missing/nested/page?qa=1", "articles/missing/section/"]:
        assert page.goto(site + path).status == 404
        page.locator(".pw-form").wait_for()
        assert page.evaluate("document.baseURI") == site
        assert page.evaluate("document.styleSheets.length >= 6")
        for link in page.locator(".hero-actions a").all():
            assert link.evaluate("a => a.href") == urljoin(site, link.get_attribute("href"))
        sketch = page.locator(".ps-sketch").first
        sketch.locator("summary").tap()
        sketch.locator(".ps-button").last.tap()
        assert sketch.locator(".ps-index").inner_text() == "2 / 3"
        assert not errors, errors[:4]

    page.locator(".hero-actions a").first.tap()
    page.wait_for_url(site + "index.html")
    page.locator("#theme-toggle").tap()
    assert page.locator("html").get_attribute("data-theme") == "dark"
    page.locator("#lang-trigger").tap()
    page.locator('[data-lang-code="bg"]').tap()
    page.locator("html[lang=bg]").wait_for()
    page.locator(".pw-art button").last.tap()
    assert page.locator(".pw-number").first.inner_text().startswith("02")
    for tab in page.locator(".directory-tab").all():
        tab.tap()
        assert tab.get_attribute("aria-selected") == "true"

    for path in sorted(root.glob("*.html")) + sorted((root / "articles").glob("*.html")):
        route = path.relative_to(root).as_posix()
        assert page.goto(site + route).ok, route
        assert page.locator("html").get_attribute("data-theme") == "dark", route
        assert page.evaluate("""site => [...document.links].every(link =>
            link.origin !== location.origin || link.href.startsWith(site))""", site), route
        for width, height in [(320, 568), (390, 844), (740, 360)]:
            page.set_viewport_size({"width": width, "height": height})
            fits(page, (route, width))
        menu = page.locator("#mobile-menu-btn")
        if menu.is_visible():
            menu.tap()
            page.locator(".nav-links.is-open").wait_for()
            page.locator(".nav-links a").last.scroll_into_view_if_needed()
            assert page.locator(".nav-links a").last.evaluate(
                "el => el.getBoundingClientRect().bottom <= innerHeight"), route
            page.keyboard.press("Escape")
            assert menu.evaluate("el => el === document.activeElement"), route
        page.set_viewport_size({"width": 320, "height": 568})
        page.locator("#dock-cmdk-btn").tap()
        search = page.locator("#plinta-cmdk-input")
        assert search.evaluate("el => el === document.activeElement"), route
        search.fill("CSS")
        page.locator(".cmdk-item").first.wait_for()
        page.set_viewport_size({"width": 320, "height": 280})
        fits(page, route)
        page.locator(".cmdk-close").tap()
        assert not search.is_visible()
        page.set_viewport_size({"width": 360, "height": 740})

    page.goto(site + "tools.html")
    toggle = page.locator("#os-sidebar-toggle")
    toggle.tap()
    page.locator("#os-sidebar-close").tap()
    assert toggle.get_attribute("aria-expanded") == "false"
    toggle.tap()
    page.locator('[data-side-cat="design"]').tap()
    page.locator('[data-cat-tools="design"] .os-side-tool-btn').first.tap()
    page.locator("#os-tool-mount > *").first.wait_for(state="attached")
    assert not page.locator("#os-sidebar").is_visible()
    page.set_viewport_size({"width": 320, "height": 640})
    for tool in page.evaluate("PlintaCatalog.tools.map(row => row[0])"):
        page.evaluate("id => location.hash = id", tool)
        page.locator(f'.os-side-tool-btn.is-active[data-open-tool="{tool}"]').wait_for(state="attached")
        page.locator("#os-tool-mount > *").first.wait_for(state="attached")
        fits(page, tool)
        assert "Workspace error:" not in page.locator("#os-tool-mount").inner_text(), tool
    page.locator('.dock-item[href="ai-hub.html"]').tap()
    page.locator("#hub-search").fill("no-result-plinta-000")
    page.locator("#hub-empty-reset").tap()
    assert page.locator("#hub-search").input_value() == ""
    browser.close()

assert not errors, errors[:6]
print("Passed nested 404s, touch navigation, search, sketches, themes and mobile layouts.", site)
