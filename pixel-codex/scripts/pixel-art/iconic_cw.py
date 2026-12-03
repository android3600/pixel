import os,math,sys
from px import G,sh,lt
M=(120,130,146); Md=(70,78,92); Ml=(186,194,206); WH=(250,250,244); DK=(34,38,48); GOLD=(222,174,64)
def brain(A):
  g=G(); P=(214,160,176); Pd=(160,100,120)
  g.ellipse((10,12,54,50),P); g.line([(32,13),(32,48)],Pd,1)
  for pts in [[(16,22),(22,20),(26,26)],[(14,34),(20,32),(24,38)],[(38,26),(44,20),(50,24)],[(40,38),(46,34),(50,38)],[(22,44),(28,40)],[(36,44),(42,42)]]: g.line(pts,Pd)
  g.rect(20,50,44,56,M); g.rect(20,50,44,50,Ml); g.rect(42,51,44,56,Md)
  for x in range(22,43,4): g.rect(x,57,x+1,60,GOLD)
  g.line([(32,50),(32,30),(40,30)],A,1); g.line([(26,50),(26,40),(18,40)],A,1)
  g.ellipse((37,27,43,33),A); g.ellipse((15,37,21,43),A)
  return g
def nerve(A):
  g=G()
  g.rect(28,4,36,60,Md)
  for y in range(6,58,9): g.rect(24,y,40,y+5,M); g.rect(24,y,40,y,Ml); g.rect(30,y+2,34,y+3,A)
  for y in (14,32,50):
    g.line([(24,y),(10,y-6),(6,y-2)],A,1); g.line([(40,y),(54,y-6),(58,y-2)],A,1)
    g.rect(5,y-3,7,y-1,lt(A,.5)); g.rect(57,y-3,59,y-1,lt(A,.5))
  return g
def cyheart(A):
  g=G()
  g.ellipse((10,14,34,38),M); g.ellipse((30,14,54,38),M); g.poly([(11,28),(53,28),(32,54)],M)
  g.ellipse((14,17,26,27),Ml)
  g.rect(26,6,30,16,Md); g.rect(36,4,40,16,Md); g.rect(26,6,30,6,Ml); g.rect(36,4,40,4,Ml)
  g.ellipse((24,24,40,40),DK); g.ellipse((27,27,37,37),A); g.ellipse((30,30,34,34),WH)
  g.line([(14,36),(22,36),(25,31)],A); g.line([(39,33),(42,38),(50,38)],A)
  return g
def plate(A):
  g=G()
  def hexa(cx,cy,r,c,ci):
    pts=[(cx+r*math.cos(math.pi/6+k*math.pi/3),cy+r*math.sin(math.pi/6+k*math.pi/3)) for k in range(6)]
    g.poly(pts,c); pts2=[(cx+(r-3)*math.cos(math.pi/6+k*math.pi/3),cy+(r-3)*math.sin(math.pi/6+k*math.pi/3)) for k in range(6)]; g.poly(pts2,ci)
  for (cx,cy) in [(22,20),(42,20),(12,37),(32,37),(52,37),(22,54),(42,54)]:
    hexa(cx,cy,10,sh(A,.55),A)
  for (cx,cy) in [(22,20),(32,37),(42,54)]: g.rect(cx-2,cy-4,cx-1,cy-2,lt(A,.6))
  return g
def bone(A):
  g=G(); B=(236,228,206); Bd=(180,170,146)
  g.rect(20,24,44,38,B); g.rect(20,35,44,38,Bd)
  for (cx,cy) in [(14,22),(14,40),(50,22),(50,40)]: g.ellipse((cx-8,cy-8,cx+8,cy+8),B)
  g.ellipse((8,16,16,24),WH); g.ellipse((44,16,52,24),WH)
  g.rect(22,28,42,31,A); g.rect(24,29,40,30,lt(A,.5))
  g.rect(26,24,27,38,GOLD); g.rect(37,24,38,38,GOLD)
  return g
def osunit(A):
  g=G()
  g.poly([(8,14),(56,14),(60,20),(60,46),(56,52),(8,52),(4,46),(4,20)],M)
  g.line([(8,15),(56,15)],Ml); g.rect(4,46,60,52,Md); g.poly([(4,46),(8,52),(56,52),(60,46)],Md)
  g.rect(10,20,54,40,DK)
  for i in range(5): g.rect(13+i*8,30-i*2,18+i*8,37,A if i<4 else lt(A,.5))
  g.rect(10,42,54,43,A)
  for x in range(10,55,6): g.rect(x,53,x+2,58,GOLD)
  return g
def deck(A):
  g=G()
  g.poly([(6,34),(30,20),(58,30),(34,48)],M); g.poly([(6,34),(34,48),(34,54),(6,40)],Md); g.poly([(34,48),(58,30),(58,36),(34,54)],sh(M,.8))
  g.poly([(14,33),(30,24),(48,31),(32,41)],DK)
  g.line([(18,33),(30,27),(42,31)],A); g.line([(22,35),(32,31),(40,34)],A)
  g.ellipse((28,30,34,35),lt(A,.5))
  for i in range(4): g.rect(8+i*6,37+i*3,10+i*6,38+i*3,A)
  return g
