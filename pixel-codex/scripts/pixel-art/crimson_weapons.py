import os,sys,math
from px import G,sh,lt
WH=(250,250,244); DK=(34,38,48)
STEEL=(176,184,196); STEELd=(110,118,132); STEELl=(226,232,240)
WOOD=(130,84,48); WOODd=(86,54,30); LEA=(100,60,40); GOLD=(222,174,64); GOLDd=(150,104,34); IRON=(96,100,110)
O=(8,56); U=(1/math.sqrt(2),-1/math.sqrt(2)); V=(1/math.sqrt(2),1/math.sqrt(2))
def P(t,s): return (O[0]+U[0]*t+V[0]*s, O[1]+U[1]*t+V[1]*s)
def poly(g,pts,c): g.poly([P(t,s) for t,s in pts],c)
def ln(g,pts,c,w=1): g.line([P(t,s) for t,s in pts],c,w)
def blade(g,t0,t1,w,col,hi,lo,tip=6,curve=0):
  poly(g,[(t0,-w),(t1-tip,-w+curve),(t1,curve),(t1-tip,w+curve),(t0,w)],col)
  ln(g,[(t0,-w+1),(t1-tip,-w+1+curve)],hi); ln(g,[(t0+1,0),(t1-tip,curve)],lo)
def hilt(g,t0,grip,guard,gc=GOLD,gripc=LEA):
  poly(g,[(t0,-2),(t0+grip,-2),(t0+grip,2),(t0,2)],gripc)
  poly(g,[(t0+grip,-guard),(t0+grip+3,-guard),(t0+grip+3,guard),(t0+grip,guard)],gc)
  g.ellipse((P(t0-2,0)[0]-2,P(t0-2,0)[1]-2,P(t0-2,0)[0]+2,P(t0-2,0)[1]+2),gc)
def sword(g,c,a,two=False,curved=False,rapier=False,dagger=False):
  if dagger: hilt(g,14,10,6,GOLD); blade(g,27,58,4,c,lt(c,.4),sh(c,.65),8); return
  if rapier:
    hilt(g,4,12,5,GOLD); g.ellipse((P(17,0)[0]-6,P(17,0)[1]-6,P(17,0)[0]+6,P(17,0)[1]+6),None)
    ln(g,[(14,-6),(18,-7),(22,-5)],GOLD,2); blade(g,19,74,2,c,lt(c,.4),sh(c,.65),6); return
  if two: hilt(g,0,16,9,a); blade(g,19,74,5,c,lt(c,.4),sh(c,.65),9)
  else: hilt(g,4,12,8,a); blade(g,19,70,4,c,lt(c,.4),sh(c,.65),8,curve=-3 if curved else 0)
def spear(g,c,a,two=False):
  ln(g,[(-4,0),(56,0)],WOOD,3); ln(g,[(-4,-1),(56,-1)],lt(WOOD,.3))
  poly(g,[(54,-2),(56,-5),(72,0),(56,5),(54,2)],c); ln(g,[(56,-3),(70,0)],lt(c,.5))
  poly(g,[(50,-3),(54,-3),(54,3),(50,3)],a)
  if two: poly(g,[(4,-3),(8,-3),(8,3),(4,3)],a)
def mace(g,c,a,club=False):
  ln(g,[(-2,0),(44,0)],WOOD if club else LEA,3); 
  if club:
    g.ellipse((P(56,0)[0]-11,P(56,0)[1]-11,P(56,0)[0]+11,P(56,0)[1]+11),c)
    for k in range(5): ln(g,[(48+k*3,-9+k),(48+k*3,9-k)],sh(c,.6))
    return
  cx,cy=P(54,0); g.ellipse((cx-9,cy-9,cx+9,cy+9),c)
  for k in range(8):
    an=k*math.pi/4; g.poly([(cx+8*math.cos(an-0.3),cy+8*math.sin(an-0.3)),(cx+13*math.cos(an),cy+13*math.sin(an)),(cx+8*math.cos(an+0.3),cy+8*math.sin(an+0.3))],sh(c,.75))
  g.ellipse((cx-4,cy-4,cx+4,cy+4),a); g.ellipse((cx-7,cy-7,cx-3,cy-3),lt(c,.5))
