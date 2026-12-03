import os,sys,hashlib
from px import G,sh,lt
WH=(250,250,244); DK=(34,38,48); GOLD=(222,174,64); BRASS=(200,150,70); GLASS=(90,150,180)
STEEL=(160,168,182); LEATHER=(130,84,50); CLOTH=(170,150,120)
def tone(c): return c,lt(c,.35),sh(c,.6)
def plate_armor(c,a):
  b,hi,lo=tone(c); g=G()
  g.poly([(18,10),(46,10),(50,20),(48,46),(40,56),(24,56),(16,46),(14,20)],b)
  g.ellipse((4,8,22,26),b); g.ellipse((42,8,60,26),b); g.ellipse((6,10,16,18),hi); g.ellipse((44,10,54,18),hi)
  g.poly([(26,10),(38,10),(36,16),(28,16)],lo); g.line([(32,18),(32,54)],lo); g.line([(20,20),(20,44)],hi)
  for y in (40,46,52): g.line([(22,y),(42,y)],lo)
  g.rect(28,24,36,32,a); g.rect(30,26,34,30,lt(a,.4))
  return g
def leather_armor(c,a):
  b,hi,lo=tone(c); g=G()
  g.poly([(18,8),(46,8),(52,18),(50,54),(14,54),(12,18)],b); g.poly([(26,8),(38,8),(32,16)],None)
  g.line([(16,14),(48,46)],lo,3); g.line([(16,40),(48,40)],lo,2); g.rect(28,38,36,42,a)
  g.rect(14,18,18,30,hi); g.rect(46,18,50,30,lo); for_=[g.px(x,y,lo) for x in range(20,46,6) for y in (24,30)]
  return g
def cloth_armor(c,a,robe=False):
  b,hi,lo=tone(c); g=G(); bot=60 if robe else 50
  g.poly([(22,6),(42,6),(54,16),(60,40),(52,42),(46,24),(48,bot),(16,bot),(18,24),(12,42),(4,40),(10,16)],b)
  g.poly([(26,6),(38,6),(32,18)],lo); g.line([(32,18),(32,bot)],lo); g.rect(17,32,47,35,a); g.line([(11,17),(5,38)],hi)
  return g
def suit(c,a):
  b,hi,lo=tone(c); g=G()
  g.poly([(20,6),(44,6),(54,14),(58,38),(52,38),(46,22),(46,38),(48,60),(36,60),(32,40),(28,60),(16,60),(18,38),(18,22),(12,38),(6,38),(10,14)],b)
  g.rect(18,36,46,38,a); g.line([(32,8),(32,36)],lo); g.line([(21,8),(19,34)],hi)
  return g