def eye(A):
  g=G()
  g.ellipse((4,16,60,48),Ml); g.ellipse((6,18,58,46),WH)
  g.ellipse((20,18,44,46),sh(A,.6)); g.ellipse((23,21,41,43),A)
  for k in range(8):
    a=k*math.pi/4; g.line([(32+4*math.cos(a),32+4*math.sin(a)),(32+9*math.cos(a),32+9*math.sin(a))],sh(A,.6))
  g.ellipse((28,28,36,36),DK); g.rect(26,24,28,26,WH)
  g.rect(4,30,10,33,M); g.rect(54,30,60,33,M)
  return g
def hand(A):
  g=G()
  g.rect(16,26,46,54,M); g.rect(16,50,46,54,Md)
  for i,x in enumerate((16,24,32,40)):
    top=10 if i in (1,2) else 14
    g.rect(x,top,x+5,26,M); g.rect(x,top,x+5,top,Ml); g.rect(x,18,x+5,18,Md)
  g.poly([(46,32),(52,24),(56,26),(50,38),(46,40)],M)
  g.ellipse((24,32,40,48),sh(A,.6)); g.ellipse((27,35,37,45),A); g.ellipse((30,38,34,42),WH)
  g.rect(18,56,44,60,Md)
  return g
def mantis(A):
  g=G(); BK=(40,42,50); BKl=(80,84,96)
  g.poly([(2,30),(7,24),(40,21),(40,45),(7,43),(2,37)],BK); g.line([(7,25),(40,22)],BKl); g.rect(10,32,38,33,A)
  for x in range(12,38,8): g.rect(x,23,x+1,44,Md)
  BL=(214,222,230); BD=(130,140,152)
  g.poly([(28,24),(38,17),(48,10),(57,4),(62,1),(61,7),(54,15),(44,23),(36,29)],BL)
  g.line([(36,28),(44,22),(54,14),(60,7)],BD,2); g.line([(30,23),(39,16),(49,9),(58,3)],A)
  g.rect(36,36,39,39,(250,200,40))
  return g
def faceplate(A):
  g=G()
  g.poly([(14,8),(50,8),(54,24),(48,50),(38,58),(26,58),(16,50),(10,24)],Ml)
  g.poly([(14,8),(50,8),(52,14),(12,14)],WH)
  g.poly([(16,24),(28,24),(28,30),(18,30)],DK); g.poly([(36,24),(48,24),(46,30),(36,30)],DK)
  g.rect(19,26,26,28,A); g.rect(38,26,45,28,A)
  g.rect(31,16,33,44,Md); g.rect(24,44,40,46,Md)
  for x in range(26,39,3): g.rect(x,48,x+1,52,Md)
  return g
def leg(A):
  g=G()
  g.poly([(22,2),(40,2),(38,26),(24,26)],M); g.line([(23,3),(39,3)],Ml)
  g.ellipse((22,22,40,38),Md); g.ellipse((26,26,36,34),A); g.ellipse((29,28,33,32),WH)
  g.poly([(24,34),(38,34),(36,54),(26,54)],M); g.rect(36,34,38,54,Md)
  g.poly([(20,54),(40,54),(50,60),(20,60)],Md)
  g.line([(22,6),(26,22)],A); g.line([(38,6),(34,22)],A); g.line([(26,38),(28,52)],A); g.line([(36,38),(34,52)],A)
  return g
ITEMS={
'axolotl':(brain,(250,120,170)),'cox2':(brain,(90,230,120)),'ram-reallocator':(brain,(80,150,255)),'quantum-tuner':(brain,(180,110,255)),
'adreno-trigger':(nerve,(255,140,40)),'deep-field':(nerve,(60,220,240)),'revulsor':(nerve,(240,60,70)),
'electromag-recycler':(cyheart,(80,170,255)),'isometric-stabilizer':(cyheart,(250,210,60)),
'chitin':(plate,(210,150,50)),'peripheral-inverse':(plate,(40,190,170)),
'rara-avis':(bone,(220,60,90)),
'apogee':(osunit,(120,230,110)),'falcon':(osunit,(70,210,255)),'militech-berserk':(osunit,(240,60,50)),'chrome-compressor':(osunit,(220,226,236)),
'netwatch-netdriver':(deck,(60,140,255)),'militech-canto':(deck,(250,200,40)),
'cockatrice':(eye,(230,50,60)),'immovable-force':(hand,(120,200,255)),'maxtac-mantis':(mantis,(240,60,60)),
'behavioral-faceplate':(faceplate,(70,230,220)),'leeroy-ligament':(leg,(250,150,40)),
}
os.chdir('iconic')
for k,(f,a) in ITEMS.items(): f(a).save('cyber-iconic-cyberware-'+k)
