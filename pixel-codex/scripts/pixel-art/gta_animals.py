# GTA6 동물 도감 아이콘 (이름 기반 해석)
import sys,math,zlib
sys.path.insert(0,'.')
from px import G,sh,lt
import crimson_pets as P
import crimson_rest as R
from crimson_aquatic import fish, crab
EYE=(25,22,30); WH=(245,242,235); BLK=(40,36,44); GOLD=(232,190,82)
def H(s): return zlib.crc32(s.encode())
def sparkle(g): return R.sparkle(g)
def low(n): return n.lower()

def lizard(c,sec=None,monitor=False):
  g=G(); sec=sec or lt(c,.3); dk=sh(c,.7)
  g.line([(44,40),(56,46),(62,56)],c,4 if monitor else 3)
  for x in (16,40): g.line([(x,40),(x-4,50)],dk,3)
  g.ellipse((12,30,48,44),c)
  if not monitor:
    for x in range(16,46,4): g.poly([(x,32),(x+2,26),(x+4,32)],sec)
    g.ellipse((14,36,22,46),sec)
  else:
    for (x,y) in ((20,34),(28,36),(36,34),(42,38)): g.px(x,y,sec)
  g.ellipse((2,28,20,40),c); g.px(8,32,EYE); return g
def snake(c,bands=None,diamond=None,belly=None):
  g=G(); pts=[(6+k*4,round(34+9*math.sin(k*.7))) for k in range(14)]
  for i,(x,y) in enumerate(pts):
    r=5 if i<10 else max(1,5-(i-9))
    col=c
    if bands: col=bands[(i)%len(bands)]
    g.ellipse((x-r,y-r,x+r,y+r),col)
    if diamond and i%2==1 and i<12: g.poly([(x-2,y),(x,y-3),(x+2,y),(x,y+3)],diamond)
  x,y=pts[0]; g.ellipse((x-7,y-5,x+5,y+5),bands[0] if bands else c); g.px(x-3,y-2,EYE); g.line([(x-7,y+1),(x-11,y+2)],(200,40,50),1)
  if 'rattle' in str(diamond): pass
  return g
def frog(c,sec=None,toad=False):
  g=G(); sec=sec or lt(c,.35); dk=sh(c,.7)
  g.poly([(10,52),(4,58),(18,58)],dk); g.poly([(54,52),(60,58),(46,58)],dk)
  g.ellipse((10,30,54,56),c); g.ellipse((20,42,44,56),sec)
  for x in (16,40): g.ellipse((x,22,x+10,34),c); g.ellipse((x+3,25,x+7,29),(250,220,80) if not toad else (200,160,80)); g.px(x+5,27,EYE)
  if toad: [g.px(x,y,dk) for (x,y) in ((18,38),(26,34),(38,36),(46,40),(30,40))]
  g.line([(20,40),(44,40)],dk,1); return g
def bat():
  g=G(); c=(110,85,70); w=(80,60,55)
  g.poly([(32,26),(4,18),(8,30),(14,28),(18,36),(24,32),(32,40)],w); g.poly([(32,26),(60,18),(56,30),(50,28),(46,36),(40,32),(32,40)],w)
  g.ellipse((24,22,40,44),c); g.poly([(25,24),(26,14),(30,22)],c); g.poly([(39,24),(38,14),(34,22)],c); g.px(29,28,EYE); g.px(35,28,EYE); return g
def monkey(c,face):
  g=G(); dk=sh(c,.75)
  g.line([(44,46),(56,40),(58,28)],c,3); g.ellipse((18,28,46,56),c); g.ellipse((24,34,40,54),face if face!=c else lt(c,.3))
  g.ellipse((16,8,44,34),c); g.ellipse((12,16,20,24),face); g.ellipse((40,16,48,24),face); g.ellipse((20,14,40,32),face)
  g.px(25,20,EYE); g.px(35,20,EYE); g.rect(28,26,32,27,dk); g.rect(20,50,26,58,dk); g.rect(34,50,40,58,dk); return g
