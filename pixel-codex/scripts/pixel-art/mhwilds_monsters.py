# 몬스터 헌터 와일즈 대형 몬스터 34종 64x64 도트 아이콘.
# 원본 이미지를 볼 수 없어 이름·분류·알려진 특징(색, 뿔, 날개, 촉수 등)을 바탕으로 해석해 그립니다.
# 모두 왼쪽을 보는 옆모습. 실행: python3 mhwilds_monsters.py <출력 폴더>
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from px import G, sh, lt

EYE = (250, 230, 120); WH = (245, 240, 230); HORN = (226, 214, 186); DARK = (40, 34, 40)

def eye(g, x, y, c=EYE):
    g.px(x, y, c); g.px(x + 1, y, c)

def legs(g, xs, top, bottom, c, w=4):
    for x in xs:
        g.rect(x, top, x + w - 1, bottom, c)
        g.rect(x - 1, bottom - 1, x + w, bottom, sh(c, .7))

# ---------------- 비룡종: 날개를 펼친 옆모습 ----------------
def wyvern(body, belly, wing, horn=HORN, *, horns='back', spikes=None, tail='club', crest=None, glow=None, wing_hi=None, chest=None):
    g = G()
    # 뒤쪽 날개
    g.poly([(30, 30), (40, 6), (58, 4), (54, 14), (60, 20), (50, 24), (44, 32)], sh(wing, .7))
    # 꼬리
    g.poly([(40, 36), (56, 40), (62, 46), (60, 48), (50, 44), (38, 42)], body)
    if tail == 'club': g.ellipse((55, 42, 63, 50), sh(body, .8))
    if tail == 'blade': g.poly([(56, 42), (63, 38), (62, 50)], horn)
    # 다리
    legs(g, (24, 36), 40, 58, sh(body, .85), 5)
    # 몸통
    g.ellipse((16, 26, 46, 46), body)
    g.ellipse((18, 36, 40, 46), belly)
    if chest: g.ellipse((20, 32, 32, 42), chest)
    # 앞 날개
    g.poly([(30, 30), (30, 6), (18, 0), (20, 8), (14, 10), (22, 20), (24, 32)], wing)
    for a, b in (((30, 6), (26, 30)), ((18, 0), (26, 28)), ((14, 10), (26, 30))):
        g.line([a, b], sh(wing, .6))
    if wing_hi: g.poly([(29, 8), (20, 2), (22, 8)], wing_hi)
    # 목과 머리
    g.poly([(20, 34), (10, 22), (18, 16), (28, 30)], body)
    g.poly([(0, 20), (8, 13), (20, 15), (20, 24), (4, 26)], body)
    g.poly([(0, 23), (14, 24), (10, 27), (2, 26)], belly)
    eye(g, 9, 17)
    if horns == 'back':
        g.poly([(13, 14), (22, 8), (17, 16)], horn); g.poly([(10, 13), (16, 6), (14, 14)], horn)
    elif horns == 'forward':
        g.poly([(10, 13), (4, 6), (13, 12)], horn); g.poly([(14, 13), (12, 5), (17, 13)], horn)
    elif horns == 'crown':
        for x in (8, 12, 16): g.poly([(x, 14), (x + 1, 7), (x + 3, 14)], horn)
    if crest: g.poly([(12, 14), (20, 4), (24, 10), (18, 16)], crest)
    if spikes:
        for x in range(24, 44, 5): g.poly([(x, 28), (x + 2, 22), (x + 4, 28)], spikes)
    if glow:
        g.line([(28, 34), (44, 38)], glow); g.px(20, 20, glow); g.px(14, 15, glow)
    return g

# ---------------- 해룡종: 길고 유연한 몸 ----------------
def leviathan(body, belly, fin, *, head='long', fins='back', pattern=None, bubbles=None, legs4=True, floating=False):
    g = G()
    y0 = -6 if floating else 0
    # 꼬리
    g.poly([(40, 36 + y0), (52, 30 + y0), (62, 22 + y0), (60, 30 + y0), (54, 40 + y0), (42, 44 + y0)], body)
    g.poly([(58, 20 + y0), (63, 14 + y0), (63, 28 + y0)], fin)
    if legs4: legs(g, (18, 26, 36, 44), 42 + y0, 56 + y0, sh(body, .8), 4)
    g.ellipse((10, 30 + y0, 50, 48 + y0), body)
    g.ellipse((14, 40 + y0, 46, 48 + y0), belly)
    # 머리
    if head == 'long':
        g.poly([(0, 30 + y0), (10, 24 + y0), (20, 28 + y0), (18, 36 + y0), (4, 35 + y0)], body)
        g.poly([(0, 33 + y0), (12, 33 + y0), (10, 36 + y0), (2, 36 + y0)], belly)
    else:
        g.ellipse((2, 24 + y0, 20, 38 + y0), body)
        g.poly([(2, 32 + y0), (12, 33 + y0), (8, 37 + y0)], belly)
    eye(g, 7, 28 + y0)
    if fins == 'back':
        for x in range(16, 46, 6): g.poly([(x, 32 + y0), (x + 3, 22 + y0), (x + 6, 32 + y0)], fin)
    elif fins == 'sail':
        g.poly([(14, 32 + y0), (24, 14 + y0), (40, 16 + y0), (48, 32 + y0)], fin)
        for x in (20, 28, 36): g.line([(x, 31 + y0), (x + 2, 17 + y0)], sh(fin, .65))
    elif fins == 'fluff':
        g.ellipse((18, 22 + y0, 34, 34 + y0), fin); g.ellipse((10, 20 + y0, 20, 30 + y0), fin)
    if pattern:
        for x in range(18, 46, 7): g.rect(x, 35 + y0, x + 2, 37 + y0, pattern)
    if bubbles:
        for (x, y, r) in ((6, 10, 3), (14, 4, 2), (54, 8, 3), (48, 2, 2)):
            g.ellipse((x - r, y - r, x + r, y + r), bubbles); g.px(x - 1, y - 1, WH)
    return g

