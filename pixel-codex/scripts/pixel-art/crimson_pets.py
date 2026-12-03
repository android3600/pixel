import sys,zlib,math
sys.path.insert(0,'.')
from px import G,sh,lt
EYE=(25,22,30); WH=(240,238,232); PINK=(230,140,150); NOSE=(40,30,35)
class S:
  def __init__(s,g,k=1.0,cx=32,cy=60,dx=0,dy=0): s.g=g;s.k=k;s.cx=cx;s.cy=cy;s.dx=dx;s.dy=dy
  def T(s,x,y): return (round(s.cx+(x-s.cx)*s.k+s.dx), round(s.cy+(y-s.cy)*s.k+s.dy))
  def poly(s,pts,c): s.g.poly([s.T(*p) for p in pts],c)
  def ellipse(s,b,c): a=s.T(b[0],b[1]); z=s.T(b[2],b[3]); s.g.ellipse((a[0],a[1],z[0],z[1]),c)
  def rect(s,x0,y0,x1,y1,c): a=s.T(x0,y0); z=s.T(x1,y1); s.g.rect(a[0],a[1],z[0],z[1],c)
  def line(s,pts,c,w=1): s.g.line([s.T(*p) for p in pts],c,max(1,round(w*s.k)))
  def px(s,x,y,c): s.g.px(*s.T(x,y),c)
  def eye(s,x,y): a=s.T(x,y); s.g.rect(a[0],a[1],a[0]+1,a[1]+1,EYE); s.g.px(a[0],a[1],WH)
def h(t): return zlib.crc32(t.encode())
COAT=[('snowfield',(236,236,240),None),('white',(236,232,224),None),('light-black',(80,76,84),None),('black',(48,44,52),None),('dark-brown',(92,60,40),None),
 ('brown',(140,92,56),None),('tan',(200,150,90),None),('orange',(226,140,60),None),('yellow',(230,196,100),None),('grey',(150,150,160),None),('desert',(214,180,130),None),
 ('light',(220,196,160),None),('dark',(70,60,60),None)]
def coat(id):
  main=None; sec=None
  for k,c,_ in COAT:
    if k in id:
      if main is None: main=c
      elif sec is None and c!=main: sec=c
  return main,sec
# ---------------- 개 (옆모습, 왼쪽 보기) ----------------
DOGS={'boarhound':((96,84,80),None,'pointy',1.0,'big'),'calphade-military':((96,84,80),None,'pointy',1.0,'big'),'guard':((90,70,55),None,'pointy',1.0,'big'),
 'greyhound':((150,150,160),None,'fold',1.0,'slim'),'wolfdog':((130,130,140),(220,220,225),'pointy',1.0,'big'),'husky':((120,125,140),(240,240,245),'pointy',1.0,''),
 'shepherd':((190,130,70),(50,42,40),'pointy',1.0,'saddle'),'beagle':((210,150,90),(245,240,230),'floppy',.9,'tri'),'jindo':((236,220,190),None,'pointy',1.0,''),
 'pointy-eared-bulldog':((210,170,120),(245,240,230),'pointy',.85,'bull'),'floppy-eared-bulldog':((180,140,100),(245,240,230),'floppy',.85,'bull'),
 'saluki':((214,180,130),None,'floppy',1.0,'slim'),'dalmatian':((245,242,236),(40,36,40),'floppy',1.0,'spots'),'spotted':((236,226,210),(110,80,60),'floppy',1.0,'spots'),
 'patchy':((240,234,222),(120,80,50),'floppy',.75,'patch'),'fox':((226,120,50),(250,246,240),'fox',.9,'fox')}
