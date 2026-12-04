import sys,math,zlib
sys.path.insert(0,'.')
from px import G,sh,lt
from crimson_aquatic import fish
WH=(245,242,235); BLK=(40,36,44); GOLD=(232,190,82); EYE=(25,22,30); WOOD=(140,92,52); WOODD=(90,58,32); STEEL=(170,175,185); IRON=(100,104,116); STONE=(150,146,138)
RED=(190,45,45); PAPER=(240,225,185); PAPERD=(200,175,130); SKIN=(230,190,160)
def H(s): return zlib.crc32(s.encode())
def sparkle(g,pts=((6,6),(58,8),(6,56))):
  for (x,y) in pts: g.rect(x,y-2,x,y+2,(255,245,170)); g.rect(x-2,y,x+2,y,(255,245,170))
  return g
# ---------- 네발짐승 (왼쪽 보기) ----------
def beast(c,kind='deer',sec=None,size=1.0):
  g=G(); dk=sh(c,.75); sec=sec or lt(c,.35)
  bx0,by0,bx1,by1={'deer':(18,26,52,42),'bison':(14,20,54,44),'bear':(14,22,54,46),'cat':(16,28,54,42),'boar':(14,26,52,46),'croc':(10,34,56,44),'wolf':(18,28,52,42),'horse':(16,24,52,40),
    'pig':(14,28,52,46),'goat':(18,28,50,42),'cow':(12,24,54,44),'sheep':(14,26,52,46)}[kind]
  leg=56 if kind not in('croc','pig') else (48 if kind=='croc' else 54)
  for x in (bx0+3,bx0+9,bx1-12,bx1-6): g.rect(x,by1-4,x+3,leg,dk if x in(bx0+9,bx1-6) else c)
  if kind=='croc':
    g.poly([(bx1-2,36),(62,40),(bx1-2,44)],c); g.ellipse((bx0,by0,bx1,by1),c); g.poly([(bx0+4,36),(0,38),(0,42),(bx0+4,43)],c)
    for x in range(14,52,5): g.poly([(x,35),(x+2,31),(x+4,35)],sec)
    g.px(10,36,EYE); return g
  # 꼬리
  if kind in('cat','wolf'): g.line([(bx1,by0+4),(bx1+6,by0+14),(bx1+8,by0+10)],c,3)
  elif kind=='horse': g.poly([(bx1-2,by0+2),(bx1+8,by0+6),(bx1+6,by0+22),(bx1,by0+10)],sec)
  else: g.line([(bx1,by0+4),(bx1+4,by0+12)],dk,2)
  g.ellipse((bx0,by0,bx1,by1),c)
  if kind=='sheep':
    for (x,y) in ((18,28),(26,26),(34,26),(42,28),(48,34),(20,38),(30,38),(40,38)): g.ellipse((x-5,y-4,x+5,y+4),lt(c,.15))
  if kind=='cow' and sec!=lt(c,.35): g.ellipse((24,26,34,34),sec); g.ellipse((40,30,48,38),sec)
  # 목·머리
  hx,hy={'deer':(6,8),'bison':(2,20),'bear':(2,18),'cat':(4,16),'boar':(2,24),'wolf':(4,16),'horse':(2,6),'pig':(2,24),'goat':(6,12),'cow':(2,16),'sheep':(4,16)}[kind]
  if kind in('deer','horse','goat'): g.poly([(bx0+2,by0+6),(hx+8,hy+8),(hx+16,hy+6),(bx0+12,by0+2)],c)
  if kind=='bison': g.ellipse((bx0-2,by0-6,bx0+20,by0+20),sh(c,.85))
  hw,hh={'horse':(14,10),'pig':(18,14),'boar':(18,14),'bison':(16,16),'bear':(16,14),'cow':(16,14)}.get(kind,(14,12))
  g.ellipse((hx,hy,hx+hw,hy+hh),c)
  if kind=='horse': g.poly([(hx+12,hy),(bx0+12,by0),(bx0+14,by0+6),(hx+14,hy+8)],sec)
  if kind in('pig','boar'): g.ellipse((hx-2,hy+5,hx+4,hy+11),lt(c,.3)); g.px(hx,hy+8,EYE)
  if kind=='boar': g.poly([(hx+2,hy+10),(hx-2,hy+4),(hx+4,hy+8)],WH); [g.px(x,by0,dk) for x in range(bx0+4,bx1-4,2)]
  if kind=='cat': g.poly([(hx+2,hy+2),(hx+4,hy-4),(hx+7,hy+2)],c); g.poly([(hx+8,hy+2),(hx+11,hy-4),(hx+13,hy+2)],c)
  if kind=='wolf': g.poly([(hx+4,hy+2),(hx+7,hy-6),(hx+10,hy+2)],c); g.poly([(hx-4,hy+6),(hx+2,hy+4),(hx+2,hy+10)],c)
  if kind=='bear': g.ellipse((hx+8,hy-3,hx+14,hy+3),c)
  if kind in('deer','goat','cow','sheep','bison'): g.poly([(hx+8,hy+2),(hx+12,hy-2),(hx+12,hy+4)],dk)
  g.px(hx+4,hy+4,EYE)
  return g