# ---------------- 아수종: 덩치 큰 네발 짐승 ----------------
def beast(fur, belly, *, ears=None, tusks=None, mane=None, fists=None, back=None, ape=False):
    g = G()
    if ape:
        legs(g, (34, 44), 44, 58, sh(fur, .8), 6)
        g.ellipse((22, 18, 56, 50), fur)
        if back: g.ellipse((30, 14, 56, 34), back)
        g.ellipse((26, 32, 46, 50), belly)
        g.poly([(22, 24), (30, 30), (20, 52), (12, 50)], sh(fur, .85)); g.ellipse((8, 46, 24, 60), fists or sh(fur, .7))
        g.ellipse((4, 10, 30, 36), fur)
        g.ellipse((4, 22, 18, 34), belly)
        eye(g, 10, 20, (30, 26, 30))
        if mane: g.poly([(10, 14), (18, 4), (26, 16)], mane)
        if tusks: g.poly([(8, 30), (4, 38), (10, 32)], tusks)
        return g
    g.poly([(52, 34), (62, 30), (60, 40)], fur)
    legs(g, (16, 24, 42, 50), 40, 58, sh(fur, .8), 6)
    g.ellipse((12, 18, 58, 48), fur)
    if back: g.poly([(18, 22), (30, 8), (46, 10), (56, 26)], back)
    g.ellipse((18, 36, 52, 48), belly)
    g.ellipse((0, 20, 22, 40), fur)
    g.ellipse((0, 30, 12, 40), belly)
    eye(g, 6, 26)
    if ears: g.poly([(10, 22), (14, 10), (18, 22)], ears)
    if mane: g.poly([(12, 18), (20, 8), (30, 16), (22, 30)], mane)
    if tusks: g.poly([(2, 36), (0, 44), (6, 38)], tusks); g.poly([(8, 37), (8, 45), (11, 38)], tusks)
    if fists: g.ellipse((12, 50, 22, 60), fists)
    return g

# ---------------- 수룡종: 두 발로 선 육식 몬스터 ----------------
def brute(body, belly, *, crest=None, snout=None, sacs=None, tail_c=None):
    g = G()
    g.poly([(36, 30), (52, 34), (63, 46), (60, 48), (48, 42), (34, 42)], tail_c or body)
    legs(g, (26, 38), 42, 58, sh(body, .8), 6)
    g.ellipse((18, 20, 48, 48), body)
    g.ellipse((20, 32, 40, 48), belly)
    g.rect(14, 34, 20, 38, sh(body, .8))
    g.ellipse((2, 10, 26, 30), body)
    g.poly([(2, 22), (16, 24), (12, 30), (3, 28)], belly)
    eye(g, 10, 16)
    if snout: g.poly([(4, 18), (-4, 22), (4, 24)], snout)
    if crest: g.poly([(10, 12), (14, 0), (20, 2), (26, 14)], crest)
    if sacs:
        g.ellipse((26, 14, 40, 28), sacs); g.ellipse((36, 18, 46, 30), sacs)
    return g

# ---------------- 조룡종 ----------------
def birdwyvern(body, belly, *, beak, ears=None, crest=None, wing=None):
    g = G()
    g.poly([(40, 34), (58, 30), (62, 36), (44, 42)], body)
    legs(g, (26, 36), 42, 58, sh(body, .8), 4)
    g.poly([(30, 28), (52, 8), (58, 24), (44, 36)], wing or sh(body, .8))
    g.ellipse((16, 24, 46, 46), body)
    g.ellipse((20, 34, 40, 46), belly)
    g.poly([(18, 30), (12, 18), (20, 14), (26, 28)], body)
    g.ellipse((8, 8, 24, 22), body)
    g.poly([(0, 16), (10, 12), (12, 20), (2, 20)], beak)
    eye(g, 14, 12)
    if ears: g.ellipse((16, 2, 30, 18), ears); g.ellipse((19, 5, 27, 15), sh(ears, .7))
    if crest: g.poly([(12, 8), (14, 0), (22, 2), (20, 10)], crest)
    return g

