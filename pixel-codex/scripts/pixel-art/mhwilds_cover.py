# 몬스터 헌터 와일즈 표지용 오리지널 도트 장면(160x90 격자, 10배 확대). 공식 아트를 복제하지 않습니다.
import random, sys
from PIL import Image, ImageDraw
W,H=160,90
im=Image.new('RGB',(W,H)); d=ImageDraw.Draw(im)
sky=[(40,30,44),(66,44,52),(104,62,58),(150,88,62),(196,124,70),(232,168,92)]
for y in range(56):
    d.line([(0,y),(W,y)],fill=sky[min(5,y*6//56)])
d.ellipse((112,34,132,54),fill=(250,214,140)); d.ellipse((115,37,129,51),fill=(255,236,180))
random.seed(7)
for _ in range(40):
    x,y=random.randrange(W),random.randrange(22); im.putpixel((x,y),(200,170,190))
d.rectangle((0,50,W,H),fill=(92,58,56))
# 먼 바위 산
far=(92,58,56)
for x in range(W):
    h=44+int(6*abs(((x*7)%37)-18)/18)
    if 20<x<60: h-=int(10-abs(x-40)/2)
    d.line([(x,h),(x,56)],fill=far)
# 번개
bolt=[(30,4),(26,14),(31,15),(24,28),(34,13),(29,12),(33,4)]
d.line(bolt[:4],fill=(255,240,140),width=1)
# 모래 언덕
dunes=[(186,120,70),(160,98,58),(128,76,46)]
for i,c in enumerate(dunes):
    base=56+i*10
    for x in range(W):
        y=base+int(5*__import__('math').sin((x+i*23)/14.0))
        d.line([(x,y),(x,H)],fill=c)
# 하늘을 나는 비룡 실루엣(오리지널)
S=(34,22,28)
wy=[(62,26),(72,22),(80,24),(86,20),(96,16),(90,24),(98,26),(88,28),(80,30),(72,30)]
d.polygon(wy,fill=S)
d.polygon([(74,24),(64,12),(78,20)],fill=S); d.polygon([(82,24),(100,8),(86,22)],fill=S)
d.line([(62,26),(52,30),(46,29)],fill=S,width=2)
# 헌터와 탈것(새 모양) 실루엣
H2=(30,20,20)
d.ellipse((35,62,53,73),fill=H2)            # 몸통
d.line([(50,66),(56,58),(58,58)],fill=H2,width=2)  # 목
d.polygon([(58,57),(62,58),(58,60)],fill=H2)       # 부리
d.line([(40,71),(38,79)],fill=H2,width=2); d.line([(48,71),(50,79)],fill=H2,width=2)
d.polygon([(36,66),(28,62),(36,69)],fill=H2)       # 꼬리
d.rectangle((42,58,45,64),fill=H2); d.rectangle((42,55,45,57),fill=H2)  # 헌터
d.line([(46,58),(54,48)],fill=(70,60,60),width=1)  # 무기
d.polygon([(41,58),(34,62),(41,61)],fill=(140,40,36)) # 망토
# 등불 깃발
d.line([(120,60),(120,72)],fill=H2); d.rectangle((121,60,126,63),fill=(196,64,52))
im=im.resize((W*10,H*10),Image.NEAREST)
im.save(sys.argv[1])