def dog(id):
  g=G(); key=next((k for k in sorted(DOGS,key=len,reverse=True) if k in id),None)
  base,sec,ear,k,kind=DOGS.get(key,((140,92,56),None,'floppy',1.0,''))
  m,s2=coat(id)
  if m and key in (None,'boarhound') and 'boarhound' not in id or ('tan' in id or 'brown' in id or 'white' in id) and key in (None,'boarhound','greyhound'): base=m
  if 'desert-fox' in id: base=(226,190,140); ear='bigfox'
  if 'snowfield-fox' in id: base=(240,240,245); sec=(200,210,225)
  pup='puppy' in id
  if pup: k=.72
  s=S(g,k,32,58)
  slim= kind=='slim'; dk=sh(base,.75)
  bl=(20,30,50,44) if not slim else (20,32,50,42)
  # 꼬리
  if kind=='fox': s.poly([(48,34),(60,26),(62,40),(54,46)],base); s.poly([(58,28),(62,26),(62,34)],sec)
  else: s.line([(48,34),(56,24)] if kind!='bull' else [(48,34),(52,30)],dk,3)
  # 다리
  for x in (22,28,42,47): s.rect(x,40,x+3,56,dk if x in (28,47) else base)
  s.ellipse(bl,base)
  if kind=='saddle': s.ellipse((24,30,48,38),sec)
  if kind in('spots','patch','tri'):
    for i,(x,y) in enumerate(((26,34),(36,32),(42,38),(32,40),(44,33))):
      if kind=='patch' and i>1: break
      r=2 if kind=='spots' else 5
      s.ellipse((x-r,y-r,x+r,y+r),sec if kind!='tri' else (50,42,40))
  if kind in('husky',) or (sec and kind in ('','big') and key in('wolfdog','husky')): s.ellipse((24,38,46,45),sec)
  # 목, 머리
  s.poly([(20,34),(14,20),(24,18),(28,34)],base)
  hy=14; s.ellipse((8,hy,26,hy+14),base)
  sn= (2,hy+6,12,hy+12) if not slim else (0,hy+7,12,hy+12)
  if kind=='bull': sn=(5,hy+6,12,hy+13)
  s.ellipse(sn,base if kind not in('husky','tri','bull') or not sec else sec)
  if key in('husky','wolfdog','pointy-eared-bulldog','floppy-eared-bulldog') and sec: s.ellipse((4,hy+8,14,hy+14),sec)
  s.rect(sn[0],sn[1]+1,sn[0]+2,sn[1]+3,NOSE)
  s.eye(13,hy+5)
  if ear=='pointy': s.poly([(16,hy+2),(19,hy-8),(23,hy+2)],dk)
  elif ear=='fold': s.poly([(18,hy+1),(24,hy-3),(25,hy+4)],dk)
  elif ear=='fox': s.poly([(15,hy+2),(18,hy-8),(23,hy+2)],dk); s.px(18,hy-4,(40,30,30))
  elif ear=='bigfox': s.poly([(14,hy+2),(16,hy-12),(24,hy+2)],dk); s.poly([(16,hy),(17,hy-7),(21,hy)],PINK)
  else: s.poly([(17,hy+1),(23,hy+1),(23,hy+12),(18,hy+10)],dk)
  if 'military' in id or 'guard' in id: s.rect(16,hy+13,26,hy+15,(170,40,40) if 'military' in id else (110,80,40)); s.px(20,hy+16,(230,190,80))
  return g
