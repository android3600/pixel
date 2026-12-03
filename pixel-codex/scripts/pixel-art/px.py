from PIL import Image, ImageDraw
OUT=(29,26,34)
class G:
  def __init__(s,n=64): s.n=n; s.g=[[None]*n for _ in range(n)]
  def px(s,x,y,c):
    if 0<=x<s.n and 0<=y<s.n: s.g[y][x]=c
  def rect(s,x0,y0,x1,y1,c):
    for y in range(y0,y1+1):
      for x in range(x0,x1+1): s.px(x,y,c)
  def poly(s,pts,c):
    m=Image.new('1',(s.n,s.n),0); ImageDraw.Draw(m).polygon(pts,fill=1); M=m.load()
    for y in range(s.n):
      for x in range(s.n):
        if M[x,y]: s.g[y][x]=c
  def line(s,pts,c,w=1):
    m=Image.new('1',(s.n,s.n),0); ImageDraw.Draw(m).line(pts,fill=1,width=w); M=m.load()
    for y in range(s.n):
      for x in range(s.n):
        if M[x,y]: s.g[y][x]=c
  def ellipse(s,box,c):
    m=Image.new('1',(s.n,s.n),0); ImageDraw.Draw(m).ellipse(box,fill=1); M=m.load()
    for y in range(s.n):
      for x in range(s.n):
        if M[x,y]: s.g[y][x]=c
  def save(s,name,outline=OUT):
    n=s.n; im=Image.new('RGBA',(n,n),(0,0,0,0)); O=im.load()
    for y in range(n):
      for x in range(n):
        c=s.g[y][x]
        if c is None: continue
        edge=any(not(0<=x+a<n and 0<=y+b<n) or s.g[y+b][x+a] is None for a,b in((1,0),(-1,0),(0,1),(0,-1)))
        O[x,y]=(outline if edge else c)+(255,)
    im.save(name+'-64.png'); im.resize((256,256),Image.NEAREST).save(name+'-256.png')
    cols={O[x,y] for x in range(n) for y in range(n) if O[x,y][3]}
    print(name,im.getbbox(),len(cols),'colors'); return im
def sh(c,f): return tuple(max(0,min(255,int(v*f))) for v in c)
def lt(c,f): return tuple(min(255,int(v+(255-v)*f)) for v in c)
