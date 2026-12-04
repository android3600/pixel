# GTA6 무기·장비·의상 발견 아이콘. 총은 옆모습, 총구가 오른쪽.
import sys,re,zlib,math
sys.path.insert(0,'.')
from px import G,sh,lt
EYE=(25,22,30); WH=(245,242,235); BLK=(40,36,44); GOLD=(232,190,82); STEEL=(170,175,185); IRON=(100,104,116); GUN=(62,64,72); GUNL=(96,100,110)
WOOD=(140,92,52); WOODD=(96,62,36); POLY=(52,54,48); RED=(200,45,45)
def H(s): return zlib.crc32(s.encode())
def pistol(c=GUN,grip=POLY,rev=False,big=False):
  g=G(); k=1.25 if big else 1.0
  if rev:
    g.rect(22,24,52,29,c); g.ellipse((18,22,32,36),lt(c,.15)); [g.rect(x,25,x+1,33,sh(c,.7)) for x in (21,25,29)]
    g.poly([(14,26),(22,26),(22,34),(16,52),(6,50),(10,34)],grip); g.line([(22,36),(26,40),(30,36)],c,1); g.rect(50,22,51,24,c); return g
  g.rect(14,20,54 if not big else 58,28,c); g.rect(14,20,54 if not big else 58,21,lt(c,.3)); g.rect(18,28,50,31,sh(c,.8))
  g.poly([(16,30),(28,30),(24,54),(10,52)],grip); g.line([(28,32),(32,38),(36,32)],c,1); g.rect(16,22,18,24,GUNL); return g
def smg(c=GUN,acc=POLY,stock=True):
  g=G(); g.rect(14,22,50,32,c); g.rect(50,25,60,28,c); g.rect(14,22,50,23,lt(c,.3))
  g.poly([(26,32),(34,32),(32,48),(24,48)],acc); g.rect(36,32,40,52,sh(c,.7))
  if stock: g.rect(2,24,14,27,c); g.rect(2,24,4,36,c)
  g.rect(24,18,36,22,sh(c,.8)); return g
def shotgun(c=GUN,wood=WOOD,pump=True):
  g=G(); g.rect(14,22,62,25,c); g.rect(18,26,58,28,sh(c,.7))
  if pump: g.rect(36,26,50,30,wood)
  g.rect(12,22,22,30,c); g.poly([(2,26),(14,24),(14,32),(20,36),(14,40),(2,38)],wood); g.line([(20,30),(22,36),(26,30)],c,1); return g
def rifle(c=GUN,acc=POLY,wood=None):
  g=G(); s=wood or acc
  g.rect(16,22,48,30,c); g.rect(48,24,62,26,c); g.rect(42,22,54,28,s); g.rect(22,18,36,22,sh(c,.8))
  g.poly([(28,30),(34,30),(38,46),(32,48)],sh(c,.7)); g.poly([(18,30),(24,30),(22,42),(16,42)],acc)
  g.poly([(2,24),(16,22),(16,32),(2,36)],s); return g
def sniper(c=GUN,wood=WOOD):
  g=G(); g.rect(12,26,62,28,c); g.poly([(2,26),(14,26),(26,30),(40,30),(40,34),(22,34),(12,38),(2,38)],wood)
  g.rect(20,18,42,22,BLK); g.rect(18,17,22,23,BLK); g.rect(40,17,44,23,BLK); g.rect(28,22,30,26,IRON); g.line([(50,30),(46,42)],IRON,1); g.line([(50,30),(54,42)],IRON,1); return g
def lmg(c=GUN):
  g=rifle(c); g.ellipse((26,32,38,46),sh(c,.8)); g.rect(12,16,40,18,IRON); g.line([(54,28),(50,40)],IRON,1); g.line([(54,28),(58,40)],IRON,1); return g
