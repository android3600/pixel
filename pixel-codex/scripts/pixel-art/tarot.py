import math
from px import G
CR=(244,226,180); GD=(196,150,64); GDD=(120,84,40); WH=(255,250,236)
HUES={'mag':((70,20,64),(150,40,120),(255,90,190)),'cyan':((16,48,64),(30,110,140),(80,230,240)),
 'yel':((70,52,16),(150,110,30),(255,214,70)),'red':((70,16,24),(150,32,44),(255,80,80)),
 'grn':((16,56,36),(30,120,70),(110,240,140)),'pur':((40,22,72),(90,50,160),(190,130,255)),
 'org':((76,36,14),(170,80,30),(255,150,60)),'blu':((18,28,72),(40,70,170),(110,170,255))}
FONT={'I':["#","#","#","#","#"],'V':["#.#","#.#","#.#","#.#",".#."],'X':["#.#","#.#",".#.","#.#","#.#"],'0':["###","#.#","#.#","#.#","###"],
 'K':["#.#","##.","#..","##.","#.#"],'Q':["###","#.#","#.#","###","..#"],'N':["#..#","##.#","#.##","#..#","#..#"],'P':["##.","#.#","##.","#..","#.."]}
def text(g,s,cy,c):
  w=sum(len(FONT[ch][0])+1 for ch in s)-1; x=32-w//2
  for ch in s:
    for j,row in enumerate(FONT[ch]):
      for i,v in enumerate(row):
        if v=='#': g.px(x+i,cy+j,c)
    x+=len(FONT[ch][0])+1
def roman(n):
  if n==0: return '0'
  out='';
  for v,s in [(10,'X'),(9,'IX'),(5,'V'),(4,'IV'),(1,'I')]:
    while n>=v: out+=s; n-=v
  return out
def card(label,hue,sym):
  d,m,a=HUES[hue]; g=G()
  g.rect(14,3,49,60,CR)
  g.rect(15,4,48,59,GD); g.rect(15,4,48,4,CR); g.rect(48,4,48,59,GDD); g.rect(15,59,48,59,GDD)
  g.rect(17,13,46,56,d)
  # graffiti glow blob
  g.ellipse((19,19,44,48),m)
  # spray drips
  for (x,l) in [(21,4),(27,2),(38,3),(43,5)]: g.rect(x,49,x,49+l,m)
  g.rect(17,6,46,11,d); text(g,label,7,CR)
  sym(g,a,m,d)
  return g
# --- symbols (center 32,33) ---
def fool(g,a,m,d):
  g.poly([(22,40),(26,24),(32,34),(38,24),(42,40)],a)
  g.rect(22,40,42,43,CR); g.line([(23,41),(41,41)],GD)
  for (x,y) in [(25,22),(37,22)]: g.ellipse((x,y,x+3,y+3),GD)
  g.ellipse((30,30,34,34),CR)
def magician(g,a,m,d):
  g.ellipse((20,22,31,30),a); g.ellipse((23,24,28,28),m); g.ellipse((32,22,43,30),a); g.ellipse((35,24,40,28),m)
  g.line([(32,32),(32,46)],CR,2); g.rect(30,30,34,32,WH); g.rect(30,46,34,47,GD)
def priestess(g,a,m,d):
  g.rect(20,22,23,46,CR); g.rect(40,22,43,46,a); g.rect(19,21,24,22,GD); g.rect(39,21,44,22,GD)
  g.ellipse((26,26,38,38),WH); g.ellipse((29,24,41,36),m)
def empress(g,a,m,d):
  g.ellipse((24,20,40,36),a); g.ellipse((27,23,37,33),m); g.rect(31,36,33,46,a); g.rect(27,40,37,42,a)
  for x in (24,32,40): g.px(x,18,WH)
def emperor(g,a,m,d):
  g.poly([(21,40),(21,26),(26,32),(32,22),(38,32),(43,26),(43,40)],GD)
  g.rect(21,38,43,42,CR); g.rect(30,30,34,34,a); g.px(32,22,WH)
  for x in (24,40): g.rect(x-1,39,x+1,41,a)
def hierophant(g,a,m,d):
  g.rect(31,20,33,47,CR); g.rect(26,24,38,25,GD); g.rect(27,29,37,30,GD); g.rect(28,34,36,35,GD)
  g.ellipse((29,17,35,22),a)
