import sys,math,zlib
sys.path.insert(0,'.')
from px import G,sh,lt
BLK=(40,36,44); WH=(245,242,235); GOLD=(232,190,82); EYE=(25,22,30); SKIN=(230,190,160)
def frame(sc,id,vert):
  g=G()
  if vert: o=(10,3,53,60); i=(15,8,48,55)
  else: o=(3,9,60,54); i=(8,14,55,49)
  grade=next((k for k in('magnum','masterpiece','acclaimed','notable','replica','study') if k in id),'notable')
  fc={'magnum':GOLD,'masterpiece':GOLD,'acclaimed':(190,195,205),'notable':(150,100,60),'replica':(130,125,120),'study':(190,160,120)}[grade]
  g.rect(*o,fc); g.rect(o[0]+1,o[1]+1,o[2]-1,o[1]+1,lt(fc,.35)); g.rect(o[0]+1,o[1]+1,o[0]+1,o[3]-1,lt(fc,.35))
  g.rect(i[0]-1,i[1]-1,i[2]+1,i[3]+1,sh(fc,.65))
  for y in range(i[1],i[3]+1):
    for x in range(i[0],i[2]+1): g.g[y][x]=sc.g[y][x] if sc.g[y][x] else (230,220,200)
  if grade in('magnum','masterpiece'):
    for (x,y) in ((o[0]+1,o[1]+1),(o[2]-3,o[1]+1),(o[0]+1,o[3]-3),(o[2]-3,o[3]-3)): g.rect(x,y,x+2,y+2,(250,225,130))
  if grade=='magnum':
    cx=(o[0]+o[2])//2; g.rect(cx-2,o[1],cx+2,o[1]+2,(200,40,60)); g.rect(cx-2,o[3]-2,cx+2,o[3],(200,40,60))
  if grade=='replica': g.rect(i[2]-6,i[3]-3,i[2]-1,i[3]-1,(200,60,60))
  return g
