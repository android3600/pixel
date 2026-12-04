import sys,zlib,re
sys.path.insert(0,'.')
from px import G,sh,lt
GOLD=(232,190,82); GOLDD=(170,120,40); VIO=(150,80,220); VIOL=(205,160,255); STONE=(70,62,86); STONED=(48,42,60)
WHITE=(235,235,240); SEA=(40,110,170); SEAL=(110,190,230); SAND=(214,190,130); WEED=(60,150,90)
TINT={'hernand':(150,60,60),'demeniss':(60,90,160),'pailune':(60,130,90),'delesyia':(170,130,60)}
def h(s): return zlib.crc32(s.encode())
# ---- 심볼 (중앙 32,28 부근) ----
def sym(g,t,c=GOLD,d=GOLDD):
  if t=='검' or t=='특수 무기':
    g.rect(31,12,33,36,lt(c,.4)); g.rect(26,36,38,38,d); g.rect(31,39,33,44,d)
    if t=='특수 무기': g.poly([(32,12),(36,20),(28,20)],VIOL)
  elif t=='방패': g.poly([(22,14),(42,14),(42,30),(32,42),(22,30)],c); g.poly([(26,18),(38,18),(38,29),(32,37),(26,29)],d)
  elif t=='활': g.line([(26,12),(34,20),(36,28),(34,36),(26,44)],c,3); g.line([(26,12),(26,44)],WHITE,1); g.line([(24,28),(42,28)],d,2); g.poly([(42,25),(46,28),(42,31)],WHITE)
  elif t=='창': g.line([(32,44),(32,18)],d,2); g.poly([(32,10),(36,20),(32,24),(28,20)],lt(c,.3))
  elif t=='양손 무기': g.line([(32,44),(32,12)],d,2); g.poly([(33,13),(44,10),(46,20),(44,28),(33,24)],lt(c,.3))
  elif t=='작전': g.line([(26,44),(26,12)],d,2); g.poly([(27,12),(42,16),(27,24)],(200,60,60)); g.poly([(27,12),(42,16),(30,15)],(230,100,90))
  elif t=='전투': g.line([(22,14),(42,40)],lt(c,.4),3); g.line([(42,14),(22,40)],lt(c,.4),3); g.rect(20,38,25,41,d); g.rect(39,38,44,41,d)
  elif t=='사냥': g.poly([(32,10),(40,22),(36,40),(32,44),(28,40),(24,22)],WHITE); g.line([(32,14),(32,44)],d,1); g.poly([(26,24),(32,30),(32,34),(26,30)],(200,200,210))
  elif t=='훈련': g.ellipse((20,14,44,38),(200,60,60)); g.ellipse((24,18,40,34),WHITE); g.ellipse((28,22,36,30),(200,60,60)); g.line([(32,26),(46,12)],d,2)
  elif t=='특수 장비':
    for a in range(8):
      import math; x=32+11*math.cos(a*math.pi/4); y=27+11*math.sin(a*math.pi/4); g.rect(int(x)-2,int(y)-2,int(x)+2,int(y)+2,c)
    g.ellipse((22,17,42,37),c); g.ellipse((28,23,36,31),STONED)
  elif t=='레이피어와 방패': g.line([(24,40),(42,12)],lt(c,.5),1); g.line([(25,41),(43,13)],lt(c,.5),1); g.ellipse((20,24,34,40),d); g.ellipse((23,27,31,37),c)
  elif t=='말': g.ellipse((20,12,44,40),c); g.ellipse((26,18,38,40),STONE); g.rect(20,32,26,40,c); g.rect(38,32,44,40,c)
  elif t=='생활': g.poly([(32,10),(44,22),(40,36),(32,42),(24,36),(20,22)],(90,180,90)); g.line([(32,14),(32,44)],(40,100,50),1)
  elif t=='대포': g.ellipse((22,16,42,36),(60,60,70)); g.ellipse((26,19,32,25),(130,130,140)); g.line([(38,18),(44,10)],SAND,2); g.px(45,9,(255,180,60)); g.px(44,8,(255,220,90))
  elif t=='거래': g.ellipse((20,14,44,38),c); g.ellipse((24,18,40,34),d); g.rect(31,20,33,32,c); g.rect(28,22,36,23,c); g.rect(28,29,36,30,c)
  elif t=='총기': g.rect(18,20,44,24,(90,90,100)); g.rect(18,20,24,26,d); g.poly([(36,24),(44,24),(42,36),(36,36)],d); g.rect(30,25,32,30,(90,90,100))
  elif t=='법 위에': g.ellipse((22,16,42,36),WHITE); g.rect(24,23,30,26,STONED); g.rect(34,23,40,26,STONED); g.line([(28,32),(36,32)],STONED,1); g.line([(22,40),(42,40)],(200,60,60),2)
  else: # 변화와 도전 등: 별
    g.poly([(32,10),(36,22),(46,22),(38,29),(41,41),(32,34),(23,41),(26,29),(18,22),(28,22)],VIOL); g.poly([(32,16),(34,23),(30,23)],WHITE)
