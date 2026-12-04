import sys,math,zlib
sys.path.insert(0,'.')
from px import G,sh,lt
BLK=(40,36,44); WH=(245,242,235); GOLD=(232,190,82); EYE=(25,22,30); PAPER=(240,225,185); PAPERD=(200,175,130); RED=(190,45,45)
def sym(g,k,cx,cy,c=(90,60,40)):
  r=7
  if k=='map': g.rect(cx-8,cy-6,cx+8,cy+6,(220,200,150)); g.line([(cx-6,cy+3),(cx-2,cy-2),(cx+2,cy+2),(cx+6,cy-4)],RED,1); g.px(cx+6,cy-4,RED)
  elif k=='sun': g.ellipse((cx-4,cy-4,cx+4,cy+4),GOLD); [g.line([(cx+6*math.cos(a),cy+6*math.sin(a)),(cx+9*math.cos(a),cy+9*math.sin(a))],GOLD,1) for a in [i*math.pi/4 for i in range(8)]]
  elif k=='moon': g.ellipse((cx-7,cy-7,cx+7,cy+7),(60,60,110)); g.ellipse((cx-5,cy-7,cx+9,cy+5),PAPER)
  elif k=='eye': g.ellipse((cx-8,cy-4,cx+8,cy+4),WH); g.ellipse((cx-3,cy-3,cx+3,cy+3),(80,60,140)); g.px(cx,cy,EYE)
  elif k=='witch': g.poly([(cx-9,cy+5),(cx+9,cy+5),(cx+2,cy+2),(cx+4,cy-9),(cx-3,cy+2)],(90,50,120))
  elif k=='sand': [g.line([(cx-8,cy+d),(cx+4,cy+d),(cx+6,cy+d-3)],(200,160,90),2) for d in (-5,0,5)]
  elif k=='grave': g.ellipse((cx-6,cy-8,cx+6,cy+2),(150,150,155)); g.rect(cx-6,cy-3,cx+6,cy+7,(150,150,155)); g.rect(cx-1,cy-6,cx+1,cy+1,(90,90,95)); g.rect(cx-3,cy-4,cx+3,cy-3,(90,90,95))
  elif k=='child': g.ellipse((cx-3,cy-8,cx+3,cy-2),(230,190,160)); g.poly([(cx-5,cy+8),(cx-3,cy-2),(cx+3,cy-2),(cx+5,cy+8)],(80,120,180))
  elif k=='calf': g.ellipse((cx-7,cy-2,cx+7,cy+5),(170,120,80)); g.ellipse((cx-10,cy-5,cx-4,cy+1),(170,120,80)); [g.rect(x,cy+4,x+1,cy+8,(120,80,50)) for x in (cx-5,cx-2,cx+3,cx+5)]
  elif k=='dark': g.ellipse((cx-8,cy-8,cx+8,cy+8),(50,40,70)); g.ellipse((cx-3,cy-3,cx+3,cy+3),(150,90,220))
  elif k=='book': g.rect(cx-8,cy-6,cx+8,cy+6,(120,60,50)); g.rect(cx-6,cy-5,cx+6,cy+5,PAPER); g.rect(cx,cy-6,cx,cy+6,(120,60,50))
  elif k=='mug': g.rect(cx-6,cy-6,cx+4,cy+7,(170,120,70)); g.rect(cx+4,cy-3,cx+7,cy+3,(170,120,70)); g.rect(cx-6,cy-8,cx+4,cy-5,WH)
  elif k=='fire': g.poly([(cx,cy-9),(cx+7,cy+2),(cx+4,cy+8),(cx-4,cy+8),(cx-7,cy+2)],(240,120,40)); g.poly([(cx,cy-2),(cx+3,cy+4),(cx,cy+8),(cx-3,cy+4)],(250,220,90))
  elif k=='crown': g.poly([(cx-8,cy+5),(cx-8,cy-5),(cx-4,cy),(cx,cy-7),(cx+4,cy),(cx+8,cy-5),(cx+8,cy+5)],GOLD)
  elif k=='mask': g.ellipse((cx-9,cy-5,cx+9,cy+5),(30,30,40)); g.ellipse((cx-6,cy-2,cx-2,cy+1),PAPER); g.ellipse((cx+2,cy-2,cx+6,cy+1),PAPER)
  elif k=='letter': g.rect(cx-8,cy-5,cx+8,cy+6,WH); g.line([(cx-8,cy-5),(cx,cy+1),(cx+8,cy-5)],PAPERD,1); g.ellipse((cx-2,cy-1,cx+2,cy+3),RED)
  elif k=='gear':
    for a in range(8): t=a*math.pi/4; g.rect(int(cx+7*math.cos(t))-2,int(cy+7*math.sin(t))-2,int(cx+7*math.cos(t))+2,int(cy+7*math.sin(t))+2,(130,130,140))
    g.ellipse((cx-6,cy-6,cx+6,cy+6),(130,130,140)); g.ellipse((cx-2,cy-2,cx+2,cy+2),PAPER)
  elif k=='door': g.rect(cx-6,cy-8,cx+6,cy+8,(120,80,50)); g.line([(cx-3,cy-8),(cx+2,cy+8)],PAPER,1); g.px(cx+3,cy,GOLD)
  elif k=='wave': [g.line([(cx-9,cy+d),(cx-5,cy+d-3),(cx-1,cy+d),(cx+3,cy+d-3),(cx+7,cy+d)],(50,110,180),2) for d in (-3,4)]
  elif k=='island': g.ellipse((cx-9,cy+1,cx+9,cy+8),(210,180,120)); g.line([(cx,cy+3),(cx+1,cy-6)],(120,80,50),1); g.poly([(cx+1,cy-6),(cx-6,cy-3),(cx+8,cy-3)],(70,150,70)); g.rect(cx-9,cy+6,cx+9,cy+8,(60,120,180))
  elif k=='ship': g.poly([(cx-9,cy+2),(cx+9,cy+2),(cx+6,cy+7),(cx-6,cy+7)],(130,85,50)); g.line([(cx,cy+2),(cx,cy-9)],(90,60,40),1); g.poly([(cx+1,cy-8),(cx+8,cy),(cx+1,cy)],WH)
  elif k=='skull': g.ellipse((cx-6,cy-7,cx+6,cy+3),WH); g.rect(cx-3,cy+2,cx+3,cy+6,WH); g.rect(cx-4,cy-3,cx-2,cy-1,BLK); g.rect(cx+2,cy-3,cx+4,cy-1,BLK)
  elif k=='gem': g.poly([(cx,cy-8),(cx+7,cy-2),(cx,cy+8),(cx-7,cy-2)],(120,200,220)); g.poly([(cx,cy-8),(cx+7,cy-2),(cx,cy-2)],(190,240,250))
  elif k=='shrine': g.rect(cx-8,cy-6,cx+8,cy-4,(150,140,130)); [g.rect(x,cy-4,x+2,cy+7,(190,180,165)) for x in (cx-7,cx-1,cx+5)]; g.poly([(cx-9,cy-6),(cx,cy-10),(cx+9,cy-6)],(150,140,130))
  elif k=='bowl': g.ellipse((cx-9,cy-3,cx+9,cy+7),(170,110,70)); g.rect(cx-9,cy-3,cx+9,cy+1,(170,110,70)); g.ellipse((cx-8,cy-5,cx+8,cy+1),(240,200,120)); [g.line([(x,cy-6),(x+1,cy-10)],(200,200,210),1) for x in (cx-3,cx+3)]
  elif k=='saw': g.ellipse((cx-8,cy-8,cx+8,cy+8),(180,185,195)); g.ellipse((cx-3,cy-3,cx+3,cy+3),(120,80,50)); [g.px(int(cx+9*math.cos(a)),int(cy+9*math.sin(a)),(180,185,195)) for a in [i*math.pi/6 for i in range(12)]]
  elif k=='shield': g.poly([(cx-7,cy-7),(cx+7,cy-7),(cx+7,cy+1),(cx,cy+8),(cx-7,cy+1)],(170,50,50)); g.rect(cx-1,cy-6,cx+1,cy+6,GOLD)
  elif k=='flower': [g.ellipse((cx+5*math.cos(a)-3,cy+5*math.sin(a)-3,cx+5*math.cos(a)+3,cy+5*math.sin(a)+3),(230,110,150)) for a in [i*2*math.pi/5 for i in range(5)]]; g.ellipse((cx-2,cy-2,cx+2,cy+2),GOLD)
  elif k=='heart': g.ellipse((cx-8,cy-7,cx,cy+1),RED); g.ellipse((cx,cy-7,cx+8,cy+1),RED); g.poly([(cx-8,cy-2),(cx+8,cy-2),(cx,cy+8)],RED)
  elif k=='sign': g.rect(cx-1,cy-8,cx+1,cy+8,(120,80,50)); g.poly([(cx-8,cy-7),(cx+6,cy-7),(cx+9,cy-4),(cx+6,cy-1),(cx-8,cy-1)],(170,120,70))
  elif k=='peace': g.poly([(cx-8,cy+2),(cx-2,cy-6),(cx+8,cy-2),(cx,cy+2),(cx+4,cy+6)],WH); g.line([(cx-10,cy+5),(cx-4,cy+2)],(80,150,70),1)
  elif k=='light': g.poly([(cx-3,cy-8),(cx+3,cy-8),(cx+5,cy+2),(cx-5,cy+2)],(250,230,140)); g.rect(cx-3,cy+2,cx+3,cy+6,(130,130,140))
  else:
    g.poly([(cx,cy-9),(cx+3,cy-3),(cx+9,cy),(cx+3,cy+3),(cx,cy+9),(cx-3,cy+3),(cx-9,cy),(cx-3,cy-3)],GOLD)
