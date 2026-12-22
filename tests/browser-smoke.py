"""Validação independente de interface usando Playwright (opcional).
Não substitui a suíte Cypress ou Selenium. Executar com npm start ativo.
"""
import os
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright, expect

BASE_URL=os.getenv("BASE_URL","http://localhost:3000")
OUTPUT=Path(os.getenv("EVIDENCE_DIR","results"))
OUTPUT.mkdir(parents=True,exist_ok=True)

with sync_playwright() as p:
    args={"headless":True,"args":["--no-sandbox"]}
    if os.getenv("CHROME_BIN"): args["executable_path"]=os.environ["CHROME_BIN"]
    browser=p.chromium.launch(**args)
    page=browser.new_page(viewport={"width":1440,"height":900})
    page.goto(BASE_URL)
    expect(page.get_by_test_id("metric-total")).to_have_text("3")
    page.screenshot(path=str(OUTPUT/"dashboard.png"),full_page=True)
    page.get_by_test_id("open-form").click()
    page.get_by_test_id("save").click()
    expect(page.get_by_test_id("form-error")).to_be_visible()
    page.screenshot(path=str(OUTPUT/"validacao-campo.png"),full_page=True)
    title="Smoke demonstrativo "+uuid4().hex[:8]
    page.get_by_test_id("title").fill(title)
    page.get_by_test_id("description").fill("Validação com dados sintéticos.")
    page.get_by_test_id("severity").select_option("Alta")
    page.get_by_test_id("save").click()
    row=page.get_by_test_id("issue-row").filter(has_text=title)
    expect(row).to_be_visible()
    expect(page.get_by_test_id("metric-total")).to_have_text("4")
    expect(row.get_by_test_id("issue-severity")).to_have_text("Alta")
    page.get_by_test_id("search").fill(title)
    expect(page.get_by_test_id("issue-row")).to_have_count(1)
    page.get_by_test_id("status-filter").select_option("Resolvido")
    expect(page.get_by_text("Nenhuma ocorrência encontrada.")).to_be_visible()
    page.get_by_test_id("status-filter").select_option("Aberto")
    expect(row).to_be_visible()
    row.get_by_test_id("issue-status").select_option("Resolvido")
    expect(page.get_by_text("Status atualizado.")).to_be_visible()
    page.reload()
    expect(row.get_by_test_id("issue-status")).to_have_value("Resolvido")
    page.screenshot(path=str(OUTPUT/"status-resolvido.png"),full_page=True)
    page.on("dialog",lambda event:event.accept())
    row.get_by_test_id("delete-issue").click()
    expect(row).to_have_count(0)
    expect(page.get_by_test_id("metric-total")).to_have_text("3")
    page.set_viewport_size({"width":390,"height":844})
    expect(page.get_by_role("heading",name="Gestão de ocorrências")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
    page.screenshot(path=str(OUTPUT/"mobile.png"),full_page=True)
    browser.close()
print("SMOKE: cadastro, campo obrigatório, filtro, status, exclusão e responsividade aprovados.")
