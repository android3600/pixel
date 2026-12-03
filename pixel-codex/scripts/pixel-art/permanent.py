import os,math
from px import G
from px import sh,lt
WH=(250,250,244)
def badge(g,cx,cy,col,sym):
  g.ellipse((cx-8,cy-8,cx+8,cy+8),sh(col,.6)); g.ellipse((cx-6,cy-6,cx+6,cy+6),col)
  sym(g,cx,cy)
def heart(g,cx,cy):
  g.ellipse((cx-5,cy-4,cx-1,cy),WH); g.ellipse((cx+1,cy-4,cx+5,cy),WH); g.poly([(cx-5,cy-1),(cx+5,cy-1),(cx,cy+4)],WH)
def bolt(g,cx,cy):
  g.poly([(cx+1,cy-5),(cx-4,cy+1),(cx,cy+1),(cx-2,cy+5),(cx+4,cy-1),(cx,cy-1),(cx+2,cy-5)],WH)
def ram(g,cx,cy):
  g.rect(cx-4,cy-3,cx+4,cy+3,WH); g.rect(cx-2,cy-1,cx+2,cy+1,(40,110,200))
  for x in (cx-3,cx,cx+3): g.px(x,cy-4,WH); g.px(x,cy+4,WH)
def drink():
  g=G(); C=(200,220,235); Cd=(130,150,170); L=(60,200,255); Ld=(30,110,190)
  g.poly([(18,16),(42,16),(38,56),(22,56)],C); g.poly([(20,22),(40,22),(37,54),(23,54)],L); g.poly([(30,22),(40,22),(37,54),(31,54)],Ld)
  g.rect(16,12,44,16,Cd); g.rect(16,12,44,12,WH); g.line([(34,12),(40,2)],(240,70,150),2)
  g.rect(22,26,24,40,lt(L,.6))
  badge(g,46,46,(50,120,220),ram); return g
def burger():
  g=G(); B=(214,150,70); Bl=(240,190,110); M=(110,60,40); Le=(100,190,70); Ch=(250,200,60); T=(220,60,50)
  g.ellipse((8,14,48,34),B); g.rect(8,24,48,30,None)
  g.ellipse((8,14,48,34),B); g.rect(8,25,48,34,None)
  g.line([(16,17),(30,15)],Bl)
  for (x,y) in [(18,20),(26,18),(34,19),(40,22)]: g.px(x,y,WH)
  g.poly([(6,25),(50,25),(48,29),(8,29)],Le); g.rect(8,28,48,30,T)
  g.rect(8,31,48,37,M); g.poly([(10,30),(46,30),(40,34),(16,34)],Ch)
  g.rect(9,38,47,44,B); g.rect(9,43,47,44,sh(B,.7))
  badge(g,48,46,(210,50,60),heart); return g
def noodles():
  g=G(); Bo=(220,60,50); Bd=(140,30,30); N=(250,220,140); Nd=(210,170,90); Br=(150,90,40)
  g.ellipse((8,20,52,32),Nd); g.poly([(8,26),(52,26),(46,46),(14,46)],Bo); g.rect(18,46,42,49,Bd)
  g.ellipse((10,21,50,30),Br)
  for x in range(14,46,5): g.line([(x,26),(x+6,22)],N)
  g.ellipse((32,22,40,27),WH); g.ellipse((34,23,38,26),(250,190,50))
  g.line([(30,20),(46,4)],(170,120,70),2); g.line([(34,20),(50,6)],(170,120,70),2)
  g.rect(12,32,48,33,WH)
  badge(g,48,46,(230,170,30),bolt); return g
def perkshard():
  g=G(); Sh=(60,220,170); Sd=(20,130,110); Sl=(180,255,230); F=(40,44,54); Fl=(90,96,110)
  g.poly([(20,6),(44,6),(50,12),(50,58),(14,58),(14,12)],F)
  g.line([(20,7),(43,7)],Fl)
  g.poly([(19,14),(45,14),(45,46),(19,46)],Sd); g.poly([(21,16),(43,16),(43,44),(21,44)],Sh)
  g.poly([(32,19),(39,30),(32,41),(25,30)],Sl); g.poly([(32,23),(36,30),(32,37),(28,30)],Sd)
  for x in range(18,47,4): g.rect(x,50,x+1,56,(214,170,60))
  g.rect(22,15,24,18,Sl); return g
RC=(70,230,240); RCd=(30,120,150)
def relic_glyph(g,cx,cy,big=1):
  r=8*big
  g.ellipse((cx-r,cy-r,cx+r,cy+r),RCd); g.ellipse((cx-r+2,cy-r+2,cx+r-2,cy+r-2),RC)
  g.poly([(cx,cy-r+3),(cx+r-4,cy),(cx,cy+r-3),(cx-r+4,cy)],WH); g.rect(cx-1,cy-1,cx+1,cy+1,RCd)
def relic_chip():
  g=G(); F=(50,56,68); Fl=(110,120,136); Fd=(30,34,42)
  g.poly([(12,20),(52,20),(56,24),(56,44),(52,48),(12,48),(8,44),(8,24)],F)
  g.line([(12,21),(52,21)],Fl); g.rect(10,44,54,47,Fd)
  for x in range(14,52,5): g.rect(x,48,x+2,53,(214,170,60)); g.rect(x,14,x+2,19,(214,170,60))
  relic_glyph(g,32,34,1.3); return g
def terminal():
  g=G(); K=(80,86,70); Kd=(50,54,44); Kl=(120,128,104); Y=(250,200,40); S=(18,26,34)
  g.rect(14,6,50,52,K); g.rect(14,6,50,7,Kl); g.rect(46,8,50,52,Kd)
  g.rect(18,10,44,34,S); relic_glyph(g,31,22,1.2)
  g.rect(18,38,44,44,Kd)
  for x in range(19,44,4): g.rect(x,39,x+2,40,Kl); g.rect(x,42,x+2,43,Kl)
  for x in range(14,50,6): g.rect(x,48,x+2,52,Y)
  g.rect(20,53,44,58,Kd); return g
os.chdir('perm')
ids=[l.strip() for l in open('../perm_ids.txt') if l.strip()]
for i in ids:
  if '-ram-' in i: f=drink
  elif '-health-' in i: f=burger
  elif '-stamina-' in i: f=noodles
  elif 'perk-shard' in i: f=perkshard
  elif 'relic-story' in i: f=relic_chip
  else: f=terminal
  f().save(i)
