import os,sys,math,hashlib
from px import G,sh,lt
from crimson_armor import cloak
WH=(250,250,244); DK=(34,38,48); GOLD=(222,174,64); GOLDd=(150,104,34); SILV=(196,202,214); SILVd=(120,126,140)
WOOD=(140,92,52); WOODd=(90,58,32); IRON=(100,104,116); STONE=(150,146,138); BP=(46,86,150); BPl=(80,130,200); BPline=(190,220,250)
def gemc(i):
  for k,v in [('blue',(60,120,240)),('dark',(130,60,200)),('witch',(150,60,170)),('black',(50,40,50)),('white-lion',(240,240,230)),('stardust',(200,220,255)),('greymane',(160,160,170)),
    ('lightning',(250,220,70)),('rainstorm',(80,160,220)),('radiant',(255,220,120)),('flower',(250,140,180)),('saints',(240,230,200)),('tarivian',(60,180,140)),('crossroads',(200,80,60)),('amber',(200,130,40))]:
    if k in i: return v
  return (200,50,60)
def ring(g,c):
  g.ellipse((14,22,50,58),GOLD); g.ellipse((20,28,44,52),None); g.ellipse((16,24,26,32),lt(GOLD,.4))
  g.poly([(24,22),(40,22),(44,14),(20,14)],GOLDd); g.ellipse((22,4,42,22),c); g.ellipse((26,7,32,13),lt(c,.6))
def necklace(g,c):
  for k in range(25):
    an=math.pi*0.15+k*math.pi*0.7/24; g.rect(int(32+26*math.cos(an+math.pi))+0,int(8+30*math.sin(an)),int(32+26*math.cos(an+math.pi))+1,int(8+30*math.sin(an))+1,GOLD)
  for k in range(25):
    an=math.pi*0.15+k*math.pi*0.7/24; x=32-26*math.cos(an); y=8+30*math.sin(an); g.rect(int(x),int(y),int(x)+1,int(y)+1,GOLD)
  g.poly([(32,34),(44,44),(32,60),(20,44)],c); g.poly([(32,34),(44,44),(32,46),(20,44)],lt(c,.35)); g.rect(30,30,34,34,GOLD)
def earring(g,c):
  for ox in (0,26):
    g.ellipse((10+ox,4,22+ox,16),GOLD); g.ellipse((13+ox,7,19+ox,13),None); g.rect(15+ox,16,17+ox,24,GOLD)
    g.poly([(16+ox,24),(26+ox,38),(16+ox,56),(6+ox,38)],c); g.poly([(16+ox,24),(21+ox,31),(16+ox,38),(11+ox,31)],lt(c,.4))
def crown(g,c):
  g.poly([(6,52),(6,22),(18,36),(32,12),(46,36),(58,22),(58,52)],GOLD); g.rect(6,44,58,52,GOLDd)
  for x,cc in [(18,(200,40,50)),(32,(60,120,240)),(46,(60,180,100))]: g.ellipse((x-4,42,x+4,50),cc)
  for (x,y) in [(6,20),(32,10),(58,20)]: g.ellipse((x-3,y-3,x+3,y+3),WH)
def circlet(g,c):
  g.ellipse((4,20,60,52),GOLD); g.ellipse((10,26,54,46),None); g.ellipse((26,14,38,30),c); g.ellipse((28,16,32,20),lt(c,.6))
def breathing(g):
  g.rect(14,14,30,54,(220,180,60)); g.rect(34,14,50,54,(220,180,60)); g.ellipse((14,8,30,20),(220,180,60)); g.ellipse((34,8,50,20),(220,180,60))
  g.rect(28,22,36,30,IRON); g.line([(32,30),(32,44),(46,58)],DK,2); g.ellipse((40,52,52,62),SILV); g.rect(16,16,18,48,lt((220,180,60),.4)); g.rect(12,50,52,54,(150,110,30))
def rocket(g):
  g.rect(18,10,46,46,(150,60,40)); g.rect(18,10,46,13,(200,100,70)); g.rect(10,16,18,44,IRON); g.rect(46,16,54,44,IRON)
  for x in (10,46): g.poly([(x,44),(x+8,44),(x+6,52),(x+2,52)],DK); g.poly([(x+1,52),(x+7,52),(x+4,62)],(255,150,40))
  g.rect(26,20,38,30,GOLD); g.line([(20,10),(26,2)],WOODd,2); g.line([(44,10),(38,2)],WOODd,2)
def axe(g):
  g.line([(10,58),(50,10)],WOOD,4); g.poly([(36,14),(54,4),(62,22),(48,30)],SILV); g.line([(54,6),(61,21)],lt(SILV,.5)); g.rect(44,14,48,18,DK)
