import math,os
from tarot import *
os.chdir('tarot')
# dreamcatcher
g=G()
WD=(150,100,60); WL=(200,150,96); WEB=(236,228,210); FE=(120,200,220); FED=(60,120,160); BE=(220,80,140); BED=(140,40,90)
g.ellipse((13,3,51,41),WD); g.ellipse((16,6,48,38),(58,42,78))
for k in range(64):
  t=k*2*math.pi/64; x=32+17.2*math.cos(t); y=22+17.2*math.sin(t); g.px(round(x),round(y),WL if math.sin(t)<0 else WD)
pts=[(32+15*math.cos(k*2*math.pi/7),22+15*math.sin(k*2*math.pi/7)) for k in range(7)]
for i in range(7): g.line([pts[i],pts[(i+3)%7]],WEB)
g.ellipse((29,19,35,25),BE); g.px(31,21,WEB)
g.rect(31,0,33,4,WD)
for x,l in [(20,16),(32,20),(44,16)]:
  y0=36 if x!=32 else 40
  g.line([(x,y0),(x,y0+4)],WD); g.ellipse((x-2,y0+4,x+2,y0+7),BE)
  g.poly([(x,y0+8),(x+3,y0+12),(x+2,y0+8+l-6),(x,y0+8+l-4),(x-2,y0+8+l-6),(x-3,y0+12)],FE)
  g.line([(x,y0+9),(x,y0+8+l-5)],FED)
g.save('cyber-tarot-reward-dreamcatcher')
# t-shirts
TS=(66,66,80); TSL=(100,102,120); TSD=(46,46,58)
for s,h in [('swords','cyan'),('wands','org'),('cups','blu'),('pentacles','grn')]:
  d,m,a=HUES[h]; g=G()
  g.poly([(20,8),(27,6),(37,6),(44,8),(58,18),(52,28),(47,24),(47,58),(17,58),(17,24),(12,28),(6,18)],TS)
  g.poly([(27,6),(37,6),(35,10),(29,10)],None); g.poly([(27,6),(37,6),(32,11)],None)
  g.line([(26,7),(32,12),(38,7)],TSL); g.line([(7,18),(20,9)],TSL); g.line([(18,25),(18,57)],TSD); g.line([(46,25),(46,57)],TSD)
  g.rect(18,56,46,57,TSD)
  g.ellipse((20,20,44,46),m)
  for (x,l) in [(23,4),(30,2),(40,5)]: g.rect(x,45,x,45+l,m)
  SUITS[s](g,25,25,CR,a)
  g.save('cyber-tarot-reward-tshirt-'+s)
