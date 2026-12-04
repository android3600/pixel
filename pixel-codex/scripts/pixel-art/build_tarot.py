import os
from tarot import *
MAJ=[('fool',0,'mag',fool),('magician',1,'pur',magician),('high-priestess',2,'blu',priestess),('empress',3,'grn',empress),
('emperor',4,'red',emperor),('hierophant',5,'org',hierophant),('lovers',6,'mag',lovers),('chariot',7,'cyan',chariot),
('strength',8,'org',strength),('hermit',9,'blu',hermit),('wheel',10,'pur',wheel),('justice',11,'cyan',justice),
('hanged-man',12,'grn',hanged),('death',13,'pur',death),('temperance',14,'cyan',temperance),('devil',15,'red',devil),
('tower',16,'org',tower),('star',17,'blu',star),('moon',18,'pur',moon),('sun',19,'yel',sun),('judgement',20,'red',judgement),('world',21,'grn',world)]
os.chdir('tarot')
for slug,n,h,f in MAJ: card(roman(n),h,f).save('cyber-tarot-major-'+slug)
SH={'cups':'blu','pentacles':'grn','wands':'org','swords':'cyan'}
for s in SH: card('K',SH[s],courtcard('king',s)).save('cyber-tarot-king-'+s)
for r,L in [('queen','Q'),('knight','N'),('page','P')]:
  for s in SH: card(L,SH[s],courtcard(r,s)).save(f'cyber-tarot-minor-{r}-{s}')