def cetacean(c,belly,kind):
  g=G();
  if kind=='sperm':
    g.poly([(50,30),(62,22),(60,32),(62,44)],c); g.rect(2,18,30,44,c); g.ellipse((10,18,56,46),c); g.px(10,36,EYE); return g
  if kind=='humpback':
    g.poly([(50,30),(62,20),(60,32),(62,44)],c); g.ellipse((2,20,56,46),c); g.ellipse((6,34,46,46),belly)
    for y in range(37,46,3): g.line([(8,y),(36,y)],sh(belly,.8),1)
    g.poly([(24,42),(18,58),(30,46)],c); g.px(12,30,EYE); return g
  g.poly([(48,30),(62,22),(58,32),(62,42)],c); g.ellipse((6,22,54,42),c); g.ellipse((8,32,48,42),belly)
  g.poly([(28,24),(36,10),(38,24)],c); g.poly([(6,30),(0,33),(6,35)],c); g.px(12,29,EYE)
  if kind=='orca': g.ellipse((14,26,20,30),WH); g.ellipse((32,34,44,40),WH)
  return g
def manatee():
  g=G(); c=(140,140,135); g.ellipse((40,28,62,42),c); g.ellipse((4,24,52,46),c); g.ellipse((2,28,16,42),lt(c,.2)); g.px(10,31,EYE)
  g.poly([(20,42),(14,52),(24,46)],sh(c,.8)); g.rect(0,52,63,53,(80,150,200)); return g
def tiger():
  g=R.beast((230,140,50),'cat')
  for x in range(20,52,5): g.line([(x,29),(x+2,36)],BLK,1)
  g.rect(5,22,7,23,BLK); return g
def jelly(c,mow=False):
  g=G();
  if mow:
    g.ellipse((14,10,50,30),c); g.ellipse((18,12,44,22),lt(c,.4));
    for x in range(18,48,4): g.line([(x,28),(x+(x%8)-3,60)],(60,90,200),1)
    return g
  for x in range(18,48,5): g.line([(x,30),(x-3,46),(x+2,60)],lt(c,.2),1)
  g.ellipse((10,8,54,38),c); g.rect(10,24,54,38,None);
  for x0 in (20,30,40): g.ellipse((x0-4,14,x0+4,22),sh(c,.8))
  return g
def ray(c,spots=None): return R.ray(c,spots=spots)
def shark(c,belly=WH,hammer=False,spots=None,stripes=None):
  g=fish(c,belly,'shark',None,None)
  if hammer: g.rect(0,24,12,30,c); g.px(1,26,EYE)
  if stripes: [g.line([(x,26),(x+2,34)],sh(c,.7),1) for x in range(20,46,5)]
  if spots: [g.px(x,y,sh(c,.7)) for (x,y) in ((20,28),(30,26),(40,30),(26,34))]
  return g
def unknown(h):
  g=G(); g.fb=1; c=(70,70,84); kinds=['deer','wolf','cat','boar','bear']
  g=R.beast(c,kinds[h%5]); g.fb=1
  q=(250,220,90)
  for (x,y) in ((50,4),(54,2),(58,4),(58,8),(54,10),(54,12)): g.rect(x,y,x+2,y+2,q)
  g.rect(54,16,56,18,q); return g