QK=[('respite','mug'),('familiar','child'),('teachings','light'),('rumors','mug'),('witches','witch'),('sandstorm','sand'),('buried','grave'),('lost-child','child'),('calf','calf'),
 ('village-darkness','dark'),('distorted','eye'),('veil','dark'),('mapmaker','map'),('reclaimed','crown'),('upheaval','fire'),('countess','crown'),('judgment','fire'),('schemes','mask'),
 ('wavering','mask'),('shadow','eye'),('summons','letter'),('politician','crown'),('new-path','sign'),('scholastone','book'),('workshop','gear'),('faltering','gear'),('fractured-door','door'),
 ('fateful','heart'),('scattered','gear'),('twisted','eye'),('engineer','gear'),('unidentified','skull'),('horizon','sun'),('wind-blows','wave'),('beyond-waves','ship'),('unfamiliar-lands','map'),
 ('winding-island','island'),('signpost','sign'),('guardian-peace','shield'),('cornerstone','shield'),('stilled-saw','saw'),('saw-again','saw'),('garden','flower'),('flicker','fire'),('vow-ash','fire'),
 ('harbor','ship'),('seaborne','island'),('seized-pirates','skull'),('stolen-relic','gem'),('ancient-shrine','shrine'),('catastrophe','dark'),('stilled-sea','wave'),('rich-flavors','bowl'),
 ('inspiration','bowl'),('better-tomorrow','sun'),('ronnie','mug'),('food-heart','heart'),('couldnt-leave','heart'),
 ('charter','map'),('dawn-politician','crown'),('forger','gear'),('over-horizon','sun'),('deep-sea','wave'),('tycoon','gem'),('trial-by-flower','flower')]
