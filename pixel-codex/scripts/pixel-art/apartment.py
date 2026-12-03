import os,math
from px import G,sh,lt
WH=(250,250,244); DK=(34,38,48); M=(120,130,146); Md=(70,78,92); Ml=(186,194,206); GOLD=(222,174,64); GOLDd=(150,104,34)
WOOD=(150,96,56); WOODd=(100,60,34); WOODl=(196,140,90)
def frame(g,x0,y0,x1,y1,c=WOOD,cd=WOODd,cl=WOODl):
  g.rect(x0,y0,x1,y1,c); g.rect(x0,y0,x1,y0+1,cl); g.rect(x1-1,y0,x1,y1,cd); g.rect(x0,y1-1,x1,y1,cd)
def base(g,x0,x1,y):
  g.rect(x0,y,x1,y+4,DK if False else Md); g.rect(x0,y,x1,y,Ml)
def nomad_model():
  g=G(); R=(170,40,40); Rl=(220,90,80); Rd=(110,24,30)
  body=[(4,36),(5,33),(10,31),(22,29),(30,23),(42,23),(50,28),(58,28),(60,30),(60,40),(4,40)]
  g.poly(body,R); g.rect(4,37,60,40,Rd); g.line([(6,33),(22,30)],Rl); g.line([(30,24),(42,24)],Rl)
  g.poly([(24,29),(31,25),(41,25),(47,29)],(30,40,56))
  for cx in (14,50): g.ellipse((cx-7,33,cx+7,47),None); g.ellipse((cx-6,35,cx+6,47),(24,24,30)); g.ellipse((cx-2,39,cx+2,43),Ml)
  g.ellipse((34,31,40,37),GOLD); g.px(37,34,Rd)
  g.rect(2,48,62,53,WOODd); g.rect(2,48,62,48,WOODl)
  return g