# ---------------- 고양이 (앉은 정면) ----------------
def cat(id):
  g=G(); m,s2=coat(id); base=m or (200,150,90)
  if 'abyss' in id: base=(36,32,48)
  if 'desert-cat' in id: base=(214,180,130)
  loaf='loafy' in id; kit='kitten' in id; longh='longhaired' in id or 'long' in id; slim='slim' in id
  if 'light-black' in id: base=(84,80,92)
  if 'slim-cat-light' in id: base=(226,200,160)
  if 'slim-cat-dark' in id: base=(70,60,60)
  if 'shorthaired-cat' in id and not m: base=(160,140,120)
  if 'longhaired-cat'==id.split('pet-')[1] : base=(190,160,120)
  if 'patchy-cat' in id: base=(240,236,228)
  sec=None
  if 'white' in id and m!=(236,232,224): sec=(240,238,232)
  s=S(g,.72 if kit else 1.0,32,58); dk=sh(base,.72)
  if loaf:
    s.line([(50,52),(58,46),(56,38)],dk,3)
    s.ellipse((8,30,56,58),base); s.ellipse((16,16,48,42),base)
    if sec: s.ellipse((22,32,42,56),sec)
    hy=16; hx0,hx1=16,48
  else:
    s.line([(44,54),(56,50),(58,38)],dk,4 if longh else 3)
    bw=(20,32,44,58) if not slim else (22,32,42,58)
    if longh: bw=(16,30,48,58)
    s.ellipse(bw,base)
    if sec: s.ellipse((26,36,38,58),sec)
    s.rect(24,52,28,58,base if not sec else sec); s.rect(36,52,40,58,base if not sec else sec)
    hy=10; hx0,hx1=(18,46) if not longh else (16,48)
    s.ellipse((hx0,hy,hx1,hy+26),base)
    if longh: 
      for x in (16,22,42,48): s.poly([(x,hy+20),(x-2,hy+27),(x+3,hy+24)],base)
  # 귀
  s.poly([(hx0+1,hy+8),(hx0+3,hy-4),(hx0+11,hy+3)],base); s.poly([(hx1-1,hy+8),(hx1-3,hy-4),(hx1-11,hy+3)],base)
  s.poly([(hx0+3,hy+5),(hx0+4,hy-1),(hx0+8,hy+3)],PINK); s.poly([(hx1-3,hy+5),(hx1-4,hy-1),(hx1-8,hy+3)],PINK)
  cx=(hx0+hx1)//2
  if sec: s.poly([(cx-6,hy+26),(cx-3,hy+12),(cx+3,hy+12),(cx+6,hy+26)],sec)
  if 'calico' in id or 'patchy' in id:
    s.ellipse((hx0+2,hy+2,cx-1,hy+12),(226,140,60)); s.ellipse((cx+2,hy+4,hx1-4,hy+12),(50,44,52))
    s.ellipse((cx+4,hy+28,cx+14,hy+36),(226,140,60))
  if 'tabby' in id:
    for d in (-4,0,4): s.rect(cx+d,hy+1,cx+d+1,hy+6,dk)
    for y in (hy+30,hy+36): s.rect(cx-14,y,cx-10,y+1,dk); s.rect(cx+10,y,cx+14,y+1,dk)
  ec=(160,90,240) if 'abyss' in id else (120,190,80)
  for ex in (cx-7,cx+5):
    a=s.T(ex,hy+11); g.rect(a[0],a[1],a[0]+2,a[1]+2,ec); g.px(a[0]+1,a[1]+1,EYE); g.px(a[0],a[1],WH)
  s.px(cx,hy+16,PINK); s.px(cx-1,hy+16,PINK)
  s.line([(cx-2,hy+18),(cx,hy+19),(cx+2,hy+18)],dk,1)
  if 'abyss' in id:
    for (x,y) in ((10,14),(54,20),(12,40),(54,46)): s.px(x,y,(200,150,255)); s.px(x+1,y,(150,90,230))
  return g
