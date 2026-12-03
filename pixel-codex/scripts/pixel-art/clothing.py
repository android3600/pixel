import os,sys,math
from px import G,sh,lt
WH=(250,250,244); DK=(34,38,48); GOLD=(222,174,64); MET=(170,178,190); GL=(40,60,90); GLH=(120,170,220)
def P(c,a): return c,lt(c,.35),sh(c,.62),a
def jacket(c,a,long=False):
  b,hi,lo,_=P(c,a); g=G(); bot=60 if long else 50
  g.poly([(20,8),(27,6),(37,6),(44,8),(54,16),(60,46),(52,48),(48,26),(48,bot),(16,bot),(16,26),(12,48),(4,46),(10,16)],b)
  g.poly([(27,6),(32,16),(37,6)],None if False else lo); g.poly([(24,7),(32,20),(28,24),(22,10)],hi); g.poly([(40,7),(32,20),(36,24),(42,10)],hi)
  g.line([(32,20),(32,bot)],a); g.rect(16,bot-3,48,bot,lo); g.rect(4,43,12,46,a); g.rect(52,43,60,46,a)
  g.line([(11,18),(5,44)],hi); g.rect(20,32,26,33,lo); g.rect(38,32,44,33,lo)
  return g
def shirt(c,a,sleeve=True):
  b,hi,lo,_=P(c,a); g=G()
  pts=[(20,8),(27,6),(37,6),(44,8),(58,18),(52,28),(47,24),(47,58),(17,58),(17,24),(12,28),(6,18)] if sleeve else [(22,6),(28,6),(32,12),(36,6),(42,6),(46,20),(46,58),(18,58),(18,20)]
  g.poly(pts,b); g.poly([(27,6),(37,6),(32,12)],lo)
  if sleeve: g.line([(7,18),(20,9)],hi)
  g.rect(17,55,47,58,lo); g.rect(24,26,40,38,a); g.rect(26,28,38,36,lt(a,.4))
  return g
def bra(c,a):
  b,hi,lo,_=P(c,a); g=G()
  g.ellipse((10,22,32,44),b); g.ellipse((32,22,54,44),b); g.rect(8,40,56,46,lo); g.line([(16,22),(20,6)],b,2); g.line([(48,22),(44,6)],b,2)
  g.ellipse((15,27,23,35),hi); g.ellipse((37,27,45,35),hi); g.rect(30,30,34,40,a)
  return g
def vest(c,a,harness=False):
  b,hi,lo,_=P(c,a); g=G()
  if harness:
    g.line([(20,6),(28,58)],b,4); g.line([(44,6),(36,58)],b,4); g.rect(16,30,48,36,b); g.rect(28,28,36,38,a); g.rect(24,50,40,54,lo)
    return g
  g.poly([(18,6),(26,6),(32,18),(38,6),(46,6),(50,20),(50,56),(14,56),(14,20)],b)
  for y in (24,34,44): g.rect(18,y,30,y+7,lo); g.rect(34,y,46,y+7,lo); g.rect(18,y,30,y,hi); g.rect(34,y,46,y,hi)
  g.rect(31,18,33,56,a)
  return g
def shrug(c,a):
  b,hi,lo,_=P(c,a); g=G()
  for (x,y,r) in [(14,26,10),(24,20,11),(40,20,11),(50,26,10),(10,38,8),(54,38,8),(20,32,9),(44,32,9)]: g.ellipse((x-r,y-r,x+r,y+r),b)
  g.ellipse((26,24,38,36),None); g.ellipse((26,24,38,36),lo)
  for (x,y) in [(18,16),(30,12),(44,14),(52,22),(10,30)]: g.rect(x,y,x+2,y+1,hi)
  g.rect(30,36,34,42,a)
  return g
def pants(c,a):
  b,hi,lo,_=P(c,a); g=G()
  g.poly([(16,4),(48,4),(52,60),(36,60),(32,22),(28,60),(12,60)],b); g.rect(16,4,48,8,lo); g.rect(30,5,34,7,a)
  g.line([(18,10),(14,58)],hi); g.rect(14,36,26,42,lo); g.rect(38,36,50,42,lo); g.rect(16,37,24,40,a); g.rect(40,37,48,40,a)
  return g
