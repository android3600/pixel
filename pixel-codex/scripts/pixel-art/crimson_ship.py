import sys,math
sys.path.insert(0,'.')
from px import G,sh,lt
WH=(245,242,235); WOOD=(140,95,55); WOODD=(100,65,40); GOLD=(232,190,82); IRON=(80,80,90); STEEL=(160,165,175); EYE=(25,22,30)
RED=(190,45,45); BLK=(45,42,50); SEA=(60,120,190)
THEME=[('black-stripe',(45,42,50),'stripe'),('dark-crimson',(120,30,40),'skull'),('crimson-shield',(150,35,40),'shield'),('crimson',(170,40,45),'skull'),('scorched',(110,80,60),'skull'),
 ('black-bloom',(45,42,50),'flower'),('death-blossom',(70,40,60),'flower'),('black-curved-blade',(45,42,50),'blade'),('bloodied-stake',(110,30,35),'stake'),
 ('devils-plunder',(90,30,30),'devil'),('grim-wind',(70,75,85),'wind'),('scarlet-widow',(160,30,50),'spider'),('sea-claw',(40,70,110),'claw'),('seas-vengeance',(40,60,90),'skull'),
 ('sirens-cry',(60,110,120),'siren'),('vengeance',(60,30,30),'skull'),('faunus',(90,110,60),'horns'),('black-pirates',(45,42,50),'skull'),
 ('deathbound',(50,45,55),'skull'),('wraithdrift',(90,100,130),'ghost'),('pearlescent',(235,225,235),'pearl'),('silver-crescent',(60,70,110),'crescent'),
 ('tideblessed',(230,235,240),'wave'),('tidesworn',(50,90,140),'wave'),('tidewish',(120,180,210),'wave'),('windborne',(235,232,220),'wind'),('fair-wind',(240,230,200),'wind'),
 ('gently-curved',(230,220,195),'plain'),('greymane',(140,140,150),'wolf'),('hernandian',(170,50,50),'crest'),('demenissian',(50,80,150),'crest'),('delesyian-naval',(40,70,120),'crest'),
 ('delesyian',(60,120,70),'crest'),('red-checkered',(200,50,50),'check'),('cotton',(240,236,222),'plain'),('bluewake',(230,235,240),'wave'),('four-taegeuk',(240,236,225),'taegeuk'),
 ('giant-golden-compass',(40,50,100),'compass'),('sir-catfish',(200,170,110),'catfish')]
def theme(id):
  id=id.replace("crimson-","",1)
  for k,c,e in THEME:
    if k in id: return c,e
  return (230,225,210),'plain'