# ---------------- 새 (옆모습, 나뭇가지 위) ----------------
# kind: song, raptor, duck, parrot, owl, round, wader
B={'crow':((40,40,52),(30,30,40),(40,40,52),(50,50,55),'song'),'black-naped-oriole':((240,200,40),(40,40,40),(240,200,40),(230,120,140),'song'),
 'blue-jay':((90,140,210),(40,90,180),(110,160,220),(40,40,40),'song'),'long-tailed-tit':((236,226,226),(60,50,60),(245,245,245),(30,30,30),'song'),
 'pigeon':((150,150,170),(110,110,130),(120,130,160),(200,170,150),'song'),'kentish-plover':((210,190,160),(160,140,110),(245,245,240),(30,30,30),'wader'),
 'white-winged-redstart':((210,90,50),(40,40,50),(60,60,70),(30,30,30),'song'),'meadow-bunting':((180,120,70),(120,80,50),(240,240,230),(80,70,60),'song'),
 'sparrow':((170,120,80),(110,80,55),(140,95,60),(60,50,40),'song'),'cuckoo':((140,145,155),(100,105,115),(140,145,155),(230,190,60),'song'),
 'three-toed-woodpecker':((60,60,70),(40,40,50),(240,220,90),(80,80,80),'song'),'sand-grouse':((214,180,120),(170,130,80),(220,170,90),(120,100,80),'round'),
 'yellow-billed-oxpecker':((150,110,70),(110,80,55),(150,110,70),(240,200,50),'song'),'collared-dove':((220,200,180),(180,160,140),(220,200,180),(50,40,40),'song'),
 'desert-wheatear':((230,200,160),(40,40,40),(230,210,180),(30,30,30),'song'),'partridge':((170,140,110),(130,100,70),(200,120,70),(200,80,60),'round'),
 'wild-duck':((150,120,90),(100,80,60),(40,120,70),(230,200,60),'duck'),'goose':((236,236,236),(200,200,205),(236,236,236),(240,150,50),'duck'),
 'owl':((160,120,80),(120,90,60),(200,170,130),(220,190,90),'owl'),'hawk':((140,100,70),(100,70,50),(200,180,150),(230,200,70),'raptor'),
 'eagle':((100,70,50),(70,50,35),(245,245,240),(240,200,60),'raptor'),'seagull':((245,245,245),(170,175,185),(245,245,245),(240,200,60),'wader'),
 'eclectus-parrot':((60,180,80),(40,120,60),(60,180,80),(240,140,60),'parrot'),'sun-conure':((250,180,40),(60,160,80),(250,130,40),(40,40,40),'parrot'),
 'grey-parrot':((160,160,170),(130,130,140),(180,180,190),(30,30,30),'parrot'),'little-blue-macaw':((80,140,220),(50,100,190),(150,170,190),(40,40,40),'parrot'),
 'ringneck-parrot':((120,200,90),(80,160,60),(120,200,90),(220,50,50),'parrot'),'citron-crested-cockatoo':((245,245,240),(225,225,220),(245,245,240),(60,60,60),'parrot'),
 'kuku-bird-chick':((250,220,120),(240,190,90),(250,225,140),(240,140,60),'round'),'condor':((40,40,45),(30,30,35),(210,140,120),(200,190,170),'raptor'),
 'gyrfalcon':((240,240,245),(200,200,210),(245,245,248),(240,200,70),'raptor'),'steppe-eagle':((120,90,65),(90,65,45),(140,105,75),(240,200,60),'raptor'),
 'yellow-billed-loon':((60,60,70),(40,40,50),(40,50,60),(240,220,120),'duck'),'smew':((245,245,245),(60,60,70),(245,245,245),(60,60,70),'duck'),
 'common-tern':((235,235,240),(190,195,205),(40,40,40),(230,60,40),'wader'),'red-footed-falcon':((90,95,110),(70,75,90),(90,95,110),(240,160,60),'raptor'),
 'eastern-sparrowhawk':((110,115,130),(80,85,100),(240,190,150),(240,200,60),'raptor'),'desert-goose':((214,180,130),(170,130,90),(230,210,180),(220,130,60),'duck'),
 'parrot':((60,170,80),(220,60,50),(240,200,40),(240,240,235),'parrot'),'coot':((45,45,55),(35,35,45),(45,45,55),(245,245,245),'duck'),
 'kiwi-bird':((140,100,60),(110,80,50),(140,100,60),(220,200,160),'kiwi'),'mesite':((160,110,70),(120,80,50),(220,200,170),(80,70,60),'round'),
 'crake':((150,110,80),(110,80,55),(130,130,150),(230,200,70),'wader'),'swamphen':((60,80,170),(40,60,140),(80,110,190),(220,50,40),'wader'),
 'kakapo':((120,170,70),(90,130,50),(170,190,100),(220,210,180),'round'),'grebe':((120,90,70),(80,60,50),(200,110,60),(40,40,40),'duck'),
 'whistling-duck':((180,110,60),(120,70,40),(200,160,120),(50,50,50),'duck'),'small-teal':((140,110,90),(90,70,55),(130,60,40),(50,50,50),'duck'),
 'ruddy-shelduck':((210,130,70),(60,60,60),(230,200,160),(40,40,40),'duck'),'spot-billed-duck':((120,95,75),(80,60,45),(210,195,170),(230,190,40),'duck'),
 'mallard':((150,120,90),(100,80,60),(40,120,70),(230,200,60),'duck')}