# ---------- 사냥 동물·포유류·파충류 ----------
def hunt(n):
  L=low(n); uniq='unique' in L
  def done(g):
    if uniq: sparkle(g)
    return g
  if 'alligator' in L or 'caiman' in L or 'crocodile' in L:
    c=(236,226,214) if 'albino' in L else (70,90,60) if 'alligator' in L else (120,130,90) if 'crocodile' in L else (110,120,80)
    if 'swamp' in L: c=(60,80,70)
    return done(R.beast(c,'croc'))
  if 'bear' in L: return done(R.beast((40,36,44),'bear'))
  if 'fox' in L:
    c={'black':(50,46,54),'golden':(230,180,70),'gray':(140,140,150),'white':(240,240,245)}.get(next((k for k in('black','golden','gray','white') if k in L),''),(210,100,40))
    g=R.beast(c,'wolf'); g.ellipse((2,22,8,26),WH if c!=(240,240,245) else (220,220,225)); g.rect(56,36,60,40,WH); return done(g)
  if 'coyote' in L:
    c=(50,46,54) if 'black' in L else (180,180,190) if 'silver' in L else (170,140,100); return done(R.beast(c,'wolf'))
  if 'iguana' in L:
    c=(90,150,220) if 'axanthic' in L else (220,70,40) if 'super red' in L else (90,170,80); return lizard(c)
  if 'monitor' in L: return lizard((80,80,60),(220,200,110),True)
  if 'tortoise' in L: return R.turtle((150,120,80),(170,150,110))
  if 'turtle' in L:
    if 'sea' in L: return R.turtle((100,120,70),(140,160,120))
    if 'softshell' in L: g=G(); g.ellipse((4,16,60,52),(140,130,100)); g.ellipse((26,2,38,18),(140,130,100)); g.px(30,8,EYE); g.px(34,8,EYE); [g.px(x,y,(110,100,80)) for (x,y) in ((20,30),(40,30),(30,40),(24,44),(40,42))]; return g
    if 'snapping' in L: return R.turtle((90,80,60),(110,100,70),(70,64,50))
    return R.turtle((120,90,50),(150,120,80),(220,180,80))
  if 'bullfrog' in L: return frog((110,140,70),(220,220,170))
  if 'tree frog' in L: return frog((90,200,80),(230,240,200))
  if 'leopard frog' in L: return frog((120,170,90),(230,230,200))
  if 'toad' in L: return frog((160,130,90),(220,200,160),True)
  if 'coral snake' in L: return snake(None,bands=[(200,40,40),(240,210,60),(40,36,44),(240,210,60)])
  if 'diamondback' in L or 'rattle' in L: return snake((160,130,90),diamond=(90,70,50))
  if 'corn snake' in L: return snake((220,120,60),diamond=(180,50,40))
  if 'cottonmouth' in L: return snake((70,64,60),diamond=(50,46,44))
  if 'kingsnake' in L: return snake(None,bands=[(40,36,44),(40,36,44),(240,236,220)])
  if 'rabbit' in L:
    g=P.small('forest-rabbit')
    return g
  if 'squirrel' in L: return P.small('chipmunk') if False else P.small('red-squirrel') if 'red' in L else (lambda: (P.SM.__setitem__('gta-gray-squirrel',((150,150,160),'squirrel')), P.small('gta-gray-squirrel'))[1])()
  if 'skunk' in L: return P.small('skunk')
  if 'raccoon' in L:
    if 'albino' in L: P.SM['gta-albino-raccoon']=((236,232,226),'raccoon'); return P.small('gta-albino-raccoon')
    return P.small('raccoon')
  if 'opossum' in L: P.SM['gta-opossum']=((200,200,205),'raccoon'); g=P.small('gta-opossum'); return g
  if 'armadillo' in L: return P.small('armadillo')
  if 'otter' in L: P.SM['gta-otter-'+L]=(((236,232,226) if 'white' in L else (110,80,55)),'weasel'); return P.small('gta-otter-'+L)
  if 'nutria' in L or 'muskrat' in L: P.SM['gta-'+L]=(((130,95,60) if 'nutria' in L else (100,75,55)),'beaver'); return P.small('gta-'+L)
  if 'bobcat' in L: return done(R.beast((50,46,54) if 'black' in L else (190,150,100),'cat'))
  if 'panther' in L: return done(R.beast((40,36,44) if 'black' in L else (200,160,110),'cat'))
  if 'turkey' in L or 'white tom' in L:
    g=G(); c=(240,236,230) if 'white' in L else (110,80,60)
    for k in range(5): a=math.pi*(.15+.7*k/4); g.ellipse((40+16*math.cos(a)-6,30-16*math.sin(a)-10,40+16*math.cos(a)+6,30-16*math.sin(a)+10),sh(c,.8) if k%2 else c)
    g.ellipse((18,24,50,52),c); g.ellipse((10,12,24,28),(120,160,220) if 'white' not in L else (230,220,220)); g.rect(14,22,18,36,(200,60,60)); g.px(14,17,EYE); g.poly([(10,19),(6,21),(10,23)],(220,190,90))
    g.line([(28,52),(28,58)],(200,140,60),2); g.line([(38,52),(38,58)],(200,140,60),2); return done(g)
  if 'goose' in L: return P.bird('x-goose')
  if 'duck' in L:
    if 'mosaic' in L: P.B['gta-mosaic']=((200,170,120),(110,80,50),(180,150,110),(230,190,60),'duck'); return P.bird('x-gta-mosaic')
    P.B['gta-mottled']=((140,100,60),(100,70,45),(170,140,100),(230,190,60),'duck'); return P.bird('x-gta-mottled')
  if 'buck' in L or 'deer' in L:
    c=(240,236,226) if 'piebald' in L else (170,120,75)
    g=R.beast(c,'deer')
    if 'piebald' in L: g.ellipse((26,28,38,36),(170,120,75))
    if 'buck' in L or 'unique' in L: R.antlers(g,6,8,(220,205,170),big=True)
    return done(g)
  if 'boar' in L:
    g=R.beast((130,100,80) if 'spotted' in L else (90,70,60),'boar')
    if 'spotted' in L: [g.ellipse((x,y,x+5,y+4),(60,45,40)) for (x,y) in ((22,30),(34,34),(42,28))]
    return done(g)
  # 포유류
  if 'goat' in L: return R.beast((236,232,224),'goat')
  if 'horse' in L: return R.beast((150,90,50),'horse',(60,40,30))
  if 'tiger' in L: return tiger()
  if 'bat' in L.split(): return bat()
  if 'dolphin' in L: return cetacean((120,130,150) if 'bottlenose' in L else (60,70,100),(220,225,235),'dolphin')
  if 'orca' in L: return cetacean((36,34,44),WH,'orca')
  if 'sperm whale' in L: return cetacean((90,90,100),None,'sperm')
  if 'whale' in L: return cetacean((60,70,90),(200,205,215),'humpback')
  if 'rat' in L.split() or 'mouse' in L:
    P.SM['gta-'+L]=(((120,100,85) if 'rat' in L else (170,165,165)),'chip'); g=P.small('gta-'+L); return g
  if 'chimp' in L: return monkey((50,44,44),(200,170,140))
  if 'macaque' in L: return monkey((180,150,110),(230,160,150))
  if 'capuchin' in L: return monkey((50,44,40),(240,230,210))
  if 'sheep' in L: return R.beast((236,232,220),'sheep')
  if 'cattle' in L: return R.beast((245,242,236),'cow',(40,36,44))
  if 'pig' in L: return R.beast((240,190,180),'pig')
  if 'manatee' in L: return manatee()
  return None

