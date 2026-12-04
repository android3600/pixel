import sys,math
sys.path.insert(0,'.')
from px import G,sh,lt
WH=(245,242,235); EYE=(25,22,30); LEAF=(80,160,70); LEAFD=(50,115,55); STEM=(70,130,60); BRN=(140,95,55); BRND=(100,65,40)
def stem_leaves(g,x=32,top=20,bot=60,lc=LEAF):
  g.line([(x,bot),(x,top)],STEM,3)
  for i,y in enumerate(range(bot-8,top+6,-12)):
    d=1 if i%2 else -1; g.poly([(x,y),(x+d*5,y-7),(x+d*14,y-8),(x+d*8,y+1)],lc)
def petals(g,cx,cy,r,n,c,ctr,pr=4):
  for k in range(n):
    a=2*math.pi*k/n; x=cx+r*math.cos(a); y=cy+r*math.sin(a); g.ellipse((x-pr,y-pr,x+pr,y+pr),c)
  g.ellipse((cx-pr+1,cy-pr+1,cx+pr-1,cy+pr-1),ctr)
def flower(c,kind='daisy',ctr=(240,200,60),n=1,lc=LEAF):
  g=G()
  if kind=='spike':
    for x,top in ((24,10),(32,6),(40,12))[:3 if n>1 else 1] if n>1 else ((32,6),):
      g.line([(32,60),(x,top+16)],STEM,2)
      for y in range(top,top+18,3): g.ellipse((x-3,y,x+3,y+3),c); g.px(x-1,y+1,lt(c,.4))
    g.poly([(32,58),(20,46),(30,50)],lc); g.poly([(32,58),(44,46),(34,50)],lc); return g
  if kind=='needle':
    for x in (24,32,40):
      g.line([(x,60),(x+(x-32)//3,10)],STEM,2)
      for y in range(14,56,4): g.line([(x+(x-32)*(60-y)//150-3,y+2),(x+(x-32)*(60-y)//150,y)],LEAFD,1); g.line([(x+(x-32)*(60-y)//150+3,y+2),(x+(x-32)*(60-y)//150,y)],LEAFD,1)
      g.ellipse((x+(x-32)//3-2,8,x+(x-32)//3+2,14),c)
    return g
  if kind=='bells':
    g.poly([(26,60),(14,24),(26,30)],lc); g.poly([(38,60),(50,22),(40,30)],lc)
    g.line([(32,60),(32,14),(42,10)],STEM,1)
    for y in range(16,46,7): g.ellipse((33,y,39,y+6),WH); g.px(34,y+6,WH); g.px(38,y+6,WH)
    return g
  stem_leaves(g,32,24,60,lc)
  if kind=='daisy': petals(g,32,18,8,8,c,ctr,4)
  elif kind=='small':
    for (x,y) in ((22,20),(42,18),(32,12)): petals(g,x,y,4,5,c,ctr,2)
    g.line([(32,24),(22,20)],STEM,1); g.line([(32,24),(42,18)],STEM,1)
  elif kind=='cup':
    g.ellipse((18,6,46,30),c); g.ellipse((22,8,42,26),lt(c,.25)); g.ellipse((27,12,37,22),c); g.ellipse((30,15,34,19),ctr)
  elif kind=='pansy':
    g.ellipse((18,6,32,20),c); g.ellipse((32,6,46,20),c); g.ellipse((20,14,44,32),ctr); g.ellipse((28,18,36,24),(40,30,60)); g.px(32,17,(240,210,60))
  elif kind=='orchid':
    for a in range(5):
      t=2*math.pi*a/5-math.pi/2; g.ellipse((32+9*math.cos(t)-5,18+9*math.sin(t)-5,32+9*math.cos(t)+5,18+9*math.sin(t)+5),c)
    g.ellipse((28,16,36,26),ctr)
  elif kind=='marigold':
    for r,cc in ((12,c),(8,lt(c,.2)),(4,sh(c,.8))): g.ellipse((32-r,18-r,32+r,18+r),cc)
    for k in range(12): a=2*math.pi*k/12; g.px(int(32+10*math.cos(a)),int(18+10*math.sin(a)),sh(c,.75))
  elif kind=='cluster':
    for (x,y) in ((24,16),(32,10),(40,16),(28,22),(36,22),(32,16)): g.ellipse((x-4,y-4,x+4,y+4),c); g.px(x,y,ctr)
  elif kind=='green': 
    for (x,y) in ((24,16),(40,16),(32,10)): petals(g,x,y,4,5,c,ctr,3)
  elif kind=='snap':
    for y in range(6,30,6): g.ellipse((26,y,38,y+7),c); g.ellipse((29,y+2,35,y+5),ctr)
  elif kind=='pea':
    g.line([(32,24),(48,8)],STEM,1)
    for (x,y) in ((24,14),(36,12),(44,6),(30,20)): g.poly([(x,y),(x+6,y-3),(x+5,y+4)],c); g.px(x+2,y,ctr)
  elif kind=='shrub':
    g.ellipse((10,10,54,44),LEAFD); g.ellipse((14,12,50,38),lc)
    for (x,y) in ((20,18),(30,14),(42,20),(26,28),(38,30),(46,26)): g.rect(x,y,x+2,y+3,c)
  return g
def croton(c1,c2):
  g=G(); g.line([(32,60),(32,30)],BRN,2)
  for a,(dx,dy) in enumerate(((-18,-6),(18,-10),(-10,-24),(12,-26),(0,-30))):
    x0,y0=32,40; g.poly([(x0,y0),(x0+dx-4,y0+dy),(x0+dx+2,y0+dy-6),(x0+dx//2+4,y0+dy//2)],c1 if a%2 else c2)
    g.line([(x0,y0),(x0+dx,y0+dy-2)],(240,210,60),1)
  return g
def root(c,branch=True,hair=True,leaf=True):
  g=G()
  if leaf:
    for d in (-1,0,1): g.line([(32,20),(32+d*12,4)],STEM,1); g.poly([(32+d*12,4),(32+d*12-4,10),(32+d*12+4,10)],LEAF)
    g.ellipse((28,0,34,6),(220,50,50)) if branch else None
  g.ellipse((24,18,40,40),c); g.poly([(26,34),(38,34),(34,52),(30,52)],c)
  if branch: g.line([(28,40),(18,58)],c,3); g.line([(36,40),(46,58)],c,3); g.line([(26,30),(14,40)],c,2); g.line([(38,30),(50,38)],c,2)
  if hair:
    for (x,y) in ((16,50),(48,52),(12,42),(52,40),(32,58)): g.line([(x,y),(x+2,y+5)],sh(c,.7),1)
  for y in range(22,38,4): g.rect(27,y,37,y,sh(c,.8))
  return g
def horn(c,length):
  g=G(); pts=[]
  for i in range(length):
    t=i/(length-1); pts.append((14+40*t, 52-30*math.sin(t*2.4)))
  for i,(x,y) in enumerate(pts):
    r=7-5*i/len(pts); g.ellipse((x-r,y-r,x+r,y+r),c if i%6>1 else sh(c,.8))
  return g
def gall():
  g=G(); g.ellipse((14,18,50,56),(90,110,50)); g.ellipse((18,22,40,44),(120,140,70)); g.poly([(28,20),(30,6),(36,6),(36,20)],(150,90,80)); g.px(22,28,(200,210,160)); return g
def mush(kind):
  g=G()
  if kind=='coral':
    c=(240,150,110)
    def br(x,y,a,l,w):
      if l<4: g.ellipse((x-2,y-2,x+2,y+2),lt(c,.3)); return
      x2=x+l*math.cos(a); y2=y-l*math.sin(a); g.line([(x,y),(x2,y2)],c,w); br(x2,y2,a+.45,l*.7,max(1,w-1)); br(x2,y2,a-.45,l*.7,max(1,w-1))
    br(32,60,math.pi/2,18,4); return g
  if kind=='oak':
    g.rect(6,4,24,60,BRND); g.rect(8,4,10,60,BRN)
    for y in (12,30,46): g.ellipse((14,y,46,y+12),(170,120,70)); g.ellipse((18,y+2,36,y+7),(200,150,90))
    return g
  g.rect(26,24,38,58,(240,230,210)); g.rect(26,24,28,58,(220,205,180)); g.ellipse((14,8,50,32),(150,100,60)); g.rect(14,24,50,28,(150,100,60)); g.rect(14,28,50,30,(110,70,40))
  g.px(22,14,(190,140,90)); g.px(36,12,(190,140,90)); g.px(42,18,(190,140,90)); return g
def ore(rock,vein,gem=False,spark=0):
  g=G(); g.poly([(8,52),(12,26),(26,12),(44,14),(56,30),(58,52)],rock); g.poly([(12,28),(26,14),(36,16),(22,30)],lt(rock,.2)); g.rect(8,52,58,56,sh(rock,.7))
  if gem:
    for (x,y,h) in ((24,48,22),(34,48,28),(44,48,18)):
      g.poly([(x-5,y),(x-5,y-h+6),(x,y-h),(x+5,y-h+6),(x+5,y)],vein); g.poly([(x-5,y),(x-5,y-h+6),(x,y-h),(x,y)],lt(vein,.35))
  else:
    for (x,y) in ((20,34),(32,26),(42,38),(28,44),(48,28),(36,40)): g.poly([(x-3,y),(x,y-3),(x+4,y),(x,y+3)],vein); g.px(x,y-1,lt(vein,.5))
  for i in range(spark):
    x,y=((52,10),(10,16),(54,44))[i]; g.rect(x,y-2,x,y+2,WH); g.rect(x-2,y,x+2,y,WH)
  return g
def stalactite():
  g=G(); g.rect(6,4,58,10,(140,135,130))
  for x,l in ((14,30),(28,52),(42,38),(52,20)): g.poly([(x-5,10),(x+5,10),(x,10+l)],(210,200,185)); g.line([(x-2,12),(x,8+l)],WH,1)
  return g
def mercury():
  g=G(); g.rect(24,6,40,12,(150,110,70)); g.poly([(26,12),(38,12),(38,22),(50,40),(46,58),(18,58),(14,40),(26,22)],(200,225,235)); g.ellipse((16,36,48,58),(190,195,205)); g.ellipse((20,38,30,44),WH)
  return g
def meat(kind):
  g=G()
  if kind in('bird','lean-bird'):
    c=(230,170,140) if kind=='lean-bird' else (220,140,120)
    g.ellipse((10,8,42,40),c); g.ellipse((14,10,28,22),lt(c,.3)); g.line([(34,34),(50,52)],(245,235,220),5); g.ellipse((46,48,56,58),(245,235,220)); g.ellipse((50,44,60,54),(245,235,220)); return g
  if kind=='fish':
    g.poly([(6,40),(20,20),(52,16),(60,26),(52,44),(16,50)],(240,160,120))
    for x in range(16,56,7): g.line([(x,22),(x-4,46)],(250,210,190),1)
    g.poly([(6,40),(20,20),(22,24),(10,40)],(200,200,210)); return g
  c={'tough':(150,50,50),'lean':(200,70,70),'fine':(210,80,80),'tender':(230,110,110),'marbled':(200,70,80)}[kind]
  g.poly([(8,36),(12,18),(30,10),(52,14),(58,32),(48,50),(20,54)],c); g.poly([(8,36),(12,18),(16,20),(13,36),(22,50),(20,54)],(250,235,215))
  g.ellipse((44,22,54,32),(245,240,230)); g.ellipse((46,24,52,30),(225,215,200))
  if kind=='marbled':
    for (x,y,l) in ((22,22,8),(28,32,10),(20,40,8),(36,40,8),(34,18,6)): g.line([(x,y),(x+l,y+2)],(250,225,220),1)
  if kind=='fine': g.line([(20,24),(40,20)],(250,225,220),1)
  if kind=='tough': g.line([(18,26),(40,38)],sh(c,.7),2)
  return g
def timber(q):
  g=G(); wc=[(150,100,60),(170,115,65),(190,135,80)][q]
  for (x,y) in ((8,34),(28,34),(18,16)): 
    g.rect(x+10,y,x+40,y+18,wc); g.ellipse((x,y,x+20,y+18),lt(wc,.35)); g.ellipse((x+5,y+5,x+15,y+13),lt(wc,.15)); g.px(x+10,y+9,BRND)
    g.rect(x+12,y+4,x+40,y+4,sh(wc,.8))
  if q==2: g.rect(54,6,54,12,WH); g.rect(51,9,57,9,WH)
  if q>=1: g.line([(4,30),(60,30)],(200,170,90),1)
  return g
def grain(kind):
  g=G()
  if kind=='corn':
    g.poly([(32,6),(42,14),(42,50),(32,58),(22,50),(22,14)],(240,200,60))
    for y in range(10,54,4):
      for x in range(24,42,4): g.rect(x,y,x+2,y+2,(250,220,100))
    g.poly([(22,58),(14,20),(28,40)],LEAF); g.poly([(42,58),(50,20),(36,40)],LEAFD); return g
  if kind in('beans','lentils','peas'):
    c={'beans':(150,60,50),'lentils':(210,130,70),'peas':(120,190,80)}[kind]
    g.poly([(8,40),(20,28),(50,22),(58,28),(48,40),(16,48)],(120,180,70)) if kind=='peas' else g.ellipse((6,36,58,58),(190,160,110))
    pts=((18,36),(28,32),(38,30),(48,28)) if kind=='peas' else ((16,40),(26,38),(36,40),(46,42),(22,46),(32,46),(42,48),(28,42),(38,44))
    r=5 if kind!='lentils' else 4
    for (x,y) in pts: g.ellipse((x-r,y-r+(0 if kind=='peas' else -4),x+r,y+r-(0 if kind!='beans' else 1)),c); g.px(x-1,y-2,lt(c,.4))
    return g
  c={'wheat':(230,190,90),'barley':(220,200,120),'oats':(225,210,150),'buckwheat':(245,240,235),'amaranth':(190,50,80)}[kind]
  for x,top in ((22,10),(32,6),(42,12)):
    g.line([(32,60),(x,top+20)],(200,170,90),1)
    if kind=='oats':
      for y in range(top,top+22,5): g.line([(x,y),(x+4,y+4)],(200,170,90),1); g.ellipse((x+3,y+3,x+7,y+8),c)
    elif kind=='amaranth': g.poly([(x-4,top+20),(x,top-2),(x+4,top+20)],c); g.px(x,top+6,lt(c,.4))
    elif kind=='buckwheat':
      for (dx,dy) in ((-3,0),(3,2),(0,-4),(-2,6),(3,8)): g.ellipse((x+dx-2,top+dy+6,x+dx+2,top+dy+10),c)
    else:
      for y in range(top,top+20,4): g.ellipse((x-4,y,x,y+5),c); g.ellipse((x,y+1,x+4,y+6),sh(c,.85))
      if kind=='barley':
        for y in range(top,top+20,4): g.line([(x-2,y),(x-6,y-8)],c,1); g.line([(x+2,y),(x+6,y-8)],c,1)
  return g
def bulb(c,leafc=LEAF,shape='round',sprout=True,stripes=None):
  g=G()
  if sprout:
    for d in (-1,0,1): g.line([(32,22),(32+d*8,2)],leafc,2)
  if shape=='round': g.ellipse((14,18,50,54),c); g.poly([(28,52),(36,52),(32,60)],c)
  elif shape=='onion': g.ellipse((14,22,50,56),c); g.poly([(26,24),(32,10),(38,24)],c)
  elif shape=='cone': g.poly([(18,18),(46,18),(34,60),(30,60)],c)
  elif shape=='long': g.poly([(10,48),(18,30),(44,16),(56,20),(50,32),(24,50)],c)
  g.ellipse((20,24,28,32),lt(c,.35)) if shape!='cone' else None
  if stripes:
    for y in range(26,50,6): g.line([(20,y),(28,y)],stripes,1) if shape=='cone' else g.line([(24,y),(40,y)],stripes,1)
  return g
def round_fruit(c,shape='round',leaf=True,top=None,dots=None,rib=False):
  g=G()
  if shape=='round': g.ellipse((10,14,54,58),c)
  elif shape=='pear': g.ellipse((12,26,52,60),c); g.ellipse((20,10,44,40),c)
  elif shape=='drop': g.ellipse((12,22,52,60),c); g.poly([(22,26),(32,6),(42,26)],c)
  elif shape=='oval': g.ellipse((8,18,56,54),c)
  elif shape=='pod': g.ellipse((16,8,48,60),c)
  if rib:
    for x in (20,32,44): g.line([(x,18 if shape!='pod' else 12),(x,54 if shape!='pod' else 56)],sh(c,.82),1)
  g.ellipse((18,22,26,30),lt(c,.4)) if shape!='pod' else g.ellipse((22,14,28,22),lt(c,.4))
  if dots:
    for (x,y) in ((24,36),(36,30),(42,44),(30,48),(20,46),(40,22)): g.px(x,y,dots); g.px(x+1,y,dots)
  if top=='crown': g.poly([(26,16),(28,6),(32,12),(36,6),(38,16)],sh(c,.75))
  elif top=='star': g.poly([(22,14),(32,10),(42,14),(36,18),(32,22),(28,18)],LEAFD)
  elif leaf: g.line([(32,16),(32,6)],BRND,2); g.poly([(33,10),(46,4),(42,12)],LEAF)
  return g
def berries(c,shape='cluster'):
  g=G()
  if shape=='grape':
    g.line([(32,4),(32,12)],BRND,2); g.poly([(33,8),(48,4),(44,14)],LEAF)
    for row,n in enumerate((5,4,3,2,1)):
      for i in range(n): x=32-(n-1)*4.5+i*9; y=16+row*8; g.ellipse((x-5,y-5,x+5,y+5),c); g.px(int(x)-2,y-2,lt(c,.45))
    return g
  if shape=='straw':
    g.poly([(14,22),(50,22),(40,46),(32,58),(24,46)],c); g.ellipse((14,14,50,32),c); g.poly([(18,16),(32,8),(46,16),(32,20)],LEAF)
    for (x,y) in ((22,26),(30,30),(40,26),(26,38),(36,38),(32,48),(44,32)): g.px(x,y,(250,230,120))
    return g
  if shape=='bramble':
    for (x,y) in ((24,22),(32,20),(40,22),(22,30),(30,30),(38,30),(42,30),(26,38),(34,38),(30,46)): g.ellipse((x-4,y-4,x+4,y+4),c); g.px(x-1,y-1,lt(c,.45))
    g.poly([(22,16),(32,10),(42,16)],LEAFD); return g
  pts=((20,34),(32,30),(44,36),(26,44),(38,46),(30,22)) if shape=='cluster' else tuple((16+(i%5)*8,22+(i//5)*7+(i%2)*2) for i in range(20))
  r=7 if shape=='cluster' else 3
  g.line([(30,6),(30,20)],BRND,1); g.poly([(30,10),(44,4),(40,14)],LEAF)
  for (x,y) in pts: g.ellipse((x-r,y-r,x+r,y+r),c); g.px(x-r//2,y-r//2,lt(c,.45)); g.px(x,y+r-1,sh(c,.6)) if r>4 else None
  return g
def leafy(kind):
  g=G()
  if kind=='asparagus':
    for x in (22,30,38,44): g.rect(x,10+(x%3)*4,x+4,58,(110,160,80)); g.poly([(x,12+(x%3)*4),(x+2,6+(x%3)*4),(x+4,12+(x%3)*4)],(150,90,130))
    g.rect(18,44,50,48,(200,160,90)); return g
  if kind=='cabbage':
    g.ellipse((8,12,56,58),(120,180,90)); g.ellipse((14,16,50,52),(160,210,120)); g.ellipse((20,22,44,46),(190,225,150))
    for x in (24,32,40): g.line([(32,52),(x,20)],(210,235,180),1)
    return g
  if kind in('chaya','enset','palmar'):
    c=(80,160,70) if kind!='palmar' else (60,170,110)
    if kind=='enset': g.rect(28,36,36,60,(150,60,70)); g.poly([(32,40),(6,4),(20,2)],c); g.poly([(32,40),(58,6),(46,2)],LEAFD); g.poly([(32,40),(30,2),(38,4)],c); return g
    if kind=='palmar':
      g.line([(32,60),(32,30)],BRN,2)
      for k in range(9): a=math.pi*(0.1+0.8*k/8); g.line([(32,32),(32+28*math.cos(a),32-26*math.sin(a))],c if k%2 else LEAFD,3)
      return g
    g.line([(32,60),(32,30)],STEM,2)
    for (dx,dy) in ((-14,-8),(14,-10),(0,-22)): x,y=32+dx,32+dy; g.poly([(x-10,y),(x-4,y-10),(x+4,y-10),(x+10,y),(x+4,y+8),(x-4,y+8)],c); g.line([(32,34),(x,y)],LEAFD,1)
    return g
  if kind=='fennel':
    g.ellipse((18,34,46,60),(230,235,200)); g.rect(26,20,38,40,(200,220,160))
    for x in (24,32,40): g.line([(x,22),(x+(x-32),4)],LEAF,1); g.line([(x+(x-32)//2-3,12),(x+(x-32)//2+3,12)],LEAF,1)
    return g
  if kind=='flax':
    for x in (22,32,42): g.line([(x,60),(x,16)],STEM,1); petals(g,x,14,3,5,(110,140,230),(240,230,120),2)
    return g
  if kind=='parsley':
    g.line([(32,60),(32,30)],STEM,2)
    for (x,y) in ((20,22),(32,14),(44,22),(26,32),(38,32)):
      for (dx,dy) in ((-3,0),(3,0),(0,-3),(0,3)): g.ellipse((x+dx-3,y+dy-3,x+dx+3,y+dy+3),LEAF)
      g.line([(32,40),(x,y)],STEM,1)
    return g
  if kind=='wild-garlic':
    g.poly([(32,60),(10,18),(22,20)],LEAF); g.poly([(32,60),(54,16),(44,22)],LEAFD); g.line([(32,60),(32,14)],STEM,1)
    for k in range(7): a=2*math.pi*k/7; g.ellipse((32+6*math.cos(a)-2,12+6*math.sin(a)-2,32+6*math.cos(a)+2,12+6*math.sin(a)+2),WH)
    return g
def garlic():
  g=G(); g.ellipse((12,20,52,58),(245,240,230)); g.poly([(28,24),(32,6),(36,24)],(235,225,205))
  for x in (22,32,42): g.line([(x,26),(x+(x-32)//4,54)],(215,205,190),1)
  g.rect(26,56,38,58,(200,180,150)); return g
def rare(kind):
  if kind=='skyroot':
    g=root((120,200,240),True,True,False)
    for (x,y) in ((10,14),(52,12),(8,40),(56,30)): g.rect(x,y-1,x,y+1,(220,245,255)); g.rect(x-1,y,x+1,y,(220,245,255))
    return g
  if kind=='golden': 
    g=round_fruit((240,190,50)); 
    for (x,y) in ((8,10),(54,16),(52,50)): g.rect(x,y-2,x,y+2,WH); g.rect(x-2,y,x+2,y,WH)
    return g
  if kind=='rubber':
    g=G(); g.rect(8,4,22,60,(130,95,65)); g.line([(12,14),(22,24)],(240,235,220),1)
    g.poly([(22,24),(30,26),(30,30)],(240,235,220)); g.ellipse((30,28,36,36),(240,235,220))
    g.ellipse((30,38,56,60),(60,55,50)); g.ellipse((34,40,42,46),(110,100,90)); return g
  return leafy('palmar')
def acorn():
  g=G(); g.ellipse((16,24,48,60),(190,130,60)); g.ellipse((14,16,50,34),(130,90,50))
  for x in range(18,48,4): g.px(x,24,(100,65,35)); g.px(x+2,28,(100,65,35))
  g.rect(31,8,33,16,BRND); g.ellipse((22,34,28,42),(220,170,100)); return g
def cacao():
  g=round_fruit((220,130,50),'pod',leaf=False,rib=True); g.rect(30,2,33,8,BRND); return g
def pineapple():
  g=G()
  for d in (-2,-1,0,1,2): g.poly([(32,22),(32+d*7,2+abs(d)*3),(32+d*7+4,6+abs(d)*3)],LEAF if d%2 else LEAFD)
  g.ellipse((16,20,48,60),(220,170,60))
  for y in range(24,58,6):
    for x in range(18,48,6): g.px(x+(y//6)%2*3,y,(160,110,40)); g.px(x+(y//6)%2*3+1,y+1,(160,110,40))
  return g
def melon():
  g=round_fruit((210,200,120),'oval',leaf=False)
  for x in (16,26,36,46): g.line([(x,22),(x+2,50)],(140,160,80),2)
  g.rect(31,12,33,18,BRND); return g
def pumpkin():
  g=G(); c=(230,130,40)
  for x0,x1 in ((8,30),(34,56),(16,48)): g.ellipse((x0,18,x1,58),c if x1!=48 else lt(c,.1))
  for x in (22,32,42): g.line([(x,22),(x,54)],sh(c,.8),1)
  g.rect(30,8,34,20,(110,120,50)); return g
def prickly():
  g=G(); g.ellipse((8,22,40,62),(90,150,80)); g.ellipse((22,8,46,36),(210,70,110)); g.ellipse((36,24,58,48),(220,90,120))
  for (x,y) in ((28,16),(38,22),(44,32),(50,40),(14,36),(26,48)): g.px(x,y,(250,230,150))
  return g
def potato(c,long=False,hair=False):
  g=G()
  if long: g.poly([(6,44),(14,26),(40,14),(58,18),(54,32),(26,50)],c)
  else: g.ellipse((10,16,54,52),c); g.ellipse((24,30,52,58),c)
  for (x,y) in ((20,26),(36,22),(42,38),(28,44)): g.px(x,y,sh(c,.65))
  g.ellipse((16,22,24,28),lt(c,.3))
  if hair:
    for (x,y) in ((12,30),(50,26),(20,50),(46,52),(30,18)): g.line([(x,y),(x-2,y-3)],sh(c,.6),1)
  return g
def cucumber():
  g=G(); g.poly([(8,48),(14,36),(44,14),(54,12),(58,18),(50,30),(20,52),(12,54)],(70,140,60)); g.line([(16,46),(50,18)],(130,190,100),2)
  for (x,y) in ((22,38),(32,30),(42,24),(28,42)): g.px(x,y,(200,230,170))
  g.rect(52,8,56,12,(240,210,70)); return g
def coffee():
  g=G(); g.line([(6,10),(58,30)],BRND,2); g.poly([(14,12),(24,2),(26,16)],LEAF); g.poly([(44,24),(56,40),(40,32)],LEAFD)
  for (x,y) in ((20,22),(30,20),(26,30),(38,26),(36,36),(46,34)): g.ellipse((x-4,y-4,x+4,y+4),(200,40,50)); g.px(x-2,y-2,(240,120,120))
  return g
def pomegranate():
  return round_fruit((190,40,60),top='crown',leaf=False)
GAT={
 'coral-mushroom':lambda:mush('coral'),'oakwood-mushroom':lambda:mush('oak'),'pine-mushroom':lambda:mush('pine'),
 'bears-gallbladder':gall,'begonia':lambda:flower((240,100,120),'cup',(250,220,90)),'blue-lavender':lambda:flower((110,120,220),'spike',n=3),
 'dendrobium-orchid':lambda:flower((220,130,220),'orchid',(250,240,240)),'dunbaria':lambda:flower((240,200,50),'pea',(200,120,40)),
 'false-starwort':lambda:flower(WH,'small',(240,210,90)),'ginseng':lambda:root((230,200,150)),'lavender':lambda:flower((160,110,210),'spike',n=3),
 'long-horn':lambda:horn((200,180,140),26),'marigold':lambda:flower((245,150,30),'marigold'),'peony':lambda:flower((240,150,180),'cup',(250,220,120)),
 'pink-rosemary':lambda:flower((240,150,190),'needle'),'rosemary':lambda:flower((130,150,230),'needle'),'satintail-root':lambda:root((240,235,220),False,True,True),
 'short-horn':lambda:horn((190,160,120),14),'shrubby-sophora':lambda:flower((240,230,160),'shrub'),'snapdragon':lambda:flower((240,80,90),'snap',(250,210,80)),
 'white-lavender':lambda:flower(WH,'spike',n=3),'white-rosemary':lambda:flower(WH,'needle'),'wild-ginseng':lambda:root((215,180,120)),
 'yellow-lavender':lambda:flower((240,210,70),'spike',n=3),'yellow-rosemary':lambda:flower((240,210,70),'needle'),
 'croton':lambda:croton((70,150,60),(230,180,60)),'false-hellebore':lambda:flower((170,210,120),'green',(110,150,70)),'lily-of-the-valley':lambda:flower(WH,'bells'),
 'pansy':lambda:flower((130,70,200),'pansy',(240,200,60)),'red-croton':lambda:croton((200,60,50),(240,140,50)),'rosebay':lambda:flower((230,110,170),'cluster',(250,220,240)),
 'gatherable-stone':lambda:ore((150,145,140),(120,115,110)),'fine-stone':lambda:ore((170,165,160),(200,200,205),spark=1),'flawless-stone':lambda:ore((190,188,185),(230,230,240),spark=3),
 'iron-ore':lambda:ore((110,100,95),(170,90,60)),'copper-ore':lambda:ore((120,105,95),(220,130,70)),'silver-ore':lambda:ore((110,105,110),(220,225,235),spark=1),
 'gold-ore':lambda:ore((115,100,90),(250,200,60),spark=1),'bismuth-ore':lambda:ore((110,105,115),(200,130,220),True),'scolecite-ore':lambda:ore((120,115,110),(235,235,240),True),
 'bloodstone':lambda:ore((50,90,70),(200,50,50)),'garnet':lambda:ore((120,110,105),(170,30,50),True,1),'azurite':lambda:ore((120,110,105),(40,80,200),True),
 'epidote':lambda:ore((120,110,105),(110,150,60),True),'diamond':lambda:ore((110,105,110),(220,240,255),True,3),'brimstone':lambda:ore((140,130,100),(245,225,60),True),
 'stalactite':stalactite,'platinum':lambda:ore((130,130,140),(225,228,235),spark=2),'mercury':mercury,
 'tough-meat':lambda:meat('tough'),'lean-meat':lambda:meat('lean'),'fine-meat':lambda:meat('fine'),'tender-meat':lambda:meat('tender'),'marbled-meat':lambda:meat('marbled'),
 'lean-bird-meat':lambda:meat('lean-bird'),'gatherable-bird-meat':lambda:meat('bird'),'fish-fillet':lambda:meat('fish'),
 'gatherable-timber':lambda:timber(0),'fine-timber':lambda:timber(1),'flawless-timber':lambda:timber(2),
 'skyroot':lambda:rare('skyroot'),'palmar-leaf':lambda:rare('palmar'),'golden-apple':lambda:rare('golden'),'rubber':lambda:rare('rubber'),
 'amaranth':lambda:grain('amaranth'),'barley':lambda:grain('barley'),'beans':lambda:grain('beans'),'buckwheat':lambda:grain('buckwheat'),'corn':lambda:grain('corn'),
 'lentils':lambda:grain('lentils'),'oats':lambda:grain('oats'),'peas':lambda:grain('peas'),'wheat':lambda:grain('wheat'),
 'asparagus':lambda:leafy('asparagus'),'beet':lambda:bulb((150,30,70)),'cabbage':lambda:leafy('cabbage'),'carrot':lambda:bulb((240,130,40),shape='cone',stripes=(200,100,30)),
 'chaya':lambda:leafy('chaya'),'cucumber':cucumber,'enset':lambda:leafy('enset'),'fennel':lambda:leafy('fennel'),'flax':lambda:leafy('flax'),'crop-garlic':garlic,
 'onion':lambda:bulb((200,140,80),(120,170,80),'onion',False),'parsley':lambda:leafy('parsley'),'potato':lambda:potato((190,150,100)),'prickly-pear':prickly,
 'pumpkin':pumpkin,'sweet-potato':lambda:potato((160,70,100),True),'taro':lambda:potato((130,100,80),hair=True),'turnip':lambda:bulb((240,235,240)),
 'wild-garlic':lambda:leafy('wild-garlic'),'acorn':acorn,'crop-apple':lambda:round_fruit((210,50,50)),'blackberry':lambda:berries((50,30,60),'bramble'),
 'blueberry':lambda:berries((70,90,180)),'cacao':cacao,'coffee-cherry':coffee,'desert-melon':melon,'elderberry':lambda:berries((60,40,80),'tiny'),
 'fig':lambda:round_fruit((120,60,110),'drop',leaf=False),'grape':lambda:berries((120,60,140),'grape'),'crop-orange':lambda:round_fruit((245,150,40)),
 'peach':lambda:round_fruit((250,170,140)),'pear':lambda:round_fruit((200,210,90),'pear'),'pineapple':pineapple,'pomegranate':pomegranate,
 'raspberry':lambda:berries((220,60,90),'bramble'),'strawberry':lambda:berries((220,40,50),'straw'),'tomato':lambda:round_fruit((230,60,40),top='star',leaf=False)}
if __name__=="__main__":
  miss=[]
  for line in open('gat_ids.txt',encoding='utf8'):
    id=line.split('\t')[0]
    key=next((k for k in sorted(GAT,key=len,reverse=True) if id.endswith(k)),None)
    if key is None: miss.append(id); continue
    GAT[key]().save('gat/'+id)
  print('MISS',miss)