SEAL={'kliff':(50,90,160),'damiane':(170,40,50),'oongka':(220,120,40),'wider':(110,110,120),'shield':(110,110,120),'vitality':(110,110,120),'garden':(110,110,120),'memory':(110,110,120),'remote':(30,130,140),'mistbound':(90,80,140),'ocean':(70,140,70)}
def symkey(id): return next((s for k,s in QK if k in id),'star')
def quest(id):
  g=G(); seal=next((c for k,c in SEAL.items() if '-'+k+'-' in id),(150,50,50))
  g.rect(12,10,52,56,PAPER); g.ellipse((8,6,18,16),PAPERD); g.rect(8,6,56,12,PAPERD); g.ellipse((46,6,58,16),PAPERD)
  g.ellipse((8,50,18,60),PAPERD); g.rect(8,52,56,58,PAPERD); g.ellipse((46,50,58,60),PAPERD)
  for y in (40,44): g.line([(18,y),(46,y)],PAPERD,1)
  sym(g,symkey(id),32,26)
  g.ellipse((40,40,52,52),seal); g.ellipse((43,43,49,49),lt(seal,.3)); g.poly([(42,50),(40,58),(45,54)],seal); g.poly([(50,50),(52,58),(47,54)],seal)
  return g
def story(id):
  g=G(); c={'beyond':(50,90,160),'ashes':(170,40,50),'forged':(220,120,40)}; cc=next((v for k,v in c.items() if k in id),(100,100,100))
  g.rect(14,6,50,58,cc); g.rect(14,6,18,58,sh(cc,.7)); g.rect(48,8,52,56,PAPER); g.rect(22,12,44,16,GOLD); g.rect(22,48,44,50,GOLD)
  sym(g,{'beyond':'map','ashes':'fire','forged':'gear'}.get(next((k for k in c if k in id),''),'star'),33,32); return g