def chainsaw(g):
  g.rect(6,24,30,44,(200,140,40)); g.rect(6,24,30,27,lt((200,140,40),.4)); g.rect(12,44,22,52,DK)
  g.poly([(30,28),(60,30),(62,36),(60,40),(30,40)],SILV); 
  for x in range(31,60,4): g.px(x,28,DK); g.px(x,41,DK)
  g.ellipse((10,28,18,36),DK)
def pickaxe(g):
  g.line([(12,58),(40,16)],WOOD,4); g.poly([(14,16),(30,8),(44,8),(60,22),(44,14),(30,14)],IRON); g.line([(30,9),(44,9)],lt(IRON,.5))
def drill(g):
  g.rect(8,28,28,48,IRON); g.rect(8,28,28,30,lt(IRON,.4)); for_=[g.rect(10+i*5,22,13+i*5,28,IRON) for i in range(4)]
  g.poly([(28,30),(52,34),(62,38),(52,42),(28,46)],(200,170,90))
  for x in (34,42,50): g.line([(x,32),(x-4,44)],(140,110,40))
BOOKCOL=[(150,40,50),(40,80,150),(60,120,70),(120,80,150),(170,110,40),(90,70,50),(40,110,120)]
def book(g,c,icon):
  g.poly([(12,6),(50,6),(54,10),(54,60),(12,60)],c); g.rect(12,6,18,60,sh(c,.6)); g.rect(50,10,54,60,(236,226,200)); g.rect(50,10,51,60,(200,190,160))
  g.rect(22,12,46,14,GOLD); g.rect(22,52,46,54,GOLD); g.rect(22,18,46,48,sh(c,.75))
  icon(g)
def ic_hammer(g): g.line([(26,44),(38,26)],WOOD,3); g.rect(32,20,44,28,IRON)
def ic_pot(g): g.ellipse((24,28,44,46),IRON); g.rect(22,28,46,31,IRON); g.poly([(28,26),(34,18),(40,26)],(255,140,40))
def ic_plank(g):
  for y in (22,30,38): g.rect(24,y,44,y+5,WOOD); g.rect(24,y,44,y,lt(WOOD,.4))
def ic_door(g): g.rect(26,20,42,46,WOOD); g.ellipse((26,16,42,28),WOOD); g.px(38,34,GOLD); g.line([(34,20),(34,46)],WOODd)
def ic_window(g): g.rect(24,22,44,44,WOOD); g.rect(26,24,42,42,(140,190,230)); g.line([(34,24),(34,42)],WOOD); g.line([(26,33),(42,33)],WOOD)
def ic_wall(g):
  for r,y in enumerate(range(22,46,6)):
    for x in range(24-(r%2)*4,46,8): g.rect(max(23,x),y,min(45,x+6),y+4,(180,90,60))
def ic_pillar(g): g.rect(29,22,39,46,STONE); g.rect(25,20,43,23,STONE); g.rect(25,45,43,48,STONE); g.line([(32,24),(32,44)],sh(STONE,.7)); g.line([(36,24),(36,44)],sh(STONE,.7))
def ic_stairs(g):
  for k in range(4): g.rect(24+k*5,42-k*6,45,46-k*6,WOOD)
def ic_flower(g):
  for an in range(0,360,72): g.ellipse((34+7*math.cos(math.radians(an))-4,33+7*math.sin(math.radians(an))-4,34+7*math.cos(math.radians(an))+4,33+7*math.sin(math.radians(an))+4),(220,220,240))
  g.ellipse((31,30,37,36),GOLD)
def ic_cloth(g):
  for k,cc in enumerate([(200,50,50),(240,220,90),(60,100,200)]): g.rect(24,22+k*8,44,28+k*8,cc)
def ic_moon(g): g.ellipse((24,22,44,42),(230,230,240)); g.ellipse((30,20,48,38),sh((60,60,100),1))
def ic_axe(g): g.line([(26,46),(40,24)],WOOD,3); g.poly([(34,22),(44,18),(46,30),(38,30)],SILV)
def ic_stone(g):
  for (x,y) in [(24,36),(34,36),(29,28)]: g.rect(x,y,x+9,y+7,STONE); g.rect(x,y,x+9,y,lt(STONE,.4))
def ic_curve(g): g.line([(24,44),(28,30),(36,24),(44,24)],GOLD,3)
def ic_gate(g):
  g.rect(24,22,44,46,IRON)
  for x in range(26,44,4): g.rect(x,24,x+1,46,DK)
  g.rect(32,32,36,36,GOLD)
def ic_cloud(g): g.ellipse((22,26,36,38),WH); g.ellipse((30,22,46,38),WH); g.rect(26,32,42,38,WH)
def ic_stack(g):
  g.rect(26,38,42,46,WOOD); g.rect(28,30,40,38,lt(WOOD,.3)); g.rect(30,22,38,30,WOOD)