def bird(id):
  g=G(); key=next((k for k in sorted(B,key=len,reverse=True) if id.endswith(k)),None)
  body,wing,head,beak,kind=B.get(key,((170,120,80),(110,80,55),(170,120,80),(230,190,60),'song'))
  s=S(g); BR=(110,80,50)
  if kind=='duck':
    s.poly([(4,50),(60,50),(60,58),(4,58)],(70,140,200)); s.rect(4,50,60,51,(140,200,230))
    s.ellipse((14,32,54,54),body); s.ellipse((24,34,50,48),wing); s.poly([(52,38),(60,34),(56,44)],wing)
    nk=22 if 'goose' in id or 'loon' in id else 18
    s.rect(14,nk,22,44,head if key not in('wild-duck','mallard') else head); s.ellipse((8,nk-10,26,nk+6),head)
    s.poly([(10,nk-1),(0,nk+1),(10,nk+3)],beak); s.eye(15,nk-4)
    if key in('wild-duck','mallard'): s.rect(14,nk+6,22,nk+7,WH)
    if key=='smew': s.rect(14,nk-6,17,nk-3,(40,40,50))
    return g
  if kind in('round','kiwi'):
    s.rect(6,54,58,57,BR)
    s.ellipse((14,22,52,54),body); s.ellipse((26,30,48,46),wing)
    s.ellipse((10,16,32,38),head); s.eye(17,24)
    if kind=='kiwi': s.line([(12,32),(0,42)],beak,2)
    else: s.poly([(11,26),(4,29),(11,31)],beak)
    s.line([(28,54),(28,50)],(200,140,60),2); s.line([(38,54),(38,50)],(200,140,60),2)
    if 'kuku' in id: s.poly([(18,16),(20,10),(24,16)],(240,190,90))
    return g
  if kind=='owl':
    s.rect(6,54,58,57,BR); s.ellipse((14,18,50,56),body); s.ellipse((20,30,44,54),head)
    for y in range(34,52,5): s.rect(26,y,38,y,wing)
    s.ellipse((14,8,50,34),body); s.poly([(16,12),(18,2),(24,10)],body); s.poly([(48,12),(46,2),(40,10)],body)
    s.ellipse((18,12,46,32),head)
    for ex in (22,36): s.ellipse((ex,16,ex+8,24),(250,200,60)); s.rect(ex+3,19,ex+5,21,EYE)
    s.poly([(30,24),(34,24),(32,29)],beak); return g
  # 나뭇가지
  s.line([(4,52),(60,50)],BR,3)
  if kind=='wader': 
    s.line([(28,50),(28,38)],(220,120,60) if key in('common-tern','swamphen') else (160,140,110),1); s.line([(36,50),(36,38)],(220,120,60) if key in('common-tern','swamphen') else (160,140,110),1)
  big= kind in('raptor','parrot')
  tail=[(40,36),(60,44 if not big else 46),(58,50 if big else 48),(40,44)]
  if key=='long-tailed-tit': tail=[(40,36),(62,40),(62,44),(40,42)]
  if kind=='parrot': tail=[(40,38),(56,56),(50,58),(36,44)]
  s.poly(tail,wing)
  bb=(14,24,46,48) if not big else (12,18,48,50)
  s.ellipse(bb,body)
  s.ellipse((bb[0]+6,bb[1]+8,bb[2]-4,bb[3]-6) if kind!='parrot' else (22,24,42,44),head if kind=='song' and key in('long-tailed-tit','meadow-bunting','eagle') else lt(body,.25))
  s.poly([(22,26),(44,26),(50,40),(34,44)],wing)
  hb=(8,14,30,34) if not big else (6,8,30,32)
  s.ellipse(hb,head)
  if key=='eagle' or key=='gyrfalcon': pass
  if key=='citron-crested-cockatoo': s.poly([(16,10),(14,0),(22,8),(24,2),(26,10)],(250,210,60))
  if key=='three-toed-woodpecker': s.rect(14,14,22,16,(240,220,90))
  if key=='white-winged-redstart': s.rect(30,34,36,38,WH)
  if key=='black-naped-oriole': s.rect(14,18,28,20,(40,40,40))
  if key=='ringneck-parrot': s.rect(14,26,26,27,(40,40,40)); s.rect(14,28,26,28,PINK)
  if key=='blue-jay': s.rect(10,26,18,27,(40,40,40)); s.poly([(20,14),(26,6),(26,14)],head)
  if key=='condor': s.rect(18,30,32,34,WH)
  ey=hb[1]+7; s.eye(hb[0]+6,ey)
  if kind=='raptor':
    s.poly([(hb[0]+2,ey),(hb[0]-4,ey+2),(hb[0]-3,ey+6),(hb[0]+2,ey+5)],beak); s.px(hb[0]-3,ey+6,EYE)
  elif kind=='parrot':
    s.ellipse((hb[0]-4,ey-1,hb[0]+5,ey+9),beak); s.px(hb[0]-3,ey+7,sh(beak,.6))
  elif kind=='wader': s.poly([(hb[0]+2,ey+1),(hb[0]-8,ey+3),(hb[0]+2,ey+5)],beak)
  else: s.poly([(hb[0]+2,ey+1),(hb[0]-5,ey+3),(hb[0]+2,ey+5)],beak)
  return g