def launcher(c=(90,100,60)):
  g=G(); g.rect(8,22,58,32,c); g.rect(8,22,58,23,lt(c,.3)); g.rect(2,20,8,34,sh(c,.8)); g.rect(56,20,62,34,sh(c,.8))
  g.poly([(26,32),(32,32),(30,46),(24,46)],POLY); g.rect(36,32,40,44,POLY); g.rect(30,16,40,22,BLK); return g
def grenade_l(c=GUN):
  g=G(); g.rect(30,20,60,32,c); g.ellipse((18,16,38,40),sh(c,.85)); [g.rect(x,18,x+1,38,sh(c,.6)) for x in (22,27,32)]
  g.poly([(2,24),(18,22),(18,32),(2,36)],POLY); g.poly([(36,32),(42,32),(40,46),(34,46)],POLY); return g
def blade(kind):
  g=G()
  if kind=='knuckles':
    g.ellipse((10,20,54,44),STEEL); [g.ellipse((x,16,x+10,30),None) for x in (12,22,32,42)]; [g.ellipse((x+2,18,x+8,28),None) for x in (12,22,32,42)]
    g.rect(10,36,54,44,STEEL); g.rect(14,38,50,42,lt(STEEL,.3)); return g
  if kind=='baton':
    g.line([(10,54),(54,10)],BLK,4); g.line([(18,40),(26,48)],BLK,3); return g
  if kind=='bat':
    g.line([(10,56),(30,34)],WOOD,3); g.line([(30,34),(56,8)],WOOD,6); g.rect(6,54,12,58,WOODD); return g
  if kind=='wrench':
    g.line([(14,54),(44,22)],STEEL,5); g.ellipse((38,6,58,26),STEEL); g.poly([(48,8),(58,8),(52,18)],None); g.ellipse((10,48,20,58),STEEL); g.ellipse((13,51,17,55),None); return g
  if kind=='hammer':
    g.line([(14,58),(40,22)],WOOD,4); g.poly([(28,10),(52,26),(46,34),(22,18)],IRON); g.poly([(22,18),(16,10),(24,12)],IRON); return g
  if kind=='spade':
    g.line([(14,10),(40,40)],WOOD,3); g.rect(8,6,20,9,WOOD); g.poly([(36,34),(50,30),(60,46),(50,58),(40,48)],STEEL); return g
  if kind=='machete':
    g.poly([(18,40),(52,8),(60,8),(58,14),(26,46)],STEEL); g.line([(22,44),(54,12)],lt(STEEL,.4),1); g.line([(6,56),(20,42)],BLK,4); return g
  if kind=='cleaver':
    g.rect(24,10,56,34,STEEL); g.rect(24,10,56,12,lt(STEEL,.4)); g.ellipse((48,14,52,18),None); g.line([(8,52),(26,30)],WOOD,4); return g
  if kind=='crowbar':
    g.line([(12,56),(48,12)],(60,60,70),3); g.line([(48,12),(54,8),(58,12)],(60,60,70),3); g.line([(12,56),(8,52)],(60,60,70),3); return g
  if kind=='club':
    g.line([(14,6),(44,48)],STEEL,2); g.poly([(40,46),(56,48),(56,54),(40,52)],GUNL); g.rect(12,4,18,14,BLK); return g
  if kind=='flare':
    g.rect(16,20,50,30,(240,120,40)); g.rect(50,22,56,28,(240,120,40)); g.poly([(18,30),(28,30),(24,52),(12,50)],(240,120,40)); g.rect(16,20,50,21,(250,180,120)); return g
  # 나이프 계열
  h={'combat':(BLK,(150,155,165)),'diving':((240,200,40),STEEL),'hunting':(WOOD,STEEL),'survival':((90,100,60),STEEL),'bushcraft':(WOOD,STEEL),'edc':((60,70,90),STEEL),
     'switch':(BLK,STEEL),'shark':((80,120,160),STEEL),'tallaloko':((200,60,40),STEEL)}.get(kind,(BLK,STEEL))
  g.poly([(28,36),(56,8),(60,8),(58,14),(32,40)],h[1]); g.line([(30,36),(56,10)],lt(h[1],.4),1)
  g.rect(22,34,34,38,IRON) if kind!='switch' else None
  g.line([(10,54),(28,38)],h[0],5)
  if kind=='survival': g.line([(40,26),(46,20)],sh(STEEL,.7),1)
  return g