# ---------------- 협각종: 거미형 ----------------
def temnoceran(body, accent, *, petals=None, stripes=None):
    g = G()
    for i, x in enumerate((8, 18, 40, 52)):
        d = -1 if x < 30 else 1
        g.line([(30 + (x - 30) // 3, 34), (x, 22), (x + 6 * d, 56)], sh(body, .7), 2)
    g.ellipse((28, 18, 60, 44), body)
    if stripes:
        for y in (24, 30, 36): g.line([(32, y), (58, y + 2)], stripes, 2)
    if petals:
        for (x, y) in ((34, 8), (46, 6), (56, 14)):
            g.ellipse((x - 6, y - 5, x + 6, y + 7), petals); g.ellipse((x - 2, y - 1, x + 2, y + 3), accent)
    g.ellipse((10, 26, 32, 44), body)
    for x in (12, 16, 20): eye(g, x, 30, (230, 60, 60))
    g.poly([(10, 38), (4, 46), (12, 42)], accent); g.poly([(14, 40), (12, 48), (18, 42)], accent)
    return g

# ---------------- 두족종: 촉수형 ----------------
def cephalopod(body, accent, *, flame=None, spots=None, hood=None):
    g = G()
    for i, (x0, x1, y1) in enumerate(((22, 4, 54), (28, 14, 60), (34, 30, 60), (40, 46, 60), (44, 60, 52), (40, 62, 36))):
        g.line([(x0, 34), ((x0 + x1) // 2, y1 - 8), (x1, y1)], body if i % 2 else sh(body, .8), 4)
        if flame and i % 2 == 0: g.ellipse((x1 - 3, y1 - 5, x1 + 3, y1 + 1), flame)
    g.ellipse((18, 6, 50, 38), body)
    if hood: g.poly([(18, 18), (34, 0), (50, 18), (34, 12)], hood)
    if spots:
        for (x, y) in ((26, 14), (38, 12), (44, 22), (30, 24)): g.rect(x, y, x + 2, y + 2, spots)
    g.ellipse((22, 26, 32, 34), accent)
    eye(g, 24, 28, (255, 230, 120))
    if flame:
        for (x, y) in ((22, 4), (34, 0), (46, 6)): g.poly([(x - 3, y + 6), (x, y - 2), (x + 3, y + 6)], flame)
    return g

# ---------------- 양서종 ----------------
def amphibian(body, belly, *, tongue=None, rock=None):
    g = G()
    legs(g, (34, 46), 44, 58, sh(body, .8), 6)
    g.ellipse((26, 16, 60, 50), body)
    g.ellipse((30, 34, 54, 50), belly)
    if rock: g.ellipse((2, 34, 22, 56), rock); g.ellipse((5, 38, 12, 44), lt(rock, .25))
    g.rect(16, 36, 30, 44, sh(body, .85))
    g.ellipse((8, 14, 34, 36), body)
    g.poly([(8, 28), (30, 30), (24, 36), (10, 34)], belly)
    eye(g, 16, 18); eye(g, 24, 16)
    if tongue: g.line([(10, 32), (6, 40), (10, 46)], tongue, 2)
    return g

PALE = (236, 232, 214)
def guardian(g, accent=(120, 220, 200)):
    """수호룡: 몸을 흰 회색 쪽으로 바래게 하고 청록 발광 맥을 덧그림."""
    n = g.n
    for y in range(n):
        for x in range(n):
            c = g.g[y][x]
            if c is not None: g.g[y][x] = tuple(int(v * .6 + p * .4) for v, p in zip(c, PALE))
    g.line([(18, 38), (28, 34), (36, 38), (46, 36)], accent)
    g.line([(28, 34), (30, 28)], accent); g.line([(36, 38), (38, 44)], accent)
    return g

def draw(id):
    if id == 'chatacabra':
        return amphibian((196, 150, 92), (232, 206, 150), tongue=(220, 110, 120), rock=(140, 128, 116))
    if id == 'quematrice':
        g = brute((214, 110, 54), (238, 190, 120), crest=(250, 200, 70), tail_c=(180, 80, 50))
        g.poly([(54, 44), (63, 40), (63, 50)], (250, 160, 60)); return g
    if id == 'lala-barina':
        return temnoceran((200, 40, 70), (250, 220, 120), petals=(230, 80, 110))
    if id == 'congalala':
        return beast((206, 106, 150), (240, 190, 200), mane=(120, 190, 90), ape=True, fists=(170, 80, 120))
    if id == 'balahara':
        return leviathan((214, 176, 120), (240, 220, 180), (190, 130, 80), head='long', fins='back', pattern=(170, 120, 80))
    if id == 'doshaguma':
        return beast((140, 104, 76), (220, 210, 196), mane=(236, 230, 220), fists=(90, 70, 60), ears=(120, 90, 70))
    if id == 'uth-duna':
        g = leviathan((40, 70, 110), (120, 170, 200), (150, 200, 230), head='long', fins='sail', bubbles=(150, 210, 240))
        return g
    if id == 'rompopolo':
        return brute((90, 60, 110), (160, 120, 170), snout=(70, 50, 80), sacs=(150, 220, 90))
    if id == 'rey-dau':
        g = wyvern((236, 196, 70), (250, 236, 170), (220, 170, 50), (250, 250, 200), horns='forward', tail='blade', glow=(150, 240, 255), wing_hi=(150, 240, 255))
        g.line([(4, 12), (0, 2)], (150, 240, 255)); return g
    if id == 'nerscylla':
        return temnoceran((120, 110, 150), (230, 220, 240), stripes=(70, 60, 100))
    if id == 'hirabami':
        return leviathan((110, 150, 190), (220, 230, 240), (200, 220, 240), head='short', fins='fluff', legs4=False, floating=True)
    if id == 'ajarakan':
        g = beast((150, 60, 40), (220, 150, 90), ape=True, mane=(250, 150, 50), fists=(250, 120, 40), back=(110, 40, 30))
        g.poly([(30, 12), (36, 2), (40, 14)], (250, 180, 60)); g.poly([(42, 14), (50, 4), (52, 18)], (250, 180, 60)); return g
    if id == 'nu-udra':
        return cephalopod((50, 34, 40), (240, 120, 50), flame=(250, 150, 40), hood=(80, 50, 50))
    if id == 'guardian-doshaguma':
        return guardian(beast((150, 140, 130), (220, 214, 200), mane=(236, 236, 226), fists=(110, 100, 96), ears=(130, 120, 110)))
    if id == 'guardian-rathalos':
        return guardian(wyvern((170, 80, 70), (220, 190, 160), (150, 70, 70), HORN, horns='back'))
    if id == 'jin-dahaad':
        g = leviathan((70, 100, 150), (200, 220, 240), (200, 236, 250), head='long', fins='back')
        for x in range(14, 48, 6): g.poly([(x, 31), (x + 3, 14), (x + 6, 31)], (220, 245, 255))
        return g
    if id == 'guardian-ebony-odogaron':
        g = beast((60, 56, 70), (110, 100, 120), ears=(90, 80, 110), back=(40, 36, 50))
        for x in (6, 10): g.poly([(x, 38), (x + 1, 46), (x + 3, 38)], WH)
        return guardian(g, (140, 230, 210))
    if id == 'xu-wu':
        return cephalopod((180, 170, 200), (120, 60, 100), spots=(90, 70, 120))
    if id == 'guardian-arkveld':
        return guardian(wyvern((200, 196, 186), (236, 230, 220), (170, 170, 176), (240, 240, 230), horns='crown', tail='blade', spikes=(240, 240, 230)), (120, 230, 220))
    if id == 'zoh-shia':
        g = wyvern((236, 234, 224), (250, 248, 240), (210, 214, 220), (250, 250, 250), horns='crown', tail='blade', glow=(120, 240, 230), spikes=(140, 240, 230))
        return guardian(g, (110, 230, 220))
    if id == 'arkveld':
        g = wyvern((70, 70, 90), (140, 130, 150), (60, 56, 80), (220, 210, 190), horns='crown', tail='blade', spikes=(220, 210, 190))
        g.line([(26, 30), (6, 46), (2, 52)], (220, 210, 190), 2); g.px(1, 53, (230, 60, 60)); return g
    if id == 'gore-magala':
        g = wyvern((50, 44, 56), (100, 90, 104), (70, 60, 80), (200, 190, 200), horns='back', wing_hi=(150, 120, 190))
        for (x, y) in ((8, 4), (30, 6), (52, 10), (44, 2), (60, 30)): g.px(x, y, (170, 130, 220)); g.px(x + 1, y + 1, (130, 100, 180))
        g.ellipse((4, 14, 12, 20), (60, 52, 66)); return g
    if id == 'rathian':
        return wyvern((96, 140, 70), (200, 190, 130), (80, 120, 60), (220, 200, 150), horns='back', spikes=(190, 170, 110), tail='club')
    if id == 'rathalos':
        return wyvern((200, 50, 44), (230, 170, 110), (170, 40, 44), (40, 34, 40), horns='back', tail='club', wing_hi=(40, 34, 40))
    if id == 'gravios':
        g = wyvern((120, 110, 100), (170, 150, 130), (100, 90, 84), (80, 70, 64), horns='back', tail='club', chest=(230, 120, 60))
        for (x, y) in ((22, 28), (34, 30), (42, 36)): g.ellipse((x, y, x + 5, y + 4), (150, 140, 130))
        return g
    if id == 'yian-kut-ku':
        return birdwyvern((236, 150, 140), (250, 210, 190), beak=(240, 230, 210), ears=(240, 180, 170), wing=(120, 140, 200))
    if id == 'gypceros':
        g = birdwyvern((120, 80, 160), (190, 150, 200), beak=(230, 200, 120), crest=(250, 240, 160), wing=(90, 60, 130))
        g.px(18, 0, WH); g.px(20, 1, WH); return g
    if id == 'blangonga':
        g = beast((236, 236, 240), (200, 206, 220), ape=True, mane=(250, 250, 255), tusks=(250, 236, 200), fists=(180, 186, 200))
        g.poly([(14, 16), (12, 4), (18, 14)], (250, 220, 140)); return g
    if id == 'guardian-fulgur-anjanath':
        g = brute((80, 100, 130), (210, 200, 180), crest=(140, 220, 255), snout=(70, 90, 120))
        g.line([(30, 14), (46, 28)], (180, 240, 255), 2)
        return guardian(g, (150, 230, 250))
    if id == 'mizutsune':
        g = leviathan((236, 226, 222), (250, 210, 220), (230, 160, 190), head='short', fins='fluff', bubbles=(200, 230, 250))
        g.poly([(8, 22), (14, 14), (18, 24)], (230, 160, 190)); return g
    if id == 'lagiacrus':
        g = leviathan((40, 80, 140), (230, 220, 190), (240, 236, 220), head='long', fins='back')
        g.line([(16, 18), (24, 10)], (180, 240, 255)); g.line([(40, 12), (46, 4)], (180, 240, 255)); return g
    if id == 'seregios':
        g = wyvern((220, 186, 60), (240, 220, 150), (200, 160, 50), (60, 60, 70), horns='back', tail='blade', spikes=(60, 60, 70))
        for (x, y) in ((50, 6), (56, 12), (46, 2)): g.poly([(x, y), (x + 3, y + 1), (x, y + 3)], (240, 220, 120))
        return g
    if id == 'omega-planetes':
        g = G(); M = (130, 140, 160); D = (70, 76, 90); R = (230, 60, 60)
        legs(g, (16, 40), 44, 58, D, 8)
        g.rect(12, 20, 52, 46, M); g.rect(14, 22, 50, 26, lt(M, .3))
        g.rect(4, 8, 24, 22, M); g.rect(6, 12, 12, 16, R)
        g.poly([(52, 24), (62, 14), (62, 30), (52, 36)], D)
        g.rect(22, 30, 42, 40, D); g.rect(26, 33, 38, 37, (120, 220, 255))
        g.rect(8, 4, 10, 8, D); g.rect(18, 4, 20, 8, D); return g
    if id == 'gogmazios':
        g = wyvern((50, 42, 40), (90, 70, 60), (40, 34, 34), (190, 160, 110), horns='crown', tail='club', spikes=(190, 160, 110))
        for (x, y) in ((20, 46), (30, 48), (44, 48), (10, 26)): g.ellipse((x - 2, y, x + 2, y + 8), (24, 20, 22))
        g.px(4, 24, (250, 130, 40)); g.px(5, 25, (250, 190, 60)); return g
    raise KeyError(id)

# ================= 소형 몬스터·환경생물 =================
def herbivore(body, belly, *, horns=None, frill=None, fluffy=False, stripe=None):
    g = G()
    g.poly([(44, 30), (60, 26), (62, 32), (46, 38)], body)
    legs(g, (18, 26, 38, 46), 40, 58, sh(body, .8), 5)
    g.ellipse((14, 20, 54, 46), lt(body, .2) if fluffy else body)
    if fluffy:
        for x in range(16, 52, 6): g.ellipse((x, 18, x + 8, 26), lt(body, .35))
    g.ellipse((18, 34, 50, 46), belly)
    if stripe:
        for x in (26, 34, 42): g.line([(x, 22), (x - 2, 34)], stripe, 2)
    g.poly([(18, 30), (10, 14), (16, 12), (24, 28)], body)
    g.ellipse((2, 8, 18, 22), body)
    if frill: g.poly([(12, 10), (20, 0), (26, 12), (18, 20)], frill)
    eye(g, 6, 12, DARK)
    if horns: g.poly([(10, 9), (6, 0), (13, 8)], horns); g.poly([(14, 10), (14, 1), (17, 10)], horns)
    return g

def wingdrake(body, belly, wing, *, beak=None, crest=None):
    g = G()
    g.poly([(30, 28), (40, 4), (60, 6), (50, 30)], sh(wing, .8))
    g.poly([(34, 34), (52, 40), (58, 48), (40, 44)], body)
    legs(g, (26, 34), 42, 56, sh(body, .8), 3)
    g.ellipse((16, 24, 44, 46), body); g.ellipse((20, 34, 38, 46), belly)
    g.poly([(20, 30), (12, 18), (20, 14), (26, 28)], body)
    g.ellipse((6, 8, 24, 22), body)
    g.poly([(0, 16), (8, 14), (10, 20), (2, 19)], beak or belly)
    eye(g, 13, 13)
    if crest: g.poly([(14, 8), (22, 0), (24, 10)], crest)
    g.poly([(28, 30), (18, 6), (6, 8), (16, 20), (22, 34)], wing)
    return g

def flyer(body, wing, *, sting=None, stripes=None, glow=None, abdomen=None, big=False):
    g = G(); k = 1.25 if big else 1.0
    def T(x, y): return (round(32 + (x - 32) * k), round(32 + (y - 32) * k))
    def P(pts, c): g.poly([T(*p) for p in pts], c)
    def E(b, c): a = T(b[0], b[1]); z = T(b[2], b[3]); g.ellipse((a[0], a[1], z[0], z[1]), c)
    P([(26, 26), (14, 8), (30, 12), (34, 24)], wing); P([(34, 26), (48, 6), (52, 18), (38, 30)], lt(wing, .2))
    E((30, 26, 54, 46), abdomen or body)
    if stripes:
        for x in (36, 42, 48): P([(x, 27), (x + 3, 27), (x + 3, 45), (x, 45)], stripes)
    if sting: P([(52, 36), (60, 40), (52, 40)], sting)
    if glow: E((40, 30, 52, 42), glow)
    E((18, 26, 32, 40), body); E((8, 26, 20, 38), sh(body, .85)); eye(g, *T(10, 30), (230, 60, 60))
    for x in (20, 26, 32): g.line([T(x, 38), T(x - 3, 50)], DARK)
    return g

def beetle(shell, *, ball=None, horn=None, glow=None, wedge=False, spots=None):
    g = G()
    if ball: g.ellipse((32, 18, 62, 48), ball); g.ellipse((38, 22, 46, 30), lt(ball, .3))
    for x in (8, 16, 24): g.line([(x + 4, 40), (x, 50)], DARK, 2)
    if wedge: g.poly([(2, 38), (18, 18), (40, 22), (34, 42)], shell)
    else: g.ellipse((4, 22, 36, 44), shell)
    g.line([(20, 22), (20, 43)], sh(shell, .6))
    g.ellipse((8, 24, 18, 30), lt(shell, .35))
    if spots:
        for (x, y) in ((10, 34), (26, 30), (28, 38)): g.rect(x, y, x + 2, y + 2, spots)
    g.ellipse((0, 30, 8, 38), sh(shell, .6)); g.px(2, 32, EYE)
    if horn: g.poly([(2, 30), (0, 20), (6, 28)], horn)
    if glow: g.ellipse((26, 30, 34, 38), glow)
    return g

def mantle(cloak, bug, honey):
    g = G()
    for x in (14, 22, 30): g.line([(x, 46), (x - 4, 56)], DARK, 2)
    g.ellipse((8, 34, 40, 50), bug)
    for i, (x, y) in enumerate(((30, 10), (40, 18), (22, 14), (34, 26), (46, 30), (24, 26))):
        g.poly([(x - 8, y + 12), (x, y - 6), (x + 8, y + 12)], cloak if i % 2 else sh(cloak, .8))
    g.ellipse((32, 30, 46, 44), honey); g.px(36, 33, WH)
    g.ellipse((2, 38, 14, 48), sh(bug, .8)); eye(g, 5, 41, DARK)
    return g

def toad(skin, belly, gas, spots=None):
    g = G()
    g.ellipse((8, 22, 56, 56), skin)
    g.ellipse((14, 38, 50, 58), belly)
    if spots:
        for (x, y) in ((20, 28), (36, 26), (44, 34), (28, 34)): g.ellipse((x, y, x + 5, y + 4), spots)
    g.ellipse((12, 16, 24, 28), skin); g.ellipse((40, 16, 52, 28), skin)
    g.rect(16, 20, 19, 23, DARK); g.rect(44, 20, 47, 23, DARK)
    g.line([(22, 42), (42, 42)], sh(skin, .5))
    legs(g, (6, 52), 48, 58, sh(skin, .8), 6)
    for (x, y, r) in ((6, 8, 4), (52, 6, 5), (30, 4, 3)): g.ellipse((x - r, y - r, x + r, y + r), gas)
    return g

def grub(body, seg):
    g = G()
    for i, x in enumerate(range(6, 54, 9)):
        y = 30 + (4 if i % 2 else -2)
        g.ellipse((x, y - 10, x + 14, y + 10), body if i % 2 else seg)
    g.ellipse((48, 20, 62, 36), sh(body, .85)); g.px(56, 26, DARK); g.px(57, 26, DARK)
    for x in range(10, 50, 9): g.rect(x, 40, x + 1, 44, sh(body, .7))
    return g

def swarm(color, core, n=9):
    g = G()
    pts = ((10, 12), (30, 8), (50, 14), (18, 30), (40, 28), (56, 36), (12, 48), (32, 46), (48, 54))[:n]
    for (x, y) in pts:
        g.ellipse((x - 5, y - 5, x + 5, y + 5), color); g.ellipse((x - 2, y - 2, x + 2, y + 2), core)
        g.px(x - 4, y - 6, lt(color, .5)); g.px(x + 4, y - 6, lt(color, .5))
    return g

def runner(body, belly, crest):
    g = G()
    g.poly([(40, 30), (62, 22), (60, 30), (42, 38)], body)
    g.line([(28, 40), (22, 58)], sh(body, .7), 3); g.line([(36, 40), (40, 58)], sh(body, .7), 3)
    g.ellipse((18, 22, 46, 44), body); g.ellipse((22, 32, 42, 44), belly)
    g.ellipse((4, 14, 24, 30), body); eye(g, 10, 19, DARK)
    g.poly([(14, 16), (22, 2), (28, 6), (20, 18)], crest); g.poly([(22, 2), (30, 0), (28, 6)], crest)
    return g

def smallbird(body, belly, beak, *, owl=False, crest=None, wing=None):
    g = G()
    if owl:
        g.ellipse((14, 10, 50, 56), body); g.ellipse((20, 28, 44, 54), belly)
        g.ellipse((18, 16, 30, 28), WH); g.ellipse((34, 16, 46, 28), WH)
        g.rect(22, 20, 26, 24, DARK); g.rect(38, 20, 42, 24, DARK)
        g.poly([(30, 26), (34, 26), (32, 32)], beak)
        g.poly([(16, 12), (18, 2), (24, 12)], body); g.poly([(40, 12), (46, 2), (48, 12)], body)
        if wing: g.poly([(46, 28), (60, 40), (48, 52)], wing); g.poly([(18, 28), (4, 40), (16, 52)], wing)
        if crest: g.poly([(26, 10), (32, 0), (38, 10)], crest)
        for x in (24, 36): g.rect(x, 54, x + 3, 60, beak)
        return g
    g.poly([(36, 34), (60, 40), (58, 46), (36, 42)], sh(body, .8))
    g.ellipse((14, 22, 46, 48), body); g.ellipse((16, 34, 38, 48), belly)
    g.ellipse((6, 12, 26, 32), body); eye(g, 12, 18, DARK)
    g.poly([(0, 22), (8, 18), (8, 26)], beak)
    if crest: g.poly([(14, 12), (18, 2), (24, 12)], crest)
    g.poly([(24, 28), (46, 24), (40, 40)], wing or sh(body, .8))
    for x in (26, 32): g.line([(x, 48), (x, 58)], beak, 2)
    return g

def lizard(body, belly, *, pouch=None, tailmark=None):
    g = G()
    g.line([(40, 36), (52, 40), (62, 50)], body, 5)
    if tailmark: g.ellipse((52, 42, 62, 54), tailmark)
    for (x, d) in ((18, -4), (34, 4)):
        g.line([(x, 38), (x + d, 46), (x + d - 2, 50)], sh(body, .8), 3)
    g.ellipse((10, 26, 46, 42), body); g.ellipse((14, 34, 42, 42), belly)
    g.ellipse((0, 24, 16, 36), body); eye(g, 5, 27, DARK)
    if pouch: g.ellipse((6, 30, 22, 46), pouch); g.ellipse((9, 33, 13, 37), lt(pouch, .4))
    return g

def shrimp(shell, glow):
    g = G()
    for i, x in enumerate(range(18, 54, 7)):
        g.ellipse((x, 22 + i * 2, x + 12, 40 + i), shell if i % 2 else lt(shell, .15))
    g.poly([(54, 34), (62, 28), (62, 46)], sh(shell, .8))
    g.ellipse((4, 20, 24, 36), shell); eye(g, 8, 24, DARK)
    g.line([(6, 22), (0, 8)], sh(shell, .6)); g.line([(10, 21), (14, 6)], sh(shell, .6))
    for x in range(14, 46, 6): g.line([(x, 38), (x - 2, 48)], sh(shell, .6))
    g.ellipse((28, 26, 40, 34), glow)
    g.ellipse((10, 46, 40, 60), (150, 140, 130)); g.ellipse((14, 48, 22, 52), (190, 180, 170))
    return g

def draw_small(id):
    if id == 'vespoid': return flyer((60, 120, 70), (200, 230, 240), sting=(40, 40, 40), stripes=(230, 200, 60), big=True)
    if id == 'conga': return beast((226, 140, 170), (250, 210, 220), ape=True, mane=(240, 120, 150))
    if id == 'blango': return beast((240, 240, 246), (210, 216, 228), ape=True, fists=(200, 206, 220))
    if id == 'ceratonoth': return herbivore((190, 150, 110), (230, 210, 170), horns=(240, 230, 200), frill=(170, 120, 80))
    if id == 'dalthydon': return herbivore((160, 130, 100), (220, 200, 170), stripe=(120, 90, 70))
    if id == 'bulaqchi': return flyer((150, 90, 50), (240, 220, 160), abdomen=(220, 150, 60))
    if id == 'talioth': return brute((80, 140, 110), (210, 220, 170), crest=(230, 120, 60))
    if id == 'baunos': return wingdrake((110, 90, 80), (200, 180, 160), (90, 70, 70), beak=(220, 200, 140))
    if id == 'gajios': return leviathan((80, 120, 100), (200, 210, 170), (60, 100, 90), head='long', fins='back', legs4=True)
    if id == 'piragill':
        g = leviathan((120, 140, 160), (230, 210, 200), (200, 80, 70), head='short', fins='back', legs4=False)
        for x in (4, 8, 12): g.px(x, 34, WH)
        return g
    if id == 'harpios': return wingdrake((70, 130, 160), (220, 230, 230), (60, 100, 140), beak=(240, 200, 90), crest=(240, 200, 90))
    if id == 'kranodath': return birdwyvern((170, 90, 60), (230, 180, 140), beak=(60, 50, 50), crest=(250, 160, 60))
    if id == 'comaqchi': return flyer((90, 110, 150), (210, 230, 250), abdomen=(170, 200, 230))
    if id == 'gelidron': return amphibian((90, 110, 90), (200, 200, 150), tongue=(220, 110, 120))
    if id == 'rafma': return herbivore((200, 180, 160), (240, 230, 220), horns=(170, 150, 120), fluffy=True)
    if id == 'porkeplume':
        g = birdwyvern((120, 90, 140), (220, 200, 220), beak=(230, 200, 120), wing=(90, 70, 110))
        for x in range(24, 46, 4): g.poly([(x, 26), (x + 2, 16), (x + 4, 26)], (240, 236, 250))
        return g
    if id == 'nerscylla-hatchling':
        g = temnoceran((150, 140, 170), (230, 220, 240), stripes=(90, 80, 120)); return g
    if id == 'guardian-seikret':
        return guardian(birdwyvern((150, 160, 150), (230, 230, 220), beak=(200, 200, 190), crest=(120, 230, 210)), (120, 230, 210))
    if id == 'omega-micros':
        g = G(); M = (130, 140, 160); D = (70, 76, 90)
        g.ellipse((14, 18, 50, 48), M); g.ellipse((18, 22, 30, 30), lt(M, .3))
        g.rect(26, 28, 40, 36, D); g.rect(29, 30, 37, 34, (120, 220, 255))
        for x in (16, 28, 40): g.line([(x + 4, 46), (x, 58)], D, 3)
        g.poly([(30, 18), (32, 6), (34, 18)], D); g.rect(31, 4, 33, 6, (230, 60, 60)); return g
    raise KeyError(id)

def draw_endemic(id):
    if id == 'vigorwasp': return flyer((90, 140, 60), (220, 240, 220), abdomen=(140, 220, 90), glow=(200, 250, 160))
    if id == 'giant-vigorwasp': return flyer((80, 130, 60), (220, 240, 220), abdomen=(110, 210, 80), glow=(220, 255, 170), big=True)
    if id == 'purewasp': return flyer((70, 100, 150), (220, 230, 250), abdomen=(90, 160, 230), glow=(180, 220, 255))
    if id == 'vigormantle-bug': return mantle((90, 160, 70), (120, 100, 80), (150, 230, 110))
    if id == 'chillmantle-bug': return mantle((100, 170, 210), (110, 100, 100), (180, 230, 250))
    if id == 'heatmantle-bug': return mantle((210, 100, 60), (110, 90, 80), (250, 190, 90))
    if id == 'wiggly-litchi': return grub((240, 220, 170), (230, 200, 140))
    if id == 'paratoad': return toad((220, 190, 60), (240, 230, 170), (240, 230, 120), spots=(170, 130, 40))
    if id == 'nitrotoad': return toad((200, 80, 60), (240, 200, 160), (250, 170, 90), spots=(130, 50, 40))
    if id == 'sleeptoad': return toad((110, 120, 190), (210, 210, 240), (200, 200, 250), spots=(80, 80, 140))
    if id == 'flashflies': return swarm((240, 240, 200), (255, 255, 240))
    if id == 'dung-beetle': return beetle((80, 60, 50), ball=(130, 100, 60))
    if id == 'bomb-beetle':
        g = beetle((70, 60, 70), ball=(150, 70, 50)); g.line([(52, 18), (58, 10)], (250, 200, 80), 2); return g
    if id == 'rime-beetle': return beetle((70, 100, 140), ball=(236, 244, 250))
    if id == 'thunderbug': return flyer((70, 70, 110), (230, 240, 160), abdomen=(240, 230, 90), glow=(255, 250, 180))
    if id == 'great-thunderbug': return swarm((240, 220, 70), (255, 255, 200))
    if id == 'flashbug': return flyer((90, 90, 100), (230, 230, 240), abdomen=(240, 240, 250), glow=(255, 255, 255))
    if id == 'godbug': return beetle((220, 180, 60), horn=(240, 220, 140), spots=(250, 240, 180))
    if id == 'bitterbug': return beetle((110, 130, 60), spots=(200, 220, 120))
    if id == 'dark-hornet': return flyer((40, 36, 50), (150, 150, 180), sting=(220, 200, 80), stripes=(80, 70, 100), glow=(250, 240, 140), big=True)
    if id == 'wedge-beetle': return beetle((120, 120, 130), wedge=True)
    if id == 'windrustler': return runner((210, 180, 130), (240, 230, 200), (230, 140, 60))
    if id == 'black-windrustler': return runner((50, 46, 56), (110, 100, 120), (200, 60, 60))
    if id == 'nothpecker': return smallbird((150, 120, 90), (230, 210, 170), (230, 180, 80), crest=(200, 80, 60))
    if id == 'landlight-shrimp': return shrimp((230, 150, 110), (250, 240, 160))
    if id == 'amstrigian': return smallbird((150, 130, 110), (230, 220, 200), (230, 180, 80), owl=True)
    if id == 'hymstrigian': return smallbird((120, 170, 220), (240, 230, 240), (240, 190, 80), owl=True, crest=(240, 120, 170), wing=(200, 120, 210))
    if id == 'rufflizard': return lizard((200, 160, 100), (240, 220, 170), pouch=(230, 150, 90))
    if id == 'tracktail-lizard': return lizard((170, 140, 110), (230, 210, 180), tailmark=(110, 90, 70))
    if id == 'pallbug':
        g = beetle((60, 56, 64)); g.line([(0, 34), (-2, 44)], (200, 190, 170), 2); g.line([(4, 36), (4, 46)], (200, 190, 170), 2); return g
    raise KeyError(id)

if __name__ == '__main__':
    import json
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    src = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../data/sources/')
    os.chdir(out)
    for row in json.load(open(src + 'mhwilds-large-monsters.json')): draw(row[0]).save('mhwilds-monster-' + row[0])
    for row in json.load(open(src + 'mhwilds-small-monsters.json')): draw_small(row[0]).save('mhwilds-small-' + row[0])
    for row in json.load(open(src + 'mhwilds-endemic-life.json')): draw_endemic(row[0]).save('mhwilds-endemic-' + row[0])
