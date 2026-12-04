# GTA6 차량 아이콘 (기본 차량·특별 차량·와이먼 클래식카). 옆모습, 앞이 왼쪽.
import sys,re,zlib,math
sys.path.insert(0,'.')
from px import G,sh,lt
src=open('vehicles.py',encoding='utf8').read().split("os.chdir('veh')")[0].replace('return g.save(name)','return g')
V={}; exec(src,V)
car,bike_,PAL,TY,RIM,RIMd,GL,GLH,HL,TL=V['car'],V['bike'],V['PAL'],V['TY'],V['RIM'],V['RIMd'],V['GL'],V['GLH'],V['HL'],V['TL']
EYE=(25,22,30); WH=(245,242,235); BLK=(40,36,44); GOLD=(232,190,82); STEEL=(170,175,185); IRON=(100,104,116)
WATER=(70,140,200); WATERL=(140,200,230)
def H(s): return zlib.crc32(s.encode())
def wheel(g,cx,cy,r):
  g.ellipse((cx-r,cy-r,cx+r,cy+r),TY); g.ellipse((cx-r//2,cy-r//2,cx+r//2,cy+r//2),RIM); g.rect(cx-1,cy-1,cx+1,cy+1,RIMd)
def water(g,y=50): g.rect(0,y,63,y+3,WATER); g.rect(0,y,63,y,WATERL)
def boat(c,kind='speed'):
  g=G(); lo=sh(c,.65)
  if kind=='sail':
    g.line([(32,6),(32,40)],STEEL,1); g.poly([(33,8),(54,38),(33,38)],WH); g.poly([(31,12),(14,38),(31,38)],lt(c,.6))
    g.poly([(6,40),(58,40),(52,50),(12,50)],c); g.rect(6,40,58,41,lt(c,.4)); water(g,48); return g
  if kind=='pontoon':
    g.rect(8,30,56,40,c); g.rect(10,26,54,30,lt(c,.5)); g.rect(14,18,50,20,WH); g.rect(14,20,15,26,STEEL); g.rect(49,20,50,26,STEEL)
    g.ellipse((6,40,58,48),STEEL); water(g,46); return g
  if kind=='yacht':
    g.poly([(2,34),(62,34),(58,48),(10,48)],WH); g.rect(4,40,60,42,c); g.poly([(14,34),(20,24),(50,24),(54,34)],WH); g.rect(22,27,48,30,GL)
    g.poly([(24,24),(30,16),(44,16),(46,24)],WH); g.rect(32,19,42,21,GL); water(g,46); return g
  if kind=='police':
    g.poly([(2,36),(60,36),(56,48),(12,48)],c); g.rect(4,40,58,42,WH); g.poly([(22,36),(28,24),(46,24),(50,36)],WH); g.rect(30,27,44,31,GL)
    g.rect(34,20,42,23,(220,40,40)); g.rect(38,20,42,23,(60,90,220)); water(g,46); return g
  # speed
  g.poly([(2,34),(14,30),(60,30),(60,46),(16,46)],c); g.rect(14,38,60,40,lo); g.poly([(26,30),(32,22),(40,22),(40,30)],GL); g.rect(58,24,61,30,STEEL)
  g.line([(16,32),(58,32)],lt(c,.4)); water(g,44); return g
def jetski(c):
  g=G(); g.poly([(4,38),(16,30),(56,32),(58,44),(12,44)],c); g.rect(12,40,58,44,sh(c,.6)); g.rect(32,24,46,30,BLK); g.line([(24,30),(20,20),(14,20)],STEEL,2)
  water(g,44); return g
def kayak(c):
  g=G(); g.poly([(0,40),(10,36),(54,36),(63,40),(54,44),(10,44)],c); g.ellipse((26,34,38,40),BLK); g.line([(14,20),(50,56)],(200,170,90),2)
  g.rect(12,18,16,24,(200,170,90)); g.rect(48,52,52,58,(200,170,90)); water(g,46); return g
def airboat(c):
  g=G(); g.poly([(2,40),(10,36),(60,36),(60,46),(8,46)],c); g.rect(26,24,30,36,STEEL); g.rect(20,28,26,30,STEEL)
  g.ellipse((36,14,62,42),None); g.ellipse((40,18,58,38),(90,96,108)); g.ellipse((44,22,54,34),(60,64,74)); g.line([(49,18),(49,38)],STEEL,2)
  water(g,46); return g
def heli(c,mil=False):
  g=G(); lo=sh(c,.65)
  g.line([(4,10),(60,10)],(60,60,66),2); g.rect(30,10,32,16,IRON)
  g.rect(36,24,60,28,c); g.poly([(58,16),(62,16),(62,30),(58,28)],c); g.ellipse((54,14,62,22),(90,96,108))
  g.ellipse((4,14,44,42),c); g.ellipse((6,18,24,32),GL); g.rect(10,44,46,45,IRON); g.rect(16,40,17,44,IRON); g.rect(38,40,39,44,IRON)
  if mil: g.rect(14,34,44,36,lo)
  else: g.rect(10,34,42,35,lt(c,.4))
  return g
def plane(c,kind='prop'):
  g=G(); lo=sh(c,.65)
  if kind=='jet':
    g.poly([(2,32),(10,26),(54,26),(62,14),(62,34),(10,38)],c); g.rect(8,28,14,30,GL); [g.rect(x,28,x+2,30,GL) for x in range(18,46,5)]
    g.poly([(26,34),(44,34),(52,46),(44,46)],lo); g.rect(48,28,56,32,IRON); return g
  if kind=='fighter':
    g.poly([(0,34),(14,30),(56,30),(62,18),(62,38),(14,38)],c); g.poly([(14,30),(22,24),(30,30)],GL); g.poly([(24,36),(46,36),(54,48),(40,48)],lo); return g
  if kind=='sea':
    g.ellipse((8,52,30,56),WH); g.ellipse((34,52,56,56),WH); g.line([(18,40),(18,52)],IRON); g.line([(44,40),(44,52)],IRON)
  g.poly([(6,34),(12,28),(46,30),(60,20),(62,20),(62,36),(10,40)],c); g.rect(14,30,24,33,GL)
  g.poly([(22,26),(38,26),(38,28),(22,28)],lo) if kind!='crop' else g.poly([(18,24),(40,24),(40,27),(18,27)],lo)
  g.rect(2,26,4,40,(90,96,108)); g.rect(4,32,6,34,IRON)
  if kind not in('sea',): g.line([(20,40),(18,46)],IRON); wheel(g,18,47,3); wheel(g,58,40,2)
  return g
def bus(c,kind='bus'):
  g=G(); lo=sh(c,.65)
  g.rect(2,16,62,44,c); g.rect(2,40,62,44,lo)
  for x in range(6,60,8): g.rect(x,20,x+6,28,GL)
  g.rect(2,30,62,31,lt(c,.4)); wheel(g,14,46,6); wheel(g,50,46,6); g.rect(2,36,4,38,HL)
  if kind=='taco': g.ellipse((20,6,44,18),(240,200,90)); g.rect(22,12,42,14,(120,170,60))
  return g
def truck(c,kind='box'):
  g=V['car']('truck',c,'') if kind=='cab' else None
  g=G(); lo=sh(c,.65)
  g.poly([(2,44),(2,22),(6,14),(20,14),(22,22),(22,44)],c); g.poly([(4,22),(7,17),(18,17),(18,22)],GL)
  if kind=='box': g.rect(24,10,62,40,lt(c,.6)); g.rect(24,38,62,40,sh(lt(c,.6),.7))
  elif kind=='dump': g.poly([(24,24),(62,18),(62,40),(24,40)],sh(c,.85)); g.rect(26,22,60,24,lo)
  elif kind=='tanker': g.ellipse((24,16,62,40),STEEL); g.rect(30,16,56,40,STEEL)
  elif kind=='fire': g.rect(24,22,62,40,c); g.line([(26,20),(60,12)],STEEL,2); [g.px(x,20-(x-26)//4,IRON) for x in range(28,60,4)]; g.rect(6,10,14,13,(240,60,60))
  elif kind=='crane': g.rect(24,30,62,40,c); g.line([(30,30),(58,4)],(240,200,60),3); g.line([(58,4),(58,20)],IRON,1)
  elif kind=='mixer': g.ellipse((26,14,60,40),lt(c,.5)); g.line([(30,20),(56,34)],sh(c,.8),2)
  elif kind=='flat': g.rect(24,34,62,40,IRON)
  elif kind=='armored': g.rect(24,14,62,40,c); g.rect(40,20,44,30,BLK)
  g.rect(2,40,62,44,lo); wheel(g,12,46,6); wheel(g,42,46,6); wheel(g,54,46,6); g.rect(2,36,4,38,HL)
  return g
def tank(c,apc=False):
  g=G(); lo=sh(c,.7)
  g.poly([(4,40),(8,46),(56,46),(60,40)],(60,60,66)); [wheel(g,x,43,3) for x in range(12,56,8)]
  g.rect(6,28,58,40,c); g.rect(6,38,58,40,lo)
  if apc: g.rect(10,20,54,28,c); g.rect(12,22,20,25,GL); g.rect(46,14,50,20,IRON)
  else: g.ellipse((18,16,46,32),c); g.rect(0,21,22,24,IRON); g.rect(30,12,34,16,IRON)
  return g
def dozer(c):
  g=G(); g.poly([(6,44),(10,50),(50,50),(54,44)],(60,60,66)); [wheel(g,x,47,3) for x in (14,24,34,44)]
  g.rect(14,30,52,44,c); g.rect(30,14,50,30,c); g.rect(33,17,47,26,GL); g.poly([(2,26),(10,26),(12,50),(0,50)],sh(c,.75)); g.line([(10,36),(16,36)],IRON,2); return g
def excavator(c):
  g=G(); g.poly([(14,46),(18,52),(56,52),(60,46)],(60,60,66)); [wheel(g,x,49,3) for x in (22,32,42,52)]
  g.rect(22,30,58,46,c); g.rect(40,18,56,30,c); g.rect(43,21,53,28,GL)
  g.line([(30,30),(16,10),(6,24)],sh(c,.85),3); g.poly([(2,24),(12,24),(10,34),(4,32)],IRON); return g
def tractor(c):
  g=G(); g.rect(4,28,40,40,c); g.rect(30,12,50,34,c); g.rect(33,15,47,26,GL); g.rect(10,20,12,28,IRON)
  wheel(g,14,44,8); wheel(g,46,40,14); return g
def forklift(c,tele=False):
  g=G()
  if tele: g.rect(8,30,50,40,c); g.rect(36,20,48,30,c); g.rect(38,22,46,28,GL); g.line([(40,30),(10,14)],sh(c,.8),4); g.rect(2,12,8,20,IRON); wheel(g,16,44,6); wheel(g,44,44,6); return g
  g.rect(20,26,48,42,c); g.rect(26,10,28,26,IRON); g.rect(44,10,46,26,IRON); g.rect(26,10,46,12,IRON); g.rect(12,6,16,44,IRON); g.rect(2,40,14,42,IRON)
  wheel(g,24,46,5); wheel(g,44,46,5); return g
def cart(c,kind='golf'):
  g=G()
  if kind=='tug': g.rect(6,30,58,42,c); g.rect(36,20,52,30,c); g.rect(39,22,49,28,GL); wheel(g,16,44,5); wheel(g,48,44,5); return g
  g.rect(14,8,50,10,lt(c,.5)); g.rect(16,10,17,30,STEEL); g.rect(46,10,47,30,STEEL)
  g.poly([(8,30),(14,26),(56,26),(56,40),(8,40)],c); g.rect(30,22,44,26,sh(c,.7)); g.rect(48,16,54,26,(230,230,220))
  wheel(g,18,42,5); wheel(g,46,42,5); return g
def bicycle(c,bmx=False):
  g=G(); r=8 if bmx else 10
  for cx in (14,50): g.ellipse((cx-r,42-r,cx+r,42+r),TY); g.ellipse((cx-r+2,42-r+2,cx+r-2,42+r-2),None); g.rect(cx-1,41,cx+1,43,RIMd)
  g.line([(14,42),(26,26),(42,26),(50,42)],c,2); g.line([(26,26),(32,42),(42,26)],c,2); g.line([(32,42),(14,42)],c,2)
  g.line([(20,16),(24,26)],STEEL,2); g.rect(16,14,24,16,BLK); g.rect(38,22,46,24,BLK)
  # 바큇살 뚫기
  for cx in (14,50):
    for y in range(42-r+2,42+r-1):
      for x in range(cx-r+2,cx+r-1):
        if (x-cx)**2+(y-42)**2<(r-2)**2 and g.g[y][x]==TY: g.g[y][x]=None
  return g
def mbike(c,kind='sport'):
  g=bike_(c,'',kind=='cruiser')
  if kind=='dirt': g.rect(12,18,20,22,lt(c,.4)); g.line([(10,30),(6,22)],c,2)
  return g
def unknown_car(h):
  g=car(['sedan','suv','sport','pickup','van'][h%5],(80,84,96),'')
  q=(250,220,90)
  for (x,y) in ((26,2),(30,0),(34,2),(34,6),(30,8),(30,10)): g.rect(x,y,x+2,y+2,q)
  g.rect(30,14,32,16,q); return g

CATTPL={'coupes':'sport','muscle-cars':'muscle','off-road':'buggy','pickups':'pickup','sedans':'sedan','sports-cars':'sport','supercars':'super','suvs':'suv','vans':'van'}
def tpl_of(name,cat):
  L=name.lower()
  if cat=='bikes':
    if any(k in L for k in('bmx',)): return ('bicycle_bmx',)
    if any(k in L for k in('cruiser','scorcher','aerobike','fan-e')): return ('bicycle',)
    if any(k in L for k in('bobber','avarus','cliffhanger','nightblade','sovereign','lombike','crusher','alvino')): return ('mbike','cruiser')
    if any(k in L for k in('manchez','sanchez','enduro','boomazoom')): return ('mbike','dirt')
    return ('mbike','sport')
  if cat=='watercraft':
    if 'seashark' in L: return ('jetski',)
    if 'kayak' in L: return ('kayak',)
    if 'airboat' in L: return ('airboat',)
    if 'marquis' in L: return ('boat','sail')
    if any(k in L for k in('pontoon','flatdeck')): return ('boat','pontoon')
    if any(k in L for k in('enchantress','torlan','yakuruna','shasa','fortune','hemming')): return ('boat','yacht')
    return ('boat','speed')
  if cat=='aircraft':
    if any(k in L for k in('maverick','supervolito','swift','volatus','sea sparrow','300-h')): return ('heli',)
    if 'shamal' in L or 'nimbus' in L: return ('plane','jet')
    if 'dodo' in L: return ('plane','sea')
    if 'duster' in L: return ('plane','crop')
    return ('plane','prop')
  if cat.startswith('service'):
    for keys,t in [(('ambulance',),('amb',)),(('brigade','pumper'),('truck','fire')),(('garda',),('boat','police')),(('police riot','stockade'),('truck','armored')),
      (('apc',),('tank',True)),(('buzzard','cargobob'),('heli',True)),(('lazer',),('plane','fighter')),(('patriot',),('suv',)),(('rhino',),('tank',)),(('bulldozer',),('dozer',)),
      (('cr5013',),('truck','crane')),(('excavator',),('excavator',)),(('furrow','fieldmaster'),('tractor',)),(('dashound','bus'),('bus',)),(('seacab',),('boat','speed')),
      (('taxi',),('taxi',)),(('airtug',),('cart','tug')),(('caddy',),('cart',)),(('telehandler',),('forklift',True)),(('lifta',),('forklift',)),(('taco van',),('bus','taco')),
      (('ripley',),('truck','flat')),(('dump','rubble'),('truck','dump')),(('mixer',),('truck','mixer')),(('phantom','hauler','packer'),('truck','flat')),(('iota',),('van',))]:
      if any(k in L for k in keys): return t
    return ('truck','box')
  return (CATTPL.get(cat,'sedan'),)
def buggy(c):
  g=G(); wheel(g,14,42,9); wheel(g,50,42,9)
  g.poly([(6,36),(12,28),(52,28),(60,34),(58,40),(8,40)],c); g.line([(18,28),(26,14),(44,14),(50,28)],IRON,2); g.rect(2,32,6,34,HL); return g
PALS=[(200,40,45),(40,80,170),(230,230,234),(40,40,46),(200,170,50),(70,120,70),(230,120,40),(120,60,150),(150,156,166),(60,150,170),(120,80,50),(180,60,120),(240,200,60),(240,150,180)]
def render(t,c):
  k=t[0]
  if k in V['BODY']: return car(k,c,'')
  if k=='taxi': g=car('sedan',(245,200,40),''); g.rect(28,20,36,23,WH); g.rect(30,21,34,22,BLK); return g
  if k=='amb': g=car('van',WH,''); g.rect(30,28,34,38,(220,40,40)); g.rect(27,31,37,35,(220,40,40)); g.rect(10,10,18,13,(220,40,40)); return g
  if k=='buggy': return buggy(c)
  if k=='bicycle': return bicycle(c)
  if k=='bicycle_bmx': return bicycle(c,True)
  if k=='mbike': return mbike(c,t[1])
  f={'boat':boat,'jetski':jetski,'kayak':kayak,'airboat':airboat,'heli':heli,'plane':plane,'bus':bus,'truck':truck,'tank':tank,'dozer':dozer,'excavator':excavator,'tractor':tractor,'forklift':forklift,'cart':cart}[k]
  return f(c,*t[1:])
def color_for(name,cat):
  L=name.lower()
  if cat.startswith('service'):
    if any(k in L for k in('apc','rhino','lazer','buzzard','cargobob','patriot')): return (90,100,60)
    if any(k in L for k in('police','stockade','garda')): return (40,50,80)
    if any(k in L for k in('bulldozer','excavator','telehandler','lifta','dump','rubble','cr5013')): return (240,190,40)
    if any(k in L for k in('furrow','fieldmaster')): return (70,140,60)
  return PALS[H(name)%len(PALS)]

# ---------- 특별 차량: 기본 모델 + 도색 ----------
BASE={}
def index_base(rows):
  for id,cat,name in rows:
    c=cat.replace('gta6-base-vehicle-','').replace('cars-','')
    words=re.sub(r"^'\d+\s+","",name).split()
    for w in words[1:] or words: BASE.setdefault(w.lower(),(name,c))
    BASE[words[-1].lower()]=(name,c)
LIV={'gold':(232,190,82),'pink':(240,140,180),'black':(40,40,46),'chrome':(200,205,215),'silver':(200,205,215),'blue':(50,90,190),'red':(200,40,45),'purple':(130,70,170),
 'verdant':(70,140,70),'green':(70,140,70),'camo':(100,110,70),'sunset':(240,130,60),'cherry':(190,30,60),'cotton candy':(240,180,210),'bubblegum':(240,150,190),'citrus':(240,200,40),
 'peppermint':(240,240,240),'glacier':(190,220,240),'seafoam':(150,220,200),'ocean':(40,120,180),'flamingo':(240,120,150),'blood':(150,20,30),'royal':(80,50,160),'ruby':(180,20,50),
 'honeycomb':(240,180,40),'lagoon':(40,160,170),'nightlight':(30,40,80),'midnight':(30,30,60),'diamond':(220,240,250),'pearl':(240,236,226),'copper':(190,110,60),'gilded':(232,190,82),
 'axanthic':(120,150,200),'tropical':(60,190,150),'apple':(200,40,40),'mojito':(140,220,120),'licorice':(40,30,40),'buttermilk':(240,230,190),'lipgloss':(240,100,150),'purple drank':(130,70,170),
 'dragon':(180,30,30),'tsunami':(40,110,200),'hornet':(240,200,40),'spiderweb':(40,40,46),'velvet':(120,20,40),'champagne':(240,220,180),'nugget':(220,170,60),'seashell':(250,220,210),'sludge':(110,120,60),'beer':(220,170,60)}
def livery(g,name,h):
  # 차체 색 칠해진 픽셀 위에 패턴 얹기
  L=name.lower(); pat=h%6; acc=PALS[(h>>4)%len(PALS)]
  body=None
  from collections import Counter
  cnt=Counter(c for row in g.g for c in row if c and c not in(TY,RIM,RIMd,GL,GLH,HL,TL,WATER,WATERL,STEEL,IRON,BLK,WH))
  if not cnt: return g
  body=cnt.most_common(1)[0][0]
  if acc==body: acc=WH if body!=WH else BLK
  if 'flame' in L or 'hell' in L or 'fire' in L or 'brimstone' in L or 'blaz' in L: pat=2
  if 'stripe' in L or 'racing' in L: pat=0
  for y in range(64):
    for x in range(64):
      if g.g[y][x]!=body: continue
      if pat==0 and y in(36,37): g.g[y][x]=acc
      elif pat==1 and x>=32: g.g[y][x]=acc
      elif pat==2 and y>=34 and (x+ (y*3)%7)%9<4: g.g[y][x]=(240,120,40) if y%2 else (250,210,60)
      elif pat==3 and (x//4+y//4)%2==0 and y>=30: g.g[y][x]=acc
      elif pat==4 and (x*7+y*13)%23==0: g.g[y][x]=acc
      elif pat==5 and abs((x-y)%10)<2: g.g[y][x]=acc
  return g
def standout(id,name):
  base=re.sub(r"\s*\(.*\)","",name).replace(' Retro','').replace(' Classic','').replace('-STD','')
  words=base.split(); model=None
  for w in reversed(words[1:]):
    if w.lower() in BASE: model=BASE[w.lower()]; break
  if 'golfer' in base.lower(): t=('cart',)
  elif 'kit car' in base.lower(): t=('sport',)
  elif 'cheetah' in base.lower(): t=('super',)
  elif model: t=tpl_of(model[0],model[1])
  else: t=('sedan',)
  L=base.lower(); c=next((v for k,v in sorted(LIV.items(),key=lambda kv:-len(kv[0])) if k in L),None) or PALS[H(name)%len(PALS)]
  g=render(t,c); livery(g,name,H(name))
  # 특별 차량 표시: 별 배지
  for (x,y) in ((58,4),(60,2),(62,4),(60,6),(60,4)): g.px(x,y,GOLD)
  return g
def wyman(name):
  m=re.match(r"(.*) part (\d)/(\d)",name); model,k,n=m.group(1),int(m.group(2)),int(m.group(3))
  t={'transgressor':'muscle','riata':'pickup','mamba':'sport','kit car':'sport'}
  tp=next((v for kk,v in t.items() if kk in model.lower()),'muscle')
  g=car(tp,(150,150,140),'')
  # 부품 진행 표시
  for i in range(n):
    x=6+i*10; g.rect(x,54,x+7,60,(232,190,82) if i<k else (90,90,96))
  g.rect(48,2,60,12,(200,180,150)); g.line([(50,4),(58,10)],IRON,2); g.line([(58,4),(50,10)],IRON,2)
  return g
def draw(id,cat,name):
  if cat=='gta6-progress-standout-vehicle': return standout(id,name)
  if cat=='gta6-progress-wyman-car': return wyman(name)
  c=cat.replace('gta6-base-vehicle-','').replace('cars-','')
  if c=='unconfirmed': return unknown_car(H(id))
  t=tpl_of(name,c); return render(t,color_for(name,c))
if __name__=="__main__":
  import os
  os.makedirs('gta/veh',exist_ok=True)
  rows=[l.rstrip('\n').split('\t') for l in open('gta/ids.tsv',encoding='utf8')]
  index_base([(r[0],r[1],r[3]) for r in rows if r[1].startswith('gta6-base-vehicle') and 'unconfirmed' not in r[1]])
  nomodel=[]
  for id,cat,sub,name,desc in rows:
    if not(cat.startswith('gta6-base-vehicle') or cat in('gta6-progress-standout-vehicle','gta6-progress-wyman-car')): continue
    draw(id,cat,name).save('gta/veh/'+id)
  print('BASE',len(BASE))
