import sys,math
sys.path.insert(0,'.')
from px import G,sh,lt
BLK=(40,36,44); WH=(245,242,235); EYE=(25,22,30)
def fish(c,belly=None,shape='norm',pat=None,pc=None,fin=None,small=False):
  g=G(); belly=belly or lt(c,.45); fin=fin or sh(c,.75); pc=pc or sh(c,.6)
  if shape=='eel':
    pts=[(6+k*4,32+6*math.sin(k*.6)) for k in range(14)]
    for i,(x,y) in enumerate(pts): r=5 if i<11 else 5-(i-10); g.ellipse((x-r,y-r,x+r,y+r),c)
    for (x,y) in pts[2:]: g.px(int(x),int(y)+3,belly)
    g.px(8,30,EYE); g.px(9,30,WH); 
    if pat=='bolt': 
      for (x,y) in ((24,26),(28,30),(26,30),(30,34)): g.px(x,y,(250,230,90))
    return g
  if shape=='flat':
    g.ellipse((6,20,58,46),c); g.poly([(56,28),(62,22),(62,44),(56,38)],fin)
    for x in range(10,54,3): g.px(x,20+abs(32-x)//6,fin); g.px(x,46-abs(32-x)//6,fin)
    g.px(14,26,EYE); g.px(18,24,EYE); return g
  if shape=='seahorse':
    g.ellipse((22,18,40,44),c); g.ellipse((20,6,36,20),c); g.poly([(20,12),(8,14),(8,18),(22,16)],c); g.line([(32,44),(34,54),(28,58),(26,54)],c,3)
    for y in range(22,44,4): g.rect(24,y,38,y,sh(c,.75))
    g.px(28,11,EYE); g.poly([(38,24),(44,28),(40,32)],fin); return g
  # 일반 물고기 (왼쪽 보기)
  y0,y1={'norm':(22,44),'deep':(14,50),'slim':(26,40),'long':(26,40),'shark':(22,42),'bill':(24,40),'sail':(26,42),'angler':(18,48),'sturgeon':(24,40)}[shape]
  x0,x1=(6,50) if shape not in('long','bill','sail','sturgeon','shark') else (4,52)
  if small: x0+=6; x1-=6; y0+=3; y1-=3
  yc=(y0+y1)//2
  g.poly([(x1-4,yc),(62,yc-12 if shape!='shark' else yc-16),(58,yc),(62,yc+10)],fin)
  if shape=='sail': g.poly([(14,y0+2),(18,6),(36,8),(44,y0+2)],(60,90,170))
  else: g.poly([(22,y0+2),(30,y0-6 if shape!='shark' else y0-12),(36,y0+2)],fin)
  g.ellipse((x0,y0,x1,y1),c); g.ellipse((x0+4,yc,x1-6,y1-1),belly)
  if shape=='bill' or shape=='sail': g.poly([(x0+2,yc-2),(0,yc-1),(x0+2,yc+1)],sh(c,.6))
  if shape=='sturgeon':
    for x in range(14,48,6): g.poly([(x,y0+1),(x+2,y0-2),(x+4,y0+1)],lt(c,.4))
    if pat=='paddle': g.poly([(x0+4,yc-2),(0,yc-4),(0,yc+2),(x0+4,yc+2)],sh(c,.8))
  if shape=='angler':
    g.line([(16,y0+2),(14,6),(6,8)],sh(c,.7),1); g.ellipse((2,6,8,12),(250,240,140))
    g.poly([(x0,yc),(x0+12,yc+2),(x0,yc+8)],(70,30,40))
    for x in (x0+2,x0+6,x0+10): g.px(x,yc+1,WH)
  if shape=='shark':
    for x in range(18,30,3): g.line([(x,yc-3),(x,yc+3)],sh(c,.7),1)
    g.poly([(20,y1-2),(28,y1+6),(30,y1-2)],fin)
  if pat=='vbars':
    for x in range(x0+10,x1-4,7): g.rect(x,y0+2,x+2,yc+3,pc)
  elif pat=='spots':
    for (x,y) in ((18,yc-4),(26,yc-6),(34,yc-3),(40,yc-6),(22,yc+1),(32,yc+2)): g.rect(x,y,x+1,y+1,pc)
  elif pat=='hstripes':
    for d in (-5,-1,3): g.line([(x0+6,yc+d),(x1-4,yc+d)],pc,1)
  elif pat=='wavy':
    for x in range(x0+8,x1-6,4): g.px(x,y0+3+(x//4)%2*2,pc); g.px(x+1,y0+5-(x//4)%2*2,pc)
  elif pat=='line': g.line([(x0+8,yc-1),(x1-4,yc-1)],pc,1)
  elif pat=='blackhead': g.ellipse((x0,y0,x0+14,y1-4),pc)
  elif pat=='whisker': g.line([(x0+2,yc+2),(x0-4,yc+10)],BLK,1); g.line([(x0+2,yc),(x0-4,yc-6)],BLK,1)
  elif pat=='teeth':
    for x in (x0+1,x0+4): g.px(x,yc+2,WH)
  ex=x0+6 if shape!='angler' else x0+8
  g.rect(ex,yc-4,ex+1,yc-3,EYE); g.px(ex,yc-4,WH)
  g.line([(x0+12,yc-5),(x0+11,yc+4)],sh(c,.75),1)
  return g
F={'piranha':((120,130,140),(220,90,60),'deep','teeth'),'brackbrow-bleak':((190,200,210),None,'slim','line'),'small-minnow':((150,160,120),None,'slim','line',True),
 'spirlin':((170,190,170),None,'slim','line',True),'gudgeon':((170,150,110),None,'slim','spots',True),'resbora':((220,170,120),None,'slim','line',True),
 'aquatic-pond-loach':((150,120,80),None,'eel','spots'),'ricefish':((220,210,170),None,'slim',None,True),'bass-yellow-bass':((200,190,80),None,'norm','hstripes'),
 'aquatic-perch':((170,180,90),(240,220,160),'norm','vbars'),'tench':((90,120,60),None,'norm',None),'leopard-perch':((210,190,120),None,'norm','spots'),
 'crucian-carp':((170,150,90),None,'deep',None),'aquatic-salmon':((170,180,190),(240,200,190),'norm','spots'),'sockeye-salmon':((200,60,50),None,'norm',None,(80,110,70)),
 'northern-pike':((110,140,80),None,'long','spots',(230,230,170)),'trout':((150,160,120),(240,190,180),'norm','spots'),'aquatic-carp':((190,150,70),None,'deep','wavy'),
 'catfish':((90,80,70),None,'long','whisker'),'lenok':((170,140,110),None,'norm','spots'),'burbot':((120,110,80),None,'long','whisker'),
 'saw-edged-perch':((150,160,140),None,'norm','vbars'),'freshwater-eel':((80,90,60),None,'eel',None),'electric-eel':((60,70,70),None,'eel','bolt'),
 'giant-pond-loach':((140,110,70),None,'eel','spots'),'red-tonguesole':((190,90,70),None,'flat',None),'mackerel':((70,120,140),(230,235,240),'slim','wavy',(30,60,80)),
 'threeline-grunt':((180,170,120),None,'norm','hstripes',(110,90,60)),'blackhead-seabream':((150,155,165),None,'deep','blackhead',(50,50,60)),
 'aquatic-opaleye':((80,110,90),None,'deep',None),'barred-knifejaw':((220,220,200),None,'deep','vbars',BLK),'aquatic-red-seabream':((230,110,110),None,'deep','spots',(120,180,230)),
 'striped-marlin':((60,90,150),(230,235,240),'bill','vbars',(130,170,230)),'aquatic-sturgeon':((130,130,120),None,'sturgeon',None),'paddlefish':((110,120,130),None,'sturgeon','paddle'),
 'giant-red-seabream':((220,90,90),None,'deep','spots',(120,180,230)),'sailfish':((50,80,140),(230,235,240),'sail','vbars',(120,160,220)),
 'sevengill-shark':((120,115,110),None,'shark','spots',(70,65,60)),'crimson-opaleye':((180,50,60),None,'deep',None),'anglerfish':((110,90,70),None,'angler',None)}
def whale():
  g=G(); c=(90,110,150); g.poly([(50,30),(62,20),(60,32),(62,44)],c); g.ellipse((2,18,56,46),c); g.ellipse((6,32,50,46),(190,200,215))
  for y in range(36,46,3): g.line([(8,y),(36,y)],(150,165,190),1)
  g.px(14,28,EYE); g.ellipse((20,8,26,14),(200,230,250)); g.ellipse((26,4,32,10),(200,230,250)); g.rect(24,12,26,18,(200,230,250)); return g
def shrimp(c=(240,140,100)):
  g=G()
  for k in range(7): a=math.pi*(1.15-0.9*k/6); x=32+16*math.cos(a); y=36-14*math.sin(a); g.ellipse((x-6+k//3,y-6+k//3,x+6-k//3,y+6-k//3),c)
  g.poly([(48,36),(56,44),(52,48),(44,42)],c); g.line([(16,32),(2,18)],sh(c,.7),1); g.line([(16,32),(6,12)],sh(c,.7),1)
  for x in (22,28,34,40): g.line([(x,44),(x-2,52)],sh(c,.7),1)
  g.px(16,30,EYE); return g
def crab(c,claw=False):
  g=G()
  for k in (-1,1):
    for dy in (0,5,10): g.line([(32+k*12,36+dy),(32+k*24,32+dy+6),(32+k*28,44+dy)],sh(c,.7),2)
    g.line([(32+k*10,30),(32+k*20,20)],c,3); g.ellipse((32+k*20-6,10,32+k*20+6,22),c); g.rect(32+k*20-1,10,32+k*20+1,14,None) if False else None
  g.ellipse((14,24,50,48),c); g.ellipse((18,26,30,32),lt(c,.35)); g.rect(26,22,27,26,EYE); g.rect(37,22,38,26,EYE); return g
def crayfish():
  g=G(); c=(170,70,50)
  for k in range(6): g.ellipse((26-k,20+k*6,38+k,28+k*6) if False else (27,18+k*6,37,26+k*6),c)
  g.poly([(26,54),(38,54),(44,62),(20,62)],c)
  for k in (-1,1): g.line([(32+k*4,18),(32+k*14,8)],c,3); g.ellipse((32+k*14-6,0,32+k*14+6,10),c); g.line([(32+k*2,16),(32+k*20,2)],BLK,1)
  for y in (30,36,42): g.line([(26,y),(18,y+4)],sh(c,.7),1); g.line([(38,y),(46,y+4)],sh(c,.7),1)
  g.px(29,16,EYE); g.px(35,16,EYE); return g
def roach():
  g=G(); c=(110,100,90)
  for k in (-1,1):
    for dy in range(0,20,5): g.line([(32+k*8,22+dy),(32+k*20,20+dy+4)],sh(c,.7),1)
    g.line([(32+k*2,12),(32+k*18,2)],BLK,1); g.line([(32+k*4,54),(32+k*10,62)],BLK,1)
  g.ellipse((22,12,42,56),c)
  for y in range(18,54,5): g.rect(23,y,41,y,sh(c,.7))
  return g
def clam(c,kind='clam'):
  g=G()
  if kind=='razor': g.poly([(6,40),(10,30),(58,22),(58,32),(10,42)],c); g.line([(10,36),(56,27)],sh(c,.7),1); g.ellipse((2,32,12,42),(240,220,200)); return g
  if kind=='pen': g.poly([(32,6),(54,52),(32,60),(10,52)],c); [g.line([(32,8),(x,54)],sh(c,.75),1) for x in (18,26,38,46)]; return g
  g.ellipse((8,14,56,54),c)
  for k in range(5): a=math.pi*(0.15+0.7*k/4); g.line([(32,52),(32+24*math.cos(a),52-36*math.sin(a))],sh(c,.75),1)
  g.ellipse((14,20,26,30),lt(c,.4)); g.rect(28,50,36,54,sh(c,.6))
  if kind=='abalone':
    for x in range(14,52,6): g.ellipse((x,22,x+3,25),(100,180,180))
    g.ellipse((18,30,46,50),(190,220,220))
  return g
def star(c,big=False):
  g=G(); R=28 if big else 24
  for k in range(5): a=2*math.pi*k/5-math.pi/2; g.poly([(32+R*math.cos(a),32+R*math.sin(a)),(32+8*math.cos(a+1.2),32+8*math.sin(a+1.2)),(32+8*math.cos(a-1.2),32+8*math.sin(a-1.2))],c)
  g.ellipse((24,24,40,40),c)
  for k in range(5):
    a=2*math.pi*k/5-math.pi/2
    for r in (8,14,20): g.px(int(32+r*math.cos(a)),int(32+r*math.sin(a)),lt(c,.4))
  return g
def squid():
  g=G(); c=(240,200,190)
  g.poly([(24,4),(40,4),(44,36),(20,36)],c); g.poly([(24,8),(32,0),(40,8)],sh(c,.85)); g.poly([(20,10),(12,20),(22,22)],c); g.poly([(44,10),(52,20),(42,22)],c)
  for k,x in enumerate(range(20,46,4)): g.line([(x,36),(x+(k%3-1)*3,58)],c,2)
  g.rect(24,28,27,31,EYE); g.rect(37,28,40,31,EYE); g.px(24,28,WH); g.px(37,28,WH)
  for (x,y) in ((28,12),(34,18),(30,22)): g.px(x,y,(200,120,110))
  return g
def conch():
  g=G(); c=(230,190,150)
  g.poly([(10,48),(20,14),(38,6),(56,20),(50,42),(30,56)],c); g.poly([(30,56),(50,42),(54,52),(40,60)],(240,170,160))
  for (x,y) in ((22,18),(32,12),(44,14),(50,24)): g.poly([(x,y),(x+2,y-6),(x+4,y)],lt(c,.3))
  for k in range(3): g.line([(14+k*6,44-k*4),(46-k*4,18+k*6)],sh(c,.8),1)
  return g
def cucumber():
  g=G(); c=(110,80,60); g.poly([(6,40),(12,28),(50,22),(58,30),(54,40),(14,46)],c)
  for (x,y) in ((14,30),(22,26),(30,24),(38,23),(46,23),(52,26)): g.poly([(x-1,y),(x,y-4),(x+2,y)],sh(c,.75))
  g.ellipse((12,32,22,38),lt(c,.3)); return g
def pineapple(stalk=False):
  g=G(); c=(220,90,60)
  if stalk: g.rect(28,30,36,60,(200,150,120)); g.ellipse((16,4,48,36),c)
  else: g.ellipse((12,14,52,58),c)
  y0=8 if stalk else 18
  for y in range(y0,(32 if stalk else 54),6):
    for x in range(18,48,6): g.poly([(x,y+4),(x+2,y),(x+4,y+4)],lt(c,.25))
  g.rect(22,y0-4,26,y0,(240,150,100)); g.rect(38,y0-4,42,y0,(240,150,100)); return g
def urchin_roe():
  g=G(); g.ellipse((8,20,56,58),(60,40,70))
  for k in range(20): a=2*math.pi*k/20; g.line([(32+22*math.cos(a),39+18*math.sin(a)),(32+30*math.cos(a),39+26*math.sin(a))],(80,50,90),1)
  g.ellipse((16,26,48,52),(240,200,160))
  for k in range(5): a=2*math.pi*k/5; g.ellipse((32+8*math.cos(a)-5,39+8*math.sin(a)-4,32+8*math.cos(a)+5,39+8*math.sin(a)+4),(245,160,60))
  return g
def snail_scaly():
  g=G(); g.poly([(4,52),(10,42),(52,44),(60,54)],(60,60,70))
  for x in range(8,56,5): g.poly([(x,48),(x+3,44),(x+6,48)],(150,150,160))
  g.ellipse((16,14,52,48),(70,70,80))
  for r,c in ((12,(110,110,120)),(7,(70,70,80)),(3,(150,150,160))): g.ellipse((34-r,30-r,34+r,30+r),c)
  return g
def algae(kind):
  g=G()
  if kind=='laminaria':
    for k,x in enumerate((20,32,44)): g.poly([(x-4,62),(x-6,30),(x-2,4+k*4),(x+4,8+k*4),(x+5,34),(x+3,62)],(110,100,50) if k%2 else (90,85,40)); g.line([(x,60),(x,12+k*4)],(140,130,70),1)
    return g
  if kind=='red':
    def br(x,y,a,l):
      if l<4: g.ellipse((x-2,y-2,x+2,y+2),(230,90,110)); return
      x2=x+l*math.cos(a); y2=y-l*math.sin(a); g.line([(x,y),(x2,y2)],(200,50,80),2); br(x2,y2,a+.5,l*.7); br(x2,y2,a-.5,l*.7)
    br(32,60,math.pi/2,16); g.rect(20,58,44,62,(150,140,130)); return g
  for k,x in enumerate((18,28,38,46)): g.line([(x,62),(x-4,44),(x+3,28),(x-2,10)],(70,150,80) if k%2 else (90,170,90),3)
  g.rect(10,56,54,62,(130,125,120)); return g
O={'blue-whale':whale,'seahorse':lambda:fish((230,170,60),shape='seahorse',fin=(240,200,120)),'aquatic-shrimp':shrimp,'wharf-roach':roach,'crayfish':crayfish,
 'freshwater-crab':lambda:crab((130,110,80)),'blue-crab':lambda:crab((70,120,190)),'freshwater-clam':lambda:clam((120,110,80)),'razor-clam':lambda:clam((220,200,160),'razor'),
 'aquatic-starfish':lambda:star((240,130,60)),'squid':squid,'seaweed':lambda:algae('sea'),'red-sea-algae':lambda:algae('red'),'laminaria':lambda:algae('laminaria'),
 'giant-abalone':lambda:clam((140,110,90),'abalone'),'giant-conch':conch,'giant-starfish':lambda:star((220,80,60),True),'giant-pen-shell':lambda:clam((70,60,60),'pen'),
 'giant-sea-cucumber':cucumber,'giant-sea-pineapple':pineapple,'giant-stalked-sea-squirt':lambda:pineapple(True),'sea-urchin-roe':urchin_roe,'scaly-foot-snail':snail_scaly}
if __name__=="__main__":
  for line in open('aq_ids.txt',encoding='utf8'):
    id,sub=line.split('\t')[:2]
    k=next((k for k in sorted(O,key=len,reverse=True) if id.endswith(k)),None)
    if k: O[k]().save('aq/'+id); continue
    k=next((k for k in sorted(F,key=len,reverse=True) if id.endswith(k)),None)
    if not k: print('MISS',id); continue
    p=F[k]; c,b,shape,pat=p[:4]; pc=p[4] if len(p)>4 and not isinstance(p[4],bool) else None
    small=('소형' in sub)
    fish(c,b,shape,pat,pc,small=small).save('aq/'+id)