def antlers(g,hx,hy,c,big=False):
  for d in (0,6):
    g.line([(hx+6+d,hy),(hx+4+d,hy-10),(hx+d,hy-16)],c,2); g.line([(hx+4+d,hy-8),(hx+10+d,hy-14)],c,1)
    if big: g.line([(hx+5+d,hy-12),(hx-2+d,hy-14)],c,1)
def legend(key):
  W=(240,240,245)
  if key=='black-fang': g=beast((50,48,56),'wolf'); g.poly([(0,26),(4,26),(2,30)],WH); return g
  if key=='silver-fang': return beast((190,195,210),'wolf')
  if key=='white-bear': return beast(W,'bear')
  if key=='white-scaled-crocodile': return beast(W,'croc',(200,220,230))
  if key in('white-bison','giant-white-bison'):
    g=beast(W,'bison'); g.line([(4,22),(0,14)],(200,190,170),2); g.line([(16,20),(20,12)],(200,190,170),2)
    if 'giant' in key: g.rect(10,58,54,60,(150,140,130))
    return g
  if key=='snowwhite-deer': g=beast(W,'deer'); antlers(g,6,8,(220,220,230)); return g
  if key=='white-elk': g=beast((235,232,225),'deer'); antlers(g,6,8,(200,190,170),True); return g
  if key=='white-moose': g=beast(W,'deer'); g.poly([(8,4),(2,-2),(14,2)],(200,190,170)); g.poly([(14,4),(22,-4),(20,6)],(200,190,170)); g.rect(2,0,22,6,(200,190,170)); return g
  if key=='vine-deer': g=beast((120,150,90),'deer'); antlers(g,6,8,(80,140,60)); [g.ellipse((x-2,y-2,x+2,y+2),(200,90,120)) for (x,y) in ((24,30),(36,28),(46,34))]; return g
  if key=='red-river-hog': return beast((200,90,50),'boar')
  if key=='white-lion': g=beast(W,'cat'); g.ellipse((0,10,20,32),(230,220,200)); g.ellipse((4,16,18,28),W); g.px(8,20,EYE); return g
  if key=='black-lion': g=beast((50,46,52),'cat'); g.ellipse((0,10,20,32),(30,28,34)); g.ellipse((4,16,18,28),(50,46,52)); g.px(8,20,(240,200,60)); return g
  if key=='white-tiger':
    g=beast(W,'cat')
    for x in range(20,52,6): g.line([(x,28),(x+2,36)],BLK,1)
    return g
  if key=='skevald': g=beast((70,60,60),'bear'); g.ellipse((2,18,18,32),(220,215,200)); g.px(6,22,RED); g.px(10,22,RED); [g.line([(x,22),(x-2,16)],(220,215,200),1) for x in range(20,50,5)]; return g
  if key=='mountain-god-boar': g=beast((90,70,60),'boar'); g.poly([(4,32),(0,20),(6,30)],WH); sparkle(g); return g
  if key=='mountain-god-boar-piglet':
    g=beast((160,120,90),'boar'); 
    for x in (20,30,40): g.line([(x,28),(x+6,28)],(230,200,150),1)
    return g
  if key=='phoenix':
    g=G(); c=(240,110,40)
    g.poly([(32,30),(4,8),(10,26),(2,30),(14,36)],c); g.poly([(32,30),(60,8),(54,26),(62,30),(50,36)],c); g.poly([(32,30),(4,8),(14,20)],(250,200,60)); g.poly([(32,30),(60,8),(50,20)],(250,200,60))
    g.poly([(28,40),(36,40),(40,62),(32,56),(24,62)],(220,60,40)); g.ellipse((24,22,40,44),c); g.ellipse((26,12,38,26),(250,170,60)); g.poly([(26,18),(20,20),(26,22)],GOLD); g.px(30,17,EYE)
    g.poly([(30,12),(32,4),(34,12)],(250,220,90)); return g
  if key in('royler','rokade','camora'):
    c={'royler':(240,240,240),'rokade':(110,70,40),'camora':(50,46,50)}[key]; sec={'royler':(200,200,210),'rokade':(40,30,25),'camora':(150,40,40)}[key]
    g=beast(c,'horse',sec); g.rect(24,22,38,26,(150,40,40) if key!='camora' else GOLD); return g
  if key in('golden-tench','golden-carp'): return sparkle(fish((240,190,60),(250,230,150),'norm' if 'tench' in key else 'deep',None,(200,140,30)))
  if key=='coelacanth': return fish((60,80,120),(110,130,160),'norm','spots',(200,210,230))
  if key=='golden-coelacanth': return sparkle(fish((230,180,60),(250,220,140),'norm','spots',(255,245,200)))
  if key=='clockwork-fish':
    g=fish((170,140,80),(210,190,140),'norm','vbars',(120,100,60))
    for a in range(8): t=a*math.pi/4; g.rect(int(30+5*math.cos(t)),int(33+5*math.sin(t)),int(30+5*math.cos(t))+1,int(33+5*math.sin(t))+1,GOLD)
    g.ellipse((28,31,32,35),GOLD); return g
  if key=='hyacinth-macaw':
    g=G(); c=(50,70,170); g.line([(4,52),(60,50)],WOOD,3); g.poly([(40,38),(56,58),(50,60),(36,44)],c); g.ellipse((12,18,48,50),c); g.poly([(22,26),(44,26),(50,40),(34,44)],sh(c,.8))
    g.ellipse((6,8,30,32),c); g.ellipse((2,16,12,28),(40,40,45)); g.ellipse((14,14,20,20),(250,210,60)); g.px(16,16,EYE); g.rect(10,26,16,28,(250,210,60)); return g
  if key=='iron-eagle':
    g=G(); c=(150,155,170)
    g.poly([(32,26),(2,14),(6,24),(0,30),(14,34)],c); g.poly([(32,26),(62,14),(58,24),(64,30),(50,34)],c)
    for x in (8,14,20): g.line([(x,20),(x+2,30)],sh(c,.7),1)
    g.ellipse((24,22,40,48),c); g.ellipse((26,12,38,26),lt(c,.2)); g.poly([(26,18),(20,22),(26,22)],GOLD); g.px(29,16,(120,220,250)); g.poly([(28,48),(36,48),(38,58),(26,58)],sh(c,.8)); return g
  print('MISS legend',key); return G()