def skirt(c,a):
  b,hi,lo,_=P(c,a); g=G()
  g.poly([(18,12),(46,12),(54,50),(10,50)],b); g.rect(18,12,46,16,lo); g.rect(30,13,34,15,a)
  for x in (22,32,42): g.line([(x,18),(x+(x-32)//3,48)],lo)
  return g
def boots(c,a,kind='boot'):
  b,hi,lo,_=P(c,a); g=G()
  for ox in (0,26):
    if kind=='pump':
      g.poly([(4+ox,24),(10+ox,24),(28+ox,42),(30+ox,50),(14+ox,50),(8+ox,36)],b); g.rect(4+ox,36,8+ox,56,lo); g.line([(10+ox,28),(26+ox,44)],hi); g.rect(16+ox,46,28+ox,47,a)
    elif kind=='shoe':
      g.poly([(4+ox,40),(18+ox,36),(30+ox,44),(30+ox,52),(4+ox,52)],b); g.rect(4+ox,50,30+ox,54,WH); g.line([(8+ox,42),(18+ox,39)],a,2)
    else:
      g.poly([(6+ox,12),(18+ox,12),(18+ox,40),(30+ox,46),(30+ox,54),(6+ox,54)],b); g.rect(6+ox,50,30+ox,54,lo)
      g.rect(6+ox,12,18+ox,15,lo); g.line([(8+ox,18),(8+ox,48)],hi); g.rect(10+ox,26,16+ox,28,a)
  return g
def helmet(c,a):
  b,hi,lo,_=P(c,a); g=G()
  g.ellipse((8,6,56,56),b); g.rect(8,46,56,56,None); g.rect(10,44,54,50,lo)
  g.poly([(14,26),(50,26),(52,40),(12,40)],GL); g.line([(18,28),(26,28)],GLH); g.rect(12,30,52,31,a)
  g.ellipse((14,10,30,22),hi)
  return g
def cap(c,a):
  b,hi,lo,_=P(c,a); g=G()
  g.ellipse((10,14,48,48),b); g.rect(8,36,50,48,None); g.poly([(10,36),(60,36),(56,42),(10,40)],lo)
  g.line([(29,15),(29,36)],lo); g.ellipse((26,12,32,17),a); g.ellipse((16,20,26,28),hi); g.rect(20,28,30,32,a)
  return g
def glasses(c,a,goggle=False):
  b,hi,lo,_=P(c,a); g=G()
  if goggle:
    g.rect(2,26,62,32,lo); g.ellipse((8,18,32,42),b); g.ellipse((32,18,56,42),b)
    g.ellipse((12,22,28,38),a); g.ellipse((36,22,52,38),a); g.rect(14,24,18,26,lt(a,.6)); g.rect(38,24,42,26,lt(a,.6))
  else:
    g.poly([(6,24),(28,24),(26,38),(10,38)],GL); g.poly([(36,24),(58,24),(54,38),(38,38)],GL)
    g.rect(4,22,60,25,b); g.rect(28,26,36,27,b); g.line([(8,26),(14,26)],GLH); g.line([(38,26),(44,26)],GLH)
    g.rect(2,22,4,30,b); g.rect(60,22,62,30,b)
  return g
def gasmask(c,a):
  b,hi,lo,_=P(c,a); g=G()
  g.ellipse((12,8,52,52),b); g.ellipse((16,16,30,30),GL); g.ellipse((34,16,48,30),GL)
  g.ellipse((24,36,40,54),lo); for_=[g.rect(26,y,38,y,a) for y in (40,44,48)]
  g.ellipse((6,38,20,52),MET); g.ellipse((44,38,58,52),MET)
  return g
def suit(c,a):
  b,hi,lo,_=P(c,a); g=G()
  g.ellipse((26,2,38,12),lo)
  g.poly([(20,12),(44,12),(54,20),(58,40),(52,40),(46,24),(46,40),(48,60),(36,60),(32,42),(28,60),(16,60),(18,40),(18,24),(12,40),(6,40),(10,20)],b)
  g.line([(32,14),(32,40)],a); g.rect(18,38,46,40,lo); g.line([(21,14),(19,36)],hi); g.rect(36,18,42,22,a)
  return g
def kind(i):
  for k,f in [('gas-mask','gasmask'),('helmet','helmet'),('headgear','helmet'),('cap','cap'),('goggles','goggle'),('ocuset','goggle'),('infovisor','goggle'),('techgogs','goggle'),
    ('glasses','glasses'),('aviators','glasses'),('spectacles','glasses'),('skirt-with-jacket','jacket'),('coat','coat'),('jacket','jacket'),('blazer','jacket'),('shrug','shrug'),
    ('harness','harness'),('vest','vest'),('bustier','bra'),('bra','bra'),('foldtop','tank'),('tank-top','tank'),('jumpsuit','suit'),('suit','suit'),
    ('shirt','shirt'),('skirt','skirt'),('pants','pants'),('slacks','pants'),('pumps','pump'),('shoes','shoe'),('steel-toes','boot'),('boots','boot')]:
    if k in i: return f
  return 'shirt'
COL=[('king', (60, 44, 40)), ('nus', (60, 66, 74)), ('witcher', (120, 84, 52)), ('johnny', (36, 36, 40)), ('role-cop', (40, 60, 120)), ('role-corporate', (50, 54, 64)), ('role-fixer', (120, 30, 50)), ('role-media', (40, 130, 140)), ('role-netrunner', (110, 60, 170)), ('role-nomad', (140, 96, 60)), ('role-rockerboy', (36, 34, 40)), ('role-solo', (90, 100, 70)), ('role-techie', (220, 130, 40)), ('wolf', (120, 124, 132)), ('galaxy', (40, 40, 100)), ('rarog', (110, 40, 40)), ('wild-hunt', (40, 50, 70)), ('gwent', (140, 100, 50)), ('prison', (240, 130, 40)), ('blackout', (40, 40, 46)), ('dust-devil', (176, 150, 104)), ('dust-tracker', (150, 120, 80)), ('backbreaker', (110, 120, 80)), ('ventilated', (90, 110, 130)), ('whiteout', (232, 232, 236)), ('rusted', (170, 90, 50)), ('ash', (120, 120, 124)), ('micro-ribbed', (80, 90, 110)), ('polyvinyl', (90, 100, 70)), ('chrome', (190, 198, 210)), ('umber', (130, 80, 46)), ('luminous', (240, 226, 180)), ('sunbaked', (220, 150, 80)), ('amaranthine', (180, 60, 110)), ('jinguji-standard', (60, 60, 70)), ('hydro', (40, 120, 210)), ('midnight', (30, 36, 80)), ('solar', (240, 150, 40)), ('maxi-standard', (110, 110, 124)), ('ember', (220, 80, 40)), ('pink', (240, 100, 180)), ('quickdry', (80, 190, 200)), ('ultraviolet', (130, 70, 200)), ('aramid', (100, 110, 80)), ('spectral', (70, 50, 110))]
ACC={'jinguji':GOLD,'johnny':(240,200,40),'role-rockerboy':(220,40,50),'role-cop':(240,220,120),'role-corporate':(200,200,210),'galaxy':(250,230,120),'netwatch':(80,200,255),'maxi':WH,'nus':(240,80,60),'wolf':(220,220,230),'wild-hunt':(200,40,40)}
os.chdir('clo')
for line in open(sys.argv[1]):
  i=line.strip()
  if not i: continue
  c=next((v for k,v in COL if k in i),(110,110,124))
  a=next((v for k,v in ACC.items() if k in i),None) or (lt(c,.55) if sum(c)<300 else sh(c,.5))
  k=kind(i)
  f={'jacket':lambda:jacket(c,a),'coat':lambda:jacket(c,a,True),'shirt':lambda:shirt(c,a),'tank':lambda:shirt(c,a,False),'bra':lambda:bra(c,a),
     'vest':lambda:vest(c,a),'harness':lambda:vest(c,a,True),'shrug':lambda:shrug(c,a),'pants':lambda:pants(c,a),'skirt':lambda:skirt(c,a),
     'boot':lambda:boots(c,a),'shoe':lambda:boots(c,a,'shoe'),'pump':lambda:boots(c,a,'pump'),'helmet':lambda:helmet(c,a),'cap':lambda:cap(c,a),
     'glasses':lambda:glasses(c,a),'goggle':lambda:glasses(c,a,True),'gasmask':lambda:gasmask(c,a),'suit':lambda:suit(c,a)}[k]
  f().save(i)
