import sys
sys.path.insert(0,'.')
from px import G,sh,lt
WH=(245,242,235); CORK=(170,120,70); GLASS=(210,225,230)
BASE={'red':(205,40,45),'violet':(140,70,200),'purple':(150,50,140),'blue':(40,70,190),'sky-blue':(90,170,230),'teal':(30,150,150),'green':(50,150,60),'spring-green':(140,210,70),'yellow':(240,205,40),'orange':(240,130,30)}
GREY={'pure-white':(250,250,250),'bright-grey':(215,215,218),'silver-grey':(190,195,205),'cloud-grey':(175,178,185),'medium-grey':(150,150,155),'grey':(128,128,132),'shadow-grey':(100,100,108),'deep-grey':(80,80,86),'dark-grey':(62,62,68),'black':(36,34,40)}
def shade(c,n):
  return [lt(c,.35),lt(c,.12),c,sh(c,.72),sh(c,.5)][n-1]
def bottle(c):
  g=G()
  g.ellipse((12,22,52,62),GLASS); g.rect(26,10,38,26,GLASS)
  g.ellipse((15,32,49,60),c); g.rect(17,40,47,46,c)
  for y in range(32,40):
    for x in range(64):
      if g.g[y][x]==c: g.g[y][x]=GLASS
  g.rect(16,39,48,40,lt(c,.3))
  g.rect(25,4,39,12,CORK); g.rect(25,4,39,5,lt(CORK,.3))
  g.ellipse((18,26,24,36),WH); g.rect(20,44,22,52,lt(c,.4))
  g.poly([(52,14),(55,8),(58,14),(55,18)],c)
  return g
if __name__=="__main__":
  for line in open('dye_ids.txt',encoding='utf8'):
    id=line.split('\t')[0]; k=id.split('dye-')[1]
    if k in GREY: c=GREY[k]
    else: fam,n=k.rsplit('-',1); c=shade(BASE[fam],int(n))
    bottle(c).save('dye/'+id)