def sky(g,top,bot,c1,c2):
  for y in range(64):
    t=min(1,max(0,(y-top)/max(1,bot-top))); c=tuple(int(a+(b-a)*t) for a,b in zip(c1,c2))
    g.rect(0,y,63,y,tuple(v//12*12 for v in c))
def hills(g,y,c,amp=4,ph=0):
  for x in range(64): g.rect(x,int(y+amp*math.sin(x/9+ph)),x,63,c)
# ---------------- 풍경 ----------------
def land(id):
  g=G()
  if 'moon' in id:
    sky(g,10,50,(20,25,60),(60,60,110)); hills(g,40,(30,40,50),3)
    for (x,y) in ((14,18),(50,22),(30,16),(40,30),(20,30)): g.px(x,y,WH)
    if 'three' in id: g.ellipse((14,18,22,26),(240,230,180)); g.ellipse((28,16,38,26),(250,240,200)); g.ellipse((42,20,48,26),(220,200,230))
    elif 'full' in id: g.ellipse((26,16,40,30),(250,240,200)); g.ellipse((30,20,34,23),(230,220,180))
    else: g.ellipse((26,16,40,30),(250,240,200)); g.ellipse((30,14,44,28),(25,30,70))
    return g
  if 'fields-of-color' in id:
    sky(g,10,30,(150,200,240),(210,230,245))
    cols=[(220,80,80),(240,200,60),(150,90,200),(90,170,80),(240,150,60)]
    for k,c in enumerate(cols): 
      for x in range(64): g.rect(x,30+k*4+int(2*math.sin(x/8+k)),x,63,c)
    return g
  if 'poverty' in id:
    sky(g,10,30,(200,200,190),(230,220,190)); hills(g,32,(220,190,90),2); hills(g,42,(200,160,70),2,1)
    g.rect(14,30,26,40,(120,90,70)); g.poly([(12,30),(20,24),(28,30)],(90,70,60)); g.rect(18,35,20,40,BLK)
    g.rect(40,34,41,44,(80,60,50)); g.ellipse((37,30,44,36),(80,60,50))
    for x in range(30,56,3): g.rect(x,38,x,40,(240,210,110))
    return g
  if 'castle' in id:
    sky(g,10,40,(130,170,220),(210,220,230)); hills(g,40,(90,130,80),3)
    g.rect(20,22,44,42,(150,145,140)); g.rect(16,16,22,42,(140,135,130)); g.rect(42,16,48,42,(140,135,130))
    for x in (16,20,42,46): g.rect(x,14,x+1,16,(140,135,130))
    g.poly([(15,16),(19,8),(23,16)],(170,50,50)); g.poly([(41,16),(45,8),(49,16)],(170,50,50)); g.rect(30,32,34,42,BLK); return g
  if 'golden-lands' in id:
    sky(g,10,36,(250,200,120),(250,230,170)); g.ellipse((38,16,50,28),(255,240,180)); hills(g,34,(230,180,70),4); hills(g,42,(210,150,50),3,2); hills(g,48,(180,120,40),2,4)
    return g
  if 'silence-of-dawn' in id:
    sky(g,10,34,(250,170,150),(200,180,220)); g.ellipse((26,26,38,38),(255,220,170)); g.rect(0,32,63,63,(90,110,160))
    for y in range(34,50,4): g.rect(24+(y%3),y,40-(y%3),y,(250,200,170))
    hills(g,30,(70,70,100),2) if False else None
    return g
  if 'glory' in id:
    sky(g,10,40,(230,180,140),(240,220,190)); hills(g,42,(170,150,110),1)
    for x in (16,26,38,46): h=10+(x*7)%12; g.rect(x,42-h,x+4,42,(220,210,190)); g.rect(x-1,42-h-2,x+5,42-h,(200,190,170))
    g.rect(14,30,32,32,(200,190,170)); return g
  # delesyia: 도시
  sky(g,10,40,(160,200,230),(220,235,240)); g.rect(0,40,63,63,(70,130,180))
  for k,x in enumerate(range(10,56,7)): h=8+(k*5)%10; g.rect(x,40-h,x+5,40,(230,220,200) if k%2 else (210,190,160)); g.poly([(x,40-h),(x+2,40-h-4),(x+5,40-h)],(60,120,80))
  return g
# ---------------- 인물 ----------------
def person(g,cx,top,cloth,hair=(90,60,40),s=1.0,crown=False,halo=False,helmet=False):
  r=int(7*s)
  g.poly([(cx-int(14*s),63),(cx-int(12*s),top+int(20*s)),(cx+int(12*s),top+int(20*s)),(cx+int(14*s),63)],cloth)
  g.rect(cx-int(3*s),top+int(14*s),cx+int(3*s),top+int(20*s),SKIN)
  if halo: g.ellipse((cx-r-4,top-4,cx+r+4,top+2*r+2),(250,230,140))
  g.ellipse((cx-r,top,cx+r,top+2*r+2),SKIN)
  if helmet: g.ellipse((cx-r-1,top-2,cx+r+1,top+r+2),(150,155,165)); g.rect(cx-1,top+r,cx+1,top+r+4,(150,155,165))
  else: g.ellipse((cx-r-1,top-2,cx+r+1,top+r),hair); g.rect(cx-r-1,top+2,cx-r+1,top+r+4,hair); g.rect(cx+r-1,top+2,cx+r+1,top+r+4,hair)
  g.px(cx-r//2,top+r+1,EYE); g.px(cx+r//2,top+r+1,EYE)
  if crown: g.poly([(cx-r,top-1),(cx-r,top-6),(cx-r//2,top-3),(cx,top-7),(cx+r//2,top-3),(cx+r,top-6),(cx+r,top-1)],GOLD)
  g.line([(cx,top+int(22*s)),(cx,62)],sh(cloth,.75),1)
def portrait(id):
  g=G(); h=zlib.crc32(id.encode())
  bg=[(60,70,90),(90,60,50),(70,90,70),(100,90,70),(50,50,70)][h%5]; sky(g,0,64,lt(bg,.15),sh(bg,.85))
  cloth=[(150,40,50),(50,70,140),(60,110,70),(120,80,140),(170,130,60),(70,70,80)][(h>>4)%6]
  hair=[(90,60,40),(40,35,35),(200,170,100),(150,80,40),(200,200,200)][(h>>8)%5]
  if 'soldiers' in id:
    for k,x in enumerate((20,32,44)): person(g,x,22-(k%2)*4,(50,70,140),s=.7,helmet=True)
    g.line([(14,14),(14,40)],(150,155,165),1); g.line([(50,12),(50,40)],(150,155,165),1); return g
  if 'headed-to-chapel' in id or 'harvest' in id or 'gathering' in id:
    if 'chapel' in id: g.rect(36,10,48,40,(200,190,170)); g.poly([(34,10),(42,2),(50,10)],(120,60,50)); g.rect(41,4,43,8,GOLD)
    if 'harvest' in id: g.rect(0,44,63,63,(220,180,80))
    for k,x in enumerate((16,26,36)): person(g,x,28+(k%2)*3,[(150,40,50),(60,110,70),(170,130,60)][k],s=.55)
    return g
  if 'marnis-room' in id:
    g.rect(0,40,63,63,(140,100,70)); g.rect(10,12,26,28,(150,200,230)); g.rect(17,12,18,28,(120,90,60)); g.rect(10,19,26,20,(120,90,60))
    g.rect(34,30,54,42,(170,60,60)); g.rect(34,26,38,42,(120,80,50)); g.rect(44,16,52,24,GOLD); return g
  if 'emptiness' in id:
    sky(g,0,64,(30,30,40),(10,10,20)); person(g,32,18,(20,20,25),(20,20,25)); 
    for y in range(18,40):
      for x in range(20,44):
        if g.g[y][x]==SKIN: g.g[y][x]=(50,50,60)
    return g
  crown=any(k in id for k in('great-delesyia','mighty-delesyia','crown-prince','eghod','blessed-queen'))
  halo=any(k in id for k in('saint',))
  if 'nameless' in id: hair=(40,35,35); cloth=(60,60,70)
  person(g,32,14,cloth,hair,crown=crown,halo=halo)
  if 'nameless' in id:
    for y in range(14,30):
      for x in range(24,41):
        if g.g[y][x]==SKIN or g.g[y][x]==EYE: g.g[y][x]=(120,110,110)
  if 'abundance' in id: g.ellipse((36,40,54,52),(150,100,60)); g.ellipse((38,36,44,42),(210,50,50)); g.ellipse((44,36,50,42),(240,150,40)); g.ellipse((40,32,46,38),(120,60,140))
  if 'idle-hands' in id: g.rect(24,46,40,50,SKIN)
  if 'genius' in id: g.rect(38,30,42,44,SKIN); g.rect(44,40,52,48,(240,230,200)) if 'discover' in id else None
  if 'great-delesyia' in id or 'mighty' in id: g.rect(18,38,46,40,GOLD)
  if 'stefan' in id: g.rect(24,34,40,36,GOLD)
  return g
# ---------------- 동물 ----------------
def quad(g,c,x0=10,y0=30,w=36,h=14,leg=10,head=(4,20,18,32),horn=None,tail=True):
  for x in (x0+3,x0+8,x0+w-10,x0+w-5): g.rect(x,y0+h-2,x+3,y0+h+leg,sh(c,.8))
  g.ellipse((x0,y0,x0+w,y0+h+2),c); g.poly([(x0+6,y0+4),(head[2]-2,head[1]+4),(head[2]+2,head[3]),(x0+10,y0+h)],c)
  g.ellipse(head,c); g.px(head[0]+4,head[1]+4,EYE)
  if tail: g.line([(x0+w,y0+4),(x0+w+5,y0+10)],sh(c,.8),2)
def animal(id):
  g=G(); h=zlib.crc32(id.encode())
  sky(g,0,44,(170,200,220),(215,230,230)); hills(g,46,(110,150,80),2)
  if 'death' in id or 'dawnbreak' in id: sky(g,0,44,(60,40,60),(150,80,70)) if 'death' in id else sky(g,0,44,(250,160,120),(250,220,170)); hills(g,46,(60,60,60) if 'death' in id else (120,130,80),2)
  if 'sheep' in id or 'lamb' in id:
    c=(170,80,60) if 'red' in id else (240,235,225) if 'lamb' in id else (190,170,140)
    quad(g,c,14,26,32,14,8,(6,18,20,30))
    if 'lamb' not in id: g.ellipse((12,14,22,26),sh(c,.6)); g.ellipse((15,17,19,23),c)
  elif 'cow' in id:
    quad(g,(245,242,235),10,26,38,16,8,(2,18,16,32)); g.ellipse((20,28,30,36),BLK); g.ellipse((34,30,42,38),BLK); g.ellipse((4,22,10,28),BLK); g.ellipse((24,40,30,44),(240,170,170))
  elif 'mans-best-friend' in id or 'hound' in id:
    c=(160,110,70) if 'hound' in id else (200,160,110); quad(g,c,14,28,30,12,10,(4,18,18,30)); g.poly([(10,20),(14,18),(14,28),(10,26)],sh(c,.7))
    if 'friend' in id: person(g,50,22,(60,80,130),s=.6)
  elif 'lion' in id: g.ellipse((2,12,24,34),(170,110,50)); quad(g,(220,170,90),12,26,36,14,10,(6,16,20,30))
  elif 'steed' in id or 'dawnbreak' in id:
    c=(110,70,40) if 'steed' in id else (240,240,240); quad(g,c,14,24,32,14,12,(2,8,14,20)); g.poly([(14,26),(10,12),(16,10),(22,24)],c); g.rect(12,8,22,10,sh(c,.6))
  elif 'fox' in id:
    c=(240,240,245) if 'snow' in id else (226,120,50); quad(g,c,16,30,26,10,8,(6,22,18,32)); g.poly([(42,30),(56,24),(54,36)],c); g.poly([(8,24),(10,16),(14,22)],sh(c,.8))
    if 'winged' in id: g.poly([(24,30),(30,10),(40,18),(36,30)],(250,240,220))
  elif 'rat' in id: g.ellipse((22,34,42,46),(150,140,140)); g.ellipse((16,36,26,44),(150,140,140)); g.line([(42,42),(54,36)],(220,170,170),1); g.ellipse((20,32,24,36),(220,170,170))
  elif 'cat-and-bird' in id:
    g.ellipse((10,30,30,50),(240,150,60)); g.ellipse((12,22,28,36),(240,150,60)); g.poly([(12,26),(13,18),(18,24)],(240,150,60)); g.poly([(28,26),(27,18),(22,24)],(240,150,60))
    g.ellipse((40,14,50,22),(80,140,220)); g.poly([(44,16),(52,10),(50,18)],(60,110,190))
  elif 'rabbit' in id:
    for (x,y,c) in ((14,20,(240,150,180)),(46,18,(250,220,100)),(20,40,(200,100,200)),(48,40,(240,120,120))): g.ellipse((x-4,y-4,x+4,y+4),c)
    g.ellipse((22,28,42,46),(220,210,200)); g.ellipse((18,22,30,34),(220,210,200)); g.rect(20,10,23,24,(220,210,200)); g.rect(25,10,28,24,(220,210,200))
  elif 'gatekeeper' in id or 'king-of-death' in id:
    quad(g,(40,38,45),12,26,34,14,10,(2,14,18,30)); g.ellipse((4,16,14,26),(230,225,215)); g.px(7,20,(200,40,40)); g.px(11,20,(200,40,40))
    if 'king' in id: g.poly([(4,15),(4,9),(8,12),(10,7),(12,12),(16,9),(16,15)],GOLD)
  return g
# ---------------- 역사 ----------------
def history(id):
  g=G()
  if 'prelude' in id:
    sky(g,0,40,(160,90,70),(220,170,120)); hills(g,40,(90,80,60),1)
    for x in range(6,60,6): g.line([(x,40),(x,22)],(80,70,60),1); g.rect(x-2,36,x+2,44,(120,40,40)); g.ellipse((x-2,32,x+2,36),(150,155,165))
    g.line([(30,40),(30,10)],(80,70,60),1); g.poly([(31,10),(42,14),(31,18)],(200,50,50)); return g
  if 'hiding' in id:
    sky(g,0,44,(20,25,50),(40,40,70)); g.ellipse((44,6,52,14),(240,235,200)); g.rect(0,46,63,63,(60,50,40))
    person(g,26,22,(60,60,70),s=.7); g.line([(36,30),(44,52)],(140,100,60),2); g.rect(42,50,48,54,(150,155,165)); g.ellipse((10,48,22,56),(90,70,50)); return g
  if 'execution' in id:
    sky(g,0,44,(120,120,130),(170,160,160)); g.rect(0,44,63,63,(120,100,80)); g.rect(14,10,16,44,(90,60,40)); g.rect(14,10,40,12,(90,60,40)); g.line([(36,12),(36,24)],(200,180,140),1); g.ellipse((33,24,39,28),(200,180,140))
    for x in (10,22,46,54): person(g,x,40,(80,70,90),s=.4)
    return g
  if 'duel' in id:
    sky(g,0,44,(200,150,110),(230,200,160)) if 'echoes' not in id else sky(g,0,44,(120,70,60),(190,110,80)); g.rect(0,46,63,63,(150,130,90))
    person(g,18,22,(150,40,50),s=.65); person(g,46,22,(50,70,140),s=.65); g.line([(24,32),(38,18)],(220,225,235),2); g.line([(40,32),(28,18)],(220,225,235),2); return g
  if 'hens' in id:
    sky(g,0,64,(220,200,150),(240,220,170)); c=(240,240,235); g.ellipse((16,24,46,50),c); g.ellipse((14,12,30,30),c); g.poly([(10,20),(4,22),(10,24)],GOLD)
    g.poly([(18,12),(20,6),(22,10),(24,5),(26,12)],(220,40,40)); g.rect(16,26,20,30,(220,40,40)); g.poly([(44,28),(58,14),(56,34),(46,40)],(60,90,70))
    g.poly([(16,10),(16,4),(20,7),(22,2),(24,7),(28,4),(28,10)],GOLD); g.rect(24,50,26,58,GOLD); g.rect(34,50,36,58,GOLD); return g
  if 'bulls' in id:
    sky(g,0,64,(100,40,40),(60,20,30)); g.poly([(14,63),(18,36),(46,36),(50,63)],(220,210,190)); g.ellipse((20,12,44,40),(110,70,50)); g.line([(20,18),(8,8),(6,2)],(240,230,200),3); g.line([(44,18),(56,8),(58,2)],(240,230,200),3)
    g.px(26,24,EYE); g.px(38,24,EYE); g.ellipse((26,32,38,40),(150,110,90)); g.rect(28,48,36,50,GOLD); return g
  # tiger general
  sky(g,0,64,(70,60,90),(120,80,70)); g.poly([(12,63),(16,36),(48,36),(52,63)],(150,155,165)); g.rect(16,40,48,42,GOLD)
  g.ellipse((18,10,46,40),(240,150,50)); 
  for (x,y) in ((22,16),(40,16),(24,30),(38,30)): g.rect(x,y,x+2,y+4,BLK)
  g.poly([(18,14),(20,6),(26,12)],(240,150,50)); g.poly([(46,14),(44,6),(38,12)],(240,150,50)); g.ellipse((26,28,38,38),WH); g.px(26,22,(240,220,60)); g.px(37,22,(240,220,60)); g.rect(30,30,33,32,BLK)
  return g
if __name__=="__main__":
  for line in open('pnt_ids.txt',encoding='utf8'):
    id,sub=line.split('\t')[:2]
    if sub=='풍경화': sc=land(id); v=False
    elif sub=='초상화': sc=portrait(id); v=True
    elif sub=='동물화': sc=animal(id); v=False
    else: sc=history(id); v=sub=='역사화' and any(k in id for k in('hens','bulls','tiger'))
    frame(sc,id,v).save('pnt/'+id)