def cloak(c,a):
  b,hi,lo=tone(c); g=G()
  g.poly([(22,6),(42,6),(48,16),(58,60),(6,60),(16,16)],b); g.poly([(22,6),(42,6),(40,14),(24,14)],lo)
  for x in (20,32,44): g.line([(x,18),(x+(x-32)//2,58)],lo)
  g.line([(16,18),(8,58)],hi); g.ellipse((28,8,36,16),a)
  return g
def helm_plate(c,a):
  b,hi,lo=tone(c); g=G()
  g.ellipse((12,6,52,50),b); g.rect(12,30,52,54,b); g.rect(12,50,52,54,lo)
  g.rect(16,26,48,30,DK); g.rect(30,30,34,46,DK)
  for y in (36,40,44): g.rect(20,y,26,y,DK); g.rect(38,y,44,y,DK)
  g.ellipse((18,10,30,20),hi); g.line([(32,4),(32,14)],a,3)
  return g
def helm_leather(c,a):
  b,hi,lo=tone(c); g=G()
  g.ellipse((12,10,52,46),b); g.rect(10,34,54,40,lo); g.rect(12,40,18,54,b); g.rect(46,40,52,54,b)
  g.line([(32,12),(32,34)],lo); g.ellipse((18,14,28,22),hi); g.rect(30,22,34,26,a)
  return g
def hood(c,a):
  b,hi,lo=tone(c); g=G()
  g.poly([(32,4),(50,18),(54,44),(46,58),(18,58),(10,44),(14,18)],b); g.ellipse((20,22,44,50),DK); g.ellipse((24,30,30,34),a); g.ellipse((34,30,40,34),a)
  g.line([(20,14),(14,40)],hi)
  return g
def mask(c,a):
  b,hi,lo=tone(c); g=G()
  g.poly([(10,14),(54,14),(52,30),(44,48),(32,56),(20,48),(12,30)],b)
  g.poly([(16,22),(28,22),(28,28),(18,28)],DK); g.poly([(36,22),(48,22),(46,28),(36,28)],DK)
  g.poly([(32,28),(36,40),(32,46),(28,40)],lo); g.poly([(10,14),(2,6),(18,14)],b); g.poly([(54,14),(62,6),(46,14)],b); g.rect(30,16,34,20,a)
  return g
def hat(c,a,kind):
  b,hi,lo=tone(c); g=G()
  if kind=='chef':
    g.ellipse((14,6,34,26),WH); g.ellipse((30,6,50,26),WH); g.ellipse((22,2,42,22),WH); g.rect(18,20,46,42,WH); g.rect(18,38,46,44,(220,220,214))
  elif kind=='pirate':
    g.poly([(4,36),(16,18),(32,12),(48,18),(60,36),(32,46)],b); g.poly([(4,36),(32,46),(60,36),(56,40),(32,50),(8,40)],lo); g.ellipse((26,22,38,34),WH); g.rect(29,26,35,30,DK); g.line([(8,36),(32,44),(56,36)],a)
  elif kind=='bicorne':
    g.poly([(2,38),(14,22),(32,16),(50,22),(62,38),(32,42)],b); g.line([(6,36),(32,40),(58,36)],a,2); g.ellipse((28,22,36,30),a)
  elif kind=='miner':
    g.ellipse((10,16,54,50),b); g.rect(6,40,58,46,lo); g.rect(26,20,38,32,BRASS); g.ellipse((28,22,36,30),(255,230,140))
  elif kind=='blindfold':
    g.rect(6,24,58,34,b); g.rect(6,24,58,25,hi); g.poly([(48,34),(56,34),(60,54),(52,52)],b); g.poly([(52,34),(58,34),(62,48)],lo); g.ellipse((44,26,52,32),a)
  else:
    g.ellipse((18,10,46,36),b); g.ellipse((4,28,60,44),lo); g.ellipse((6,30,58,42),b); g.rect(18,26,46,30,a)
  return g
def diving_helm(c,a):
  g=G(); g.ellipse((8,6,56,54),BRASS); g.ellipse((14,10,30,22),lt(BRASS,.4))
  g.ellipse((20,18,44,42),sh(BRASS,.6)); g.ellipse((23,21,41,39),GLASS); g.rect(26,24,30,27,lt(GLASS,.6))
  g.rect(12,50,52,58,sh(BRASS,.6)); g.ellipse((4,26,12,34),sh(BRASS,.6)); g.ellipse((52,26,60,34),sh(BRASS,.6)); g.rect(30,2,34,8,c)
  return g
def gloves(c,a,plate=False):
  b,hi,lo=tone(c); g=G()
  for ox,flip in ((0,1),(30,-1)):
    g.rect(6+ox,30,26+ox,56,b); g.rect(6+ox,52,26+ox,56,lo)
    for i in range(4): g.rect(6+ox+i*5,14+(2 if i in(0,3) else 0),9+ox+i*5,30,b)
    g.poly([(26+ox if flip>0 else 6+ox,34),(30+ox if flip>0 else 2+ox,26),(30+ox if flip>0 else 2+ox,36)],b)
    if plate:
      for y in (18,24): g.rect(6+ox,y,24+ox,y,lo)
      g.rect(8+ox,34,24+ox,36,hi)
    g.rect(8+ox,46,24+ox,48,a)
  return g
def boots(c,a,plate=False):
  b,hi,lo=tone(c); g=G()
  for ox in (0,26):
    g.poly([(6+ox,10),(20+ox,10),(20+ox,40),(32+ox,46),(32+ox,54),(6+ox,54)],b); g.rect(6+ox,50,32+ox,54,lo)
    g.rect(6+ox,10,20+ox,14,lo if not plate else hi); g.line([(8+ox,16),(8+ox,48)],hi)
    if plate:
      for y in (22,30): g.rect(6+ox,y,20+ox,y,lo)
    g.rect(10+ox,36,16+ox,38,a)
  return g
SET=[('shadow',(60,60,74)),('frost',(170,210,236)),('blackwing',(40,40,48)),('jackal',(180,150,100)),('hungering',(120,40,40)),('eclipsed',(130,110,50)),('solas',(232,210,140)),
 ('red-rider',(190,40,40)),('void',(70,50,110)),('carnage',(130,30,30)),('baltheon',(150,170,200)),('unyielding',(200,206,216)),('tarandus',(150,150,148)),('grand-general',(190,140,60)),
 ('council',(110,70,150)),('beekeeping',(236,226,190)),('marine-charter',(70,100,140)),('light-diving',(60,150,160)),('forsaken',(80,84,96)),('azuretide',(50,120,200)),
 ('sea-reaver',(40,50,80)),('stormlord',(80,100,130)),('cook',(240,240,236)),('fisherman',(110,120,80)),('architect',(170,140,100)),('pirate',(40,36,40)),('naval',(40,50,90)),
 ('kuku',(240,150,40)),('official-knight',(170,176,190)),('dark-ringleader',(60,40,60)),('tariv',(150,90,60)),('rabbit',(220,210,200)),('oak-barrel',(140,90,50)),('lonely-bomb',(90,80,70)),
 ('martial',(200,170,110)),('duskmoon',(80,70,120)),('frenoa',(180,186,196)),('greymane',(140,140,150)),('deepwater',(50,90,100)),('miner',(140,110,70)),('ironwilled',(90,90,100)),('grace',(220,220,230)),('crow',(40,40,50)),('open-sky',(130,170,210)),('blinding',(230,210,120))]
def kind(i,sub):
  if 'diving-helm' in i: return 'divehelm'
  if 'diving-suit' in i: return 'suit'
  if 'diving-gloves' in i: return 'gloves'
  if 'diving-boots' in i: return 'boots'
  if 'blindfold' in i: return 'blindfold'
  if 'cooks-cloth-hat' in i: return 'chef'
  if 'pirate-king-hat' in i or 'sea-reaver-hat' in i: return 'pirate'
  if 'naval-officers-hat' in i or 'stormlord-hat' in i: return 'bicorne'
  if 'miners' in i: return 'miner'
  if '모자' in sub: return 'hat'
  if 'mask' in i: return 'mask'
  if '망토' in sub or 'cloak' in i: return 'cloak'
  if '장갑' in sub: return 'pgloves' if '판금' in sub else 'gloves'
  if '장화' in sub: return 'pboots' if '판금' in sub else 'boots'
  if '투구' in sub or 'helm' in i: return 'phelm' if ('판금' in sub or sub=='투구' and 'cloth' not in i) else ('hood' if '천' in sub else 'lhelm')
  if '판금' in sub: return 'plate'
  if '가죽' in sub or sub in('경갑','쿠쿠 갑옷'): return 'leather'
  if sub in('천 의복','의복'): return 'robe'
  if sub in('작업복','전투복','잠수복'): return 'suit'
  return 'cloth'
if __name__=="__main__":
  os.chdir("ca")
  for line in open(sys.argv[1]):
    i,sub=line.rstrip('\n').split('\t'); k=kind(i,sub)
    base={'plate':STEEL,'phelm':STEEL,'pgloves':STEEL,'pboots':STEEL,'leather':LEATHER,'lhelm':LEATHER,'gloves':LEATHER,'boots':LEATHER}.get(k,CLOTH)
    c=next((v for kk,v in SET if kk in i),None)
    if c is None:
      h=int(hashlib.md5(i.encode()).hexdigest(),16); c=tuple(max(0,min(255,v+((h>>(8*j))%40)-20)) for j,v in enumerate(base))
    a=GOLD if sum(c)<450 else (170,40,50)
    g={'plate':lambda:plate_armor(c,a),'phelm':lambda:helm_plate(c,a),'lhelm':lambda:helm_leather(c,a),'hood':lambda:hood(c,a),'mask':lambda:mask(c,a),
       'leather':lambda:leather_armor(c,a),'cloth':lambda:cloth_armor(c,a),'robe':lambda:cloth_armor(c,a,True),'suit':lambda:suit(c,a),'cloak':lambda:cloak(c,a),
       'gloves':lambda:gloves(c,a),'pgloves':lambda:gloves(c,a,True),'boots':lambda:boots(c,a),'pboots':lambda:boots(c,a,True),'divehelm':lambda:diving_helm(c,a),
       'blindfold':lambda:hat(c,a,'blindfold'),'chef':lambda:hat(c,a,'chef'),'pirate':lambda:hat(c,a,'pirate'),'bicorne':lambda:hat(c,a,'bicorne'),'miner':lambda:hat(c,a,'miner'),'hat':lambda:hat(c,a,'hat')}[k]()
    g.save(i)
