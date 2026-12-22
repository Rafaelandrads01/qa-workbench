"""Automação web com Selenium WebDriver e Python. Inicie npm start primeiro."""
import os
from uuid import uuid4
import pytest
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait, Select
from selenium.webdriver.support import expected_conditions as EC

BASE_URL = os.getenv("BASE_URL", "http://localhost:3000")

@pytest.fixture
def browser():
    options = webdriver.ChromeOptions()
    options.add_argument("--headless=new")
    options.add_argument("--window-size=1280,900")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    if os.getenv("CHROME_BIN"):
        options.binary_location = os.environ["CHROME_BIN"]
    driver = webdriver.Chrome(options=options)
    driver.get(BASE_URL)
    WebDriverWait(driver, 10).until(lambda d: d.find_element(By.ID, "metric-total").text.isdigit())
    yield driver
    driver.quit()

def by_test(driver, value):
    return driver.find_element(By.CSS_SELECTOR, f'[data-testid="{value}"]')

def issue_row(driver, title):
    return next((x for x in driver.find_elements(By.CSS_SELECTOR, '[data-testid="issue-row"]') if title in x.text), None)

def create(driver, title):
    by_test(driver, "open-form").click()
    by_test(driver, "title").send_keys(title)
    by_test(driver, "description").send_keys("Cenário Selenium demonstrativo")
    Select(by_test(driver, "severity")).select_by_visible_text("Alta")
    by_test(driver, "save").click()
    return WebDriverWait(driver, 10).until(lambda d: issue_row(d, title))

def test_create_and_change_status(browser):
    title = "Selenium " + uuid4().hex[:8]
    row = create(browser, title)
    assert row.find_element(By.CSS_SELECTOR, '[data-testid="issue-severity"]').text == "Alta"
    Select(row.find_element(By.CSS_SELECTOR, '[data-testid="issue-status"]')).select_by_visible_text("Resolvido")
    WebDriverWait(browser, 10).until(EC.text_to_be_present_in_element((By.ID,"toast"),"Status atualizado."))
    browser.refresh()
    row = WebDriverWait(browser, 10).until(lambda d: issue_row(d, title))
    assert Select(row.find_element(By.CSS_SELECTOR, '[data-testid="issue-status"]')).first_selected_option.text == "Resolvido"

def test_required_title(browser):
    by_test(browser, "open-form").click()
    by_test(browser, "save").click()
    assert WebDriverWait(browser,10).until(EC.visibility_of_element_located((By.ID,"form-error"))).text.startswith("Título")