BOOKICON=[('forge',ic_hammer),('chef',ic_pot),('restaurant',ic_pot),('plank',ic_plank),('sawmill',ic_plank),('wood-and-walls',ic_plank),('timberham',ic_plank),('wall',ic_wall),('plaster',ic_wall),
 ('door',ic_door),('window',ic_window),('gate',ic_gate),('pillar',ic_pillar),('stairs',ic_stairs),('blossom',ic_flower),('fabric',ic_cloth),('cloud',ic_cloud),('furniture',ic_stack),('stone',ic_stone),('fence',ic_axe),('curve',ic_curve)]
def blueprint(g,draw):
  g.rect(6,6,58,58,BP); g.rect(6,6,58,7,BPl)
  for k in range(10,58,8): g.rect(k,8,k,57,sh(BP,.85)); g.rect(7,k,57,k,sh(BP,.85))
  g.rect(54,6,58,58,sh(BP,.7)); g.poly([(48,58),(58,48),(58,58)],(230,226,210))
  draw(g)
def o_streetlight(g,c):
  g.rect(30,22,33,52,WOOD); g.rect(24,50,40,54,WOODd); g.rect(30,16,46,18,WOOD); g.rect(42,18,48,30,DK); g.rect(43,20,47,28,c)
def o_brazier(g,c,tri=False):
  if tri: g.line([(22,52),(32,34)],IRON,2); g.line([(42,52),(32,34)],IRON,2); g.line([(32,52),(32,34)],IRON,2)
  else: g.rect(26,36,38,52,STONE); g.rect(24,50,40,53,sh(STONE,.7))
  g.poly([(20,30),(44,30),(40,38),(24,38)],IRON); g.poly([(24,30),(28,18),(32,24),(36,14),(40,30)],(255,140,40)); g.poly([(29,30),(32,22),(35,30)],(255,230,120))
def o_torch(g,c):
  g.line([(32,52),(32,26)],WOOD,3); g.line([(24,52),(32,40)],WOOD,2); g.line([(40,52),(32,40)],WOOD,2); g.poly([(28,26),(32,12),(36,26)],(255,150,40)); g.ellipse((30,18,34,24),(255,230,120))
def o_well(g,c):
  g.rect(18,38,46,52,STONE if c is None else c); g.ellipse((18,34,46,42),sh(STONE,.6)); g.rect(20,18,22,38,WOOD); g.rect(42,18,44,38,WOOD)
  g.poly([(14,20),(32,10),(50,20)],c if c else WOOD); g.line([(32,20),(32,34)],DK); g.rect(30,30,34,34,WOOD)
def o_fountain(g,c):
  g.ellipse((12,40,52,54),STONE); g.ellipse((16,42,48,50),(90,160,220)); g.rect(29,24,35,46,STONE); g.ellipse((22,22,42,30),STONE)
  g.line([(32,22),(32,14)],(140,200,240),2); g.line([(32,14),(24,26)],(140,200,240)); g.line([(32,14),(40,26)],(140,200,240))
  if c: g.ellipse((28,30,36,38),c)
def o_sotdae(g,c):
  g.rect(31,20,33,54,WOOD); g.rect(26,52,38,54,WOODd); g.ellipse((26,12,40,22),c); g.poly([(40,15),(46,17),(40,19)],GOLD); g.px(37,15,DK)
def o_catwheel(g,c):
  g.ellipse((14,12,50,48),c); g.ellipse((19,17,45,43),None); g.ellipse((19,17,45,43),BP)
  for k in range(8):
    an=k*math.pi/4; g.line([(32,30),(32+13*math.cos(an),30+13*math.sin(an))],sh(c,.7))
  g.rect(20,46,44,52,WOOD)
def o_musicbox(g,c):
  g.rect(16,30,48,50,WOOD); g.poly([(16,30),(48,30),(44,18),(20,18)],lt(WOOD,.3)); g.rect(30,36,34,40,GOLD); g.line([(48,40),(54,40),(54,34)],GOLD,2)
  for (x,y) in [(22,10),(30,8),(40,12)]: g.rect(x,y,x+1,y+4,WH); g.rect(x-2,y+4,x+1,y+5,WH)
def o_planter(g,c):
  g.line([(22,10),(32,22)],DK); g.line([(42,10),(32,22)],DK); g.poly([(20,30),(44,30),(40,46),(24,46)],WOOD)
  for (x,y) in [(22,26),(30,22),(38,24),(26,30),(42,28)]: g.ellipse((x-3,y-3,x+3,y+3),c)
  g.line([(24,46),(22,52)],(80,150,60)); g.line([(40,46),(42,54)],(80,150,60))