# ---------- 개·고양이 ----------
DOG={'pit bull':((150,120,100),(240,236,226),'pointy',.85,'bull'),'foxhound':((210,150,90),(245,240,230),'floppy',1.0,'tri'),'australian':((130,130,145),(240,236,226),'floppy',.95,'patch'),
 'malinois':((200,150,90),(60,50,46),'pointy',1.0,'saddle'),'border collie':((40,36,44),(245,242,236),'floppy',.9,'patch'),'boxer':((200,140,80),(245,240,230),'floppy',.95,'bull'),
 'catahoula':((150,150,165),(60,56,60),'floppy',1.0,'spots'),'chihuahua':((230,200,150),None,'pointy',.65,''),'doberman':((40,36,44),(190,120,60),'pointy',1.0,'saddle'),
 'french bulldog':((210,190,160),(245,240,230),'pointy',.75,'bull'),'german shepherd':((190,130,70),(50,42,40),'pointy',1.0,'saddle'),'gloriana':((180,140,100),None,'floppy',.9,''),
 'labrador':((236,200,130),None,'floppy',1.0,''),'maltese':((245,242,236),None,'floppy',.7,''),'rottweiler':((40,36,44),(170,100,50),'floppy',1.0,'saddle'),
 'poodle':((240,236,228),None,'floppy',.95,''),'yorkshire':((90,100,120),(200,150,90),'floppy',.65,'saddle')}
CAT={'american shorthair':'grey-tabby','balinese':'white-cream','bengal':'orange-spot','blotched tabby':'brown-tabby','bombay':'black','bullworth longhair':'grey-long',
 'calico':'white-patch','chocolate longhair':'dark-brown-long','cream longhair':'light-long','ginger longhair':'orange-long','ginger tabby':'orange-tabby','mackerel tabby':'grey-tabby',
 'persian':'white-long','ragdoll':'white-long','red tabby':'orange-tabby','russian blue':'grey','striped tabby':'brown-tabby'}
