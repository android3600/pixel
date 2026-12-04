from px import G
GL=(30,40,56); GLH=(90,120,150); TY=(24,24,30); RIM=(140,148,160); RIMD=(80,86,98)
TL=(255,236,150); RL=(230,50,60)
def car(name,top,top_l,top_d,low,low_d,stripe,extra=None):
  g=G()
  body=[(2,38),(3,35),(8,33),(22,31),(31,25),(43,25),(52,30),(60,30),(61,32),(61,42),(2,42)]
  g.poly(body,top)
  g.rect(2,37,61,42,low)
  g.rect(2,41,61,42,low_d)
  g.rect(3,36,61,36,stripe)
  # hood/roof highlight
  g.line([(4,35),(8,34),(22,32)],top_l); g.line([(31,26),(43,26)],top_l); g.line([(52,31),(59,31)],top_l)
  # glass
  g.poly([(24,31),(31,27),(42,27),(48,31)],GL)
  g.line([(27,30),(31,28)],GLH); g.rect(36,27,37,31,top_d)
  # door line, vents
  g.line([(36,32),(36,40)],top_d); g.rect(45,33,50,33,top_d); g.rect(45,35,50,35,top_d)
  # spoiler
  g.rect(54,27,61,28,top_d); g.rect(57,28,58,29,top_d)
  # lights
  g.rect(2,36,5,36,TL); g.rect(59,33,61,34,RL)
  # wheels
  for cx in (13,50):
    g.ellipse((cx-7,35,cx+7,49),None)
    g.ellipse((cx-6,37,cx+6,49),TY)
    g.ellipse((cx-3,40,cx+3,46),RIM)
    g.rect(cx-1,42,cx+1,44,RIMD)
  if extra: extra(g)
  return g.save(name)
# Road Scar: faded rust + primer grey, rust patch
def scar(g):
  for (x,y) in [(12,34),(13,34),(40,33),(41,34),(56,32),(27,39),(28,39)]: g.px(x,y,(120,60,36))
car('cyber-car-paint-road-scar',(184,104,64),(214,150,108),(120,64,40),(112,112,108),(76,76,74),(70,64,60),scar)
car('cyber-car-paint-dazzling-encore',(232,232,236),(255,255,255),(170,170,182),(232,232,236),(170,170,182),(214,170,60))
def warn(g):
  for x in range(4,60,4): g.px(x,36,(30,30,30)); g.px(x+1,36,(30,30,30))
car('cyber-car-paint-tactical-warning',(70,78,64),(110,120,98),(44,50,40),(42,44,46),(28,30,32),(240,200,40),warn)
car('cyber-car-paint-short-fuse-neon',(240,70,160),(255,150,210),(160,30,110),(40,210,230),(20,130,160),(255,240,90))