def hammer(g,c,a):
  ln(g,[(-4,0),(50,0)],WOOD,3)
  poly(g,[(46,-14),(62,-14),(62,14),(46,14)],c); poly(g,[(46,-14),(62,-14),(62,-11),(46,-11)],lt(c,.4)); poly(g,[(46,11),(62,11),(62,14),(46,14)],sh(c,.6))
  poly(g,[(52,-6),(56,-6),(56,6),(52,6)],a)
def axe(g,c,a):
  ln(g,[(-4,0),(62,0)],WOOD,3)
  poly(g,[(44,1),(58,1),(64,16),(54,20),(40,14)],c); ln(g,[(56,4),(62,16)],lt(c,.5)); poly(g,[(44,-3),(56,-3),(52,-8)],c)
  poly(g,[(56,-2),(60,-2),(60,2),(56,2)],a)
def shield(g,c,a,deco=None):
  g.poly([(10,6),(54,6),(54,30),(32,60),(10,30)],sh(c,.6)); g.poly([(13,9),(51,9),(51,29),(32,55),(13,29)],c)
  g.rect(13,9,51,11,lt(c,.35)); g.poly([(29,9),(35,9),(35,50),(32,54),(29,50)],a)
  g.rect(13,24,51,28,a)
  if deco=='bell': g.ellipse((24,14,40,30),GOLD); g.rect(30,30,34,34,GOLDd)
  if deco=='fire': g.poly([(32,14),(42,30),(36,44),(28,44),(22,30)],(255,120,40)); g.poly([(32,24),(36,34),(32,40),(28,34)],(255,220,90))
  if deco=='rune':
    for (x,y) in [(20,16),(40,16),(32,36)]: g.rect(x-2,y-2,x+2,y+2,(110,200,255))
  if deco=='barrel': g.ellipse((24,30,40,46),IRON); g.ellipse((28,34,36,42),DK)
  if deco=='wind':
    for y in (16,34): g.line([(18,y),(30,y-3),(44,y)],WH,2)
def fan(g,c,a):
  pts=[(32,54)]+[(32+28*math.cos(an),54+28*math.sin(an)) for an in [-math.pi+0.25+k*(math.pi-0.5)/12 for k in range(13)]]
  g.poly(pts,c)
  for k in range(0,13,2):
    an=-math.pi+0.25+k*(math.pi-0.5)/12; g.line([(32,54),(32+27*math.cos(an),54+27*math.sin(an))],sh(c,.6))
  g.ellipse((14,38,50,70),None); g.poly([(32,54)]+[(32+16*math.cos(an),54+16*math.sin(an)) for an in [-math.pi+0.25+k*(math.pi-0.5)/12 for k in range(13)]],WOOD)
  for k in range(0,13,2):
    an=-math.pi+0.25+k*(math.pi-0.5)/12; g.line([(32,54),(32+16*math.cos(an),54+16*math.sin(an))],WOODd)
  g.ellipse((29,51,35,57),a)
  for (x,y) in [(20,36),(44,36),(32,30)]: g.rect(x,y,x+1,y+1,lt(c,.6))
def staff(g,c,a):
  ln(g,[(-4,0),(60,0)],WOOD,3); cx,cy=P(64,0)
  g.ellipse((cx-7,cy-9,cx+5,cy+5),c); g.ellipse((cx-3,cy-5,cx+1,cy+1),a); ln(g,[(56,-4),(52,-8)],c,2)
def bow(g,c,a):
  pts=[(14+40*math.sin(k/20*math.pi)*0,0) for k in range(21)]
  arc=[(10+k*2.2, 6+46*(1-((k-10)/10)**2)*0) for k in range(21)]
  g.line([(16,6),(30,10),(40,22),(42,32),(40,42),(30,54),(16,58)],c,3); g.line([(16,6),(16,58)],WH,1)
  g.rect(38,28,44,36,a); g.line([(8,32),(54,32)],WOODd); g.poly([(54,29),(60,32),(54,35)],STEEL); g.poly([(8,32),(4,28),(4,36)],(200,60,60))