def o_carpet(g,c):
  g.poly([(8,40),(32,26),(56,40),(32,54)],c); g.poly([(14,40),(32,30),(50,40),(32,50)],lt(c,.3)); g.poly([(22,40),(32,34),(42,40),(32,46)],sh(c,.6))
  for k in range(0,24,4): g.px(8+k,40+k*14//24,WH)
def outdoor_color(i):
  for k,v in [('red',(200,60,50)),('bright',(255,230,140)),('cold',(150,210,255)),('warm',(255,170,80)),('soft',(255,220,180)),('brick',(170,80,60)),('thatched',(200,170,90)),('redsand',(200,110,70)),
    ('gerbera',(250,120,80)),('purple',(170,90,200)),('violet',(140,90,220)),('pororin',(250,180,200)),('florindale',(250,220,90)),('twilight',(200,110,150)),('vermillion',(220,60,40)),
    ('moonlit',(110,120,200)),('dragonscale',(220,110,130)),('sunset',(240,130,60)),('mist',(180,190,200)),('frost',(170,220,240)),('stone-knotted',(150,146,138)),
    ('pheasant',(150,90,40)),('duck',(240,200,60)),('crow',(50,50,60)),('crane',(240,240,236)),('lion',(220,170,70)),('leaf',(90,170,80)),('fish',(100,170,220)),('gazer',(160,150,170)),('marni',(150,160,180))]:
    if k in i: return v
  return (220,200,150)
def abyss(g,i):
  P=(150,70,220); Pl=(220,170,255)
  g.poly([(32,4),(54,20),(54,44),(32,60),(10,44),(10,20)],(40,30,60)); g.poly([(32,8),(50,22),(50,42),(32,56),(14,42),(14,22)],(70,50,100))
  g.poly([(32,16),(44,32),(32,48),(20,32)],P); g.poly([(32,20),(38,28),(32,34),(26,28)],Pl)
  acc={'ascended':(255,200,80),'guardian':(120,220,255),'revelation':(220,220,230),'fire':(255,120,40),'feather':(240,240,230),'mirage':(120,220,200),'storm':(160,200,255)}
  c=next((v for k,v in acc.items() if k in i),Pl)
  for (x,y) in [(32,6),(52,21),(52,43),(32,58),(12,43),(12,21)]: g.rect(x-1,y-1,x+1,y+1,c)
os.chdir('ce')
for line in open(sys.argv[1]):
  i,sub,cat=line.rstrip('\n').split('\t'); g=G()
  if cat=='crimson-abyss-gear': abyss(g,i)
  elif 'cloak' in i: g=cloak((70,50,110),(222,174,64))
  elif sub=='반지': ring(g,gemc(i))
  elif sub=='목걸이': necklace(g,gemc(i))
  elif sub=='귀걸이': earring(g,gemc(i))
  elif sub=='왕관': crown(g,None)
  elif sub=='머리 장비': circlet(g,(60,180,140))
  elif 'breathing' in i: breathing(g)
  elif 'rocket' in i: rocket(g)
  elif 'logging-axe' in i: axe(g)
  elif 'chainsaw' in i: chainsaw(g)
  elif 'pickaxe' in i: pickaxe(g)
  elif 'knuckledrill' in i: drill(g)
  elif sub=='시설 설계 도서':
    icon=next((f for k,f in BOOKICON if k in i),ic_plank); c=BOOKCOL[int(hashlib.md5(i.encode()).hexdigest(),16)%len(BOOKCOL)]; book(g,c,icon)
  else:
    c=outdoor_color(i)
    if 'streetlight' in i: d=lambda g:o_streetlight(g,c)
    elif 'tripod-brazier' in i: d=lambda g:o_brazier(g,c,True)
    elif 'brazier' in i: d=lambda g:o_brazier(g,c)
    elif 'torch' in i: d=lambda g:o_torch(g,c)
    elif 'well' in i: d=lambda g:o_well(g,c if any(k in i for k in('red','brick','thatched','redsand')) else None)
    elif 'fountain' in i: d=lambda g:o_fountain(g,c if any(k in i for k in('lion','leaf','gazer','fish','redsand')) else None)
    elif 'sotdae' in i: d=lambda g:o_sotdae(g,c)
    elif 'cat-wheel' in i: d=lambda g:o_catwheel(g,c)
    elif 'music-box' in i: d=lambda g:o_musicbox(g,c)
    elif 'planter' in i: d=lambda g:o_planter(g,c)
    elif 'carpet' in i: d=lambda g:o_carpet(g,c)
    else: d=lambda g:None
    blueprint(g,d)
  g.save(i)
