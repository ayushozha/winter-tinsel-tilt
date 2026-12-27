from playwright.sync_api import expect
import re

def run(p,narrow,snap,out):
    p.set_default_timeout(16000)
    main=p.locator('main')
    board=p.locator('#winter')
    size=p.locator('#size')
    directions={'u':'up','r':'right','d':'down','l':'left'}
    keys={'u':'w','r':'d','d':'s','l':'a'}
    def settle():
        expect(main).to_have_attribute('data-mode',re.compile('^(won|ready)$'),timeout=12000)
    def move(d,keyboard=False):
        if keyboard:p.keyboard.press(keys[d])
        else:
            btn=p.locator('[data-dir="'+directions[d]+'"]')
            if narrow:btn.tap()
            else:btn.click()
        settle()
    expect(p).to_have_title('🟢 Tinsel Tilt')
    expect(size).to_have_text('Snowball 1 / 3')
    p.evaluate('document.fonts.ready')
    snap('flurry',{'board':'#winter','stage':'#stage','size':'#size'})
    p.locator('#guide').click()
    expect(p.locator('dialog')).to_contain_text('steam')
    p.locator('#return').click()
    p.locator('#audio').click()
    expect(p.locator('#audio')).to_have_attribute('aria-pressed','false')
    p.locator('#hint').click()
    expect(p.locator('#cue')).to_contain_text('4 to go')
    expect(p.locator('[data-dir="up"]')).to_have_class('suggested')
    p.keyboard.press('ArrowUp')
    settle()
    expect(size).to_have_text('Snowball 2 / 3')
    p.locator('#undo').click()
    expect(size).to_have_text('Snowball 1 / 3')
    W,H=p.viewport_size['width'],p.viewport_size['height']
    p.mouse.move(W*.56,H*.47)
    p.mouse.down()
    p.mouse.move(W*.73,H*.31)
    p.mouse.up()
    settle()
    expect(size).to_have_text('Snowball 2 / 3')
    p.keyboard.press('r')
    expect(size).to_have_text('Snowball 1 / 3')
    p.locator('#audio').click()
    for i,route in enumerate(['udru','rdlr','lrdlr','ruldru','urldrud','drlurdulr']):
        expect(main).to_have_attribute('data-board',str(i+1))
        for j,d in enumerate(route):
            move(d,not narrow and j%2==0)
            if i==0 and j==1:
                expect(size).to_have_text('Snowball 3 / 3')
                snap('starbound',{'size':'#size','board':'#winter'})
            if i==3 and j==2:snap('steam',{'cue':'#cue','board':'#winter'})
        expect(main).to_have_attribute('data-mode','won')
        expect(p.locator('#moves')).to_have_text(str(len(route))+' rolls')
        if i==5:
            expect(p.locator('#stage')).to_have_text('Merry Christmas!')
            snap('snowman',{'button':'#advance','title':'#stage','board':'#winter'})
        p.locator('#advance').click()
    expect(main).to_have_attribute('data-board','1')
    expect(size).to_have_text('Snowball 1 / 3')
    expect(p.locator('#undo')).to_be_disabled()