def explosive(kind):
  g=G()
  if kind=='grenade':
    g.ellipse((16,18,48,56),(90,110,60)); [g.line([(16,y),(48,y)],sh((90,110,60),.7),1) for y in (28,37,46)]; [g.line([(x,18),(x,56)],sh((90,110,60),.7),1) for x in (26,38)]
    g.rect(26,10,38,18,IRON); g.line([(38,12),(50,20),(48,34)],IRON,2); g.ellipse((44,4,54,14),None); g.ellipse((44,4,54,14),STEEL); g.ellipse((47,7,51,11),None); return g
  if kind=='molotov':
    g.poly([(18,26),(46,26),(48,58),(16,58)],(90,140,80)); g.rect(26,12,38,26,(90,140,80)); g.rect(18,40,46,52,(230,170,60)); g.rect(26,6,38,12,(240,236,220))
    g.poly([(28,6),(32,-6),(36,6)],(250,170,40)); g.poly([(30,6),(32,0),(34,6)],(250,230,90)); return g
  # sticky bomb
  g.rect(10,22,54,48,(120,110,80)); g.rect(10,22,54,24,lt((120,110,80),.3)); [g.rect(x,26,x+6,46,(200,80,60)) for x in (14,26,38)]
  g.rect(42,12,52,22,BLK); g.rect(44,14,50,18,(220,40,40)); g.line([(50,12),(58,4)],IRON,1); return g
CLASS={1:'pistol',2:'smg',3:'shotgun',4:'rifle',5:'heavy',6:'melee',7:'explosive'}
SNIPER=('laird','sm-69','sm69','sms-01','ff-sr','ff-50','sniper')
def classify(name,cls=None):
  L=name.lower()
  for k,v in [('brass knuckles','knuckles'),('knuckle','knuckles'),('baton','baton'),('bat','bat'),('wrench','wrench'),('hammer','hammer'),('spade','spade'),('shovel','spade'),('machete','machete'),
      ('cleaver','cleaver'),('crowbar','crowbar'),('golf','club'),('flare','flare'),('sticky','sticky'),('grenade launcher','gl'),('glr40','gl'),('grenade','grenade'),('molotov','molotov'),
      ('rocket','rpg'),('h-at','rpg'),('boomer','gl'),('lmg','lmg'),('m350','lmg'),('knife','knife'),('switchblade','knife')]:
    if re.search(r'\b'+re.escape(k),L): return v
  if any(k in L for k in SNIPER): return 'sniper'
  return cls
def base_index(rows):
  B={}
  for id,cat,name in rows:
    n=int(cat.split('-')[-1]) if cat[-1].isdigit() else 0
    c=classify(name, CLASS.get(n,'pistol'))
    if c=='pistol' and any(k in name.lower() for k in('.38','.357','.50','mustang','nipper','1922')): c='revolver' if '1922' not in name else 'pistol'
    if c=='heavy': c='lmg'
    for w in re.sub(r'&','',name).split()[1:] or name.split(): B[w.lower()]=c
    B[name.split()[-1].lower()]=c
  return B
LIV=[('gold',GOLD),('silver',(210,214,222)),('neon',(240,60,200)),('pink',(240,140,180)),('camo',(100,110,70)),('swamp',(90,110,60)),('star',(50,80,170)),('spangled',(50,80,170)),('patriot',(50,80,170)),
 ('red',RED),('blood',(150,20,30)),('sunset',(240,130,60)),('sand',(210,180,130)),('nite',(50,40,90)),('night',(50,40,90)),('zodiac',(80,60,140)),('chrome',(220,224,232)),('vice',(240,100,170)),('shark',(80,120,160))]