def catdog(n):
  L=low(n)
  for k,v in DOG.items():
    if k in L: P.DOGS['gta-'+k.replace(' ','-')]=v; return P.dog('gta-'+k.replace(' ','-'))
  for k,v in CAT.items():
    if k in L:
      g=P.cat('pet-'+v+('-longhaired-cat' if 'long' in v else '-shorthaired-cat'))
      if 'tabby' in v:
        for x in range(22,48,6): g.line([(x,30),(x+2,38)],sh((150,150,160) if 'grey' in v else (200,120,60),.6),1)
      if v=='orange-spot': [g.px(x,y,(110,70,40)) for (x,y) in ((24,34),(30,32),(36,36),(42,33),(28,40))]
      if v=='white-patch': g.ellipse((26,30,34,36),(226,140,60)); g.ellipse((36,34,44,40),(48,44,52))
      if 'siamese' in v or k in('balinese','ragdoll'): g.rect(4,20,10,24,(120,100,90))
      return g
  return None

# ---------- 조류 ----------
BIRD={ # body, wing, head, beak, kind
 'anhinga':((40,40,48),(220,220,220),(60,55,55),(220,180,80),'wader'),'barn owl':((240,220,190),(200,160,110),(250,245,235),(230,200,170),'owl'),'crow':((40,40,52),(30,30,40),(40,40,52),(50,50,55),'song'),
 'flamingo':((250,140,160),(240,90,120),(250,150,170),(40,36,40),'wader'),'goldfinch':((250,220,40),(40,40,40),(250,220,40),(240,180,120),'song'),'pekin':((250,250,245),(235,235,230),(250,250,245),(245,170,60),'duck'),
 'robin':((200,100,60),(90,90,100),(60,60,70),(240,200,60),'song'),'white ibis':((250,250,250),(235,235,235),(250,250,250),(240,120,90),'wader'),'white pelican':((250,250,250),(40,40,40),(250,250,250),(250,180,70),'wader'),
 'bald eagle':((90,60,40),(70,45,30),(250,250,250),(250,200,50),'raptor'),'chickadee':((200,200,190),(140,140,150),(40,40,40),(40,40,40),'song'),'black vulture':((40,40,44),(30,30,34),(80,80,85),(200,200,190),'raptor'),
 'blue jay':((90,140,210),(40,90,180),(110,160,220),(40,40,40),'song'),'blue-and-yellow':((250,200,40),(40,120,210),(60,140,220),(40,40,40),'parrot'),'tern':((240,240,245),(200,205,215),(40,40,44),(220,60,50),'wader'),
 'loon':((40,44,48),(240,240,240),(30,60,50),(40,40,40),'duck'),'caracara':((60,50,44),(40,36,30),(240,230,210),(230,120,60),'raptor'),'cubalaya':((240,236,226),(200,140,60),(220,60,40),(230,190,60),'round'),
 'cormorant':((40,40,44),(60,60,60),(40,40,44),(240,150,60),'wader'),'brown pelican':((150,140,130),(110,100,95),(250,240,200),(220,170,90),'wader'),'horned owl':((140,110,80),(90,70,50),(200,170,130),(60,60,60),'owl'),
 'glossy ibis':((100,50,60),(60,90,80),(100,50,60),(120,100,80),'wader'),'golden eagle':((110,80,50),(80,55,35),(200,160,80),(240,200,60),'raptor'),'great blue heron':((130,150,170),(100,120,140),(240,240,245),(240,200,60),'wader'),
 'great egret':((250,250,250),(240,240,240),(250,250,250),(250,200,40),'wader'),'herring gull':((250,250,250),(170,180,195),(250,250,250),(250,210,60),'wader'),'house finch':((180,130,100),(130,100,80),(220,60,60),(200,190,170),'song'),
 'house sparrow':((170,130,90),(120,90,60),(140,140,140),(60,60,60),'song'),'peacock':((40,90,190),(40,150,110),(40,90,200),(220,210,180),'round'),'killdeer':((160,130,100),(120,95,70),(250,250,250),(30,30,30),'wader'),
 'laughing gull':((250,250,250),(110,115,125),(40,40,44),(200,40,40),'wader'),'leghorn':((250,250,245),(240,240,235),(250,250,245),(240,200,60),'round'),'frigatebird':((40,40,44),(30,30,34),(40,40,44),(150,150,150),'raptor'),
 'monk parakeet':((120,200,90),(70,150,70),(200,210,200),(240,200,140),'parrot'),'new world oriole':((250,170,40),(40,40,40),(40,40,40),(100,100,110),'song'),'cardinal':((220,40,40),(180,30,30),(220,40,40),(240,140,60),'song'),
 'gannet':((250,250,250),(40,40,40),(250,230,170),(170,180,190),'wader'),'mockingbird':((170,170,170),(110,110,115),(170,170,170),(40,40,40),'song'),'orchard oriole':((160,60,40),(40,40,40),(40,40,40),(100,100,110),'song'),
 'peregrine':((140,150,170),(80,90,110),(50,50,60),(240,200,60),'raptor'),'gallinule':((90,60,170),(60,140,110),(90,60,170),(220,60,50),'wader'),'red-bellied':((230,220,210),(80,80,80),(220,50,50),(60,60,60),'song'),
 'red-cockaded':((60,60,60),(240,240,240),(40,40,40),(60,60,60),'song'),'red-crowned':((90,190,80),(50,130,60),(220,50,50),(240,220,180),'parrot'),'red-shouldered':((170,110,70),(110,80,60),(160,110,70),(240,200,60),'raptor'),
 'red-tailed':((200,160,120),(120,80,55),(130,90,60),(240,200,60),'raptor'),'rock pigeon':((150,150,170),(110,110,130),(120,130,160),(200,170,150),'song'),'spoonbill':((250,170,190),(230,100,130),(250,240,230),(200,180,140),'wader'),
 'sanderling':((240,240,240),(170,170,175),(220,220,220),(40,40,40),'wader'),'scarlet macaw':((220,40,40),(40,120,220),(220,40,40),(240,240,230),'parrot'),'scrub jay':((90,140,210),(70,110,180),(90,140,210),(40,40,40),'song'),
 'spot-breasted':((250,160,40),(40,40,40),(250,160,40),(100,100,110),'song'),'spotted sandpiper':((150,130,110),(110,95,80),(240,236,226),(230,170,90),'wader'),'tricolored':((90,100,140),(70,80,120),(90,100,140),(240,200,80),'wader'),
 'trumpeter swan':((250,250,250),(240,240,240),(250,250,250),(40,40,40),'duck'),'turkey vulture':((60,50,48),(40,36,34),(200,60,60),(240,230,210),'raptor'),'osprey':((80,60,50),(60,45,40),(250,250,250),(40,40,40),'raptor'),
 'whooping':((250,250,250),(240,240,240),(220,40,40),(200,180,90),'wader'),'wood stork':((250,250,250),(40,40,40),(100,100,100),(130,120,100),'wader'),'cockatoo':((250,250,250),(240,240,235),(250,250,250),(60,60,60),'parrot'),
 'goldfinch':((250,220,40),(40,40,40),(250,220,40),(240,180,120),'song')}
