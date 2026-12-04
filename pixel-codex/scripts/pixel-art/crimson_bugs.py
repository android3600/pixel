import sys,math
sys.path.insert(0,'.')
from px import G,sh,lt
BLK=(40,36,44); WH=(245,242,235); GOLD=(240,195,60); EYE=(25,22,30)
def mirror(g):
  for y in range(64):
    for x in range(32): 
      if g.g[y][x] is not None: g.g[y][63-x]=g.g[y][x]
def fly_wing(g,fore,hind,shape):
  # 왼쪽 날개만 그리고 대칭
  if shape=='bird': g.poly([(31,24),(4,10),(2,18),(14,30),(31,30)],fore); g.poly([(31,30),(14,32),(12,44),(24,48),(31,40)],hind)
  elif shape=='skip': g.poly([(31,26),(14,16),(10,24),(18,32),(31,32)],fore); g.poly([(31,32),(18,34),(18,42),(31,38)],hind)
  else: g.poly([(31,26),(10,10),(4,16),(8,30),(31,32)],fore); g.poly([(31,32),(10,34),(8,46),(18,52),(31,40)],hind)
def butterfly(base,edge=None,spot=None,pat='plain',shape='norm',hind=None,body=BLK):
  g=G(); hind=hind or base
  fly_wing(g,base,hind,shape)
  if shape=='tail': g.line([(18,50),(16,60)],hind,3)
  if edge:
    if shape=='bird': g.line([(4,10),(2,18),(14,30)],edge,2)
    elif shape!='skip': g.line([(10,10),(4,16),(8,30)],edge,3); g.line([(10,34),(8,46),(18,52)],edge,3)
  if pat=='band': g.line([(14,14),(22,30)],spot,3); g.line([(14,38),(24,44)],spot,2)
  elif pat=='spots':
    for (x,y) in ((8,16),(12,24),(16,40),(12,46)): g.ellipse((x-2,y-2,x+2,y+2),spot)
  elif pat=='edgedots':
    for (x,y) in ((7,14),(5,20),(7,27),(10,38),(10,45),(16,50)): g.px(x,y,spot); g.px(x+1,y,spot)
  elif pat=='eye':
    for (x,y,r) in ((14,18,4),(16,42,4)): g.ellipse((x-r,y-r,x+r,y+r),spot); g.ellipse((x-1,y-1,x+1,y+1),BLK)
  elif pat=='stripes':
    for k in range(4): g.line([(31,26-k*3+k),(10+k*4,10+k*2)],spot,1)
    g.line([(31,36),(12,40)],spot,1)
  elif pat=='veins':
    for (a,b) in (((31,28),(8,14)),((31,30),(8,24)),((31,34),(12,46)),((31,36),(20,50))): g.line([a,b],spot,1)
  elif pat=='tip': g.poly([(10,10),(4,16),(8,22),(14,14)],spot)
  elif pat=='check':
    for (x,y) in ((10,16),(16,20),(12,28),(20,26),(14,38),(20,44),(12,44)): g.rect(x,y,x+2,y+2,spot)
  elif pat=='patch': g.ellipse((10,34,24,48),spot)
  elif pat=='88': g.rect(12,38,18,44,spot); g.px(15,41,BLK); g.rect(12,16,16,20,spot)
  elif pat=='comma': g.rect(16,40,18,42,WH); g.px(18,43,WH)
  mirror(g)
  g.rect(31,20,32,48,body); g.ellipse((29,16,34,22),body); g.line([(30,17),(24,6)],BLK,1); g.line([(33,17),(39,6)],BLK,1)
  return g
