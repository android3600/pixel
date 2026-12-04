# GTA6 수집품·카드·활동 지점·100% 목표 아이콘
import sys,re,zlib,math
sys.path.insert(0,'.')
from px import G,sh,lt
import crimson_rest as R
import gta_vehicles as VH
import gta_weapons as W
import gta_animals as A
EYE=(25,22,30); WH=(245,242,235); BLK=(40,36,44); GOLD=(232,190,82); GOLDD=(180,130,40); STEEL=(170,175,185); IRON=(100,104,116)
WOOD=(140,92,52); WOODD=(96,62,36); RED=(200,45,45); PAPER=(240,225,185); PINK=(240,120,170); TEAL=(40,180,180); NEON=(250,80,200)
SKY=(120,200,240); SEA=(40,110,180); SEAD=(30,70,130); SAND=(230,210,160)
VC=[(240,100,170),(40,190,200),(250,170,60),(130,90,200),(80,200,120),(240,80,80),(60,120,220),(250,220,80)]
def H(s): return zlib.crc32(s.encode())
def base(s): return re.sub(r'\s*#\d+$','',s)
def mini(g,src,size,cx,cy):
  im=R.shrink(src,size); w,h=im.size; R.paste(g,im,cx-w//2,cy-h//2); return g
def star(g,cx,cy,r,c):
  pts=[]
  for k in range(10):
    a=-math.pi/2+k*math.pi/5; rr=r if k%2==0 else r*.45; pts.append((cx+rr*math.cos(a),cy+rr*math.sin(a)))
  g.poly(pts,c); return g
def digits(g,x,y,s,c):
  F={'0':['111','101','101','101','111'],'1':['010','110','010','010','111'],'2':['111','001','111','100','111'],'3':['111','001','111','001','111'],'4':['101','101','111','001','001'],
     '5':['111','100','111','001','111'],'6':['111','100','111','101','111'],'7':['111','001','010','010','010'],'8':['111','101','111','101','111'],'9':['111','101','111','001','111'],'$':['011','110','010','011','110'],'?':['111','001','011','000','010']}
  for i,ch in enumerate(s):
    for yy,row in enumerate(F.get(ch,F['?'])):
      for xx,b in enumerate(row):
        if b=='1': g.px(x+i*4+xx,y+yy,c)
  return g

# ---------- 아이콘 조각 ----------
def ic_cash(g,cx=32,cy=36,n=3):
  for k in range(n): g.rect(cx-16,cy-6-k*4,cx+16,cy+4-k*4,(110,170,90)); g.rect(cx-16,cy-6-k*4,cx+16,cy-5-k*4,(150,210,130)); g.rect(cx-4,cy-6-k*4,cx+4,cy+4-k*4,(240,236,220))
  g.ellipse((cx-3,cy-3-(n-1)*4,cx+3,cy+1-(n-1)*4),(110,170,90)); return g
def ic_brick(g,c=(245,245,240),cx=32,cy=36,tape=(200,170,90)):
  g.rect(cx-16,cy-10,cx+16,cy+10,c); g.rect(cx-16,cy-1,cx+16,cy+1,tape); g.rect(cx-1,cy-10,cx+1,cy+10,tape); g.rect(cx-16,cy-10,cx+16,cy-9,lt(c,.5)); return g
def ic_weed(g,cx=32,cy=34,c=(80,160,70)):
  for a in (-60,-30,0,30,60): r=math.radians(a-90); g.line([(cx,cy+10),(cx+18*math.cos(r),cy+10+18*math.sin(r))],c,3)
  g.line([(cx,cy+10),(cx,cy+22)],sh(c,.7),2); return g
def ic_pills(g):
  g.rect(20,14,44,52,(240,140,40)); g.rect(18,8,46,14,WH); g.rect(24,26,40,40,WH); g.rect(30,28,34,38,RED); g.rect(27,31,37,35,RED); return g
def ic_lockbox(g,c=(50,52,60)):
  g.rect(10,20,54,52,c); g.rect(10,20,54,24,lt(c,.3)); g.ellipse((26,30,38,42),STEEL); g.rect(31,34,33,38,BLK); return g
def ic_bag(g,c=(240,240,240),fill=(250,250,250)):
  g.poly([(18,20),(46,20),(52,56),(12,56)],c); g.rect(22,14,42,20,sh(c,.85)); g.ellipse((20,28,44,52),fill); return g
def ic_crate(g,c=WOOD):
  g.rect(8,16,56,56,c); g.rect(8,16,56,18,lt(c,.3)); [g.rect(8,y,56,y+1,sh(c,.7)) for y in (28,42)]; g.line([(10,18),(54,54)],sh(c,.75),2); return g
def ic_container(g,c):
  g.rect(4,18,60,52,c); [g.rect(x,20,x+1,50,sh(c,.75)) for x in range(8,58,5)]; g.rect(4,18,60,20,lt(c,.3)); g.rect(50,30,52,40,IRON); return g
def ic_bottle(g,c=(120,190,150),note=True):
  g.poly([(14,46),(18,26),(42,14),(52,20),(50,40),(22,54)],c); g.poly([(42,14),(48,6),(56,12),(52,20)],c); g.rect(50,4,56,10,WOOD)
  if note: g.poly([(22,34),(40,24),(44,32),(26,42)],PAPER); g.line([(28,36),(38,30)],RED,1)
  return g
def ic_watch(g,band=(50,52,60),face=(240,240,240),case=STEEL,bezel=None):
  g.rect(24,2,40,62,band); [g.rect(24,y,40,y,sh(band,.7)) for y in (8,14,50,56)]
  g.ellipse((12,14,52,54),case); g.ellipse((16,18,48,50),bezel or sh(case,.8)); g.ellipse((19,21,45,47),face)
  g.line([(32,34),(32,24)],BLK,1); g.line([(32,34),(40,38)],BLK,1); g.rect(52,30,55,36,case)
  for (x,y) in ((32,22),(43,34),(32,45),(21,34)): g.px(x,y,BLK)
  return g
def ic_book(g,c,sym=None):
  g.rect(14,6,50,58,c); g.rect(14,6,18,58,sh(c,.7)); g.rect(50,8,52,58,(240,236,220)); g.rect(22,14,44,18,lt(c,.5))
  if sym: sym(g)
  return g
def ic_mag(g,c,h,title=None):
  g.rect(10,4,54,60,c); g.rect(10,4,54,16,title or lt(c,.6)); g.rect(14,7,50,12,sh(c,.6) if title is None else WH)
  k=h%5
  if k==0: g.ellipse((20,22,44,50),lt(c,.5)); g.ellipse((26,24,38,36),(230,190,160)); g.rect(24,36,40,50,sh(c,.7))
  elif k==1: star(g,32,36,14,lt(c,.6))
  elif k==2: [g.rect(16,y,48,y+2,lt(c,.5)) for y in (24,32,40,48)]
  elif k==3: g.ellipse((18,22,46,52),(250,220,80)); g.ellipse((24,28,40,46),c)
  else: g.poly([(16,54),(32,22),(48,54)],lt(c,.5))
  g.rect(14,52,30,56,WH); return g
def frame_photo(g,bg,border=(240,236,226)):
  g.rect(4,6,59,57,border); g.rect(7,9,56,50,bg); g.rect(4,52,59,57,border); return g
def postcard(src,size=36,bg=SKY,ground=None,water=False):
  g=G(); frame_photo(g,bg)
  if ground: g.rect(7,40,56,50,ground)
  if water: g.rect(7,9,56,50,SEA); [g.px(x,y,lt(SEA,.3)) for x in range(9,56,7) for y in (14,24,34)]
  mini(g,src,size,32,30)
  return g
def underwater(src,size=38):
  g=G(); g.ellipse((2,2,62,62),SEAD); g.ellipse((6,6,58,58),SEA)
  for (x,y) in ((14,18),(18,12),(48,20),(50,14)): g.ellipse((x-2,y-2,x+2,y+2),lt(SEA,.5))
  g.rect(10,48,54,56,SAND); mini(g,src,size,32,34); return g

# ---------- 장소·건물 아이콘(웨인크/수중) ----------
def scene(kind,h=0):
  g=G()
  if kind=='lighthouse': g.poly([(26,56),(28,14),(36,14),(38,56)],WH); [g.rect(27,y,37,y+5,RED) for y in (20,36)]; g.rect(24,8,40,14,BLK); g.rect(27,9,37,13,(250,230,120)); g.poly([(24,8),(32,2),(40,8)],RED)
  elif kind=='tower': g.line([(22,58),(30,6),(34,6),(42,58)],IRON,2); [g.line([(24+i,50-i*10),(40-i,50-i*10)],IRON,1) for i in range(4)]; g.rect(28,4,36,8,RED)
  elif kind=='stadium': g.ellipse((4,22,60,56),(200,200,205)); g.ellipse((12,28,52,50),(90,170,90)); g.rect(4,38,60,56,(200,200,205)); g.rect(12,30,52,40,(90,170,90)); [g.rect(x,14,x+1,24,IRON) for x in (8,56)]
  elif kind=='house': g.rect(10,30,54,56,[(240,200,180),(200,230,240),(250,240,200)][h%3]); g.poly([(6,32),(32,10),(58,32)],[(180,70,60),(70,100,150),(120,90,70)][h%3]); g.rect(28,42,36,56,WOOD); g.rect(14,36,22,44,SKY); g.rect(42,36,50,44,SKY)
  elif kind=='statue': g.rect(20,48,44,58,(170,165,155)); g.ellipse((26,6,38,18),(200,190,170)); g.poly([(24,18),(40,18),(42,48),(22,48)],(200,190,170)); g.line([(40,20),(50,8)],(200,190,170),3)
  elif kind=='dino': g.poly([(6,50),(14,30),(30,24),(44,10),(56,12),(56,20),(46,22),(40,40),(30,50)],(120,150,90)); g.rect(18,48,22,58,(120,150,90)); g.rect(30,46,34,58,(120,150,90)); g.px(50,14,EYE)
  elif kind=='whale': return A.cetacean((80,110,170),(200,210,225),'humpback')
  elif kind=='fountain': g.ellipse((8,40,56,56),(170,170,180)); g.ellipse((12,42,52,50),SEA); g.rect(28,20,36,46,(170,170,180)); [g.line([(32,18),(32+dx,10),(32+dx*2,30)],SKY,1) for dx in (-8,8)]
  elif kind=='sign': g.rect(4,20,60,40,(240,100,170)); g.rect(8,24,56,36,(250,240,200)); [g.rect(x,26,x+3,34,(40,190,200)) for x in range(12,54,6)]; g.rect(14,40,16,58,IRON); g.rect(48,40,50,58,IRON)
  elif kind=='ferris': g.ellipse((10,4,54,48),None); g.ellipse((10,4,54,48),(240,80,80)); g.ellipse((14,8,50,44),None); [g.line([(32,26),(32+20*math.cos(a),26+20*math.sin(a))],(240,80,80),1) for a in [i*math.pi/4 for i in range(8)]]; g.line([(32,26),(20,58)],IRON,2); g.line([(32,26),(44,58)],IRON,2)
  elif kind=='radar': g.rect(28,30,36,58,(200,200,205)); g.ellipse((14,6,50,40),WH); [g.line([(14+i*6,22),(32,6+i*0)],lt(STEEL,.3),1) for i in range(7)]
  elif kind=='farm': g.rect(10,26,40,56,(180,50,50)); g.poly([(6,28),(25,12),(44,28)],(140,40,40)); g.rect(20,40,30,56,WH); g.rect(42,18,54,56,(200,200,205)); g.ellipse((42,12,54,24),(200,200,205))
  elif kind=='ruins': [g.rect(x,20+((x*7)%14),x+8,56,(200,190,160)) for x in (8,22,36,50)]; g.rect(4,52,60,58,(170,160,130))
  elif kind=='cabin': g.rect(10,30,54,56,WOOD); [g.rect(10,y,54,y,WOODD) for y in range(33,56,4)]; g.poly([(6,32),(32,14),(58,32)],WOODD); g.rect(28,42,36,56,(80,50,30))
  elif kind=='bones': g.ellipse((8,26,30,46),WH); g.line([(24,36),(58,36)],WH,3); [g.line([(x,28),(x,44)],WH,2) for x in range(32,56,6)]; g.px(14,34,EYE)
  elif kind=='piano': g.rect(8,22,56,42,BLK); g.rect(10,36,54,42,WH); [g.rect(x,36,x,40,BLK) for x in range(13,54,4)]; g.rect(12,42,14,56,BLK); g.rect(50,42,52,56,BLK); g.rect(0,54,63,63,SAND)
  elif kind=='periscope': g.rect(28,14,34,58,IRON); g.rect(20,8,34,16,IRON); g.rect(20,10,23,14,SKY)
  elif kind=='totem': g.rect(22,6,42,58,WOOD); [g.rect(22,y,42,y+1,WOODD) for y in (18,32,46)]; [g.rect(26,y,29,y+3,BLK) or g.rect(35,y,38,y+3,BLK) for y in (10,24,38)]; g.poly([(10,16),(22,12),(22,20)],RED); g.poly([(54,16),(42,12),(42,20)],RED)
  elif kind=='giant': g.ellipse((22,4,42,22),(240,200,170)); g.rect(20,22,44,44,(60,110,200)); g.rect(22,44,30,60,(70,70,90)); g.rect(34,44,42,60,(70,70,90)); g.rect(10,22,20,40,(60,110,200)); g.rect(44,22,54,40,(60,110,200))
  elif kind=='udder': g.rect(4,8,60,30,(245,242,236)); g.ellipse((10,12,22,22),BLK); g.ellipse((40,16,52,26),BLK); [g.ellipse((x,28,x+10,46),(240,170,180)) for x in (10,22,34,46)]
  elif kind=='turkey': return A.hunt('Leonida Wild Turkey')
  elif kind=='robot': g.rect(20,12,44,30,(240,160,200)); g.rect(24,18,28,22,BLK); g.rect(36,18,40,22,BLK); g.rect(16,30,48,52,(240,160,200)); g.rect(30,4,34,12,IRON); g.ellipse((28,0,36,6),RED); g.rect(20,52,28,60,IRON); g.rect(36,52,44,60,IRON)
  elif kind=='lure': g.ellipse((8,20,48,44),(240,200,40)); g.ellipse((14,26,22,34),WH); g.px(17,29,EYE); g.line([(48,32),(60,32)],IRON,1); [g.line([(x,44),(x,52),(x+3,50)],IRON,1) for x in (20,34)]
  elif kind=='fish_sculpt': g=A.fishy('Largemouth Bass')
  elif kind=='kraken': g.ellipse((18,4,46,30),(170,80,120)); g.px(26,16,EYE); g.px(38,16,EYE); [g.line([(22+i*5,28),(14+i*9,48),(18+i*8,58)],(170,80,120),3) for i in range(5)]
  elif kind=='spaceship': g.ellipse((4,24,60,44),(200,205,215)); g.ellipse((20,12,44,32),SKY); g.rect(12,44,14,54,IRON); g.rect(50,44,52,54,IRON); [g.px(x,38,(250,220,80)) for x in range(10,56,6)]
  elif kind=='grave': [g.rect(x,24,x+12,52,(170,170,175)) or g.ellipse((x,18,x+12,30),(170,170,175)) for x in (8,26,44)]; g.rect(4,50,60,58,(90,150,80))
  elif kind=='topiary': g.ellipse((14,6,50,42),(70,150,70)); g.rect(30,40,34,52,WOOD); g.rect(22,50,42,58,(180,90,60))
  elif kind=='debris': g.poly([(8,40),(22,24),(40,28),(50,44),(28,52)],(200,205,215)); g.poly([(30,30),(46,16),(52,24)],(150,155,165)); g.rect(0,50,63,58,SAND)
  elif kind=='pond': g.ellipse((4,24,60,56),(60,190,170)); g.ellipse((14,30,26,36),(240,120,170)); g.ellipse((36,40,46,46),(240,200,60))
  elif kind=='mermaid': g.ellipse((24,6,38,20),(240,200,170)); g.poly([(22,6),(18,30),(26,20)],(240,120,60)); g.poly([(24,20),(40,20),(38,34),(26,34)],(240,200,170)); g.poly([(26,34),(38,34),(44,52),(52,58),(40,56),(30,50)],(60,180,160))
  elif kind=='fingerpost': g.rect(30,10,34,58,WOOD); g.poly([(10,12),(30,12),(30,20),(10,20),(6,16)],WOOD); g.poly([(34,24),(54,24),(58,28),(54,32),(34,32)],WOOD)
  elif kind=='prints': [g.ellipse((x,y,x+10,y+14),(120,100,80)) or [g.ellipse((x+i*3-1,y-5,x+i*3+3,y-1),(120,100,80)) for i in range(3)] for (x,y) in ((10,40),(26,26),(42,12))]
  elif kind=='hovercraft': g.ellipse((6,34,58,52),BLK); g.rect(10,26,50,40,(240,200,40)); g.rect(14,28,24,34,SKY); g.ellipse((40,10,56,30),IRON); g.line([(30,26),(20,14)],IRON,2)
  elif kind=='bigdoor': g.rect(12,6,52,58,(200,190,170)); g.ellipse((20,10,44,34),BLK); g.rect(20,22,44,58,BLK)
  elif kind=='sub': g.ellipse((4,26,60,44),(70,80,90)); g.rect(24,16,36,28,(70,80,90)); g.rect(30,8,32,16,IRON); g.poly([(56,30),(62,24),(62,46),(56,40)],(70,80,90))
  elif kind=='galleon': return R.ship(WOOD,((235,230,215),),3)
  elif kind=='sailwreck': g=R.ship((110,90,70),((200,195,180),),1); return g
  elif kind=='reef': [g.ellipse((x,y,x+14,y+14),c) for (x,y,c) in ((6,36,(240,120,140)),(20,30,(240,180,80)),(36,38,(160,100,200)),(44,26,(80,200,170)))]; g.rect(0,50,63,58,SAND)
  elif kind=='trolley': g.rect(6,18,58,48,(200,60,50)); [g.rect(x,22,x+6,32,SKY) for x in range(10,56,9)]; g.rect(6,44,58,48,(150,40,35)); [g.ellipse((x-4,46,x+4,54),IRON) for x in (16,48)]
  elif kind=='hotel': g.rect(14,6,50,58,(220,230,240)); [g.rect(x,y,x+5,y+4,SKY) for x in (18,28,38) for y in range(10,50,8)]; g.rect(28,50,36,58,(60,70,90))
  elif kind=='cave': g.ellipse((4,10,60,62),(110,100,90)); g.ellipse((16,22,48,62),BLK)
  elif kind=='camp': g.poly([(8,52),(24,20),(40,52)],(240,140,60)); g.poly([(30,52),(44,28),(58,52)],(80,150,200)); g.ellipse((24,50,38,58),(250,180,60))
  elif kind=='party': g.rect(0,48,63,58,SAND); g.line([(10,48),(14,14)],WOOD,2); g.poly([(14,14),(40,8),(42,18)],(70,160,90)); g.ellipse((30,30,46,46),(240,100,170)); g.ellipse((44,36,56,48),(250,220,80))
  elif kind=='xmas': g=scene('house',1); [g.px(x,31-abs(32-x)*22//26,c) for x,c in zip(range(8,58,3),[RED,(80,200,90),(250,220,80)]*6)]; return g
  elif kind=='halloween': g=scene('house',2); g.ellipse((40,44,58,58),(240,130,40)); g.rect(44,48,46,50,BLK); g.rect(52,48,54,50,BLK); return g
  elif kind=='pen': g.rect(6,28,58,56,None); [g.rect(x,20,x+2,56,WOOD) for x in range(6,60,8)]; g.rect(6,30,60,32,WOOD); g.rect(6,46,60,48,WOOD); g.ellipse((24,4,40,20),(120,220,140)); g.px(29,10,EYE); g.px(35,10,EYE)
  elif kind=='substance': g.ellipse((10,30,54,56),(120,240,120)); g.ellipse((18,34,30,42),(200,255,200)); [g.ellipse((x,y,x+6,y+6),(150,250,150)) for (x,y) in ((14,20),(36,14),(46,24))]
  elif kind=='plaque': g.rect(10,12,54,52,(150,110,60)); g.rect(14,16,50,48,GOLD); [g.rect(18,y,46,y,GOLDD) for y in range(22,46,5)]
  elif kind=='oil': g.rect(28,18,36,58,BLK); g.poly([(10,24),(54,12),(56,18),(12,30)],IRON); g.poly([(6,22),(12,18),(14,30),(8,32)],IRON); g.rect(20,52,44,58,IRON)
  elif kind=='colossus': g=scene('statue'); g.rect(18,52,46,62,(170,165,155)); return g
  elif kind=='snow': g.rect(0,40,63,58,WH); g.ellipse((20,26,44,50),WH); g.ellipse((24,12,40,28),WH); g.px(29,18,EYE); g.px(35,18,EYE); g.poly([(32,21),(40,22),(32,23)],(240,140,40))
  elif kind=='chariot': g.ellipse((8,32,30,54),WOOD); g.ellipse((14,38,24,48),WOODD); g.poly([(14,22),(44,22),(40,42),(18,42)],GOLD); g.line([(44,30),(60,24)],WOOD,2)
  elif kind=='gummy': g.ellipse((16,14,48,40),(250,90,140)); g.ellipse((14,6,26,18),(250,90,140)); g.ellipse((38,6,50,18),(250,90,140)); g.rect(20,36,30,56,(250,90,140)); g.rect(34,36,44,56,(250,90,140)); g.px(26,22,EYE); g.px(38,22,EYE)
  elif kind=='garden': [g.ellipse((x,y,x+14,y+14),c) for (x,y,c) in ((6,30,(240,80,120)),(22,24,(250,200,60)),(38,30,(160,100,220)))]; g.rect(4,44,60,58,(90,160,80))
  elif kind=='building': g.rect(16,6,48,58,(190,200,210)); [g.rect(x,y,x+4,y+4,SKY) for x in (20,28,36) for y in range(10,52,7)]
  elif kind=='observatory': g.rect(12,30,52,58,WH); g.ellipse((12,10,52,48),WH); g.rect(30,10,36,30,BLK); g.line([(33,20),(46,6)],IRON,3)
  elif kind=='paper': g.rect(6,26,44,58,(170,160,150)); g.rect(44,10,52,58,(150,140,130)); g.ellipse((44,0,56,12),(220,220,225)); [g.rect(x,36,x+5,42,(240,220,140)) for x in (12,24,34)]
  elif kind=='skyride': g.line([(0,14),(63,30)],IRON,1); [g.rect(x,14+(x*16)//63,x+10,24+(x*16)//63,c) for x,c in ((10,RED),(38,(70,140,220)))]; g.rect(4,30,8,58,IRON)
  elif kind=='cairn': [g.ellipse((32-w,y,32+w,y+10),(160,155,145)) for (w,y) in ((22,46),(16,36),(12,27),(8,19),(5,12))]
  elif kind=='ring': g.ellipse((8,8,56,56),(240,80,80)); g.ellipse((16,16,48,48),SEA)
  elif kind=='amph': g.ellipse((4,10,60,62),(200,190,170)); g.ellipse((14,22,50,62),(110,170,90)); g.rect(26,40,38,48,WOOD)
  elif kind=='sharks': A.shark((130,140,150)); g=A.shark((130,140,150)); g.rect(10,18,14,22,BLK); g.line([(8,16),(16,24)],BLK,1); g.line([(16,16),(8,24)],BLK,1); return g
  else: g.ellipse((10,10,54,54),(200,60,80)); g.ellipse((20,16,44,40),WH); g.poly([(24,36),(32,54),(40,36)],(200,60,80))
  return g
SCENE=[('lighthouse','lighthouse'),('radome','radar'),('radar','radar'),('stadium','stadium'),('arena','stadium'),('field','stadium'),('tower','tower'),('house','house'),('home','house'),('residence','house'),('homestead','house'),('chalet','house'),
 ('t-rex','dino'),('dino','dino'),('whale','whale'),('fountain','fountain'),('vice city sign','sign'),('fun fair','ferris'),('orchard','farm'),('citrus','farm'),('farm','farm'),('ruins','ruins'),('cabin','cabin'),('carcass','bones'),('bones','bones'),
 ('piano','piano'),('periscope','periscope'),('totem','totem'),('giant','giant'),('herbie','giant'),('udder','udder'),('turkey','turkey'),('robot','robot'),('lure','lure'),('triangler','fish_sculpt'),('kraken','kraken'),('spaceship','spaceship'),
 ('cemetery','grave'),('topiary','topiary'),('c0-b8','debris'),('debris','debris'),('pond','pond'),('mermaid','mermaid'),('fingerpost','fingerpost'),('prints','prints'),('hovercraft','hovercraft'),('entrance','bigdoor'),('submarine','sub'),('spy vessel','sub'),
 ('galleon','galleon'),('urca','galleon'),('nuestra','galleon'),('meerwunder','galleon'),('old shipwreck','galleon'),('sailing ship','galleon'),('sailboat','sailwreck'),('coral','reef'),('reef','reef'),('trolley','trolley'),('hotel','hotel'),('facility','hotel'),
 ('selkie','cave'),('hole','cave'),('camp','camp'),('party','party'),('christmas','xmas'),('halloween','halloween'),('animal pen','pen'),('substance','substance'),('plaque','plaque'),('oil','oil'),('colossus','colossus'),('snow','snow'),
 ('chariot','chariot'),('gummies','gummy'),('garden','garden'),('observatory','observatory'),('paper mill','paper'),('sky ride','skyride'),('cairns','cairn'),('dock ring','ring'),('amphitheater','amph'),('sharks','sharks'),('lookout','tower'),
 ('memorial','statue'),('monument','statue'),('statue','statue'),('sculpture','statue'),('mother','statue'),('neptune','statue'),('mascot','giant'),('goliath','giant'),('assembly','building'),('building','building'),('museum','statue'),('vault','plaque'),('site','camp'),('selfie','reef'),('vibrant','pond'),('sand vehicles','debris'),('incursion','plaque')]
VEH=[('jet','jet'),('fighter','fighter'),('helicopter','heli'),('yacht','yacht'),('fishing','fishboat'),('freighter','freighter'),('vessel','fishboat')]
def place(name,water=False):
  L=name.lower()
  for k,v in VEH:
    if k in L:
      src={'jet':VH.plane((230,230,235),'jet'),'fighter':VH.plane((120,130,110),'fighter'),'heli':VH.heli((200,60,60)),'yacht':VH.boat(WH,'yacht'),'fishboat':VH.boat((200,80,60),'speed'),'freighter':VH.truck((180,60,50),'box')}[v]
      return underwater(src) if water else postcard(src)
  key=next((v for k,v in SCENE if k in L),None)
  src=scene(key or 'pin',H(name))
  return underwater(src) if water else postcard(src,40,SKY,(120,180,100))

# ---------- 카드 ----------
SETS={'americas-next-top-hooker':((240,100,170),'person'),'backyard-wrestling':((200,60,50),'wrestler'),'delights':((250,90,160),'dancer'),'ed-comics':((60,120,220),'hero'),'jack-of-hearts':((200,40,60),'dancer'),
 'liberty-city-penetrators':((60,80,160),'ball'),'liberty-city-swingers':((40,120,80),'bat'),'liberty-city-wrath':((120,40,60),'puck'),'los-santos-corkers':((240,170,40),'ball'),'los-santos-panic':((90,60,150),'puck'),
 'los-santos-pounders':((220,100,40),'football'),'nine1nine':((40,40,50),'dancer'),'right-wing':((50,80,170),'hero'),'legends-of-ratface':((120,110,100),'rat'),'vice-city-club-de-futbol':((40,180,190),'soccer'),
 'vice-city-flamingos':((240,120,160),'bat'),'vice-city-manatees':((60,150,200),'ball'),'vice-city-narcos':((80,160,80),'football')}
RAR={'gold':GOLD,'silver':(210,214,222),'bronze':(190,120,70),'orange':(240,140,40),'pink':(240,130,190),'light blue':(130,200,240),'teal':(40,180,180),'purple':(150,90,200),'red':RED,'green':(80,180,90),'blue':(60,110,220),'black':BLK,'holo':(200,160,240),'standard':WH}
def person(g,cx,cy,h,kind):
  skin=[(240,200,170),(210,160,120),(160,110,80),(110,75,55)][h%4]; hair=[(40,30,30),(200,160,70),(140,60,40),(230,220,200),(60,40,30)][(h>>3)%5]; shirt=VC[(h>>6)%len(VC)]
  g.ellipse((cx-12,cy+6,cx+12,cy+26),shirt)
  if kind=='wrestler': g.ellipse((cx-14,cy+6,cx+14,cy+26),skin); g.rect(cx-6,cy+12,cx+6,cy+14,shirt)
  g.ellipse((cx-8,cy-10,cx+8,cy+8),skin)
  if kind in('dancer','person'): g.poly([(cx-10,cy-6),(cx-6,cy-12),(cx+6,cy-12),(cx+10,cy-6),(cx+11,cy+10),(cx+7,cy-2),(cx-7,cy-2),(cx-11,cy+10)],hair)
  elif kind=='hero': g.rect(cx-8,cy-4,cx+8,cy-1,shirt); g.ellipse((cx-8,cy-11,cx+8,cy-4),hair)
  elif kind=='rat': g.ellipse((cx-14,cy-14,cx-6,cy-6),(150,140,130)); g.ellipse((cx+6,cy-14,cx+14,cy-6),(150,140,130)); g.ellipse((cx-8,cy-10,cx+8,cy+8),(150,140,130)); g.rect(cx-8,cy-4,cx+8,cy-1,BLK)
  else: g.ellipse((cx-8,cy-11,cx+8,cy-3),shirt if kind in('ball','bat','puck','football','soccer') else hair); g.rect(cx-9,cy-5,cx+9,cy-4,sh(shirt,.7)) if kind in('ball','bat','football') else None
  g.px(cx-3,cy,EYE); g.px(cx+3,cy,EYE)
  return g
def card(name,setkey):
  c,kind=SETS.get(setkey,((120,120,140),'person')); h=H(re.sub(r'\s*\(.*?\)','',name))
  m=re.search(r'\(([^)]+)\)\s*(#\d+)?$',name); rar=(m.group(1).lower() if m else 'standard')
  rc=RAR.get(rar,next((v for k,v in RAR.items() if k in rar),WH))
  g=G(); g.rect(10,2,54,62,rc); g.rect(13,5,51,59,c); g.rect(15,7,49,44,lt(c,.55))
  person(g,32,22,h,kind)
  if kind in('ball','bat','puck','football','soccer'):
    if kind=='bat': g.line([(40,40),(48,20)],WOOD,2)
    elif kind=='puck': g.line([(40,42),(46,24)],WOOD,2); g.rect(36,42,42,43,WOOD)
    elif kind=='football': g.ellipse((40,34,50,42),(140,80,40))
    elif kind=='soccer': g.ellipse((40,34,49,43),WH); g.px(44,38,BLK)
    else: g.ellipse((40,34,49,43),(240,140,50))
  g.rect(15,46,49,56,sh(c,.6)); g.rect(18,49,46,53,WH if rar=='standard' else rc)
  if rar in('gold','silver','bronze','holo'): [g.px(x,y,WH) for (x,y) in ((16,8),(48,10),(17,42))]
  return g

# ---------- 보물 ----------
def treasure(name):
  L=name.lower(); g=G(); gold=GOLD
  if 'doubloon' in L or 'dubloon' in L:
    c={'rusty':(170,110,60),'stained':(170,150,80),'worn':(200,170,90),'battered':(190,160,80)}.get(next((k for k in('rusty','stained','worn','battered') if k in L),''),GOLD)
    if 'doubloons' in L: g.ellipse((6,24,34,52),sh(c,.85)); g.ellipse((26,30,54,58),sh(c,.9))
    g.ellipse((14,10,50,46),c); g.ellipse((19,15,45,41),sh(c,.85)); star(g,32,28,8,lt(c,.3)); return g
  if 'bracelet' in L: g.ellipse((8,16,56,52),GOLD); g.ellipse((14,22,50,46),None); [g.ellipse((x-3,y-3,x+3,y+3),(60,180,140)) for (x,y) in ((12,34),(32,18),(52,34))]; return g
  if 'mask' in L: g.ellipse((14,6,50,58),GOLD); g.ellipse((20,22,28,30),BLK); g.ellipse((36,22,44,30),BLK); g.rect(28,42,36,46,BLK); [g.px(x,12,(60,180,140)) for x in range(22,44,4)]; return g
  if 'ingot' in L: g.poly([(6,44),(16,24),(48,24),(58,44)],GOLD); g.poly([(16,24),(20,20),(44,20),(48,24)],lt(GOLD,.4)); return g
  if 'snuff' in L: g.rect(12,22,52,46,(150,110,60)); g.rect(12,18,52,26,GOLD); g.ellipse((26,30,38,40),(200,60,80)); return g
  if 'candlestick' in L: g.rect(26,10,38,40,(240,236,220)); g.poly([(32,2),(36,10),(28,10)],(250,180,40)); g.rect(22,40,42,44,(200,205,215)); g.rect(28,44,36,52,(200,205,215)); g.rect(18,52,46,58,(200,205,215)); return g
  if 'astrolabe' in L or 'compass' in L and 'dividing' not in L: g.ellipse((8,8,56,56),GOLD); g.ellipse((14,14,50,50),(150,110,60)); g.line([(12,32),(52,32)],GOLD,1); g.line([(32,12),(32,52)],GOLD,1); g.line([(18,46),(46,18)],GOLD,2); return g
  if 'dividing' in L: g.line([(32,6),(14,58)],(200,205,215),2); g.line([(32,6),(50,58)],(200,205,215),2); g.ellipse((28,2,36,10),GOLD); g.line([(20,40),(44,40)],GOLD,1); return g
  if 'plate' in L or 'bowl' in L: g.ellipse((6,14,58,54),(240,236,226) if 'avian' in L else GOLD); g.ellipse((14,20,50,48),lt(GOLD,.3) if 'avian' not in L else (120,170,220));
  if 'avian' in L: g.poly([(22,34),(32,26),(42,34),(32,30)],BLK); return g
  if 'plate' in L or 'bowl' in L: return g
  if 'spyglass' in L: g.line([(8,52),(56,12)],GOLD,7); g.line([(8,52),(26,37)],(150,110,60),9); g.ellipse((50,6,60,16),(150,200,230)); return g
  if 'whistle' in L: g.rect(10,26,42,38,(200,205,215)); g.ellipse((34,22,54,42),(200,205,215)); g.rect(16,26,20,30,BLK); g.line([(4,32),(10,32)],(200,205,215),1); return g
  if 'pirate' in L: g.ellipse((22,6,42,24),(240,236,226)); g.rect(18,6,46,10,BLK); g.rect(28,14,32,16,BLK); g.rect(20,24,44,50,(60,90,160)); g.rect(18,50,46,58,WOOD); return g
  if 'knife' in L: return W.blade('combat')
  if 'spoon' in L: g.ellipse((34,6,54,26),GOLD); g.line([(12,56),(40,22)],GOLD,3); return g
  if 'pipe' in L: g.ellipse((36,14,56,36),(140,40,40)); g.ellipse((40,16,52,24),BLK); g.line([(4,30),(38,30)],(90,60,40),3); g.poly([(40,36),(46,44),(52,36)],GOLD); return g
  if 'chalice' in L or 'grail' in L or 'cup' in L or 'tankard' in L:
    c=(160,165,170) if 'tankard' in L else GOLD
    g.poly([(14,6),(50,6),(44,30),(20,30)],c); g.rect(29,30,35,48,c); g.rect(20,48,44,54,c)
    if 'jade' in L: [g.ellipse((x-3,14,x+3,20),(60,180,120)) for x in (24,32,40)]
    if 'tankard' in L: g.ellipse((46,10,58,26),c); g.ellipse((50,14,54,22),None)
    return g
  if 'fish' in L: g=A.fishy('Hogfish'); return recolor(g,GOLD)
  if 'llama' in L: g=R.beast(GOLD,'goat'); return g
  if 'glove' in L or 'gauntlet' in L:
    c=(160,165,170) if 'pewter' in L else GOLD
    g.rect(18,30,46,58,c); [g.rect(x,6+abs(x-30)//3,x+5,32,c) for x in (18,25,32,39)]; g.poly([(46,30),(56,22),(58,28),(46,40)],c); g.rect(18,50,46,52,sh(c,.7)); return g
  if 'pendant' in L or 'necklace' in L: g.line([(14,6),(32,34),(50,6)],GOLD,1); g.poly([(32,30),(44,42),(32,58),(20,42)],(200,40,60) if 'sacred' not in L else (60,180,140)); g.rect(28,28,36,32,GOLD); return g
  if 'statuette' in L or 'saint' in L or 'serpentine' in L:
    c=(240,236,220) if 'ivory' in L else (60,150,100) if 'serpentine' in L else GOLD
    g.ellipse((24,4,40,20),c); g.poly([(22,20),(42,20),(46,52),(18,52)],c); g.rect(14,52,50,58,sh(c,.8)); return g
  if 'sundial' in L: g.ellipse((6,24,58,52),(240,236,220)); g.poly([(32,38),(32,14),(44,38)],GOLD); [g.px(int(32+20*math.cos(a)),int(38+10*math.sin(a)),BLK) for a in [i*math.pi/6 for i in range(12)]]; return g
  if 'hourglass' in L: g.rect(14,4,50,8,WOOD); g.rect(14,56,50,60,WOOD); g.poly([(18,8),(46,8),(34,32),(46,56),(18,56),(30,32)],(200,230,240)); g.poly([(24,42),(40,42),(44,56),(20,56)],SAND); return g
  if 'pocket watch' in L: return ic_watch(G(),(232,190,82),(250,246,230),GOLD)
  if 'buckle' in L: g.rect(10,18,54,46,GOLD); g.rect(16,24,48,40,None); g.rect(30,18,34,46,GOLD); return g
  if 'gem' in L: g.poly([(14,22),(24,10),(40,10),(50,22),(32,56)],(150,80,200)); g.poly([(14,22),(50,22),(32,56)],(120,60,170)); g.line([(24,10),(28,22)],lt((150,80,200),.4),1); return g
  if 'bell' in L: g.poly([(20,14),(44,14),(48,44),(54,50),(10,50),(16,44)],GOLD); g.ellipse((28,48,36,56),GOLDD); g.rect(28,8,36,14,GOLDD); return g
  if 'flask' in L: g.rect(14,14,50,56,(200,205,215)); g.rect(26,6,38,14,(200,205,215)); g.rect(24,2,40,6,BLK); g.rect(20,24,44,46,lt((200,205,215),.3)); return g
  if 'watch' in L: return ic_watch(G())
  return R.sparkle(ic_crate(G(),(150,110,60)))
def recolor(g,c):
  for y in range(64):
    for x in range(64):
      v=g.g[y][x]
      if v and v!=EYE: l=sum(v)/765; g.g[y][x]=lt(sh(c,.7),l*.8)
  return g

# ---------- 숨겨진 패키지 / 활동 지점 ----------
def hidden(name):
  L=name.lower(); g=G()
  if 'cocaine' in L or 'coke' in L or 'brick' in L: ic_brick(g)
  elif 'acid' in L: ic_bag(g,(240,240,245),(250,240,120)); [g.ellipse((x,y,x+4,y+4),(240,100,170)) for (x,y) in ((24,34),(34,40),(28,44))]
  elif 'weed' in L or 'cannabis' in L or 'marijuana' in L or 'vape' in L: ic_weed(g)
  elif 'pill' in L or 'anabolic' in L or 'first aid' in L or 'steroid' in L or 'oxy' in L: ic_pills(g)
  elif 'lockbox' in L or 'safe' in L: ic_lockbox(g)
  elif 'cash box' in L: ic_lockbox(g,(120,40,40)); ic_cash(g,32,22,1)
  elif 'cash' in L or '$' in L or 'money' in L: ic_cash(g)
  elif 'sunglasses' in L: return W.clothing('Aviator sunglasses')
  elif 'scuba' in L: return W.clothing('Scuba Gear')
  elif 'stash' in L: ic_bag(g,(90,80,60),(120,110,80)); ic_cash(g,32,40,1)
  elif 'jewel' in L or 'necklace' in L or 'ring' in L or 'gold' in L: treasure('Golden Pendant') if False else None; return treasure('Golden Pendant')
  elif 'meth' in L or 'crystal' in L: ic_bag(g,(240,240,245),(160,220,240))
  else: ic_bag(g,(60,64,72),(80,84,92)); g.rect(26,14,38,18,(240,200,40))
  return g
def lootbox(h):
  g=G(); c=(240,200,40); g.rect(8,20,56,54,c); g.rect(8,20,56,26,lt(c,.35)); g.rect(8,30,56,32,sh(c,.7)); g.rect(28,30,36,40,BLK); g.rect(30,34,34,38,(200,205,215))
  [g.rect(x,20,x+1,54,sh(c,.8)) for x in (16,47)]
  if h%3==1: g.rect(12,40,20,46,RED)
  if h%3==2: g.rect(44,42,52,48,(60,110,200))
  return g
def meteorite(h,water=False):
  g=G()
  if water: g.ellipse((4,4,60,60),SEA)
  pts=[(32+20*math.cos(a)*(0.75+((h>>i)%5)/12),34+18*math.sin(a)*(0.75+((h>>(i+3))%5)/12)) for i,a in enumerate([k*math.pi/5 for k in range(10)])]
  g.poly(pts,(90,80,90)); g.ellipse((22,26,32,36),(60,54,64)); g.ellipse((36,36,44,44),(60,54,64))
  for (x,y) in ((26,40),(40,28),(32,34)): g.px(x,y,(120,240,220))
  return g
def flamingo(h):
  g=G(); c=(250,130,170)
  g.line([(30,40),(30,60)],(60,60,66),1); g.line([(36,40),(36,60)],(60,60,66),1)
  g.ellipse((20,22,50,42),c); g.poly([(46,26),(58,22),(52,32)],sh(c,.85)); g.line([(22,28),(18,10),(12,6)],c,4); g.ellipse((6,2,18,12),c); g.poly([(6,8),(2,12),(8,12)],BLK); g.px(12,6,EYE)
  ic_brick(g,(245,245,240),40,48); return g
def scoop(name,h):
  g=G(); c=[(60,110,200),(200,60,50),(60,150,90),(230,140,40)][h%4]; L=name.lower()
  if 'box' in L and 'container' not in L: ic_crate(g,(170,130,80)); g.rect(18,30,46,38,(240,236,220)); g.rect(22,32,42,36,c); return g
  ic_container(g,c); g.rect(10,26,30,34,WH); g.rect(12,28,28,32,c); return g
def activity(cat,name,h):
  g=G(); L=name.lower()
  if cat=='stunt-jump': g.poly([(4,56),(40,56),(40,30)],(240,200,40)); [g.line([(8+i*8,56),(16+i*8,48)],BLK,2) for i in range(4)]; mini(g,VH.car('sport',VC[h%len(VC)],''),26,46,14); return g
  if cat=='under-the-bridge': g.rect(0,14,63,20,(170,170,175)); [g.rect(x,20,x+4,58,(150,150,155)) for x in (4,56)]; g.rect(0,50,63,58,SEA); mini(g,VH.plane(VC[h%len(VC)],'prop'),28,30,34); return g
  if cat=='basketball': g.rect(10,4,54,30,WH); g.rect(24,14,40,24,None); g.rect(22,12,42,13,RED); g.rect(22,12,23,24,RED); g.rect(41,12,42,24,RED); g.rect(22,24,42,25,RED); g.rect(24,30,40,32,(240,120,40)); [g.line([(25+i*4,32),(27+i*4,42)],WH,1) for i in range(4)]; g.ellipse((34,42,52,60),(240,130,40)); g.line([(34,51),(52,51)],BLK,1); return g
  if cat=='arcade': g.rect(14,4,50,60,(80,50,140)); g.rect(18,10,46,32,(30,30,40)); [g.px(x,y,VC[(x+y)%len(VC)]) for x in range(20,45,3) for y in range(13,30,4)]; g.rect(18,38,46,44,BLK); g.ellipse((22,38,28,44),RED); g.rect(36,40,38,42,(250,220,80)); return g
  if cat=='drone-race': g.rect(22,26,42,36,(60,64,72)); [g.line([(32,31),(x,y)],IRON,2) or g.ellipse((x-8,y-2,x+8,y+2),(150,155,165)) for (x,y) in ((12,18),(52,18),(12,44),(52,44))]; g.rect(28,28,36,32,RED); return g
  if cat=='fishing': g.line([(8,58),(50,8)],WOOD,2); g.line([(50,8),(56,40)],(220,220,220),1); g.ellipse((14,44,24,54),(150,155,165)); mini(g,A.fishy('Largemouth Bass'),26,46,50); return g
  if cat=='hunting': g.ellipse((8,8,56,56),(200,60,50)); g.ellipse((14,14,50,50),WH); g.ellipse((22,22,42,42),(200,60,50)); g.ellipse((28,28,36,36),WH); mini(g,A.hunt('Whitetail Deer'),26,32,32); return g
  if cat=='mini-golf': g.rect(0,40,63,58,(90,170,90)); g.ellipse((36,44,48,50),BLK); g.rect(41,14,42,46,WH); g.poly([(42,14),(54,18),(42,22)],RED); g.ellipse((14,38,22,46),WH); g.line([(6,10),(16,36)],STEEL,2); return g
  if cat=='pool': g.rect(2,20,62,50,(110,70,40)); g.rect(6,24,58,46,(40,130,80)); [g.ellipse((x-3,y-3,x+3,y+3),c) for (x,y,c) in ((20,34,WH),(40,30,RED),(44,36,(250,200,40)),(48,32,(60,110,220)),(46,40,BLK))]; g.line([(4,58),(18,36)],(200,170,110),2); return g
  if cat=='race': g.line([(12,6),(12,58)],IRON,2); [g.rect(14+x*6,6+y*6,19+x*6,11+y*6,BLK if (x+y)%2 else WH) for x in range(7) for y in range(4)]; return g
  if cat=='race-challenge':
    v={'bmx':VH.bicycle(VC[h%8],True),'cycling':VH.bicycle(VC[h%8]),'motocross':VH.mbike(VC[h%8],'dirt'),'swamp':VH.airboat((90,130,80)),'drag':VH.car('muscle',VC[h%8],''),'mud':VH.buggy((150,110,60)),'air time':VH.buggy((150,110,60)),'hill':VH.car('pickup',VC[h%8],''),'dirt':VH.buggy((150,110,60))}
    src=next((s for k,s in v.items() if k in L),VH.car('sport',VC[h%8],''))
    g.ellipse((4,4,60,60),GOLD); g.ellipse((8,8,56,56),(250,236,180)); mini(g,src,36,32,34); [g.rect(10+x*4,6,13+x*4,9,BLK if x%2 else WH) for x in range(11)]; return g
  if cat=='shooting-range': g.ellipse((8,8,56,56),WH); [g.ellipse((32-r,32-r,32+r,32+r),c) for r,c in ((20,BLK),(16,WH),(12,BLK),(8,WH),(4,RED))]; g.ellipse((38,22,42,26),(250,220,80)); return g
  if cat=='base-jump': g.rect(36,20,58,63,(170,175,185)); [g.rect(x,y,x+3,y+3,SKY) for x in (40,48) for y in range(24,60,8)]; g.ellipse((4,4,32,22),VC[h%8]); g.rect(4,13,32,22,None); [g.line([(x,13),(18,34)],WH,1) for x in (6,18,30)]; g.ellipse((15,32,21,40),(60,64,72)); return g
  if cat=='knife-flight': g.rect(0,14,63,20,(120,130,140)); g.rect(0,40,63,46,(120,130,140)); g.rect(0,20,63,40,SKY); mini(g,VH.plane(VC[h%8],'prop'),24,32,30); g.line([(8,30),(20,30)],WH,1); return g
  if cat=='meditation': g.ellipse((10,48,54,58),(200,190,170)); g.ellipse((24,6,40,22),(230,190,160)); g.poly([(22,24),(42,24),(46,44),(18,44)],(240,236,220)); g.poly([(8,46),(32,38),(56,46),(50,52),(14,52)],(240,236,220)); [g.px(x,y,(250,220,100)) for (x,y) in ((14,10),(50,10),(10,24),(54,24))]; return g
  return None
def goal(name):
  L=name; g=G()
  g.poly([(32,2),(58,14),(54,46),(32,62),(10,46),(6,14)],GOLD); g.poly([(32,7),(53,17),(50,44),(32,56),(14,44),(11,17)],(40,44,60))
  icons=[('강도',lambda:W.pistol()),('은행',lambda:ic_cash(G())),('금고',lambda:ic_lockbox(G())),('갱단',lambda:W.rifle()),('차량',lambda:VH.car('sport',RED,'')),('농구',lambda:activity('basketball','',0)),
   ('당구',lambda:activity('pool','',0)),('도전',lambda:star(G(),32,32,20,GOLD)),('동물',lambda:A.hunt('Whitetail Deer')),('드론',lambda:activity('drone-race','',0)),('레이스 챌린지',lambda:activity('race-challenge','',1)),('레이스',lambda:activity('race','',0)),
   ('마약',lambda:ic_brick(G())),('메인',lambda:star(G(),32,32,20,(250,240,200))),('명상',lambda:activity('meditation','',0)),('미니 골프',lambda:activity('mini-golf','',0)),('보석',lambda:treasure('Purple Gemstone')),
   ('브렛',lambda:A.deck('Rare Pelts')),('비디오',lambda:activity('arcade','',0)),('사격',lambda:activity('shooting-range','',0)),('선택',lambda:ic_book(G(),(60,110,200))),('수중',lambda:underwater(VH.boat(WH,'yacht'))),
   ('스매시',lambda:treasure('Ornate Pocket Watch')),('스타일',lambda:W.clothing('shirt')),('스턴트',lambda:activity('stunt-jump','',0)),('웨인크',lambda:scene('lighthouse')),('위조',lambda:ic_cash(G())),('일반 무기',lambda:W.smg()),
   ('잡지',lambda:ic_mag(G(),(240,100,170),0)),('카드',lambda:card('x (Gold)','vice-city-narcos')),('켄턴',lambda:treasure('Gold Doubloon')),('코카인 플라밍고',lambda:flamingo(0)),('플레이리스트',lambda:playlist('Radio',0)),('페이데이',lambda:ic_cash(G()))]
  src=next((f() for k,f in icons if k in L),None) or star(G(),32,32,20,GOLD)
  mini(g,src,30,32,30)
  return g
def playlist(name,h):
  g=G(); c=VC[h%len(VC)]
  if 'sniper' in name.lower(): c=(60,60,70)
  g.rect(4,14,60,50,c); g.rect(10,18,54,34,(240,236,220)); g.ellipse((14,22,26,32),BLK); g.ellipse((38,22,50,32),BLK); g.ellipse((17,25,23,29),WH); g.ellipse((41,25,47,29),WH)
  g.rect(16,38,48,50,sh(c,.7)); g.rect(26,26,38,28,(150,110,70)); return g
def mural(name,h):
  g=G(); g.rect(2,8,61,56,(200,190,175)); [g.rect(2,y,61,y,(180,170,155)) for y in range(12,56,6)]
  for k in range(5):
    hh=(h>>(k*4)); x=6+(hh%44); y=12+((hh>>3)%32); r=6+(hh%7)
    g.ellipse((x-r,y-r,x+r,y+r),VC[(hh>>2)%len(VC)])
  g.rect(10,40,54,48,(40,36,44)); [g.rect(x,42,x+3,46,VC[(h+x)%len(VC)]) for x in range(12,52,6)]
  return g
def ahol(name,h):
  L=name.lower(); g=G(); g.rect(2,8,61,56,(150,150,155)); [g.rect(x,8,x,56,(130,130,135)) for x in range(8,61,10)]
  c=VC[h%len(VC)]; c2=VC[(h>>4)%len(VC)]
  if 'armchair' in L: g.rect(16,30,48,46,c); g.rect(12,24,20,48,c2); g.rect(44,24,52,48,c2); g.rect(18,20,46,32,c); g.rect(14,46,18,52,BLK); g.rect(46,46,50,52,BLK)
  elif 'bucket' in L: [g.poly([(x,28),(x+14,28),(x+12,50),(x+2,50)],cc) or g.rect(x,26,x+14,28,lt(cc,.3)) for x,cc in ((10,c),(30,c2))]
  elif 'can' in L: g.rect(24,20,40,52,c); g.rect(26,14,38,20,STEEL); g.rect(30,10,34,14,BLK); g.rect(24,30,40,38,c2)
  elif 'chair' in L: g.rect(20,30,44,34,c); g.rect(20,12,24,52,c); g.rect(40,34,44,52,c); g.rect(20,12,40,16,c2)
  elif 'tv' in L: g.rect(14,18,50,46,BLK); g.rect(18,22,46,42,c); g.line([(26,18),(20,8)],IRON,1); g.line([(38,18),(44,8)],IRON,1)
  else: g.ellipse((16,16,48,48),c); g.ellipse((24,24,40,40),c2)
  # 아홀 사인
  g.rect(42,48,58,54,BLK); g.rect(44,50,46,52,WH); g.rect(50,50,52,52,WH); g.rect(54,50,56,52,WH)
  return g
def tag(name,h):
  g=G(); g.rect(2,8,61,56,[(200,180,160),(170,190,200),(210,200,170)][h%3]); [g.rect(2,y,61,y,(170,160,150)) for y in range(14,56,8)]
  g.line([(8,44),(16,20),(24,44),(30,22),(36,44)],(200,60,140),3); g.line([(40,22),(44,44),(52,22)],(60,170,200),3); g.ellipse((44,10,58,20),(240,200,40))
  g.rect(18,48,26,50,(200,60,140)); return g
def billboard(name,h):
  g=G(); g.rect(4,8,60,38,WH); g.rect(6,10,58,36,(250,200,60)); g.ellipse((10,14,30,34),(240,150,170)); g.px(17,22,EYE); g.px(23,22,EYE); g.rect(16,28,24,29,EYE)
  g.rect(34,16,54,20,RED); g.rect(34,24,50,28,(60,110,200)); g.rect(14,38,18,60,IRON); g.rect(46,38,50,60,IRON); return g
def draw(id,cat,name):
  c=cat.replace('gta6-',''); h=H(id); n=base(name); L=n.lower()
  if c.startswith('card-'): return card(name,c[5:])
  if c in('magazine','style-magazine','comics','book-swap'):
    if c=='book-swap': return ic_book(G(),VC[h%8],lambda g:(g.line([(24,30),(40,30)],WH,2),g.poly([(38,26),(44,30),(38,34)],WH),g.line([(24,40),(40,40)],WH,2),g.poly([(26,36),(20,40),(26,44)],WH)))
    if L.startswith('book') or 'scrapbook' in L or 'log' in L: return ic_book(G(),VC[h%8] if 'log' not in L else (60,64,72))
    col=VC[h%8]
    if c=='style-magazine': col=[(240,120,170),(200,90,200),(250,170,60)][h%3]
    if c=='comics': g=ic_mag(G(),col,h,(250,220,40)); star(g,44,40,8,RED); return g
    if 'rack' in L or 'magazines' in L: g=G(); g.rect(6,10,58,58,(150,110,70)); [ic_mag_small(g,x,y,VC[(h+x+y)%8]) for x in (10,26,42) for y in (14,36)]; return g
    return ic_mag(G(),col,h)
  if c=='playlist': return playlist(name,h)
  if c=='luxury-watch':
    band=GOLD if any(k in L for k in('crowex','gold','haute')) else BLK if 'ceramic' in L or 'black' in L else [(200,205,215),(110,70,50),(40,60,110)][h%3]
    face=[(240,240,240),(40,60,110),(30,30,36),(60,120,80)][(h>>3)%4]
    return ic_watch(G(),band,face,GOLD if band==GOLD else (200,205,215),(30,120,160) if 'submerge' in L or 'orca' in L else None)
  if c in('kenton-treasures','treasure'): return treasure(n)
  if c=='shipwreck': return underwater(R.ship((110,90,70),((200,195,180),),2))
  if c=='underwater': return place(n,True)
  if c=='message-bottle': return ic_bottle(G())
  if c=='mural': return mural(name,h)
  if c=='ahol-street-art': return ahol(n,h)
  if c in('waink-curiosity','waink-landmark','waink-sculpture'): return place(n)
  if c=='waink-peewee': return billboard(name,h)
  if c=='waink-noflusher': return tag(name,h)
  if c=='yellow-loot-box': return lootbox(h)
  if c=='hidden-package': return hidden(n)
  if c=='meteorite': return meteorite(h,'water' in L or 'wasser' in L or 'underwater' in L)
  if c=='cocaine-flamingo': return flamingo(h)
  if c=='scoop-container': return scoop(n,h)
  if c.startswith('progress-'):
    g=activity(c[9:],n,h)
    if g: return g
  if c=='completion-goals': return goal(name)
  return None
def ic_mag_small(g,x,y,c):
  g.rect(x,y,x+12,y+18,c); g.rect(x,y,x+12,y+4,WH); g.rect(x+2,y+8,x+10,y+14,lt(c,.4))
CATS=['card-','magazine','style-magazine','comics','book-swap','playlist','luxury-watch','kenton-treasures','treasure','shipwreck','underwater','message-bottle','mural','ahol-street-art','waink-','yellow-loot-box','hidden-package',
 'meteorite','cocaine-flamingo','scoop-container','progress-stunt-jump','progress-under-the-bridge','progress-basketball','progress-arcade','progress-drone-race','progress-fishing','progress-hunting','progress-mini-golf',
 'progress-pool','progress-race','progress-shooting-range','progress-base-jump','progress-knife-flight','progress-meditation','completion-goals']
if __name__=="__main__":
  import os
  os.makedirs('gta/misc',exist_ok=True); bad=[]
  only=sys.argv[1:]
  for line in open('gta/ids.tsv',encoding='utf8'):
    id,cat,sub,name,desc=line.rstrip('\n').split('\t'); c=cat.replace('gta6-','')
    if not any(c.startswith(k) for k in CATS): continue
    if only and not any(c.startswith(k) for k in only): continue
    g=draw(id,cat,name)
    if g is None: bad.append(id); continue
    g.save('gta/misc/'+id)
  print('BAD',bad[:20],len(bad))
