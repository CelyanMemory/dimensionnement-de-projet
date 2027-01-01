// Catalogue gainables : [marque, gamme, référence, froid kW, chaud kW, débit max m³/h, pression max Pa, hauteur mm, vérifié 1/0, système]
// null = valeur non trouvée sur la fiche ; vérifié 1 = valeurs affichées lues sur un document fabricant ou distributeur
const G=[];
const add=(b,g,rows,sys='mono')=>rows.forEach(r=>G.push({b,g,r:r[0],kf:r[1],kc:r[2],q:r[3],pa:r[4],h:r[5],ok:r[6],sys}));
add('Mitsubishi Electric','SEZ-M extra-plat',[['SEZ-M25DA2',2.5,2.9,540,50,200,1],['SEZ-M35DA2',3.5,4.2,660,50,200,1],['SEZ-M50DA2',5,6.4,900,50,200,1],['SEZ-M60DA2',6,null,1080,50,200,1]]);
add('Mitsubishi Electric','PEAD-M moyenne pression',[['PEAD-M35JA',3.6,null,840,150,250,1],['PEAD-M50JA',5,null,1020,150,250,1],['PEAD-M60JA',6.1,null,1260,150,250,1],['PEAD-M71JA',7.1,null,1500,150,250,1],['PEAD-M100JA3',10,11.2,1920,150,250,1],['PEAD-M125JA3',12.1,null,2220,150,250,0],['PEAD-M140JA2',13.4,null,2400,150,250,0]]);
add('Mitsubishi Electric','PEA-M haute pression',[['PEA-M200',19,null,null,250,null,1],['PEA-M250',22,null,null,250,null,1]]);
const pf=[[20,2.2,510],[25,2.8,510],[32,3.6,630],[40,4.5,840],[50,5.6,1020],[63,7.1,1140],[71,8,1260],[80,9,1260],[100,11.2,1920],[125,14,2220],[140,16,null]];
add('Mitsubishi Electric','PEFY-M (DRV City Multi)',pf.map(x=>['PEFY-M'+x[0]+'VMA',x[1],null,x[2],150,250,1]),'drv');
add('Daikin','FDXM extra-plat',[['FDXM25F9',2.4,null,522,40,200,0],['FDXM35F9',3.4,null,522,40,200,0],['FDXM50F9',5,null,948,40,200,0],['FDXM60F9',6,null,960,40,200,0]]);
const fb=[[35,3.4,900],[50,5,900],[60,5.7,1080],[71,6.8,1080],[100,9.5,1740],[125,12.1,2040],[140,13.4,2040]];
add('Daikin','FBA moyenne pression',fb.map(x=>['FBA'+x[0]+'A9',x[1],null,x[2],150,245,0]));
add('Daikin','ADEA moyenne pression',fb.slice(0,6).map(x=>['ADEA'+x[0]+'A',x[1],null,x[2],150,245,0]));
add('Daikin','FDA haute pression',[['FDA125A',12.1,null,null,200,300,0],['FDA200A',19,null,null,250,470,0],['FDA250A',22,null,null,250,470,0]]);
add('Daikin','FXSA (VRV)',[[15,1.7,1.9,522],[20,2.2,2.5,540],[25,2.8,3.2,540],[32,3.6,4,570],[40,4.5,5,900],[50,5.6,6.3,912],[63,7.1,8,1260],[80,9,10,null],[100,11.2,12.5,1920],[125,14,16,2160],[140,16,18,null]].map(x=>['FXSA'+x[0]+'A',x[1],x[2],x[3],150,245,1]),'drv');
add('Daikin','FXMA haute pression (VRV)',[[50,5.6,6.3,200,300],[63,7.1,8,200,300],[80,9,10,200,300],[100,11.2,12.5,200,300],[125,14,16,200,300],[200,22.4,25,270,470],[250,28,31.5,270,470]].map(x=>['FXMA'+x[0]+'A',x[1],x[2],null,x[3],x[4],1]),'drv');
add('Atlantic Fujitsu','Compact Confort',[['ARXG 9 KLLA',2.5,3.2,600,90,198,1],['ARXG 12 KLLA',3.5,4.1,650,90,198,1],['ARXG 14 KLLA',4.3,5,800,90,198,1],['ARXG 18 KLLA',5.2,null,940,90,198,1]]);
add('Atlantic Fujitsu','Confort',[['ARXG 22 KMLB',6,null,null,150,270,0],['ARXG 24 KMLA',6.8,null,null,150,270,0],['ARXG 30 KMLA',8.5,null,null,150,270,0],['ARXG 36 KMLA',9.5,null,null,150,270,0]]);
add('Atlantic Fujitsu','Confort Plus',[[12,3.5,200,1],[14,4.3,200,1],[18,5.2,null,1],[22,6,null,1],[24,6.8,null,0],[30,8.5,null,1],[36,9.4,null,1],[45,12.1,null,1],[54,13.4,null,1]].map(x=>['ARXG '+x[0]+' KHTAP',x[1],null,null,x[2],null,x[3]]));
add('Atlantic Fujitsu','Confort haute pression',[['ARXG 45 KHTB',12.1,null,null,null,400,1],['ARXG 54 KHTB',13.4,null,null,null,400,1],['Taille 72',19,null,null,null,null,0],['Taille 90',22,null,null,null,null,0]]);
add('Toshiba','Gainable compact BTP',[['RAV-HM561BTP-E',5,5.3,800,150,275,1],['RAV-HM801BTP-E',6.7,7.7,1200,150,275,1],['RAV-HM901BTP-E',8,9,1700,150,275,1],['RAV-HM1101BTP-E',9.5,11.2,2100,150,275,1],['RAV-HM1401BTP-E',12.1,13,2100,150,275,1],['RAV-HM1601BTP-E',14,16,2100,150,275,1]]);
add('Panasonic','PACi NX adaptatif PF3',[['S-3650PF3E (3,6 kW)',3.6,4,null,150,250,1],['S-3650PF3E (5,0 kW)',5,null,null,150,250,0],['S-6071PF3E (6,0 kW)',5.7,null,1260,150,250,1],['S-6071PF3E (7,1 kW)',7.1,null,null,150,250,0],['S-1014PF3E (10 kW)',10,null,null,150,250,0],['S-1014PF3E (12,5 kW)',12.5,null,null,150,250,0],['S-1014PF3E (14 kW)',14,null,null,150,250,0]]);
add('Hitachi','Gainable R32',[['RAD-18QPE',1.8,null,null,null,null,1],['RAD-25RPE',2.5,3.5,510,70,235,1],['RAD-35RPE',3.5,4.8,510,70,235,1],['RAD-50RPE',5,6,1140,150,270,1],['RAD-60RPE',6,7,1140,150,270,1],['RAD-70PPD',7,8,1020,150,270,1]]);
add('Hitachi','Primairy',[['RPIL-3.0UFE1NH',7.1,null,null,null,null,0],['RPIH-3.5UFE1NH',8.5,null,null,120,null,0],['RPIH-4.0UFE1NH',10.1,10.5,null,120,null,1],['RPIH-5.0UFE1NH',12.5,null,null,120,350,1],['RPIH-6.0UFE1NH',14,null,null,120,null,0],['RPIH-6.5UFE1NH',16,null,null,120,null,0]]);
add('LG','Basse pression CL',[['CL09F.N50',2.5,null,690,null,null,0],['CL12F.N50',3.4,null,690,null,null,0],['CL18F.N60',5,null,900,null,null,0],['CL24F.N30',6.8,null,1200,null,null,0]]);
add('LG','Haute pression CM / UM',[['CM18F.N10',5,null,990,147,null,1],['CM24F.N10',6.8,null,1080,147,null,1],['UM30F.N10',7.8,null,1320,147,null,1],['UM36F.N20',9.5,null,null,147,null,1],['UM42F.N20',12,null,null,147,null,1],['UM48F.N30',13.4,null,null,147,null,1],['UM60F.N30',14.6,null,null,147,null,1]]);
add('Samsung','Slim',[['AC026RNLDKG',2.6,null,540,39,199,0],['AC035RNLDKG',3.5,null,570,39,199,0],['AC052RNLDKG',5,null,810,39,199,0],['AC071RNLDKG',6.8,null,1140,39,199,0]]);
add('Samsung','MSP moyenne pression',[['AC035RNMDKG',3.5,4,624,147,250,1],['AC052RNMDKG',5,6,870,147,250,1],['AC071RNMDKG',6.8,8,1020,147,250,1],['AC100RNMDKG',10,11.2,1680,147,250,1],['AC120RNMDKG',12,13.2,1980,147,300,1],['AC140RNMDKG',13.4,15.5,1980,147,300,1]]);
add('Mitsubishi Heavy (Yack)','FDUM basse / moyenne pression',[[40,4,4.5,null],[50,5,5.4,null],[60,5.6,6.7,1200],[71,7.1,8,1440],[100,10,11.2,2160],[125,12.5,14,2340],[140,14,null,2880]].map(x=>['FDUM'+x[0]+'VH',x[1],x[2],x[3],100,280,1]));
add('Mitsubishi Heavy (Yack)','FDU haute pression',[[71,7.1],[100,10],[125,12.5],[140,14],[200,19],[250,24]].map(x=>['FDU'+x[0]+(x[0]<200?'VH':''),x[1],null,null,200,null,0]));
add('Bosch','Climate 5000',[['CL5000MS18-2DCT',5.3,null,null,100,null,1],['CL5000SCI24-2DCT',7,null,null,160,null,1],['CL5000SCI30-2DCT',8.8,null,null,160,null,1],['CL5000SCI36-2DCT',10.6,null,null,160,null,1],['CL5000SCI42-2DCT',12.3,null,null,160,null,1],['CL5000SCI48-2DCT',14,null,null,160,null,1]]);
const real=(b,g,l,pa)=>add(b,g,l.map(x=>[x[0],x[1],null,null,pa||null,null,0]));
real('Haier','Smart Power',[['AD35S2SM3FA',3.5],['AD50S2SM3FA',5],['AD71S2SM3FA',7.1],['AD105S2SM3FA',10.5],['AD125S2SM3FA',12.5],['AD140S2SM3FA',14]]);
real('Haier','Basse pression',[['AD35S2SS1FA',3.5],['AD50S2SS1FA',5],['AD71S2SS1FA',7.1]],40);
real('Airwell','DDMX moyenne pression',[['DDMX-22-N',2.2],['DDMX-35-N',3.5],['DDMX-50-N',5],['DDMX-70-N',7],['DDMX-090-N',9],['DDMX-100-N',10],['DDMX-140-N',14],['DDMX-175-N',17.5]],160);
real('Gree','U-Match',[['UMCDT12',3.5],['UMCDT18',5],['UMCDT24',7],['UMCDT30',8.5],['UMCDT36',10],['UMCDT42',12],['UMCDT48',14],['UMCDT60',16]]);
real('Carrier','42QSS',[['42QSS09D8S',2.6],['42QSS012D8S',3.5],['42QSS018D8S',5.3],['42QSS024D8S',7],['42QSS030D8S',8.8],['42QSS036D8S',10.5],['42QSS042D8S',12.3],['42QSS048D8S',14],['42QSS060D8S',16]]);
real('Heiwa','HP2GIS',[['HP2GIS-35-V1',3.5],['HP2GIS-50-V1',5],['HP2GIS-71-V1',7.1],['HP2GIS-85-V1',8.5],['HP2GIS-100-V1',10],['HP2GIS-125-V1',12.5],['HP2GIS-140-V1',14],['HP2GIS-160-V1',16]]);
real('Hisense','ADT / AUD',[['ADT26UX4RBL8',2.6],['ADT35UX4RBL8',3.5],['ADT52UX4RCL8',5.2],['ADT71UX4RCL8',7.1],['AUD90UX4RDH5',9],['AUD105UX4REH8',10.5],['AUD125UX4REH8',12.5],['AUD140UX4REH8',14],['AUD175UX4REH8',17.5]]);
real('Midea','MTJ',[['MTJ-09HWFNX',2.6],['MTJ-12HWFNX',3.5],['MTJ-18HWFNX',5.3],['MTJ-24HWFNX',7]]);
add('Midea','A6 extra-plat et moyenne pression',[['MTIU-09HNX',2.63,2.93,600,60,200,1],['MTIU-12HNX',3.52,3.81,600,60,200,1],['MTIU-18HNX',5.28,5.57,870,100,210,1],['MTI-24HNX',7.03,7.62,1229,160,249,1],['MTJ-30HWFNX',8.8,null,null,160,null,0],['MTJ-36HWFNX',10.5,null,null,160,null,0],['MTJ-42HWFNX',12.5,null,null,160,null,0],['MTJ-48HWFNX',14,null,null,160,null,0],['MTI-55HWFNX',16,null,null,160,null,0]]);
add('Thermor','Nagano basse pression',[['IG25BP-NG',2.5,null,null,null,null,0],['IG35BP-NG',3.5,null,null,null,null,0],['IG50BP-NG',5,null,null,null,null,0]]);
add('Thermor','Nagano moyenne pression',[['IG35MP-NG',3.5,null,null,null,null,0],['IG50MP-NG',5,null,null,null,null,1],['IG71MP-NG',7.1,null,null,null,null,1],['IG95MP-NG',9.5,null,null,null,null,1],['IG125MP-NG',12.5,null,null,null,null,1]]);
const std=[[35,3.5],[50,5.3],[70,7],[90,8.8],[105,10.5],[140,14],[160,16]];
[['Kaysun','Gainable'],['Ciat','Gainable'],['General','Gainable'],['Panasonic','Autres tailles']].filter(x=>x[0]!=='Panasonic').forEach(([b,g,p])=>add(b,g,std.map(x=>['Taille '+x[0],x[1],null,null,p||null,null,0])));
// Marques citées par Airzone comme compatibles Easyzone (page fabricant)
const AZ=['Atlantic Fujitsu','Bosch','Carrier','Ciat','Daikin','General','Gree','Haier','Heiwa','Hitachi','Kaysun','LG','Midea','Mitsubishi Electric','Mitsubishi Heavy (Yack)','Panasonic','Samsung','Toshiba'];
// Muraux : marque, puis gammes [nom, tailles, lu sur documentation 1/0, options]. Tailles : « 25 » ou « 35:3.3 » si la puissance froid (kW) n'est pas taille / 10 ; « m » = multisplit seulement, « s » = monosplit seulement.
// Références : « unité intérieure/groupe monosplit », # = taille, ## = taille sur deux chiffres ; « 50 60:… » = pour ces tailles. * = kit monosplit seulement, + = multisplit seulement. Rien = référence non trouvée.
// solo = gamme qui a ses propres groupes multisplit. Options : d = gamme proposée par défaut, mono = gamme réservée au monosplit d'après la documentation lue.
const M=[];
const mur=(b,l)=>l.forEach(([g,t,ok,o='',ref=''])=>M.push([b,g,t.split(' ').map(x=>{const m=/[ms]$/.exec(x)?.[0]||'',[n,k]=x.replace(/[ms]$/,'').split(':');return[n,k?+k:n/10,m]}),ok,o,ref]));
mur('Daikin',[['Sensira','20 25 35:3.3 42 50 60 71',1,'','FTXF#E/RXF#E;50 60 71:FTXF#D/RXF#D'],['Comfora','20 25 35 50 60 71',0,'','20 25 35:FTXP#N9/'],['Perfera','20 25 35:3.4 42 50 60 71',0,'d','FTXM#A/;60 71:FTXM#R/'],['Stylish','20 25 35:3.4 42 50',0,'','FTXA#CW/RXA#A'],['Emura','20 25 35:3.4 42 50',0,'','FTXJ#AW/'],['Ururu Sarara','25 35 50',0,'','FTXZ#N/RXZ#N']]);
mur('Mitsubishi Electric',[['MSZ-HR Essentiel','25 35:3.4 42 50 60:6.1 71',1,'','MSZ-HR#VF/MUZ-HR#VF'],['MSZ-AY Compact','15 20 25 35 42 50',0,'d','MSZ-AY#VGK2/'],['MSZ-AP','60:6.1 71',0],['MSZ-EF Design','18m 25 35 42 50',0,'','MSZ-EF#VGK/'],['MSZ-LN Design Premium','18m 25 35 50 60:6.1',1,'','MSZ-LN#VG2W/'],['MSZ-RW','25 35 50',0,'','MSZ-RW#VG/MUZ-RW#VGHZ']]);
mur('Atlantic Fujitsu',[['Takao M1 Initiale','7:2 9:2.5 12:3.4 14:4.2 18:5.2 24:7',0,'','7 9 12:ASYG # KPCE.UI/'],['Takao M2 Confort','7:2 9:2.5 12:3.4 14:4.2 18:5.2 24:7.1 30:8 36:9.4',1,'d','7:ASYG 7 KMCC.UI (réf. 873194)/AOYG 7 KMCC.UE (réf. 872104);9:ASYG 9 KMCC.UI (réf. 873195)/AOYG 9 KMCC.UE (réf. 872105);12:ASYG 12 KMCC.UI (réf. 873196)/AOYG 12 KMCC.UE (réf. 872106);14:ASYG 14 KMCC.UI (réf. 873197)/AOYG 14 KMCC.UE (réf. 872107);18:ASYG 18 KMTB.UI (réf. 873230)/AOYG 18 KMT.UE (réf. 872093);24:ASYG 24 KMTB.UI (réf. 873232)/AOYG 24 KMT.UE (réf. 872094);30:ASYG 30 KMT.UI (réf. 873188)/AOYG 30 KMT.UE (réf. 872102);36:ASYG 36 KMT.UI (réf. 873189)/AOYG 36 KMT.UE (réf. 872103)'],['Takao Line Confort Plus','7:2 9:2.5 12:3.4 14:4.2',1,'','ASYG # KETEW.UI/AOYG # KET.UE'],['Takao M3 Confort Plus','7:2 9:2.5 12:3.4 14:4.2',1,'','ASYG # KGTE.UI/AOYG # KGC.UE'],['Zenkeo (Atlantic)','7:2.1 9:2.6 12:3.5 18:5.2',1,'solo']]);
mur('Toshiba',[['Yukai','5:1.5 7:2 10:2.5 13:3.3 16:4.2 18:5s 24:6.5s',1,'','RAS-B##E2KVG-E/RAS-##E2AVG-E;18 24:RAS-#E2KVG-E/RAS-#E2AVG-E'],['Naka','5:1.5 7:2 10:2.5 13:3.3 16:4.2 18:5 24:6.5',1,'','RAS-B##B2KVG-E/RAS-##B2AVG-E'],['Shorai Edge','7:2 10:2.5 13:3.5 16:4.6 18:5 22:6.1 24:7',1,'d','RAS-B##G3KVSG-E/RAS-##J2AVSG-E'],['Haori','10:2.5 13:3.5 16:4.6',1,'','RAS-B#N4KVRG-E/RAS-#J2AVSG-E1'],['Daiseikai 10','10:2.5 13:3.5 18:5',1,'','RAS-B#S4KVPG-E/RAS-#S4AVPG-E']]);
mur('Panasonic',[['BZ','25 35:3.3 50 60',1,'mono','CS-BZ#CKE/'],['TZ ultra-compact','16m 20 25 35 42 50 71',1,'','CS-TZ#CKEW/;16:CS-MTZ16CKE/'],['Etherea','16m 20 25 35 42 50',1,'d','CS-Z#CKEW/;16:CS-MZ16CKE/']]);
mur('Hitachi',[['airHome 200','20 25:2.4 35:3.2 50:4.6',1,'mono','RAK-CJ#PHAE/'],['airHome 400','15m 18:2 25 35 50 60 70:7.1',1,'d','RAK-DJ#RHAE/;15:RAK-DJ15QHAE/'],['airHome 600','15m 18:2 25 35 42 50 60 70',0,'','RAK-VJ#RHAE/;15:RAK-VJ15QHAE/'],['airHome 800','18m 25 35 50',1,'','RAK-XJ#QHAE/']]);
mur('LG',[['Standard','9:2.5 12:3.5 18:5 24:6.6',1,'d','S##EQ.NSJ/;18 24:S#EQ.NSK/'],['Dualcool Deluxe','9:2.5 12:3.5 18:5 24:6.6',1,'','DC##RK.NSJ/;18 24:DC#RK.NSK/'],['Artcool Mirror','9:2.5 12:3.5 18:5',0,'','9:AC09BK.NSJ/;18:AC18BH/'],['Artcool Gallery','9:2.5',0,'','A09FT/']]);
mur('Samsung',[['Cebu S2','7:2m 9:2.5 12:3.5 18:5 24:6.5',1,'','AR50F##C1AHNEU/'],['WindFree Comfort S2','7:2m 9:2.5 12:3.5 18:5 24:6.5',1,'d','AR60F##C1AWNEU/'],['WindFree Avant S2','7:2 9:2.5 12:3.5 18:5 24:6.5',1,'','AR70F##C1AWNEU/'],['WindFree Elite S2','7:2m 9:2.5 12:3.5',1,'','AR70F##CAAWNEU/']]);
mur('Mitsubishi Heavy (Yack)',[['SRK-ZSP Smart','25 35:3.2 50',0,'','SRK#ZSP-W/SRC#ZSP-W'],['SRK-ZS Premium','20 25 35 50',0,'d','SRK#ZS-WF/SRC#ZS-W'],['SRK-ZSX Diamond','20 25 35 50 60:6.1',0,'','SRK#ZSX-WF/SRC#ZSX-W;50:SRK50ZSX-WF/SRC50ZSX-W2'],['SRK-ZR grandes tailles','63 71 80',0,'','SRK#ZR-W/SRC#ZR-W']]);
mur('Thermor',[['Niseko','15m 20 26 35 42 52:5',1,'','IM#-NS/E1U#L-NS;15:Compact 1 500 W/;20:IM20-NS (réf. 873 871)/E1U20L-NS (réf. 872 170);26:IM26-NS (réf. 873 872)/E1U26L-NS (réf. 872 171);35:IM35-NS (réf. 873 873)/E1U35L-NS (réf. 872 172);52:IM52-NS (réf. 873 874)/E1U52L-NS (réf. 872 173)'],['Nagano Murale Pure','15m 20 26 35 42 52 70',1,'d','15:IM15V2-NG (réf. 873 861)/;20:IM20V2-NG (réf. 873 862)/E1U20LV2-NG (réf. 872 184);26:IM26V2-NG (réf. 873 863)/E1U26LV2-NG (réf. 872 185);35:IM35V2-NG (réf. 873 864)/E1U35LV2-NG (réf. 872 186);42:IM42V2-NG (réf. 873 865)/E1U42L-NG (réf. 872 953);52:IM52V2-NG (réf. 873 866)/E1U52L-NG (réf. 872 934);70:IM70V2-NG (réf. 873 867)/E1U70LV2-NG (réf. 872 178)']]);
mur('Bosch',[['Climate 3000i','26 35 53 70',1,'mono','*kit CL3000i-Set # WE/'],['Climate 6000i','26 35 53 70',1,'d','*kit CL6001i-Set # WE/'],['Climate 7000i','20 26 35 41 53',1],['Climate 8000i','25 35',0]]);
mur('Haier',[['Revive Plus','25 35 50 68',0,'','25:AS25RBAHRA-3/;35:AS35RBAHRA-4/;50:AS50RCBHRA-4/;68:AS68DAHRA-4/'],['Pearl Premium','20m 25 35 50 71',0,'','20:AS20PBAHRA/;25:AS25PBHRA-PRE/;35:AS35PBPHRA-PRE/;50:AS50PDPHRA-PRE/;71:AS71PEPHRA-PRE/'],['Flexis Plus','20m 25:2.6 35 42 50:5.2 71:7',1,'d','AS#S2SF1FA-MW3/'],['Serene','25:2.6 35:3.2 50:5.3 71',1,'','25:AS25SBBHRA-MW/;35:AS35SBBHRA-MW/;50:AS50SDBHRA-MW/;71:AS71SEPHRA-MW/'],['Expert','20m 25:2.8 35 42 50 71:6.2',0,'','AS#XCAHRA-MW/'],['Pearl Nordic','25 35 50',0],['Expert Nordic','25 35',0,'','AS#XCHHRA-NR/1U#KEHFRA-NR']]);
mur('Airwell',[['Aura HDLE','22 25 35:3.2 50:4.6 70:6.2',1,'','HDLE-0#N-09M25/YDAE-0#R-09M25'],['Harmonia HDMB','25:2.64 35:3.52 50:5.28 70:7.03',0,'d']]);
mur('Midea',[['Xtreme Save','26:2.64 35:3.52 52:5.27 71:7.03',0],['Breezeless E','20:2.05 26:2.63 35:3.52 52:5.27 71:7.04',1,'d','20:*kit 20(07)N8, code 13950472/;26:*kit 26(09)N8, code 13950385/;35:*kit 35(12)N8, code 13950386/;52:*kit 52(18)N8, code 13950409/;71:*kit 71(24)N8, code 13950453/']]);
mur('Gree',[['Lomo','7:2m 9:2.6 12:3.5 18:5.1 24:6.7',1,'d','7:+FM LOMO 7, code 3NGR4000/;9:+FM LOMO 9, code 3NGR4001/;12:+FM LOMO 12, code 3NGR4002/;18:+FM LOMO 18, code 3NGR4003/;24:+FM LOMO 24, code 3NGR4016/'],['Pular','9:2.5 12:3.2 18:4.6 24:6.2',1,'','9:*kit Pular 9, code 3NGR0735/;12:*kit Pular 12, code 3NGR0740/;18:*kit Pular 18, code 3NGR0460/;24:*kit Pular 24, code 3NGR0465/'],['Fair','9:2.7 12:3.5 18:5.2 24:7.1',1,'','9:*kit Fair 9, code 3NGR0510/;12:*kit Fair 12, code 3NGR0515/;18:*kit Fair 18, code 3NGR0520/;24:*kit Fair 24, code 3NGR0525/'],['Clivia','9:2.7 12:3.5 18:5.3 24:7.1',1,'','9:*kit Clivia 9, code 3NGR0545/;12:*kit Clivia 12, code 3NGR0550/;18:*kit Clivia 18, code 3NGR0555/;24:*kit Clivia 24, code 3NGR0560/'],['Amber','9:2.7 12:3.5 18:5.3 24:7.1',1,'','9:*kit Amber 9, code 3NGR0325/;12:*kit Amber 12, code 3NGR0330/;18:*kit Amber 18, code 3NGR0335/;24:*kit Amber 24, code 3NGR0340/']]);
mur('Carrier',[['42QHE','9:2.64 12:3.5 18:5.3 24:7',0,'d'],['42QHG','9:2.75 12:3.5 18:5.3',0]]);
mur('Heiwa',[['Essentiel Zen 3','20:2.2 25 35:3.2 50 70:6.2',0,'d','HMIS3-#-V1/'],['Essentiel Zen +','20:2.2 25 35:3.2 50 70:6.2',0,'','HMIS2-#P-V2/'],['Premium Hyōkō 2','25:2.7 35 50:5.3',0,'','HMIP2-#W-V1/'],['Premium Hyōkō 3','25:2.7 35 50:5.3',0,'','HMIH-#W-V1/HMEH-#-V1']]);
mur('Hisense',[['Easy Smart','25 35 50 70',1,'mono'],['New Comfort','25 35 50 70',1,'d'],['Energy Pro Plus','25 35',1]]);
const refMur=(ref,n)=>{let d='',x=null;for(const p of ref.split(';')){const m=/^([\d ]+):(.*)$/.exec(p);if(!m)d=p;else if(m[1].split(' ').includes(n))x=m[2]}return(x??d).replace(/##/g,n.padStart(2,'0')).replace(/#/g,n).split('/')};
// Groupes extérieurs multisplit : [référence, sorties, kW froid]. Relevés le 1er janvier 2027.
const gm=t=>t.split('|').map(x=>{const[a,b,c]=x.split(';');return[a,+b,+c]});
const GM={
'Daikin':gm('2MXM40A9;2;4|2MXM50A9;2;5|3MXM40A9;3;4|3MXM52A9;3;5.2|3MXM68A9;3;6.8|4MXM68A9;4;6.8|4MXM80A9;4;8|5MXM90A9;5;9'),
'Mitsubishi Electric':gm('MXZ-2F33VF;2;3.3|MXZ-2F42VF;2;4.2|MXZ-2F53VF;2;5.3|MXZ-3F54VF;3;5.4|MXZ-3F68VF;3;6.8|MXZ-4F72VF;4;7.2|MXZ-4F80VF;4;8|MXZ-5F102VF;5;10.2|MXZ-6F122VF;6;12.2'),
'Atlantic Fujitsu':gm('AOYG 14 KBTA2.UE;2;4|AOYG 18 KBTA2.UE;2;5|AOYG 18 KBTA3.UE;3;5.4|AOYG 24 KBTA3.UE;3;6.8|AOYG 30 KBTA4.UE;4;8|AOYG 36 KBTA5.UE;5;10'),
'Toshiba':gm('RAS-2M10G3AVG-E;2;3.3|RAS-2M14G3AVG-E;2;4|RAS-2M18G3AVG-E;2;5.2|RAS-3M18G3AVG-E;3;5.2|RAS-3M26G3AVG-E;3;7.5|RAS-4M27G3AVG-E;4;8|RAS-5M34G3AVG-E;5;10'),
'Panasonic':gm('CU-2Z35CBE;2;3.5|CU-2Z41CBE;2;4.1|CU-2Z50CBE;2;5|CU-3Z52CBE;3;5.2|CU-3Z68CBE;3;6.8|CU-4Z68CBE;4;6.8|CU-4Z80CBE;4;8|CU-5Z90CBE;5;9'),
'Hitachi':gm('RAM-G36N2HAE;2;3.6|RAM-G43N2HAE;2;4.3|RAM-G55N2HAE;2;5.5|RAM-G55N3HAE;3;5.5|RAM-G68N3HAE;3;6.8|RAM-G70N4HAE;4;7|RAM-G85N5HAE;5;8.5|RAM-G110N5HAE;5;10'),
'LG':gm('MU2R15.UL0;2;4.1|MU2R17.UL0;2;4.7|MU3R19.UE0;3;5.3|MU3R21.UE0;3;6.2|MU4R25.U40;4;7|MU4R27.U40;4;7.9|MU5R30.U40;5;8.8|MU5M40.U44;5;11.2'),
'Samsung':gm('AJ040TXJ2KG/EU;2;4|AJ050TXJ2KG/EU;2;5|AJ052TXJ3KG/EU;3;5.2|AJ068TXJ3KG/EU;3;6.8|AJ080TXJ4KG/EU;4;8|AJ100TXJ5KG/EU;5;10'),
'Mitsubishi Heavy (Yack)':gm('SCM40ZS-W;2;4|SCM45ZS-W;2;4.5|SCM50ZS-W;3;5|SCM60ZS-W;3;6|SCM71ZS-W;4;7.1|SCM80ZS-W;4;8|SCM100ZS-W;5;10'),
'Thermor':gm('E2U40L-NG/NS (réf. 872 946);2;4|E2U50LV2-NG/NS (réf. 872 174);2;5|Nagano 5 500 W (réf. 872 135);3;5.5|E3U70LV2-NG/NS (réf. 872 175);3;7|E4U85LV2-NG/NS (réf. 872 176);4;8.5|E5U100LV2-NG/NS (réf. 872 177);5;10'),
'Bosch':gm('CL5000M 41/2 E;2;4.1|CL5000M 53/2 E;2;5.3|CL5000M 79/3 E;3;7.9|CL5000M 105/4 E;4;10.5|CL5000M 125/5 E;5;12.3'),
'Haier':gm('2U40S2SM1FA;2;4|2U50S2SM1FA-3;2;4.6|3U55S2SR5FA;3;5.5|3U70S2SR5FA;3;7|4U75S2SR5FA;4;7.5|4U85S2SR5FA;4;8.5|5U90S2SS5FA;5;9|5U105S2SS5FA;5;10|5U125S2SN1FA;5;12.5'),
'Airwell':gm('ZDAE-2040-09M25;2;4.1|ZDAE-2050-09M25;2;5.3|ZDAE-3060-09M25;3;6.1|ZDAE-3070-09M25;3;7.1|ZDAE-4080-09M25;4;8|ZDAE-5130-09M25;5;12'),
'Midea':gm('M2O-14N8 (code 13911063);2;4.1|M2O-18N8 (code 13911064);2;5.28|M3O-18N8 (code 13902177);3;5.28|M3O-21N8 (code 13911065);3;6.15|M3O-27N8 (code 13911066);3;7.91|M4O-28N8 (code 13911067);4;8.2|M4O-36N8 (code 13911068);4;10.55|M5O-42N8 (code 13911069);5;12.31'),
'Gree':gm('FM 14 (code 3NGR4525);2;4.1|FM 18 (code 3NGR4526);2;5.3|FM 21 (code 3NGR4527);3;6.1|FM 24 (code 3NGR4528);3;7.1|FM 28 (code 3NGR4529);4;8|FM 36 (code 3NGR4530);4;10.6|FM 42 (code 3NGR4531);5;12'),
'Hisense':gm('2AMW42U4RGC;2;4.1|2AMW52U4RXC;2;5|3AMW52U4RJA;3;5.5|3AMW62U4RJC;3;6.3|3AMW72U4RJC;3;7|4AMW81U4RJC;4;8|5AMW125U4RTA;5;12.5')};
// VMC simple flux : gammes à chercher
const V1=[['Aldes','EasyHOME Auto','EasyHOME Hygro / Bahia'],['Atlantic','Autocosy','Hygrocosy'],['Unelvent (S&P)','Ozeo Auto','Ozeo Hygro'],['Autogyre','Gamme autoréglable','Gamme hygroréglable'],['VIM','Gamme autoréglable','Gamme hygroréglable'],['France Air','Gamme autoréglable','Gamme hygroréglable'],['Nather','Gamme autoréglable','Gamme hygroréglable'],['Vortice','Gamme autoréglable','Gamme hygroréglable'],['Helios','Gamme autoréglable','Gamme hygroréglable'],['Zehnder','Gamme autoréglable','Gamme hygroréglable']];
// VMC simple flux, modèles relevés le 1er janvier 2027 : [marque, type, modèle, réf. caisson seul, réf. kit, sanitaires max, T min, T max, débit max ou null, 1 = extra-plat]
const VS=[
['Aldes','auto','EasyHOME AUTO COMPACT','11026034','11026033',4,1,5,null,1],
['Aldes','auto','EasyHOME AutoSENS COMPACT Classic','','11026045',4,1,5,null,1],
['Atlantic','auto','Autocosy','412287','412288',4,1,7,null,0],
['Atlantic','auto','Autocosy iH (détection d’humidité)','','412289',6,1,7,null,0],
['Atlantic','auto','Autocosy iH Flex (détection d’humidité)','','412290',4,1,7,null,1],
['Unelvent (S&P)','auto','DECO 2 K','','604141',4,1,7,null,0],
['Unelvent (S&P)','auto','DECO DHU K (détection d’humidité)','','603116',4,1,7,null,0],
['Autogyre','auto','Silencio Détection d’humidité, avec gaines','','913252',4,2,7,null,0],
['Aldes','hygro','EasyHOME HYGRO COMPACT Classic','11033048','11033049',4,1,5,221,1],
['Aldes','hygro','EasyHOME HYGRO Classic','11033030','',4,1,5,213,0],
['Atlantic','hygro','Hygrocosy','412291','412292',6,1,5,231,0],
['Atlantic','hygro','Hygrocosy BC','412293','412294',6,1,7,null,0],
['Atlantic','hygro','Hygrocosy BC Flex','412279','',4,1,5,null,1],
['Atlantic','hygro','Hygrocosy BC Flex +','412280','412278',6,3,7,null,1],
['Unelvent (S&P)','hygro','OZEO ST 2','604700','604711',6,1,7,215,0],
['Unelvent (S&P)','hygro','OZEO ECOWATT 2','604600','604611',6,1,7,null,0],
['Unelvent (S&P)','hygro','OZEO FLAT 2','604800','604811',4,1,7,null,1],
['Unelvent (S&P)','hygro','OZEO FLAT ECOWATT 2','604900','604911',4,1,7,null,1],
['Autogyre','hygro','Ventilis TBC','913169','913171',6,1,7,null,1]];
// Double flux : [marque, modèle, débit max, vérifié, références]
const V2=[['Aldes','InspirAIR Side / Home SC 150',150,1,'Classic droite 11023453, Premium droite 11023455'],['Aldes','InspirAIR Side / Home SC 240',240,1,'Classic droite 11023310, Premium gauche 11023313'],['Aldes','InspirAIR Side / Home SC 370',370,1,'Classic droite 11023314, Classic gauche 11023315, Premium gauche 11023317'],['Aldes','InspirAIR Top 300',330,1,'kit Classic 11023496'],['Aldes','InspirAIR Top 450',470,1,'Classic 11023475, Premium 11023476, kit Classic 11023497'],['Zehnder','ComfoAir Q350',350,1,'471 502 083'],['Zehnder','ComfoAir Q450',450,0,'471 502 103'],['Zehnder','ComfoAir Q600',600,1,'471 502 084'],['Atlantic','Duocosy HR',300,0,'412191, version hygro HR HY 412260'],['Atlantic','Optimocosy HR',300,0,'Access 412258, Plus 412259'],['Brink','Flair 200',200,0],['Brink','Flair 300',300,0],['Brink','Flair 400',400,0],['Brink','Flair 600',600,0],['Helios','KWL 200',200,0],['Helios','KWL 300',300,0],['Helios','KWL 500',500,0],['Unelvent (S&P)','Domeo 210',210,0],['Vortice','Prometeo HR 400',400,0]];
const CAM=['Hikvision','Dahua','Ajax','Axis','Hanwha Vision','Uniview','TP-Link VIGI','Ubiquiti UniFi','Reolink','EZVIZ','Imou','Bosch'];

// Baillindustrie : marques citées dans son catalogue ou son index de compatibilité
const BZ=['Airwell','Atlantic Fujitsu','Bosch','Carrier','Daikin','General','Gree','Haier','Heiwa','Hisense','Hitachi','LG','Midea','Mitsubishi Electric','Mitsubishi Heavy (Yack)','Panasonic','Samsung','Thermor','Toshiba'];
// Plénums prêts à poser : [référence, sorties, dont Ø 250 possibles]
const BP=[['3XS',3,0],['3S',3,3],['4S',4,0],['4XL',4,4],['5S',5,0],['6S',6,2]];
const BPACK=['2 2 3XS','2 2 3S','3 3 3XS','4 4 4S','4 4 4XL','4 4 6S','4 5 5S','4 5 6S','5 5 6S','6 6 6S'];
const BDD=[[300,100,'PLSABS'],[300,150,'PLSABS'],[400,150,'PLSABS'],[500,150,'PLSACI'],[400,200,'PLSABS'],[800,200,'PLSACI']],BGR=[[400,200],[500,400],[600,400],[600,600]];
// Pour retirer une marque de l'appli, écrire son nom dans cette liste
const HORS=[];
[G,M,AZ,BZ].forEach(l=>{for(let i=l.length-1;i>=0;i--){const x=l[i],b=typeof x==='string'?x:x.b||x[0];if(HORS.includes(b))l.splice(i,1)}});

// Tableau Baillindustrie « Compatibilités du plénum universel » relevé machine par machine le 01/01/2027.
// Codes : plénums 3XS 3S 4S 4XL 5S 6S (1 = se monte). « ! » = Baillzoning non coché dans le tableau.
const K={A:'111111',B:'011111',C:'000111',D:'111001',E:'011001',F:'000001',G:'011000',H:'000110',I:'111000',J:'001001',Z:'000000'};
const CP={'Airwell':'A DDMX-22-N DDMX-35-N DDMX-50-N DDMD-035N DDMD-050N|B DDMX-70-N DDMD-070N|C DDMX-090-N DDMX-100-N DDMX-140-N DDMX-175-N DDMD-090N DDMD-100N DDMD-120N DDMD-140N DDMD-175N',
'Atlantic Fujitsu':'A ARXG07KLLA ARXG9KLLA ARXG12KLLA ARXG14KLLA|B ARXG18KLLA ARXG22KMLB ARXG24KMLA ARXG30KMLA ARXG36KMLA ARXG45KMLA ARXG12KHTAP ARXG14KHTAP ARXG18KHTAP ARXG22KHTAP ARXG24KHTAP ARXG30KHTAP|C ARXG36KHTAP ARXG45KHTAP ARXG54KHTAP|Z ARXG54LHT|A! UIG05MIB1 UIG07MIB1 UIG09MIB1 UIG12MIB1 UIG16MIB1|B! UIG18MIB1 UIG24MIB1 UIG28MIB1 UIG30MIB1|C! UIG38MIB1 UIG48MIB1 UIG54MIB1|D! ARXD04GLAH ARXD07GLAH ARXD09GLAH ARXD12GLAH ARXD14GLAH|E! ARXD18GLAH|B! ARXA24GLEHH ARXA30GLEHH ARXA36GLEHH ARXA45GLEHH',
'Bosch':'A CL5001iUD21E CL5001iUD26E CL5001iUD35E CL5001iUD53E CL5000iMD21E CL5000iMD26E CL5000iUD35E CL5000iUD53E|B CL5001iUD70E CL5001iLD88E CL5000iLD70E|C CL5001iLD105E CL5001iLD125E CL5001iLD140E CL5000iLD88E CL5000iLD105E CL5000iLD125E CL5000iLD140E CL5000iLD160E CL5000SCI30-2DCT CL5000SCI36-2DCT CL5000SCI42-2DCT CL5000SCI48-2DCT|E CL5000SCI24-2DCT|F CL5001iLD160E|D! CL5000MS07-2DCT CL5000MS09-2DCT CL5000MS12-2DCT CL5000MS18-2DCT',
'Carrier':'D 42QSS09D8S 42QSS012D8S AARIAAMD35 AARIAAMD50|A 42QSS018D8S|B 42QSS024D8S|C 42QSS030D8S 42QSS036D8S 42QSS042D8S 42QSS048D8S 42QSS060D8S|J AARIAAMD70|F AARIAAMD80 AARIAAMD100 AARIAAMD120 AARIAAMD130T AARIAAMD170T',
'Daikin':'A FBA35A9 FBA50A9 FXSA15A2VEB FXSA20A2VEB FXSA25A2VEB FXSA32A2VEB FXSA40A2VEB FXSA50A2VEB|B FBA60A9 FBA71A9|C FBA100A FBA125A FBA140A FDXM50F9 FDXM60F9 ADEA125A2VEB|D FDXM25F9 FDXM35F9 ADEA35A2VEB ADEA50A2VEB FDXS25F FDXS35F|E ADEA60A2VEB ADEA71A2VEB FXSA63A2VEB FXSA80A2VEB|F ADEA100A2VEB FDA125A FXSA100A2VEB FXSA125A2VEB FDXS50F FDXS60F',
'Hitachi':'D! RAD-18QPE RAD-25RPE RAD-35RPE RAD-18QPB RAD-25QPB RAD-35QPB RAD-50QPB|E! RAD-50RPE RAD-60RPE RAD-70PPD|F! RPIL-3.0UFE1NH RPIH-3.5UFE1NH RPIH-4.0UFE1NH RPIH-5.0UFE1NH RPIH-6.0UFE1NH RPIH-6.5UFE1NH|E RPIM-3.0UNENH|F RPIM-4.0UNENH RPIM-5.0UNENH RPIM-6.0UNENH RPIM-6.5UNENH',
'LG':'D CL09F.N50 CL12F.N50|E CL18F.N60 CL24F.N30|B CM18F.N10 CM24F.N10 UM30F.N10 CM18F.N11 CM24F.N11 UM30F.N11|C UM36F.N20 UM36F.N21 UM42F.N20|F UM48F.N30 UM60F.N30',
'Mitsubishi Electric':'I SEZ-M25DA|G SEZ-M35DA|B SEZ-M50DA PEAD-M35JA PEAD-M50JA PEAD-M60JA PEAD-M71JA PEFY-M20VMA-A PEFY-M25VMA-A PEFY-M35VMA-A PEFY-M40VMA-A|C SEZ-M60DA SEZ-M71DA PEAD-M100JA PEAD-M125JA PEFY-M50VMA-A PEFY-M63VMA-A PEFY-M71VMA-A PEFY-M80VMA-A PEFY-M100VMA-A1 PEFY-M125VMA-A|Z PEAD-M140JA PEFY-M140VMA-A',
'Panasonic':'A S-3650PF3E|B S-6071PF3E|C S-1014PF3E|D CS-MZ20UDEA CS-Z25UD3EAW CS-Z35UD3EAW CS-Z50UD3EAW CS-Z60UD3EAW|A! CS-Z25CD3EAW CS-Z35CD3EAW CS-Z50CD3EAW CS-Z60CD3EAW',
'Toshiba':'A RAV-HM301SDT-E RAV-HM401SDT-E RAV-HM561SDT-E|B RAV-HM561BTP-E RAV-HM701BTP-E RAV-HM801BTP-E RAV-HM801SDTY-E|C RAV-HM901BTP-E RAV-HM1101BTP-E RAV-HM1401BTP-E RAV-HM1601BTP-E|I RAV-HM301SDTY-E RAV-HM401SDTY-E RAV-HM561SDTY-E',
'Gree':'A UMCDT12|B UMCDT18 UMCDT24 UMCDT30|C UMCDT36 UMCDT42 UMCDT48 UMCDT60|D! FMCDT9 FMCDT12 FMCDT18|E! FMCDT21 FMCDT24',
'Haier':'G AD35S2SS1FA AD35S2SM3FA|B AD50S2SS1FA AD71S2SS1FA AD50S2SM3FA AD71S2SM3FA AD50S2SM3FA(H) AD71S2SM3FA(H) AD50S2SM9FA(H) AD71S2SM9FA(H)|H AD105S2SM3FA AD125S2SM3FA AD125S2SM8FA(H) AD125S2SM9FA(H)|Z AD140S2SM3FA AD35S2SM3FA(H) AD105S2SM3FA(H) AD35S2SM9FA(H) AD105S2SM9FA(H)',
'Heiwa':'D HPGIS-35-V1|B HPGIS-50-V1 HPGIS-71-V1 HP2GIS-50-V1 HP2GIS-71-V1 HP2GIS-85-V1|C HPGIS-100-V1 HPGIS-125-V1 HPGIS-140-V1 HP2GIS-100-V1 HP2GIS-125-V1 HP2GIS-140-V1 HP2GIS-160-V1|I HP2GIS-35-V1',
'Hisense':'A ADT26UX4RBL4 ADT26UX4RBL8 ADT35UX4RBL4 ADT35UX4RBL8|B ADT52UX4RCL4 ADT52UX4RCL8 ADT52UX4RGM8 ADT71UX4RCL4 ADT71UX4RCL8 AUD71UX4RFM8|C AUD90UX4RDH5 AUD105UX4RDH5 AUD105UX4REH8 AUD125UX4RDHH5 AUD125UX4REH8 AUD140UX4REH8 AUD140UX4RHH5 AUD175UX4RDHH5 AUD175UX4REH8',
'Midea':'D MTJ-09HWFNX MTJ-12HWFNX MTJU-09N8Q MTJU-12N8Q MTJU-18N8Q MTJU-26(09)N8Q MTJU-35(12)N8Q MTIU-35(12)N8Q MTIUV-12N8Q|E MTJ-18HWFNX MTJU-52(18)N8Q MTIU-52(18)N8Q MTIU-71(24)N8Q MTIUV-24N8Q|B MTJ-24HWFNX MTJ-30HWFNX MTJI-30HWFNX MTJU-24N8Q MTJU-71(24)N8Q|C MTJ-36HWFNX MTJ-42HWFNX MTJ-48HWFNX MTJ-30N8Q MTJ-36N8Q MTJ-42N8Q MTJ-48N8Q MTJ-90(30)N8Q MTJ-105(36)N8Q MTJ-125(42)N8Q MTJ-140(48)N8Q MTJ-160(55)N8R|F MTI-55HWFNX MTJI-55HWFNX MTJ-55N8R MTIU-90(30)N8Q MTIU-105(36)N8Q MTIU-125(42)N8Q MTIU-140(48)N8Q MTIU-160(55)N8Q MTIUV-36N8Q MTIUV-55N8Q',
'Mitsubishi Heavy (Yack)':'D FDUM40VH FDUM50VH SRR25ZM-W SRR35ZM-W|E FDUM60VH FDU71VH|B FDUM71VH|C FDUM100VH FDUM125VH FDUM140VH FDU100VH FDU125VH|F FDU140VH|D! SRR25ZS-W SRR35ZS-W|E! SRR50ZS-W SRR60ZS-W',
'Samsung':'G AC035RNMDKG|E AC052RNMDKG AC026BNLDKG AC035BNLDKG|B AC071RNMDKG|C AC100RNMDKG|F AC120RNMDKG AC140RNMDKG AC052RNLDKG AC071RNLDKG AC052BNLDKG AC071BNLDKG|D AC026RNLDKG AC035RNLDKG',
'Thermor':'B IG25BP-NG IG35BP-NG IG50BP-NG IG35MP-NG IG50MP-NG IG71MP-NG IG50MPV2-NG IG71MPV2-NG|C IG95MPV2-NG|H IG95MP-NG IG125MP-NG IG125MPV2-NG|Z IG35MPV2-NG'};
const PN=['3XS','3S','4S','4XL','5S','6S'],nz0=x=>x.toUpperCase().replace(/[\s-]/g,'');
const COMP=Object.entries(CP).flatMap(([b,t])=>t.split('|').flatMap(g=>{const [c,...l]=g.split(' ');return l.map(r=>({b,r,bz:!c.endsWith('!'),pl:PN.filter((_,i)=>K[c[0]][i]==='1')}))}));
const comp=u=>{const r=nz0(u.r.replace(/ \(.*/,'')),l=COMP.filter(x=>x.b===u.b);return l.find(x=>nz0(x.r)===r)||(['Daikin','Mitsubishi Electric'].includes(u.b)?l.find(x=>nz0(x.r).startsWith(r)||r.startsWith(nz0(x.r))):undefined)};