def heart(g,x,y,c,h):
  g.ellipse((x,y,x+6,y+6),c); g.ellipse((x+5,y,x+11,y+6),c); g.poly([(x,y+4),(x+11,y+4),(x+6,y+11)],c); g.px(x+2,y+2,h)
def lovers(g,a,m,d):
  heart(g,19,23,a,WH); heart(g,31,29,CR,WH); g.line([(20,44),(44,22)],GD,1)
def chariot(g,a,m,d):
  g.rect(21,25,43,37,a); g.rect(21,25,43,26,CR); g.rect(24,28,40,34,m); g.px(32,31,WH)
  for cx in (24,40): g.ellipse((cx-5,35,cx+5,45),CR); g.ellipse((cx-2,38,cx+2,42),GDD)
def strength(g,a,m,d):
  for k in range(12):
    ang=k*math.pi/6; g.ellipse((32+11*math.cos(ang)-4,33+11*math.sin(ang)-4,32+11*math.cos(ang)+4,33+11*math.sin(ang)+4),GD)
  g.ellipse((23,24,41,42),a); g.ellipse((26,27,38,40),CR)
  g.rect(28,31,29,32,d); g.rect(35,31,36,32,d); g.rect(31,35,33,36,d)
def hermit(g,a,m,d):
  g.rect(26,23,38,25,GD); g.rect(25,26,39,40,CR); g.rect(27,28,37,38,a); g.rect(28,41,36,42,GD); g.rect(31,19,33,22,GD)
  g.rect(31,30,33,36,WH); g.rect(29,32,35,34,WH)
def wheel(g,a,m,d):
  g.ellipse((19,20,45,46),CR); g.ellipse((22,23,42,43),m)
  for k in range(8):
    ang=k*math.pi/4; g.line([(32,33),(32+11*math.cos(ang),33+11*math.sin(ang))],a,1)
  g.ellipse((28,29,36,37),GD); g.ellipse((30,31,34,35),a)
def justice(g,a,m,d):
  g.rect(31,20,33,46,CR); g.rect(20,24,44,25,CR); g.rect(27,46,37,47,GD)
  for x in (21,43):
    g.line([(x,26),(x-4,36)],GD); g.line([(x,26),(x+4,36)],GD); g.poly([(x-6,36),(x+6,36),(x+3,40),(x-3,40)],a)
def hanged(g,a,m,d):
  g.rect(20,19,44,21,GD); g.rect(31,22,33,26,CR)
  g.poly([(28,26),(36,26),(35,37),(29,37)],a); g.line([(29,27),(24,33)],a,2); g.line([(35,27),(40,33)],a,2)
  g.ellipse((28,37,36,45),CR); g.rect(26,45,38,46,WH)
def death(g,a,m,d):
  g.ellipse((21,20,43,40),CR); g.rect(25,38,39,45,CR)
  g.ellipse((24,27,30,33),d); g.ellipse((34,27,40,33),d); g.poly([(32,34),(30,37),(34,37)],d)
  for x in range(26,39,3): g.rect(x,41,x,45,d)
  g.px(26,29,a); g.px(36,29,a)
def temperance(g,a,m,d):
  g.poly([(19,22),(29,22),(27,30),(21,30)],CR); g.poly([(35,36),(45,36),(43,44),(37,44)],CR)
  g.line([(28,25),(38,37)],a,3); g.line([(29,26),(37,36)],WH,1); g.rect(23,30,25,34,GD); g.rect(39,44,41,47,GD)
def devil(g,a,m,d):
  g.poly([(21,18),(27,28),(24,30)],CR); g.poly([(43,18),(37,28),(40,30)],CR)
  g.ellipse((23,24,41,44),a); g.poly([(27,32),(31,34),(27,35)],WH); g.poly([(37,32),(33,34),(37,35)],WH)
  g.rect(28,39,36,40,d); g.poly([(30,44),(34,44),(32,48)],a)
def tower(g,a,m,d):
  g.rect(26,24,38,47,CR); g.rect(24,21,40,24,GD); for_ = [g.rect(x,19,x+1,20,GD) for x in (24,28,32,36,39)]
  g.rect(30,30,33,34,d); g.rect(30,38,33,42,d)
  g.poly([(40,14),(33,25),(37,25),(31,33),(43,21),(38,21),(43,14)],a); g.rect(25,28,27,31,a)