def bird(n):
  L=low(n)
  for k in sorted(BIRD,key=len,reverse=True):
    if k in L:
      key='gta-'+k.replace(' ','-'); P.B[key]=BIRD[k]; g=P.bird('x-'+key)
      if k=='cockatoo': g.poly([(12,10),(10,0),(18,8),(20,2),(22,10)],(250,210,60))
      if k=='cardinal': g.poly([(14,8),(20,0),(22,10)],(220,40,40))
      if k=='peacock': [g.ellipse((x-3,y-3,x+3,y+3),(60,170,120)) or g.px(x,y,(40,60,160)) for (x,y) in ((46,20),(54,28),(58,38),(40,14))]
      if k in('spoonbill',): g.rect(0,28,4,32,BIRD[k][3])
      return g
  return None

# ---------- 물고기·수생 ----------
FISH={'american eel':((90,90,60),None,'eel',None),'spadefish':((200,200,200),None,'deep','vbars',(40,40,44)),'spanish mackerel':((90,130,160),(230,235,240),'slim','spots',(230,200,60)),
 'tarpon':((190,200,215),None,'long',None),'thread herring':((170,190,210),None,'slim','line',(230,200,60)),'black drum':((70,70,76),None,'deep','vbars',(40,40,44)),'black grouper':((70,70,70),None,'norm','spots',(110,100,90)),
 'bluegill':((90,110,120),(240,170,80),'deep','vbars',(60,80,100)),'bluestriped':((240,210,70),None,'norm','hstripes',(60,120,220)),'candy fish':((240,120,180),None,'norm','hstripes',(250,250,250)),
 'channel catfish':((110,120,130),None,'long','whisker'),'cobia':((80,70,60),None,'long','hstripes',(230,220,200)),'common snook':((190,190,150),None,'long','line',(40,40,40)),
 'barracuda':((160,170,180),None,'long','vbars',(80,90,100)),'amberjack':((170,170,160),None,'norm','line',(230,190,60)),'green moray':((80,130,60),None,'eel',None),'hogfish':((240,190,170),None,'deep',None),
 'chubsucker':((180,160,110),None,'slim','line'),'largemouth':((100,140,70),(230,230,190),'norm','hstripes',(50,70,40)),'gar':((150,150,110),None,'long','spots'),'porgy':((200,190,170),None,'deep',None),
 'mahi':((80,170,90),(240,220,70),'deep','spots',(60,120,200)),'red snapper':((230,90,90),None,'norm',None),'permit':((190,200,210),None,'deep',None),'lionfish':((240,230,220),None,'deep','vbars',(200,60,40)),
 'redbreast':((110,130,90),(240,120,60),'deep','spots'),'pickerel':((120,140,80),None,'long','vbars',(70,80,50)),'rock sea bass':((140,120,100),None,'norm','spots'),'salt fish':((180,190,200),None,'norm',None),
 'spotted moray':((230,220,180),None,'eel','spots'),'parrotfish':((60,170,140),(240,120,140),'deep','spots',(240,180,60)),'striped bass':((180,190,200),None,'norm','hstripes',(60,60,70)),
 'tiger grouper':((150,120,90),None,'norm','vbars',(80,60,45)),'yellowfin':((60,80,130),(220,225,235),'norm','line',(240,210,50)),'yellowtail snapper':((220,200,190),None,'norm','line',(240,210,60)),
 'bluefin':((50,70,120),(220,225,235),'norm',None),'goliath grouper':((140,130,100),None,'deep','spots',(90,80,60)),'sailfish':((50,80,140),(230,235,240),'sail','vbars',(120,160,220)),
 'swordfish':((70,80,110),(220,225,235),'bill',None),'koi':((250,250,245),None,'norm','spots',(240,100,40)),'damselfish':((60,90,200),None,'deep',None,None,(250,220,50))}