def cannon(g,c,a,harpoon=False,shotgun=False):
  if shotgun:
    g.rect(14,26,60,30,IRON); g.rect(14,31,60,34,sh(IRON,.8)); g.poly([(4,30),(16,26),(24,30),(24,40),(10,48),(4,44)],WOOD); g.rect(28,34,34,40,c); return
  if harpoon:
    g.rect(10,28,48,34,c); g.poly([(4,32),(12,28),(18,32),(18,44),(8,48)],WOOD); g.line([(20,31),(56,31)],STEELl); g.poly([(54,26),(62,31),(54,36)],STEEL); g.rect(26,34,30,40,DK); return
  g.rect(14,20,54,40,c); g.rect(14,20,54,23,lt(c,.35)); g.ellipse((48,18,60,42),sh(c,.7)); g.ellipse((51,23,57,37),DK)
  g.rect(20,40,30,52,WOOD); g.rect(8,26,14,34,a); g.rect(28,24,34,36,a)
def knife(g,c,a): hilt(g,10,14,3,WOODd,WOOD); poly(g,[(27,-3),(58,-1),(62,2),(27,6)],c); ln(g,[(28,-2),(56,-1)],STEELl)
def pan(g,c,a):
  ln(g,[(0,0),(30,0)],WOOD,4); cx,cy=P(46,0); g.ellipse((cx-17,cy-17,cx+17,cy+17),IRON); g.ellipse((cx-13,cy-13,cx+13,cy+13),DK); g.ellipse((cx-10,cy-12,cx-4,cy-6),(80,84,96))
def lid(g,c,a,jar=False):
  g.ellipse((6,16,58,52),c); g.ellipse((10,20,54,48),lt(c,.3)); g.ellipse((14,22,40,36),lt(c,.55))
  g.rect(26,10,38,18,WOOD if not jar else (180,120,70)); g.rect(28,12,36,14,lt(WOOD,.3))
def ladle(g,c,a):
  ln(g,[(-2,0),(44,0)],STEEL,3); ln(g,[(-2,-1),(44,-1)],STEELl); cx,cy=P(54,0); g.ellipse((cx-10,cy-10,cx+10,cy+10),STEEL); g.ellipse((cx-7,cy-7,cx+7,cy+7),STEELd)
ELEM=[('lightning',(250,220,70)),('electro',(80,220,240)),('flame',(255,110,40)),('drake',(220,60,40)),('bismuth',(220,120,220)),('laser',(255,60,60)),('disruptor',(80,140,255)),
 ('propeller',(220,200,120)),('lumen',(255,140,200)),('void',(110,60,170)),('dark',(110,60,170)),('golden',(236,190,70)),('gold',(236,190,70)),('silver',(220,228,238)),('black',(60,60,72)),
 ('crow',(60,60,80)),('abyss',(140,70,200)),('verdict',(150,40,60)),('feral',(170,120,70)),('wailing',(70,130,170)),('tempest',(110,150,200)),('blackwave',(40,60,90)),('fang',(230,226,200)),
 ('veyrfin',(80,180,190)),('aeserion',(140,200,230)),('seahorse',(90,190,200)),('satyros',(150,110,60)),('beehive',(220,170,60)),('ringing',(200,150,80)),('gale',(80,190,180)),
 ('runewalker',(60,90,170)),('betrayal',(70,40,50)),('balgran',(80,100,140)),('shotgun',(110,110,120)),('spiral',(150,180,200)),('depth',(40,90,110)),('vengeance',(236,190,70)),('ambition',(200,80,40)),('might',(120,120,130)),('fated',(80,70,110)),('shadow',(80,70,110)),('grove',(90,130,60)),('guardian',(200,190,160)),('chain',(110,110,120)),('chieftain',(150,100,60)),('priest',(230,220,180)),('gatekeeper',(214,190,120)),('vanguard',(236,190,70)),('lord',(160,60,180)),('soul',(120,200,255)),('witch',(180,40,60)),('air',(170,200,220)),('fatum',(120,90,60)),('dewhaven',(110,110,120)),('kuku',(240,160,40))]