def star(g,a,m,d):
  for k in range(8):
    ang=k*math.pi/4-math.pi/2; r=14 if k%2==0 else 8
    g.poly([(32,33),(32+r*math.cos(ang-0.25),33+r*math.sin(ang-0.25)),(32+r*1.1*math.cos(ang),33+r*1.1*math.sin(ang)),(32+r*math.cos(ang+0.25),33+r*math.sin(ang+0.25))],CR if k%2==0 else a)
  g.ellipse((29,30,35,36),WH)
def moon(g,a,m,d):
  g.ellipse((19,21,43,45),CR); g.ellipse((26,18,46,40),m)
  for (x,y) in [(24,46),(30,48),(36,47)]: g.rect(x,y,x+1,y+1,a)
def sun(g,a,m,d):
  for k in range(12):
    ang=k*math.pi/6; g.line([(32,33),(32+15*math.cos(ang),33+15*math.sin(ang))],a if k%2 else GD,2)
  g.ellipse((23,24,41,42),CR); g.ellipse((26,27,38,39),WH)
  g.rect(28,31,29,32,GD); g.rect(35,31,36,32,GD); g.line([(29,36),(31,37),(33,37),(35,36)],GD)
def judgement(g,a,m,d):
  g.poly([(19,40),(42,22),(44,25),(23,43)],GD); g.poly([(40,18),(47,24),(44,28),(37,22)],CR)
  g.rect(22,32,33,40,a); g.rect(26,34,29,38,CR); g.rect(31,34,32,38,WH)
def world(g,a,m,d):
  g.ellipse((19,19,45,47),a); g.ellipse((22,22,42,44),None); g.ellipse((22,22,42,44),m)
  for k in range(10):
    ang=k*math.pi/5; x=32+12*math.cos(ang); y=33+13*math.sin(ang); g.rect(int(x),int(y),int(x)+1,int(y),CR)
  g.ellipse((28,28,36,38),CR); g.px(32,31,WH)
# suits
def cup(g,x,y,c,h):
  g.poly([(x,y),(x+14,y),(x+11,y+8),(x+3,y+8)],c); g.rect(x+6,y+8,x+8,y+12,c); g.rect(x+3,y+12,x+11,y+13,c); g.rect(x+2,y+1,x+3,y+3,h)
def pentacle(g,x,y,c,h):
  g.ellipse((x,y,x+15,y+15),c); g.ellipse((x+2,y+2,x+13,y+13),GDD)
  cx,cy=x+7.5,y+7.5; pts=[(cx+6*math.cos(-math.pi/2+k*4*math.pi/5),cy+6*math.sin(-math.pi/2+k*4*math.pi/5)) for k in range(6)]
  g.line(pts,c,1)
def wand(g,x,y,c,h):
  g.line([(x,y+15),(x+12,y+1)],c,3); g.rect(x+10,y,x+13,y+2,h); g.px(x+4,y+8,h); g.px(x+9,y+6,h)
def sword(g,x,y,c,h):
  g.rect(x+6,y,x+8,y+11,c); g.rect(x+7,y,x+7,y+10,h); g.rect(x+2,y+11,x+12,y+12,GD); g.rect(x+6,y+13,x+8,y+15,GDD)
SUITS={'cups':cup,'pentacles':pentacle,'wands':wand,'swords':sword}
def crown(g,c,h,y=18):
  g.poly([(24,y+7),(24,y),(28,y+4),(32,y-1),(36,y+4),(40,y),(40,y+7)],c); g.px(32,y,h); g.px(24,y,h); g.px(40,y,h)
def tiara(g,c,h,y=20):
  g.poly([(26,y+4),(32,y-1),(38,y+4)],c); g.rect(26,y+3,38,y+4,c); g.px(32,y,h)
def helm(g,c,h,y=18):
  g.ellipse((26,y-1,38,y+9),c); g.rect(29,y+3,35,y+4,GDD); g.rect(31,y-3,33,y-1,h)
def page_star(g,c,h,y=19):
  g.rect(31,y,33,y+4,c); g.rect(29,y+2,35,y+2,c); g.px(32,y+2,h)
def courtcard(rank,suit):
  top={'king':crown,'queen':tiara,'knight':helm,'page':page_star}[rank]
  def sym(g,a,m,d):
    top(g,GD,WH); SUITS[suit](g,24,29,CR,a)
  return sym