B={
 'pipevine-swallowtail':((40,50,70),None,(110,170,230),'edgedots','tail',(50,90,150)),
 'polydamas-swallowtail':((40,40,45),None,(240,210,80),'band','norm',None),
 'zebra-swallowtail':((240,240,230),None,BLK,'stripes','tail',None),
 'diana-fritillary':((245,140,40),BLK,None,'plain','norm',(50,40,40)),
 'buckeye':((150,110,70),None,(240,170,80),'eye','norm',None),
 'tiger-mimic-queen':((235,140,40),BLK,BLK,'band','norm',None),
 'green-birdwing':(BLK,None,(90,220,120),'band','bird',(90,220,120)),
 'malachite':((120,220,140),BLK,BLK,'veins','norm',None),
 'guava-skipper':((90,70,60),None,(240,210,120),'spots','skip',None),
 'orange-barred-sulphur':((250,220,60),None,(245,140,40),'band','norm',None),
 'purple-emperor':((80,50,150),BLK,WH,'band','norm',None),
 'southern-blue-peacock':((60,140,220),BLK,(150,220,250),'plain','norm',None),
 'monarch':((240,140,40),BLK,BLK,'veins','norm',None),
 'banded-peacock':(BLK,None,(90,210,200),'band','norm',None),
 'regal-fritillary':((240,130,50),None,WH,'spots','norm',BLK),
 'little-wood-satyr':((150,120,90),None,(240,210,120),'eye','norm',None),
 'ornythion-swallowtail':((240,220,140),BLK,BLK,'stripes','tail',None),
 'spicebush-swallowtail':(BLK,None,(120,170,200),'edgedots','tail',(60,90,110)),
 'zebra-longwing':(BLK,None,(250,230,100),'stripes','bird',None),
 'crimson-patch':(BLK,None,(220,60,50),'patch','norm',None),
 'blue-tailed':((60,90,170),None,(150,190,240),'edgedots','tail',None),
 'theona-checkerspot':((230,140,50),BLK,(250,230,160),'check','norm',None),
 'rusty-tipped-page':((130,90,50),None,(220,140,60),'tip','norm',(110,80,50)),
 'little-metalmark':((200,110,50),None,(200,210,220),'edgedots','skip',None),
 'insect-meadow':((210,170,90),None,(140,100,60),'eye','norm',None),
 'painted-lady':((240,150,80),BLK,WH,'tip','norm',None),
 'commander':((60,50,50),None,(240,240,230),'spots','norm',None),
 'red-spotted-purple':((50,60,120),None,(230,90,60),'edgedots','norm',(70,110,180)),
 'ruddy-daggerwing':((220,100,40),None,BLK,'stripes','tail',None),
 'bluewing':(BLK,None,(80,130,230),'band','norm',None),
 'red-lycaenid':((220,70,50),BLK,None,'plain','skip',None),
 'white-streaked':((60,50,60),None,WH,'band','norm',None),
 'yellow-comma':((240,190,70),(150,100,50),None,'comma','norm',None),
 'violet-hairstreak':((140,100,200),BLK,None,'plain','skip',None),
 'eighty-eight':(BLK,None,(240,240,235),'88','norm',(200,60,60)),
 'great-purple-hairstreak':((60,90,180),BLK,(230,60,70),'edgedots','tail',None),
 'green-sulphur':((200,230,120),None,(240,190,60),'spots','norm',None),
 'insect-white':((245,245,240),None,BLK,'tip','norm',None),
 'checkered-white':((245,245,240),None,BLK,'check','norm',None),
 'grizzled-skipper':((90,85,90),None,WH,'check','skip',None),
 'blue-lycaenid':((120,170,240),(60,70,100),None,'plain','skip',None),
 'spotted-lycaenid':((210,200,190),None,BLK,'spots','skip',None),
 'orange-oakleaf':((240,130,40),(50,50,110),(50,50,110),'band','norm',None),
 'sleepy-scarlet':((220,60,60),BLK,None,'plain','norm',None),
 'scarlet-leafwing':((210,50,40),BLK,None,'veins','tail',None),
 'flame-bordered':(BLK,None,(240,110,40),'edgedots','norm',None),
 'nawab':((240,235,200),(120,80,40),(90,160,90),'band','tail',None),
 'white-peacock':((240,238,230),None,(230,150,80),'eye','norm',None),
 'insect-swallowtail':((245,215,80),BLK,BLK,'stripes','tail',None),
 'golden-butterfly':((250,210,70),(200,140,30),(255,245,170),'veins','tail',None)}