def drawclass(c,col=GUN,acc=POLY,wood=WOOD):
  if c in('pistol',): return pistol(col,acc)
  if c=='revolver': return pistol(col,wood,True)
  if c=='smg': return smg(col,acc)
  if c=='shotgun': return shotgun(col,wood)
  if c=='rifle': return rifle(col,acc)
  if c=='sniper': return sniper(col,wood)
  if c=='lmg': return lmg(col)
  if c=='gl': return grenade_l(col)
  if c=='rpg': return launcher((90,100,60) if col==GUN else col)
  if c in('grenade','molotov','sticky'): return explosive(c)
  if c=='knife': return blade('combat')
  return blade(c)
def unique(name,B):
  L=name.lower(); c=classify(name)
  if c=='knife':
    k=next((x for x in('tallaloko','shark','combat','diving','hunting','survival','bushcraft','edc','switch') if x in L),'combat'); g=blade(k)
  else:
    if not c:
      for w in reversed(re.sub(r'[&$]','',name).split()):
        if w.lower() in B: c=B[w.lower()]; break
    c=c or 'pistol'
    col=next((v for k,v in LIV if k in L),None) or [GUN,(120,90,60),(70,80,100),(150,60,50),(60,100,80),(200,200,205),(110,70,140)][H(name)%7]
    acc=lt(col,.25) if col!=GUN else POLY
    g=drawclass(c,col,acc)
  for (x,y) in ((58,52),(60,50),(62,52),(60,54),(60,52)): g.px(x,y,GOLD)
  return g
def spawn(name,B):
  L=name.lower()
  if 'two parked cars' in L or 'weapons in' in L: g=G(); g.rect(8,24,56,48,(90,100,60)); g.rect(8,24,56,28,(110,120,75)); g.rect(28,30,36,36,IRON); return g
  c=classify(name)
  if not c:
    for w in reversed(re.sub(r'[()&,]','',name).split()):
      if w.lower() in B: c=B[w.lower()]; break
  if not c:
    for k,v in (('smg','smg'),('pistol','pistol'),('shotgun','shotgun'),('rifle','rifle'),('carbine','rifle'),('armor','armor'),('vest','armor'),('ammo','ammo')):
      if k in L: c=v; break
  if c=='armor': g=G(); g.poly([(16,8),(26,8),(32,14),(38,8),(48,8),(52,56),(12,56)],(70,80,100)); g.rect(18,20,46,44,(90,100,120)); return g
  if c=='ammo' or not c: g=G(); g.rect(10,26,54,52,(90,100,60)); g.rect(10,26,54,30,(110,120,75)); g.rect(24,18,40,22,IRON); g.rect(24,22,26,26,IRON); g.rect(38,22,40,26,IRON); return g
  return drawclass(c)