# ---------------- 소형 동물 (옆모습) ----------------
SM={'forest-rabbit':((150,110,75),'rabbit'),'desert-rabbit':((214,185,140),'rabbit'),'snowfield-weasel':((240,240,245),'weasel'),'feathered-weasel':((200,140,90),'fweasel'),'weasel':((170,110,60),'weasel'),
 'raccoon':((140,135,135),'raccoon'),'desert-porcupine':((200,170,130),'porc'),'porcupine':((110,90,75),'porc'),'hedgehog':((150,120,95),'hedge'),'snowfield-chipmunk':((225,225,230),'chip'),'chipmunk':((190,130,70),'chip'),
 'armadillo':((170,150,140),'arma'),'beaver':((120,80,50),'beaver'),'skunky':((60,50,70),'skunk'),'skunk':((40,38,46),'skunk'),'badger':((120,115,115),'badger'),'choppy':((200,160,110),'chip'),
 'red-squirrel':((200,90,40),'squirrel'),'flying-squirrel':((170,150,130),'flying'),'wombat':((130,105,85),'wombat'),'platypus':((110,75,50),'platy'),'meerkat':((214,180,130),'meer'),
 'red-panda':((200,90,40),'panda'),'baby-wyvern':((110,160,120),'wyvern')}
def small(id):
  g=G(); key=next((k for k in SM if k in id),None); base,kind=SM.get(key,((160,120,80),'chip')); dk=sh(base,.72); s=S(g)
  if kind=='meer':
    s.ellipse((24,22,40,56),base); s.ellipse((26,30,36,52),lt(base,.3)); s.ellipse((22,8,38,26),base); s.ellipse((22,14,28,20),(70,55,45)); s.eye(25,15)
    s.rect(28,56,31,59,dk); s.rect(34,56,37,59,dk); s.line([(40,52),(50,58)],dk,2); s.poly([(21,18),(16,20),(21,22)],base); s.px(16,20,NOSE); return g
  if kind in('squirrel','chip','flying','panda','raccoon','skunk'):
    tc={'raccoon':base,'skunk':base,'panda':base}.get(kind,base)
    s.ellipse((34,10,58,46),tc)
    if kind=='skunk': s.ellipse((40,14,54,40),WH)
    if kind in('raccoon','panda'):
      for y in (16,24,32,40): s.rect(36,y,56,y+2,(60,55,55) if kind=='raccoon' else lt(base,.5))
  if kind=='wyvern':
    s.poly([(30,30),(42,6),(56,22),(46,30)],lt(base,.3)); s.line([(30,30),(42,6),(56,22)],dk,1); s.line([(46,40),(60,48),(62,44)],base,3)
  body={'weasel':(12,32,54,46),'fweasel':(12,32,54,46),'arma':(12,26,52,50),'wombat':(12,24,52,52),'beaver':(14,26,50,52),'hedge':(12,26,52,52),'porc':(12,26,52,52),'badger':(12,26,52,50),'platy':(14,30,50,48)}.get(kind,(16,28,46,52))
  if kind=='beaver': s.ellipse((44,42,62,52),(80,60,50))
  if kind=='platy': s.poly([(48,36),(62,38),(62,44),(48,44)],dk)
  if kind=='weasel' or kind=='fweasel': s.line([(52,40),(62,34)],base,3)
  for x in (body[0]+4,body[2]-10): s.rect(x,body[3]-4,x+4,body[3]+4,dk)
  s.ellipse(body,base)
  if kind=='skunk': s.rect(body[0]+6,body[1],body[2]-4,body[1]+3,WH)
  if kind=='chip' and key!='choppy':
    for y in (32,36): s.rect(20,y,42,y,(60,45,35))
  if kind=='arma':
    s.ellipse(body,lt(base,.1))
    for x in range(18,50,5): s.rect(x,body[1]+2,x+1,body[3]-4,dk)
  if kind in('hedge','porc'):
    for i in range(14):
      a=math.pi*(0.95-0.85*i/13); x=32+20*math.cos(a); y=40-16*math.sin(a)
      s.line([(32+12*math.cos(a),40-10*math.sin(a)),(x+(4 if kind=='porc' else 2)*math.cos(a),y-(6 if kind=='porc' else 3)*math.sin(a))],dk if i%2 else lt(base,.35),2)
  if kind=='fweasel':
    for x in (20,30,40): s.poly([(x,32),(x+8,24),(x+6,34)],(230,190,120))
  if kind=='flying': s.poly([(18,46),(10,52),(44,52),(48,46)],lt(base,.2))
  hy=body[1]-8 if kind not in('weasel','fweasel','platy') else body[1]-4
  hb=(4,hy,24,hy+18)
  if kind=='panda': s.ellipse(hb,base); s.ellipse((6,hy+6,16,hy+16),WH)
  elif kind=='raccoon': s.ellipse(hb,(200,200,200)); s.rect(8,hy+6,22,hy+9,(50,45,45))
  elif kind=='badger': s.ellipse(hb,WH); s.rect(8,hy+2,22,hy+5,(40,40,40)); s.rect(8,hy+10,22,hy+12,(40,40,40))
  elif kind=='skunk': s.ellipse(hb,base); s.rect(12,hy,14,hy+8,WH)
  else: s.ellipse(hb,base)
  if kind=='rabbit': s.poly([(12,hy+4),(10,hy-14),(16,hy-14),(18,hy+4)],base); s.poly([(18,hy+4),(20,hy-12),(24,hy-10),(22,hy+4)],dk); s.rect(12,hy-10,13,hy,PINK)
  elif kind=='wyvern': s.poly([(14,hy+2),(18,hy-6),(20,hy+2)],dk); s.poly([(8,hy+2),(10,hy-4),(14,hy+2)],dk)
  elif kind not in('arma','platy'): s.poly([(14,hy+2),(16,hy-4),(20,hy+2)],dk)
  else: s.poly([(14,hy+2),(16,hy-1),(19,hy+2)],dk)
  if kind=='platy': s.poly([(6,hy+8),(-2,hy+9),(-2,hy+14),(6,hy+14)],(60,55,55))
  elif kind=='arma': s.poly([(6,hy+8),(0,hy+14),(6,hy+15)],base)
  else: s.rect(4,hy+10,6,hy+12,NOSE)
  s.eye(10,hy+6)
  if kind=='wyvern': 
    for x in range(20,44,5): s.px(x,body[1]+1,(230,200,90))
  return g
