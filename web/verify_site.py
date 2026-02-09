from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # English version
        try:
            print("Navigating to English version...")
            page.goto("http://localhost:3001/en")
            page.screenshot(path="home_en.png", full_page=True)
            print("Screenshot home_en.png saved.")
        except Exception as e:
            print(f"Failed to capture English version: {e}")

        # Arabic version
        try:
            print("Navigating to Arabic version...")
            page.goto("http://localhost:3001/ar")
            page.screenshot(path="home_ar.png", full_page=True)
            print("Screenshot home_ar.png saved.")
        except Exception as e:
            print(f"Failed to capture Arabic version: {e}")

        browser.close()

if __name__ == "__main__":
    run()
