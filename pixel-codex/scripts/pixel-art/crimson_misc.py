import sys,math,zlib
sys.path.insert(0,'.')
from px import G,sh,lt
_src=open('crimson_equipment.py',encoding='utf8').read().split("os.chdir('ce')")[0]
CE={}; exec(_src,CE)
WH=(245,242,235); BLK=(40,36,44); GOLD=(232,190,82); WOOD=(140,92,52); WOODD=(90,58,32); IRON=(100,104,116); STEEL=(170,175,185); STONE=(150,146,138); EYE=(25,22,30)
CER=(200,140,90); RED=(190,45,45); GLASS=(200,225,235)
def H(s): return zlib.crc32(s.encode())
def bell(id):
  g=G(); c=[(200,150,60),(180,120,50),(160,160,170),(210,170,80)][H(id)%4]
  g.rect(10,6,54,10,WOOD); g.rect(14,10,17,20,WOODD); g.rect(47,10,50,20,WOODD)
  g.poly([(22,20),(42,20),(46,44),(52,52),(12,52),(18,44)],c); g.ellipse((22,14,42,26),c); g.rect(14,48,50,52,sh(c,.75))
  g.ellipse((28,50,36,58),sh(c,.6)); g.line([(24,22),(20,46)],lt(c,.4),2); g.rect(22,36,42,38,sh(c,.8))
  g.ellipse((28,28,36,36),[RED,(60,90,160),(60,130,70),(120,60,140)][(H(id)>>4)%4]); return g
def mount_armor(id):
  g=G()
  if 'saddle' in id:
    g.poly([(10,30),(20,22),(44,22),(54,30),(50,44),(14,44)],(240,190,210)); g.ellipse((20,16,44,32),(200,120,80)); g.rect(22,40,26,58,(150,100,60)); g.rect(38,40,42,58,(150,100,60))
    for (x,y) in ((16,36),(32,40),(48,36)): g.ellipse((x-3,y-3,x+3,y+3),(250,220,230))
    return g
  c={'warthog':(130,90,60),'ibex':(70,80,70),'wolf':(170,175,190),'bear':(220,220,225)}; cc=next((v for k,v in c.items() if k in id),STEEL)
  g.poly([(6,28),(18,14),(46,14),(58,28),(54,50),(10,50)],cc); g.poly([(12,28),(20,20),(44,20),(52,28),(48,44),(16,44)],lt(cc,.2))
  for x in range(16,50,8): g.rect(x,22,x+2,46,sh(cc,.7))
  g.rect(6,48,58,52,GOLD); g.poly([(26,10),(32,2),(38,10)],GOLD)
  if 'warthog' in id: g.poly([(10,28),(2,22),(8,32)],WH)
  return g
def scale():
  g=G(); c=(60,120,150); g.poly([(32,4),(54,24),(48,52),(32,60),(16,52),(10,24)],c); g.poly([(32,4),(54,24),(32,30)],lt(c,.35))
  for y in (24,34,44): g.line([(16,y),(32,y+6),(48,y)],sh(c,.7),1)
  return g
def seal(c,icon):
  g=G(); g.ellipse((10,10,54,54),c); g.ellipse((14,14,50,50),lt(c,.25)); g.rect(28,2,36,12,WOOD); icon(g); return g
def handbook(c,icon):
  g=G(); g.rect(12,6,50,58,c); g.rect(12,6,16,58,sh(c,.7)); g.rect(48,8,52,56,(240,230,200)); g.rect(20,12,44,14,GOLD); icon(g); return g
def ore_shiny():
  g=G(); g.poly([(10,50),(14,26),(30,12),(48,16),(56,34),(52,52)],(120,120,140))
  for (x,y,h) in ((24,48,22),(36,48,28),(46,48,16)): g.poly([(x-5,y),(x-5,y-h+6),(x,y-h),(x+5,y-h+6),(x+5,y)],(250,235,140)); g.poly([(x-5,y),(x,y-h),(x,y)],(255,250,210))
  for (x,y) in ((8,10),(56,8)): g.rect(x,y-2,x,y+2,WH); g.rect(x-2,y,x+2,y,WH)
  return g
def pearl():
  g=G(); g.ellipse((4,20,60,56),(170,150,130)); g.ellipse((8,24,56,52),(220,200,190)); g.ellipse((22,26,42,46),(250,248,245)); g.ellipse((26,30,32,36),WH); return g
