import math
from px import G
MD=(52,58,70); MM=(96,106,122); ML=(160,170,184); MH=(222,228,236)
GD=(150,104,34); GL=(222,174,64); SC=(20,26,36)
def base(acc,acc_d):
  g=G()
  g.poly([(15,11),(57,11),(51,19),(9,19)],ML)
  g.line([(16,12),(55,12)],MH)
  g.rect(9,19,51,48,MM)
  g.poly([(51,19),(57,11),(57,41),(51,48)],MD)
  g.rect(9,19,51,21,GL); g.rect(9,46,51,48,MD)
  g.line([(51,19),(57,11)],GD,1)
  for x in range(13,48,5): g.rect(x,49,x+2,52,GL); g.rect(x+2,49,x+2,52,GD)
  g.rect(13,25,46,43,SC)
  g.rect(13,24,46,24,MD); g.rect(13,44,46,44,ML)
  g.rect(10,23,11,45,ML)
  # LED on side
  g.rect(53,22,54,25,acc); g.rect(53,26,54,27,acc_d)
  # screws
  for (x,y) in [(10,22),(10,46)]: g.px(x,y,MD)
  return g
def firecracker():
  A,D,Y=(240,120,40),(170,60,30),(255,220,90)
  g=base(A,D); cx,cy=29,34
  for k in range(8):
    a=k*math.pi/4; r=9 if k%2==0 else 6
    g.line([(cx,cy),(cx+r*math.cos(a)*1.4,cy+r*math.sin(a))],A if k%2 else Y,2)
  g.ellipse((cx-4,cy-4,cx+4,cy+4),A); g.ellipse((cx-2,cy-2,cx+2,cy+2),Y)
  g.px(17,28,Y);g.px(42,40,A);g.px(41,28,D);g.px(18,41,D)
  return g
def hackatomy():
  A,D,L=(60,220,220),(26,120,140),(190,255,250)
  g=base(A,D); cx,cy=29,34
  g.rect(cx-9,cy-6,cx+9,cy+6,D); g.rect(cx-8,cy-5,cx+8,cy+5,SC)
  g.rect(cx-1,cy-9,cx+1,cy+9,A); g.rect(cx-13,cy-1,cx+13,cy+1,A)
  g.rect(cx-2,cy-2,cx+2,cy+2,L)
  for (x,y) in [(cx-13,cy-1),(cx+12,cy-1),(cx-1,cy-9),(cx-1,cy+8)]: g.rect(x,y,x+1,y+1,L)
  g.rect(16,27,18,27,D); g.rect(40,41,43,41,D)
  return g
def severance():
  A,D,L=(226,48,60),(130,20,34),(255,170,170)
  g=base(A,D)
  # blade
  g.poly([(21,40),(40,27),(43,26),(42,29),(23,42)],ML)
  g.line([(22,40),(41,27)],MH)
  g.line([(23,42),(42,29)],MD)
  # guard and hilt
  g.line([(17,36),(23,44)],GL,2)
  g.line([(15,45),(20,41)],A,2)
  # red slash marks
  g.line([(27,30),(33,27)],A); g.line([(32,42),(39,38)],A); g.line([(36,41),(41,38)],D)
  return g
def wallpuncher():
  A,D,L=(70,150,255),(30,70,170),(200,230,255)
  g=base(A,D)
  for ox in (17,27):
    g.poly([(ox,27),(ox+5,27),(ox+11,34),(ox+5,41),(ox,41),(ox+6,34)],A)
    g.line([(ox+1,28),(ox+6,33)],L)
  g.rect(16,42,44,42,D); g.rect(16,42,34,42,L)
  return g
def disjunctor():
  A,D,L=(170,90,240),(90,40,150),(235,205,255)
  g=base(A,D)
  g.poly([(35,25),(23,36),(30,36),(24,44),(38,32),(31,32),(37,25)],A)
  g.line([(35,26),(27,34)],L)
  g.line([(21,37),(40,31)],SC,1)
  g.px(41,28,L);g.px(19,41,A);g.px(17,29,D);g.px(42,40,A);g.px(39,42,D)
  return g
for name,f in [('cyber-iconic-mod-firecracker',firecracker),('cyber-iconic-mod-hackatomy',hackatomy),('cyber-iconic-mod-severance',severance),('cyber-iconic-mod-wallpuncher',wallpuncher),('cyber-iconic-mod-disjunctor',disjunctor)]:
  f().save(name)