def moth(base,feather=False):
  g=G(); g.poly([(31,24),(6,18),(4,34),(31,36)],base); g.poly([(31,34),(10,38),(14,48),(31,42)],sh(base,.85))
  g.line([(28,26),(8,22)],sh(base,.7),1); g.ellipse((14,26,20,32),sh(base,.7)) if not feather else None
  mirror(g); g.ellipse((27,18,36,48),lt(base,.15)); g.line([(29,18),(20,6),(16,8)],sh(base,.6),2); g.line([(34,18),(43,6),(47,8)],sh(base,.6),2)
  for y in range(24,46,4): g.line([(28,y),(35,y)],sh(base,.85),1)
  return g
def bee(body,stripe,big=1.0,wing=(210,230,245)):
  g=G(); s=big
  g.ellipse((32-int(16*s),12,32-2,30),wing); g.ellipse((34,12,32+int(16*s),30),wing)
  g.ellipse((22,22,42,56),body)
  for y in (30,38,46): g.rect(23,y,41,y+3,stripe)
  g.ellipse((24,10,40,24),stripe if stripe!=body else BLK); g.rect(26,14,29,18,EYE); g.rect(35,14,38,18,EYE)
  g.line([(28,11),(22,2)],BLK,1); g.line([(36,11),(42,2)],BLK,1)
  for (a,b) in (((22,30),(10,38)),((22,40),(10,48)),((42,30),(54,38)),((42,40),(54,48))): g.line([a,b],BLK,1)
  return g