def diorama():
  g=G(); C=(70,90,140); Cl=(110,140,200); N=(255,90,190); Y=(255,220,80)
  g.poly([(4,44),(32,54),(60,44),(32,34)],Md); g.poly([(4,44),(32,54),(32,58),(4,48)],DK); g.poly([(32,54),(60,44),(60,48),(32,58)],sh(Md,.8))
  for (x,w,h,c) in [(12,8,24,C),(22,8,34,Cl),(32,8,28,C),(42,8,20,Cl),(50,6,14,C)]:
    g.rect(x,48-h-(4 if x<32 else 0),x+w,48-(abs(x+w//2-32)//4),c)
    for y in range(48-h,46,4): g.rect(x+2,y,x+3,y+1,Y if (x+y)%3 else N)
  g.rect(24,12,25,14,N); g.rect(23,15,26,15,N)
  return g
def corpo_clock():
  g=G(); R=(200,30,40)
  g.ellipse((10,6,54,50),DK); g.ellipse((13,9,51,47),WH)
  for k in range(12):
    a=k*math.pi/6; g.rect(int(32+16*math.cos(a)),int(28+16*math.sin(a)),int(32+16*math.cos(a))+1,int(28+16*math.sin(a))+1,DK if k%3 else R)
  g.line([(32,28),(32,15)],DK,2); g.line([(32,28),(42,32)],DK,2); g.line([(32,28),(24,38)],R)
  g.ellipse((29,25,35,31),R)
  g.rect(16,50,48,56,DK); g.rect(16,50,48,50,Md); g.rect(28,52,36,54,R)
  return g
def shupe():
  g=G(); Gr=(110,170,80); Grd=(70,120,50); F=(240,140,180)
  g.ellipse((14,18,50,58),Gr); g.ellipse((20,28,44,54),lt(Gr,.3))
  g.poly([(14,26),(2,12),(18,20)],Gr); g.poly([(50,26),(62,12),(46,20)],Gr)
  g.ellipse((10,2,26,18),F); g.ellipse((38,2,54,18),F)
  g.ellipse((22,26,30,34),WH); g.ellipse((34,26,42,34),WH); g.rect(25,29,27,31,DK); g.rect(37,29,39,31,DK)
  g.ellipse((29,34,35,39),(220,90,120)); g.line([(26,42),(32,45),(38,42)],Grd)
  return g
def cat():
  g=G(); C=(150,150,160); Cd=(100,100,112); Cl=(200,200,210); Y=(240,210,80)
  g.ellipse((14,30,50,60),C); g.ellipse((18,10,46,36),C)
  g.poly([(19,16),(20,2),(29,12)],C); g.poly([(45,16),(44,2),(35,12)],C)
  g.poly([(21,13),(22,6),(27,12)],(230,150,160)); g.poly([(43,13),(42,6),(37,12)],(230,150,160))
  g.ellipse((23,19,29,25),Y); g.ellipse((35,19,41,25),Y); g.rect(26,20,26,24,DK); g.rect(38,20,38,24,DK)
  g.poly([(30,27),(34,27),(32,29)],(230,120,140)); g.ellipse((24,40,40,58),Cl)
  g.line([(50,52),(58,44),(58,36)],C,3)
  for x in (24,30,36): g.rect(x,10,x+1,13,Cd)
  return g
def iguana():
  g=G(); Gr=(90,180,90); Grd=(50,120,60); Grl=(160,220,120)
  g.poly([(6,40),(18,32),(36,32),(46,36),(60,48),(58,50),(42,42),(30,44),(12,44)],Gr)
  g.ellipse((4,30,20,42),Gr); g.line([(18,32),(36,31)],Grl)
  for x in range(16,40,4): g.poly([(x,32),(x+2,27),(x+4,32)],Grd)
  g.rect(9,34,11,36,DK); g.ellipse((10,38,16,44),(250,160,140))
  for x in (16,34): g.line([(x,43),(x-2,50)],Grd,2)
  g.ellipse((40,50,54,62),(240,236,220)); g.rect(44,54,45,55,(200,190,170)); g.rect(49,57,50,58,(200,190,170))
  return g
def poster(bg,bgd,draw):
  g=G(); g.rect(10,4,54,60,bg); g.rect(10,4,54,5,lt(bg,.3)); g.rect(52,4,54,60,bgd); g.rect(10,58,54,60,bgd)
  g.rect(14,50,50,53,WH); g.rect(14,55,40,56,lt(bg,.5))
  for (x,y) in [(12,6),(51,6),(12,57),(51,57)]: g.px(x,y,Ml)
  draw(g); return g
def jackie():
  def d(g):
    Y=(250,200,40)
    for cx in (20,42): g.ellipse((cx-6,32,cx+6,44),DK); g.ellipse((cx-3,35,cx+3,41),Ml)
    g.poly([(18,36),(26,28),(38,28),(44,36),(36,38),(24,38)],(200,40,40)); g.rect(30,22,40,28,DK); g.rect(36,20,42,22,Ml)
    g.rect(16,10,48,14,Y); g.rect(20,16,44,17,WH)
  return poster((60,40,90),(36,24,56),d)
def lizzy_poster():
  def d(g):
    P=(255,90,190); C=(80,230,240)
    g.ellipse((20,12,44,36),P); g.ellipse((23,15,41,33),(60,20,70))
    g.rect(31,20,33,44,C); g.ellipse((27,40,37,48),C); g.rect(29,16,35,20,Ml)
    for (x,y) in [(16,10),(46,14),(18,40),(46,38)]: g.rect(x,y,x+1,y+1,C)
  return poster((30,20,40),(18,12,26),d)
def peralez():
  def d(g):
    B=(40,70,160); R=(210,40,50)
    g.rect(12,6,52,22,B); g.rect(12,24,52,28,R); g.rect(12,30,52,34,WH); g.rect(12,36,52,40,R)
    for (x,y) in [(18,10),(26,14),(34,10),(42,14)]: g.rect(x,y,x+2,y+2,WH)
    g.rect(24,42,40,48,WH); g.line([(27,45),(30,47),(37,42)],B,2)
  return poster((235,235,240),(180,180,190),d)
def diving():
  g=G(); Y=(250,200,40); Yd=(190,140,20); Gl=(120,200,230)
  g.rect(40,14,52,56,Y); g.ellipse((40,8,52,20),Y); g.rect(50,14,52,56,Yd); g.rect(44,4,48,9,Md)
  g.ellipse((6,16,36,46),DK); g.ellipse((9,19,33,43),Gl); g.ellipse((12,22,22,30),lt(Gl,.6))
  g.rect(18,44,24,52,DK); g.line([(24,50),(36,54),(42,40)],DK,2)
  g.rect(6,28,8,34,Md); g.rect(34,28,36,34,Md)
  return g
def laguna():
  g=G(); frame(g,6,8,58,54,GOLD,GOLDd,lt(GOLD,.4))
  S=(250,160,90); Sk=(240,110,120); W=(60,110,170)
  g.rect(10,12,54,30,Sk); g.rect(10,12,54,18,(150,90,170)); g.ellipse((26,22,38,34),(255,220,120)); g.rect(10,30,54,50,W)
  for y in (34,40,46): g.rect(16,y,24,y,lt(W,.4)); g.rect(34,y+2,46,y+2,lt(W,.4))
  g.rect(40,20,43,30,DK); g.rect(38,18,45,20,DK)
  return g
def arcade():
  g=G(); C=(70,40,130); Cd=(40,24,80); N=(80,230,240); P=(255,90,190)
  g.poly([(14,6),(50,6),(50,58),(14,58)],C); g.rect(46,6,50,58,Cd); g.rect(14,6,50,8,lt(C,.3))
  g.rect(16,10,48,16,P); g.rect(18,20,46,38,DK); g.rect(20,22,44,36,(20,60,60))
  for (x,y) in [(24,28),(30,26),(36,30),(40,24)]: g.rect(x,y,x+2,y+2,N)
  g.poly([(14,40),(50,40),(50,46),(14,46)],Md); g.rect(22,41,24,43,(240,60,60)); g.rect(34,41,36,43,N); g.rect(40,41,42,43,P)
  g.rect(28,50,36,54,Cd)
  return g
def record_player():
  g=G()
  g.poly([(4,36),(30,24),(60,34),(34,48)],WOOD); g.poly([(4,36),(34,48),(34,54),(4,42)],WOODd); g.poly([(34,48),(60,34),(60,40),(34,54)],sh(WOOD,.8))
  g.ellipse((12,26,44,44),DK); g.ellipse((22,31,34,39),(200,40,50)); g.px(28,35,WH)
  for r in (6,10): pass
  g.line([(50,30),(46,36),(36,38)],Ml,2); g.ellipse((48,27,54,32),Md)
  return g
def scorpion():
  g=G(); B=(200,40,40); Bd=(130,24,30); Cl=(200,230,240)
  g.rect(12,4,52,60,B); g.rect(12,4,52,12,Bd); g.rect(16,6,48,9,(250,200,40))
  g.rect(16,16,48,56,Cl); g.rect(18,18,46,54,lt(Cl,.4))
  g.ellipse((28,20,36,28),(220,180,140)); g.rect(26,28,38,42,DK); g.rect(22,29,25,38,DK); g.rect(39,29,42,38,DK); g.rect(27,42,30,52,DK); g.rect(34,42,37,52,DK)
  g.rect(30,30,34,32,(250,200,40)); g.rect(28,21,36,22,DK)
  return g
def painting():
  g=G(); frame(g,6,6,58,58,GOLD,GOLDd,lt(GOLD,.4))
  g.rect(10,10,54,54,(240,232,214))
  g.poly([(12,40),(30,14),(36,30)],(220,60,60)); g.ellipse((32,26,52,46),(40,90,170)); g.rect(14,44,36,50,(250,200,40)); g.line([(12,22),(52,52)],DK,2)
  return g
def altar():
  g=G()
  g.rect(8,40,56,46,WOOD); g.rect(8,40,56,40,WOODl); g.rect(12,46,16,58,WOODd); g.rect(48,46,52,58,WOODd)
  g.ellipse((26,18,38,40),(214,170,60)); g.ellipse((29,22,35,30),lt(GOLD,.4)); g.rect(24,36,40,40,GOLDd)
  g.rect(12,30,15,39,WH); g.rect(13,26,14,29,(255,180,60))
  g.rect(48,34,50,39,(150,60,40)); g.line([(49,33),(47,24),(51,16)],(200,200,210))
  return g
def roach_chest():
  g=G()
  g.rect(8,20,56,54,WOOD); g.rect(8,20,56,22,WOODl); g.rect(8,36,56,37,WOODd); g.rect(54,20,56,54,WOODd)
  g.poly([(8,20),(14,10),(50,10),(56,20)],WOODl); g.rect(28,34,36,40,GOLD)
  R=(110,60,30)
  g.ellipse((22,42,42,52),R); g.ellipse((36,42,46,50),R)
  for x in (26,32,38): g.line([(x,42),(x-3,39)],DK); g.line([(x,52),(x-3,55)],DK)
  g.line([(46,44),(52,40)],DK); g.line([(46,48),(52,44)],DK)
  return g
def vinyl():
  g=G(); P=(255,90,170)
  g.rect(4,8,46,50,(40,40,52)); g.rect(4,8,46,9,lt((40,40,52),.3)); g.rect(8,14,40,24,P)
  g.ellipse((20,14,60,54),DK); g.ellipse((34,28,46,40),(250,200,40)); g.px(40,34,DK)
  g.line([(26,40),(30,34),(34,42),(40,32),(46,44),(52,36)],WH)
  return g
def trauma_av():
  g=G(); W=(236,240,244); B=(40,140,200)
  g.poly([(6,30),(14,22),(50,22),(58,30),(54,38),(10,38)],W); g.rect(10,34,54,38,Ml)
  g.poly([(16,24),(28,24),(30,30),(14,30)],(30,40,56))
  g.rect(32,28,54,30,B); g.rect(40,24,44,34,(220,40,50)); g.rect(36,28,48,30,(220,40,50))
  for x in (8,44): g.rect(x,40,x+12,44,Md); g.rect(x,44,x+12,45,(120,220,255))
  g.rect(14,52,50,56,WOODd); g.rect(30,46,33,52,Md)
  return g
def chimera():
  g=G(); O=(255,110,40); Ol=(255,210,120)
  g.poly([(14,10),(50,10),(56,32),(50,54),(14,54),(8,32)],Md); g.line([(14,11),(50,11)],Ml)
  g.ellipse((20,18,44,46),(120,40,20)); g.ellipse((23,21,41,43),O); g.ellipse((28,26,36,38),Ol)
  for (x,y) in [(10,26),(52,26),(10,38),(52,38)]: g.rect(x,y,x+2,y+2,O)
  return g
def lizzy_bd():
  g=G(); P=(255,90,190)
  g.ellipse((10,8,54,52),DK); g.ellipse((13,11,51,49),(60,24,70))
  for r,c in [(16,P),(10,(200,60,160)),(5,WH)]:
    g.ellipse((32-r,30-r,32+r,30+r),c); g.ellipse((32-r+2,30-r+2,32+r-2,30+r-2),(60,24,70)) if r>5 else None
  g.rect(26,50,38,58,Md); for_=[g.rect(x,56,x+1,60,GOLD) for x in (27,31,35)]
  return g
def songbird_pin():
  g=G(); S=(200,206,216); Sd=(130,136,150)
  g.ellipse((16,16,48,48),Sd); g.ellipse((18,18,46,46),S)
  BI=(80,88,104)
  g.ellipse((26,26,40,36),BI); g.ellipse((36,22,44,30),BI); g.poly([(44,25),(48,26),(44,28)],GOLD)
  g.poly([(28,30),(22,20),(36,28)],BI); g.poly([(27,32),(18,40),(22,34)],BI); g.px(40,25,WH); g.rect(30,48,33,58,Sd)
  return g
def medal():
  g=G(); B=(40,70,160); R=(210,40,50)
  g.poly([(20,4),(44,4),(38,28),(26,28)],B); g.poly([(26,4),(30,4),(31,28),(28,28)],WH); g.poly([(34,4),(38,4),(36,28),(33,28)],R)
  g.ellipse((16,26,48,58),GOLDd); g.ellipse((19,29,45,55),GOLD)
  pts=[(32+10*math.cos(-math.pi/2+k*2*math.pi/5*2),42+10*math.sin(-math.pi/2+k*2*math.pi/5*2)) for k in range(5)]
  g.poly(pts,lt(GOLD,.5))
  return g
ITEMS={'lifepath-nomad-model':nomad_model,'lifepath-streetkid-diorama':diorama,'lifepath-corpo-clock':corpo_clock,'shupe-plush':shupe,'nibbles-cat':cat,
'iguana-pet':iguana,'jackie-posters':jackie,'lizzy-poster':lizzy_poster,'peralez-poster':peralez,'judy-diving-gear':diving,'laguna-bend-photo':laguna,
'river-arcade-game':arcade,'kerry-record-player':record_player,'scorpion-figure':scorpion,'brancesi-painting':painting,'zen-altar':altar,
'roach-race-chest':roach_chest,'growl-fm-vinyl':vinyl,'trauma-team-av':trauma_av,'chimera-core':chimera,'lizzy-bd':lizzy_bd,'songbird-pin':songbird_pin,'nusa-medal':medal}
os.chdir('apt')
for k,f in ITEMS.items(): f().save('cyber-apartment-'+k)
