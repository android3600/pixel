import sys,math,zlib
sys.path.insert(0,'.')
from px import G,sh,lt
import crimson_quests as Q
from crimson_misc import jar,doll,candle
from crimson_gather import mush
WH=(245,242,235); BLK=(40,36,44); GOLD=(232,190,82); EYE=(25,22,30); WOOD=(140,92,52); WOODD=(90,58,32); STEEL=(170,175,185); IRON=(100,104,116); STONE=(150,146,138)
RED=(190,45,45); PAPER=(240,225,185); PAPERD=(200,175,130); SKIN=(230,190,160)
def H(s): return zlib.crc32(s.encode())
HAIR=[(90,60,40),(40,35,35),(200,170,100),(150,80,40),(200,200,200),(170,60,40)]
CLOTH=[(150,40,50),(50,70,140),(60,110,70),(120,80,140),(170,130,60),(70,70,80),(100,90,70)]
def face(g,cx,top,h,s=1.0,orc=False):
  r=int(8*s); sk=SKIN if not orc else (120,150,90)
  g.poly([(cx-int(13*s),top+int(34*s)),(cx-int(11*s),top+int(20*s)),(cx+int(11*s),top+int(20*s)),(cx+int(13*s),top+int(34*s))],CLOTH[(h>>4)%7])
  g.ellipse((cx-r,top,cx+r,top+2*r+2),sk); hc=HAIR[h%6]
  style=(h>>8)%4
  if style==0: g.ellipse((cx-r-1,top-2,cx+r+1,top+r-1),hc)
  elif style==1: g.ellipse((cx-r-1,top-2,cx+r+1,top+r),hc); g.rect(cx-r-1,top+2,cx-r+2,top+2*r+4,hc); g.rect(cx+r-2,top+2,cx+r+1,top+2*r+4,hc)
  elif style==2: g.rect(cx-r,top-1,cx+r,top+3,hc)
  else: g.ellipse((cx-r-2,top-4,cx+r+2,top+r-2),(80,70,60)); g.rect(cx-r-3,top+r-4,cx+r+3,top+r-2,(80,70,60))
  g.px(cx-r//2,top+r+1,EYE); g.px(cx+r//2,top+r+1,EYE)
  if (h>>11)%3==0: g.rect(cx-r//2,top+r+5,cx+r//2,top+r+7,hc)
  if orc: g.px(cx-2,top+2*r,WH); g.px(cx+2,top+2*r,WH)
def poster(id,kind):
  g=G(); h=H(id)
  pc=PAPER if kind!='person' else [(240,225,185),(220,230,240),(240,215,215),(225,235,210)][h%4]
  g.rect(8,4,56,60,pc); g.rect(8,4,56,6,sh(pc,.85)); g.px(10,6,IRON); g.px(54,6,IRON)
  orc=any(k in id for k in('throk','ugmon','grok','orc','urg'))
  if kind=='bounty':
    g.rect(14,9,50,14,BLK); [g.px(x,11,pc) for x in range(16,49,3)]
    g.rect(16,18,48,46,lt(pc,.4)); face(g,32,22,h,.9,orc)
    for x in range(14,50,4): g.rect(x,50,x+2,51,PAPERD)
    g.rect(14,54,30,56,PAPERD); g.ellipse((38,48,52,60),RED); g.ellipse((41,51,49,57),lt(RED,.3))
  elif kind=='greymane':
    g.rect(14,9,50,14,(110,110,120)); g.rect(16,18,48,46,lt(pc,.4)); face(g,32,22,h,.9)
    g.poly([(40,46),(52,46),(52,58),(46,62),(40,58)],(110,110,120)); g.rect(14,50,34,51,PAPERD); g.rect(14,54,30,55,PAPERD)
  else:
    g.rect(12,8,52,44,[(170,200,230),(230,190,150),(200,220,180),(220,200,230),(240,220,160)][(h>>3)%5]); face(g,32,13,h,1.0,orc)
    g.rect(14,48,50,52,CLOTH[(h>>6)%7]); g.rect(18,55,46,56,PAPERD)
  return g
def memory(id):
  g=G(); h=H(id); k=Q.symkey(id)
  reg=[('pailune',(140,200,240)),('demeniss',(120,150,230)),('hernand',(240,180,120)),('delesyia',(180,230,160)),('calphade',(240,200,140)),('greymane',(200,200,215))]
  c=next((v for kk,v in reg if kk in id),[(170,140,240),(140,200,230),(240,170,200),(200,230,160)][h%4])
  g.poly([(32,2),(50,18),(54,40),(36,62),(14,52),(8,26),(20,8)],c); g.poly([(32,2),(50,18),(32,30),(20,8)],lt(c,.4)); g.poly([(14,52),(36,62),(32,30)],sh(c,.75))
  g.ellipse((16,16,48,48),lt(c,.55))
  KW=[('tree','tree'),('farm','tree'),('harvest','bowl'),('firefl','sun'),('fire','fire'),('burn','fire'),('mound','grave'),('grave','grave'),('tomb','grave'),('vault','door'),('watchtower','shield'),
      ('fort','shield'),('castle','crown'),('manor','crown'),('church','shrine'),('temple','shrine'),('ship','ship'),('harbor','ship'),('port','ship'),('lake','wave'),('river','wave'),('sea','wave'),
      ('well','wave'),('mine','gem'),('quarry','gem'),('hatchery','egg'),('nest','egg'),('child','child'),('kitchen','bowl'),('tavern','mug'),('inn','mug'),('library','book'),('school','book'),
      ('forest','tree'),('wood','tree'),('cave','dark'),('night','moon'),('moon','moon'),('wolf','skull'),('bear','skull')]
  s=next((v for kk,v in KW if kk in id),None) or ('star' if k=='star' else k)
  if s=='tree': g.rect(31,30,33,42,WOOD); g.ellipse((24,18,40,32),(80,150,80))
  elif s=='egg': g.ellipse((26,20,38,40),(245,235,210)); g.px(30,26,(200,180,150))
  else: Q.sym(g,s,32,32)
  for (x,y) in ((6,4),(58,10),(4,60)): g.rect(x,y-2,x,y+2,WH); g.rect(x-2,y,x+2,y,WH)
  return g
def boss(id):
  g=G(); h=H(id); c=[(150,60,60),(90,60,140),(60,100,140),(130,110,60),(80,80,90)][h%5]
  g.ellipse((4,4,60,60),(40,30,50)); g.ellipse((8,8,56,56),sh(c,.5))
  orc=any(k in id for k in('orc','muskan','throk','kharzek','urg','grok'))
  # 실루엣
  sil=(25,20,30); hx=32
  g.poly([(14,58),(18,36),(46,36),(50,58)],sil); g.ellipse((22,14,42,38),sil)
  st=(h>>4)%5
  if st==0: g.poly([(22,20),(14,6),(26,16)],sil); g.poly([(42,20),(50,6),(38,16)],sil)
  elif st==1: g.poly([(22,14),(26,4),(30,12),(34,2),(38,12),(42,4)],sil)
  elif st==2: g.rect(20,12,44,18,sil)
  elif st==3: g.line([(44,40),(56,14)],(170,175,185),2)
  else: g.poly([(10,40),(4,20),(18,34)],sil); g.poly([(54,40),(60,20),(46,34)],sil)
  ec=[(240,60,50),(250,200,60),(150,220,250),(200,120,255)][(h>>8)%4]
  g.rect(26,24,29,26,ec); g.rect(35,24,38,26,ec)
  g.line([(6,58),(18,46)],STEEL,2); g.line([(58,58),(46,46)],STEEL,2)
  return g
def archive(id):
  g=G(); h=H(id); n=int(''.join(ch for ch in id.split('-')[-1] if ch.isdigit()) or 0)
  c=[(110,60,50),(60,80,120),(70,100,70),(110,90,140)][n%4]
  g.rect(12,6,52,58,STONE); g.rect(14,8,50,56,lt(STONE,.2)); g.poly([(12,6),(32,0),(52,6)],STONE)
  g.rect(18,12,46,16,c)
  for y in range(22,50,5): g.line([(18,y),(46-((y*7+n)%10),y)],sh(STONE,.6),1)
  d=n%10; t=n//10
  for i in range(t): g.rect(18+i*4,50,20+i*4,53,GOLD)
  for i in range(d): g.rect(46-i*3,51,47-i*3,52,c)
  return g
def book(c,icon=None,h=0):
  g=G(); g.rect(12,6,50,58,c); g.rect(12,6,16,58,sh(c,.7)); g.rect(48,8,52,56,(240,230,200)); g.rect(20,12,44,14,GOLD); g.rect(20,50,44,52,GOLD)
  if icon: Q.sym(g,icon,33,32)
  else: g.ellipse((26,26,40,40),GOLD); g.ellipse((29,29,37,37),c)
  return g
def letter(c,seal=RED,h=0):
  g=G(); g.rect(6,16,58,52,c); g.line([(6,16),(32,36),(58,16)],sh(c,.8),1); g.line([(6,52),(26,34)],sh(c,.85),1); g.line([(58,52),(38,34)],sh(c,.85),1)
  g.ellipse((26,30,38,42),seal); g.ellipse((29,33,35,39),lt(seal,.3)); return g
def note(c,h=0,lines=True,mark=None):
  g=G(); g.poly([(10,6),(50,4),(56,56),(14,60)],c); g.poly([(44,4),(50,4),(52,12)],sh(c,.85))
  for i,y in enumerate(range(14,50,6)): g.line([(16,y),(48-((h>>i)%3)*4,y-1)],sh(c,.6),1)
  if mark=='x': g.line([(36,40),(44,48)],RED,2); g.line([(44,40),(36,48)],RED,2)
  return g
def scroll(c,seal=None,h=0):
  g=G(); g.rect(12,10,52,54,c); g.ellipse((8,6,18,16),sh(c,.85)); g.rect(8,6,56,12,sh(c,.85)); g.ellipse((46,6,58,16),sh(c,.85))
  g.ellipse((8,50,18,60),sh(c,.85)); g.rect(8,52,56,58,sh(c,.85)); g.ellipse((46,50,58,60),sh(c,.85))
  for y in range(18,46,5): g.line([(18,y),(46-((h>>(y%7))%3)*3,y)],sh(c,.6),1)
  if seal: g.ellipse((40,40,52,52),seal)
  return g
def tmap(id,h):
  g=G(); g.poly([(6,10),(58,6),(56,58),(8,54)],PAPER)
  n=int(''.join(ch for ch in id.split('-')[-1] if ch.isdigit()) or 1)
  cut=[(6,10),(58,6),(56,58),(8,54)]
  g.line([(14,44),(22,30),(34,34),(44,20)],(170,80,60),1)
  for (x,y) in ((24,18),(40,40),(16,24)): g.poly([(x-4,y+3),(x,y-3),(x+4,y+3)],(120,140,90))
  g.line([(40,16),(48,24)],RED,2); g.line([(48,16),(40,24)],RED,2)
  # 조각 번호 표시: 잘린 모서리
  q=n%4; corners=[(6,10),(58,6),(56,58),(8,54)]; cx,cy=corners[q]; g.poly([(cx,cy),(cx+(16 if cx<32 else -16),cy),(cx,cy+(16 if cy<32 else -16))],None) if False else None
  for y in range(64):
    for x in range(64):
      if q==0 and x+y<26: g.g[y][x]=None
      if q==1 and (63-x)+y<26: g.g[y][x]=None
      if q==2 and (63-x)+(63-y)<26: g.g[y][x]=None
      if q==3 and x+(63-y)<26: g.g[y][x]=None
  for i in range(min(n,9)): g.rect(14+i*4,50,15+i*4,51,(120,90,60))
  return g
def blueprint(h):
  g=G(); BP=(46,86,150); g.rect(6,6,58,58,BP)
  for k in range(10,58,8): g.rect(k,8,k,57,sh(BP,.85)); g.rect(7,k,57,k,sh(BP,.85))
  s=h%4; L=(190,220,250)
  if s==0: g.ellipse((20,20,44,44),L); g.ellipse((24,24,40,40),BP); g.ellipse((30,30,34,34),L)
  elif s==1: g.rect(18,26,46,40,L); g.rect(20,28,44,38,BP); g.line([(46,33),(54,33)],L,1); g.ellipse((22,40,30,48),L); g.ellipse((36,40,44,48),L)
  elif s==2: g.poly([(32,14),(46,40),(18,40)],L); g.poly([(32,20),(41,37),(23,37)],BP); g.rect(30,40,34,50,L)
  else: g.line([(14,34),(50,34)],L,1); g.poly([(22,34),(32,20),(42,34)],L); g.poly([(25,33),(32,23),(39,33)],BP); g.line([(18,40),(46,40)],L,1)
  g.poly([(48,58),(58,48),(58,58)],(230,226,210)); return g
def stone_tab(h,mural=False):
  g=G(); c=(140,135,125)
  if mural: g.rect(4,10,60,54,c); g.rect(6,12,58,52,lt(c,.15)); g.ellipse((14,22,26,40),(110,90,80)); g.ellipse((36,22,48,40),(110,90,80)); g.poly([(14,22),(16,14),(20,22)],(110,90,80)); g.poly([(36,22),(38,14),(42,22)],(110,90,80)); g.rect(10,44,54,46,(170,80,60))
  else:
    g.poly([(14,58),(14,14),(32,4),(50,14),(50,58)],c); g.poly([(16,56),(16,15),(32,6),(48,15),(48,56)],lt(c,.15))
    for y in range(20,52,5): g.line([(20,y),(44-((h>>(y%9))%3)*3,y)],sh(c,.6),1)
  return g
OBJ={
 'shai-pendant':lambda h:(lambda g:(g.line([(20,6),(32,26),(44,6)],GOLD,1),g.ellipse((22,24,42,44),(120,200,220)),g.ellipse((26,28,34,36),(220,250,255)),g)[-1])(G()),
 'greymanes-token':lambda h:(lambda g:(g.ellipse((10,10,54,54),(150,150,160)),g.ellipse((14,14,50,50),(190,190,200)),g.poly([(22,22),(32,18),(42,22),(42,36),(32,44),(22,36)],(110,110,120)),g)[-1])(G()),
 'mystical-pine-mushroom':lambda h:mush('pine'),'poison-soaked-oakwood':lambda h:(lambda g:([g.ellipse((x-3,y-3,x+3,y+3),(150,90,200)) for (x,y) in ((44,10),(52,30))],g)[1])(mush('oak')),
 'mask-devil':lambda h:(lambda g:(g.ellipse((12,10,52,56),(180,40,40)),g.poly([(12,20),(6,2),(22,14)],(180,40,40)),g.poly([(52,20),(58,2),(42,14)],(180,40,40)),g.ellipse((18,24,28,32),BLK),g.ellipse((36,24,46,32),BLK),g.rect(24,42,40,46,BLK),g)[-1])(G()),
 'piece-':lambda h:(lambda g:(g.poly([(10,40),(22,14),(46,10),(56,30),(40,56),(16,54)],[(150,146,138),(140,100,70),(120,130,150),(170,150,120)][h%4]),g.line([(22,24),(40,40)],(90,80,70),1),g)[-1])(G()),
 'sharp-dagger':lambda h:(lambda g:(g.poly([(14,50),(44,14),(50,12),(48,18),(18,54)],STEEL),g.rect(10,48,20,54,GOLD),g.line([(6,58),(14,50)],WOOD,3),g)[-1])(G()),
 'devil-reed-field-doll':lambda h:(lambda g:(g.poly([(24,6),(20,0),(28,4)],(180,40,40)),g.poly([(40,6),(44,0),(36,4)],(180,40,40)),g)[2])(doll((150,110,70))),
 'serkis-seal':lambda h:Q.contract('bank') if False else (lambda g:(g.ellipse((10,10,54,54),(140,40,60)),g.ellipse((16,16,48,48),(180,70,90)),Q.sym(g,'crown',32,32),g.rect(28,2,36,12,WOOD),g)[-1])(G()),
 'merchant-delivery-seal':lambda h:(lambda g:(g.ellipse((10,10,54,54),(150,100,50)),g.ellipse((16,16,48,48),(190,140,80)),Q.sym(g,'ship',32,32),g.rect(28,2,36,12,WOOD),g)[-1])(G()),
 'receipt':lambda h:note(WH,h),'ledger':lambda h:book((120,80,50),'book'),'guard-letter':lambda h:letter(PAPER),'report':lambda h:scroll(PAPER,(60,90,160),h),'proof-of-stay':lambda h:note(PAPER,h),'trade-schedule':lambda h:scroll(PAPER,None,h),
 'pororin-relic':lambda h:(lambda g:(g.ellipse((14,14,50,50),(240,180,200)),[g.ellipse((32+12*math.cos(a)-6,32+12*math.sin(a)-6,32+12*math.cos(a)+6,32+12*math.sin(a)+6),(250,210,225)) for a in [i*2*math.pi/5 for i in range(5)]],g.ellipse((26,26,38,38),GOLD),g)[-1])(G()),
 'fruit-of-life':lambda h:(lambda g:(g.ellipse((12,16,52,58),(220,60,90)),g.ellipse((18,22,28,32),(250,160,180)),g.line([(32,16),(32,6)],WOOD,2),g.poly([(33,10),(48,4),(42,14)],(90,180,80)),[g.px(x,y,(255,245,170)) for (x,y) in ((8,8),(56,12),(54,56))],g)[-1])(G()),
 'plague-remedy':lambda h:jar((120,200,140),'bottle'),'power-core':lambda h:(lambda g:(g.rect(18,10,46,54,IRON),g.rect(22,16,42,48,(250,200,60)),g.rect(26,20,38,44,(255,240,160)),g.rect(14,6,50,10,STEEL),g.rect(14,54,50,58,STEEL),g)[-1])(G()),
 'mysterious-elixir':lambda h:jar((160,90,220),'bottle'),'nahab-pendant':lambda h:(lambda g:(g.line([(20,6),(32,24),(44,6)],GOLD,1),g.poly([(32,22),(44,34),(32,52),(20,34)],(200,60,60)),g)[-1])(G()),
 'nobles-hat':lambda h:(lambda g:(g.ellipse((4,36,60,50),(90,40,80)),g.ellipse((16,16,48,44),(110,50,100)),g.rect(16,34,48,38,GOLD),g.poly([(44,30),(58,10),(52,32)],WH),g)[-1])(G()),
 'maegu-talisman':lambda h:(lambda g:(g.rect(20,4,44,60,(240,210,90)),g.line([(26,12),(38,20),(26,28),(38,36),(26,44)],RED,2),g)[-1])(G()),
 'maegu-censer':lambda h:(lambda g:(g.ellipse((14,26,50,54),(170,130,60)),g.rect(12,24,52,30,(150,110,50)),g.rect(26,54,38,58,(150,110,50)),[g.line([(x,22),(x+3,8),(x,2)],(200,200,210),1) for x in (24,32,40)],g)[-1])(G()),
 'maegu-bells':lambda h:(lambda g:(g.line([(32,4),(32,30)],WOOD,2),[g.ellipse((x-6,y-6,x+6,y+6),GOLD) for (x,y) in ((22,36),(32,44),(42,36),(26,52),(38,52))],g.poly([(32,4),(40,10),(32,14)],RED),g)[-1])(G()),
 'old-wooden-doll':lambda h:doll((170,120,70)),'abacus':lambda h:(lambda g:(g.rect(8,14,56,50,WOOD),g.rect(12,18,52,46,(220,200,160)),g.rect(12,26,52,27,WOOD),[g.line([(12,y),(52,y)],WOODD,1) for y in (21,32,38,43)],[g.ellipse((x-2,y-2,x+2,y+2),(150,60,40)) for (x,y) in ((18,21),(26,21),(22,32),(30,38),(40,43),(46,32),(34,43))],g)[-1])(G()),
 'ponytail-ticket':lambda h:(lambda g:(g.rect(6,18,58,46,(240,200,220)),[g.ellipse((4,y-2,8,y+2),None) for y in (24,32,40)],g.ellipse((22,22,40,40),(80,50,40)),g.poly([(38,28),(52,40),(48,44),(36,34)],(80,50,40)),g)[-1])(G()),
 'hair-ticket':lambda h:(lambda g:(g.rect(6,18,58,46,(220,230,245)),g.ellipse((24,22,40,40),(80,50,40)),g)[-1])(G()),
 'scales-of-fairness':lambda h:(lambda g:(g.rect(31,10,33,54,GOLD),g.line([(12,16),(52,16)],GOLD,2),g.line([(14,16),(10,34)],GOLD,1),g.line([(14,16),(18,34)],GOLD,1),g.ellipse((6,32,22,40),GOLD),g.ellipse((42,32,58,40),GOLD),g.line([(50,16),(46,34)],GOLD,1),g.line([(50,16),(54,34)],GOLD,1),g.rect(22,52,42,58,GOLD),g)[-1])(G()),
 'sawed-off-horns':lambda h:(lambda g:(g.poly([(8,50),(14,30),(26,20),(30,28),(20,36),(18,54)],(220,210,180)),g.poly([(56,50),(50,30),(38,20),(34,28),(44,36),(46,54)],(220,210,180)),g.rect(8,50,18,54,(170,160,140)),g.rect(46,50,56,54,(170,160,140)),g)[-1])(G()),
 'surcoat':lambda h:(lambda g:(g.poly([(16,6),(48,6),(54,58),(10,58)],(60,80,140)),g.poly([(24,6),(40,6),(32,14)],None) if False else None,g.poly([(24,22),(40,22),(40,36),(32,44),(24,36)],GOLD),g.poly([(27,25),(37,25),(37,35),(32,40),(27,35)],RED),g)[-1])(G()),
 'deer-antler-crown':lambda h:(lambda g:(g.ellipse((14,30,50,50),(180,160,120)),g.ellipse((18,34,46,46),None) if False else None,[g.line([(x,34),(x+(x-32)//2,10),(x+(x-32)//2+4,6)],(220,205,170),2) for x in (20,26,38,44)],g)[-1])(G()),
 'myurdins-ring':lambda h:(lambda g:(g.ellipse((14,22,50,58),GOLD),g.ellipse((20,28,44,52),None),g.ellipse((24,10,40,28),(60,160,110)),g.ellipse((27,13,33,19),(170,240,200)),g)[-1])(G()),
 'kuku-bird-egg':lambda h:(lambda g:(g.ellipse((16,8,48,58),(250,235,190)),[g.ellipse((x-3,y-3,x+3,y+3),(230,170,90)) for (x,y) in ((26,20),(38,30),(28,40),(36,50))],g)[-1])(G()),
 'wyvern-egg':lambda h:(lambda g:(g.ellipse((14,6,50,58),(110,160,120)),[g.poly([(x-4,y),(x,y-5),(x+4,y)],(80,120,90)) for (x,y) in ((26,20),(38,28),(28,38),(38,48))],g)[-1])(G()),
 'childs-boots':lambda h:(lambda g:(g.poly([(10,14),(24,14),(24,44),(34,46),(34,56),(10,56)],(150,100,60)),g.poly([(32,10),(46,10),(46,40),(56,42),(56,52),(32,52)],(170,120,70)),g)[-1])(G()),
 'hexe-pendant':lambda h:(lambda g:(g.line([(20,6),(32,22),(44,6)],(180,180,190),1),g.poly([(32,20),(44,28),(44,42),(32,50),(20,42),(20,28)],(110,60,140)),g.ellipse((28,30,36,38),(220,180,255)),g)[-1])(G()),
 'baby-cradle':lambda h:(lambda g:(g.ellipse((8,20,56,52),WOOD),g.ellipse((12,22,52,40),(240,220,200)),g.line([(10,52),(16,58)],WOODD,2),g.line([(54,52),(48,58)],WOODD,2),g.line([(12,58),(52,58)],WOODD,2),g)[-1])(G()),
 'dark-red-goblet':lambda h:jar((120,30,40),'cup'),'scorched-mirror':lambda h:(lambda g:(g.ellipse((12,4,52,48),(100,70,50)),g.ellipse((16,8,48,44),(150,160,170)),g.ellipse((20,14,34,30),(60,55,50)),g.rect(28,48,36,60,(100,70,50)),g)[-1])(G()),
 'mask-of-liberation':lambda h:(lambda g:(g.ellipse((12,10,52,54),WH),g.ellipse((18,24,28,32),BLK),g.ellipse((36,24,46,32),BLK),g.line([(32,10),(32,54)],(200,60,60),2),g)[-1])(G()),
 'clue-from':lambda h:note(PAPER,h,mark='x'),'thiefs-':lambda h:(lambda g:(g.poly([(12,22),(20,18),(22,26)],BLK),g)[1])(note((235,225,200),h)),
 'shoreline-memories-table':lambda h:(lambda g:(g.ellipse((6,16,58,36),(190,150,100)),g.rect(12,26,16,56,WOOD),g.rect(48,26,52,56,WOOD),g.ellipse((20,18,30,26),(240,230,220)),g.ellipse((34,20,42,26),(220,170,160)),g)[-1])(G()),
 'bio-power-source':lambda h:book((60,120,90),'gear'),'reventine-exclusive':lambda h:scroll(PAPER,(150,60,150),h),'warning-sign':lambda h:(lambda g:(g.rect(30,30,34,60,WOOD),g.poly([(32,4),(58,40),(6,40)],(240,200,60)),g.rect(30,16,34,30,BLK),g.rect(30,33,34,36,BLK),g)[-1])(G()),
 'crosshatched-bell':lambda h:(lambda g:(g.poly([(22,14),(42,14),(46,44),(52,52),(12,52),(18,44)],(170,150,90)),g.line([(22,20),(42,44)],sh((170,150,90),.7),1),g.line([(42,20),(22,44)],sh((170,150,90),.7),1),g.ellipse((28,50,36,58),(120,100,60)),g)[-1])(G()),
}
DOCK=[('설화집','book'),('서적','book'),('교본','book'),('도서','book'),('금서','book'),('매뉴얼','book'),('설명서','book'),('일지','book'),('장부','book'),('등록부','book'),
 ('편지','letter'),('서신','letter'),('초대장','letter'),('쪽지','note'),('메모','note'),('명단','scroll'),('지도 조각','tmap'),('지도','tmap'),('설계','blueprint'),('도면','blueprint'),
 ('비문','stone'),('석각','stone'),('벽화','mural'),('포스터','poster'),('공고','scroll'),('전단','poster'),('수배문','bounty'),('경고','scroll')]
def keepsake(id,sub,name):
  h=H(id)
  if sub=='현상수배 전단' or 'bounty-poster' in id: return poster(id,'bounty')
  if 'greymanes-bounty-notice' in id: return poster(id,'greymane')
  if sub in('개인 포스터','개인·스토리 포스터') or 'person-poster' in id or ('poster' in id and sub in('포스터',)): return poster(id,'person')
  if sub=='기억 조각': return memory(id)
  if sub=='보스 재전투 기억': return boss(id)
  if sub=='아카이브 기록': return archive(id)
  for k,f in OBJ.items():
    if k in id: return f(h)
  t=next((v for k,v in DOCK if k in sub),None)
  c=[(110,60,50),(60,80,120),(70,100,70),(110,90,140),(140,100,50),(90,90,100),(130,50,70)][h%7]
  pc=[(240,225,185),(235,230,215),(225,210,170)][(h>>3)%3]
  if t=='book' or sub in('제작·기록 도서',): return book(c,Q.symkey(id) if Q.symkey(id)!='star' else None,h)
  if t=='letter': return letter(pc,[RED,(60,90,160),(60,130,70),(150,100,40)][(h>>5)%4])
  if t=='note': return note(pc,h)
  if t=='tmap': return tmap(id,h)
  if t=='blueprint': return blueprint(h)
  if t=='stone': return stone_tab(h)
  if t=='mural': return stone_tab(h,True)
  if t=='poster':
    if '서커스' in sub: g=poster(id,'person'); g.poly([(14,8),(32,2),(50,8)],(200,60,60)); return g
    if '모집' in sub or '의뢰' in sub or '광고' in sub: g=scroll(pc,None,h); Q.sym(g,Q.symkey(id),32,26); return g
    return poster(id,'person')
  if t=='bounty': return poster(id,'bounty')
  if sub in('승전 공고',): g=scroll(pc,GOLD,h); Q.sym(g,'crown',32,24); return g
  if sub in('세바스찬의 일지',): return book((80,60,50),'map',h)
  if sub in('퀘스트 기록','기록물','문서·학술 기록','문서','연구 일지','연구 기록','수사 기록','조사 기록','작업 기록','여행 기록','항해 기록') or True:
    k=Q.symkey(id)
    if (h>>2)%2: return book(c,k if k!='star' else None,h)
    g=scroll(pc,[RED,(60,90,160),(60,130,70),None][(h>>6)%4],h)
    if k!='star': Q.sym(g,k,30,26)
    return g
if __name__=="__main__":
  for line in open('ks_ids.txt',encoding='utf8'):
    id,sub,name=line.split('\t')[:3]
    keepsake(id,sub,name).save('ks/'+id)