def equipment(name):
  L=name.lower(); g=G()
  if 'binocular' in L: g.rect(10,20,28,50,BLK); g.rect(36,20,54,50,BLK); g.rect(28,26,36,34,GUN); g.ellipse((10,42,28,56),GUN); g.ellipse((36,42,54,56),GUN); g.ellipse((14,46,24,54),(120,170,210)); g.ellipse((40,46,50,54),(120,170,210)); return g
  if 'flashlight' in L: g.rect(6,26,40,36,BLK); g.poly([(40,22),(52,18),(52,44),(40,40)],GUN); g.rect(52,18,54,44,(250,240,170)); g.rect(20,24,24,26,RED); return g
  if 'duffel' in L: g.ellipse((4,22,60,54),(60,64,72)); g.line([(16,24),(24,10),(40,10),(48,24)],BLK,2); g.rect(10,30,54,31,(30,30,36)); return g
  if 'headphone' in L: g.line([(14,36),(14,20),(24,10),(40,10),(50,20),(50,36)],BLK,3); g.rect(8,32,20,52,GUN); g.rect(44,32,56,52,GUN); g.rect(10,34,18,50,RED); g.rect(46,34,54,50,RED); return g
  if 'pry' in L: return blade('crowbar')
  if 'mask' in L: g.ellipse((14,8,50,56),(240,236,220)); g.ellipse((20,22,30,30),BLK); g.ellipse((34,22,44,30),BLK); g.rect(26,42,38,44,BLK); g.rect(30,30,34,38,(220,210,190)); return g
  if 'metal detector' in L: g.line([(14,6),(38,44)],STEEL,2); g.ellipse((28,42,60,56),BLK); g.ellipse((32,45,56,53),None); g.rect(12,4,18,14,BLK); g.rect(20,16,28,22,(240,200,40)); return g
  if 'slim jim' in L: g.line([(10,58),(50,8)],STEEL,3); g.line([(50,8),(56,12),(52,18)],STEEL,2); g.rect(6,54,14,60,BLK); return g
  if 'snap gun' in L: g=pistol((200,200,205),BLK); g.rect(54,22,62,23,STEEL); return g
  if 'cut-off' in L or 'grinder' in L: g.rect(10,26,40,36,(240,180,40)); g.ellipse((36,14,60,38),STEEL); g.ellipse((44,22,52,30),IRON); g.rect(2,28,10,34,BLK); return g
  if 'cloner' in L: g.rect(14,14,50,50,(60,64,72)); g.rect(18,18,46,30,(120,220,160)); g.rect(22,36,26,40,RED); g.rect(30,36,34,40,(240,200,40)); g.poly([(46,40),(58,40),(58,46),(46,46)],GOLD); g.rect(52,46,54,52,GOLD); return g
  if 'dye pack' in L: g.rect(12,18,52,46,(60,64,72)); g.rect(16,22,48,34,BLK); g.line([(20,28),(26,24),(32,30),(38,24),(44,28)],(120,220,160),1); g.line([(44,18),(50,4)],IRON,2); g.rect(18,38,24,42,RED); return g
  return None
def parachute(name):
  g=G(); c=[(220,60,60),(60,110,200),(240,200,40),(80,160,90)][H(name)%4]
  g.ellipse((4,2,60,30),c); g.rect(4,16,60,30,None); [g.rect(x,2,x+5,16,lt(c,.4)) for x in (14,30,46) if True]
  for x in (6,58,22,42): g.line([(x,16),(32,40)],(200,200,200),1)
  g.rect(22,38,42,60,(70,80,60)); g.rect(22,38,42,41,(90,100,75)); g.rect(26,46,38,50,(50,56,44))
  if 'box' in name.lower(): g.rect(18,44,46,60,WOOD); g.rect(18,44,46,46,lt(WOOD,.3))
  return g