def fly(c,size):
  g=G(); r=size
  g.ellipse((32-r*2,24-r,32,24+r*0.8),(220,230,240)); g.ellipse((32,24-r,32+r*2,24+r*0.8),(220,230,240))
  g.ellipse((32-r//2-2,22,32+r//2+2,22+r*2),c); g.ellipse((32-r//2-1,22-r//2-2,32+r//2+1,24),c)
  g.rect(32-r//2,20-r//4,32-r//2+2,22,(200,40,40)); g.rect(32+r//2-2,20-r//4,32+r//2,22,(200,40,40))
  for k in (-1,1):
    for dy in (0,6,12): g.line([(32+k*r//2,26+dy),(32+k*(r//2+8),30+dy)],BLK,1)
  return g
def beetle(c,kind='',shine=None):
  g=G()
  for k in (-1,1):
    for dy in (0,8,16): g.line([(32+k*10,30+dy),(32+k*20,26+dy+4),(32+k*24,34+dy)],BLK,2)
  g.ellipse((18,24,46,58),c); g.line([(32,26),(32,57)],sh(c,.6),1); g.ellipse((22,28,28,38),lt(c,.45) if not shine else shine)
  g.ellipse((24,16,40,28),sh(c,.75)); g.ellipse((27,10,37,18),sh(c,.6))
  if kind=='rhino': g.poly([(30,12),(34,12),(36,0),(31,2)],sh(c,.6)); g.poly([(30,18),(34,18),(33,10)],sh(c,.6))
  if kind=='stag': g.line([(28,12),(22,4),(26,0)],sh(c,.6),3); g.line([(36,12),(42,4),(38,0)],sh(c,.6),3)
  if kind=='long': g.line([(29,11),(14,2),(4,10),(2,22)],BLK,1); g.line([(35,11),(50,2),(60,10),(62,22)],BLK,1)
  else: g.line([(29,11),(24,4)],BLK,1); g.line([(35,11),(40,4)],BLK,1)
  if kind=='long':
    for y in (34,44): g.rect(22,y,26,y+2,WH); g.rect(38,y+3,42,y+5,WH)
  if kind=='fire': g.ellipse((22,44,42,58),(250,240,120)); g.ellipse((26,46,38,56),(255,255,200))
  if kind=='palmar':
    for (x,y) in ((26,36),(36,40),(30,48)): g.ellipse((x-2,y-2,x+2,y+2),(240,200,60))
  return g
def strider():
  g=G(); g.ellipse((4,48,60,60),(110,170,220)); 
  for k in (-1,1): g.line([(32,30),(32+k*22,20),(32+k*28,14)],BLK,1); g.line([(32,34),(32+k*24,44),(32+k*30,50)],BLK,1); g.line([(32,26),(32+k*8,18)],BLK,1)
  g.ellipse((28,20,36,44),(80,70,60)); 
  for (x,y) in ((4,14),(60,14),(2,50),(62,50)): g.ellipse((x-3,y-1,x+3,y+1),(180,220,245))
  return g
def scorpion():
  g=G(); c=(190,140,70)
  for k in (-1,1):
    for dy in (0,6,12): g.line([(32+k*8,36+dy),(32+k*18,40+dy)],sh(c,.7),2)
    g.line([(32+k*8,32),(32+k*18,24),(32+k*20,16)],c,3); g.ellipse((32+k*20-5,8,32+k*20+5,18),c)
  g.ellipse((24,28,40,54),c)
  pts=[(32,54),(36,58),(44,58),(52,52),(54,42),(50,34)]
  for (x,y) in pts: g.ellipse((x-3,y-3,x+3,y+3),c)
  g.poly([(48,30),(54,28),(50,36)],sh(c,.5)); return g
def spider(body,leg,mark=None,web=False):
  g=G()
  if web:
    for k in range(8): a=2*math.pi*k/8; g.line([(32,32),(32+30*math.cos(a),32+30*math.sin(a))],(220,225,230),1)
  for k in (-1,1):
    for i,(dy,ex) in enumerate(((-6,-14),(0,-4),(6,6),(12,16))): g.line([(32+k*4,30+dy//3),(32+k*16,22+dy),(32+k*26,30+ex)],leg,2)
  g.ellipse((27,22,37,32),sh(body,.8)); g.ellipse((24,30,40,50),body)
  if mark: g.rect(30,34,34,46,mark); g.rect(26,38,38,40,mark)
  return g
def centipede(c,house=False):
  g=G(); pts=[(10+k*4,32+8*math.sin(k*.7)) for k in range(12)]
  for (x,y) in pts:
    l=10 if house else 5
    g.line([(x,y),(x-2,y-l)],sh(c,.7) if not house else (200,190,170),1); g.line([(x,y),(x-2,y+l)],sh(c,.7) if not house else (200,190,170),1)
  for (x,y) in pts: g.ellipse((x-3,y-3,x+3,y+3),c)
  x,y=pts[-1]; g.ellipse((x,y-4,x+8,y+4),sh(c,.7)); g.line([(x+6,y-2),(x+14,y-10)],BLK,1); g.line([(x+6,y+2),(x+14,y+10)],BLK,1)
  return g
def hopper(c,cricket=False):
  g=G()
  g.line([(36,36),(52,18),(58,46)],sh(c,.75),3); g.line([(30,40),(26,50)],sh(c,.7),2); g.line([(22,38),(16,48)],sh(c,.7),2)
  if cricket: g.ellipse((10,24,50,44),c); g.line([(12,30),(0,8)],BLK,1); g.line([(14,30),(10,4)],BLK,1)
  else: g.poly([(6,30),(14,22),(52,26),(56,34),(14,38)],c); g.poly([(18,24),(52,26),(48,30),(18,28)],sh(c,.8)); g.line([(8,26),(2,10)],BLK,1)
  g.ellipse((4,24,16,36),c); g.rect(7,27,9,29,EYE); return g
def dragonfly():
  g=G(); w=(200,225,245)
  for y,l in ((18,26),(28,24)): g.ellipse((32-l,y-3,30,y+3),w); g.ellipse((34,y-3,32+l,y+3),w)
  g.rect(31,14,33,60,(50,140,170)); g.ellipse((27,8,37,18),(60,170,200)); g.rect(28,10,30,13,(30,70,90)); g.rect(34,10,36,13,(30,70,90))
  for y in range(30,60,5): g.rect(31,y,33,y,(30,80,100))
  return g
def roach():
  g=G(); c=(120,70,40)
  for k in (-1,1):
    for dy in (0,8,16): g.line([(32+k*10,26+dy),(32+k*22,24+dy+6)],BLK,1)
    g.line([(32+k*2,10),(32+k*20,0)],BLK,1)
  g.ellipse((20,14,44,60),c); g.line([(32,22),(32,58)],sh(c,.6),1); g.ellipse((24,10,40,22),(150,100,60)); g.ellipse((26,22,30,34),lt(c,.4)); return g
def snail():
  g=G(); g.poly([(4,52),(12,40),(50,42),(60,52)],(200,190,150)); g.line([(10,42),(4,28)],(200,190,150),2); g.line([(14,42),(12,28)],(200,190,150),2)
  g.ellipse((2,26,6,30),EYE); g.ellipse((10,26,14,30),EYE)
  g.ellipse((18,14,54,48),(180,120,70))
  for r,cc in ((12,(210,150,90)),(7,(170,110,60)),(3,(210,150,90))): g.ellipse((36-r,30-r,36+r,30+r),cc)
  return g
def golden_shine(g):
  for (x,y) in ((6,8),(56,10),(8,54),(58,56)): g.rect(x,y-2,x,y+2,(255,245,170)); g.rect(x-2,y,x+2,y,(255,245,170))
  return g
OTHER={'golden-jewel-beetle':lambda:golden_shine(beetle((230,180,40),'',(255,240,160))),'golden-rhinoceros-beetle':lambda:golden_shine(beetle((220,170,40),'rhino',(255,240,160))),
 'mountain-moth':lambda:moth((150,130,100)),'silkworm-moth':lambda:moth((240,236,225),True),'wild-silkworm-moth':lambda:moth((200,160,110)),
 'fruit-fly':lambda:fly((190,140,70),6),'medium-fly':lambda:fly((60,70,60),9),'hornet':lambda:bee((240,170,40),(60,40,30),1.0,(220,200,170)),'honeybee':lambda:bee((240,190,60),(70,50,30),.9),'bumblebee':lambda:bee((250,210,60),BLK,.8),
 'insect-rhinoceros-beetle':lambda:beetle((110,60,40),'rhino'),'stag-beetle':lambda:beetle((60,40,35),'stag'),'palmar-beetle':lambda:beetle((60,110,70),'palmar'),'insect-beetles':lambda:beetle((50,50,70)),
 'longhorn-beetle':lambda:beetle((40,40,50),'long'),'insect-jewel-beetle':lambda:beetle((40,170,120),'',(150,240,200)),'firefly':lambda:beetle((60,50,45),'fire'),'water-strider':strider,
 'scorpion':scorpion,'insect-spider':lambda:spider((70,60,55),(60,50,45)),'yellow-garden-spider':lambda:spider((240,200,60),BLK,BLK,True),'golden-silk-spider':lambda:spider((220,180,60),(60,50,40),(250,240,200),True),
 'insect-centipede':lambda:centipede((150,60,40)),'house-centipede':lambda:centipede((190,170,130),True),'grasshopper':lambda:hopper((120,180,70)),'camel-cricket':lambda:hopper((170,130,90),True),
 'dragonfly':dragonfly,'cockroach':roach,'snail':snail}
if __name__=="__main__":
  for line in open('bug_ids.txt',encoding='utf8'):
    id=line.split('\t')[0]
    k=next((k for k in sorted(OTHER,key=len,reverse=True) if id.endswith(k)),None)
    if k: g=OTHER[k]()
    else:
      k=next((k for k in sorted(B,key=len,reverse=True) if id.endswith(k)),None)
      if not k: print('MISS',id); continue
      base,edge,spot,pat,shape,hind=B[k]; g=butterfly(base,edge,spot,pat,shape,hind)
      if 'golden' in id: golden_shine(g)
    g.save('bug/'+id)