def kind(i,sub):
  for k,f in [('kitchen-knife','knife'),('frying-pan-lid','lid'),('jar-lid','jarlid'),('frying-pan','pan'),('ladle','ladle'),('shield','shield'),('rapier','rapier'),('dagger','dagger'),
    ('witch-fan','fan'),('staff','staff'),('bow','bow'),('harpoon','harpoon'),('shotgun','shotgunw'),('blaster','cannon'),('greataxe','axe'),('greathammer','hammer'),('warhammer','hammer'),
    ('club','club'),('mace','mace'),('horn','mace'),('thorn','mace'),('spear','spear'),('vanguard','spear2'),('curved','curved'),('longsword','long'),('darkbringer','long'),('verdict','long'),('feral','long'),('crow-whisperer','long')]:
    if k in i: return f
  return {'창':'spear','양손 창':'spear2','둔기':'mace','한손 둔기':'mace','대형 망치':'hammer','양손 대검':'long','대검':'long','곡도':'curved','레이피어':'rapier','단검':'dagger','방패':'shield','대형 도끼':'axe'}.get(sub,'sword')
os.chdir('cw')
for line in open(sys.argv[1]):
  i,sub=line.rstrip('\n').split('\t')
  k=kind(i,sub)
  acc=next((v for kk,v in ELEM if kk in i),(150,40,50))
  metal=STEEL
  for kk in ('golden','gold-','vengeance','vanguard'):
    if kk in i: metal=(236,190,70)
  if 'black' in i or 'void' in i or 'dark' in i: metal=(80,80,96)
  if 'lumen' in i: metal=(255,170,210)
  if 'bismuth' in i: metal=(200,150,220)
  g=G()
  {'sword':lambda:sword(g,metal,acc),'long':lambda:sword(g,metal,acc,two=True),'curved':lambda:sword(g,metal,acc,curved=True),'rapier':lambda:sword(g,metal,acc,rapier=True),
   'dagger':lambda:sword(g,metal,acc,dagger=True),'spear':lambda:spear(g,metal,acc),'spear2':lambda:spear(g,metal,acc,True),'mace':lambda:mace(g,metal if metal!=STEEL else IRON,acc),
   'club':lambda:mace(g,acc,acc,True),'hammer':lambda:hammer(g,IRON if metal==STEEL else metal,acc),'axe':lambda:axe(g,metal,acc),
   'shield':lambda:shield(g,acc,GOLD,{'ringing':'bell','drake':'fire','runewalker':'rune','shotgun':'barrel','gale':'wind'}.get(next((d for d in('ringing','drake','runewalker','shotgun','gale') if d in i),''),None)),
   'fan':lambda:fan(g,acc,GOLD),'staff':lambda:staff(g,acc,WH),'bow':lambda:bow(g,WOOD,acc),'harpoon':lambda:cannon(g,IRON,acc,harpoon=True),'shotgunw':lambda:cannon(g,acc,GOLD,shotgun=True),
   'cannon':lambda:cannon(g,acc,GOLD),'knife':lambda:knife(g,STEEL,acc),'pan':lambda:pan(g,IRON,acc),'lid':lambda:lid(g,STEEL,acc),'jarlid':lambda:lid(g,(190,130,80),acc,True),'ladle':lambda:ladle(g,STEEL,acc)}[k]()
  if 'propeller' in i:
    cx,cy=P(52,0); g.line([(cx-8,cy-8),(cx+8,cy+8)],(200,200,210),3)
  if 'kuku' in i:
    cx,cy=P(44,0); g.rect(int(cx)-3,int(cy)-3,int(cx)+3,int(cy)+3,(240,160,40))
  g.save(i)