# ---------- 목격 기록: 양피지 위 축소 그림 ----------
def shrink(src,size=40):
  from PIL import Image
  im=Image.new('RGBA',(64,64))
  P=im.load()
  for y in range(64):
    for x in range(64):
      c=src.g[y][x]
      if c: P[x,y]=c+(255,)
  bb=im.getbbox() or (0,0,64,64); im=im.crop(bb); w,h=im.size; k=size/max(w,h); im=im.resize((max(1,int(w*k)),max(1,int(h*k))),Image.NEAREST); return im
def paste(g,im,ox,oy):
  P=im.load(); w,h=im.size
  for y in range(h):
    for x in range(w):
      if P[x,y][3]: g.px(ox+x,oy+y,P[x,y][:3])
def sighting(src):
  g=G(); g.rect(6,8,58,56,PAPER); g.rect(6,8,58,10,PAPERD); g.rect(6,54,58,56,PAPERD)
  im=shrink(src,40); w,h=im.size; paste(g,im,32-w//2,32-h//2)
  g.ellipse((44,40,62,58),(120,90,60)); g.ellipse((47,43,59,55),(170,210,230)); g.line([(46,56),(40,62)],(120,90,60),3)
  return g
def camo(kind):
  g=G()
  if kind=='stoneduck': g.rect(0,44,63,63,(80,130,180)); g.ellipse((14,28,50,50),(140,135,125)); g.ellipse((10,20,26,34),(150,145,135)); g.poly([(10,28),(4,30),(10,32)],(200,170,90)); g.px(14,26,EYE); [g.px(x,y,(110,105,95)) for (x,y) in ((24,36),(34,40),(40,34))]
  else: g.line([(4,40),(60,30)],WOOD,4); g.line([(30,36),(44,20),(46,8)],(120,85,50),3); g.px(45,10,EYE); g.poly([(46,8),(52,6),(46,10)],(150,110,70)); g.poly([(26,34),(10,24),(28,30)],(80,150,70))
  return g
# ---------- 수중 탈것 ----------
def ray(c,belly=None,spots=None,tail=True):
  g=G(); g.poly([(32,10),(62,30),(32,48),(2,30)],c); g.ellipse((22,14,42,44),c)
  if tail: g.line([(32,44),(32,62)],sh(c,.7),2)
  g.poly([(26,12),(28,6),(30,12)],c); g.poly([(34,12),(36,6),(38,12)],c)
  if spots: [g.ellipse((x-2,y-2,x+2,y+2),spots) for (x,y) in ((18,28),(26,22),(38,22),(46,28),(32,32),(24,34),(40,34))]
  return g
def turtle(shell,skin=(120,160,110),pat=None):
  g=G()
  for (x0,y0,x1,y1) in ((4,14,22,24),(42,14,60,24),(8,40,22,50),(42,40,56,50)): g.ellipse((x0,y0,x1,y1),skin)
  g.ellipse((26,2,38,16),skin); g.px(29,7,EYE); g.px(35,7,EYE)
  g.ellipse((12,10,52,56),shell)
  for (x,y) in ((32,22),(22,30),(42,30),(32,38),(26,46),(38,46)): g.poly([(x-5,y),(x-2,y-5),(x+2,y-5),(x+5,y),(x+2,y+5),(x-2,y+5)],pat or lt(shell,.2))
  return g
def mount(id):
  k=id.split('crimson-')[1].replace('-mount','')
  if k=='golden-shark': return sparkle(fish((230,180,60),(250,225,150),'shark'))
  if k=='shark': return fish((110,130,150),(220,225,230),'shark')
  if k=='hammerhead-shark': g=fish((120,130,140),(220,225,230),'shark'); g.rect(2,24,10,30,(120,130,140)); g.rect(4,18,8,36,(120,130,140)); g.px(5,19,EYE); g.px(5,34,EYE); return g
  if k=='pink-manta-ray': return ray((240,150,180),spots=(250,200,215))
  if k=='manta-ray': return ray((50,60,80),spots=(80,90,110))
  if k=='electric-ray': g=ray((150,130,100),tail=False); g.ellipse((20,22,44,40),(170,150,120)); [g.line([(x,8),(x+3,2)],(250,230,90),1) for x in (16,30,44)]; return g
  if k=='eagle-ray': return ray((60,60,80),spots=WH)
  if k in('pink-dolphin','dolphin'):
    c=(240,160,180) if 'pink' in k else (120,150,180)
    g=G(); g.poly([(50,30),(62,22),(58,32),(62,40)],c); g.ellipse((8,22,56,44),c); g.ellipse((12,32,50,44),lt(c,.4)); g.poly([(28,24),(36,12),(38,24)],c); g.poly([(10,32),(0,34),(10,36)],c); g.px(14,30,EYE)
    if 'pink' in k: sparkle(g)
    return g
  if k=='orca':
    g=G(); c=(40,40,48); g.poly([(50,30),(62,20),(58,32),(62,42)],c); g.ellipse((4,20,56,46),c); g.ellipse((8,34,48,46),WH); g.ellipse((12,26,20,30),WH); g.poly([(28,22),(32,4),(38,22)],c); return g
  if k=='sunfish':
    g=G(); c=(150,160,170); g.ellipse((8,12,52,52),c); g.poly([(26,14),(30,0),(36,14)],c); g.poly([(26,50),(30,63),(36,50)],c); g.rect(50,20,56,44,sh(c,.8)); g.px(16,26,EYE); g.ellipse((10,32,14,36),sh(c,.7)); return g
  if k=='ocean-drifter':
    g=G(); c=(180,150,80); g.ellipse((6,20,50,44),c); g.poly([(48,28),(60,22),(60,42),(48,36)],IRON); g.ellipse((12,24,24,36),(120,200,230)); g.rect(26,14,34,22,c); g.rect(28,8,30,14,IRON)
    for x in (30,38,46): g.rect(x,26,x+1,38,sh(c,.7))
    return g
  if k=='green-sea-turtle': return turtle((90,120,70))
  if k=='hawksbill-sea-turtle': return turtle((150,100,50),pat=(200,150,80))
  if k=='loggerhead-sea-turtle': return turtle((170,90,50),(170,140,100))
  if k=='olive-ridley-sea-turtle': return turtle((120,130,80))
  if k=='hydrothermal-turtle': g=turtle((90,60,60),(150,90,80),(230,110,50)); return g
  if k=='spotted-seal':
    g=G(); c=(170,170,175); g.ellipse((8,22,50,46),c); g.poly([(46,30),(60,24),(60,42),(46,40)],c); g.ellipse((4,18,22,36),c); g.px(10,24,EYE); g.px(16,24,EYE); g.px(12,30,BLK)
    for (x,y) in ((22,28),(30,32),(38,28),(42,36),(26,38)): g.px(x,y,(90,90,100)); g.px(x+1,y,(90,90,100))
    return g
  print('MISS mount',k); return G()
# ---------- 선박 ----------
def ship(hull=WOOD,sails=((235,230,215),),masts=1,size=1.0,flag=None,oars=False,style='west',deco=None):
  g=G(); y=44
  if style=='east': g.poly([(4,y-6),(60,y-8),(54,y+8),(12,y+8)],hull); g.poly([(4,y-6),(0,y-14),(10,y-6)],hull)
  else: g.poly([(2,y-4),(62,y-4),(54,y+8),(10,y+8)],hull); g.poly([(48,y-4),(62,y-12),(62,y-4)],hull)
  g.rect(8,y-2,58,y-1,sh(hull,.7)); g.rect(0,y+6,63,y+10,(70,130,190))
  if oars:
    for x in range(14,52,8): g.line([(x,y),(x-4,y+10)],WOODD,1)
    return g
  xs=[32] if masts==1 else [22,42] if masts==2 else [14,32,50]
  for i,x in enumerate(xs):
    top=int(8+ (1-size)*14)+(4 if i!=len(xs)//2 else 0)
    g.rect(x-1,top,x,y-4,WOODD); sc=sails[i%len(sails)]
    if style=='east':
      g.rect(x-9,top+2,x+8,y-10,sc); [g.rect(x-9,yy,x+8,yy,sh(sc,.7)) for yy in range(top+6,y-10,5)]
    else:
      w=int(10*size)+2; g.poly([(x-w,top+3),(x+w,top+3),(x+w-2,y-10),(x-w+2,y-10)],sc); g.rect(x-w-1,top+2,x+w+1,top+3,WOOD)
    if flag and i==len(xs)//2: g.poly([(x,top-6),(x+8,top-4),(x,top-1)],flag); g.rect(x-1,top-6,x,top,WOODD)
  if deco=='skull': g.ellipse((28,20,36,28),WH); g.px(30,23,BLK); g.px(33,23,BLK)
  if deco=='ghost':
    for (x,yy) in ((8,20),(56,16),(4,34)): g.px(x,yy,(200,230,255)); g.px(x+1,yy,(200,230,255))
  if deco=='catfish': g.ellipse((24,18,40,26),(110,90,70)); g.line([(24,22),(20,26)],BLK,1)
  return g
def ships(id):
  k=id.split('crimson-')[1]
  T={'phantom-ship':lambda:ship((70,80,100),((180,200,220),(150,170,200)),3,1.0,(120,220,200),deco='ghost'),
   'assault-ship-east':lambda:ship((150,60,50),((200,60,50),),2,.8,(240,200,60),style='east'),
   'flagship-east':lambda:ship((130,50,45),((200,60,50),(240,200,60)),3,1.0,(240,200,60),style='east'),
   'drunken-catfish-ship':lambda:ship((100,70,50),((60,55,60),),2,.9,BLK,deco='catfish'),
   'ship-humble-rowboat':lambda:ship(WOOD,oars=True),'ship-colored-rowboats':lambda:ship((200,170,120),oars=True),
   'ship-small-greymane':lambda:ship(WOOD,((150,150,160),),1,.6,(110,110,120)),'ship-small-regional':lambda:ship(WOOD,((235,230,215),),1,.6,RED),
   'ship-medium-regional':lambda:ship(WOOD,((235,230,215),),2,.8,(60,90,160)),'ship-medium-greymane':lambda:ship(WOOD,((150,150,160),),2,.8,(110,110,120)),
   'ship-large-hernand':lambda:ship(WOOD,((200,60,55),(235,230,215)),3,1.0,RED),'ship-large-greymane':lambda:ship(WOODD,((150,150,160),(200,200,205)),3,1.0,(110,110,120))}
  return T[k]()
# ---------- 가축 ----------
def chicken(c=WH,rooster=False,chick=False,duck=False,drake=False):
  g=G()
  if chick: g.ellipse((18,28,46,54),(250,220,100)); g.ellipse((14,18,34,38),(250,220,100)); g.poly([(14,26),(8,28),(14,30)],(240,140,50)); g.px(20,24,EYE); g.rect(26,54,28,58,(240,140,50)); g.rect(36,54,38,58,(240,140,50)); return g
  if duck:
    c=(150,120,90) if not drake else (160,160,170); g.ellipse((14,30,54,52),c); g.poly([(50,36),(60,30),(56,42)],c); g.rect(14,18,22,38,(40,120,70) if drake else c); g.ellipse((8,10,26,26),(40,120,70) if drake else c)
    g.poly([(10,18),(0,20),(10,22)],(240,190,50)); g.px(14,15,EYE); g.ellipse((26,34,46,44),sh(c,.8))
    if drake: g.rect(14,26,22,27,WH)
    g.rect(28,52,30,58,(240,150,50)); g.rect(38,52,40,58,(240,150,50)); return g
  g.ellipse((16,26,50,52),c); g.poly([(44,28),(58,12),(60,30),(50,40)],c if not rooster else (60,90,70)); g.ellipse((12,12,30,32),c)
  g.poly([(16,12),(18,4),(20,10),(22,4),(24,12)],RED); g.rect(14,26,18,32,RED); g.poly([(12,20),(6,22),(12,24)],(240,180,50)); g.px(18,18,EYE)
  if rooster: g.poly([(44,30),(60,8),(62,24)],(200,90,40))
  g.ellipse((24,32,44,44),sh(c,.88)); g.rect(28,52,30,60,(240,180,50)); g.rect(38,52,40,60,(240,180,50)); return g
def livestock(id):
  k=id.split('livestock-')[1].replace('detail-','')
  if k in('chicken','hen'): return chicken()
  if k=='rooster': return chicken((200,120,60),True)
  if k=='chick': return chicken(chick=True)
  if k in('duck','tame-duck'): return chicken(duck=True)
  if k=='drake': return chicken(duck=True,drake=True)
  if k in('pig','sow'): return beast((240,180,180),'pig')
  if k=='boar': g=beast((200,150,150),'pig'); g.poly([(4,34),(0,28),(6,32)],WH); return g
  if k=='piglet': return shrink_full(beast((245,190,190),'pig'),40)
  if k in('goat','nanny-goat'): return beast((235,230,220),'goat')
  if k=='billy-goat': g=beast((200,190,170),'goat'); g.line([(12,14),(16,4),(22,2)],(150,130,100),2); g.line([(6,24),(4,30)],(220,215,200),2); return g
  if k=='kid': return shrink_full(beast((235,230,220),'goat'),38)
  if k in('cow','dairy-cow'): return beast(WH,'cow',BLK)
  if k=='bull': g=beast((120,70,40),'cow',(120,70,40)); g.line([(10,18),(4,10)],(240,230,200),2); g.line([(16,18),(22,10)],(240,230,200),2); return g
  if k=='calf': return shrink_full(beast((170,120,80),'cow',(170,120,80)),38)
  if k in('sheep','ewe'): return beast((240,236,225),'sheep')
  if k=='ram': g=beast((220,210,190),'sheep'); g.ellipse((8,12,20,24),(150,120,90)); g.ellipse((11,15,17,21),(220,210,190)); return g
  if k=='lamb': return shrink_full(beast((250,248,240),'sheep'),36)
  print('MISS live',k); return G()
def shrink_full(src,size):
  g=G(); im=shrink(src,size); w,h=im.size; paste(g,im,32-w//2,62-h); return g
def product(id):
  k=id.split('animal-product-')[1]; g=G()
  if k=='milk': g.rect(20,18,44,58,(240,240,245)); g.ellipse((20,52,44,60),(240,240,245)); g.rect(26,8,38,18,(240,240,245)); g.rect(24,6,40,10,(120,150,200)); g.rect(20,30,44,36,(120,150,200))
  elif k=='egg': g.ellipse((12,24,36,56),(245,235,210)); g.ellipse((30,18,54,50),(220,190,150)); g.ellipse((16,30,22,38),WH)
  elif k=='feather': g.poly([(52,4),(58,10),(26,50),(18,44)],(240,240,240)); g.poly([(52,4),(18,44),(14,36),(40,8)],(220,220,225)); g.line([(56,6),(10,58)],(170,160,150),1)
  elif k in('fleece','wool'):
    c=(245,240,230) if k=='fleece' else (230,215,190)
    if k=='wool': g.ellipse((12,20,52,56),c); [g.line([(14,y),(50,y+4)],sh(c,.85),1) for y in range(24,54,5)]; g.line([(50,40),(60,50)],c,2)
    else: [g.ellipse((x-8,y-7,x+8,y+7),c) for (x,y) in ((18,28),(32,24),(46,28),(22,42),(38,42),(30,52))]
  elif k=='small-bone': g.rect(18,30,46,34,WH); [g.ellipse((x-4,y-4,x+4,y+4),WH) for (x,y) in ((16,28),(16,36),(48,28),(48,36))]
  elif k=='large-bone': g.line([(14,50),(50,14)],WH,6); [g.ellipse((x-6,y-6,x+6,y+6),WH) for (x,y) in ((8,50),(14,56),(50,8),(56,14))]
  else:
    c={'thin-hide':(210,170,120),'short-hair-hide':(170,120,70),'long-hair-hide':(130,90,60),'thick-hide':(100,70,50)}[k]
    g.poly([(10,14),(22,10),(32,16),(42,10),(54,14),(50,30),(56,48),(42,54),(32,48),(22,54),(8,48),(14,30)],c)
    if 'hair' in k: [g.line([(x,18),(x+2,48)],sh(c,.8),1) for x in range(16,50,5 if 'long' in k else 8)]
    if 'thick' in k: g.poly([(14,18),(50,18),(46,46),(18,46)],sh(c,.85))
  return g
# ---------- 시련/도전/경영/거주 ----------
def crest(c,draw,frame=GOLD):
  g=G(); g.poly([(8,6),(56,6),(56,36),(32,60),(8,36)],frame); g.poly([(12,10),(52,10),(52,34),(32,54),(12,34)],c); draw(g); return g
def trial(id):
  k=id.split('garden-trial-')[1]
  D={'anomalous-beings':((90,60,120),lambda g:[g.ellipse((x-4,24,x+4,32),(200,150,240)) for x in (22,32,42)]),
     'battlefield-piercers':((120,40,40),lambda g:[g.line([(x,40),(x+8,16)],STEEL,2) for x in (18,28,38)]),
     'earth-shattering-beasts':((110,80,50),lambda g:(g.poly([(16,36),(26,18),(32,30),(38,16),(48,36)],(200,160,110)))),
     'earth-trampling-giants':((90,90,100),lambda g:(g.rect(20,18,44,40,(170,160,150)),g.rect(26,24,30,28,EYE),g.rect(34,24,38,28,EYE))),
     'harbingers-of-death':((40,40,50),lambda g:(g.ellipse((22,14,42,34),WH),g.rect(26,22,29,25,BLK),g.rect(35,22,38,25,BLK),g.rect(28,32,36,38,WH))),
     'marnis-relics':((70,90,130),lambda g:(g.ellipse((24,16,40,32),(200,170,90)),[g.rect(int(32+9*math.cos(a*math.pi/4))-1,int(24+9*math.sin(a*math.pi/4))-1,int(32+9*math.cos(a*math.pi/4))+1,int(24+9*math.sin(a*math.pi/4))+1,(200,170,90)) for a in range(8)],g.ellipse((29,21,35,27),(70,90,130)))),
     'apparition-bearers':((60,80,110),lambda g:g.poly([(20,40),(20,22),(32,14),(44,22),(44,40),(38,34),(32,40),(26,34)],(210,225,245))),
     'deathbringers':((80,20,30),lambda g:(g.line([(20,40),(40,14)],(160,160,170),2),g.line([(40,14),(46,22),(34,22)],(160,160,170),2))),
     'ironbound-warriors':((70,75,85),lambda g:(g.ellipse((22,14,42,36),STEEL),g.rect(24,24,40,26,BLK),g.rect(31,26,33,34,BLK))),
     'soul-consumed':((50,30,70),lambda g:(g.ellipse((22,16,42,36),(150,90,220)),g.ellipse((27,21,37,31),(220,190,255))))}
  c,dr=D[k]; return crest(c,dr)
def sea_legend(id):
  k=id.split('challenge-')[1]
  src={'golden-shark':lambda:fish((230,180,60),(250,225,150),'shark'),'pink-manta-ray':lambda:ray((240,150,180)),'golden-striped-marlin':lambda:fish((230,180,60),(250,225,150),'bill','vbars',(200,140,30)),'pink-dolphin':lambda:mount('crimson-pink-dolphin-mount')}[k]()
  g=G(); g.ellipse((4,4,60,60),GOLD); g.ellipse((8,8,56,56),(40,90,150)); im=shrink(src,38); w,h=im.size; paste(g,im,32-w//2,32-h//2); return sparkle(g,((4,4),(60,6)))
def building(wall,roof,sign):
  g=G(); g.rect(8,26,56,58,wall); g.poly([(4,28),(32,8),(60,28)],roof); g.rect(26,40,38,58,WOODD); g.rect(12,34,22,44,(150,200,230)); g.rect(42,34,52,44,(150,200,230))
  g.rect(22,24,42,32,(230,210,160)); sign(g); return g
def management(id):
  k=id.split('crimson-')[1]
  if 'facility' in k:
    s={'sawmill':((150,110,70),(110,70,40),lambda g:(g.ellipse((28,24,36,32),STEEL),)),'tailor-shop':((220,200,180),(150,60,80),lambda g:(g.line([(28,25),(36,31)],STEEL,1),g.line([(36,25),(28,31)],STEEL,1))),
       'restaurant':((230,210,170),(170,80,50),lambda g:(g.ellipse((27,25,37,31),(200,140,80)),)),'smithy':((120,115,110),(70,60,60),lambda g:(g.rect(27,26,37,30,IRON),))}[k.split('facility-')[1]]
    return building(*s)
  c=k.split('challenge-')[1]
  D={'thriving-business':lambda g:[g.ellipse((x-6,y-3,x+6,y+3),GOLD) for (x,y) in ((32,42),(32,36),(32,30),(22,42),(42,42))],
     'honored-guests':lambda g:(g.poly([(20,36),(20,24),(26,30),(32,20),(38,30),(44,24),(44,36)],GOLD)),
     'many-hands-at-work':lambda g:[g.ellipse((x-5,26,x+5,36),SKIN) for x in (22,32,42)],
     'no-seat-left-empty':lambda g:(g.rect(20,30,44,33,WOOD),g.rect(22,33,24,44,WOOD),g.rect(40,33,42,44,WOOD),[g.rect(x,22,x+4,30,(170,120,70)) for x in (20,40)]),
     'place-of-laughter':lambda g:(g.ellipse((20,18,44,42),(250,210,80)),g.px(27,26,EYE),g.px(37,26,EYE),g.line([(26,33),(32,37),(38,33)],EYE,1)),
     'value-of-harmony':lambda g:(g.ellipse((18,22,34,38),(220,90,90)),g.ellipse((30,22,46,38),(90,140,220)))}
  return crest((70,110,90),D[c])
def house(id):
  h=H(id); k=id.split('residence-')[1] if 'residence' in id else id
  wall=[(210,190,150),(180,150,110),(200,200,190),(170,120,90)][h%4]; roof=[(150,70,50),(90,80,70),(110,130,80),(80,90,120)][(h>>3)%4]
  if 'castle' in id:
    g=G(); c=(150,145,140) if 'drakes' in id else (160,110,90)
    g.rect(14,24,50,58,c); g.rect(8,14,18,58,sh(c,.9)); g.rect(46,14,56,58,sh(c,.9)); [g.rect(x,10,x+2,14,sh(c,.9)) for x in (8,12,16,46,50,54)]
    g.rect(28,42,36,58,BLK); g.poly([(28,42),(32,36),(36,42)],BLK); g.poly([(30,24),(40,26),(30,28)],(220,80,40) if 'flame' in id else (110,110,120)); g.rect(29,14,30,28,WOODD); return g
  if 'mushroom' in k: g=G(); g.rect(20,30,44,58,(230,220,200)); g.ellipse((6,8,58,38),(200,60,60)); [g.ellipse((x-3,y-3,x+3,y+3),WH) for (x,y) in ((18,18),(32,14),(46,20),(26,26),(40,28))]; g.rect(28,44,36,58,WOODD); return g
  g=G()
  if any(s in k for s in ('sand','barren')): wall=(210,180,130); roof=(170,140,100)
  if 'pink' in k: roof=(230,150,180)
  if 'maple' in k: roof=(210,90,40)
  if 'grape' in k: roof=(120,60,130)
  if 'forest' in k or 'frog' in k: roof=(80,130,70)
  if 'sea' in k: wall=(200,210,220); roof=(70,110,150)
  g.rect(10,28,54,58,wall); g.poly([(4,30),(32,8),(60,30)],roof); g.rect(26,42,36,58,WOODD); g.rect(14,36,22,44,(150,200,230)); g.rect(42,36,50,44,(150,200,230)); g.rect(44,10,48,20,STONE)
  if 'old' in k or 'tanner' in k or 'guard' in k or 'traveler' in k: g.line([(12,30),(20,50)],sh(wall,.7),1); g.poly([(40,14),(46,20),(40,20)],None) if False else None
  if 'cobweb' in k: g.line([(10,28),(20,38)],WH,1); g.line([(10,38),(20,28)],WH,1)
  if 'bloom' in k: [g.ellipse((x-3,54,x+3,60),(240,120,150)) for x in (14,22,42,50)]
  if 'sunstride' in k: g.ellipse((50,2,60,12),(250,210,80))
  if 'rail' in k: g.rect(0,60,63,62,IRON)
  if 'tanner' in k: g.rect(56,36,62,50,(170,120,70))
  if 'guard' in k: g.line([(58,58),(58,30)],WOODD,1); g.poly([(58,30),(63,26),(58,26)],(60,90,160))
  return g
def witch(id):
  k=id.split('romance-')[1]; c={'elowen':(60,90,160),'bari':(220,120,140),'lyselia':(90,150,110),'areciel':(170,50,50)}[k]
  g=G(); g.ellipse((4,4,60,60),lt(c,.6)); g.poly([(12,63),(16,40),(48,40),(52,63)],c); g.ellipse((20,18,44,44),SKIN); g.rect(18,22,24,48,(80,60,50) if k!='lyselia' else (230,220,180)); g.rect(40,22,46,48,(80,60,50) if k!='lyselia' else (230,220,180))
  g.poly([(10,22),(54,22),(38,16),(34,0),(28,16)],sh(c,.7)); g.rect(26,16,38,19,GOLD); g.px(27,30,EYE); g.px(37,30,EYE); g.line([(29,37),(35,37)],(200,110,110),1); return g
def island(id):
  g=G(); h=H(id); g.rect(0,0,63,63,(70,130,190)); pts=[]
  n=7+h%6; sx=0.7+((h>>5)%5)*0.1
  for i in range(n): a=2*math.pi*i/n; r=14+((h>>(i*2))%12); pts.append((32+r*sx*math.cos(a),32+r*0.8*math.sin(a)))
  veg=[(90,150,80),(70,130,70),(150,160,80),(200,170,110),(110,160,110)][(h>>9)%5]
  if 'red' in id: veg=(170,80,60)
  if 'drangar' in id: veg=(90,80,80)
  g.poly(pts,(220,200,150)); g.poly([(32+(x-32)*.72,32+(y-32)*.72) for x,y in pts],veg)
  f=(h>>13)%4
  if 'drangar' in id or f==0: g.poly([(24,36),(32,20),(40,36)],(120,110,105)); g.poly([(29,26),(32,20),(35,26)],(240,110,50) if 'drangar' in id else WH)
  elif f==1: g.line([(32,38),(34,24)],WOOD,2); g.poly([(34,24),(26,26),(42,26)],(60,140,60)); g.poly([(34,24),(30,20),(38,20)],(60,140,60))
  elif f==2: g.rect(26,26,38,36,(200,190,170)); g.poly([(24,26),(32,20),(40,26)],(150,70,50))
  else: g.ellipse((24,26,40,38),sh(veg,.75))
  for (x,y) in ((6,8),(50,56),(8,50)): g.line([(x,y),(x+4,y)],(150,200,240),1)
  g.ellipse((46,4,60,18),PAPER); g.poly([(53,6),(55,11),(53,16),(51,11)],RED); return g
def any_item(id,sub,cat):
  if cat=='crimson-legendary-animals': return legend(id.replace('crimson-','').replace('animal-','').replace('horse-',''))
  if cat=='crimson-animal-sightings':
    k=id.split('animal-sighting-')[1]
    if k in('stoneduck','branch-bird'): return sighting(camo(k))
    k={'skevald-carrion-king':'skevald'}.get(k,k); return sighting(legend(k))
  if cat=='crimson-aquatic-mounts': return mount(id)
  if cat in('crimson-legendary-ships','crimson-ships'): return ships(id)
  if cat=='crimson-livestock': return livestock(id)
  if cat=='crimson-animal-products': return product(id)
  if cat=='crimson-trials': return trial(id)
  if cat=='crimson-sea-legends': return sea_legend(id)
  if cat=='crimson-management': return management(id)
  if cat=='crimson-residences': return house(id)
  if cat=='crimson-romance': return witch(id)
  if cat=='crimson-ocean-islands': return island(id)
  print('MISS',id); return G()
if __name__=="__main__":
  for line in open('rest_ids.txt',encoding='utf8'):
    id,sub,name,cat=line.rstrip('\n').split('\t')
    any_item(id,sub,cat).save('rest/'+id)