def emblem(g,e,cx,cy,r,base):
  fg=WH if sum(base)<400 else BLK
  if e=='skull':
    g.ellipse((cx-r,cy-r,cx+r,cy+r*0.8),fg); g.rect(cx-r//2,cy+int(r*.6),cx+r//2,cy+r,fg)
    g.rect(cx-r//2-1,cy-1,cx-2,cy+2,base); g.rect(cx+2,cy-1,cx+r//2+1,cy+2,base)
    g.line([(cx-r-3,cy+r+3),(cx+r+3,cy+r+8)],fg,2); g.line([(cx+r+3,cy+r+3),(cx-r-3,cy+r+8)],fg,2)
  elif e=='stripe':
    for y in range(cy-r*2,cy+r*2,6): g.rect(cx-r*3,y,cx+r*3,y+2,WH)
    emblem(g,'skull',cx,cy,r-1,base)
  elif e=='shield': g.poly([(cx-r,cy-r),(cx+r,cy-r),(cx+r,cy+2),(cx,cy+r+4),(cx-r,cy+2)],GOLD); g.rect(cx-1,cy-r+2,cx+1,cy+r,RED)
  elif e=='flower':
    for k in range(5): a=2*math.pi*k/5; g.ellipse((cx+r*.6*math.cos(a)-r*.5,cy+r*.6*math.sin(a)-r*.5,cx+r*.6*math.cos(a)+r*.5,cy+r*.6*math.sin(a)+r*.5),(200,60,90) if 'bloom' not in str(base) else (200,60,90))
    g.ellipse((cx-2,cy-2,cx+2,cy+2),fg)
  elif e=='blade': g.line([(cx-r,cy+r),(cx,cy),(cx+r//2,cy-r)],fg,3); g.line([(cx-r,cy+r//2),(cx-r//2,cy+r+2)],GOLD,2)
  elif e=='stake': g.poly([(cx-2,cy-r),(cx+2,cy-r),(cx+2,cy+r-3),(cx,cy+r+2),(cx-2,cy+r-3)],WH); g.ellipse((cx+2,cy-2,cx+6,cy+3),RED)
  elif e=='devil': g.ellipse((cx-r,cy-r//2,cx+r,cy+r),fg); g.poly([(cx-r,cy-r//2),(cx-r-2,cy-r-4),(cx-r//2,cy-r//2)],RED); g.poly([(cx+r,cy-r//2),(cx+r+2,cy-r-4),(cx+r//2,cy-r//2)],RED)
  elif e=='wind':
    for i,y in enumerate((cy-r//2,cy+r//2)): g.line([(cx-r,y),(cx+r//2,y),(cx+r//2+3,y-3),(cx+r//2,y-5)],fg if sum(base)<400 else (120,150,190),2)
  elif e=='spider': g.ellipse((cx-r//2,cy-r//2,cx+r//2,cy+r//2),BLK); g.poly([(cx-2,cy-1),(cx+2,cy-1),(cx,cy+3)],RED)
  elif e=='claw':
    for d in (-5,0,5): g.line([(cx+d-2,cy+r),(cx+d,cy-r//2),(cx+d+3,cy-r)],WH,2)
  elif e=='siren': g.ellipse((cx-r//2,cy-r,cx+r//2,cy),(240,200,170)); g.poly([(cx-r//2,cy),(cx+r//2,cy),(cx+r//2+4,cy+r+2),(cx,cy+r-2)],(80,170,150)); g.rect(cx-r//2,cy-r,cx-r//2+2,cy,(220,180,60))
  elif e=='horns': g.line([(cx-2,cy+r),(cx-r,cy-r//2),(cx-r+2,cy-r)],WH,3); g.line([(cx+2,cy+r),(cx+r,cy-r//2),(cx+r-2,cy-r)],WH,3)
  elif e=='ghost': g.poly([(cx-r,cy+r),(cx-r,cy-r//2),(cx,cy-r),(cx+r,cy-r//2),(cx+r,cy+r),(cx+r//2,cy+r//2),(cx,cy+r),(cx-r//2,cy+r//2)],(220,230,245)); g.rect(cx-4,cy-2,cx-2,cy,EYE); g.rect(cx+2,cy-2,cx+4,cy,EYE)
  elif e=='pearl': g.ellipse((cx-r//2,cy-r//2,cx+r//2,cy+r//2),(250,245,250)); g.px(cx-2,cy-2,WH); g.ellipse((cx-r,cy-r,cx-r//2,cy-r//2),(200,180,220)); g.ellipse((cx+r//2,cy+r//2,cx+r,cy+r),(180,210,230))
  elif e=='crescent': g.ellipse((cx-r,cy-r,cx+r,cy+r),(220,225,235)); g.ellipse((cx-r+5,cy-r-2,cx+r+3,cy+r-2),base)
  elif e=='wave':
    wc=SEA if sum(base)>500 else WH
    for y in (cy-r//2,cy+r//2):
      for x in range(cx-r,cx+r,6): g.line([(x,y+2),(x+3,y-2),(x+6,y+2)],wc,1)
  elif e=='wolf': g.poly([(cx-r,cy+r),(cx-r,cy-r),(cx-r//3,cy-r//3),(cx+r//3,cy-r//3),(cx+r,cy-r),(cx+r,cy+r//3),(cx,cy+r)],(70,70,80)); g.px(cx-3,cy,WH); g.px(cx+3,cy,WH)
  elif e=='crest': g.poly([(cx-r,cy-r),(cx+r,cy-r),(cx+r,cy+2),(cx,cy+r+3),(cx-r,cy+2)],GOLD); g.poly([(cx-r+3,cy-r+3),(cx+r-3,cy-r+3),(cx+r-3,cy+1),(cx,cy+r-1),(cx-r+3,cy+1)],lt(base,.3) if sum(base)<300 else sh(base,.6))
  elif e=='check':
    for y in range(cy-r*2,cy+r*2,6):
      for x in range(cx-r*3,cx+r*3,6):
        if ((x-cx)//6+(y-cy)//6)%2: g.rect(x,y,x+5,y+5,WH)
  elif e=='taegeuk':
    for (dx,dy,c) in ((-1,-1,(200,50,50)),(1,-1,(50,80,170)),(-1,1,(240,200,60)),(1,1,(40,40,40))):
      x,y=cx+dx*r*.9,cy+dy*r*.9; g.ellipse((x-r*.55,y-r*.55,x+r*.55,y+r*.55),c)
  elif e=='compass':
    g.ellipse((cx-r,cy-r,cx+r,cy+r),GOLD); g.ellipse((cx-r+2,cy-r+2,cx+r-2,cy+r-2),WH); g.poly([(cx,cy-r+2),(cx+3,cy),(cx,cy+r-2),(cx-3,cy)],GOLD); g.poly([(cx-r+2,cy),(cx,cy-3),(cx+r-2,cy),(cx,cy+3)],(200,170,90))
    for k in range(6): a=2*math.pi*k/6; g.line([(cx+r*1.2*math.cos(a),cy+r*1.2*math.sin(a)),(cx+r*1.8*math.cos(a),cy+r*1.8*math.sin(a))],GOLD,1)
  elif e=='catfish': g.ellipse((cx-r,cy-r//2,cx+r,cy+r//2),(110,90,70)); g.poly([(cx+r,cy),(cx+r+5,cy-4),(cx+r+5,cy+4)],(110,90,70)); g.line([(cx-r,cy),(cx-r-5,cy+4)],BLK,1); g.line([(cx-r,cy-1),(cx-r-5,cy-5)],BLK,1); g.px(cx-r+3,cy-2,WH)
def sail(id):
  g=G(); base,e=theme(id)
  size='giant' if 'giant' in id else 'large' if 'large' in id else 'small' if 'small' in id else 'medium'
  w={'small':16,'medium':20,'large':24,'giant':27}[size]
  g.rect(31,2,33,62,WOODD)
  top=8; bot={'small':42,'medium':48,'large':54,'giant':58}[size]
  curve=2 if 'gently-curved' in id else 0
  pts=[(32-w,top+2),(32+w,top+2)]
  for k in range(9): t=k/8; pts.append((32+w-1-curve*math.sin(t*math.pi), top+2+(bot-top)*t)) if False else None
  g.poly([(32-w,top+2),(32+w,top+2),(32+w-2,(top+bot)//2),(32+w,bot),(32,bot+3+curve*2),(32-w,bot),(32-w+2,(top+bot)//2)],base)
  g.rect(32-w-2,top,32+w+2,top+2,WOOD); g.rect(32-w-2,bot-1,32+w+2,bot,WOOD) if size!='small' else None
  g.poly([(32-w+2,top+3),(32-w+6,top+3),(32-w+6,bot-2),(32-w+3,bot-3)],lt(base,.18) if sum(base)<600 else sh(base,.92))
  cy=(top+bot)//2; r=max(5,w//3)
  if e!='plain': emblem(g,e,32,cy,r,base)
  if 'cotton' in id:
    for y in range(top+8,bot,8): g.line([(32-w+2,y),(32+w-2,y)],sh(base,.9),1)
  if 'naval' in id or 'hernandian' in id or 'demenissian' in id or 'delesyian' in id: g.rect(32-w,bot-5,32+w,bot-3,GOLD)
  if 'medium' in id and 'pirates' in id or size=='giant': g.poly([(33,1),(42,3),(33,6)],RED)
  return g
def side_cannon(id):
  g=G(); c={'gilded':(90,80,70),'gloom':(60,70,70),'iron':IRON,'reinforced':(120,125,140),'steel':STEEL}; bc=next((v for k,v in c.items() if k in id),IRON)
  if 'sea-kings' in id: bc=(40,90,130)
  g.poly([(10,48),(50,48),(46,38),(14,38)],WOOD); g.ellipse((12,42,26,58),WOODD); g.ellipse((36,42,50,58),WOODD); g.ellipse((16,46,22,52),WOOD); g.ellipse((40,46,46,52),WOOD)
  g.poly([(8,40),(8,28),(52,20),(58,22),(58,32),(52,32)],bc); g.ellipse((2,26,16,44),bc); g.rect(54,18,60,34,sh(bc,.8))
  g.line([(14,30),(50,24)],lt(bc,.35),2)
  if 'gilded' in id:
    for x in (20,34,46): g.rect(x,25-(x-20)//5,x+2,38,GOLD)
  if 'reinforced' in id:
    for x in (22,36): g.rect(x,25-(x-20)//5,x+3,38,(90,95,110))
  if 'gloom' in id: g.ellipse((26,26,34,34),(220,225,215)); g.px(28,29,BLK); g.px(32,29,BLK)
  if 'sea-kings' in id:
    for x in range(56,64,2): g.px(x,26,(150,230,255)); g.px(x,27,(150,230,255))
    g.ellipse((28,26,36,34),(120,220,250))
  return g
def prow_cannon(id):
  g=G(); bc=(60,60,70) if 'dark' in id else (200,205,215) if 'bright' in id else (60,75,75) if 'gloom' in id else IRON
  g.rect(24,44,40,60,WOOD); g.ellipse((18,38,46,50),WOODD); g.ellipse((22,40,42,48),WOOD)
  if 'dragon' in id:
    g.poly([(10,22),(30,14),(52,18),(56,30),(40,40),(18,38)],(60,140,90)); g.poly([(30,14),(36,2),(40,14)],(240,200,80)); g.poly([(40,16),(48,4),(50,18)],(240,200,80))
    g.ellipse((2,20,18,38),(40,40,45)); g.ellipse((5,23,15,35),(20,20,25)); g.rect(26,20,30,24,(250,200,50)); g.px(27,21,EYE)
    for x in (12,16,20): g.poly([(x,34),(x+2,40),(x+4,34)],WH)
    return g
  if 'turtle' in id:
    g.ellipse((20,14,58,42),(80,120,70)); 
    for (x,y) in ((30,20),(42,20),(36,30),(48,30)): g.poly([(x-4,y),(x,y-4),(x+4,y),(x,y+4)],(110,150,90))
    g.ellipse((4,20,24,36),(120,150,90)); g.ellipse((0,24,12,34),(40,40,45)); g.rect(14,24,16,26,EYE); return g
  g.poly([(8,30),(16,20),(54,28),(54,38),(16,40)],bc); g.ellipse((2,22,16,40),bc); g.ellipse((5,25,13,37),(20,20,25)); g.line([(18,26),(50,32)],lt(bc,.35),2)
  if 'admirals' in id or 'captains' in id:
    for x in (20,34,46): g.rect(x,22+(x-20)//6,x+2,38,GOLD)
    if 'admirals' in id: g.ellipse((28,26,36,34),RED); g.px(32,30,GOLD)
  if 'gloom' in id: g.ellipse((28,26,36,34),(220,225,215)); g.px(30,29,BLK); g.px(33,29,BLK)
  if 'bright' in id: g.rect(56,18,56,24,WH); g.rect(53,21,59,21,WH)
  return g
def fig_theme(id):
  for k in ('steam-clockwork','chain-breaking-wolf','skyborne-beast','long-horned-fish','fair-wind','gentle-wave','phantom'):
    if k in id: return k
  return 'fair-wind'
def figurehead(id):
  g=G(); t=fig_theme(id); big='large' in id
  # 뱃머리 기둥(오른쪽 위로)
  g.poly([(40,62),(62,62),(62,20),(50,30)],WOOD); g.line([(44,60),(62,26)],WOODD,2)
  wc={'steam-clockwork':(170,130,70),'chain-breaking-wolf':(150,150,160),'skyborne-beast':(190,150,80),'long-horned-fish':(80,140,170),'fair-wind':(220,210,180),'gentle-wave':(90,150,200),'phantom':(190,200,230)}[t]
  if big: wc=lt(wc,.08)
  if t=='chain-breaking-wolf':
    g.poly([(50,40),(30,24),(10,26),(6,32),(20,36),(30,44)],wc); g.poly([(30,24),(34,12),(40,24)],wc); g.px(18,28,EYE); g.px(19,28,EYE); g.rect(6,32,10,34,BLK)
    for x in range(30,52,5): g.ellipse((x,44,x+5,49),STEEL)
  elif t=='skyborne-beast':
    g.poly([(48,40),(30,30),(12,32),(8,38),(28,44)],wc); g.poly([(36,32),(48,4),(58,12),(50,32)],lt(wc,.3)); g.line([(36,32),(48,4)],sh(wc,.7),1)
    g.px(16,34,EYE); g.poly([(8,38),(4,40),(10,40)],GOLD)
  elif t=='long-horned-fish':
    g.poly([(50,42),(30,30),(12,34),(14,44),(30,48)],wc); g.line([(14,34),(0,22)],(230,220,190),2); g.px(18,37,EYE); g.ellipse((0,18,6,24),(250,230,130))
    for x in (24,32,40): g.line([(x,34),(x-2,44)],lt(wc,.35),1)
  elif t=='steam-clockwork':
    g.ellipse((10,20,42,52),wc); g.ellipse((16,26,36,46),(120,90,50))
    for k in range(8): a=2*math.pi*k/8; g.rect(int(26+17*math.cos(a))-2,int(36+17*math.sin(a))-2,int(26+17*math.cos(a))+2,int(36+17*math.sin(a))+2,wc)
    g.ellipse((22,32,30,40),GOLD); g.rect(36,8,40,22,(90,90,100)); g.ellipse((32,0,44,10),(230,230,235))
  elif t=='phantom':
    g.poly([(50,42),(30,22),(16,20),(10,30),(16,46),(30,52)],wc); g.rect(16,28,20,31,EYE); g.rect(24,28,28,31,EYE)
    for (x,y) in ((8,14),(6,40),(30,10)): g.px(x,y,(200,220,255)); g.px(x+1,y,(200,220,255))
  elif t=='gentle-wave':
    for k in range(3): g.ellipse((6+k*10,24+k*6,26+k*10,44+k*6),wc if k%2==0 else lt(wc,.3))
    g.ellipse((10,28,18,36),WH)
  else:
    g.poly([(50,42),(30,30),(14,28),(12,36),(30,46)],wc); g.ellipse((10,16,24,30),wc); g.px(14,22,EYE)
    g.line([(2,14),(14,12),(18,8)],(150,180,210),2); g.line([(0,22),(8,20)],(150,180,210),2)
  if big: g.rect(52,16,58,18,GOLD)
  return g
def stern(id):
  g=G(); t=fig_theme(id); big='large' in id
  wc={'steam-clockwork':(170,130,70),'skyborne-beast':(190,150,80),'long-horned-fish':(80,140,170),'fair-wind':(220,210,180),'gentle-wave':(90,150,200),'phantom':(190,200,230)}.get(t,(200,180,140))
  g.rect(28,2,34,40,WOODD)
  g.poly([(34,14),(56,18),(56,56),(34,60)],WOOD); g.line([(36,24),(54,24)],WOODD,1); g.line([(36,40),(54,42)],WOODD,1)
  if t=='steam-clockwork':
    g.ellipse((4,16,36,48),wc); g.ellipse((12,24,28,40),(110,85,50))
    for k in range(8): a=2*math.pi*k/8; g.line([(20,32),(20+16*math.cos(a),32+16*math.sin(a))],(90,70,40),2)
    g.ellipse((16,28,24,36),GOLD); g.rect(4,2,10,14,(90,90,100)); g.ellipse((0,0,10,6),(230,230,235))
  elif t=='skyborne-beast':
    g.poly([(30,30),(2,10),(8,28),(2,34),(10,44),(30,40)],lt(wc,.25)); g.line([(30,30),(2,10)],sh(wc,.7),1); g.line([(30,36),(4,34)],sh(wc,.7),1)
  elif t=='long-horned-fish':
    g.poly([(30,32),(8,14),(14,32),(8,52)],wc); g.line([(28,32),(12,20)],lt(wc,.35),1); g.line([(28,32),(12,44)],lt(wc,.35),1)
  elif t=='phantom':
    g.poly([(30,24),(6,20),(14,30),(4,40),(16,42),(30,44)],wc)
    for y in (28,36): g.px(14,y,(120,140,200))
  elif t=='gentle-wave':
    for k in range(3): g.line([(4,24+k*10),(12,20+k*10),(20,24+k*10),(28,20+k*10)],wc,3)
  else:
    for k in range(2): g.line([(4,22+k*14),(22,22+k*14),(26,18+k*14),(22,14+k*14)],(140,170,200),3)
  if big: g.rect(36,52,54,54,GOLD)
  return g
def teleport():
  g=G(); g.ellipse((8,8,56,56),GOLD); g.ellipse((12,12,52,52),(40,60,110)); g.ellipse((18,18,46,46),(90,160,220))
  g.poly([(32,14),(36,30),(32,50),(28,30)],WH); g.poly([(32,14),(36,30),(28,30)],RED)
  for k in range(12): a=2*math.pi*k/12; g.px(int(32+22*math.cos(a)),int(32+22*math.sin(a)),(200,230,255))
  return g
if __name__=="__main__":
  for line in open('ship_ids.txt',encoding='utf8'):
    id,sub,name=line.rstrip('\n').split('\t')
    f={'선박 이동 장치':lambda i:teleport(),'선수포':prow_cannon,'측면포':side_cannon,'선수상':figurehead,'선미 장치':stern}.get(sub,sail)
    f(id).save('ship/'+id)