def clothing(name):
  L=name.lower(); g=G()
  if 'scuba' in L:
    g.rect(32,10,48,54,(240,200,40)); g.rect(32,10,48,12,lt((240,200,40),.4)); g.rect(36,4,44,10,STEEL)
    g.ellipse((6,24,30,44),BLK); g.ellipse((9,27,27,41),(140,200,230)); g.line([(28,30),(32,20)],BLK,2); g.poly([(10,50),(22,46),(26,60),(6,60)],BLK); return g
  if 'aviator' in L or 'sunglasses' in L:
    c=GOLD if 'aviator' in L else BLK; g.line([(8,26),(56,26)],c,2)
    for x in (10,36): g.poly([(x,26),(x+18,26),(x+16,40),(x+4,42)],(50,50,60) if 'raul' not in L else (200,60,90)); g.line([(x+3,29),(x+8,29)],(140,140,160),1)
    return g
  if 'bucket hat' in L: c=(110,120,70); g.ellipse((6,32,58,48),sh(c,.8)); g.poly([(16,40),(20,16),(44,16),(48,40)],c); [g.px(x,y,sh(c,.6)) for x in range(20,46,4) for y in range(20,40,5)]; return g
  if 'hat' in L: c=(200,60,60); g.ellipse((12,14,50,40),c); g.rect(12,28,50,40,c); g.poly([(4,36),(30,36),(30,42),(8,42)],sh(c,.75)); g.rect(28,20,36,26,WH); return g
  # 일반 의상
  c=[(80,140,200),(200,90,90),(90,160,110),(220,180,80)][H(name)%4]
  g.poly([(14,10),(24,6),(32,12),(40,6),(50,10),(60,24),(52,30),(48,26),(48,58),(16,58),(16,26),(12,30),(4,24)],c)
  g.rect(30,14,34,56,sh(c,.75)); [g.ellipse((x-2,y-2,x+2,y+2),lt(c,.5)) for (x,y) in ((22,24),(42,34),(24,46))]
  if 'yard sale' in L: g.rect(40,40,58,50,WH); g.rect(42,43,56,46,RED)
  return g
def unknown(h,kind):
  g=drawclass(['pistol','smg','shotgun','rifle','sniper'][h%5],(80,84,96),(70,74,86),(90,92,100))
  q=(250,220,90)
  for (x,y) in ((26,2),(30,0),(34,2),(34,6),(30,8),(30,10)): g.rect(x,y,x+2,y+2,q)
  g.rect(30,14,32,16,q); return g
def draw(id,cat,name,B):
  if cat.startswith('gta6-standard-weapon'):
    if 'unconfirmed' in cat: return unknown(H(id),'std')
    L=name.lower()
    if 'knife' in L or 'switchblade' in L: return blade(next((x for x in('combat','diving','hunting','survival','bushcraft','edc','switch') if x in L),'combat'))
    return drawclass(B.get(name.split()[-1].lower()) or classify(name,'pistol'))
  if cat=='gta6-unique-weapon-unconfirmed': g=unknown(H(id),'u'); [g.px(x,y,GOLD) for (x,y) in ((58,52),(60,50),(62,52),(60,54),(60,52))]; return g
  if cat=='gta6-progress-unique-weapon': return unique(re.sub(r'\s*#\d+','',name),B)
  if cat=='gta6-progress-weapon-spawn': return spawn(name,B)
  if cat=='gta6-equipment-items': return equipment(name) or spawn(name,B)
  if cat=='gta6-progress-parachuting': return parachute(name)
  if cat=='gta6-progress-clothing-pickups': return clothing(name)
  return None
CATS=('gta6-standard-weapon','gta6-unique-weapon-unconfirmed','gta6-progress-unique-weapon','gta6-progress-weapon-spawn','gta6-equipment-items','gta6-progress-parachuting','gta6-progress-clothing-pickups')
if __name__=="__main__":
  import os
  os.makedirs('gta/wpn',exist_ok=True)
  rows=[l.rstrip('\n').split('\t') for l in open('gta/ids.tsv',encoding='utf8')]
  B=base_index([(r[0],r[1],r[3]) for r in rows if r[1].startswith('gta6-standard-weapon-') and r[1][-1].isdigit()])
  # 표준 무기 이름 그대로 class도 기억
  for r in rows:
    if r[1].startswith('gta6-standard-weapon-') and r[1][-1].isdigit():
      n=int(r[1][-1]); c=classify(r[3],CLASS[n]);
      if c=='pistol' and any(k in r[3].lower() for k in('.38','.357','.50','mustang','nipper')): c='revolver'
      if c=='heavy': c='lmg'
      B[r[3].split()[-1].lower()]=c
  for id,cat,sub,name,desc in rows:
    if not cat.startswith(CATS): continue
    draw(id,cat,name,B).save('gta/wpn/'+id)
