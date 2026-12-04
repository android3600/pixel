import os,sys
from px import G
def sh(c,f): return tuple(max(0,min(255,int(v*f))) for v in c)
def lt(c,f): return tuple(min(255,int(v+(255-v)*f)) for v in c)
FAC={ # main, secondary, accent
'arasaka':((200,30,40),(36,36,42),(255,240,240)),
'militech':((96,104,72),(40,42,40),(250,200,40)),
'tsunami':((70,76,86),(26,28,34),(255,130,40)),
'mox':((236,80,170),(40,30,44),(255,200,240)),
'tyger-claws':((30,150,130),(30,30,36),(240,200,70)),
'valentinos':((150,28,46),(200,160,60),(255,230,140)),
'jinguji':((226,222,212),(40,40,44),(200,40,50)),
'kang-tao':((36,36,40),(214,170,60),(120,230,255)),
'moore-tech':((150,160,174),(40,70,140),(110,200,255)),
'aldecaldos':((150,92,52),(50,150,150),(255,210,140)),
'wraiths':((214,206,186),(150,30,30),(255,90,60)),
'sixth-street':((40,60,140),(220,220,226),(220,40,50)),
'barghest':((176,150,104),(50,46,40),(220,50,40)),
'darra-polytechnic':((236,190,40),(36,36,40),(255,250,210)),
'voodoo-boys':((60,40,110),(24,24,40),(80,240,240)),
}
def arm(g,M,S,A,x1=36):
  Md,Ml=sh(M,.62),lt(M,.35); Sd=sh(S,.6) if sum(S)>120 else lt(S,.25)
  g.poly([(2,30),(7,24),(x1,21),(x1,45),(7,43),(2,37)],M)
  g.line([(7,25),(x1,22)],Ml); g.line([(7,26),(x1,23)],Ml); g.poly([(2,37),(7,43),(x1,45),(x1,40),(7,39)],Md)
  for x in range(12,x1-2,8): g.rect(x,23,x+1,44,S)
  g.rect(x1-6,32,x1-3,34,A)
  return Md,Ml,Sd
def gorilla(M,S,A):
  g=G(); Md,Ml,Sd=arm(g,M,S,A,34)
  g.poly([(33,22),(56,18),(61,24),(61,44),(56,48),(33,44)],M)
  g.rect(33,44,56,47,Md); g.line([(34,22),(56,19)],Ml)
  for y in (21,28,35,41): g.rect(52,y,61,y+5,S); g.rect(53,y,60,y,lt(S,.35) if sum(S)<300 else Ml); g.rect(56,y+2,58,y+3,A)
  g.rect(38,28,46,38,S); g.rect(40,31,44,35,A)
  return g
def mantis(M,S,A):
  g=G(); Md,Ml,Sd=arm(g,M,S,A,40)
  g.poly([(38,25),(44,27),(44,40),(38,42)],S)
  BL=(214,222,230); BD=(130,140,152)
  g.poly([(28,24),(38,17),(48,10),(57,4),(62,1),(61,7),(54,15),(44,23),(36,29)],BL)
  g.line([(36,28),(44,22),(54,14),(60,7)],BD,2)
  g.line([(30,23),(39,16),(49,9),(58,3)],A)
  g.rect(28,24,32,28,Md)
  return g
def monowire(M,S,A):
  g=G(); Md,Ml,Sd=arm(g,M,S,A,38)
  g.poly([(37,26),(46,27),(48,31),(46,40),(37,41)],M); g.rect(38,38,46,41,Md)
  for y in (28,32,36): g.rect(46,y,51,y+2,M); g.rect(50,y,51,y+2,Md)
  g.ellipse((40,30,44,34),A)
  g.line([(44,33),(52,46),(58,52),(61,47),(56,40),(50,45),(46,60)],A,3)
  g.line([(44,33),(52,46),(58,52),(61,47),(56,40),(50,45),(46,60)],lt(A,.6),1)
  return g
def pls(M,S,A):
  g=G(); Md,Ml,Sd=arm(g,M,S,A,40)
  g.poly([(38,26),(48,28),(48,40),(38,42)],M); g.rect(39,38,48,41,Md)
  g.rect(14,12,52,23,S); g.rect(14,12,52,13,lt(S,.35) if sum(S)<400 else Ml); g.rect(14,22,52,23,Sd)
  g.rect(20,23,24,26,Md); g.rect(40,23,44,26,Md)
  for x in (53,):
    g.rect(52,11,56,24,M)
  for y in (13,17,21):
    g.rect(57,y-1,59,y+1,(30,30,36)); g.px(58,y,A)
  g.poly([(26,15),(30,15),(28,20)],A)
  return g
TYPES={'gorilla-arms':gorilla,'mantis-blades':mantis,'monowire':monowire,'projectile-launch-system':pls}
os.chdir('ware')
for line in open(sys.argv[1]):
  iid=line.strip()
  if not iid: continue
  rest=iid[len('cyber-glamdoc-'):]
  for t,f in TYPES.items():
    if rest.endswith(t):
      fac=rest[:-len(t)-1]; f(*FAC[fac]).save(iid)
