import os,sys,hashlib
from px import G,sh,lt
GL=(30,40,56); GLH=(90,120,150); TY=(24,24,30); RIM=(150,156,168); RIMd=(80,86,98); HL=(255,236,150); TL=(230,50,60)
PAL=[(200,40,45),(40,80,170),(230,230,234),(40,40,46),(200,170,50),(70,120,70),(230,120,40),(120,60,150),(150,156,166),(60,150,170),(120,80,50),(180,60,120),(90,100,60),(240,200,60)]
BODY={ # body poly, window poly, wheels (cx,r), lights (front,rear)
'super':([(2,40),(3,37),(9,35),(22,33),(31,27),(43,27),(52,31),(61,32),(62,34),(62,44),(2,44)],[(24,33),(31,29),(42,29),(48,33)],[(13,6),(51,6)],(38,35)),
'muscle':([(2,39),(2,34),(16,32),(24,32),(30,25),(44,25),(50,31),(62,31),(62,44),(2,44)],[(26,32),(31,27),(43,27),(47,31)],[(13,6),(51,6)],(34,33)),
'sport':([(3,40),(4,35),(14,33),(22,32),(30,24),(42,24),(54,32),(61,35),(61,44),(3,44)],[(24,32),(31,26),(41,26),(48,31)],[(14,6),(50,6)],(36,34)),
'sedan':([(2,39),(2,34),(14,32),(20,31),(26,24),(44,24),(50,31),(62,32),(62,44),(2,44)],[(22,31),(27,26),(43,26),(47,31)],[(13,6),(51,6)],(34,33)),
'compact':([(4,40),(4,34),(14,32),(20,31),(26,23),(46,23),(52,31),(60,32),(60,44),(4,44)],[(22,31),(27,25),(45,25),(49,31)],[(15,6),(49,6)],(36,33)),
'micro':([(10,42),(10,32),(16,30),(22,18),(46,18),(52,30),(54,32),(54,44),(10,44)],[(20,30),(24,20),(44,20),(48,30)],[(19,6),(46,6)],(34,32)),
'pickup':([(2,40),(2,30),(14,28),(20,28),(24,18),(38,18),(40,28),(62,28),(62,44),(2,44)],[(22,28),(26,20),(36,20),(37,28)],[(13,7),(51,7)],(30,30)),
'suv':([(2,40),(2,30),(12,28),(18,27),(24,16),(56,16),(60,26),(62,28),(62,44),(2,44)],[(20,27),(26,18),(54,18),(56,26)],[(14,7),(50,7)],(38,30)),
'van':([(2,42),(2,26),(8,14),(62,14),(62,44),(2,44)],[(4,26),(9,16),(18,16),(18,26)],[(14,6),(50,6)],(24,28)),
'truck':([(2,44),(2,14),(6,8),(22,8),(24,14),(24,22),(62,22),(62,44)],[(4,20),(7,11),(20,11),(20,20)],[(12,6),(52,6)],(30,26)),
}
def car(tpl,col,name):
  g=G(); body,win,wheels,dl=BODY[tpl]
  hi,lo=lt(col,.35),sh(col,.6)
  g.poly(body,col)
  ys=[p[1] for p in body]; top=min(ys)
  g.rect(2,40,62,44,lo)
  g.line([body[1],body[2]],hi) if tpl not in('van','truck') else g.rect(8,top+1,(20 if tpl=='truck' else 60),top+1,hi)
  g.poly(win,GL); g.line([win[0],win[1]],GLH)
  g.line([(dl[0],dl[1]),(dl[0],41)],lo)
  g.rect(3,36,5,37,HL); g.rect(60,34,62,36,TL)
  if tpl=='pickup': g.rect(42,28,61,29,lo)
  for cx,r in wheels:
    g.ellipse((cx-r-1,44-r-1,cx+r+1,44+r+3),None)
    g.ellipse((cx-r,44-r+1,cx+r,44+r+1),TY); g.ellipse((cx-r//2,44-r//2+1,cx+r//2,44+r//2+1),RIM); g.rect(cx-1,44,cx+1,46,RIMd)
  return g.save(name)
def bike(col,name,cruiser=False):
  g=G(); hi,lo=lt(col,.35),sh(col,.6)
  for cx in (14,50):
    g.ellipse((cx-10,30,cx+10,50),TY); g.ellipse((cx-6,34,cx+6,46),RIM); g.ellipse((cx-3,37,cx+3,43),RIMd)
  if cruiser:
    g.poly([(16,34),(24,24),(40,24),(48,30),(46,36),(24,38)],col); g.rect(26,34,40,40,Md if False else (90,96,108))
    g.line([(14,40),(20,22),(16,16)],(150,156,168),2); g.rect(38,20,48,23,DKS)
  else:
    g.poly([(10,30),(18,20),(30,22),(36,28),(52,26),(56,32),(48,38),(24,38)],col)
    g.line([(18,21),(30,23)],hi); g.poly([(10,30),(14,24),(18,26)],GL)
    g.rect(28,30,40,40,(90,96,108)); g.line([(14,40),(18,28)],(150,156,168),2); g.line([(50,40),(44,32)],(150,156,168),2)
    g.rect(38,22,50,25,DKS)
  g.rect(8,28,10,30,HL); g.rect(55,30,57,31,TL)
  return g.save(name)
DKS=(30,30,36)
def tpl_for(i):
  if any(k in i for k in('nazare','yaiba','kusanagi','muramasa','seminaru','malina','tuned-arch')): return 'bike'
  if 'apollo' in i: return 'cruiser'
  for keys,t in [(('caliburn','aerondight','turbo-r','quadra-vtech','r7','shion','outlaw'),'super'),
    (('type66','javelina','hoon','cthulhu','bulitt','jen-rowley','alvarado','thrax'),'muscle'),(('porsche',),'sport'),
    (('maimai',),'micro'),(('quartz',),'compact'),(('colby-c125',),'sedan'),(('mackinaw','colby'),'pickup'),
    (('supron','merrimac','hellhound','riptide'),'suv'),(('columbus',),'van'),(('tanishi',),'truck')]:
    if any(k in i for k in keys): return t
  return 'sedan'
FIX={'cyber-vehicle-delamain-no21':(40,40,46),'cyber-autofixer-hellhound':(90,100,60),'cyber-vehicle-colby-barghest':(176,150,104),'cyber-vehicle-jackie-nazare':(200,40,45),'cyber-vehicle-jackie-tuned-arch':(200,40,45)}
os.chdir('veh')
out=[]
for line in open(sys.argv[1]):
  i=line.strip()
  if not i: continue
  col=FIX.get(i) or PAL[int(hashlib.md5(i.encode()).hexdigest(),16)%len(PAL)]
  t=tpl_for(i); out.append((i,t))
  if t in('bike','cruiser'): bike(col,i,t=='cruiser')
  else: car(t,col,i)
import collections; print(collections.Counter(t for _,t in out), file=sys.stderr)
