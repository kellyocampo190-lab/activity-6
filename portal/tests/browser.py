from pathlib import Path
import os
from playwright.sync_api import sync_playwright, expect

base=os.environ['BASE_URL']
shots=Path(os.environ['SHOT_DIR'])
shots.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    browser=p.chromium.launch(channel='chrome',args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1000,'height':530})
    assert page.request.get(base+'/api/products').status==200
    page.goto(base+'/products')
    expect(page.get_by_role('heading',name='Product View')).to_be_visible()
    expect(page.locator('tbody tr')).to_have_count(1)
    page.screenshot(path=shots/'products-index.png')
    assert page.get_by_role('link',name='Edit').count()==0
    page.get_by_role('link',name='Add Product').click()
    expect(page.get_by_role('heading',name='New Product Creation')).to_be_visible()
    page.screenshot(path=shots/'products-create.png')
    page.get_by_role('link',name='Back to Products').click()
    expect(page.get_by_role('heading',name='Product View')).to_be_visible()
    assert page.request.get(base+'/products/1/edit').status==200
    browser.close()
