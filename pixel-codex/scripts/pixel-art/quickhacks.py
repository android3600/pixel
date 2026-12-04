import os,math
from px import G,sh,lt
WH=(250,250,244); DK=(18,22,32); DK2=(30,36,52)
CAT={'ult':(190,90,255),'dmg':(255,80,70),'ctl':(250,200,50),'cov':(60,220,240)}
def tile(c):
  g=G()
  g.poly([(10,4),(54,4),(60,10),(60,54),(54,60),(10,60),(4,54),(4,10)],sh(c,.55))
  g.poly([(11,7),(53,7),(57,11),(57,53),(53,57),(11,57),(7,53),(7,11)],DK)
  g.line([(11,6),(53,6)],c); g.line([(5,11),(5,30)],c)
  for y in range(12,56,6): g.rect(9,y,55,y,DK2)
  g.rect(48,50,54,52,c); g.rect(42,50,45,52,sh(c,.6))
  return g
def bait(g,c):
  for r,col in [(14,c),(9,DK),(5,c)]: g.ellipse((30-r,30-r,30+r,30+r),col)
  g.line([(44,14),(44,26),(40,30)],WH,2); g.rect(42,12,46,14,WH)
def contagion(g,c):
  for (x,y) in [(30,18),(19,38),(41,38)]:
    g.ellipse((x-8,y-8,x+8,y+8),c); g.ellipse((x-4,y-4,x+4,y+4),DK)
  g.ellipse((26,28,34,36),WH)
def cripple(g,c):
  g.poly([(26,12),(34,12),(34,34),(42,46),(36,48),(28,36),(26,36)],c)
  g.line([(16,20),(46,50)],WH,3); g.line([(46,20),(16,50)],WH,3)
def psychosis(g,c):
  g.ellipse((16,12,44,42),c); g.rect(24,40,36,48,c)
  pts=[]
  for k in range(40):
    t=k*0.45; r=1+t*1.1; pts.append((30+r*math.cos(t),27+r*math.sin(t)))
  g.line(pts,DK,1)
def malfunction(g,c):
  g.rect(16,16,44,44,c); g.rect(20,20,40,40,DK)
  for x in range(18,44,6): g.rect(x,11,x+1,15,c); g.rect(x,45,x+1,49,c)
  g.line([(24,20),(30,30),(26,34),(34,40)],WH,2)
def detonate(g,c):
  g.ellipse((14,22,38,46),c); g.rect(22,16,30,22,lt(c,.4)); g.line([(30,18),(36,14)],WH)
  for k in range(8):
    a=k*math.pi/4; g.line([(44+4*math.cos(a),18+4*math.sin(a)),(44+9*math.cos(a),18+9*math.sin(a))],WH)
def memory(g,c):
  g.ellipse((14,12,46,42),c); g.line([(30,13),(30,40)],DK)
  for y in (20,26,32): g.rect(18,y,44,y+1,DK)
  g.poly([(34,38),(48,30),(52,36),(40,46)],WH); g.poly([(34,38),(40,46),(36,48),(30,42)],sh(c,.6))
def overheat(g,c):
  g.poly([(30,10),(42,26),(44,38),(38,48),(22,48),(16,38),(20,26),(26,32)],c)
  g.poly([(30,24),(37,34),(36,44),(24,44),(23,36)],lt(c,.5)); g.ellipse((26,38,34,46),WH)
def ping(g,c):
  g.ellipse((26,38,34,46),WH)
  for r in (10,16,22):
    for k in range(-6,7):
      a=-math.pi/2+k*0.12; g.rect(int(30+r*math.cos(a)),int(42+r*math.sin(a)),int(30+r*math.cos(a))+1,int(42+r*math.sin(a)),c)
def reboot(g,c):
  g.ellipse((12,20,48,40),c); g.ellipse((15,23,45,37),DK); g.ellipse((24,24,36,36),c); g.ellipse((28,28,32,32),WH)
  for k in range(14):
    a=k*0.4; g.rect(int(30+20*math.cos(a)),int(30+20*math.sin(a)),int(30+20*math.cos(a))+1,int(30+20*math.sin(a))+1,WH)
def backup(g,c):
  for (x,y,cc) in [(20,22,sh(c,.7)),(40,22,sh(c,.7)),(30,18,c)]:
    g.ellipse((x-5,y-5,x+5,y+5),cc); g.poly([(x-8,y+16),(x-6,y+6),(x+6,y+6),(x+8,y+16)],cc)
  g.rect(28,42,32,50,WH); g.rect(26,44,34,46,WH)
def short(g,c):
  g.poly([(36,8),(18,32),(28,32),(22,52),(42,26),(32,26),(40,8)],c); g.line([(35,10),(23,28)],WH)
def sonic(g,c):
  g.rect(12,24,20,36,c); g.poly([(20,24),(30,14),(30,46),(20,36)],c)
  for r in (8,14,20):
    for k in range(-5,6):
      a=k*0.14; g.rect(int(30+r*math.cos(a)),int(30+r*math.sin(a)),int(30+r*math.cos(a))+1,int(30+r*math.sin(a)),WH)
def skull(g,c):
  g.ellipse((16,12,44,40),c); g.rect(21,36,39,46,c)
  g.ellipse((20,22,28,30),DK); g.ellipse((32,22,40,30),DK); g.poly([(30,31),(27,35),(33,35)],DK)
  for x in range(23,38,4): g.rect(x,40,x,46,DK)
def burnout(g,c):
  g.ellipse((22,22,38,38),c); 
  for a in (0.3,1.4,2.6,3.6,4.8,5.6): g.line([(30,30),(30+16*math.cos(a),30+16*math.sin(a))],c,2)
  g.ellipse((26,26,34,34),WH); g.poly([(40,8),(46,16),(44,22),(38,22),(36,16)],(255,120,50))
def collapse(g,c):
  for (x,y) in [(14,40),(26,40),(38,40),(20,28),(32,26)]: g.rect(x,y,x+10,y+8,c); g.rect(x+1,y+1,x+9,y+1,lt(c,.4))
  g.rect(36,12,44,18,c); g.line([(30,10),(26,22),(34,20),(30,34)],WH)
def glitch(g,c):
  def gun(dx,col):
    g.rect(12+dx,22,46+dx,30,col); g.rect(16+dx,30,24+dx,44,col); g.rect(40+dx,18,48+dx,22,col)
  gun(-3,(255,60,120)); gun(3,(60,220,240)); gun(0,c)
  g.rect(10,26,50,27,DK); g.rect(10,36,30,36,DK)
ITEMS={'bait':('cov',bait),'contagion':('dmg',contagion),'cripple-movement':('ctl',cripple),'cyberpsychosis':('ult',psychosis),
'cyberware-malfunction':('ctl',malfunction),'detonate-grenade':('ult',detonate),'memory-wipe':('cov',memory),'overheat':('dmg',overheat),
'ping':('cov',ping),'reboot-optics':('ctl',reboot),'request-backup':('cov',backup),'short-circuit':('dmg',short),'sonic-shock':('cov',sonic),
'suicide':('ult',skull),'synapse-burnout':('ult',burnout),'system-collapse':('ult',collapse),'weapon-glitch':('ctl',glitch)}
os.chdir('qh')
for k,(cat,f) in ITEMS.items():
  c=CAT[cat]; g=tile(c); f(g,c); g.save('cyber-iconic-quickhack-'+k)