def achievement(id):
  g=G(); g.poly([(22,4),(30,4),(34,24),(26,24)],(60,100,170)); g.poly([(34,4),(42,4),(38,24),(30,24)],(170,50,50))
  g.ellipse((12,20,52,60),GOLD); g.ellipse((16,24,48,56),(200,150,60)); g.ellipse((19,27,45,53),PAPER)
  sym(g,symkey(id),32,40); return g
def contract(id):
  g=G(); typ=id.split('supply-contract-')[1].split('-')[0] if 'supply' in id else 'bank'
  h=zlib.crc32(id.encode()); seal=[(170,40,50),(50,90,160),(60,130,70),(150,100,40),(110,60,140),(40,120,130)][h%6]
  if typ=='bank':
    g.rect(10,24,54,58,(110,110,120)); g.rect(10,24,54,30,(140,140,150)); g.rect(14,32,50,54,(90,90,100)); g.ellipse((27,37,37,47),GOLD); g.rect(31,40,33,44,BLK)
    g.poly([(20,22),(24,4),(46,8),(42,26)],PAPER); g.line([(26,10),(42,12)],PAPERD,1); g.line([(25,15),(41,17)],PAPERD,1)
    if 'bond' in id: g.ellipse((34,16,42,24),RED)
    return g
  g.rect(10,8,50,58,PAPER); g.poly([(50,8),(56,14),(50,14)],PAPERD); g.rect(50,14,56,58,PAPER)
  for y in (12,16,20): g.line([(14,y),(46,y)],PAPERD,1)
  for y in (50,54): g.line([(14,y),(36,y)],PAPERD,1)
  cx,cy=30,35
  if typ=='equipment': g.line([(20,44),(38,26)],(180,185,195),3); g.rect(18,40,24,44,(120,80,50)); g.poly([(30,28),(42,28),(42,38),(36,44),(30,38)],(170,50,50))
  elif typ=='food': g.ellipse((18,28,42,44),(210,150,80)); [g.line([(x,30),(x+3,36)],(170,110,60),1) for x in (22,28,34)]
  elif typ=='furniture': g.rect(20,26,24,46,(140,95,55)); g.rect(20,36,38,39,(140,95,55)); g.rect(35,36,38,46,(140,95,55)); g.rect(20,26,24,30,(170,120,70))
  elif typ=='outfit': g.poly([(20,28),(26,26),(30,30),(34,26),(40,28),(44,34),(39,36),(39,46),(21,46),(21,36),(16,34)],(80,120,170))
  elif typ=='provisions': g.rect(18,28,42,46,(170,120,70)); g.line([(18,28),(42,46)],(120,80,50),1); g.line([(42,28),(18,46)],(120,80,50),1); g.rect(18,28,42,29,(120,80,50))
  elif typ=='seed': g.poly([(20,32),(24,26),(36,26),(40,32),(42,46),(18,46)],(200,170,120)); g.rect(24,26,36,28,(150,110,70)); [g.ellipse((x,36,x+3,40),(120,90,40)) for x in (24,30,34)]; g.line([(30,26),(30,18)],(80,150,60),1); g.poly([(30,20),(36,16),(32,22)],(80,150,60))
  g.ellipse((40,44,52,56),seal); g.ellipse((43,47,49,53),lt(seal,.3))
  return g
if __name__=="__main__":
  for line in open('q_ids.txt',encoding='utf8'):
    id,sub,name,cat=line.split('\t')[:4]
    if cat=='crimson-dlc-stories': g=story(id)
    elif cat=='crimson-dlc-achievements': g=achievement(id)
    elif cat=='crimson-supply-contracts': g=contract(id)
    else: g=quest(id)
    g.save('q/'+id)