ROM={'I':1,'II':2,'III':3,'IV':4,'V':5,'VI':6,'VII':7,'VIII':8,'IX':9,'X':10}
def relic(id,name):
  p=name.split(' · '); m=re.match(r'(.*?) ([IVX]+)$',p[1] if len(p)>1 else ''); t=m.group(1) if m else (p[1] if len(p)>1 else ''); n=ROM.get(m.group(2),1) if m else 1
  reg=id.split('-')[2] if id.split('-')[2]!='abyss' else id.split('-')[3]
  base=TINT.get(reg,STONE); g=G()
  g.poly([(14,58),(14,16),(20,8),(44,8),(50,16),(50,58)],VIO)   # 빛나는 테두리
  g.poly([(16,56),(16,17),(21,10),(43,10),(48,17),(48,56)],sh(base,.6) if base!=STONE else STONE)
  g.rect(18,48,46,54,STONED)
  for k in range(n):
    x=32-(n-1)*2+k*4; g.rect(x,50,x+1,52,VIOL)
  sym(g,t)
  # 봉인 사슬
  for x in range(14,51,4): g.rect(x,44,x+2,46,(150,150,160))
  return g
def badge(id,name,water):
  g=G(); c=hc=h(id)
  g.ellipse((8,8,56,56),GOLD); g.ellipse((11,11,53,53),SEA if water else (40,70,120))
  g.rect(12,40,52,52,SEAL if not water else (30,80,140))
  for x in range(12,52,6): g.rect(x,40,x+2,41,SEAL)
  k=id.split('challenge-')[1]
  if not water: # 배
    g.poly([(18,36),(46,36),(42,42),(22,42)],(140,90,50)); g.line([(32,36),(32,16)],(90,60,40),2)
    g.poly([(33,17),(44,32),(33,32)],WHITE); g.poly([(31,19),(22,32),(31,32)],(230,225,210))
    if 'prow' in k or 'swift' in k: g.poly([(46,36),(52,38),(42,42)],(150,150,160))
    if 'collector' in k or 'expansion' in k: g.ellipse((40,14,50,24),GOLD); g.rect(44,16,46,22,GOLDD)
    if 'taste' in k: g.ellipse((14,16,22,22),(240,140,80))
    if 'dots' in k:
      for x in (16,24,44): g.rect(x,46,x+2,48,WHITE)
  else: # 물고기 + 물결
    fc=[(240,140,80),(120,200,230),(230,200,90),(200,120,200)][hc%4]
    g.ellipse((20,22,40,34),fc); g.poly([(38,28),(46,22),(46,34)],fc); g.px(24,26,(20,20,30)); g.px(25,26,(20,20,30))
    if 'depth' in k or 'deep' in k or 'edge' in k: g.ellipse((44,44,48,48),VIOL); g.ellipse((16,44,20,48),VIOL)
    if 'veins' in k: g.poly([(16,48),(22,42),(26,48)],(160,160,170)); g.rect(20,45,21,46,GOLD)
    if 'showdown' in k or 'victory' in k: g.line([(42,12),(50,20)],WHITE,2); g.line([(50,12),(42,20)],WHITE,2)
    if 'feast' in k or 'takes' in k: g.ellipse((14,12,20,18),(240,140,80)); g.ellipse((44,12,50,18),(230,200,90))
    if 'footprints' in k:
      for x in (16,28,40): g.ellipse((x,44,x+5,48),WHITE)
  for x in range(14,52,2): g.px(x,38+(x//2)%2,WHITE)
  return g
def ruin(id):
  g=G(); v=h(id)
  g.rect(6,10,58,58,(30,80,140)); g.rect(6,10,58,20,(40,100,160))
  g.poly([(6,58),(6,50),(20,46),(40,48),(58,44),(58,58)],SAND)
  # 기둥(부서짐)
  for i,x in enumerate((16,30,44)):
    top=20+((v>>(i*3))%5)*4
    g.rect(x,top,x+6,50,(190,180,160)); g.rect(x+1,top,x+2,50,(220,212,195)); g.poly([(x,top),(x+6,top),(x+4,top-3),(x+1,top+1)],(190,180,160))
  g.rect(12,18,52,22,(170,160,140)) if v%3==0 else None
  for x in (10,26,52): g.line([(x,58),(x-2,50),(x+1,44),(x-1,38)],WEED,2)
  for (x,y) in ((24,16),(26,12),(40,14),(42,26)): g.px(x,y,SEAL); g.px(x+1,y-1,SEAL)
  g.ellipse((46,30,54,38),VIOL); g.ellipse((48,32,52,36),(205,160,255))
  return g
if __name__=="__main__":
  for line in open('ab_ids.txt',encoding='utf8'):
    id,sub,name=line.rstrip('\n').split('\t')
    if id.startswith('crimson-sealed-'): g=relic(id,name)
    elif id.startswith('crimson-voyage'): g=badge(id,name,False)
    elif 'swimming' in id: g=badge(id,name,True)
    else: g=ruin(id)
    g.save('ab/'+id)