def fishy(n):
  L=low(n)
  for k in sorted(FISH,key=len,reverse=True):
    if k in L:
      v=FISH[k]; c,belly,shape,pat=v[:4]; pc=v[4] if len(v)>4 else None; fin=v[5] if len(v)>5 else None
      return fish(c,belly,shape,pat,pc,fin)
  if 'stingray' in L: return ray((130,110,90))
  if 'manta' in L: return ray((40,44,56))
  if 'eagle ray' in L: return ray((50,60,80),(240,240,240))
  if 'hammerhead' in L: return shark((130,140,150),hammer=True)
  if 'tiger shark' in L: return shark((130,135,120),stripes=True)
  if 'nurse shark' in L: return shark((170,140,100))
  if 'blacktip' in L: g=shark((140,150,160)); return g
  if 'bull shark' in L: return shark((120,125,130))
  if 'land crab' in L: return crab((80,120,200))
  if 'stone crab' in L: return crab((200,90,60),True)
  if 'jellyfish' in L: return jelly((180,200,240))
  if "man o' war" in L or 'man o war' in L: return jelly((160,120,230),True)
  return None

def snap(n,base):
  src=animal(base) or unknown(H(n))
  g=G(); g.rect(2,8,61,55,(60,66,80)); g.rect(5,11,58,52,(170,200,220))
  im=R.shrink(src,42); w,h=im.size; R.paste(g,im,32-w//2,32-h//2)
  W=(250,250,250)
  for (x,y,dx,dy) in ((8,14,1,1),(55,14,-1,1),(8,49,1,-1),(55,49,-1,-1)): g.rect(min(x,x+6*dx),y,max(x,x+6*dx),y,W); g.rect(x,min(y,y+6*dy),x,max(y,y+6*dy),W)
  g.rect(50,2,58,8,(60,66,80)); g.ellipse((52,3,56,7),(220,60,60)); return g
DECK={'gland':((140,200,90),'drop'),'venom':((120,200,80),'drop'),'fur':((240,240,240),'fur'),'feather':((240,240,240),'feather'),'meat':((200,80,80),'meat'),'venison':((200,80,80),'meat'),
 'shell':((150,120,80),'shell'),'skin':((90,110,70),'scale'),'pelt':((170,120,80),'fur'),'gene':((120,160,230),'helix')}
def deck(n):
  L=low(n)
  if 'snapmatic' in L: return snap(n,n.replace('Snapmatic ','Unique '))
  g=G(); g.rect(10,4,54,60,(240,236,226)); g.rect(13,7,51,57,(70,90,60)); g.rect(15,9,49,55,(90,110,75))
  icons=[v for k,v in DECK.items() if k in L][:2] or [((200,200,200),'drop')]
  for i,(c,ic) in enumerate(icons):
    cx,cy=(32,32) if len(icons)==1 else (32,22+i*20)
    if ic=='drop': g.poly([(cx,cy-8),(cx+6,cy+2),(cx,cy+7),(cx-6,cy+2)],c); g.ellipse((cx-6,cy-2,cx+6,cy+8),c)
    elif ic=='fur': [g.line([(cx-8+k*4,cy+6),(cx-6+k*4,cy-6)],c,2) for k in range(5)]
    elif ic=='feather': g.line([(cx-6,cy+8),(cx+6,cy-8)],sh(c,.8),1); g.ellipse((cx-5,cy-9,cx+7,cy+5),c)
    elif ic=='meat': g.ellipse((cx-9,cy-6,cx+5,cy+6),c); g.rect(cx+4,cy-1,cx+10,cy+1,(240,236,226)); g.ellipse((cx+8,cy-3,cx+12,cy+3),(240,236,226))
    elif ic=='shell': g.ellipse((cx-9,cy-6,cx+9,cy+7),c); g.line([(cx,cy-6),(cx,cy+7)],sh(c,.7),1); g.line([(cx-9,cy),(cx+9,cy)],sh(c,.7),1)
    elif ic=='scale': [g.ellipse((cx-8+k%3*6,cy-6+k//3*6,cx-2+k%3*6,cy+k//3*6),c if k%2 else lt(c,.3)) for k in range(6)]
    elif ic=='helix': [g.px(cx+round(5*math.sin(t/2)),cy-8+t,c) or g.px(cx-round(5*math.sin(t/2)),cy-8+t,(240,120,120)) for t in range(17)]
  g.rect(14,8,18,12,(230,190,80)); return g

def animal(n):
  return hunt(n) or catdog(n) or bird(n) or fishy(n)
def draw(id,cat,name):
  if cat=='gta6-animal-other': return unknown(H(id))
  if cat=='gta6-snapmatic-animals': return snap(name,name.replace('Snapmatic ','Unique '))
  if cat=='gta6-bret-target-decks': return deck(name)
  f={'gta6-animal-cats-dogs':catdog,'gta6-animal-birds':bird,'gta6-animal-fishing':fishy,'gta6-animal-aquatic':fishy}.get(cat,hunt)
  return f(name) or unknown(H(id))
if __name__=="__main__":
  import os
  os.makedirs('gta/an',exist_ok=True); miss=[]
  for line in open('gta/ids.tsv',encoding='utf8'):
    id,cat,sub,name,desc=line.rstrip('\n').split('\t')
    if not (cat.startswith('gta6-animal') or cat in('gta6-snapmatic-animals','gta6-bret-target-decks')): continue
    g=draw(id,cat,name)
    if cat.startswith('gta6-animal') and cat!='gta6-animal-other' and g.__dict__.get('fb'): miss.append(name)
    g.save('gta/an/'+id)
  print('FALLBACK',miss)