# ---------------- 반려동물 장비 ----------------
def gear(id):
  g=G(); s=S(g); dog='puppy' in id or 'canine' in id
  STEEL=(170,175,185); STEELD=(110,115,130); GOLD=(230,190,80)
  th=next((c for k,c in (('peddler',(150,100,60)),('uniform',(60,80,140)),('cloth',(170,130,90)),('rescue',(220,60,50)),('cook',(240,240,235)),('fishing',(90,130,90)),
      ('ludeon',STEEL),('scholastone',(110,60,130)),('worker',(130,110,90)),('visionette',(220,90,120)),('diving',(200,140,60)),('plate',STEEL)) if k in id),(150,120,90))
  if 'sigil' in id and 'feeder' not in id:
    s.ellipse((10,10,54,54),GOLD); s.ellipse((14,14,50,50),(140,40,40) if 'valor' in id else (60,100,60) if 'hunter' in id else (60,80,150))
    if 'valor' in id: s.line([(22,22),(42,42)],STEEL,3); s.line([(42,22),(22,42)],STEEL,3)
    elif 'hunter' in id: s.poly([(32,18),(40,30),(32,46),(24,30)],WH); s.line([(32,20),(32,46)],STEELD,1)
    else: s.ellipse((20,24,32,36),PINK); s.ellipse((32,24,44,36),PINK); s.poly([(21,31),(43,31),(32,44)],PINK)
    s.rect(30,4,34,10,GOLD); return g
  if 'feeder' in id:
    s.rect(30,14,33,58,(140,100,60)); s.poly([(22,14),(42,14),(38,20),(26,20)],(120,80,50))
    s.ellipse((26,4,40,14),(200,160,90)); s.poly([(38,8),(46,6),(40,11)],(230,180,60)); s.eye(30,7)
    s.rect(18,56,46,59,(100,70,45)); return g
  if 'eggshell' in id:
    s.ellipse((14,20,50,58),(250,245,230)); s.poly([(14,36),(20,30),(26,36),(32,28),(38,36),(44,30),(50,36),(50,18),(14,18)],None) if False else None
    for x in range(14,50,6): s.poly([(x,36),(x+3,30),(x+6,36)],(250,245,230))
    s.ellipse((24,40,30,46),(230,200,140)); s.ellipse((36,48,40,52),(230,200,140))
    s.rect(10,38,54,40,None) if False else None
    g.g=[[c if (c is None or y>=30 or (y>=24)) else c for x,c in enumerate(r)] for y,r in enumerate(g.g)]
    for y in range(0,30):
      for x in range(64):
        if g.g[y][x]==(250,245,230) and y<30 and not (y>=30): g.g[y][x]=None
    return g
  if 'aviator' in id:
    s.ellipse((10,16,54,50),(130,85,50)); s.rect(10,34,54,50,None) if False else None
    s.rect(6,36,58,40,(110,70,40)); s.poly([(10,38),(4,56),(14,56),(16,40)],(130,85,50)); s.poly([(54,38),(60,56),(50,56),(48,40)],(130,85,50))
    for x in (18,34): s.ellipse((x,24,x+12,36),(150,150,160)); s.ellipse((x+2,26,x+10,34),(120,190,230)); s.px(x+3,27,WH)
    s.rect(30,28,34,30,(70,60,60)); return g
  ears=not dog
  if 'helm' in id:
    s.ellipse((12,14,52,56),STEEL); s.rect(12,36,52,56,STEEL); s.rect(12,46,52,49,STEELD); s.rect(30,14,33,48,lt(STEEL,.4))
    if ears: s.poly([(14,22),(16,4),(26,16)],STEEL); s.poly([(50,22),(48,4),(38,16)],STEEL)
    else: s.poly([(28,14),(32,2),(36,14)],(200,50,50))
    for x in (18,44): s.rect(x,40,x+2,42,STEELD)
    return g
  if 'hat' in id:
    if 'peddler' in id: s.ellipse((4,36,60,50),th); s.ellipse((16,16,48,44),lt(th,.15)); s.rect(16,36,48,39,(200,60,50))
    elif 'uniform' in id: s.ellipse((14,16,50,42),th); s.rect(14,30,50,40,th); s.poly([(10,38),(34,38),(30,46),(10,44)],(30,30,40)); s.ellipse((28,22,36,30),(230,190,80))
    else: s.poly([(32,6),(52,46),(12,46)],th); s.rect(8,44,56,50,sh(th,.8)); s.ellipse((28,2,36,10),WH)
    if ears: s.poly([(14,40),(12,28),(22,36)],(200,160,120)); s.poly([(50,40),(52,28),(42,36)],(200,160,120))
    return g
  # 의상: 등에 두르는 조끼/튜닉 (위에서 본 모양)
  plate='plate' in id or 'ludeon' in id
  c=th; dkc=sh(c,.72)
  s.poly([(16,10),(48,10),(56,22),(54,54),(10,54),(8,22)],c)
  s.poly([(24,10),(40,10),(36,18),(28,18)],None) if False else None
  s.ellipse((24,4,40,18),None) if False else None
  for y in range(4,18):
    for x in range(64):
      if (x-32)**2/64+(y-6)**2/100<1: g.g[y][x]=None
  s.rect(10,48,54,54,dkc)
  if plate:
    for y in (22,32,42): s.rect(10,y,54,y+1,STEELD)
    s.rect(30,18,33,48,lt(c,.4))
    if 'ludeon' in id: s.poly([(26,26),(38,26),(38,34),(32,40),(26,34)],(200,60,50))
  elif 'diving' in id: s.ellipse((22,22,42,42),(150,150,160)); s.ellipse((25,25,39,39),(120,190,230)); s.px(28,28,WH); s.rect(10,46,54,48,(150,150,160))
  elif 'cook' in id: s.rect(22,24,42,52,(250,250,250)); s.rect(18,24,46,26,(200,60,50))
  elif 'fishing' in id: s.rect(16,26,26,34,dkc); s.rect(38,26,48,34,dkc); s.line([(40,14),(54,4)],(140,100,60),1)
  elif 'scholastone' in id: s.poly([(24,16),(40,16),(32,30)],(230,190,80)); s.rect(28,36,36,46,(240,230,200))
  elif 'rescue' in id: s.rect(28,24,36,44,WH); s.rect(22,30,42,38,WH)
  elif 'visionette' in id: s.poly([(8,20),(56,20),(32,52)],c); s.rect(8,20,56,24,lt(c,.3))
  elif 'uniform' in id: 
    for y in (24,32,40): s.rect(31,y,33,y+2,(230,190,80))
    s.rect(10,18,54,20,(230,190,80))
  elif 'peddler' in id: s.rect(36,28,50,44,(120,80,50)); s.rect(36,28,50,30,(90,60,40))
  else:
    for x in range(14,52,6): s.rect(x,20,x,48,dkc)
  return g
if __name__=="__main__":
  for line in open('pet_ids.txt',encoding='utf8'):
    id,sub,name,cat_=line.rstrip('\n').split('\t')
    f={'개':dog,'고양이':cat,'새':bird,'소형 동물':small}.get(sub,gear)
    f(id).save('pet/'+id)