# --- 도구 ---
def tool(id):
  g=G(); fine='fine' in id or 'bernor' in id or 'olvald' in id or 'pororin' in id
  hc=(150,100,60); mc=(200,205,215) if fine else IRON
  if 'bernor' in id: mc=GOLD
  if 'olvald' in id: mc=(180,60,60)
  if 'pickaxe' in id: g.line([(14,58),(40,18)],hc,3); g.line([(22,8),(34,12),(50,26),(56,38)],mc,4); return g
  if 'logging-axe' in id: g.line([(14,58),(42,12)],hc,3); g.poly([(36,10),(52,6),(56,22),(46,24)],mc); return g
  if 'fishing-rod' in id:
    g.line([(8,58),(54,6)],(170,120,70) if 'pororin' not in id else (240,170,200),2); g.line([(54,6),(56,40)],(220,220,225),1); g.ellipse((14,46,22,54),mc); g.ellipse((52,40,60,46),RED)
    if fine: g.rect(10,54,14,58,GOLD)
    return g
  if 'broom' in id: g.line([(46,4),(26,40)],hc,2); g.poly([(22,38),(32,42),(26,60),(10,56)],(220,190,110)); [g.line([(24,44),(x,58)],(180,150,80),1) for x in (12,18,24)]; return g
  if 'sprayer' in id: g.rect(18,20,40,52,(110,140,110)); g.ellipse((18,14,40,26),(110,140,110)); g.line([(40,30),(54,24)],IRON,2); g.rect(26,8,32,14,IRON); return g
  if 'mallet' in id: g.line([(20,58),(36,26)],hc,3); g.rect(24,12,52,26,WOOD); g.rect(24,12,28,26,WOODD); return g
  if 'shovel' in id: g.line([(44,4),(26,40)],hc,3); g.rect(40,2,50,6,hc); g.poly([(20,36),(32,42),(26,60),(14,56)],mc); return g
  if 'claw' in id or 'rake' in id:
    g.line([(48,4),(22,46)],hc if 'wooden' not in id else (180,140,90),3); g.line([(10,44),(32,54)],mc if 'wooden' not in id else (180,140,90),3)
    for x in range(10,34,5): g.line([(x,44+(x-10)//2),(x-2,56+(x-10)//2)],mc if 'wooden' not in id else (180,140,90),1)
    return g
  if 'hoe' in id: g.line([(48,4),(20,56)],hc,3); g.poly([(14,48),(26,50),(22,60),(10,58)],mc); return g
  if 'scythe' in id: g.line([(40,4),(30,60)],hc,3); g.line([(40,6),(20,4),(6,12),(2,22)],mc,3); return g
  if 'pitchfork' in id:
    c=(180,140,90) if 'wooden' in id else mc; g.line([(40,58),(28,22)],hc,3); g.line([(16,22),(38,16)],c,2)
    for x in (16,24,32,38): g.line([(x,22-(x-16)//4),(x-4,4)],c,2)
    return g
  return g
def treasure(id):
  g=G()
  if 'chalice' in id: g.poly([(16,8),(48,8),(42,28),(22,28)],(200,210,240)); g.rect(30,28,34,46,GOLD); g.rect(20,46,44,52,GOLD); g.ellipse((26,12,38,22),(150,180,250)); g.px(28,14,WH)
  elif 'dolphin' in id:
    c=(250,200,150) if 'dawn' in id else (250,230,120)
    g.rect(16,50,48,58,STONE); g.poly([(20,50),(16,30),(26,12),(40,8),(36,16),(28,24),(30,40),(36,50)],c); g.poly([(26,12),(18,6),(22,16)],c); g.poly([(30,40),(42,34),(38,46)],c); g.px(28,14,EYE)
  elif 'whale' in id: g.rect(10,48,54,58,STONE); g.ellipse((6,20,52,48),(100,130,180)); g.poly([(48,30),(60,20),(58,36)],(100,130,180)); g.ellipse((10,32,46,46),(170,190,220)); g.px(14,30,EYE)
  elif 'unicorn' in id:
    c=(200,220,250); g.rect(14,50,50,58,STONE); g.ellipse((18,28,46,44),c); g.poly([(20,30),(14,12),(22,8),(28,30)],c); g.line([(16,10),(10,0)],GOLD,2)
    for x in (22,28,38,42): g.rect(x,42,x+2,50,c)
    g.poly([(22,8),(30,14),(30,22),(24,18)],(240,240,255))
  else: g.rect(14,50,50,58,STONE); g.ellipse((20,10,34,24),(230,200,160)); g.poly([(18,50),(20,24),(36,24),(38,50)],(80,110,160)); g.line([(36,28),(56,8)],(150,100,60),2); g.line([(56,8),(58,40)],WH,1)
  for (x,y) in ((6,6),(58,10),(8,40)): g.rect(x,y-2,x,y+2,WH); g.rect(x-2,y,x+2,y,WH)
  return g
# --- 생활 장식/용기 ---
def jar(c,shape='jar',handles=0,lid=False,glaze=None):
  g=G()
  if shape=='jar': g.ellipse((14,18,50,58),c); g.rect(24,10,40,22,c); g.rect(22,8,42,12,sh(c,.85))
  elif shape=='bowl': g.ellipse((8,26,56,52),c); g.rect(8,26,56,38,None) if False else None; g.ellipse((8,22,56,34),sh(c,.6)); g.rect(26,50,38,54,sh(c,.8))
  elif shape=='deep': g.ellipse((10,16,54,56),c); g.ellipse((10,12,54,24),sh(c,.6)); g.rect(24,54,40,58,sh(c,.8))
  elif shape=='cyl': g.rect(18,12,46,56,c); g.ellipse((18,8,46,16),sh(c,.7)); g.ellipse((18,52,46,60),c)
  elif shape=='bottle': g.ellipse((16,26,48,58),c); g.rect(28,6,36,28,c); g.rect(27,4,37,8,sh(c,.8))
  elif shape=='long': g.rect(22,18,42,58,c); g.ellipse((22,12,42,24),c); g.rect(29,4,35,14,c)
  elif shape=='wide': g.ellipse((12,22,52,58),c); g.rect(20,10,44,26,c); g.ellipse((20,6,44,14),sh(c,.7))
  elif shape=='plate': g.ellipse((4,28,60,50),c); g.ellipse((12,31,52,46),lt(c,.15))
  elif shape=='pot': g.ellipse((10,22,54,56),c); g.rect(8,20,56,26,sh(c,.8)); g.line([(14,20),(32,6),(50,20)],sh(c,.6),2)
  elif shape=='mug': g.rect(16,16,44,56,c); g.rect(44,24,52,46,c); g.rect(46,28,48,42,None) if False else None; g.rect(16,16,44,20,sh(c,.8))
  elif shape=='cup': g.poly([(14,10),(50,10),(44,40),(20,40)],c); g.rect(30,40,34,52,c); g.rect(20,52,44,56,c)
  elif shape=='skin': g.poly([(18,20),(46,20),(54,48),(40,58),(24,58),(10,48)],c); g.rect(28,8,36,20,sh(c,.7)); g.line([(20,22),(44,22)],sh(c,.6),1)
  elif shape=='box': g.rect(8,22,56,54,c); g.rect(8,22,56,28,sh(c,.8)); g.rect(28,28,36,34,GOLD)
  if handles>=1: g.ellipse((44,24,56,40),c); g.ellipse((47,28,53,36),None) if False else None
  if handles>=2: g.ellipse((8,24,20,40),c)
  if glaze: g.rect(16,34,48,38,glaze); g.rect(16,42,48,44,glaze)
  g.ellipse((20,28,26,36),lt(c,.35)) if shape not in('plate','box') else None
  return g
def candle(n,stand=False):
  g=G()
  if stand: g.rect(30,30,34,54,GOLD); g.rect(22,52,42,58,GOLD); g.line([(14,30),(50,30)],GOLD,2)
  xs={1:[32],2:[26,38],3:[16,32,48],5:[12,22,32,42,52]}[n]
  for x in xs:
    top=16 if stand else 24
    g.rect(x-3,top,x+3,top+(14 if stand else 32),(240,235,215)); g.poly([(x-2,top-1),(x,top-8),(x+2,top-1)],(250,170,50)); g.px(x,top-4,(255,240,150))
  if not stand: g.ellipse((12,52,52,60),(170,120,70))
  return g
def lamp(c,tower=False):
  g=G(); g.rect(28,2,36,6,IRON); g.line([(32,6),(32,10)],IRON,1)
  if tower: g.poly([(22,10),(42,10),(46,18),(18,18)],IRON); g.rect(20,18,44,46,c); [g.rect(x,18,x+1,46,IRON) for x in (26,32,38)]; g.rect(18,46,46,52,IRON)
  else: g.poly([(24,10),(40,10),(44,16),(20,16)],IRON); g.ellipse((18,16,46,48),c); g.rect(22,46,42,52,IRON)
  g.ellipse((27,24,37,36),lt(c,.6)); return g
def doll(c,bonnet=False):
  g=G(); g.poly([(18,58),(24,26),(40,26),(46,58)],c); g.ellipse((22,8,42,28),(240,210,180)); g.px(28,18,EYE); g.px(36,18,EYE); g.rect(30,22,34,23,(220,120,120))
  if bonnet: g.ellipse((18,4,46,22),sh(c,.8)); g.ellipse((22,8,42,28),(240,210,180)); g.px(28,18,EYE); g.px(36,18,EYE)
  else: g.rect(20,8,44,14,(140,90,50))
  g.rect(16,30,22,44,(240,210,180)); g.rect(42,30,48,44,(240,210,180)); return g
def trophy():
  g=G(); g.rect(14,8,50,48,WOOD); g.rect(16,10,48,46,lt(WOOD,.2)); g.line([(18,44),(46,12)],STEEL,2); g.line([(18,12),(46,44)],STEEL,2); g.poly([(44,10),(48,10),(48,14)],STEEL); g.poly([(16,10),(20,10),(16,14)],STEEL)
  g.ellipse((26,22,38,34),RED); g.rect(24,48,40,56,WOODD); return g
def deco_stone(c):
  g=G(); g.poly([(8,52),(14,26),(30,12),(48,16),(56,34),(52,52)],c)
  for (x,y) in ((22,30),(32,24),(42,32),(28,40),(38,42)): g.poly([(x-4,y),(x,y-3),(x+4,y),(x,y+3)],lt(c,.4))
  g.rect(8,52,56,56,STONE); return g
def kinetic():
  g=G(); g.rect(30,10,33,56,IRON); g.rect(20,54,44,58,WOODD); g.line([(10,14),(54,14)],IRON,2); g.ellipse((4,16,16,28),GOLD); g.ellipse((48,16,60,28),(90,140,200)); g.line([(10,14),(10,18)],IRON,1); g.line([(54,14),(54,18)],IRON,1)
  g.ellipse((26,30,38,42),RED); return g
def flower_basket():
  g=G(); g.poly([(10,30),(54,30),(48,56),(16,56)],(180,130,70)); [g.line([(x,30),(x+2,56)],(140,95,50),1) for x in range(14,52,6)]
  g.line([(12,30),(32,6),(52,30)],(140,95,50),2)
  for (x,y,c) in ((18,26,(240,120,150)),(28,22,(250,220,90)),(38,24,(170,110,220)),(46,28,(240,140,80)),(24,30,(250,250,250))): g.ellipse((x-4,y-4,x+4,y+4),c)
  return g
def weapons_box():
  g=jar(WOOD,'box'); g.line([(12,18),(52,6)],STEEL,2); g.line([(16,10),(46,20)],STEEL,2); return g
def stacked():
  g=G()
  for k,y in enumerate((40,30,20)): g.ellipse((10+k*2,y,54-k*2,y+12),(80,130,180) if k%2 else (110,160,200)); g.ellipse((14+k*2,y,50-k*2,y+5),(60,100,150))
  return g
# --- 장식품 ---
def ornament(id):
  g=G(); k=id.split('ornaments-')[1]
  if k=='glass-art': g.poly([(32,4),(48,24),(40,56),(24,56),(16,24)],(140,200,230)); g.poly([(32,4),(48,24),(32,30)],(200,235,250)); g.rect(20,54,44,58,STONE)
  elif k=='statue': g.rect(18,50,46,58,STONE); g.ellipse((26,8,38,20),(200,195,185)); g.poly([(22,50),(24,20),(40,20),(42,50)],(200,195,185)); g.line([(40,24),(50,14)],(200,195,185),3)
  elif k=='kinetic-art': g=kinetic()
  elif k=='carpet': CE['o_carpet'](g,(170,60,60))
  elif k=='decorative-stone': g=deco_stone((120,150,170))
  elif k=='bismuth-ornament':
    for i,(x,y,s) in enumerate(((20,40,14),(34,32,12),(28,20,10))): g.rect(x,y,x+s,y+s,[(200,130,220),(120,200,220),(240,200,100)][i]); g.rect(x+3,y+3,x+s-3,y+s-3,[(150,90,180),(80,150,180),(200,150,60)][i])
  elif k=='flower-pot': g.poly([(18,36),(46,36),(42,58),(22,58)],(190,110,70)); g.rect(16,34,48,38,(170,95,60)); [g.ellipse((x-5,y-5,x+5,y+5),c) for (x,y,c) in ((24,26,(240,120,150)),(40,24,(250,220,90)),(32,16,(170,110,220)))]; g.line([(32,36),(32,20)],(80,150,60),2)
  elif k=='hanging-planter': CE['o_planter'](g,(240,140,170))
  elif k=='starcluster-light':
    g.line([(32,2),(32,14)],IRON,1)
    for (x,y) in ((32,22),(20,32),(44,30),(26,46),(40,48),(32,36)): g.poly([(x,y-5),(x+2,y-1),(x+5,y),(x+2,y+1),(x,y+5),(x-2,y+1),(x-5,y),(x-2,y-1)],(250,230,140))
  elif k=='streetlight': CE['o_streetlight'](g,(255,230,140))
  elif k=='brazier': CE['o_brazier'](g,None,True)
  elif k=='box': g=jar(WOOD,'box')
  elif k=='junk': g.rect(10,40,30,56,WOOD); g.ellipse((28,36,48,56),IRON); g.line([(14,38),(50,22)],(150,100,60),2); g.ellipse((40,14,52,26),(180,150,90)); g.rect(32,48,56,56,(120,120,130))
  elif k=='trophy': g=trophy()
  elif k=='fountain': CE['o_fountain'](g,(120,180,230))
  elif k=='cat-watchtower': g.rect(28,10,36,58,(200,170,120)); [g.rect(x0,y,x0+20,y+4,WOOD) for (x0,y) in ((12,16),(32,30),(12,44))]; g.rect(14,54,50,58,WOODD); g.ellipse((14,8,24,16),(240,150,60)); g.poly([(14,10),(15,6),(18,9)],(240,150,60))
  elif k=='cat-wheel': CE['o_catwheel'](g,(200,170,120))
  elif k=='puppy-cushion': g.ellipse((6,28,58,58),(200,90,90)); g.ellipse((14,32,50,50),(240,200,180)); g.ellipse((24,30,40,42),(170,120,70)); g.poly([(24,34),(20,40),(26,40)],(130,90,50))
  elif k=='clanging-mischievous-monkey':
    g.ellipse((20,24,44,52),(170,120,70)); g.ellipse((22,8,42,28),(170,120,70)); g.ellipse((26,14,38,26),(230,200,170)); g.px(29,18,EYE); g.px(35,18,EYE)
    g.ellipse((16,12,22,18),(170,120,70)); g.ellipse((42,12,48,18),(170,120,70)); g.ellipse((14,30,22,38),GOLD); g.ellipse((42,30,50,38),GOLD); g.rect(44,40,50,46,IRON); g.line([(50,43),(56,43)],IRON,2)
  return g
def bp(draw):
  g=G(); CE['blueprint'](g,draw); return g
def knight(g,c):
  g.ellipse((26,14,38,26),STEEL); g.rect(26,26,38,42,c); g.rect(28,42,31,50,STEEL); g.rect(33,42,36,50,STEEL); g.line([(38,30),(46,18)],STEEL,2); g.rect(38,34,46,36,CE['GOLD']) if False else None
def jester(g,c=None):
  g.ellipse((26,18,38,30),(240,210,180)); g.poly([(24,20),(18,10),(32,16),(46,10),(40,20)],(200,50,50)); g.rect(26,30,38,46,(200,50,50)); g.rect(32,30,38,46,(240,200,60))
def king(g,c=None):
  g.ellipse((26,16,38,28),(240,210,180)); g.poly([(26,16),(26,10),(29,13),(32,8),(35,13),(38,10),(38,16)],(232,190,82)); g.rect(24,28,40,48,(150,50,150)); g.rect(24,28,40,30,WH)
def robots(g,c=None):
  g.rect(16,24,28,44,STEEL); g.rect(18,18,26,24,STEEL); g.px(20,20,(90,200,250)); g.px(24,20,(90,200,250))
  g.ellipse((34,22,50,38),(200,170,90)); g.rect(38,38,46,48,(200,170,90)); g.px(40,28,EYE); g.px(44,28,EYE)
def household(id):
  k=id.split('home-collectible-')[1]
  T={'a-trophy-spear-duel':trophy,'artisan-s-metal-goblet':lambda:jar(STEEL,'cup'),'blue-dragon-scale-decorative-stone':lambda:deco_stone((70,110,190)),
   'blue-glazed-container':lambda:jar((60,100,180),'jar',glaze=(200,220,240)),'bread-plate':lambda:(lambda g:(g.ellipse((18,24,46,40),(210,150,80)),g)[1])(jar(WOOD,'plate')),
   'brown-dress-doll':lambda:doll((140,90,60)),'brown-two-handled-jar':lambda:jar((130,85,50),'jar',2),'candle':lambda:candle(1),'ceramic-bowl':lambda:jar(CER,'bowl'),
   'ceramic-container':lambda:jar(CER,'cyl'),'ceramic-jar':lambda:jar(CER,'jar'),'ceramic-water-pot':lambda:jar(CER,'wide',1),'cylindrical-jar':lambda:jar((170,140,110),'cyl'),
   'damaged-bowl':lambda:(lambda g:([g.poly([(40,22),(48,22),(44,34)],None) for _ in [0]],g)[1])(jar((170,150,130),'bowl')),'deep-bowl':lambda:jar((160,120,90),'deep'),
   'doll':lambda:doll((200,120,140)),'doll-wearing-brown-bonnet':lambda:doll((180,160,130),True),'five-candle-candelabra':lambda:candle(5,True),'flower-basket':flower_basket,
   'glazed-bowl':lambda:jar((90,140,110),'bowl'),'grain-bowl':lambda:(lambda g:(g.ellipse((14,20,50,30),(230,200,120)),g)[1])(jar(WOOD,'bowl')),
   'grain-jar':lambda:jar((190,160,110),'jar',glaze=(150,120,70)),'icy-white-glass-lamp':lambda:lamp((210,235,250)),'icy-white-watchtower-glass-lamp':lambda:lamp((210,235,250),True),
   'iron-pot':lambda:jar(IRON,'pot'),'kinetic-art-counterweight':kinetic,'lamp':lambda:lamp((250,210,120)),'lilac-pavilion-glass-lamp':lambda:lamp((200,170,230)),
   'lilac-watchtower-glass-lamp':lambda:lamp((200,170,230),True),'liquor-bottle':lambda:jar((90,60,40),'bottle'),'long-white-water-bottle':lambda:jar((235,232,225),'long'),
   'metal-bowl':lambda:jar(STEEL,'bowl'),'metal-ware':lambda:jar(STEEL,'pot'),'ocher-jar':lambda:jar((200,140,60),'jar'),'plain-candle':lambda:candle(1),
   'portable-wooden-container':lambda:jar(WOOD,'cyl',1),'pot':lambda:jar((150,100,70),'pot'),'red-one-handled-jar':lambda:jar((180,60,50),'jar',1),
   'simple-dress-doll':lambda:doll((120,150,190)),'stacked-glazed-bowls':stacked,'storage-bowl':lambda:jar((170,130,90),'deep'),'three-candle-candelabra':lambda:candle(3,True),
   'twilight-glass-lamp':lambda:lamp((230,140,120)),'twilight-watchtower-glass-lamp':lambda:lamp((230,140,120),True),'twin-candles':lambda:candle(2),'water-pot':lambda:jar((170,120,80),'wide',1),
   'waterskin':lambda:jar((150,100,60),'skin'),'weapons-box':weapons_box,'white-jar-shaped-water-bottle':lambda:jar((240,238,230),'jar'),'white-handled-water-bottle':lambda:jar((240,238,230),'bottle',1),
   'wide-mouthed-water-bottle':lambda:jar((200,190,170),'wide'),'wooden-beaker':lambda:jar(WOOD,'cup'),'wooden-container':lambda:jar(WOOD,'cyl'),'wooden-mug':lambda:jar(WOOD,'mug'),'wooden-plate':lambda:jar(WOOD,'plate')}
  return T[k]()
def other(id):
  if 'bell-' in id: return bell(id)
  if any(k in id for k in ('saddle','-armor')) and 'small-tool' not in id: return mount_armor(id)
  if 'leviakan' in id: return scale()
  if 'woodworking' in id: return seal((150,100,60),lambda g:(g.rect(22,28,42,36,WOOD),g.line([(24,24),(40,40)],STEEL,2)))
  if 'golden-scissors' in id: return seal(GOLD,lambda g:(g.line([(22,22),(42,42)],STEEL,2),g.line([(42,22),(22,42)],STEEL,2),g.ellipse((18,38,26,46),RED),g.ellipse((38,38,46,46),RED)))
  if 'precision-forging' in id: return handbook((90,90,110),lambda g:(g.line([(24,44),(36,28)],WOOD,3),g.rect(30,22,44,30,IRON)))
  if 'managing-ingredients' in id: return handbook((60,120,70),lambda g:(g.ellipse((22,26,42,46),(170,120,70)),g.ellipse((26,22,38,30),(240,200,120))))
  if 'blueprint-' in id:
    k=id.split('blueprint-')[1]
    D={'grindstone':lambda g:(g.ellipse((20,18,44,42),STONE),g.rect(30,28,34,32,WOOD),g.rect(18,42,46,46,WOOD)),'anvil':lambda g:(g.poly([(14,22),(50,22),(42,30),(38,30),(40,42),(24,42),(26,30),(22,30)],IRON),g.rect(20,42,44,46,WOOD)),
       'field-pot':lambda g:CE['ic_pot'](g),'bonfire':lambda g:CE['o_torch'](g,None),'well':lambda g:CE['o_well'](g,None),'sotdae':lambda g:CE['o_sotdae'](g,(200,160,90)),
       'clanging-little-knight':lambda g:knight(g,(60,90,160)),'clanging-red-jester':jester,'vz-o-and-z-one':robots,'clanging-king':king}
    return bp(D[k])
  if 'shiny-ore' in id: return ore_shiny()
  if 'natural-pearl' in id: return pearl()
  if 'small-tool' in id: return tool(id)
  if 'century-treasure' in id: return treasure(id)
  if 'home-collectible' in id: return household(id)
  if 'containers-' in id:
    k=id.split('containers-')[1]
    return {'glass-container':lambda:jar(GLASS,'jar'),'metal-water-bottle':lambda:jar(STEEL,'bottle'),'stone-mortar-bowl':lambda:(lambda g:(g.line([(36,30),(50,8)],STONE,4),g)[1])(jar(STONE,'deep'))}[k]()
  if 'ornaments-' in id: return ornament(id)
  if 'toilet' in id: g=G(); g.rect(12,8,52,58,WOOD); g.rect(12,8,52,14,WOODD); g.rect(20,18,44,52,lt(WOOD,.15)); g.ellipse((30,22,34,28),(250,220,120)); g.px(40,36,GOLD); return g
  if 'supply-storage' in id: g=G(); [g.rect(x,y,x+20,y+16,WOOD) or g.line([(x,y),(x+20,y+16)],WOODD,1) for (x,y) in ((8,40),(30,40),(18,24))]; g.ellipse((44,18,58,38),(180,140,90)); return g
  if 'manual-' in id:
    k=id.split('manual-')[1]
    return bp({'rusted-pillars':lambda g:(g.rect(20,18,26,46,(170,90,60)),g.rect(36,24,42,46,(170,90,60)),g.rect(18,46,44,48,(170,90,60))),
       'high-nesting-birds':lambda g:(g.rect(30,24,33,48,WOOD),g.ellipse((22,16,42,26),(180,140,90)),g.ellipse((28,12,34,18),WH)),
       'shade-on-the-sands':lambda g:(g.poly([(14,26),(32,14),(50,26)],(220,180,120)),g.line([(18,26),(18,46)],WOOD,2),g.line([(46,26),(46,46)],WOOD,2))}[k])
  print('MISS',id); return G()
if __name__=="__main__":
  for line in open('misc_ids.txt',encoding='utf8'):
    id=line.split('\t')[0]; other(id).save('misc/'+id)
