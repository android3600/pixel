import math
from PIL import Image
OUT=(29,26,34); RD=(110,18,32); RM=(178,34,46); RL=(226,66,70); RH=(255,168,150)
MD=(64,70,82); MM=(132,142,156); ML=(206,214,224); MH=(250,250,252); YL=(244,196,64)
N=64; g=[[None]*N for _ in range(N)]
# red nose ball
cx,cy,r=31,38,21
for y in range(N):
  for x in range(N):
    dx,dy=x+.5-cx,y+.5-cy
    if dx*dx+dy*dy<=r*r:
      nz=math.sqrt(max(0,1-(dx*dx+dy*dy)/r/r))
      l=(-dx*.55-dy*.65)/r+nz*.6
      g[y][x]=RD if l<.1 else RM if l<.55 else RL
# specular blob
for (x,y) in [(22,25),(23,25),(24,25),(20,26),(21,26),(22,26),(23,26),(24,26),(19,27),(20,27),(21,27),(22,27),(19,28),(20,28),(18,29),(19,29),(18,30)]: g[y][x]=RH
for (x,y) in [(18,31),(18,32)]: g[y][x]=RL
# rim light bottom-right
for y in range(N):
  for x in range(N):
    dx,dy=x+.5-cx,y+.5-cy;d=math.hypot(dx,dy)
    if r-2.2<d<=r and dx>4 and dy>4: g[y][x]=RM
def rect(x0,y0,x1,y1,c):
  for y in range(y0,y1+1):
    for x in range(x0,x1+1): g[y][x]=c
# fuze cap on top (slightly right)
rect(30,13,41,18,MM); rect(30,13,41,13,ML); rect(30,18,41,18,MD); rect(31,14,33,17,ML); rect(39,14,41,17,MD)
rect(28,19,43,20,MD); rect(29,19,42,19,MM)
rect(33,9,38,12,MM); rect(33,9,38,9,ML); rect(37,10,38,12,MD); rect(34,10,34,11,MH)
# lever (spoon) running down right side
for i,(x,y) in enumerate([(42,14),(43,14),(44,15),(45,16),(46,17),(47,18),(48,19),(48,20),(49,21),(49,22),(50,23),(50,24),(51,25),(51,26),(51,27),(51,28)]):
  g[y][x]=ML; g[y+1][x]=MM; g[y+2][x]=MM; g[y+3][x]=MD
  g[y][x+1]=MM; g[y+1][x+1]=MD
# pin ring left of cap
ring=[]
rcx,rcy,rr=22,12,6
for y in range(N):
  for x in range(N):
    d=math.hypot(x+.5-rcx,y+.5-rcy)
    if rr-3.0<=d<=rr: g[y][x]=ML if (x+y<rcx+rcy-1) else MM
rect(27,13,30,15,MM); rect(27,13,30,13,ML)
# outline
out=Image.new('RGBA',(N,N),(0,0,0,0));O=out.load()
for y in range(N):
  for x in range(N):
    if g[y][x] is None: continue
    edge=any(not(0<=x+a<N and 0<=y+b<N) or g[y+b][x+a] is None for a,b in((1,0),(-1,0),(0,1),(0,-1)))
    inner_hole = False
    O[x,y]=(OUT if edge else g[y][x])+(255,)
bb=out.getbbox();print(bb,len({O[x,y] for x in range(N) for y in range(N) if O[x,y][3]}),'colors')
out.save('ozobs-nose-64.png'); out.resize((256,256),Image.NEAREST).save('ozobs-nose-256.png')
