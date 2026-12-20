// Freezit – Lebensmittel-Bibliothek. Diese Datei kannst du direkt bearbeiten (Anleitung steht direkt darunter).
window.NUVIO_LEBENSMITTEL = String.raw`
# ============================================================================
#  Nuvio – Lebensmittel-Bibliothek
# ============================================================================
#  Eine Zeile = ein Lebensmittel. Die Teile werden mit ";" getrennt:
#
#    Deutsch | Englisch | Spanisch ; kcal pro 100 g ; Eiweiß pro 100 g ; Einheiten ; N:Nährwerte
#
#  N: Fett/Kohlenhydrate/Zucker/Ballaststoffe/Salz pro 100 g (Richtwerte), z. B. N:3/20/2/1.5/0.5
#
#  Einheiten: "Name=Gramm", mehrere mit "|" getrennt, z. B.  Stück=180 | Handvoll=30
#  Bei Getränken gelten die Werte pro 100 ml und die Einheiten in ml.
#
#  Eine neue Kategorie beginnt mit "@":
#    @Deutsch | Englisch | Spanisch ; Emoji
#
#  Zeilen mit "#" am Anfang sind Kommentare und werden ignoriert.
#  Tipp: Bei Markenprodukten die Werte von der Packung nehmen (pro 100 g / 100 ml).
#  Wichtig: in dieser Datei kein Gravis-Zeichen (Backtick) verwenden.
# ============================================================================


@Obst | Fruit | Fruta ; 🍎
Apfel | Apple | Manzana ; 52 ; 0.3 ; Stück=180 | Schnitz=25 ; N:0.2/12/10/2.4/0
Banane | Banana | Plátano ; 93 ; 1.1 ; Stück=120 ; N:0.3/20/17/2/0
Birne | Pear | Pera ; 55 ; 0.4 ; Stück=170 ; N:0.1/12/10/3/0
Orange | Orange | Naranja ; 47 ; 1 ; Stück=150 ; N:0.2/9/8/2/0
Mandarine | Tangerine | Mandarina ; 50 ; 0.7 ; Stück=70 ; N:0.3/11/10/1.7/0
Clementine | Clementine | Clementina ; 47 ; 0.8 ; Stück=60 ; N:0.2/10/9/1.7/0
Weintrauben | Grapes | Uvas ; 70 ; 0.7 ; Traube=5 | Handvoll=80 | Schale=150 ; N:0.2/16/16/0.9/0
Erdbeeren | Strawberries | Fresas ; 32 ; 0.8 ; Stück=15 | Handvoll=100 | Schale=250 ; N:0.3/5.5/4.9/2/0
Himbeeren | Raspberries | Frambuesas ; 43 ; 1.3 ; Handvoll=80 | Schale=125 ; N:0.5/5/4.4/6.5/0
Heidelbeeren (Blaubeeren) | Blueberries | Arándanos ; 42 ; 0.7 ; Handvoll=80 | Schale=125 ; N:0.6/7.5/7/2.4/0
Kiwi | Kiwi | Kiwi ; 61 ; 1 ; Stück=75 ; N:0.5/12/9/3/0
Mango | Mango | Mango ; 62 ; 0.6 ; Stück=300 | Portion=150 ; N:0.4/13/13/1.6/0
Ananas | Pineapple | Piña ; 55 ; 0.5 ; Scheibe=80 | Portion=150 ; N:0.1/12/10/1.4/0
Wassermelone | Watermelon | Sandía ; 30 ; 0.6 ; Scheibe=300 | Stück=150 ; N:0.2/7/6/0.4/0
Honigmelone | Honeydew melon | Melón ; 50 ; 0.8 ; Scheibe=200 ; N:0.1/12/12/0.8/0
Pfirsich | Peach | Melocotón ; 41 ; 0.8 ; Stück=150 ; N:0.2/9/8/1.5/0
Nektarine | Nectarine | Nectarina ; 44 ; 1 ; Stück=150 ; N:0.3/9.5/8/1.7/0
Aprikose | Apricot | Albaricoque ; 43 ; 0.9 ; Stück=40 ; N:0.4/8.5/8/2/0
Pflaume / Zwetschge | Plum | Ciruela ; 47 ; 0.6 ; Stück=35 ; N:0.3/10/9/1.6/0
Kirschen | Cherries | Cerezas ; 63 ; 1 ; Handvoll=100 | Stück=7 ; N:0.3/14/13/1.6/0
Granatapfelkerne | Pomegranate seeds | Granada (granos) ; 74 ; 1.7 ; Portion=100 | EL=15 ; N:1.2/14/12/4/0
Grapefruit | Grapefruit | Pomelo ; 38 ; 0.7 ; Hälfte=150 ; N:0.1/7/7/1.1/0
Avocado | Avocado | Aguacate ; 160 ; 2 ; Stück=150 | Hälfte=75 ; N:15/1/0.5/6.5/0
Datteln (getrocknet) | Dates (dried) | Dátiles ; 280 ; 2.5 ; Stück=8 ; N:0.4/66/63/8/0
Rosinen | Raisins | Pasas ; 300 ; 3 ; Handvoll=30 | EL=10 ; N:0.5/68/65/4/0.1
Feigen (getrocknet) | Figs (dried) | Higos secos ; 250 ; 3.5 ; Stück=20 ; N:1/48/48/10/0.1
Aprikosen (getrocknet) | Apricots (dried) | Orejones ; 240 ; 3.4 ; Stück=8 ; N:0.5/53/50/7/0
Apfelmus | Apple sauce | Compota de manzana ; 75 ; 0.2 ; Portion=100 | Glas=360 ; N:0.1/17/15/1.5/0
Obstsalat | Fruit salad | Macedonia ; 55 ; 0.7 ; Schale=200 ; N:0.2/12/11/1.5/0
Smoothie (Frucht) | Fruit smoothie | Smoothie de fruta ; 60 ; 0.7 ; Flasche=250 | Glas=200 ; N:0.2/13/12/1/0
Kokosnuss (Fruchtfleisch) | Coconut (flesh) | Coco ; 350 ; 3.3 ; Stück=10 | Portion=50 ; N:33/6/6/9/0
Kaki | Persimmon | Caqui ; 70 ; 0.6 ; Stück=200 ; N:0.2/16/15/2.5/0
Feige (frisch) | Fig (fresh) | Higo ; 74 ; 0.8 ; Stück=50 ; N:0.3/16/16/2.9/0
Zitrone | Lemon | Limón ; 35 ; 0.7 ; Stück=100 | Saft (1 EL)=15 ; N:0.3/3/2.5/3/0
Limette | Lime | Lima ; 30 ; 0.7 ; Stück=60 ; N:0.2/2/0.3/2.8/0
Brombeeren | Blackberries | Moras ; 43 ; 1.4 ; Handvoll=70 | Schale=125 ; N:0.5/4.5/4.5/5.3/0
Johannisbeeren | Currants | Grosellas ; 45 ; 1.1 ; Handvoll=60 ; N:0.2/7/7/3.5/0
Stachelbeeren | Gooseberries | Grosellas espinosas ; 44 ; 0.9 ; Handvoll=70 ; N:0.2/7/7/3/0
Physalis | Physalis | Physalis ; 53 ; 1.9 ; Handvoll=50 ; N:0.7/11/11/1.5/0
Papaya | Papaya | Papaya ; 43 ; 0.5 ; Stück=400 | Schale=150 ; N:0.1/9/8/1.7/0
Maracuja | Passion fruit | Maracuyá ; 97 ; 2.2 ; Stück=40 ; N:0.7/11/11/10/0.1
Litschi | Lychee | Lichi ; 66 ; 0.8 ; Stück=10 | Handvoll=80 ; N:0.4/15/15/1.3/0
Drachenfrucht | Dragon fruit | Pitahaya ; 60 ; 1.2 ; Stück=350 ; N:0.4/12/8/3/0
Rhabarber | Rhubarb | Ruibarbo ; 21 ; 0.9 ; Stange=100 ; N:0.1/1.4/1/3.2/0
Cranberries (getrocknet) | Dried cranberries | Arándanos rojos secos ; 325 ; 0.1 ; Handvoll=30 | EL=10 ; N:1.4/77/65/5/0
Pflaumen (getrocknet) | Prunes | Ciruelas pasas ; 240 ; 2.2 ; Stück=10 | Handvoll=40 ; N:0.4/50/38/7/0
Mango (getrocknet) | Dried mango | Mango deshidratado ; 320 ; 2.5 ; Handvoll=30 ; N:1/75/68/5/0.1
Bananenchips | Banana chips | Chips de plátano ; 520 ; 2.3 ; Handvoll=30 ; N:34/58/35/7.7/0
Kokosraspeln | Desiccated coconut | Coco rallado ; 660 ; 6.9 ; EL=6 ; N:62/7/7/16/0.1
Pfirsiche (Dose) | Canned peaches | Melocotón en almíbar ; 65 ; 0.5 ; Dose=240 | Hälfte=40 ; N:0.1/15/14/1/0
Ananas (Dose) | Canned pineapple | Piña en almíbar ; 60 ; 0.4 ; Scheibe=40 | Dose=340 ; N:0.1/14/13/1/0
Mandarinen (Dose) | Canned mandarins | Mandarinas en almíbar ; 62 ; 0.6 ; Dose=175 ; N:0.1/15/14/0.5/0
Quitte | Quince | Membrillo ; 38 ; 0.4 ; Stück=250 ; N:0.1/8/6/6/0
Dulce de membrillo | Quince paste | Dulce de membrillo ; 270 ; 0.3 ; Scheibe=30 ; N:0.1/66/60/2/0
Apfel (Granny Smith) | Granny Smith apple | Manzana Granny Smith ; 50 ; 0.4 ; Stück=180 ; N:0.2/11/9/2.5/0
Apfel (Pink Lady) | Pink Lady apple | Manzana Pink Lady ; 55 ; 0.3 ; Stück=180 ; N:0.2/12/10/2.3/0
Nashi-Birne | Nashi pear | Pera nashi ; 42 ; 0.5 ; Stück=200 ; N:0.2/10/7/3/0
Blutorange | Blood orange | Naranja sanguina ; 48 ; 0.9 ; Stück=150 ; N:0.2/10/9/2.2/0
Pomelo | Pomelo | Pomelo ; 38 ; 0.8 ; Stück=1000 | Spalte=60 ; N:0/8/7/1/0
Kumquat | Kumquat | Kumquat ; 71 ; 1.9 ; Stück=20 ; N:0.9/10/9/6.5/0
Mirabellen | Mirabelle plums | Ciruelas mirabel ; 65 ; 0.7 ; Handvoll=80 ; N:0.2/15/13/1.5/0
Zwetschgen | Damson plums | Ciruelas damascenas ; 47 ; 0.7 ; Stück=35 | Handvoll=120 ; N:0.2/10/9/1.6/0
Sauerkirschen | Sour cherries | Guindas ; 53 ; 0.9 ; Handvoll=80 | Glas (abgetropft)=350 ; N:0.3/11/10/1/0
Cantaloupe-Melone | Cantaloupe melon | Melón cantalupo ; 34 ; 0.8 ; Spalte=200 ; N:0.2/8/8/0.9/0
Galiamelone | Galia melon | Melón galia ; 37 ; 0.9 ; Spalte=200 ; N:0.1/8.5/8/0.9/0
Kaktusfeige | Prickly pear | Higo chumbo ; 41 ; 0.7 ; Stück=100 ; N:0.5/7/6/3.5/0
Sternfrucht | Star fruit | Carambola ; 31 ; 1 ; Stück=90 ; N:0.3/4/4/2.8/0
Rambutan | Rambutan | Rambután ; 68 ; 0.7 ; Stück=15 ; N:0.2/16/15/0.9/0
Mangostane | Mangosteen | Mangostán ; 73 ; 0.4 ; Stück=60 ; N:0.6/16/16/1.8/0
Cherimoya | Cherimoya | Chirimoya ; 75 ; 1.6 ; Stück=300 ; N:0.6/17/13/3/0
Kokosnuss (frisch) | Fresh coconut | Coco fresco ; 350 ; 3.3 ; Stück (Fruchtfleisch)=40 ; N:33/6/6/9/0
Datteln (Medjool) | Medjool dates | Dátiles Medjool ; 280 ; 1.8 ; Stück=24 ; N:0.2/70/66/6.7/0
Apfelringe (getrocknet) | Dried apple rings | Aros de manzana secos ; 290 ; 1.4 ; Handvoll=25 ; N:0.3/65/57/10/0.1
Gefriergetrocknete Erdbeeren | Freeze-dried strawberries | Fresas liofilizadas ; 340 ; 5 ; Handvoll=10 ; N:1.5/70/55/15/0
Apfelmus ungesüßt | Unsweetened apple sauce | Compota de manzana sin azúcar ; 45 ; 0.2 ; EL=20 | Becher=100 ; N:0.1/10/10/1.5/0
Fruchtmus-Quetschie | Fruit pouch | Bolsita de puré de fruta ; 60 ; 0.5 ; Beutel=90 ; N:0.2/13/11/1.8/0
Grüne Papaya | Green papaya | Papaya verde ; 40 ; 0.6 ; Portion=200 ; N:0.1/9/6/2/0
Maroni (roh) | Raw chestnuts | Castañas crudas ; 200 ; 2.5 ; Handvoll=60 ; N:2/42/10/8/0
Litschis (Dose, im Sirup) | Canned lychees in syrup | Lichis en almíbar (lata) ; 75 ; 0.5 ; Stück=12 | Dose=425 ; N:0.2/18/17/0.5/0
Litschis (frisch, geschält) | Fresh lychees (peeled) | Lichis frescos (pelados) ; 66 ; 0.8 ; Stück=10 | Handvoll=100 ; N:0.4/15/15/1.3/0
Longan | Longan | Longan ; 60 ; 1.3 ; Stück=10 ; N:0.1/14/13/1/0
Maracuja / Passionsfrucht | Passion fruit | Maracuyá ; 97 ; 2.2 ; Stück=20 ; N:0.7/11/11/10/0.1
Kaki / Sharon | Persimmon | Caqui ; 70 ; 0.6 ; Stück=200 ; N:0.2/16/15/2.5/0
Guave | Guava | Guayaba ; 68 ; 2.6 ; Stück=100 ; N:1/14/9/5.4/0
Mango getrocknet (ungesüßt) | Dried mango (unsweetened) | Mango deshidratado (sin azúcar) ; 320 ; 2.5 ; Handvoll=30 ; N:1/75/68/5/0.1

@Gemüse | Vegetables | Verduras ; 🥦
Gurke | Cucumber | Pepino ; 12 ; 0.6 ; Stück=400 | Portion=100 | Scheibe=10 ; N:0.1/2/1.5/0.5/0
Tomate | Tomato | Tomate ; 18 ; 1 ; Stück=80 ; N:0.2/2.6/2.6/1.2/0
Cherrytomaten | Cherry tomatoes | Tomates cherry ; 20 ; 1 ; Stück=15 | Handvoll=100 ; N:0.3/3/3/1.3/0
Paprika | Bell pepper | Pimiento ; 30 ; 1 ; Stück=160 | Streifen=15 ; N:0.3/5/4.5/2/0
Karotte | Carrot | Zanahoria ; 36 ; 1 ; Stück=80 ; N:0.2/7/5/3/0.1
Kohlrabi | Kohlrabi | Colinabo ; 25 ; 2 ; Stück=250 ; N:0.1/4/3.5/1.4/0.1
Radieschen | Radishes | Rábanos ; 15 ; 1 ; Stück=10 | Bund=150 ; N:0.1/2/2/1.6/0.1
Eisbergsalat | Iceberg lettuce | Lechuga iceberg ; 13 ; 1 ; Portion=80 ; N:0.1/1.8/1.7/1.2/0
Feldsalat | Lamb's lettuce | Canónigos ; 20 ; 2 ; Portion=60 ; N:0.4/1/0.5/1.5/0
Rucola | Rocket / arugula | Rúcula ; 25 ; 2.6 ; Portion=40 ; N:0.7/2/2/1.6/0
Brokkoli | Broccoli | Brócoli ; 34 ; 3.5 ; Portion=200 | Röschen=15 ; N:0.4/3/1.5/3/0
Blumenkohl | Cauliflower | Coliflor ; 25 ; 2 ; Portion=200 ; N:0.3/2.5/2/2.5/0
Zucchini | Zucchini / courgette | Calabacín ; 19 ; 1.5 ; Stück=250 ; N:0.3/2.5/2/1/0
Aubergine | Aubergine / eggplant | Berenjena ; 20 ; 1.2 ; Stück=300 ; N:0.2/3/2.5/3/0
Champignons | Mushrooms | Champiñones ; 22 ; 3 ; Portion=150 | Stück=20 ; N:0.3/0.6/0.3/2/0
Spinat | Spinach | Espinacas ; 23 ; 2.9 ; Portion=150 ; N:0.4/1/0.5/2.5/0.2
Grüne Bohnen | Green beans | Judías verdes ; 30 ; 2 ; Portion=150 ; N:0.2/5/2/2/0
Erbsen | Peas | Guisantes ; 80 ; 5.5 ; Portion=150 | EL=15 ; N:0.4/10/4/5/0
Mais (Dose) | Sweetcorn (canned) | Maíz ; 80 ; 3 ; Dose=140 | EL=15 ; N:1.2/14/4/2.5/0.5
Rosenkohl | Brussels sprouts | Coles de Bruselas ; 43 ; 4.5 ; Portion=150 ; N:0.3/4/2.5/4.4/0
Spargel | Asparagus | Espárragos ; 18 ; 2 ; Portion=250 | Stange=20 ; N:0.1/2/1.5/1.5/0
Süßkartoffel | Sweet potato | Boniato ; 86 ; 1.6 ; Stück=250 ; N:0.1/20/4.2/3/0.1
Kartoffeln (gekocht) | Potatoes (boiled) | Patatas cocidas ; 72 ; 2 ; Stück=80 | Portion=250 ; N:0.1/15/0.8/1.8/0
Zwiebel | Onion | Cebolla ; 40 ; 1.2 ; Stück=80 ; N:0.1/8/5/1.5/0
Rotkohl | Red cabbage | Lombarda ; 30 ; 1.5 ; Portion=150 ; N:0.2/4/3.5/2.5/0
Sauerkraut | Sauerkraut | Chucrut ; 20 ; 1.5 ; Portion=150 ; N:0.3/1/0.5/2.5/1.5
Kürbis (Hokkaido) | Pumpkin | Calabaza ; 63 ; 1.7 ; Portion=200 ; N:0.1/12/3/2/0
Rote Bete | Beetroot | Remolacha ; 43 ; 1.6 ; Stück=100 ; N:0.1/8/7/2.5/0.2
Lauch | Leek | Puerro ; 30 ; 2 ; Stange=200 ; N:0.3/4/2.5/2.2/0
Edamame | Edamame | Edamame ; 120 ; 11 ; Portion=100 ; N:5/7/2/5/0
Gemischter Salat mit Dressing | Mixed salad with dressing | Ensalada mixta con aliño ; 80 ; 1.5 ; Schale=200 | kleine Schale=100 ; N:6/4/3/1.3/0.5
Ofengemüse | Roasted vegetables | Verduras al horno ; 70 ; 1.8 ; Portion=250 ; N:3.5/7/4/2.5/0.4
Gemüsesticks mit Dip | Veggie sticks with dip | Crudités con salsa ; 90 ; 2.5 ; Portion=150 ; N:6/5/3/1.8/0.5
Oliven | Olives | Aceitunas ; 145 ; 1.4 ; Stück=4 | Handvoll=30 ; N:14/1/0/3/3
Essiggurken | Gherkins / pickles | Pepinillos ; 20 ; 0.6 ; Stück=40 ; N:0.2/3/2.5/1/1.8
Pimientos de Padrón | Padrón peppers | Pimientos de Padrón ; 60 ; 1.5 ; Portion=150 ; N:3.5/4/2.5/2/0.6
Knoblauch | Garlic | Ajo ; 149 ; 6.4 ; Zehe=4 | Knolle=50 ; N:0.5/30/1/2.1/0
Ingwer (frisch) | Fresh ginger | Jengibre fresco ; 80 ; 1.8 ; Stück (daumengroß)=15 | TL gerieben=4 ; N:0.8/16/1.7/2/0
Frühlingszwiebel | Spring onion | Cebolleta ; 32 ; 1.8 ; Stück=20 | Bund=120 ; N:0.2/5/2.5/2/0
Rote Zwiebel | Red onion | Cebolla morada ; 40 ; 1.1 ; Stück=100 ; N:0.1/8/5/1.5/0
Schalotte | Shallot | Chalota ; 72 ; 2.5 ; Stück=25 ; N:0.1/15/8/3/0
Staudensellerie | Celery | Apio ; 16 ; 0.7 ; Stange=40 ; N:0.2/2/1.5/1.6/0.2
Knollensellerie | Celeriac | Apionabo ; 42 ; 1.5 ; Stück=600 | Scheibe=60 ; N:0.3/5/2.5/4/0.2
Fenchel | Fennel | Hinojo ; 31 ; 1.2 ; Knolle=250 ; N:0.2/3/3/3.1/0.1
Pastinake | Parsnip | Chirivía ; 75 ; 1.2 ; Stück=150 ; N:0.3/12/4.5/4.9/0
Steckrübe | Swede | Colinabo ; 37 ; 1.1 ; Portion=200 ; N:0.2/7/6/2.3/0
Mangold | Chard | Acelga ; 19 ; 1.8 ; Portion=200 ; N:0.2/2/1/1.6/0.5
Pak Choi | Pak choi | Pak choi ; 13 ; 1.5 ; Stück=150 ; N:0.2/1.2/1/1/0.2
Chinakohl | Napa cabbage | Col china ; 13 ; 1.2 ; Portion=150 ; N:0.2/1.2/1.2/1.2/0
Weißkohl | White cabbage | Repollo ; 25 ; 1.3 ; Portion=150 ; N:0.2/4/4/3/0
Wirsing | Savoy cabbage | Col rizada ; 27 ; 2.0 ; Portion=150 ; N:0.4/3/2.5/3/0
Grünkohl (roh) | Kale | Kale ; 49 ; 4.3 ; Handvoll=40 | Portion=150 ; N:0.9/4.4/2/4/0.1
Romanasalat | Romaine lettuce | Lechuga romana ; 17 ; 1.2 ; Herz=200 | Handvoll=40 ; N:0.3/1.7/1.2/2/0
Kopfsalat | Butter lettuce | Lechuga ; 13 ; 1.4 ; Kopf=300 | Handvoll=40 ; N:0.2/1.1/1/1.4/0
Chicorée | Chicory | Endivia ; 17 ; 1.2 ; Stück=120 ; N:0.2/2.5/1/1.5/0
Radicchio | Radicchio | Radicchio ; 23 ; 1.4 ; Stück=200 ; N:0.3/2.5/0.6/1.6/0
Artischocke | Artichoke | Alcachofa ; 47 ; 3.3 ; Stück=120 ; N:0.1/6/1/5/0.2
Artischockenherzen (Glas) | Artichoke hearts (jar) | Corazones de alcachofa ; 95 ; 2.0 ; Stück=25 | Glas=180 ; N:7/3/1/3/0.8
Okra | Okra | Okra ; 33 ; 1.9 ; Handvoll=60 ; N:0.2/4/1.5/3.2/0
Zuckerschoten | Snow peas | Tirabeques ; 42 ; 2.8 ; Handvoll=60 ; N:0.2/6/4/2.5/0
Bohnensprossen | Bean sprouts | Brotes de soja ; 30 ; 3.0 ; Handvoll=50 ; N:0.2/4/3/2/0
Shiitake-Pilze | Shiitake mushrooms | Setas shiitake ; 34 ; 2.2 ; Handvoll=60 ; N:0.5/4/1.5/2.5/0
Kräuterseitlinge | King oyster mushrooms | Setas de cardo ; 35 ; 3.3 ; Stück=80 ; N:0.4/3.5/1/2/0
Pfifferlinge | Chanterelles | Rebozuelos ; 32 ; 1.5 ; Portion=150 ; N:0.5/0.2/0.2/5/0
Austernpilze | Oyster mushrooms | Setas ostra ; 33 ; 3.3 ; Portion=150 ; N:0.4/2.5/1/2.3/0
Champignons (Dose) | Canned mushrooms | Champiñones en lata ; 20 ; 2.0 ; Dose=230 ; N:0.4/1/0.5/2/0.8
Peperoni (Glas) | Pickled peppers | Guindillas en vinagre ; 27 ; 1.0 ; Stück=10 ; N:0.3/4/3.5/1.5/2.5
Jalapeños | Jalapeños | Jalapeños ; 29 ; 0.9 ; Stück=15 | EL=12 ; N:0.4/3.5/2/2.8/2.5
Chili (frisch) | Fresh chilli | Guindilla fresca ; 40 ; 1.9 ; Stück=10 ; N:0.4/6/4/2/0
Maiskolben | Corn on the cob | Mazorca de maíz ; 96 ; 3.4 ; Stück=200 ; N:1.5/17/3.5/2.7/0
Kartoffeln (roh) | Potatoes (raw) | Patatas crudas ; 77 ; 2.0 ; Stück=120 | Portion=250 ; N:0.1/16/0.8/2/0
Butternut-Kürbis | Butternut squash | Calabaza butternut ; 45 ; 1.0 ; Portion=200 ; N:0.1/10/2/2/0
Erbsen (TK) | Frozen peas | Guisantes congelados ; 81 ; 5.4 ; Portion=150 | EL=15 ; N:0.4/10/4/5/0
Brokkoli (TK) | Frozen broccoli | Brócoli congelado ; 28 ; 2.8 ; Portion=150 ; N:0.3/2.5/1.5/3/0
Gemüsemischung (TK) | Frozen mixed vegetables | Verduras congeladas ; 45 ; 2.5 ; Portion=150 ; N:0.4/6/3.5/3/0.1
Rahmspinat (Iglo) | Creamed spinach (Iglo) | Espinacas a la crema (Iglo) ; 70 ; 2.6 ; Portion=200 | Packung=500 ; N:4.5/4.5/2/1.5/0.9
Gemüsepfanne (Frosta) | Vegetable stir-fry (Frosta) | Salteado de verduras (Frosta) ; 95 ; 3.0 ; Portion=250 ; N:4/10/3/2.5/0.7
Tomaten (getrocknet, in Öl) | Sun-dried tomatoes in oil | Tomates secos en aceite ; 210 ; 5.0 ; Stück=8 | EL=15 ; N:15/12/8/5/1.5
Kapern | Capers | Alcaparras ; 23 ; 2.4 ; TL=5 | EL=10 ; N:0.9/2/0.4/3/7
Rotkohl (Glas) | Red cabbage (jar) | Lombarda en conserva ; 60 ; 1.3 ; Portion=150 ; N:0.2/13/11/2/0.6
Sellerie-Salat | Celery salad | Ensalada de apio ; 150 ; 1.5 ; Portion=100 ; N:13/5/3/2/0.9
Krautsalat | Coleslaw | Ensalada de col ; 90 ; 1.2 ; Portion=100 ; N:6.5/8/7/2/0.8
Kidneybohnen (Dose) | Kidney beans (canned) | Alubias rojas en lata ; 100 ; 7.0 ; Dose (abgetropft)=250 | EL=20 ; N:0.5/13/1/6.5/0.6
Weiße Bohnen (Dose) | White beans (canned) | Alubias blancas en lata ; 95 ; 6.5 ; Dose (abgetropft)=250 ; N:0.5/13/0.5/6/0.6
Kichererbsen (Dose) | Chickpeas (canned) | Garbanzos en lata ; 120 ; 7.0 ; Dose (abgetropft)=240 | EL=20 ; N:2/15/0.5/5/0.5
Schwarze Bohnen (Dose) | Black beans (canned) | Frijoles negros en lata ; 95 ; 6.0 ; Dose (abgetropft)=240 ; N:0.5/13/0.5/7/0.5
Baked Beans | Baked beans | Alubias con tomate ; 85 ; 5.0 ; Dose=415 | Portion=200 ; N:0.3/13/5/3.7/0.6
Kirschtomaten | Cherry tomatoes | Tomates cherry ; 20 ; 0.9 ; Stück=15 | Handvoll=100 ; N:0.3/3/3/1.3/0
Rispentomaten | Vine tomatoes | Tomates en rama ; 18 ; 0.9 ; Stück=90 ; N:0.2/2.6/2.6/1.2/0
Paprika (rot) | Red pepper | Pimiento rojo ; 31 ; 1 ; Stück=160 ; N:0.3/6/5/2/0
Paprika (gelb) | Yellow pepper | Pimiento amarillo ; 27 ; 1 ; Stück=160 ; N:0.2/5/4.5/1.6/0
Paprika (grün) | Green pepper | Pimiento verde ; 20 ; 0.9 ; Stück=160 ; N:0.2/3/2.4/1.7/0
Spitzpaprika | Pointed pepper | Pimiento largo ; 30 ; 1 ; Stück=100 ; N:0.3/5.5/4.5/2/0
Gurke (Snack) | Snack cucumber | Pepino snack ; 12 ; 0.6 ; Stück=60 ; N:0.1/2/1.5/0.5/0
Zucchini (gegrillt) | Grilled courgette | Calabacín a la plancha ; 40 ; 1.2 ; Portion=150 ; N:2.5/3/2/1/0.1
Brokkoli (gedünstet) | Steamed broccoli | Brócoli al vapor ; 35 ; 2.8 ; Portion=150 ; N:0.4/3/1.5/3/0
Blumenkohl (gedünstet) | Steamed cauliflower | Coliflor al vapor ; 23 ; 1.8 ; Portion=150 ; N:0.3/2.5/2/2.3/0
Karotten (gekocht) | Cooked carrots | Zanahorias cocidas ; 35 ; 0.8 ; Portion=150 ; N:0.2/6.5/4.5/3/0.1
Erbsen (gekocht) | Cooked peas | Guisantes cocidos ; 80 ; 5.4 ; Portion=150 ; N:0.4/10/4/5/0
Erbsen und Möhren (Dose) | Peas and carrots (canned) | Guisantes y zanahorias en lata ; 50 ; 3 ; Dose (abgetropft)=265 | Portion=150 ; N:0.4/6/3/3.5/0.6
Grüne Bohnen (gekocht) | Cooked green beans | Judías verdes cocidas ; 31 ; 1.9 ; Portion=150 ; N:0.2/5/2/2.5/0
Rosenkohl (gekocht) | Cooked Brussels sprouts | Coles de Bruselas cocidas ; 36 ; 3.5 ; Portion=150 ; N:0.5/3.5/2/4/0
Spargel (grün) | Green asparagus | Espárrago verde ; 20 ; 2.2 ; Stange=20 | Bund=500 ; N:0.2/2/1.5/2/0
Spargel (weiß) | White asparagus | Espárrago blanco ; 18 ; 1.9 ; Stange=60 | Portion=500 ; N:0.1/2/1.5/1.4/0
Spargel (Glas) | Jarred asparagus | Espárragos en conserva ; 17 ; 1.8 ; Stange=25 | Glas (abgetropft)=205 ; N:0.2/2/1.5/1.2/0.8
Rotkraut / Apfelrotkohl (Glas) | Red cabbage with apple (jar) | Lombarda con manzana ; 65 ; 1.2 ; Portion=150 | Glas=720 ; N:0.2/13/11/2/0.6
Sauerkraut (abgetropft) | Sauerkraut (drained) | Chucrut escurrido ; 20 ; 1.5 ; Portion=150 ; N:0.3/1/0.5/2.5/1.5
Maroni (geröstet) | Roasted chestnuts | Castañas asadas ; 200 ; 2.5 ; Stück=10 | Portion=100 ; N:2/42/10/8/0
Maroni (vorgegart, Packung) | Pre-cooked chestnuts | Castañas cocidas envasadas ; 170 ; 2.5 ; Packung=200 | Handvoll=50 ; N:1.5/36/8/5/0
Kürbis (Butternut, geröstet) | Roasted butternut squash | Calabaza asada ; 60 ; 1.2 ; Portion=200 ; N:1.5/10/3/2/0.1
Süßkartoffel (gebacken) | Baked sweet potato | Boniato asado ; 90 ; 2 ; Stück=200 ; N:0.1/20/6/3.3/0.1
Kartoffeln (mehlig) | Floury potatoes | Patatas harinosas ; 77 ; 2 ; Stück=120 | Portion=250 ; N:0.1/16/0.8/2/0
Kartoffeln (festkochend) | Waxy potatoes | Patatas para cocer ; 72 ; 2 ; Stück=100 | Portion=250 ; N:0.1/15/0.8/1.8/0
Kartoffeln (vorgekocht, Packung) | Pre-cooked potatoes | Patatas precocidas ; 75 ; 1.8 ; Packung=400 | Portion=250 ; N:0.1/16/0.8/1.8/0.2
Pellkartoffeln | Jacket potatoes | Patatas cocidas con piel ; 72 ; 2 ; Stück=100 ; N:0.1/15/0.8/1.8/0
Ofenkartoffel | Baked potato | Patata asada ; 95 ; 2.5 ; Stück=250 ; N:0.2/20/1/2.2/0.3
Bratkartoffeln (mit wenig Öl) | Pan-fried potatoes (little oil) | Patatas salteadas ; 120 ; 2.4 ; Portion=200 ; N:4.5/17/0.8/2/0.5
Kartoffelpüree (selbst gemacht) | Homemade mashed potatoes | Puré casero ; 95 ; 2 ; Portion=200 ; N:4/13/1.5/1.5/0.5
Blumenkohl-Kartoffel-Püree | Cauliflower-potato mash | Puré de coliflor y patata ; 60 ; 2 ; Portion=200 ; N:2.5/7/2/2/0.4
Pommes (Airfryer, ohne Öl) | Air-fried chips (no oil) | Patatas en freidora de aire ; 110 ; 2.5 ; Portion=200 ; N:1/22/0.5/2.5/0.4
Rote Bete (gekocht) | Cooked beetroot | Remolacha cocida ; 43 ; 1.7 ; Knolle=100 | Packung=500 ; N:0.2/8/7/2/0.2
Rettich | White radish | Rábano blanco ; 14 ; 0.6 ; Portion=100 ; N:0.1/2.5/2/1.5/0
Babyspinat | Baby spinach | Espinacas baby ; 23 ; 2.9 ; Handvoll=30 | Packung=125 ; N:0.4/1/0.5/2.5/0.2
Blattspinat (frisch) | Fresh leaf spinach | Espinacas frescas ; 23 ; 2.9 ; Handvoll=30 | Portion=150 ; N:0.4/1/0.5/2.5/0.2
Blattspinat (TK) | Frozen leaf spinach | Espinacas congeladas ; 20 ; 2.5 ; Portion=150 | Packung=450 ; N:0.4/0.8/0.4/2.2/0.2
Salatmischung (Tüte) | Bagged salad mix | Mezcla de ensaladas ; 17 ; 1.3 ; Portion=75 | Packung=150 ; N:0.3/1.8/1.5/1.5/0
Sprossen (gemischt) | Mixed sprouts | Brotes variados ; 30 ; 3 ; Handvoll=20 ; N:0.6/3.5/1.5/1.8/0
Zuckermais (Kolben, gekocht) | Cooked corn cob | Mazorca cocida ; 96 ; 3.4 ; Stück=180 ; N:1.5/17/3.5/2.7/0
Mais (Dose, abgetropft) | Canned sweetcorn (drained) | Maíz en lata escurrido ; 80 ; 2.5 ; Dose=140 | EL=15 ; N:1.2/14/4/2.5/0.4
Champignons (gebraten) | Fried mushrooms | Champiñones salteados ; 60 ; 3 ; Portion=150 ; N:4.5/1/0.5/2/0.3
Ofenchampignons | Oven-baked mushrooms | Champiñones al horno ; 55 ; 3.2 ; Portion=200 | Stück=20 ; N:3.8/1.2/0.5/2.2/0.5
Steinpilze (getrocknet) | Dried porcini | Boletus secos ; 300 ; 30 ; Handvoll=10 ; N:3/30/6/20/0.1
Pilzmischung (TK) | Frozen mixed mushrooms | Setas variadas congeladas ; 25 ; 2.5 ; Portion=150 ; N:0.4/2/0.5/2.5/0
Antipasti (Gemüse in Öl) | Vegetable antipasti in oil | Antipasti de verduras en aceite ; 150 ; 1.5 ; Portion=50 ; N:13/5/3/2/1
Paprika (geröstet, Glas) | Roasted peppers (jar) | Pimientos asados en conserva ; 30 ; 1 ; Portion=60 | Glas=290 ; N:0.3/5/4/2/0.8
Oliven (grün) | Green olives | Aceitunas verdes ; 145 ; 1 ; Stück=4 | Handvoll=30 ; N:14/1/0/3/2.8
Oliven (schwarz) | Black olives | Aceitunas negras ; 180 ; 1.6 ; Stück=4 | Handvoll=30 ; N:17/3/0/3/2
Silberzwiebeln | Pickled silverskin onions | Cebollitas en vinagre ; 30 ; 1 ; EL=15 ; N:0.1/6/5/1/1.5
Gemüsebrühe mit Einlage | Vegetable broth with veg | Caldo de verduras con verduras ; 20 ; 1 ; Tasse=250 ; N:0.5/2.5/1/0.5/0.8
Gemüse (gemischt, gedünstet) | Mixed vegetables (steamed) | Verduras variadas al vapor ; 45 ; 2.5 ; Portion=200 ; N:0.5/6/3.5/3/0.1
Ofengemüse (mit Öl) | Roast vegetables (with oil) | Verduras asadas con aceite ; 90 ; 2 ; Portion=200 ; N:6/7/4/2.5/0.4
Salat (gemischt, ohne Dressing) | Mixed salad (no dressing) | Ensalada mixta sin aliñar ; 18 ; 1.3 ; Schale=150 ; N:0.3/2/1.5/1.5/0
Spitzkohl | Pointed cabbage | Col puntiaguda ; 27 ; 1.5 ; Portion=200 | Kopf=800 ; N:0.2/4/3/2.5/0
Bärlauch | Wild garlic | Ajo de oso ; 25 ; 2.5 ; Handvoll=20 ; N:0.6/1.5/1/2/0

@Bäcker & Brot | Bakery & bread | Panadería ; 🥐
Brötchen / Semmel (Weizen) | Bread roll (white) | Panecillo ; 270 ; 9 ; Stück=60 | Hälfte=30 ; N:1.5/53/2.5/2.8/1.3
Vollkornbrötchen | Wholegrain roll | Panecillo integral ; 240 ; 9 ; Stück=70 | Hälfte=35 ; N:2.5/42/2.5/6.5/1.2
Körnerbrötchen | Seeded roll | Panecillo de semillas ; 260 ; 10 ; Stück=75 | Hälfte=38 ; N:5/42/2.5/6/1.3
Mohnbrötchen | Poppy seed roll | Panecillo de amapola ; 280 ; 10 ; Stück=60 ; N:4/49/2.5/4/1.3
Laugenbrezel | Pretzel | Pretzel ; 270 ; 8 ; Stück=90 ; N:2.5/54/1.5/2.5/2.4
Laugenstange | Pretzel stick | Barra de pretzel ; 270 ; 8 ; Stück=90 ; N:2.5/54/1.5/2.5/2.4
Laugenbrötchen | Pretzel roll | Panecillo de pretzel ; 270 ; 8 ; Stück=70 ; N:2.5/54/1.5/2.5/2.2
Brezel mit Butter | Buttered pretzel | Pretzel con mantequilla ; 310 ; 8 ; Stück=110 ; N:9/50/1.5/2.3/2.2
Croissant | Croissant | Cruasán ; 400 ; 8 ; Stück=60 ; N:21/43/8/2.5/1
Schokocroissant | Chocolate croissant | Napolitana de chocolate ; 420 ; 7 ; Stück=75 ; N:22/46/13/3/0.9
Laugencroissant | Pretzel croissant | Cruasán de pretzel ; 390 ; 8 ; Stück=70 ; N:21/44/6/2.5/1.8
Baguette | Baguette | Baguette ; 260 ; 8.5 ; Stück=250 | Scheibe=30 | halbes=125 ; N:1.5/52/2.5/3/1.5
Toastbrot | Toast / sandwich bread | Pan de molde ; 260 ; 8 ; Scheibe=25 ; N:3.5/48/5/3/1.2
Vollkorntoast | Wholegrain toast | Pan de molde integral ; 240 ; 9 ; Scheibe=28 ; N:4/40/4/6/1.1
Mischbrot | Mixed rye bread | Pan mixto ; 220 ; 6.5 ; Scheibe=45 ; N:1.5/44/2/5/1.2
Vollkornbrot | Wholegrain bread | Pan integral ; 220 ; 7 ; Scheibe=50 ; N:1.5/39/3/8/1.1
Roggenbrot | Rye bread | Pan de centeno ; 210 ; 6 ; Scheibe=45 ; N:1.2/41/2.5/7/1.2
Knäckebrot | Crispbread | Pan crujiente ; 340 ; 10 ; Scheibe=10 ; N:2/67/2.5/15/1
Zwieback | Rusk | Biscote ; 400 ; 10 ; Stück=10 ; N:5/76/12/4/0.6
Salamibrötchen (Bäcker) | Salami roll (bakery) | Bocadillo de salami ; 270 ; 11 ; Stück=110 | Hälfte=55 ; N:9/33/2/2/1.8
Käsebrötchen (Bäcker) | Cheese roll (bakery) | Bocadillo de queso ; 260 ; 11 ; Stück=110 | Hälfte=55 ; N:7/36/2/2/1.5
Schinkenbrötchen (Bäcker) | Ham roll (bakery) | Bocadillo de jamón york ; 240 ; 12 ; Stück=110 | Hälfte=55 ; N:5/33/2/2/1.6
Käse-Schinken-Brötchen | Ham & cheese roll | Bocadillo mixto ; 260 ; 12 ; Stück=120 | Hälfte=60 ; N:7/33/2/2/1.6
Leberkäsbrötchen | Leberkäse roll | Bocadillo de leberkäse ; 270 ; 10 ; Stück=160 ; N:13/30/2/1.5/1.8
Schnitzelbrötchen | Schnitzel sandwich | Bocadillo de escalope ; 260 ; 12 ; Stück=180 ; N:9/30/2/2/1.4
Thunfischbrötchen | Tuna sandwich | Bocadillo de atún ; 230 ; 12 ; Stück=140 ; N:7/30/2.5/2/1.3
Eibrötchen | Egg sandwich | Bocadillo de huevo ; 230 ; 10 ; Stück=110 ; N:8/30/2/2/1.2
Lachsbrötchen | Salmon sandwich | Bocadillo de salmón ; 230 ; 12 ; Stück=120 ; N:7/30/2/2/1.6
Mozzarella-Tomate-Baguette | Mozzarella-tomato baguette | Baguette de mozzarella y tomate ; 240 ; 10 ; Stück=200 ; N:8/32/2.5/2/1.2
Käsestange | Cheese stick (pastry) | Barrita de queso ; 330 ; 13 ; Stück=100 ; N:15/36/2/2/1.6
Pizzaschnecke | Pizza roll (pastry) | Caracola de pizza ; 280 ; 9 ; Stück=120 ; N:12/34/4/2/1.3
Pizza vom Bäcker (Stück) | Bakery pizza (slice) | Porción de pizza (panadería) ; 250 ; 10 ; Stück=150 ; N:9/31/3.5/2/1.3
Zwiebelkuchen | Onion tart | Tarta de cebolla ; 250 ; 6 ; Stück=150 ; N:14/24/4/1.5/0.9
Quiche Lorraine | Quiche Lorraine | Quiche Lorraine ; 290 ; 9 ; Stück=150 ; N:19/21/2.5/1/1
Berliner / Krapfen | Doughnut (jam-filled) | Berlinesa ; 350 ; 6 ; Stück=70 ; N:17/44/17/1.5/0.5
Donut | Donut | Dónut ; 400 ; 5 ; Stück=60 ; N:22/45/18/1.5/0.6
Plunderteilchen | Danish pastry | Bollería danesa ; 380 ; 6 ; Stück=90 ; N:20/44/16/1.5/0.6
Apfeltasche | Apple turnover | Empanadilla de manzana ; 330 ; 4 ; Stück=100 ; N:17/40/15/1.5/0.5
Nussschnecke | Nut swirl | Caracola de nueces ; 410 ; 7 ; Stück=100 ; N:22/46/20/2.5/0.4
Zimtschnecke | Cinnamon roll | Rollo de canela ; 380 ; 6 ; Stück=90 ; N:17/52/22/2/0.6
Franzbrötchen | Franzbrötchen (cinnamon pastry) | Franzbrötchen ; 390 ; 7 ; Stück=80 ; N:19/49/20/2/0.7
Rosinenbrötchen | Raisin bun | Bollo de pasas ; 290 ; 8 ; Stück=70 ; N:6/50/15/2.5/0.8
Muffin (Schoko) | Chocolate muffin | Muffin de chocolate ; 420 ; 6 ; Stück=100 ; N:22/50/30/2/0.6
Muffin (Blaubeer) | Blueberry muffin | Muffin de arándanos ; 370 ; 5 ; Stück=100 ; N:17/48/26/1.5/0.6
Butterkuchen | Butter cake | Bizcocho de mantequilla ; 380 ; 6 ; Stück=90 ; N:18/48/20/1.5/0.5
Streuselkuchen | Crumble cake | Tarta de crumble ; 390 ; 5 ; Stück=100 ; N:18/54/25/1.5/0.4
Käsekuchen | Cheesecake | Tarta de queso ; 250 ; 7 ; Stück=130 ; N:12/25/17/0.5/0.4
Apfelkuchen | Apple cake | Tarta de manzana ; 230 ; 3 ; Stück=130 ; N:10/32/18/1.5/0.2
Schwarzwälder Kirschtorte | Black Forest cake | Tarta Selva Negra ; 300 ; 4 ; Stück=130 ; N:18/30/22/1/0.2
Bienenstich | Bee sting cake | Bienenstich ; 360 ; 5 ; Stück=110 ; N:20/40/22/1.5/0.4
Marmorkuchen | Marble cake | Bizcocho marmolado ; 400 ; 6 ; Stück=70 ; N:20/50/30/1.5/0.5
Mohnkuchen | Poppy seed cake | Tarta de amapola ; 350 ; 7 ; Stück=100 ; N:18/38/22/4/0.3
Apfelstrudel | Apple strudel | Strudel de manzana ; 250 ; 3 ; Stück=150 ; N:11/33/17/1.5/0.2
Brownie | Brownie | Brownie ; 450 ; 5 ; Stück=60 ; N:25/52/38/2.5/0.3
Amerikaner | Amerikaner (iced cookie) | Amerikaner ; 380 ; 5 ; Stück=80 ; N:12/64/35/1/0.6
Cookie | Cookie | Galleta grande ; 480 ; 5 ; Stück=40 ; N:23/63/35/2/0.6
Waffel | Waffle | Gofre ; 400 ; 6 ; Stück=60 ; N:20/50/24/1.5/0.5
Lebkuchen | Gingerbread | Pan de jengibre ; 370 ; 5 ; Stück=30 ; N:8/70/45/3/0.4
Stollen | Stollen | Stollen ; 400 ; 6 ; Scheibe=60 ; N:18/52/30/3/0.4
Bananenbrot | Banana bread | Pan de plátano ; 330 ; 5 ; Scheibe=70 ; N:13/48/25/2.5/0.6
Magdalena | Magdalena (Spanish muffin) | Magdalena ; 430 ; 6 ; Stück=30 ; N:23/50/28/1/0.6
Churros | Churros | Churros ; 380 ; 5 ; Stück=25 | Portion=150 ; N:18/48/5/2/0.8
Churros mit Schokolade | Churros with chocolate | Churros con chocolate ; 300 ; 5 ; Portion=300 ; N:14/38/14/2/0.5
Pan con tomate | Pan con tomate | Pan con tomate ; 220 ; 6 ; Stück=100 ; N:7/32/3/2.5/1
Ensaimada | Ensaimada | Ensaimada ; 420 ; 7 ; Stück=80 ; N:22/47/18/1.5/0.6
Stroopwafel | Stroopwafel | Stroopwafel ; 470 ; 4.0 ; Stück=30 | Mini=8 ; N:21/67/38/1.5/0.6
Poffertjes | Poffertjes | Poffertjes ; 250 ; 6.0 ; Portion (12 Stück)=150 | Stück=12 ; N:7/39/10/1.5/0.5
Poffertjes mit Puderzucker & Butter | Poffertjes with sugar & butter | Poffertjes con azúcar y mantequilla ; 320 ; 5.5 ; Portion (12 Stück)=180 ; N:13/43/18/1.5/0.5
Oliebollen | Oliebollen | Oliebollen ; 340 ; 5.5 ; Stück=70 ; N:16/42/10/2/0.4
Appeltaart | Dutch apple pie | Tarta de manzana holandesa ; 260 ; 3.0 ; Stück=140 ; N:12/35/20/1.8/0.2
Tompouce | Tompouce | Tompouce ; 330 ; 3.5 ; Stück=110 ; N:18/37/22/0.6/0.3
Gevulde koek | Almond-filled cookie | Galleta rellena de almendra ; 440 ; 7.0 ; Stück=80 ; N:22/52/33/3/0.3
Ontbijtkoek | Dutch spiced cake | Ontbijtkoek ; 320 ; 4.0 ; Scheibe=25 ; N:1.5/71/37/3.5/0.6
Krentenbol | Currant bun | Bollo de pasas ; 275 ; 8.0 ; Stück=60 ; N:4/52/15/3/0.9
Belgische Waffel | Belgian waffle | Gofre belga ; 410 ; 6.0 ; Stück=90 ; N:21/47/18/1.5/0.5
Speculoos | Speculoos cookies | Galletas speculoos ; 485 ; 5.5 ; Stück=8 ; N:20/70/35/2.5/0.8
Mandelhörnchen | Almond crescent | Cuerno de almendra ; 450 ; 8.5 ; Stück=80 ; N:22/50/38/4/0.1
Kopenhagener | Danish pastry | Danés ; 400 ; 6.0 ; Stück=100 ; N:21/46/18/1.5/0.5
Puddingbrezel | Custard pretzel pastry | Lazo de crema ; 330 ; 5.0 ; Stück=110 ; N:15/41/16/1.5/0.5
Quarkbällchen | Quark balls | Buñuelos de requesón ; 390 ; 7.0 ; Stück=25 ; N:20/43/15/1/0.4
Krapfen mit Vanille | Custard doughnut | Berlina de crema ; 350 ; 6.0 ; Stück=80 ; N:17/43/15/1.5/0.5
Eclair | Eclair | Éclair ; 262 ; 6.0 ; Stück=80 ; N:15/25/15/0.5/0.4
Windbeutel | Cream puff | Profiterol grande ; 300 ; 5.0 ; Stück=80 ; N:22/20/12/0.5/0.3
Florentiner | Florentine | Florentina ; 500 ; 8.0 ; Stück=30 ; N:29/50/40/3/0.1
Bagel (natur) | Plain bagel | Bagel ; 260 ; 10 ; Stück=90 ; N:1.5/50/4/2.5/1.2
Ciabatta | Ciabatta | Chapata ; 270 ; 9 ; Stück=80 | Scheibe=30 ; N:3/51/1.5/2.5/1.5
Fladenbrot | Flatbread | Pan de pita turco ; 270 ; 9 ; Viertel=100 ; N:2/54/2/2.5/1.2
Pita | Pita bread | Pan de pita ; 275 ; 9 ; Stück=60 ; N:1.2/55/2/2.2/1.1
Naan | Naan | Pan naan ; 300 ; 9 ; Stück=90 ; N:7/49/3/2/1.2
Tortilla-Wrap | Tortilla wrap | Tortilla de trigo ; 310 ; 8.5 ; Stück=60 ; N:8/51/3/3/1.4
Dinkelbrötchen | Spelt roll | Panecillo de espelta ; 250 ; 10 ; Stück=65 ; N:2/45/2/5/1.2
Brioche | Brioche | Brioche ; 380 ; 8 ; Scheibe=30 | Stück=50 ; N:15/52/12/2/1
Hefezopf | Sweet plaited bread | Trenza dulce ; 330 ; 8 ; Scheibe=45 ; N:9/52/12/2/0.8
Pumpernickel | Pumpernickel | Pumpernickel ; 190 ; 5.5 ; Scheibe=40 ; N:1/37/5/9/1.1
Toastbrötchen | Toast rolls | Panecillos de molde ; 260 ; 8 ; Stück=45 ; N:3.5/48/5/3/1.2
Burger-Brötchen | Burger bun | Pan de hamburguesa ; 270 ; 9 ; Stück=60 ; N:4/49/6/2.5/1.2
Hot-Dog-Brötchen | Hot dog bun | Pan de perrito ; 270 ; 8 ; Stück=50 ; N:4/49/6/2.5/1.2
Wasa Knäckebrot | Wasa crispbread | Wasa ; 335 ; 9 ; Scheibe=11 ; N:2/64/2.5/17/1.1
Grissini | Breadsticks | Picos de pan ; 410 ; 12 ; Stück=5 ; N:9/69/3/3/2.2
Piadina | Piadina | Piadina ; 320 ; 8 ; Stück=100 ; N:9/50/2/2.5/1.4
Picos (Brotsticks) | Spanish breadsticks | Picos ; 420 ; 12 ; Handvoll=20 ; N:12/66/2/3/1.8
Torrijas | Torrijas | Torrijas ; 260 ; 6 ; Stück=90 ; N:8/40/18/1.5/0.4
Rosquillas | Rosquillas | Rosquillas ; 420 ; 6 ; Stück=30 ; N:17/59/27/1.5/0.4
Mantecados | Mantecados | Mantecados ; 530 ; 6 ; Stück=25 ; N:30/58/25/2/0.2
Polvorones | Polvorones | Polvorones ; 530 ; 6 ; Stück=30 ; N:30/58/25/2/0.2
Roscón de Reyes | Roscón de Reyes | Roscón de Reyes ; 340 ; 7 ; Stück=100 ; N:10/54/20/2/0.5
Vollkornbrot (Scheibe) | Wholegrain bread (slice) | Pan integral (rebanada) ; 215 ; 7 ; Scheibe=50 ; N:1.5/38/3/8/1.1
Vollkorn-Toast | Wholegrain toast bread | Pan de molde integral ; 245 ; 9 ; Scheibe=35 ; N:4/40/4/6/1.1
Eiweißbrot | Protein bread | Pan proteico ; 260 ; 22 ; Scheibe=40 ; N:12/7/2/11/1.2
Low-Carb-Brot | Low-carb bread | Pan bajo en hidratos ; 270 ; 20 ; Scheibe=40 ; N:15/6/2/12/1.2
Roggenmischbrot | Rye-wheat bread | Pan mixto de centeno ; 220 ; 6.5 ; Scheibe=45 ; N:1.5/44/2/5/1.2
Bauernbrot | Farmhouse bread | Pan de payés ; 230 ; 7 ; Scheibe=50 ; N:1.5/46/2/5/1.3
Dinkelbrot | Spelt bread | Pan de espelta ; 240 ; 9 ; Scheibe=45 ; N:2/46/2/5/1.2
Sonnenblumenkernbrot | Sunflower seed bread | Pan de pipas ; 260 ; 9 ; Scheibe=45 ; N:7/37/2.5/6/1.2
Schwarzbrot | Black bread | Pan negro ; 200 ; 6 ; Scheibe=45 ; N:1.2/38/3/8/1.1
Knäckebrot (Vollkorn) | Wholegrain crispbread | Pan crujiente integral ; 350 ; 10 ; Scheibe=10 ; N:2.5/62/2/16/1
Semmel / Kaisersemmel | Kaiser roll | Panecillo kaiser ; 270 ; 9 ; Stück=55 ; N:1.5/53/2.5/2.8/1.3
Kornspitz | Kornspitz roll | Kornspitz ; 270 ; 10 ; Stück=70 ; N:3/47/2/5/1.6
Salzstangerl | Salt stick roll | Barrita de sal ; 270 ; 9 ; Stück=70 ; N:3/50/2/2.5/2.5
Mohnweckerl | Poppy seed roll | Panecillo de amapola ; 290 ; 10 ; Stück=60 ; N:4/49/2.5/4/1.3
Käsebrötchen | Cheese roll | Panecillo con queso ; 300 ; 13 ; Stück=80 ; N:9/37/2/2/1.6
Mehrkornbrötchen | Multigrain roll | Panecillo multicereal ; 260 ; 10 ; Stück=70 ; N:4/44/2.5/5/1.3
Vollkorn-Wrap | Wholegrain wrap | Wrap integral ; 300 ; 9 ; Stück=40 | Stück (groß)=60 ; N:7/44/3/7/1.3
Low-Carb-Wrap | Low-carb wrap | Wrap bajo en hidratos ; 250 ; 20 ; Stück=40 ; N:9/15/2/20/1.4
Pita (Vollkorn) | Wholegrain pita | Pan de pita integral ; 265 ; 10 ; Stück=60 ; N:1.7/48/2/6/1.1
Tortilla (Mais) | Corn tortilla | Tortilla de maíz ; 220 ; 5.7 ; Stück=30 ; N:3/44/1/5/0.2
Taco-Schalen | Taco shells | Tacos crujientes ; 480 ; 6 ; Stück=11 ; N:23/60/1/6/1.3
Sushi-Reis-Papier / Nori | Nori sheet | Alga nori ; 330 ; 40 ; Blatt=3 ; N:4/40/3/30/1.5
Croissant (Butter) | Butter croissant | Cruasán de mantequilla ; 420 ; 8 ; Stück=60 ; N:22/45/8/2.5/1
Berliner | Doughnut (jam) | Berlina ; 350 ; 6 ; Stück=80 ; N:17/44/17/1.5/0.5
Donut mit Glasur | Glazed doughnut | Dónut glaseado ; 420 ; 5 ; Stück=60 ; N:22/50/25/1.5/0.6
Muffin (Bäckerei) | Bakery muffin | Magdalena de panadería ; 400 ; 5.5 ; Stück=110 ; N:20/50/27/1.5/0.6
Cookie (Bäckerei) | Bakery cookie | Galleta de panadería ; 470 ; 5 ; Stück=60 ; N:23/61/33/2/0.6
Käsekuchen (Stück) | Cheesecake (slice) | Tarta de queso (porción) ; 260 ; 7 ; Stück=120 ; N:13/26/18/0.5/0.4
Topfenstrudel | Quark strudel | Strudel de requesón ; 260 ; 8 ; Stück=150 ; N:11/31/15/1/0.3
Sachertorte | Sachertorte | Tarta Sacher ; 380 ; 5 ; Stück=100 ; N:18/47/38/3/0.2
Linzer Torte | Linzer torte | Tarta Linzer ; 420 ; 6 ; Stück=90 ; N:22/50/25/3/0.2
Zitronenkuchen | Lemon cake | Bizcocho de limón ; 390 ; 5 ; Stück=70 ; N:20/47/30/1/0.4
Rührkuchen | Pound cake | Bizcocho ; 400 ; 6 ; Stück=70 ; N:20/50/28/1.2/0.5
Obstkuchen (Blech) | Fruit tray bake | Tarta de fruta ; 220 ; 3.5 ; Stück=120 ; N:8/33/18/1.8/0.2
Donauwelle | Donauwelle cake | Pastel Donauwelle ; 360 ; 5 ; Stück=110 ; N:20/40/28/1.5/0.3
Krapfen (Faschingskrapfen) | Carnival doughnut | Krapfen de carnaval ; 340 ; 6 ; Stück=75 ; N:17/42/15/1.5/0.5
Palatschinke (pur) | Austrian crêpe (plain) | Palatschinke ; 200 ; 7 ; Stück=70 ; N:7/26/5/1/0.3
Palatschinke mit Marmelade | Austrian crêpe with jam | Palatschinke con mermelada ; 250 ; 6 ; Stück=90 ; N:6/39/15/1/0.3
Waffel (Belgisch, Bäckerei) | Bakery waffle | Gofre de panadería ; 400 ; 6 ; Stück=100 ; N:21/47/18/1.5/0.5
Mestemacher Vollkornbrot | Mestemacher wholegrain bread | Pan integral Mestemacher ; 200 ; 6 ; Scheibe=50 ; N:1.2/37/3/8/1.1
Harry Vollkorn Toast | Harry wholegrain toast | Pan de molde integral Harry ; 240 ; 9 ; Scheibe=27 ; N:4/40/4/6/1.1
Harry Sandwich | Harry sandwich bread | Pan de sándwich Harry ; 260 ; 8 ; Scheibe=33 ; N:3.5/47/5/3/1.2
Lieken Urkorn | Lieken Urkorn bread | Pan Lieken Urkorn ; 230 ; 7 ; Scheibe=50 ; N:2/38/3/8/1.1
Golden Toast Buttertoast | Golden Toast butter toast | Pan de molde Golden Toast ; 270 ; 8 ; Scheibe=25 ; N:4.5/49/5/2.5/1.1
Mission Wraps Original | Mission wraps original | Wraps Mission original ; 300 ; 8 ; Stück=62 ; N:7/50/3/3/1.4
Mission Wraps Vollkorn | Mission wholegrain wraps | Wraps integrales Mission ; 290 ; 9 ; Stück=62 ; N:7/45/2.5/6/1.3
Bimbo Pan Integral | Bimbo wholemeal bread | Pan integral Bimbo ; 245 ; 10 ; Scheibe=27 ; N:3.5/40/5/7/1.1
Burgerbrötchen Brioche | Brioche burger bun | Pan de hamburguesa brioche ; 310 ; 9 ; Stück=60 ; N:7/51/8/2.5/1.2
American Sandwich (Harry) | American sandwich bread | Pan americano ; 260 ; 8 ; Scheibe=30 ; N:3.5/47/5/3/1.2
Brezen vom Vortag (für Knödel) | Day-old pretzels (for dumplings) | Pretzels del día anterior (para albóndigas) ; 280 ; 8 ; Stück=85 ; N:2.5/56/1.5/2.5/2.4
Knödelbrot | Bread cubes for dumplings | Pan para albóndigas ; 270 ; 9 ; Portion=250 ; N:2/54/2/3/1.3
Mohnschnecke | Poppy seed swirl | Caracola de amapola ; 380 ; 7 ; Stück=100 ; N:18/46/22/3.5/0.4
Zimtschnecke (Bäcker) | Cinnamon roll (bakery) | Rollo de canela (panadería) ; 380 ; 6 ; Stück=100 ; N:17/52/22/2/0.6
Nussschnecke (Bäcker) | Nut swirl (bakery) | Caracola de nueces (panadería) ; 410 ; 7 ; Stück=110 ; N:22/46/20/2.5/0.4
Puddingschnecke | Custard swirl | Caracola de crema ; 330 ; 6 ; Stück=110 ; N:15/42/16/1.5/0.5
Rosinenschnecke | Raisin swirl | Caracola de pasas ; 340 ; 6 ; Stück=100 ; N:13/50/20/2/0.5
Quarktasche | Quark pastry | Hojaldre de requesón ; 330 ; 8 ; Stück=110 ; N:16/37/13/1/0.5
Kirschtasche | Cherry turnover | Empanadilla de cereza ; 320 ; 4 ; Stück=110 ; N:15/41/14/1.5/0.5
Butter-Croissant | Butter croissant | Croissant de mantequilla ; 410 ; 8 ; Stück=60 ; N:21/44/8/2.5/1
Schoko-Croissant | Chocolate croissant | Croissant de chocolate ; 420 ; 7 ; Stück=75 ; N:22/46/13/3/0.9
Nougat-Croissant | Nougat croissant | Croissant de turrón ; 430 ; 7 ; Stück=80 ; N:22/50/20/2.5/0.8
Sesambrötchen | Sesame roll | Panecillo de sésamo ; 290 ; 9 ; Stück=55 ; N:5/50/2.5/3/1.3
Kürbiskernbrötchen | Pumpkin seed roll | Panecillo de pipas de calabaza ; 300 ; 11 ; Stück=70 ; N:8/42/2.5/5/1.3
Kaiserbrötchen / Kaisersemmel | Kaiser roll | Panecillo Kaiser ; 270 ; 8 ; Stück=55 ; N:1.5/53/2.5/2.8/1.3
Milchbrötchen | Milk roll | Panecillo de leche ; 320 ; 8 ; Stück=50 ; N:10/49/10/2/0.9
Krapfen / Berliner mit Marmelade | Jam doughnut | Berlinesa de mermelada ; 360 ; 6 ; Stück=75 ; N:17/46/18/1.5/0.5
Berliner mit Vanillefüllung | Custard-filled doughnut | Berlinesa de crema ; 370 ; 6 ; Stück=80 ; N:18/44/17/1.5/0.5
Donut Schoko | Chocolate doughnut | Donut de chocolate ; 420 ; 5 ; Stück=65 ; N:22/49/25/2/0.5
Streuselschnecke | Crumble swirl | Caracola con crumble ; 390 ; 6 ; Stück=100 ; N:18/52/22/1.5/0.5
Plunderteilchen mit Pudding | Danish with custard | Danés con crema ; 350 ; 6 ; Stück=110 ; N:18/41/16/1.5/0.5
Laugenbrezel mit Butter | Pretzel with butter | Pretzel con mantequilla ; 330 ; 8 ; Stück=100 ; N:10/50/1.5/2.3/2.2
Käselaugenstange | Cheese pretzel stick | Barrita de pretzel con queso ; 320 ; 12 ; Stück=100 ; N:14/34/2/2/2
Schinken-Käse-Croissant | Ham and cheese croissant | Croissant de jamón y queso ; 360 ; 12 ; Stück=110 ; N:21/29/6/2/1.6
Belegtes Vollkornbrötchen mit Käse | Wholegrain roll with cheese | Panecillo integral con queso ; 260 ; 13 ; Stück=130 ; N:8/33/2.5/4.5/1.4
Roggenbrot (Scheibe) | Rye bread (slice) | Pan de centeno (rebanada) ; 210 ; 6 ; Scheibe=50 ; N:1.2/41/2.5/7/1.2
Bauernbrot (Scheibe) | Farmhouse bread (slice) | Pan de campo (rebanada) ; 230 ; 7 ; Scheibe=50 ; N:1.5/46/2/5/1.3
Sauerteigbrot (Scheibe) | Sourdough bread (slice) | Pan de masa madre (rebanada) ; 240 ; 8 ; Scheibe=50 ; N:1.5/47/2/3/1.3
Ciabatta (Stück) | Ciabatta (piece) | Ciabatta (pieza) ; 260 ; 9 ; Stück=80 ; N:3/49/1.5/2.5/1.4

@Imbiss & Fast Food | Takeaway & fast food | Comida rápida ; 🍔
Döner Kebab | Doner kebab | Kebab ; 180 ; 10 ; Stück=400 | halber=200 ; N:8/17/2/1.5/1.3
Dürüm | Dürüm wrap | Dürüm ; 190 ; 10 ; Stück=400 ; N:8/19/2/1.5/1.3
Lahmacun | Lahmacun | Lahmacun ; 200 ; 8 ; Stück=250 ; N:7/25/3/2/1.1
Falafel-Tasche | Falafel pita | Pita de falafel ; 200 ; 7 ; Stück=350 ; N:8/25/3/3.5/1
Falafel (einzeln) | Falafel (single) | Falafel (unidad) ; 330 ; 13 ; Stück=20 ; N:18/30/2/5/1.2
Currywurst mit Soße | Currywurst | Currywurst ; 240 ; 10 ; Portion=250 ; N:18/8/6/0.5/1.8
Currywurst mit Pommes | Currywurst with fries | Currywurst con patatas ; 220 ; 6 ; Portion=450 ; N:14/18/3/1.5/1.2
Pommes frites | French fries | Patatas fritas ; 290 ; 3.4 ; kleine Portion=100 | Portion=150 | große Portion=200 ; N:15/35/0.5/3.5/0.6
Pommes rot-weiß | Fries with ketchup & mayo | Patatas con kétchup y mayonesa ; 330 ; 3 ; Portion=200 ; N:18/33/3/3/0.8
Bratwurst | Bratwurst | Salchicha bratwurst ; 300 ; 13 ; Stück=120 ; N:26/1.5/0.5/0/1.9
Bratwurst im Brötchen | Bratwurst in a roll | Bratwurst en panecillo ; 290 ; 12 ; Stück=180 ; N:17/22/2/1/1.7
Hamburger | Hamburger | Hamburguesa ; 250 ; 12 ; Stück=110 ; N:10/28/6/1.5/1.2
Cheeseburger | Cheeseburger | Hamburguesa con queso ; 260 ; 13 ; Stück=120 ; N:12/26/6/1.2/1.4
Big Mac (McDonald's) | Big Mac (McDonald's) | Big Mac (McDonald's) ; 230 ; 12 ; Stück=215 ; N:12/19/4.5/1.5/1
McChicken (McDonald's) | McChicken (McDonald's) | McChicken (McDonald's) ; 240 ; 10 ; Stück=170 ; N:12/22/3/1.5/1.1
McFlurry (McDonald's) | McFlurry (McDonald's) | McFlurry (McDonald's) ; 190 ; 4 ; Becher=180 ; N:6/30/26/0.5/0.3
Whopper (Burger King) | Whopper (Burger King) | Whopper (Burger King) ; 220 ; 10 ; Stück=280 ; N:13/17/4/1.5/1
Chicken Nuggets | Chicken nuggets | Nuggets de pollo ; 260 ; 15 ; Stück=17 | 6er=100 | 9er=150 ; N:15/16/0.5/1/1.3
Chicken Burger | Chicken burger | Hamburguesa de pollo ; 240 ; 12 ; Stück=180 ; N:11/23/3/1.5/1.1
KFC Hähnchenteil | KFC chicken piece | Pieza de pollo KFC ; 250 ; 20 ; Stück=120 ; N:15/8/0/0.5/1.4
Hot Dog | Hot dog | Perrito caliente ; 250 ; 10 ; Stück=150 ; N:13/23/5/1/1.4
Pizza Margherita | Pizza margherita | Pizza margarita ; 230 ; 10 ; ganze Pizza=450 | Stück (1/8)=56 | Stück (1/6)=75 ; N:8/30/3/2/1.1
Pizza Salami | Pepperoni / salami pizza | Pizza de salami ; 260 ; 11 ; ganze Pizza=470 | Stück (1/8)=59 | Stück (1/6)=78 ; N:11/29/3/2/1.4
Pizza Tonno | Tuna pizza | Pizza de atún ; 240 ; 12 ; ganze Pizza=480 | Stück (1/8)=60 ; N:9/28/3/2/1.2
Pizza Funghi | Mushroom pizza | Pizza de champiñones ; 220 ; 10 ; ganze Pizza=470 | Stück (1/8)=59 ; N:8/28/3/2/1.1
Pizza Hawaii | Hawaiian pizza | Pizza hawaiana ; 230 ; 11 ; ganze Pizza=480 | Stück (1/8)=60 ; N:8/28/5/2/1.2
Pizza Quattro Formaggi | Four cheese pizza | Pizza cuatro quesos ; 280 ; 13 ; ganze Pizza=450 | Stück (1/8)=56 ; N:13/27/3/1.5/1.3
Pizza Spinat | Spinach pizza | Pizza de espinacas ; 210 ; 9 ; ganze Pizza=480 | Stück (1/8)=60 ; N:8/26/3/2/1
Tiefkühlpizza | Frozen pizza | Pizza congelada ; 230 ; 9 ; ganze Pizza=350 | halbe=175 ; N:9/28/3.5/2/1.2
Ristorante Pizza (Dr. Oetker) | Ristorante pizza (Dr. Oetker) | Pizza Ristorante (Dr. Oetker) ; 240 ; 10 ; ganze Pizza=330 | halbe=165 ; N:10/27/3.5/2/1.2
Steinofen Pizza (Wagner) | Stone-baked pizza (Wagner) | Pizza Steinofen (Wagner) ; 230 ; 9 ; ganze Pizza=350 | halbe=175 ; N:9/28/4/2/1.2
Flammkuchen | Tarte flambée | Tarta flambeada ; 250 ; 8 ; ganzer=350 | Stück=60 ; N:13/26/3/1.5/1.2
Calzone | Calzone | Calzone ; 240 ; 11 ; Stück=400 ; N:10/26/3/1.5/1.2
Frühlingsrolle | Spring roll | Rollito de primavera ; 220 ; 5 ; Stück=60 | Mini=20 ; N:11/25/3/2/1.2
Sushi Maki | Sushi maki | Sushi maki ; 150 ; 5 ; Stück=25 ; N:1/29/5/1/0.8
Sushi Nigiri | Sushi nigiri | Sushi nigiri ; 160 ; 7 ; Stück=35 ; N:1.5/28/5/0.5/0.8
Sushi Inside-Out Roll | Sushi inside-out roll | Uramaki ; 170 ; 5 ; Stück=30 ; N:4/27/5/1/0.8
Gebratene Nudeln | Fried noodles | Fideos salteados ; 160 ; 6 ; Portion=400 ; N:6/21/3/1.5/1
Gebratener Reis | Fried rice | Arroz frito ; 170 ; 5 ; Portion=400 ; N:6/24/2/1/0.9
Chicken Curry mit Reis | Chicken curry with rice | Curry de pollo con arroz ; 150 ; 8 ; Portion=450 ; N:5/19/2.5/1/0.6
Pad Thai | Pad thai | Pad thai ; 170 ; 7 ; Portion=400 ; N:7/21/5/1/1
Knusprige Ente mit Reis | Crispy duck with rice | Pato crujiente con arroz ; 190 ; 9 ; Portion=450 ; N:9/19/4/0.5/0.8
Burrito | Burrito | Burrito ; 200 ; 9 ; Stück=300 ; N:7/25/2/3/0.9
Taco | Taco | Taco ; 220 ; 9 ; Stück=90 ; N:11/22/2/3/0.8
Nachos mit Käse | Nachos with cheese | Nachos con queso ; 330 ; 8 ; Portion=150 ; N:18/33/2/3/1.2
Wrap mit Hähnchen | Chicken wrap | Wrap de pollo ; 200 ; 11 ; Stück=250 ; N:7/22/2/2/0.9
Poke Bowl | Poke bowl | Poke bowl ; 140 ; 8 ; Schale=400 ; N:4/18/4/1.5/0.8
Ramen | Ramen | Ramen ; 90 ; 5 ; Schale=600 ; N:3/11/1/0.5/1
Gyros-Teller mit Pommes | Gyros plate with fries | Plato de gyros con patatas ; 230 ; 12 ; Portion=500 ; N:12/18/1/2/1
Gyros Pita | Gyros pita | Pita de gyros ; 220 ; 11 ; Stück=350 ; N:9/23/2/2/1
Schnitzel mit Pommes | Schnitzel with fries | Escalope con patatas ; 240 ; 12 ; Portion=450 ; N:12/20/0.5/2/0.8
Fischbrötchen | Fish sandwich | Bocadillo de pescado ; 220 ; 11 ; Stück=150 ; N:8/26/3/1.5/1.4
Backfisch | Battered fish | Pescado rebozado ; 230 ; 12 ; Portion=200 ; N:13/16/0.5/1/0.6
Fish & Chips | Fish & chips | Fish & chips ; 230 ; 9 ; Portion=400 ; N:11/22/0.5/2/0.6
Kartoffelpuffer / Reibekuchen | Potato pancakes | Tortitas de patata ; 200 ; 3 ; Stück=80 ; N:11/22/1/2/0.6
Crêpe mit Nutella | Crêpe with Nutella | Crep de Nutella ; 300 ; 6 ; Stück=150 ; N:14/37/20/2/0.3
Bagel (belegt) | Bagel (filled) | Bagel relleno ; 250 ; 11 ; Stück=180 ; N:8/30/3/2/1.3
Subway Sandwich (15 cm) | Subway sandwich (6 inch) | Sándwich Subway (15 cm) ; 200 ; 10 ; Stück=230 ; N:5/28/4/2/1.1
Bocadillo de jamón | Serrano ham sandwich | Bocadillo de jamón ; 250 ; 12 ; Stück=200 ; N:7/30/2/2/2.2
Bocadillo de calamares | Squid sandwich | Bocadillo de calamares ; 260 ; 10 ; Stück=250 ; N:10/31/2/1.5/1.3
Empanada | Empanada | Empanada ; 280 ; 9 ; Stück=120 ; N:15/28/2/1.5/1
Bitterballen | Bitterballen | Bitterballen ; 270 ; 8 ; Stück=25 | Portion (6)=150 ; N:17/20/1/1/1.2
Kroket (NL) | Dutch croquette | Croqueta holandesa ; 245 ; 7 ; Stück=70 ; N:15/20/1/1/1.1
Broodje kroket | Croquette sandwich | Bocadillo de croqueta ; 260 ; 8 ; Stück=140 ; N:12/30/2/1.5/1.2
Frikandel | Frikandel | Frikandel ; 270 ; 12 ; Stück=70 ; N:19/11/2/0.5/1.6
Frikandel speciaal | Frikandel speciaal | Frikandel speciaal ; 250 ; 9 ; Stück=110 ; N:16/15/6/1/1.4
Kaassoufflé | Cheese soufflé snack | Kaassoufflé ; 300 ; 9 ; Stück=80 ; N:18/25/2/1/1.1
Patat met mayo | Fries with mayo | Patatas con mayonesa ; 310 ; 3.5 ; Portion=200 ; N:19/30/1/3/0.6
Kibbeling | Kibbeling | Kibbeling ; 220 ; 14 ; Portion=150 ; N:13/12/0.5/0.5/1
Kapsalon | Kapsalon | Kapsalon ; 230 ; 11 ; Portion=600 ; N:13/15/3/1.5/1
Loempia | Loempia (spring roll) | Rollito de primavera grande ; 210 ; 6 ; Stück=150 ; N:11/22/3/2/1.2
Matjesbrötchen | Herring roll | Bocadillo de arenque ; 250 ; 11 ; Stück=150 ; N:12/25/3/1.5/1.8
Hollandse Nieuwe (Matjes) | Dutch new herring | Arenque holandés ; 220 ; 16 ; Stück=70 ; N:16/0/0/0/2.5
Pommes Spezial (Mayo, Ketchup, Zwiebeln) | Fries special | Patatas especiales ; 300 ; 3.5 ; Portion=220 ; N:18/31/4/3/0.8
Chicken Wings | Chicken wings | Alitas de pollo ; 260 ; 20 ; Stück=35 | Portion (6)=210 ; N:17/2/1/0/1.2
Spareribs | Spare ribs | Costillas ; 280 ; 19 ; Portion=300 ; N:20/3/3/0/1
Pulled-Pork-Burger | Pulled pork burger | Hamburguesa de cerdo desmechado ; 250 ; 13 ; Stück=250 ; N:10/25/6/1.5/1.2
Chicken-Wrap (McDonald's) | Chicken wrap (McDonald's) | Wrap de pollo (McDonald's) ; 220 ; 11 ; Stück=200 ; N:10/22/2/1.5/1
Hamburger (McDonald's) | Hamburger (McDonald's) | Hamburguesa (McDonald's) ; 250 ; 12 ; Stück=105 ; N:9/30/6/1.5/1.2
Cheeseburger (McDonald's) | Cheeseburger (McDonald's) | Cheeseburger (McDonald's) ; 255 ; 13 ; Stück=118 ; N:11/27/6/1.5/1.4
Pommes (McDonald's, mittel) | Fries (McDonald's, medium) | Patatas (McDonald's, medianas) ; 300 ; 3.5 ; Portion=114 ; N:15/37/0.3/3.5/0.5
Chicken McNuggets | Chicken McNuggets | Chicken McNuggets ; 250 ; 14 ; Stück=17 | 6er=102 | 9er=153 ; N:15/15/0.3/1/1.1
Royal TS (McDonald's) | Quarter pounder (McDonald's) | Cuarto de libra (McDonald's) ; 240 ; 14 ; Stück=210 ; N:12/18/4/1.5/1.1
Long Chicken (Burger King) | Long Chicken (Burger King) | Long Chicken (Burger King) ; 280 ; 10 ; Stück=210 ; N:15/24/3/1.5/1.2
King Nuggets | King Nuggets | King Nuggets ; 260 ; 14 ; Stück=18 ; N:16/15/0.5/1/1.1
Döner-Box | Kebab box | Caja de kebab ; 220 ; 10 ; Box=450 ; N:12/20/2/2/1
Döner-Teller | Kebab plate | Plato de kebab ; 180 ; 10 ; Teller=550 ; N:9/13/2/1.5/1
Köfte | Köfte | Köfte ; 260 ; 16 ; Stück=40 ; N:20/3/0.5/0.5/1.3
Börek mit Käse | Cheese börek | Börek de queso ; 320 ; 10 ; Stück=150 ; N:18/28/2/1.5/1.2
Börek mit Spinat | Spinach börek | Börek de espinacas ; 270 ; 8 ; Stück=150 ; N:15/27/2/2/1
Pide mit Käse | Cheese pide | Pide de queso ; 270 ; 11 ; Stück=300 ; N:11/31/2/1.5/1.2
Gözleme | Gözleme | Gözleme ; 250 ; 9 ; Stück=250 ; N:11/28/2/2/0.9
Samosa | Samosa | Samosa ; 290 ; 5 ; Stück=60 ; N:15/33/2/3/0.8
Onion Rings | Onion rings | Aros de cebolla ; 330 ; 4.5 ; Portion=100 ; N:19/34/5/2/1
Mozzarella-Sticks | Mozzarella sticks | Palitos de mozzarella ; 310 ; 13 ; Stück=25 ; N:18/24/2/1/1.3
Corn Dog | Corn dog | Perrito de maíz ; 260 ; 9 ; Stück=100 ; N:14/26/6/1/1.3
Quesadilla | Quesadilla | Quesadilla ; 280 ; 12 ; Stück=180 ; N:14/26/2/2/1.1
Enchiladas | Enchiladas | Enchiladas ; 170 ; 9 ; Stück=150 ; N:8/16/2/2/0.8
Fajitas (Hähnchen) | Chicken fajitas | Fajitas de pollo ; 160 ; 11 ; Stück=180 ; N:6/13/2/1.5/0.8
Bao Bun | Bao bun | Bao ; 230 ; 8 ; Stück=80 ; N:8/30/7/1.5/1
Gyoza | Gyoza | Gyozas ; 210 ; 8 ; Stück=25 | Portion (6)=150 ; N:9/23/2/1.5/1.2
Dim Sum | Dim sum | Dim sum ; 180 ; 8 ; Stück=25 ; N:7/21/2/1/1.1
Bibimbap | Bibimbap | Bibimbap ; 140 ; 6 ; Schale=450 ; N:4/21/3/2/0.8
Butter Chicken mit Reis | Butter chicken with rice | Pollo a la mantequilla con arroz ; 160 ; 8 ; Portion=450 ; N:7/18/3/1/0.7
Tikka Masala mit Reis | Tikka masala with rice | Tikka masala con arroz ; 155 ; 8 ; Portion=450 ; N:6/18/3/1/0.7
Pho | Pho | Pho ; 60 ; 4 ; Schale=600 ; N:1.5/8/0.5/0.5/1
Banh Mi | Banh mi | Banh mi ; 230 ; 10 ; Stück=250 ; N:8/28/4/2/1.3
Sushi-Box (Supermarkt) | Sushi box (supermarket) | Caja de sushi (supermercado) ; 150 ; 5 ; Box=250 ; N:3/28/6/1/0.9
Onigiri | Onigiri | Onigiri ; 175 ; 4 ; Stück=110 ; N:1.5/36/1/0.5/0.8
Kebab-Pizza | Kebab pizza | Pizza kebab ; 250 ; 11 ; ganze Pizza=550 ; N:11/26/3/1.5/1.3
Pizzabrötchen | Pizza roll | Panecillo de pizza ; 290 ; 10 ; Stück=80 ; N:12/34/3/2/1.3
Baguette-Pizza (TK) | Frozen baguette pizza | Baguette pizza congelada ; 240 ; 9 ; Stück=125 ; N:9/30/3.5/2/1.2
Big Pizza (Wagner) | Big Pizza (Wagner) | Big Pizza (Wagner) ; 235 ; 10 ; ganze Pizza=420 | Hälfte=210 ; N:9/28/4/2/1.2
Pizza Speciale (Dr. Oetker) | Pizza Speciale (Dr. Oetker) | Pizza Speciale (Dr. Oetker) ; 230 ; 9 ; ganze Pizza=330 ; N:9/26/4/2/1.2
Fischfrikadelle | Fish cake | Croqueta de pescado ; 200 ; 11 ; Stück=80 ; N:10/14/1.5/1/1.1
Subway Chicken Teriyaki (15 cm) | Subway chicken teriyaki (6 inch) | Subway pollo teriyaki (15 cm) ; 160 ; 11 ; Stück=230 ; N:2.5/21/7/2/1
Subway Italian B.M.T. (15 cm) | Subway Italian B.M.T. (6 inch) | Subway Italian B.M.T. (15 cm) ; 190 ; 10 ; Stück=230 ; N:7/22/3/2/1.5
Subway Veggie Delite (15 cm) | Subway Veggie Delite (6 inch) | Subway Veggie Delite (15 cm) ; 120 ; 5 ; Stück=170 ; N:2/21/3/2.5/0.6
KFC Hot Wings | KFC hot wings | KFC alitas picantes ; 290 ; 20 ; Stück=30 ; N:19/10/0.5/0.5/1.6
KFC Original Recipe (Stück) | KFC Original Recipe (piece) | KFC receta original (pieza) ; 250 ; 20 ; Stück=110 ; N:15/8/0/0.5/1.4
KFC Zinger Burger | KFC Zinger burger | KFC Zinger burger ; 250 ; 13 ; Stück=200 ; N:12/21/3/1.5/1.2
Burger King Whopper | Burger King Whopper | Burger King Whopper ; 230 ; 10 ; Stück=280 ; N:13/18/4/1.5/1
Burger King Chili Cheese Nuggets | Burger King chilli cheese nuggets | Burger King nuggets de chili y queso ; 290 ; 8 ; Stück=18 ; N:16/25/1.5/2/1.3
McDonald's Big Mac | McDonald's Big Mac | McDonald's Big Mac ; 250 ; 12 ; Stück=215 ; N:12/20/4.5/1.5/1
McDonald's McChicken | McDonald's McChicken | McDonald's McChicken ; 245 ; 10 ; Stück=170 ; N:12/22/3/1.5/1.1
McDonald's McFlurry Oreo | McDonald's McFlurry Oreo | McDonald's McFlurry Oreo ; 180 ; 4 ; Becher=185 ; N:6/28/25/0.5/0.3
McDonald's Apfeltasche | McDonald's apple pie | Tarta de manzana McDonald's ; 300 ; 3 ; Stück=80 ; N:14/38/13/2/0.4
Nordsee Backfisch-Baguette | Nordsee fried fish baguette | Baguette de pescado Nordsee ; 240 ; 10 ; Stück=220 ; N:11/24/2/1.5/1.1
Nordsee Lachsbrötchen | Nordsee salmon roll | Panecillo de salmón Nordsee ; 250 ; 11 ; Stück=130 ; N:10/26/3/1.5/1.5
Vapiano Pasta Bolognese | Vapiano pasta bolognese | Vapiano pasta boloñesa ; 170 ; 8 ; Teller=450 ; N:6/21/3/1.5/0.8
Domino's Pizza Margherita (Stück) | Domino's Margherita (slice) | Domino's margarita (porción) ; 250 ; 11 ; Stück=80 ; N:9/30/3/2/1.2
Pizza Hut Pan Pizza (Stück) | Pizza Hut pan pizza (slice) | Pizza Hut pan (porción) ; 270 ; 11 ; Stück=100 ; N:12/29/3/2/1.2
Dürüm Döner | Dürüm kebab | Dürüm kebab ; 210 ; 10 ; Stück=380 ; N:9/22/2/1.5/1.3
Falafel-Teller | Falafel plate | Plato de falafel ; 170 ; 6 ; Teller=450 ; N:8/18/3/4/0.9
Bosna | Bosna sausage roll | Bosna ; 260 ; 10 ; Stück=220 ; N:15/22/3/1/1.6
Käsekrainer | Cheese sausage | Salchicha con queso ; 300 ; 12 ; Stück=150 ; N:26/2/0.5/0/2
Würstelstand Bratwurst mit Senf & Brot | Sausage stand bratwurst with bread | Salchicha con mostaza y pan ; 280 ; 10 ; Portion=250 ; N:20/18/1/1/1.6
Hot Dog (dänisch) | Danish hot dog | Perrito danés ; 250 ; 9 ; Stück=180 ; N:13/24/6/1/1.4
Langos | Lángos | Lángos ; 330 ; 7 ; Stück=200 ; N:16/40/2/2/1
Burger King Whopper Jr. | Burger King Whopper Jr. | Burger King Whopper Jr. ; 245 ; 11 ; Stück=140 ; N:13/23/5/1.5/1
Burger King Big King | Burger King Big King | Burger King Big King ; 255 ; 14 ; Stück=200 ; N:14/18/4/1.2/1.2
Burger King Long Chicken | Burger King Long Chicken | Burger King Long Chicken ; 270 ; 10 ; Stück=215 ; N:15/24/3/1.5/1.2
Burger King Crispy Chicken | Burger King Crispy Chicken | Burger King Crispy Chicken ; 250 ; 11 ; Stück=200 ; N:12/23/3/1.5/1.1
Burger King Plant-based Whopper | Burger King Plant-based Whopper | Burger King Whopper vegetal ; 220 ; 8 ; Stück=270 ; N:11/22/4/2.5/1
Burger King Cheeseburger | Burger King cheeseburger | Burger King cheeseburger ; 265 ; 14 ; Stück=120 ; N:13/25/6/1.2/1.5
Burger King Chili Cheese Nuggets (6) | Burger King chili cheese nuggets (6) | Burger King chili cheese nuggets (6) ; 290 ; 9 ; Portion=100 ; N:16/25/1.5/2/1.3
Burger King King Nuggets (6) | Burger King nuggets (6) | Burger King nuggets (6) ; 250 ; 15 ; Portion=100 ; N:14/16/0.5/1/1.1
Burger King Onion Rings (mittel) | Burger King onion rings (medium) | Burger King aros de cebolla (mediano) ; 310 ; 4 ; Portion=100 ; N:17/35/5/2/1
Burger King Pommes (mittel) | Burger King fries (medium) | Burger King patatas (medianas) ; 290 ; 3.5 ; Portion=115 ; N:14/37/0.4/3.5/0.6
Burger King Sundae Schoko | Burger King chocolate sundae | Burger King sundae chocolate ; 170 ; 3.5 ; Becher=150 ; N:6/26/22/0.3/0.2
KFC Original Recipe (1 Stück) | KFC Original Recipe (1 piece) | KFC Original Recipe (1 pieza) ; 250 ; 20 ; Stück=130 ; N:15/8/0/0.5/1.4
KFC Hot Wings (5) | KFC Hot Wings (5) | KFC Hot Wings (5) ; 290 ; 20 ; Portion=125 ; N:19/10/0.5/0.5/1.6
KFC Crispy Strips (3) | KFC Crispy Strips (3) | KFC Crispy Strips (3) ; 260 ; 18 ; Portion=120 ; N:13/14/0.5/1/1.4
KFC Popcorn Chicken (mittel) | KFC popcorn chicken (medium) | KFC palomitas de pollo (mediano) ; 290 ; 17 ; Portion=120 ; N:16/18/0.5/1/1.5
KFC Twister | KFC Twister | KFC Twister ; 230 ; 10 ; Stück=220 ; N:11/22/2/1.5/1.1
KFC Bucket (8 Hot Wings + 4 Strips) | KFC bucket | KFC cubo ; 270 ; 19 ; Portion=200 ; N:17/11/0.5/0.5/1.5
KFC Coleslaw | KFC coleslaw | KFC ensalada de col ; 140 ; 1 ; Becher=130 ; N:11/9/8/1.5/0.5
KFC Pommes (mittel) | KFC fries (medium) | KFC patatas (medianas) ; 280 ; 3.5 ; Portion=115 ; N:14/35/0.3/3/0.7
Nordsee Matjesbrötchen | Nordsee matjes roll | Bocadillo de arenque matjes Nordsee ; 250 ; 10 ; Stück=140 ; N:12/26/3/1.5/1.8
Nordsee Krabbenbrötchen | Nordsee shrimp roll | Bocadillo de gambas Nordsee ; 220 ; 11 ; Stück=140 ; N:8/26/3/1.5/1.5
Nordsee Fish & Chips | Nordsee fish & chips | Fish & chips Nordsee ; 220 ; 9 ; Portion=380 ; N:11/21/0.5/2/0.6
Nordsee Lachs-Bowl | Nordsee salmon bowl | Bowl de salmón Nordsee ; 150 ; 8 ; Bowl=400 ; N:6/15/3/1.5/0.8
Nordsee Backfisch mit Kartoffelsalat | Nordsee battered fish with potato salad | Pescado rebozado con ensalada de patata Nordsee ; 190 ; 7 ; Portion=400 ; N:10/18/2/1.5/0.8
Nordsee Calamari | Nordsee calamari | Calamares Nordsee ; 250 ; 10 ; Portion=150 ; N:13/20/0.5/1/0.9
McDonald's McRib | McDonald's McRib | McDonald's McRib ; 250 ; 11 ; Stück=210 ; N:12/23/6/1/1.3
McDonald's Veggie Burger | McDonald's veggie burger | McDonald's hamburguesa veggie ; 230 ; 9 ; Stück=190 ; N:10/27/4/2.5/1.1
McDonald's Chicken McNuggets (9) | McDonald's Chicken McNuggets (9) | McDonald's Chicken McNuggets (9) ; 250 ; 15 ; Portion=160 ; N:15/15/0.3/1/1.1
McDonald's Big Tasty Bacon | McDonald's Big Tasty Bacon | McDonald's Big Tasty Bacon ; 260 ; 13 ; Stück=330 ; N:14/20/4/1.2/1.3
McDonald's Wrap Chicken | McDonald's chicken wrap | McDonald's wrap de pollo ; 230 ; 11 ; Stück=240 ; N:10/22/2/1.5/1
Subway Cookie | Subway cookie | Galleta Subway ; 440 ; 5 ; Stück=45 ; N:21/60/35/2/0.6
Vapiano Pizza Margherita | Vapiano pizza margherita | Vapiano pizza margarita ; 230 ; 10 ; ganze Pizza=420 ; N:8/30/3/2/1.1
L'Osteria Pizza Margherita (groß) | L'Osteria pizza margherita (large) | L'Osteria pizza margarita (grande) ; 230 ; 10 ; ganze Pizza=600 ; N:8/30/3/2/1.1
Pizza Hut Pan Pizza Margherita (Stück) | Pizza Hut pan pizza margherita (slice) | Pizza Hut pan pizza margarita (porción) ; 260 ; 11 ; Stück=110 ; N:11/29/3/2/1.2
Domino's Pizza Salami (Stück) | Domino's salami pizza (slice) | Domino's pizza salami (porción) ; 270 ; 11 ; Stück=100 ; N:12/29/3/2/1.5
dean&david Chicken Caesar Bowl | dean&david chicken Caesar bowl | dean&david bowl César de pollo ; 140 ; 10 ; Bowl=380 ; N:6/10/2/2/0.8
dean&david Thai Curry Bowl | dean&david Thai curry bowl | dean&david bowl de curry tailandés ; 130 ; 5 ; Bowl=420 ; N:5/15/4/2/0.8
Starbucks Caffè Latte (Tall, Vollmilch) | Starbucks caffè latte (tall, whole milk) | Starbucks caffè latte (tall, leche entera) ; 55 ; 3 ; Becher=350 ; N:3/4.5/4.5/0/0.1
Starbucks Caramel Macchiato (Tall) | Starbucks caramel macchiato (tall) | Starbucks caramel macchiato (tall) ; 55 ; 2.5 ; Becher=350 ; N:2.5/7/6.5/0/0.1
Starbucks Pumpkin Spice Latte (Tall) | Starbucks pumpkin spice latte (tall) | Starbucks pumpkin spice latte (tall) ; 75 ; 2.5 ; Becher=350 ; N:2.5/11/10/0/0.1
Starbucks Blueberry Muffin | Starbucks blueberry muffin | Starbucks muffin de arándanos ; 380 ; 5 ; Stück=120 ; N:18/50/26/1.5/0.6
Dunkin' Donut Glazed | Dunkin' glazed donut | Dunkin' donut glaseado ; 400 ; 5 ; Stück=60 ; N:22/46/20/1.5/0.6
Kamps Laugenbrezel | Kamps pretzel | Kamps pretzel ; 280 ; 8 ; Stück=85 ; N:2.5/55/1.5/2.5/2.4
Backwerk Käse-Laugenstange | Backwerk cheese pretzel stick | Backwerk barrita de pretzel con queso ; 300 ; 11 ; Stück=100 ; N:13/33/2/2/2
Ditsch Pizzaprezel | Ditsch pizza pretzel | Ditsch pretzel pizza ; 280 ; 10 ; Stück=140 ; N:12/34/3/2/1.5
Peter Pane Burger Classic | Peter Pane classic burger | Peter Pane hamburguesa clásica ; 250 ; 13 ; Stück=300 ; N:12/22/5/1.5/1.1
Hans im Glück Burger | Hans im Glück burger | Hans im Glück hamburguesa ; 240 ; 12 ; Stück=330 ; N:12/21/5/1.5/1.1
Five Guys Cheeseburger | Five Guys cheeseburger | Five Guys cheeseburger ; 270 ; 15 ; Stück=300 ; N:15/18/4/1/1.2
Five Guys Pommes (klein) | Five Guys fries (small) | Five Guys patatas (pequeñas) ; 300 ; 4 ; Portion=230 ; N:15/37/0.5/4/0.3
Döner Kebab im Brot (Imbiss) | Döner kebab in bread (takeaway) | Döner kebab en pan ; 215 ; 12 ; Stück=400 ; N:9/20/2/1.5/1.3
Döner-Box mit Pommes | Döner box with chips | Caja de döner con patatas ; 230 ; 11 ; Box=450 ; N:12/21/2/2/1.1
Leberkässemmel | Leberkäse roll | Panecillo de Leberkäse ; 270 ; 10 ; Stück=170 ; N:15/26/2/1.5/1.9
Leberkäsesemmel mit Käse | Leberkäse roll with cheese | Panecillo de Leberkäse con queso ; 285 ; 12 ; Stück=190 ; N:16/25/2/1.5/2
Leberkäse im Brötchen mit Senf | Leberkäse in a roll with mustard | Leberkäse en panecillo con mostaza ; 270 ; 10 ; Stück=170 ; N:15/26/2/1.5/2
Frikadellenbrötchen | Meat patty roll | Panecillo con albóndiga ; 245 ; 12 ; Stück=170 ; N:10/26/2/2/1.4
Frikadellenbrötchen mit Senf & Gurke | Meat patty roll with mustard & pickle | Panecillo con albóndiga, mostaza y pepinillo ; 240 ; 11 ; Stück=190 ; N:9/26/2.5/2/1.5
Schnitzelsemmel | Schnitzel roll | Panecillo con escalope ; 260 ; 12 ; Stück=200 ; N:10/28/2/2/1.4
Schnitzelbrötchen mit Salat | Schnitzel roll with salad | Panecillo de escalope con ensalada ; 240 ; 11 ; Stück=230 ; N:9/26/2.5/2/1.3
Fleischkäsweggli | Fleischkäse roll (Swiss) | Panecillo de Fleischkäse ; 270 ; 10 ; Stück=170 ; N:15/26/2/1.5/1.9
Mettbrötchen | Mett roll (raw pork) | Panecillo con carne picada cruda ; 270 ; 13 ; Stück=110 ; N:13/26/2/1.5/1.6
Salamibrötchen | Salami roll | Panecillo de salami ; 300 ; 11 ; Stück=110 ; N:15/30/2/1.5/2
Schinken-Käse-Brötchen | Ham and cheese roll | Panecillo de jamón y queso ; 260 ; 13 ; Stück=130 ; N:9/31/2/2/1.8
Fischbrötchen Matjes | Matjes herring roll | Panecillo de arenque matjes ; 250 ; 10 ; Stück=140 ; N:13/25/4/1.5/2

@Gerichte | Dishes | Platos ; 🍝
Käsespätzle | Cheese spaetzle | Spätzle con queso ; 230 ; 10 ; Portion=350 | kleine Portion=250 ; N:11/21/1.5/1.5/0.9
Spätzle | Spaetzle | Spätzle ; 150 ; 5 ; Portion=200 ; N:2.5/26/0.5/1.5/0.3
Käsefondue | Cheese fondue | Fondue de queso ; 260 ; 15 ; Portion=250 | Portion mit Brot=400 ; N:18/8/1/0.5/1.2
Raclette (Portion) | Raclette (serving) | Raclette (ración) ; 230 ; 11 ; Portion=450 ; N:14/14/1/1/1.4
Schupfnudeln mit Sauerkraut | Potato noodles with sauerkraut | Schupfnudeln con chucrut ; 150 ; 4 ; Portion=350 ; N:6/20/1/2.5/1
Maultaschen | Maultaschen (filled pasta) | Maultaschen ; 190 ; 9 ; Stück=50 | Portion=250 ; N:9/19/1.5/1.5/1
Lasagne | Lasagne | Lasaña ; 150 ; 8 ; Portion=350 ; N:8/11/3/1/0.7
Spaghetti Bolognese | Spaghetti bolognese | Espaguetis a la boloñesa ; 150 ; 7 ; Portion=450 ; N:5/18/3/1.5/0.6
Spaghetti Carbonara | Spaghetti carbonara | Espaguetis carbonara ; 200 ; 8 ; Portion=400 ; N:10/19/1.5/1/0.9
Nudeln mit Tomatensoße | Pasta with tomato sauce | Pasta con tomate ; 130 ; 4.5 ; Portion=400 ; N:3/21/3/1.5/0.5
Mac & Cheese | Mac & cheese | Macarrones con queso ; 180 ; 7 ; Portion=350 ; N:8/20/2/1/0.8
Pesto-Nudeln | Pesto pasta | Pasta al pesto ; 220 ; 7 ; Portion=350 ; N:11/23/1.5/1.5/0.6
Gnocchi mit Soße | Gnocchi with sauce | Ñoquis con salsa ; 160 ; 4 ; Portion=350 ; N:7/20/3/1.5/0.7
Risotto | Risotto | Risotto ; 140 ; 4 ; Portion=350 ; N:5/20/0.5/0.5/0.6
Chili con Carne | Chili con carne | Chili con carne ; 110 ; 8 ; Portion=400 ; N:4/9/3/3/0.7
Gulasch | Goulash | Gulash ; 130 ; 14 ; Portion=300 ; N:6/4/2/1/0.8
Rinderroulade | Beef roulade | Rollito de ternera ; 170 ; 18 ; Stück=200 ; N:9/3/2/0.5/0.9
Sauerbraten | Sauerbraten (pot roast) | Sauerbraten ; 170 ; 20 ; Portion=200 ; N:7/5/4/0.5/0.9
Schweinebraten | Roast pork | Asado de cerdo ; 210 ; 25 ; Portion=200 ; N:13/1/0.5/0/0.9
Schäufele / Schweinshaxe | Pork knuckle | Codillo de cerdo ; 260 ; 20 ; Portion=350 ; N:19/0.5/0/0/0.9
Königsberger Klopse | Königsberger meatballs | Albóndigas Königsberg ; 170 ; 11 ; Portion=350 ; N:11/6/1.5/0.5/0.8
Hühnerfrikassee mit Reis | Chicken fricassee with rice | Fricasé de pollo con arroz ; 140 ; 9 ; Portion=400 ; N:5/16/1/0.5/0.6
Kohlrouladen | Cabbage rolls | Rollos de col ; 120 ; 7 ; Stück=200 ; N:7/6/3/2/0.7
Grünkohl mit Pinkel | Kale with sausage | Col rizada con salchicha ; 160 ; 8 ; Portion=400 ; N:11/6/2/3/1.2
Labskaus | Labskaus | Labskaus ; 130 ; 7 ; Portion=400 ; N:6/10/2/1/1.2
Senfeier mit Kartoffeln | Eggs in mustard sauce with potatoes | Huevos en salsa de mostaza ; 120 ; 6 ; Portion=400 ; N:7/9/2/1/0.6
Dampfnudeln | Steamed yeast dumplings | Dampfnudeln ; 250 ; 6 ; Stück=150 ; N:9/36/12/1.5/0.3
Schnitzel (paniert) | Schnitzel (breaded) | Escalope empanado ; 230 ; 22 ; Stück=180 ; N:13/12/0.5/0.5/0.7
Cordon bleu | Cordon bleu | Cordon bleu ; 250 ; 20 ; Stück=200 ; N:14/11/0.5/0.5/1.2
Frikadelle / Bulette | Meat patty | Hamburguesa casera / albóndiga grande ; 240 ; 15 ; Stück=100 ; N:17/7/1/0.5/1.1
Hähnchenbrust (gebraten) | Chicken breast (fried) | Pechuga de pollo ; 140 ; 30 ; Stück=150 ; N:4/0/0/0/0.3
Hähnchenschenkel | Chicken leg | Muslo de pollo ; 210 ; 19 ; Stück=200 ; N:14/0/0/0/0.3
Halbes Hähnchen | Half roast chicken | Medio pollo asado ; 220 ; 20 ; Portion=400 ; N:15/0.5/0/0/0.5
Kartoffelsalat (Mayo) | Potato salad (mayo) | Ensalada de patata (mayonesa) ; 160 ; 2 ; Portion=200 ; N:11/13/2/1.5/0.8
Kartoffelsalat (Essig & Öl) | Potato salad (vinaigrette) | Ensalada de patata (vinagreta) ; 110 ; 2 ; Portion=200 ; N:6/13/1.5/1.5/0.6
Nudelsalat | Pasta salad | Ensalada de pasta ; 200 ; 5 ; Portion=200 ; N:12/18/3/1/0.8
Bratkartoffeln | Fried potatoes | Patatas salteadas ; 150 ; 3 ; Portion=250 ; N:7/18/0.8/2/0.5
Kartoffelpüree | Mashed potatoes | Puré de patatas ; 90 ; 2 ; Portion=200 ; N:4/12/1.5/1.5/0.5
Pellkartoffeln mit Quark | Jacket potatoes with quark | Patatas con requesón ; 100 ; 6 ; Portion=400 ; N:2/13/1.5/1.5/0.3
Ofenkartoffel mit Kräuterquark | Baked potato with herb quark | Patata asada con requesón ; 110 ; 4 ; Stück=350 ; N:4/13/1.5/1.5/0.3
Rührei | Scrambled eggs | Huevos revueltos ; 150 ; 10 ; Portion (2 Eier)=120 ; N:11/1.5/1.5/0/0.6
Spiegelei | Fried egg | Huevo frito ; 190 ; 13 ; Stück=55 ; N:15/0.5/0.5/0/0.5
Omelett | Omelette | Tortilla francesa ; 160 ; 11 ; Portion=150 ; N:12/1.5/1.5/0/0.6
Gekochtes Ei | Boiled egg | Huevo cocido ; 145 ; 12.5 ; Stück=60 ; N:10/0.7/0.7/0/0.35
Pfannkuchen | Pancake | Tortita ; 190 ; 7 ; Stück=120 ; N:8/23/6/1/0.3
Kaiserschmarrn | Kaiserschmarrn | Kaiserschmarrn ; 220 ; 7 ; Portion=300 ; N:9/28/12/1/0.2
Kaiserschmarrn vegan | Vegan kaiserschmarrn | Kaiserschmarrn vegano ; 200 ; 5 ; Portion=250 ; N:7/29/9/1.3/0.4
Germknödel | Yeast dumpling | Germknödel ; 260 ; 7 ; Stück=200 ; N:9/38/15/2/0.2
Linsensuppe | Lentil soup | Sopa de lentejas ; 90 ; 6 ; Teller=350 ; N:3/10/1.5/3/0.7
Erbsensuppe | Pea soup | Sopa de guisantes ; 90 ; 6 ; Teller=350 ; N:3/11/1.5/3/0.7
Tomatensuppe | Tomato soup | Sopa de tomate ; 50 ; 1.2 ; Teller=300 ; N:2/6/4.5/1/0.7
Kartoffelsuppe | Potato soup | Sopa de patata ; 70 ; 2 ; Teller=350 ; N:3/8/1/1/0.7
Hühnersuppe | Chicken soup | Sopa de pollo ; 40 ; 3 ; Teller=350 ; N:1.5/2.5/0.5/0.3/0.8
Gemüsesuppe | Vegetable soup | Sopa de verduras ; 40 ; 1.5 ; Teller=350 ; N:1.5/5/2.5/1.2/0.7
Kürbissuppe | Pumpkin soup | Crema de calabaza ; 60 ; 1.2 ; Teller=300 ; N:3.5/6/3/1.2/0.6
Gulaschsuppe | Goulash soup | Sopa de gulash ; 80 ; 6 ; Teller=350 ; N:4/5/2/0.8/0.9
Fischstäbchen | Fish fingers | Varitas de pescado ; 200 ; 12 ; Stück=28 ; N:9/18/1/1/0.8
Fischstäbchen (Iglo) | Fish fingers (Iglo) | Varitas de pescado (Iglo) ; 200 ; 13 ; Stück=30 ; N:9/17/1/1/0.8
Lachsfilet | Salmon fillet | Filete de salmón ; 200 ; 20 ; Stück=125 ; N:13/0/0/0/0.1
Caesar Salad | Caesar salad | Ensalada César ; 150 ; 8 ; Schale=300 ; N:10/8/2/1.5/0.9
Griechischer Salat | Greek salad | Ensalada griega ; 110 ; 4 ; Schale=300 ; N:9/4/3/1.2/1.1
Tomate-Mozzarella | Tomato mozzarella | Tomate con mozzarella ; 160 ; 9 ; Portion=200 ; N:12/3/2.5/0.8/0.6
Couscous-Salat | Couscous salad | Ensalada de cuscús ; 150 ; 4 ; Portion=200 ; N:6/18/2/2.5/0.6
Milchreis | Rice pudding | Arroz con leche ; 120 ; 3.5 ; Portion=250 ; N:3/20/9/0.3/0.1
Grießbrei | Semolina pudding | Gachas de sémola ; 110 ; 4 ; Portion=250 ; N:3/16/7/0.5/0.1
Porridge mit Milch | Porridge with milk | Gachas de avena con leche ; 100 ; 4 ; Schale=300 ; N:3/14/3/1.6/0.1
Müsli mit Milch | Muesli with milk | Muesli con leche ; 140 ; 5 ; Schale=250 ; N:4/20/9/2.5/0.1
Overnight Oats | Overnight oats | Overnight oats ; 140 ; 6 ; Glas=300 ; N:4/18/7/2.5/0.1
Rote Grütze | Red berry pudding | Compota de frutos rojos ; 100 ; 0.5 ; Portion=150 ; N:0.3/24/20/1.5/0
Shakshuka | Shakshuka | Shakshuka ; 110 ; 6 ; Portion=300 ; N:7/6/4/1.5/0.6
Curry (Gemüse) mit Reis | Vegetable curry with rice | Curry de verduras con arroz ; 130 ; 3.5 ; Portion=450 ; N:4/20/3/1.5/0.5
Paella | Paella | Paella ; 150 ; 8 ; Portion=350 | Teller=450 ; N:4/19/1/1/0.6
Paella de marisco | Seafood paella | Paella de marisco ; 140 ; 9 ; Portion=350 ; N:3.5/18/1/1/0.7
Tortilla de patatas | Spanish omelette | Tortilla de patatas ; 150 ; 6 ; Stück (Pincho)=120 | Portion=200 ; N:9/13/1.5/1.5/0.5
Gazpacho | Gazpacho | Gazpacho ; 40 ; 1 ; Glas=250 | Schale=300 ; N:2/4.5/3.5/1/0.5
Salmorejo | Salmorejo | Salmorejo ; 110 ; 3 ; Schale=250 ; N:7/10/3/1/0.6
Patatas bravas | Patatas bravas | Patatas bravas ; 200 ; 2.5 ; Portion=200 ; N:13/18/1.5/2/0.7
Croquetas (Kroketten, spanisch) | Croquetas (Spanish croquettes) | Croquetas ; 230 ; 7 ; Stück=30 ; N:13/22/2/1/0.9
Albóndigas (Hackbällchen in Soße) | Albóndigas (meatballs in sauce) | Albóndigas ; 180 ; 11 ; Portion=250 | Stück=30 ; N:11/7/3/1/0.9
Pulpo a la gallega | Galician octopus | Pulpo a la gallega ; 130 ; 17 ; Portion=200 ; N:6/8/0.5/1/0.8
Gambas al ajillo | Garlic prawns | Gambas al ajillo ; 190 ; 16 ; Portion=150 ; N:15/1.5/0.3/0.2/0.9
Calamares fritos | Fried squid | Calamares a la romana ; 210 ; 13 ; Portion=150 ; N:11/14/0.5/0.5/0.8
Lentejas (Linseneintopf) | Spanish lentil stew | Lentejas ; 110 ; 7 ; Teller=350 ; N:3/13/2/4/0.7
Fabada asturiana | Fabada (bean stew) | Fabada asturiana ; 160 ; 9 ; Teller=350 ; N:9/11/1/4/1.1
Cocido madrileño | Cocido (chickpea stew) | Cocido madrileño ; 140 ; 10 ; Teller=450 ; N:6/9/1.5/2.5/1
Pisto | Pisto (ratatouille) | Pisto ; 70 ; 1.5 ; Portion=250 ; N:4/6/4.5/1.8/0.5
Ensaladilla rusa | Russian salad | Ensaladilla rusa ; 170 ; 3 ; Portion=200 ; N:13/11/2/1.5/0.7
Crema catalana | Crema catalana | Crema catalana ; 170 ; 4 ; Portion=120 ; N:9/18/15/0/0.1
Flan | Caramel flan | Flan ; 130 ; 4 ; Stück=100 ; N:4/20/18/0/0.1
Tarta de Santiago | Almond cake (Santiago) | Tarta de Santiago ; 420 ; 10 ; Stück=80 ; N:22/42/33/3/0.1
Arroz a la cubana | Arroz a la cubana | Arroz a la cubana ; 170 ; 5 ; Portion=350 ; N:7/21/3/1/0.4
Huevos rotos | Huevos rotos | Huevos rotos ; 210 ; 7 ; Portion=300 ; N:13/16/1/1.5/0.6
Pimientos rellenos | Stuffed peppers | Pimientos rellenos ; 110 ; 6 ; Stück=200 ; N:5/9/4/2/0.5
Stamppot (Grünkohl mit Wurst) | Stamppot with sausage | Stamppot con salchicha ; 130 ; 5.5 ; Teller=450 ; N:7/11/1.5/2.5/0.9
Hutspot | Hutspot | Hutspot ; 95 ; 2 ; Teller=400 ; N:3/13/3/2.5/0.4
Erwtensoep | Dutch pea soup | Sopa de guisantes holandesa ; 110 ; 6.5 ; Teller=350 ; N:4/11/1.5/3.5/0.9
Bami Goreng | Bami goreng | Bami goreng ; 160 ; 7 ; Teller=400 ; N:5/21/3/1.5/1
Nasi Goreng | Nasi goreng | Nasi goreng ; 165 ; 6 ; Teller=400 ; N:5/23/3/1/1
Saté-Spieße mit Erdnusssoße | Satay skewers with peanut sauce | Brochetas satay ; 240 ; 17 ; Stück=50 | Portion=200 ; N:15/8/5/1.5/1
Moussaka | Moussaka | Musaca ; 140 ; 7 ; Portion=350 ; N:9/7/3/1.5/0.6
Gefüllte Paprika | Stuffed peppers | Pimientos rellenos de carne ; 120 ; 7 ; Stück=250 ; N:5/10/4/2/0.5
Hackbraten | Meatloaf | Pastel de carne ; 220 ; 14 ; Scheibe=150 ; N:15/7/1.5/0.5/1
Geschnetzeltes mit Reis | Sliced meat in cream sauce with rice | Carne en salsa con arroz ; 150 ; 9 ; Teller=450 ; N:6/15/1/0.5/0.6
Zürcher Geschnetzeltes | Zurich-style veal | Ternera a la zuriquesa ; 170 ; 12 ; Portion=250 ; N:9/4/1.5/0.5/0.6
Rösti mit Spiegelei | Rösti with fried egg | Rösti con huevo ; 170 ; 6 ; Teller=350 ; N:11/13/0.8/1.5/0.5
Ofenkäse | Baked cheese | Queso al horno ; 320 ; 19 ; Stück=125 ; N:25/1/0.5/0/1.8
Wraps mit Gemüse | Veggie wraps | Wraps de verduras ; 170 ; 5 ; Stück=220 ; N:6/23/3/2.5/0.7
Couscous mit Gemüse | Couscous with vegetables | Cuscús con verduras ; 130 ; 4 ; Teller=400 ; N:3/21/3/2.5/0.4
Gemüse-Lasagne | Vegetable lasagne | Lasaña de verduras ; 120 ; 5 ; Portion=350 ; N:6/11/3/1.5/0.6
Spinat-Lasagne | Spinach lasagne | Lasaña de espinacas ; 130 ; 6 ; Portion=350 ; N:7/10/2/1.5/0.6
Penne all'arrabbiata | Penne arrabbiata | Penne all'arrabbiata ; 140 ; 4.5 ; Teller=400 ; N:3/23/3/2/0.5
Spaghetti aglio e olio | Spaghetti aglio e olio | Espaguetis aglio e olio ; 200 ; 5 ; Teller=350 ; N:9/25/1.5/1.5/0.5
Tortellini mit Sahnesoße | Tortellini in cream sauce | Tortellini a la crema ; 210 ; 7 ; Teller=350 ; N:11/21/1.5/1/0.7
Ravioli (Dose) | Canned ravioli | Raviolis en lata ; 85 ; 3 ; Dose=800 | Portion=400 ; N:1.5/15/3/1/0.9
Tortellini (Kühlregal, gekocht) | Fresh tortellini (cooked) | Tortellini frescos (cocidos) ; 200 ; 8 ; Portion=250 ; N:6/28/1.5/1.5/0.9
Gnocchi (gekocht) | Gnocchi (cooked) | Ñoquis (cocidos) ; 140 ; 3.5 ; Portion=200 ; N:0.5/30/0.5/1.5/0.9
Fleischküchle mit Kartoffelsalat | Meatballs with potato salad | Albóndigas con ensalada de patata ; 190 ; 8 ; Teller=400 ; N:12/12/2/1.5/0.9
Hähnchen-Gemüse-Pfanne | Chicken and vegetable stir-fry | Salteado de pollo y verduras ; 110 ; 12 ; Teller=400 ; N:4/5/3/1.5/0.5
Lachs mit Gemüse | Salmon with vegetables | Salmón con verduras ; 140 ; 12 ; Teller=350 ; N:8/4/2.5/1.5/0.4
Thai-Curry mit Reis | Thai curry with rice | Curry tailandés con arroz ; 150 ; 6 ; Teller=450 ; N:6/19/3/1/0.6
Dal | Dal | Dal ; 120 ; 7 ; Schale=300 ; N:4/15/2/4/0.6
Chana Masala | Chana masala | Chana masala ; 140 ; 6 ; Portion=300 ; N:5/18/3/5/0.7
Ratatouille | Ratatouille | Ratatouille ; 60 ; 1.5 ; Portion=300 ; N:3.5/6/4.5/2/0.4
Eintopf (Kartoffel) | Potato stew | Guiso de patata ; 80 ; 3 ; Teller=400 ; N:3/11/1.5/1.5/0.7
Linseneintopf mit Würstchen | Lentil stew with sausage | Lentejas con salchicha ; 120 ; 7 ; Teller=450 ; N:5/11/1.5/3/0.9
Hühnerbrühe | Chicken broth | Caldo de pollo ; 15 ; 1.5 ; Tasse=250 ; N:0.5/1/0.5/0/0.8
Ramen (Instant) | Instant ramen | Ramen instantáneo ; 450 ; 9 ; Packung=70 ; N:20/60/3/3/6
Yum Yum Nudeln | Yum Yum noodles | Fideos Yum Yum ; 470 ; 9 ; Packung=60 ; N:20/62/3/2.5/6
5 Minuten Terrine | Instant pot noodles | Fideos instantáneos en vaso ; 110 ; 3 ; Becher (zubereitet)=330 ; N:2.5/18/2/1.5/1
Fertig-Lasagne (TK) | Frozen lasagne | Lasaña congelada ; 140 ; 7 ; Packung=400 ; N:7/12/3/1/0.8
Schlemmerfilet (Iglo) | Baked fish fillet (Iglo) | Filete de pescado gratinado (Iglo) ; 150 ; 12 ; Hälfte=190 | Packung=380 ; N:9/5/1/0.5/0.9
Backofen-Pommes (zubereitet) | Oven fries (cooked) | Patatas al horno congeladas ; 200 ; 3 ; Portion=200 ; N:8/29/0.5/2.5/0.4
Kroketten (TK, zubereitet) | Frozen croquettes (cooked) | Croquetas congeladas ; 210 ; 3 ; Stück=25 ; N:11/26/1/2/0.8
Wedges (TK, zubereitet) | Frozen wedges (cooked) | Gajos de patata congelados ; 180 ; 3 ; Portion=200 ; N:7/25/0.5/2.5/0.6
Bami (Fertiggericht) | Ready meal bami | Bami preparado ; 150 ; 6 ; Packung=450 ; N:5/20/4/1.5/1
Gazpacho (Alvalle) | Gazpacho (Alvalle) | Gazpacho (Alvalle) ; 45 ; 0.8 ; Glas=250 | Flasche=1000 ; N:2.5/4/3.5/0.8/0.5
Arroz con pollo | Chicken with rice | Arroz con pollo ; 150 ; 9 ; Teller=400 ; N:5/16/1/0.8/0.6
Pollo al ajillo | Garlic chicken | Pollo al ajillo ; 200 ; 20 ; Portion=250 ; N:12/1.5/0.5/0.3/0.8
Merluza a la romana | Battered hake | Merluza a la romana ; 210 ; 14 ; Portion=200 ; N:11/14/0.5/0.5/0.7
Bacalao | Salt cod dish | Bacalao ; 130 ; 20 ; Portion=200 ; N:1.5/0/0/0/1.5
Fideuá | Fideuà | Fideuá ; 160 ; 8 ; Teller=400 ; N:5/20/1/1/0.8
Migas | Migas | Migas ; 300 ; 8 ; Teller=250 ; N:15/34/1/2/1.2
Escalivada | Escalivada | Escalivada ; 70 ; 1.5 ; Portion=200 ; N:4/7/5/2/0.3
Ristorante Pizza Mozzarella | Ristorante pizza mozzarella | Pizza Ristorante mozzarella ; 240 ; 10 ; ganze Pizza=335 | Hälfte=168 ; N:10/27/3.5/2/1.1
Ristorante Pizza Salame | Ristorante pizza salami | Pizza Ristorante salami ; 270 ; 11 ; ganze Pizza=320 | Hälfte=160 ; N:13/27/3.5/2/1.4
Ristorante Pizza Tonno | Ristorante pizza tuna | Pizza Ristorante atún ; 230 ; 11 ; ganze Pizza=355 | Hälfte=178 ; N:9/26/3/2/1.2
Ristorante Pizza Funghi | Ristorante pizza mushroom | Pizza Ristorante champiñones ; 220 ; 9 ; ganze Pizza=365 | Hälfte=183 ; N:8/27/3/2/1.1
Wagner Flammkuchen | Wagner tarte flambée | Tarte flambée Wagner ; 250 ; 8 ; ganze=320 ; N:13/26/3/1.5/1.2
Casa Tarradellas Pizza | Casa Tarradellas pizza | Pizza Casa Tarradellas ; 250 ; 11 ; ganze Pizza=410 | Hälfte=205 ; N:11/28/3/2/1.3
Maggi Fix Spaghetti Bolognese (zubereitet) | Maggi Fix spaghetti bolognese (prepared) | Maggi Fix espaguetis boloñesa ; 130 ; 7 ; Teller=450 ; N:5/16/3/1.5/0.8
Knorr Spaghetteria (zubereitet) | Knorr pasta pot (prepared) | Knorr Spaghetteria preparado ; 120 ; 4 ; Packung=330 ; N:4/17/2/1/0.8
Knorr Tomatensuppe (zubereitet) | Knorr tomato soup (prepared) | Sopa de tomate Knorr ; 40 ; 0.8 ; Teller=250 ; N:1.5/6/4/0.5/0.8
Frosta Hühnerfrikassee | Frosta chicken fricassee | Fricasé de pollo Frosta ; 110 ; 6 ; Packung=500 ; N:4/13/1/0.8/0.6
Frosta Bami Goreng | Frosta bami goreng | Bami goreng Frosta ; 125 ; 6 ; Packung=500 ; N:4/16/3/1.5/0.9
Frosta Paella | Frosta paella | Paella Frosta ; 130 ; 6 ; Packung=500 ; N:4/17/1/1/0.7
Iglo Schlemmerfilet Bordelaise | Iglo baked fish bordelaise | Filete gratinado Iglo ; 150 ; 12 ; Hälfte=190 ; N:9/5/1/0.5/0.9
Iglo Gemüse-Pfanne Toscana | Iglo Tuscan vegetable pan | Salteado toscano Iglo ; 95 ; 3 ; Portion=250 ; N:5/9/3/2.5/0.6
Heinz Baked Beans | Heinz baked beans | Alubias Heinz ; 80 ; 5 ; Dose=415 | Portion=200 ; N:0.3/13/5/3.7/0.6
Erasco Linseneintopf | Erasco lentil stew | Guiso de lentejas Erasco ; 85 ; 5 ; Dose=800 | Teller=400 ; N:2.5/10/1.5/3/0.8
Sonnen Bassermann Gulaschsuppe | Goulash soup (can) | Sopa gulasch en lata ; 80 ; 5 ; Teller=400 ; N:4/6/2/1/0.9
Yum Yum Huhn | Yum Yum chicken | Yum Yum pollo ; 470 ; 9 ; Packung=60 ; N:20/61/3/3/6
Nissin Cup Noodles | Nissin Cup Noodles | Nissin Cup Noodles ; 100 ; 2.5 ; Becher (zubereitet)=330 ; N:4.5/12/1/0.8/1
Orange Chicken mit Reis | Orange chicken with rice | Pollo a la naranja con arroz ; 150 ; 11 ; Box=450 ; N:4/18/7/0.5/0.6
Gochujang-Chicken | Gochujang chicken | Pollo gochujang ; 150 ; 20 ; Portion=200 ; N:3/9/6/0.5/0.8
Hähnchen süß-sauer mit Reis | Sweet and sour chicken with rice | Pollo agridulce con arroz ; 140 ; 10 ; Box=450 ; N:3/18/7/0.8/0.6
Fisch süß-sauer mit Reis | Sweet and sour fish with rice | Pescado agridulce con arroz ; 130 ; 9 ; Box=450 ; N:3/18/6/0.8/0.6
Linsencurry mit Garnelen | Lentil curry with prawns | Curry de lentejas con gambas ; 110 ; 10 ; Box=500 ; N:2/11/2/3/0.6
Schwein mit Linsen | Pork with lentils | Cerdo con lentejas ; 125 ; 14 ; Box=450 ; N:2/11/1/3/0.5
Paprikahendl mit Knödeln | Paprika chicken with dumplings | Pollo al pimentón con albóndigas ; 125 ; 9 ; Box=450 ; N:3/15/2/1.5/0.6
Hackbällchen mit Püree und Erbsen | Meatballs with mash and peas | Albóndigas con puré y guisantes ; 130 ; 8 ; Box=450 ; N:5/13/2/2/0.6
Currywurst light mit Pommes | Light currywurst with chips | Currywurst light con patatas ; 120 ; 6 ; Box=450 ; N:4/15/4/1.5/0.6
Kaiserschmarrn (Restaurant) | Kaiserschmarrn (restaurant) | Kaiserschmarrn (restaurante) ; 260 ; 7 ; Portion=300 ; N:10/33/14/1/0.2
Wiener Schnitzel mit Pommes | Wiener schnitzel with chips | Escalope vienés con patatas ; 230 ; 12 ; Teller=400 ; N:12/20/0.5/2/0.7
Schnitzel mit Kartoffelsalat | Schnitzel with potato salad | Escalope con ensalada de patata ; 210 ; 10 ; Teller=450 ; N:11/18/1.5/1.5/0.8
Schweinsbraten mit Knödel | Roast pork with dumpling | Asado de cerdo con albóndiga ; 180 ; 12 ; Teller=500 ; N:9/16/1/1/0.8
Tafelspitz mit Beilagen | Boiled beef with sides | Tafelspitz con guarnición ; 110 ; 11 ; Teller=500 ; N:3/10/2/1.5/0.6
Gulasch mit Semmelknödel | Goulash with bread dumpling | Gulasch con albóndiga de pan ; 150 ; 9 ; Teller=500 ; N:6/16/2/1/0.8
Spinatknödel mit Butter | Spinach dumplings with butter | Albóndigas de espinacas con mantequilla ; 190 ; 7 ; Teller=350 ; N:10/20/1.5/2/0.7
Kasnocken / Käsespätzle (Restaurant) | Cheese spätzle (restaurant) | Spätzle con queso (restaurante) ; 250 ; 10 ; Teller=400 ; N:13/22/1.5/1.5/0.9
Grillhendl (halbes) | Half grilled chicken | Medio pollo asado ; 210 ; 24 ; Stück=450 ; N:13/0.5/0/0/0.8
Backhendl | Breaded fried chicken | Pollo empanado frito ; 250 ; 18 ; Portion=300 ; N:15/10/0.5/0.5/0.7
Gemüsecurry mit Reis | Vegetable curry with rice | Curry de verduras con arroz ; 120 ; 3 ; Teller=450 ; N:4/18/3/2/0.5
Chicken Teriyaki Bowl | Chicken teriyaki bowl | Bowl de pollo teriyaki ; 140 ; 10 ; Bowl=450 ; N:3/19/5/1/0.8
Poke Bowl (Lachs) | Salmon poke bowl | Poke bowl de salmón ; 150 ; 8 ; Bowl=450 ; N:5/17/4/1.5/0.8
Buddha Bowl | Buddha bowl | Buddha bowl ; 130 ; 5 ; Bowl=450 ; N:5/16/3/3/0.5
Burrito (Restaurant) | Burrito (restaurant) | Burrito (restaurante) ; 200 ; 9 ; Stück=400 ; N:7/25/2/3/0.9
Chili con Carne mit Reis | Chilli con carne with rice | Chili con carne con arroz ; 130 ; 7 ; Teller=450 ; N:4/16/2/2.5/0.6
Penne Arrabbiata (Restaurant) | Penne arrabbiata (restaurant) | Penne arrabbiata (restaurante) ; 150 ; 5 ; Teller=400 ; N:4/24/3/1.5/0.6
Pasta Pesto | Pasta pesto | Pasta al pesto ; 220 ; 6 ; Teller=350 ; N:11/25/1.5/1.5/0.6
Mac and Cheese | Mac and cheese | Macarrones con queso ; 190 ; 8 ; Teller=350 ; N:9/20/2/1/0.8
Risotto (Pilz) | Mushroom risotto | Risotto de setas ; 150 ; 4 ; Teller=400 ; N:6/20/0.5/0.8/0.6
Pfannkuchen herzhaft | Savoury pancake | Crepe salado ; 200 ; 8 ; Stück=200 ; N:10/18/3/1/0.6
Flammkuchen (klassisch) | Tarte flambée (classic) | Tarta flambeada clásica ; 250 ; 8 ; ganze=350 ; N:13/26/3/1.5/1.2
Ofengemüse mit Feta | Roasted vegetables with feta | Verduras al horno con feta ; 110 ; 4 ; Portion=350 ; N:7/7/4/2.5/0.8
Gemüsepfanne mit Tofu | Vegetable stir-fry with tofu | Salteado de verduras con tofu ; 110 ; 7 ; Portion=350 ; N:6/6/3/2/0.6
Frühlingsrollen (TK, gebacken) | Frozen spring rolls (baked) | Rollitos de primavera congelados ; 230 ; 5 ; Stück=30 ; N:12/25/3/2/1.2
Maggi Ravioli in Tomatensauce | Maggi ravioli in tomato sauce | Raviolis Maggi en salsa de tomate ; 85 ; 3 ; Dose=800 | Portion=400 ; N:1.5/15/3/1/0.9
Maggi Magic Asia Nudel Snack | Maggi Magic Asia noodle snack | Maggi Magic Asia ; 440 ; 9 ; Packung=62 ; N:18/60/3/2.5/4.5
Knorr Pasta Snack | Knorr pasta snack | Knorr pasta snack ; 120 ; 4 ; Packung (zubereitet)=330 ; N:3.5/19/2/1/0.9
Dr. Oetker Ristorante Spinaci | Ristorante spinach pizza | Pizza Ristorante espinacas ; 210 ; 8 ; ganze Pizza=390 ; N:9/24/3/2/1
Dr. Oetker Ristorante Pollo | Ristorante chicken pizza | Pizza Ristorante pollo ; 220 ; 10 ; ganze Pizza=355 ; N:9/25/3.5/2/1.1
Dr. Oetker Die Ofenfrische | Ofenfrische pizza | Pizza Ofenfrische ; 240 ; 10 ; ganze Pizza=410 ; N:10/27/3.5/2/1.2
Wagner Piccolinis | Wagner Piccolinis | Wagner Piccolinis ; 250 ; 10 ; Stück=30 ; N:11/28/3.5/2/1.3
Wagner Steinofen Salami | Wagner stone-baked salami | Wagner horno de piedra salami ; 250 ; 10 ; ganze Pizza=350 ; N:11/27/3.5/2/1.3
Gustavo Gusto Pizza Margherita | Gustavo Gusto margherita | Gustavo Gusto margarita ; 220 ; 10 ; ganze Pizza=420 ; N:8/28/3/2/1.1
Frosta Tagliatelle Wildlachs | Frosta tagliatelle with salmon | Tagliatelle con salmón Frosta ; 130 ; 7 ; Packung=500 ; N:5/15/1.5/1/0.6
Frosta Gemüse Bratreis | Frosta vegetable fried rice | Arroz frito con verduras Frosta ; 110 ; 3 ; Packung=500 ; N:2.5/19/2/1.5/0.6
Frosta Thai Curry | Frosta Thai curry | Curry tailandés Frosta ; 110 ; 5 ; Packung=500 ; N:4/13/4/1.5/0.7
Iglo Rahm-Gemüse | Iglo creamed vegetables | Verduras a la crema Iglo ; 70 ; 2 ; Portion=200 ; N:4/5/3/2/0.6
Iglo Backfisch | Iglo battered fish | Pescado rebozado Iglo ; 210 ; 12 ; Stück=105 ; N:12/15/1/0.5/0.8
Iglo Chicken Nuggets | Iglo chicken nuggets | Nuggets de pollo Iglo ; 230 ; 14 ; Stück=20 ; N:12/17/0.5/1/1
Bofrost Kaiserschmarrn | Bofrost Kaiserschmarrn | Kaiserschmarrn Bofrost ; 230 ; 6 ; Portion=200 ; N:7/35/15/1/0.3
Erasco Erbseneintopf | Erasco pea stew | Guiso de guisantes Erasco ; 80 ; 5 ; Dose=800 | Teller=400 ; N:2.5/9/1.5/3/0.9
Erasco Gulaschsuppe | Erasco goulash soup | Sopa gulasch Erasco ; 75 ; 5 ; Teller=400 ; N:3.5/5/2/1/0.9
Sonnen Bassermann Rindfleischsuppe | Beef soup (can) | Sopa de ternera en lata ; 35 ; 3 ; Teller=400 ; N:1.5/2/0.5/0.3/0.9
Hengstenberg Rotkohl | Hengstenberg red cabbage | Lombarda Hengstenberg ; 60 ; 1.2 ; Portion=150 ; N:0.2/13/11/2/0.6
Pfanni Kartoffelknödel | Pfanni potato dumplings | Albóndigas de patata Pfanni ; 120 ; 2.2 ; Stück=75 ; N:0.3/26/1/2/0.8
Pfanni Kartoffelpüree (zubereitet) | Pfanni mashed potatoes (prepared) | Puré Pfanni preparado ; 80 ; 2 ; Portion=200 ; N:3.5/10/2/1/0.5
Uncle Ben's Express Reis Basmati | Uncle Ben's express basmati | Arroz basmati express Uncle Ben's ; 150 ; 3 ; Beutel=250 ; N:2.5/29/0.5/0.8/0.2
Barilla Spaghetti No. 5 (roh) | Barilla spaghetti no. 5 (uncooked) | Espaguetis Barilla nº 5 crudos ; 360 ; 13 ; Portion=100 | Packung=500 ; N:1.5/71/3.5/3/0
Barilla Fusilli (roh) | Barilla fusilli (uncooked) | Fusilli Barilla crudos ; 360 ; 13 ; Portion=100 | Packung=500 ; N:1.5/71/3.5/3/0
Barilla Pesto Rosso | Barilla pesto rosso | Pesto rosso Barilla ; 330 ; 5 ; EL=15 | Glas=200 ; N:31/9/7/3/2.5
Mutti Passata | Mutti passata | Passata Mutti ; 30 ; 1.5 ; EL=15 | Flasche=700 ; N:0.2/5/4.5/1.5/0.1
Gallo Macarrones (roh) | Gallo macaroni (uncooked) | Macarrones Gallo crudos ; 360 ; 12 ; Portion=100 ; N:1.5/72/3/3/0
Hacendado Tortilla de patatas | Store-brand Spanish omelette | Tortilla de patatas Hacendado ; 180 ; 6 ; Portion=100 | Packung=600 ; N:10/15/1.5/1.5/0.7
Hacendado Hummus | Store-brand hummus | Hummus Hacendado ; 300 ; 7 ; EL=20 ; N:24/12/0.5/5/1
Hacendado Gazpacho | Store-brand gazpacho | Gazpacho Hacendado ; 45 ; 0.8 ; Glas=250 ; N:3/4/3.5/0.8/0.5
Barilla Penne Rigate (roh) | Barilla penne rigate (uncooked) | Barilla penne rigate crudos ; 360 ; 13 ; Portion=100 | Packung=500 ; N:1.5/71/3.5/3/0
Barilla Farfalle (roh) | Barilla farfalle (uncooked) | Barilla farfalle crudos ; 360 ; 13 ; Portion=100 ; N:1.5/71/3.5/3/0
Barilla Vollkorn Spaghetti (roh) | Barilla wholewheat spaghetti (uncooked) | Barilla espaguetis integrales crudos ; 350 ; 13 ; Portion=100 ; N:2.5/62/3/8/0
Barilla Protein+ Penne (roh) | Barilla Protein+ penne (uncooked) | Barilla Protein+ penne crudos ; 350 ; 20 ; Portion=100 ; N:2/56/3/6/0
Barilla Linsen Fusilli (roh) | Barilla red lentil fusilli (uncooked) | Barilla fusilli de lentejas crudos ; 340 ; 25 ; Portion=80 ; N:2/47/1/11/0
Barilla Pesto alla Genovese | Barilla pesto genovese | Barilla pesto genovés ; 520 ; 5 ; EL=15 | Glas=190 ; N:52/6/4/2/2.8
Barilla Sugo Basilico | Barilla basilico sauce | Barilla salsa basilico ; 55 ; 1.5 ; Glas=400 | Portion=125 ; N:2.5/6/5/1.5/1
Barilla Sugo Arrabbiata | Barilla arrabbiata sauce | Barilla salsa arrabbiata ; 60 ; 1.5 ; Glas=400 ; N:3/6/5/1.5/1
Barilla Lasagne-Platten (roh) | Barilla lasagne sheets (uncooked) | Barilla láminas de lasaña crudas ; 360 ; 13 ; Platte=20 ; N:1.5/71/3.5/3/0
De Cecco Spaghetti (roh) | De Cecco spaghetti (uncooked) | De Cecco espaguetis crudos ; 355 ; 13 ; Portion=100 ; N:1.5/70/3/3/0
Buitoni Tortellini Ricotta-Spinat | Buitoni ricotta spinach tortellini | Buitoni tortellini ricotta y espinacas ; 280 ; 11 ; Portion=125 ; N:9/37/3/2.5/1
Giovanni Rana Tortelloni | Giovanni Rana tortelloni | Giovanni Rana tortelloni ; 270 ; 11 ; Portion=125 ; N:9/36/3/2.5/1
Bertolli Pesto Verde | Bertolli green pesto | Bertolli pesto verde ; 500 ; 5 ; EL=15 ; N:50/6/3/2/2.5
Miracoli Spaghetti Klassik (zubereitet) | Miracoli spaghetti classic (prepared) | Miracoli espaguetis clásicos (preparado) ; 140 ; 5 ; Portion=300 ; N:4/22/4/1.5/0.8
Knorr Spaghetteria Carbonara (zubereitet) | Knorr Spaghetteria carbonara (prepared) | Knorr Spaghetteria carbonara (preparado) ; 140 ; 5 ; Portion=300 ; N:6/17/1.5/1/1
Knorr Fix für Lasagne | Knorr lasagne mix | Knorr mezcla para lasaña ; 330 ; 8 ; Beutel=60 ; N:2/65/20/4/14
Knorr Fix Spaghetti Bolognese | Knorr bolognese mix | Knorr mezcla boloñesa ; 320 ; 9 ; Beutel=40 ; N:3/60/20/5/12
Maggi Fix Chili con Carne | Maggi chilli con carne mix | Maggi mezcla chili con carne ; 300 ; 8 ; Beutel=35 ; N:3/55/15/6/12
Maggi 5 Minuten Terrine Kartoffelbrei | Maggi 5-minute mash | Maggi puré en 5 minutos ; 90 ; 2 ; Becher (zubereitet)=200 ; N:4/11/1.5/1/0.8
Maggi Würze | Maggi seasoning | Condimento Maggi ; 20 ; 3 ; TL=5 ; N:0/2/1/0/21
Iglo Fischstäbchen | Iglo fish fingers | Iglo palitos de pescado ; 200 ; 12 ; Stück=30 ; N:9/17/1/1/0.8
Iglo Rahmspinat | Iglo creamed spinach | Iglo espinacas a la crema ; 55 ; 2.5 ; Portion=150 ; N:3/3/2/1.5/0.9
Iglo Gemüse-Pfanne Mediterran | Iglo Mediterranean vegetable pan | Iglo verduras mediterráneas ; 60 ; 2 ; Portion=250 ; N:2.5/6/4/2.5/0.6
Frosta Hähnchen Curry | Frosta chicken curry | Frosta curry de pollo ; 110 ; 6 ; Packung=500 ; N:3/15/2.5/1/0.7
Frosta Pasta Bolognese | Frosta pasta bolognese | Frosta pasta boloñesa ; 120 ; 6 ; Packung=500 ; N:3/17/3/1.5/0.7
Frosta Gemüse Pfanne Asia | Frosta Asian vegetable pan | Frosta verduras asiáticas ; 70 ; 2 ; Portion=250 ; N:2.5/8/4/2.5/0.7
Bonduelle Mais | Bonduelle sweetcorn | Maíz Bonduelle ; 75 ; 2.5 ; Dose=140 ; N:1/13/4/2.5/0.4
Bonduelle Kidneybohnen | Bonduelle kidney beans | Alubias rojas Bonduelle ; 110 ; 8 ; Dose=250 ; N:0.5/15/1/7/0.6
Bonduelle Kichererbsen | Bonduelle chickpeas | Garbanzos Bonduelle ; 125 ; 7 ; Dose=265 ; N:2/16/0.5/5/0.5
Bonduelle Erbsen & Möhren | Bonduelle peas & carrots | Guisantes y zanahorias Bonduelle ; 55 ; 3 ; Portion=150 ; N:0.4/8/4/3.5/0.6
Ben's Original Express Reis Natur | Ben's Original express rice plain | Ben's Original arroz express natural ; 145 ; 3 ; Beutel=250 ; N:2/30/0.5/0.8/0.1
Ben's Original Express Reis Mexikanisch | Ben's Original express rice Mexican | Ben's Original arroz express mexicano ; 150 ; 3 ; Beutel=250 ; N:2.5/29/1/1/0.5
Reis-Fit Basmati (roh) | Reis-Fit basmati (uncooked) | Reis-Fit basmati crudo ; 350 ; 8 ; Portion=75 ; N:0.8/78/0.2/1.4/0
Oryza Milchreis (roh) | Oryza pudding rice (uncooked) | Oryza arroz para postre crudo ; 350 ; 7 ; Portion=125 ; N:0.7/78/0.2/1.4/0
Dr. Oetker Paula Pudding Vanille | Dr. Oetker Paula vanilla pudding | Dr. Oetker pudin Paula vainilla ; 120 ; 3 ; Becher=125 ; N:3/18/14/0.3/0.1
Dr. Oetker Pudding Vanille (Pulver) | Dr. Oetker vanilla pudding powder | Dr. Oetker pudin de vainilla en polvo ; 350 ; 0.3 ; Beutel=37 ; N:0.1/87/0/1/0.6
Dr. Oetker Backin | Dr. Oetker baking powder | Levadura química Dr. Oetker ; 140 ; 0 ; Päckchen=15 ; N:0/35/0/0/25
Dr. Oetker Pizzateig (fertig) | Dr. Oetker pizza dough (ready) | Masa de pizza Dr. Oetker ; 280 ; 7 ; Packung=400 ; N:9/45/3/2/1.3
Tante Fanny Pizzateig | Tante Fanny pizza dough | Masa de pizza Tante Fanny ; 270 ; 7 ; Packung=400 ; N:8/46/2/2/1.2
Tante Fanny Blätterteig | Tante Fanny puff pastry | Hojaldre Tante Fanny ; 390 ; 6 ; Rolle=275 ; N:25/33/1.5/2/1
Henglein Kloßteig | Henglein dumpling dough | Masa para albóndigas Henglein ; 100 ; 2 ; Portion=150 ; N:0.3/22/0.5/2/0.8
Henglein Schupfnudeln | Henglein potato noodles | Schupfnudeln Henglein ; 170 ; 4 ; Portion=200 ; N:2.5/33/0.5/2/0.8
Bürger Maultaschen | Bürger Maultaschen | Maultaschen Bürger ; 210 ; 9 ; Stück=75 ; N:9/23/1.5/1.5/1.2
Lacroix Rinderbrühe | Lacroix beef stock | Caldo de carne Lacroix ; 3 ; 0.5 ; Tasse=250 ; N:0.1/0.2/0.2/0/0.8
Kühne Rotkohl | Kühne red cabbage | Lombarda Kühne ; 60 ; 1.2 ; Portion=150 ; N:0.2/13/11/2/0.6
Develey Ketchup | Develey ketchup | Ketchup Develey ; 110 ; 1.5 ; EL=15 ; N:0.2/24/22/1/2.4
Heinz Ketchup 50 % weniger Zucker | Heinz reduced-sugar ketchup | Heinz ketchup 50 % menos azúcar ; 60 ; 1.5 ; EL=15 ; N:0.2/11/9/1/1.8
Thomy Mayonnaise | Thomy mayonnaise | Mayonesa Thomy ; 720 ; 1 ; EL=15 ; N:79/2/1.5/0/1.2
Kraft Miracel Whip | Miracel Whip | Miracel Whip ; 390 ; 1 ; EL=15 ; N:35/17/14/0/1.2
Hähnchenschnitzel paniert (TK, Hofer/Aldi) | Breaded chicken schnitzel (frozen, Aldi) | Escalope de pollo empanada (congelada, Aldi) ; 230 ; 14 ; Stück=100 | Packung=500 ; N:13/15/1/1/1.1
Schweineschnitzel paniert (TK, Hofer/Aldi) | Breaded pork schnitzel (frozen, Aldi) | Escalope de cerdo empanada (congelada, Aldi) ; 245 ; 14 ; Stück=125 | Packung=500 ; N:14/15/1/1/1.1
Putenschnitzel paniert (TK, Lidl) | Breaded turkey schnitzel (frozen, Lidl) | Escalope de pavo empanada (congelada, Lidl) ; 220 ; 15 ; Stück=100 ; N:12/14/1/1/1.1
Wiener Schnitzel vom Schwein (TK, fertig gebraten) | Wiener schnitzel pork (frozen, pre-fried) | Escalope vienesa de cerdo (congelada, frita) ; 255 ; 15 ; Stück=110 ; N:15/15/1/1/1.1
Cordon bleu vom Schwein (TK) | Pork cordon bleu (frozen) | Cordon bleu de cerdo (congelado) ; 240 ; 14 ; Stück=125 ; N:13/15/1/1/1.4
Cordon bleu vom Huhn (TK) | Chicken cordon bleu (frozen) | Cordon bleu de pollo (congelado) ; 225 ; 14 ; Stück=125 ; N:12/15/1/1/1.4
Hähnchen-Sticks paniert (TK) | Breaded chicken sticks (frozen) | Palitos de pollo empanados (congelados) ; 240 ; 14 ; Stück=25 | Packung=400 ; N:13/17/1/1/1.2
Chicken Wings (TK, gewürzt) | Chicken wings (frozen, seasoned) | Alitas de pollo (congeladas, sazonadas) ; 230 ; 18 ; Stück=40 ; N:15/3/2/0/1.4
Hähnchen-Crunchies (TK) | Chicken crunchies (frozen) | Crujientes de pollo (congelados) ; 250 ; 13 ; Stück=20 ; N:14/17/1/1/1.3
Backfisch (TK) | Battered fish (frozen) | Pescado rebozado (congelado) ; 210 ; 12 ; Stück=100 ; N:11/16/1/1/0.8
Fischstäbchen (TK, Hofer/Aldi) | Fish fingers (frozen, Aldi) | Palitos de pescado (congelados, Aldi) ; 195 ; 12 ; Stück=30 | Packung=450 ; N:9/17/1/1/0.8
Iglo Fischstäbchen Backofen | Iglo oven fish fingers | Iglo palitos de pescado al horno ; 200 ; 12 ; Stück=30 ; N:9/17/1/1/0.8
Iglo Filegro | Iglo Filegro | Iglo Filegro ; 210 ; 13 ; Stück=100 ; N:11/15/1/1/0.9
Iglo Schlemmerfilet à la Bordelaise | Iglo Schlemmerfilet Bordelaise | Iglo Schlemmerfilet Bordelaise ; 145 ; 12 ; Packung=380 ; N:8/5/1/0.5/0.9
Iglo Schlemmerfilet Brokkoli-Mandel | Iglo Schlemmerfilet broccoli almond | Iglo Schlemmerfilet brócoli y almendra ; 140 ; 12 ; Packung=380 ; N:8/5/1/0.8/0.8
Iglo Veggie Love Burger | Iglo Veggie Love burger | Iglo Veggie Love hamburguesa ; 200 ; 9 ; Stück=85 ; N:10/16/3/4/1.2
Iglo Rahm-Spinat | Iglo creamed spinach | Iglo espinacas a la crema ; 60 ; 3 ; Packung=450 | Portion=150 ; N:3.5/3.5/2/1.5/0.9
Iglo Pfannengemüse Italienisch | Iglo pan vegetables Italian | Iglo verduras a la sartén italianas ; 70 ; 2 ; Packung=450 | Portion=225 ; N:3.5/6/3.5/2.5/0.6
Frosta Nasi Goreng | Frosta nasi goreng | Frosta nasi goreng ; 120 ; 5 ; Packung=500 | Portion=250 ; N:4/16/3/1.5/1
Frosta Butter Chicken | Frosta butter chicken | Frosta butter chicken ; 125 ; 6.5 ; Packung=500 | Portion=250 ; N:4/15/3/1/0.7
Frosta Tortellini Ricotta-Spinat | Frosta tortellini ricotta spinach | Frosta tortellini ricotta y espinaca ; 140 ; 5 ; Packung=500 | Portion=250 ; N:5/18/2/1.5/0.8
Frosta Penne Gorgonzola | Frosta penne gorgonzola | Frosta penne gorgonzola ; 135 ; 5 ; Packung=500 | Portion=250 ; N:5/17/2/1.5/0.8
Frosta Spaghetti Bolognese | Frosta spaghetti bolognese | Frosta espaguetis boloñesa ; 120 ; 6 ; Packung=500 | Portion=250 ; N:3/16/3/1.5/0.7
Frosta Hühnerfrikassee mit Reis | Frosta chicken fricassee with rice | Frosta fricasé de pollo con arroz ; 115 ; 6 ; Packung=500 | Portion=250 ; N:3/16/1/0.8/0.6
Frosta Fischstäbchen | Frosta fish fingers | Frosta palitos de pescado ; 200 ; 12 ; Stück=30 ; N:9/17/1/1/0.8
Frosta Gemüse-Pfanne Toskana | Frosta vegetable pan Tuscany | Frosta verduras Toscana ; 70 ; 2.5 ; Packung=480 | Portion=240 ; N:3.5/7/3.5/2.5/0.6
Frosta Wok-Gemüse | Frosta wok vegetables | Frosta verduras wok ; 60 ; 2 ; Packung=480 | Portion=240 ; N:2.5/7/4/2.5/0.6
Frosta Chili sin Carne | Frosta chili sin carne | Frosta chili sin carne ; 105 ; 5 ; Packung=500 | Portion=250 ; N:3/11/3/4/0.7
Frosta Rahm-Geschnetzeltes mit Spätzle | Frosta creamy sliced meat with spätzle | Frosta carne en salsa de nata con spätzle ; 140 ; 7 ; Packung=500 | Portion=250 ; N:5/16/1.5/1/0.7
Bratkartoffeln (TK, Pfanne) | Fried potatoes (frozen, pan) | Patatas salteadas (congeladas) ; 135 ; 2.5 ; Packung=750 | Portion=250 ; N:5/19/0.8/2/0.6
Kartoffelpuffer / Reibekuchen (TK) | Potato pancakes (frozen) | Tortitas de patata (congeladas) ; 195 ; 3 ; Stück=50 ; N:9/24/1/2.5/0.6
Rösti-Ecken (TK) | Rösti wedges (frozen) | Triángulos de rösti (congelados) ; 165 ; 2.5 ; Stück=40 ; N:7/21/0.5/2.5/0.6
Kroketten (TK, gebacken) | Croquettes (frozen, baked) | Croquetas de patata (congeladas, horneadas) ; 200 ; 3 ; Stück=20 ; N:9/25/1/2/0.8
Pommes (TK, Backofen, McCain) | Oven fries (frozen, McCain) | Patatas fritas al horno (congeladas, McCain) ; 155 ; 2.5 ; Portion=150 | Packung=750 ; N:5/24/0.5/2.5/0.4
Wedges (TK, gewürzt) | Potato wedges (frozen, seasoned) | Gajos de patata (congelados) ; 150 ; 2.5 ; Portion=150 ; N:5/22/0.5/2.5/0.6
Süßkartoffel-Pommes (TK) | Sweet potato fries (frozen) | Patatas fritas de boniato (congeladas) ; 165 ; 2 ; Portion=150 ; N:6/24/6/3.5/0.6
Germknödel (TK, mit Vanillesoße) | Yeast dumpling with vanilla sauce (frozen) | Germknödel con salsa de vainilla (congelado) ; 240 ; 5.5 ; Stück=170 ; N:8/37/15/2/0.2
Marillenknödel (TK) | Apricot dumplings (frozen) | Knödel de albaricoque (congelados) ; 190 ; 4 ; Stück=60 ; N:6/30/12/1.5/0.2
Topfenknödel (TK) | Quark dumplings (frozen) | Knödel de requesón (congelados) ; 200 ; 7 ; Stück=55 ; N:8/26/10/1/0.2
Kasnocken / Käsespätzle (TK) | Cheese spätzle (frozen) | Spätzle con queso (congelados) ; 190 ; 8 ; Packung=500 | Portion=250 ; N:9/18/1.5/1.5/0.8
Spinatknödel (TK) | Spinach dumplings (frozen) | Knödel de espinacas (congelados) ; 170 ; 6 ; Stück=75 ; N:8/19/1.5/2/0.7
Gnocchi in Tomatensoße (TK) | Gnocchi in tomato sauce (frozen) | Ñoquis en salsa de tomate (congelados) ; 115 ; 3 ; Packung=450 ; N:3/18/3/1.5/0.7
Lasagne Bolognese (TK, Hofer/Aldi) | Lasagne bolognese (frozen, Aldi) | Lasaña boloñesa (congelada, Aldi) ; 140 ; 7 ; Packung=400 ; N:7/13/3/1/0.7
Gemüselasagne (TK) | Vegetable lasagne (frozen) | Lasaña de verduras (congelada) ; 115 ; 4.5 ; Packung=400 ; N:5/13/3/1.5/0.6
Moussaka (TK) | Moussaka (frozen) | Musaka (congelada) ; 125 ; 6 ; Packung=400 ; N:7/9/3/1.5/0.6
Canneloni Ricotta-Spinat (TK) | Cannelloni ricotta spinach (frozen) | Canelones ricotta y espinaca (congelados) ; 135 ; 5.5 ; Packung=400 ; N:6/15/3/1.5/0.7
Spaghetti Carbonara (TK, Fertiggericht) | Spaghetti carbonara (frozen ready meal) | Espaguetis carbonara (congelados) ; 155 ; 6 ; Packung=400 ; N:7/17/1.5/1/0.8
Rindsgulasch mit Nudeln (TK, Fertiggericht) | Beef goulash with noodles (frozen ready meal) | Gulasch de ternera con pasta (congelado) ; 120 ; 7 ; Packung=400 ; N:4/13/2/1/0.7
Schweinsbraten mit Knödel (TK, Fertiggericht) | Roast pork with dumplings (frozen ready meal) | Asado de cerdo con knödel (congelado) ; 140 ; 7 ; Packung=450 ; N:6/15/1.5/1/0.8
Hühnercurry mit Reis (TK, Fertiggericht) | Chicken curry with rice (frozen ready meal) | Curry de pollo con arroz (congelado) ; 115 ; 6 ; Packung=400 ; N:3/16/2.5/1/0.6
Chili con Carne mit Reis (TK, Fertiggericht) | Chili con carne with rice (frozen ready meal) | Chili con carne con arroz (congelado) ; 120 ; 6 ; Packung=400 ; N:3/16/2.5/2.5/0.6
Mikrowellen-Menü (Fertiggericht, Schale) | Microwave meal tray | Plato preparado microondas ; 115 ; 6 ; Schale=400 ; N:4/14/2.5/1.5/0.7
Frühlingsrollen (TK, Mini) | Mini spring rolls (frozen) | Mini rollitos de primavera (congelados) ; 215 ; 5 ; Stück=15 | Packung=300 ; N:10/26/3/2/1.2
Frühlingsrollen (TK, groß) | Spring rolls large (frozen) | Rollitos de primavera grandes (congelados) ; 210 ; 5 ; Stück=60 ; N:10/25/3/2/1.2
Gyoza (TK) | Gyoza (frozen) | Gyoza (congeladas) ; 200 ; 7.5 ; Stück=20 | Packung=600 ; N:8/23/2/1.5/1.1
Dim Sum (TK) | Dim sum (frozen) | Dim sum (congelado) ; 190 ; 7 ; Stück=20 ; N:7/22/2/1/1.1
Tiefkühl-Burritos | Frozen burritos | Burritos congelados ; 220 ; 8 ; Stück=180 ; N:8/28/2/3/1
Mini-Pizzen (TK) | Mini pizzas (frozen) | Mini pizzas (congeladas) ; 250 ; 9 ; Stück=30 ; N:11/28/4/2/1.2
Flammkuchen Elsässer Art (TK) | Tarte flambée Alsatian (frozen) | Tarta flambeada alsaciana (congelada) ; 245 ; 8 ; Stück=320 | Viertel=80 ; N:12/26/3/1.5/1.2
Wagner Flammkuchen Elsässer Art | Wagner tarte flambée | Wagner tarta flambeada ; 250 ; 8 ; Stück=320 | Viertel=80 ; N:13/26/3/1.5/1.2
Dr. Oetker Bistro Baguette Salami | Dr. Oetker Bistro baguette salami | Dr. Oetker Bistro baguette salami ; 255 ; 9.5 ; Stück=125 ; N:11/29/3/2/1.4
Dr. Oetker Bistro Baguette Champignon | Dr. Oetker Bistro baguette mushroom | Dr. Oetker Bistro baguette champiñón ; 230 ; 8 ; Stück=125 ; N:9/28/3/2/1.2
Wagner Piccolinis Salami | Wagner Piccolinis salami | Wagner Piccolinis salami ; 250 ; 10 ; Stück=30 | Packung=270 ; N:11/28/3.5/2/1.3
Wagner Piccolinis Drei Käse | Wagner Piccolinis three cheese | Wagner Piccolinis tres quesos ; 250 ; 10 ; Stück=30 | Packung=270 ; N:11/27/3/2/1.2
Pizza Margherita (TK) | Frozen pizza Margherita | Pizza margarita (congelada) ; 235 ; 10 ; Pizza=340 | Viertel=85 ; N:9/29/3.5/2/1.2
Pizza Salami (TK) | Frozen pizza salami | Pizza salami (congelada) ; 255 ; 10.5 ; Pizza=340 | Viertel=85 ; N:11/28/3.5/2/1.4
Pizza Thunfisch (TK) | Frozen pizza tuna | Pizza de atún (congelada) ; 225 ; 11 ; Pizza=355 | Viertel=89 ; N:8/27/3/2/1.2
Pizza Speciale (TK) | Frozen pizza speciale | Pizza especial (congelada) ; 240 ; 10 ; Pizza=350 | Viertel=88 ; N:10/27/3.5/2/1.3
Pizza Hawaii (TK) | Frozen pizza Hawaii | Pizza hawaiana (congelada) ; 220 ; 9.5 ; Pizza=355 | Viertel=89 ; N:8/28/5/2/1.2
Pizza Spinat (TK) | Frozen pizza spinach | Pizza de espinacas (congelada) ; 215 ; 9 ; Pizza=390 | Viertel=98 ; N:8/26/3/2/1.1
Pizza Vier Käse (TK) | Frozen pizza four cheese | Pizza cuatro quesos (congelada) ; 260 ; 11 ; Pizza=340 | Viertel=85 ; N:12/27/3/1.5/1.3
Pizza Prosciutto (TK) | Frozen pizza prosciutto | Pizza prosciutto (congelada) ; 230 ; 10.5 ; Pizza=340 | Viertel=85 ; N:9/27/3.5/2/1.3
Pizza Diavolo (TK) | Frozen pizza diavolo | Pizza diavolo (congelada) ; 255 ; 10 ; Pizza=350 | Viertel=88 ; N:11/28/3.5/2/1.4
Pizza Vegetaria / Gemüse (TK) | Frozen vegetable pizza | Pizza vegetal (congelada) ; 200 ; 8 ; Pizza=385 | Viertel=96 ; N:7/26/4/2.5/1
Pizza Kebab (TK) | Frozen kebab pizza | Pizza kebab (congelada) ; 235 ; 11 ; Pizza=370 | Viertel=93 ; N:10/26/3/2/1.3
Steinofenpizza Salami (TK, Hofer/Aldi) | Stone-baked pizza salami (frozen, Aldi) | Pizza al horno de piedra salami (congelada, Aldi) ; 250 ; 10 ; Pizza=350 | Viertel=88 ; N:11/27/3.5/2/1.4
Steinofenpizza Margherita (TK, Hofer/Aldi) | Stone-baked pizza Margherita (frozen, Aldi) | Pizza al horno de piedra margarita (congelada, Aldi) ; 230 ; 10 ; Pizza=340 | Viertel=85 ; N:9/28/3.5/2/1.2
Trattoria Alfredo Pizza Salami (Lidl) | Trattoria Alfredo pizza salami (Lidl) | Trattoria Alfredo pizza salami (Lidl) ; 250 ; 10 ; Pizza=350 | Viertel=88 ; N:11/27/3.5/2/1.4
Trattoria Alfredo Pizza Margherita (Lidl) | Trattoria Alfredo pizza Margherita (Lidl) | Trattoria Alfredo pizza margarita (Lidl) ; 235 ; 10 ; Pizza=340 | Viertel=85 ; N:9/29/3.5/2/1.2
Trattoria Alfredo Pizza Tonno (Lidl) | Trattoria Alfredo pizza tonno (Lidl) | Trattoria Alfredo pizza atún (Lidl) ; 225 ; 11 ; Pizza=355 | Viertel=89 ; N:8/27/3/2/1.2
REWE Beste Wahl Steinofenpizza Salami | REWE Beste Wahl stone-baked pizza salami | REWE Beste Wahl pizza salami ; 250 ; 10 ; Pizza=350 | Viertel=88 ; N:11/27/3.5/2/1.4
Gut & Günstig Pizza Salami (Edeka) | Gut & Günstig pizza salami (Edeka) | Gut & Günstig pizza salami (Edeka) ; 245 ; 10 ; Pizza=320 | Viertel=80 ; N:11/27/3.5/2/1.4
Ja! Pizza Salami (Rewe) | Ja! pizza salami (Rewe) | Ja! pizza salami (Rewe) ; 245 ; 10 ; Pizza=320 | Viertel=80 ; N:11/27/3.5/2/1.4
Wagner Steinofen Pizza Margherita | Wagner stone oven pizza Margherita | Wagner horno de piedra margarita ; 225 ; 10 ; Pizza=350 | Viertel=88 ; N:8/28/3.5/2/1.2
Wagner Steinofen Pizza Speciale | Wagner stone oven pizza speciale | Wagner horno de piedra especial ; 235 ; 10 ; Pizza=360 | Viertel=90 ; N:10/27/3.5/2/1.3
Wagner Steinofen Pizza Thunfisch | Wagner stone oven pizza tuna | Wagner horno de piedra atún ; 220 ; 11 ; Pizza=360 | Viertel=90 ; N:8/26/3/2/1.2
Wagner Steinofen Pizza Spinat | Wagner stone oven pizza spinach | Wagner horno de piedra espinacas ; 205 ; 9 ; Pizza=390 | Viertel=98 ; N:8/25/3/2/1.1
Wagner Big Pizza Supreme | Wagner Big Pizza Supreme | Wagner Big Pizza Supreme ; 250 ; 10 ; Pizza=420 | Viertel=105 ; N:11/27/4/2/1.4
Wagner Big Pizza BBQ Chicken | Wagner Big Pizza BBQ chicken | Wagner Big Pizza BBQ pollo ; 235 ; 10.5 ; Pizza=430 | Viertel=108 ; N:9/27/5/2/1.3
Wagner Die Backfrische Mozzarella | Wagner Die Backfrische mozzarella | Wagner Die Backfrische mozzarella ; 235 ; 10 ; Pizza=350 | Viertel=88 ; N:9/28/3.5/2/1.2
Gustavo Gusto Pizza Salame | Gustavo Gusto pizza salame | Gustavo Gusto pizza salame ; 245 ; 10.5 ; Pizza=440 | Viertel=110 ; N:10/28/3/2/1.3
Gustavo Gusto Pizza Spinaci | Gustavo Gusto pizza spinaci | Gustavo Gusto pizza espinacas ; 215 ; 9.5 ; Pizza=430 | Viertel=108 ; N:8/26/3/2/1.1
Gustavo Gusto Pizza Prosciutto e Funghi | Gustavo Gusto pizza prosciutto e funghi | Gustavo Gusto pizza jamón y champiñones ; 220 ; 10 ; Pizza=430 | Viertel=108 ; N:8/27/3/2/1.2
Gustavo Gusto Pizza Diavola | Gustavo Gusto pizza diavola | Gustavo Gusto pizza diavola ; 245 ; 10 ; Pizza=440 | Viertel=110 ; N:11/27/3/2/1.4
Dr. Oetker Ristorante Pizza Speciale | Dr. Oetker Ristorante pizza speciale | Dr. Oetker Ristorante pizza especial ; 245 ; 10 ; Pizza=330 | Viertel=83 ; N:11/26/3.5/2/1.3
Dr. Oetker Ristorante Pizza Quattro Formaggi | Dr. Oetker Ristorante pizza quattro formaggi | Dr. Oetker Ristorante pizza cuatro quesos ; 265 ; 11 ; Pizza=340 | Viertel=85 ; N:13/26/3/1.5/1.3
Dr. Oetker Ristorante Pizza Hawaii | Dr. Oetker Ristorante pizza Hawaii | Dr. Oetker Ristorante pizza hawaiana ; 220 ; 9.5 ; Pizza=355 | Viertel=89 ; N:8/27/5/2/1.2
Dr. Oetker Ristorante Pizza Prosciutto | Dr. Oetker Ristorante pizza prosciutto | Dr. Oetker Ristorante pizza prosciutto ; 235 ; 10.5 ; Pizza=330 | Viertel=83 ; N:10/26/3.5/2/1.3
Dr. Oetker Ristorante Pizza Vegetale | Dr. Oetker Ristorante pizza vegetale | Dr. Oetker Ristorante pizza vegetal ; 200 ; 7.5 ; Pizza=385 | Viertel=96 ; N:8/25/4/2.5/1.1
Dr. Oetker Ristorante Pizza Diavola | Dr. Oetker Ristorante pizza diavola | Dr. Oetker Ristorante pizza diavola ; 255 ; 10 ; Pizza=350 | Viertel=88 ; N:12/26/3.5/2/1.4
Dr. Oetker Tradizionale Pizza Margherita | Dr. Oetker Tradizionale pizza Margherita | Dr. Oetker Tradizionale pizza margarita ; 225 ; 10 ; Pizza=385 | Viertel=96 ; N:8/28/3/2/1.2
Dr. Oetker Tradizionale Pizza Salame | Dr. Oetker Tradizionale pizza salame | Dr. Oetker Tradizionale pizza salame ; 245 ; 10.5 ; Pizza=380 | Viertel=95 ; N:10/28/3.5/2/1.4
Dr. Oetker La Mia Grande Pizza | Dr. Oetker La Mia Grande pizza | Dr. Oetker La Mia Grande pizza ; 235 ; 10 ; Pizza=420 | Viertel=105 ; N:10/26/3.5/2/1.3
Dr. Oetker Suprema Pizza Calabrese | Dr. Oetker Suprema pizza calabrese | Dr. Oetker Suprema pizza calabresa ; 250 ; 10.5 ; Pizza=380 | Viertel=95 ; N:11/26/3.5/2/1.4
Dr. Oetker Die Ofenfrische Margherita | Dr. Oetker Die Ofenfrische Margherita | Dr. Oetker Die Ofenfrische margarita ; 235 ; 10 ; Pizza=410 | Viertel=103 ; N:9/28/3.5/2/1.2
Dr. Oetker Proteinpizza | Dr. Oetker protein pizza | Dr. Oetker pizza proteica ; 200 ; 14 ; Pizza=380 | Viertel=95 ; N:8/17/3/4/1.1
Casa Tarradellas Pizza Prosciutto | Casa Tarradellas pizza prosciutto | Casa Tarradellas pizza jamón ; 235 ; 10 ; Pizza=410 | Viertel=103 ; N:9/27/3/2/1.3
Alberto Pizza Salami | Alberto pizza salami | Alberto pizza salami ; 250 ; 10 ; Pizza=320 | Viertel=80 ; N:11/27/3.5/2/1.4
Pizza Proteinboden (TK) | Frozen protein-crust pizza | Pizza con base proteica (congelada) ; 190 ; 15 ; Pizza=360 | Viertel=90 ; N:8/13/3/5/1.1
Pizza Blumenkohlboden (TK) | Frozen cauliflower-crust pizza | Pizza con base de coliflor (congelada) ; 165 ; 8 ; Pizza=360 | Viertel=90 ; N:8/14/3/3/1
Pizza vegan (TK) | Frozen vegan pizza | Pizza vegana (congelada) ; 220 ; 7 ; Pizza=380 | Viertel=95 ; N:9/28/4/3/1.1
Knorr Spaghetteria Spinaci (zubereitet) | Knorr Spaghetteria spinach (prepared) | Knorr Spaghetteria espinacas (preparado) ; 130 ; 4 ; Portion=250 ; N:4/19/2/1.5/0.8
Knorr Snack Bar Nudeln in Käsesoße | Knorr snack noodles cheese sauce | Knorr fideos snack queso ; 400 ; 12 ; Becher=60 ; N:14/55/4/3/4.5
Maggi 5 Minuten Terrine Hühner-Nudeltopf | Maggi 5-minute cup chicken noodle | Maggi 5 minutos fideos con pollo ; 380 ; 12 ; Becher=57 ; N:8/62/4/3/5
Maggi 5 Minuten Terrine Nudeln in Rahmsoße | Maggi 5-minute cup noodles cream sauce | Maggi 5 minutos fideos en salsa de nata ; 410 ; 10 ; Becher=60 ; N:15/57/5/2.5/4.5
Maggi 5 Minuten Terrine Spaghetti Bolognese | Maggi 5-minute cup spaghetti bolognese | Maggi 5 minutos espaguetis boloñesa ; 360 ; 11 ; Becher=60 ; N:8/60/8/3/5
Maggi 5 Minuten Terrine Käse-Spätzle | Maggi 5-minute cup cheese spätzle | Maggi 5 minutos spätzle con queso ; 410 ; 12 ; Becher=56 ; N:16/55/3/2/4.5
Maggi Fix & Frisch Nudeln (zubereitet) | Maggi ready noodles (prepared) | Maggi fideos preparados ; 130 ; 4 ; Portion=250 ; N:4/19/2/1/0.8
Erasco Linseneintopf (Dose) | Erasco lentil stew (can) | Erasco potaje de lentejas (lata) ; 95 ; 5 ; Dose=400 | Portion=400 ; N:2.5/11/1.5/3.5/0.8
Erasco Gulaschsuppe (Dose) | Erasco goulash soup (can) | Erasco sopa de gulasch (lata) ; 70 ; 4 ; Dose=390 ; N:3/5/2/1/0.9
Erasco Kartoffelsuppe (Dose) | Erasco potato soup (can) | Erasco sopa de patata (lata) ; 65 ; 2 ; Dose=390 ; N:3/7/1/1/0.8
Sonnen Bassermann Chili con Carne (Dose) | Sonnen Bassermann chili con carne (can) | Sonnen Bassermann chili con carne (lata) ; 110 ; 7 ; Dose=400 ; N:4/11/3/4/0.8
Maggi Ravioli in Tomatensoße (Dose) | Maggi ravioli in tomato sauce (can) | Maggi raviolis en salsa de tomate (lata) ; 85 ; 3 ; Dose=800 | Portion=400 ; N:1.5/15/3/1/0.9
Mikrowellen-Reis Basmati (Beutel) | Microwave rice basmati (pouch) | Arroz basmati microondas (bolsa) ; 150 ; 3 ; Beutel=250 ; N:2/30/0.5/0.8/0.1

@Beilagen | Sides | Guarniciones ; 🍚
Reis (gekocht) | Rice (cooked) | Arroz cocido ; 130 ; 2.7 ; Portion=200 | EL=20 ; N:0.3/28/0.1/0.4/0
Nudeln (gekocht) | Pasta (cooked) | Pasta cocida ; 150 ; 5 ; Portion=250 ; N:0.9/30/0.5/1.5/0
Vollkornnudeln (gekocht) | Wholegrain pasta (cooked) | Pasta integral cocida ; 140 ; 5.5 ; Portion=250 ; N:1/26/1/4/0
Couscous (gekocht) | Couscous (cooked) | Cuscús cocido ; 112 ; 3.8 ; Portion=200 ; N:0.2/23/0.1/1.4/0
Quinoa (gekocht) | Quinoa (cooked) | Quinoa cocida ; 120 ; 4.4 ; Portion=180 ; N:1.9/21/0.9/2.8/0
Bulgur (gekocht) | Bulgur (cooked) | Bulgur cocido ; 83 ; 3 ; Portion=200 ; N:0.2/19/0.1/4.5/0
Linsen (gekocht) | Lentils (cooked) | Lentejas cocidas ; 116 ; 9 ; Portion=200 ; N:0.4/20/1.8/8/0
Kichererbsen (gekocht) | Chickpeas (cooked) | Garbanzos cocidos ; 140 ; 8 ; Portion=200 ; N:2.6/21/4.8/7.6/0
Kroketten | Potato croquettes | Croquetas de patata ; 200 ; 3 ; Stück=20 ; N:9/26/1/2/0.8
Kartoffelklöße | Potato dumplings | Albóndigas de patata ; 120 ; 2.5 ; Stück=80 ; N:0.3/26/1/2/0.8
Semmelknödel | Bread dumpling | Knödel de pan ; 170 ; 5 ; Stück=100 ; N:4/28/2/2/0.8
Rösti | Rösti | Rösti ; 200 ; 2.5 ; Stück=100 ; N:11/23/0.5/2.5/0.6
Kartoffel-Wedges | Potato wedges | Patatas gajo ; 180 ; 3 ; Portion=200 ; N:7/25/0.5/2.5/0.6
Baguette zum Fondue | Bread cubes for fondue | Pan para fondue ; 260 ; 8.5 ; Portion=100 ; N:1.5/52/2.5/3/1.5
Reis (roh) | Rice (uncooked) | Arroz crudo ; 350 ; 7 ; Portion=80 | Tasse=180 ; N:0.7/78/0.2/1.4/0
Basmatireis (roh) | Basmati rice (uncooked) | Arroz basmati crudo ; 350 ; 8 ; Portion=80 ; N:0.8/78/0.2/1.4/0
Vollkornreis (roh) | Brown rice (uncooked) | Arroz integral crudo ; 350 ; 7.5 ; Portion=80 ; N:2.5/72/0.7/3.5/0
Milchreis (roh) | Pudding rice (uncooked) | Arroz para postre crudo ; 345 ; 7 ; Portion=60 ; N:0.7/78/0.2/1.4/0
Nudeln (roh) | Pasta (uncooked) | Pasta cruda ; 355 ; 12.5 ; Portion=120 | Packung=500 ; N:1.5/71/3/3/0
Spaghetti (roh) | Spaghetti (uncooked) | Espaguetis crudos ; 355 ; 12.5 ; Portion=120 | Packung=500 ; N:1.5/71/3/3/0
Vollkornnudeln (roh) | Wholewheat pasta (uncooked) | Pasta integral cruda ; 340 ; 14 ; Portion=120 ; N:2.5/62/3/8/0
Eiernudeln (roh) | Egg noodles (uncooked) | Fideos al huevo crudos ; 380 ; 14 ; Portion=120 ; N:3.5/69/2/3/0.1
Reisnudeln (roh) | Rice noodles (uncooked) | Fideos de arroz crudos ; 360 ; 6 ; Portion=80 ; N:0.6/80/0/1.5/0.1
Mie-Nudeln (roh) | Chinese noodles (uncooked) | Fideos chinos crudos ; 370 ; 12 ; Nest=60 ; N:2/72/3/3/0.2
Couscous (roh) | Couscous (uncooked) | Cuscús crudo ; 360 ; 12 ; Portion=70 ; N:1.5/70/1.5/5/0
Bulgur (roh) | Bulgur (uncooked) | Bulgur crudo ; 345 ; 12 ; Portion=70 ; N:1.5/69/0.5/12/0
Quinoa (roh) | Quinoa (uncooked) | Quinoa cruda ; 365 ; 14 ; Portion=70 ; N:6/58/3/7/0
Linsen (rot, roh) | Red lentils (uncooked) | Lentejas rojas crudas ; 340 ; 25 ; Portion=70 | Tasse=190 ; N:1.5/49/2/11/0
Linsen (braun, roh) | Brown lentils (uncooked) | Lentejas pardinas crudas ; 330 ; 24 ; Portion=70 ; N:1.5/41/2/17/0
Kichererbsen (roh) | Dried chickpeas | Garbanzos secos ; 360 ; 19 ; Portion=70 ; N:6/47/10/17/0
Polenta (roh) | Polenta (uncooked) | Polenta cruda ; 360 ; 8 ; Portion=70 ; N:1.2/76/0.5/4/0
Hirse (roh) | Millet (uncooked) | Mijo crudo ; 355 ; 11 ; Portion=70 ; N:4/69/1/4/0
Buchweizen (roh) | Buckwheat (uncooked) | Trigo sarraceno crudo ; 345 ; 13 ; Portion=70 ; N:3.5/70/0.5/4/0
Gnocchi (Packung, roh) | Gnocchi (packaged) | Ñoquis envasados ; 150 ; 4 ; Packung=500 | Portion=250 ; N:0.3/33/0.5/1.5/1
Spätzle (Kühlregal) | Fresh spätzle | Spätzle frescos ; 210 ; 7 ; Portion=200 ; N:2.5/37/1/1.5/0.6
Kartoffelpüree (Pulver, zubereitet) | Instant mashed potatoes | Puré instantáneo ; 90 ; 2.3 ; Portion=200 ; N:3.5/12/1.5/1/0.6
Reis im Kochbeutel (gekocht) | Boil-in-bag rice (cooked) | Arroz en bolsa cocido ; 140 ; 3 ; Beutel=250 ; N:0.3/30/0.1/0.4/0
Express-Reis (Ben's Original) | Microwave rice (Ben's Original) | Arroz express (Ben's Original) ; 160 ; 3 ; Beutel=250 ; N:2.5/30/0.5/0.8/0.2
Pommes (TK, roh) | Frozen fries (uncooked) | Patatas congeladas crudas ; 140 ; 2.2 ; Portion=150 ; N:3.5/24/0.5/2.5/0.1
Klöße (halb & halb) | Potato dumplings | Albóndigas de patata ; 110 ; 2.5 ; Stück=90 ; N:0.3/24/1/2/0.7
Kartoffelgratin | Potato gratin | Gratén de patatas ; 140 ; 4 ; Portion=250 ; N:8/12/2/1/0.6
Reis mit Gemüse | Rice with vegetables | Arroz con verduras ; 130 ; 3 ; Portion=200 ; N:1.5/25/1.5/1.5/0.4
Basmatireis (gekocht) | Cooked basmati rice | Arroz basmati cocido ; 140 ; 3 ; Portion=200 | Tasse=160 ; N:0.4/30/0.1/0.5/0
Jasminreis (roh) | Jasmine rice (uncooked) | Arroz jazmín crudo ; 350 ; 7 ; Portion=80 ; N:0.7/78/0.2/1/0
Jasminreis (gekocht) | Cooked jasmine rice | Arroz jazmín cocido ; 130 ; 2.7 ; Portion=200 ; N:0.3/28/0.1/0.4/0
Sushireis (roh) | Sushi rice (uncooked) | Arroz para sushi crudo ; 350 ; 6.5 ; Portion=80 ; N:0.5/79/0.2/1/0
Sushireis (gekocht) | Cooked sushi rice | Arroz para sushi cocido ; 130 ; 2.4 ; Portion=150 ; N:0.3/28/0.1/0.3/0
Vollkornreis (gekocht) | Cooked brown rice | Arroz integral cocido ; 120 ; 2.6 ; Portion=200 ; N:1/25/0.3/1.6/0
Wildreis-Mischung (gekocht) | Cooked wild rice mix | Mezcla de arroz salvaje cocido ; 120 ; 3.5 ; Portion=200 ; N:0.5/24/0.5/1.8/0
Proteinnudeln (roh) | Protein pasta (uncooked) | Pasta proteica cruda ; 340 ; 25 ; Portion=100 ; N:2/47/3/8/0
Linsennudeln (roh) | Lentil pasta (uncooked) | Pasta de lentejas cruda ; 340 ; 25 ; Portion=100 ; N:2/47/1/11/0
Kichererbsennudeln (roh) | Chickpea pasta (uncooked) | Pasta de garbanzos cruda ; 350 ; 21 ; Portion=100 ; N:6/46/3/10/0
Konjaknudeln | Konjac noodles | Fideos de konjac ; 10 ; 0.2 ; Packung (abgetropft)=200 ; N:0/0.5/0/3/0
Hirse (gekocht) | Cooked millet | Mijo cocido ; 120 ; 3.5 ; Portion=200 ; N:1/23/0.1/1.3/0
Polenta (zubereitet) | Cooked polenta | Polenta cocida ; 70 ; 1.6 ; Portion=250 ; N:0.3/15/0.2/0.6/0.2
Kartoffelknödel (Packung) | Potato dumplings (packaged) | Albóndigas de patata envasadas ; 120 ; 2.2 ; Stück=75 ; N:0.3/26/1/2/0.8
Grießknödel | Semolina dumpling | Albóndiga de sémola ; 180 ; 6 ; Stück=60 ; N:6/25/2/1/0.6
Serviettenknödel | Napkin dumpling | Albóndiga de servilleta ; 210 ; 7 ; Scheibe=60 ; N:8/27/2.5/1.5/0.9
Gnocchi (aus der Pfanne/Airfryer) | Pan-fried gnocchi | Ñoquis salteados ; 170 ; 4 ; Portion=200 ; N:4/30/0.5/1.5/1
Schupfnudeln | Potato noodles | Ñoquis alargados ; 160 ; 4 ; Portion=200 ; N:2.5/30/0.5/2/0.8
Kroketten (Airfryer) | Air-fried croquettes | Croquetas en freidora de aire ; 170 ; 3 ; Stück=25 ; N:6/26/1/2/0.8
Rösti (Packung) | Rösti (packaged) | Rösti envasado ; 150 ; 2.5 ; Stück=100 ; N:6/21/0.5/2/0.6
Kartoffelpuffer | Potato pancakes | Tortitas de patata ; 200 ; 3 ; Stück=70 ; N:11/22/1/2/0.6
Linsen (rot, gekocht) | Cooked red lentils | Lentejas rojas cocidas ; 115 ; 8.5 ; Portion=200 ; N:0.4/20/1.5/4.5/0
Linsen (Beluga, gekocht) | Cooked beluga lentils | Lentejas beluga cocidas ; 120 ; 9 ; Portion=200 ; N:0.4/20/1/8/0
Kidneybohnen (gekocht) | Cooked kidney beans | Alubias rojas cocidas ; 115 ; 8.5 ; Portion=150 ; N:0.5/21/0.5/6.4/0
Weiße Bohnen (gekocht) | Cooked white beans | Alubias blancas cocidas ; 110 ; 7.5 ; Portion=150 ; N:0.4/19/0.5/6/0
Maultaschen (Packung) | Maultaschen (pack) | Maultaschen (paquete) ; 210 ; 9 ; Stück=75 | Packung=450 ; N:9/23/1.5/1.5/1.2
Schupfnudeln (Packung) | Potato noodles (pack) | Schupfnudeln (paquete) ; 170 ; 4 ; Portion=200 | Packung=500 ; N:2.5/33/0.5/2/0.8
Semmelknödel (Packung) | Bread dumplings (pack) | Albóndigas de pan (paquete) ; 200 ; 7 ; Stück=80 ; N:4/35/2/2/1
Tortellini (frisch, Packung) | Fresh tortellini (pack) | Tortellini frescos ; 290 ; 12 ; Portion=125 | Packung=250 ; N:9/40/2/2.5/1

@Milch & Käse | Dairy & cheese | Lácteos y quesos ; 🧀
Milch 3,5 % | Whole milk 3.5% | Leche entera ; 64 ; 3.4 ; Glas=200 | Tasse=150 | Schuss=20 ; N:3.5/4.8/4.8/0/0.1
Milch 1,5 % | Semi-skimmed milk 1.5% | Leche semidesnatada ; 47 ; 3.4 ; Glas=200 | Tasse=150 | Schuss=20 ; N:1.5/4.8/4.8/0/0.1
Hafermilch | Oat milk | Bebida de avena ; 45 ; 0.5 ; Glas=200 | Schuss=20 ; N:1.5/6.7/4/0.8/0.1
Hafermilch (Oatly Barista) | Oat milk (Oatly Barista) | Bebida de avena (Oatly Barista) ; 60 ; 1 ; Glas=200 | Schuss=20 ; N:3/6.6/3.4/0.8/0.1
Sojamilch | Soy milk | Bebida de soja ; 40 ; 3.3 ; Glas=200 ; N:2/1/0.5/0.5/0.1
Sojadrink (Alpro) | Soy drink (Alpro) | Bebida de soja (Alpro) ; 39 ; 3 ; Glas=200 ; N:1.8/2.5/2.5/0.5/0.1
Mandeldrink | Almond drink | Bebida de almendra ; 15 ; 0.5 ; Glas=200 ; N:1.1/0.3/0/0.4/0.1
Joghurt natur 3,5 % | Plain yogurt 3.5% | Yogur natural ; 65 ; 3.8 ; Becher=150 | EL=20 ; N:3.5/4.5/4.5/0/0.1
Joghurt 1,5 % | Low-fat yogurt 1.5% | Yogur desnatado ; 48 ; 4 ; Becher=150 | EL=20 ; N:1.5/4.5/4.5/0/0.1
Griechischer Joghurt 10 % | Greek yogurt 10% | Yogur griego ; 120 ; 4 ; Becher=150 | EL=30 ; N:10/4/4/0/0.1
Erdbeerjoghurt | Strawberry yogurt | Yogur de fresa ; 95 ; 3.5 ; Becher=150 ; N:2.5/14/13/0.2/0.1
Fruchtjoghurt | Fruit yogurt | Yogur de frutas ; 95 ; 3.5 ; Becher=150 ; N:2.5/14/13/0.2/0.1
Vanillejoghurt | Vanilla yogurt | Yogur de vainilla ; 100 ; 3.5 ; Becher=150 ; N:3/15/14/0/0.1
Activia (Danone) | Activia (Danone) | Activia (Danone) ; 75 ; 3.7 ; Becher=115 ; N:3/10/10/0/0.1
Skyr natur | Skyr (plain) | Skyr natural ; 63 ; 11 ; Becher=150 | Packung=450 ; N:0.2/4/4/0/0.1
Skyr mit Frucht | Fruit skyr | Skyr de frutas ; 80 ; 9 ; Becher=150 ; N:0.2/10/9.5/0.2/0.1
Magerquark | Low-fat quark | Queso quark desnatado ; 68 ; 12 ; Packung=250 | EL=30 ; N:0.3/4/4/0/0.1
Quark 20 % | Quark 20% | Quark ; 110 ; 12 ; Packung=250 | EL=30 ; N:5/3.5/3.5/0/0.1
Kräuterquark | Herb quark | Quark a las hierbas ; 140 ; 8 ; Portion=50 ; N:10/3.5/3/0.2/0.8
Hüttenkäse | Cottage cheese | Requesón ; 100 ; 12 ; Becher=200 ; N:4.5/3/3/0/0.8
Schokopudding | Chocolate pudding | Natillas de chocolate ; 110 ; 3 ; Becher=125 ; N:3/17/14/0.5/0.1
High Protein Pudding (Ehrmann) | High protein pudding (Ehrmann) | Pudin proteico (Ehrmann) ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Milchreis (Müller) | Rice pudding (Müller) | Arroz con leche (Müller) ; 110 ; 3.3 ; Becher=200 ; N:3/18/9/0.2/0.1
Müllermilch | Müllermilch (flavoured milk) | Batido Müllermilch ; 70 ; 3.4 ; Flasche=400 ; N:1.5/10/10/0/0.1
Actimel | Actimel | Actimel ; 75 ; 2.7 ; Flasche=100 ; N:1.5/12/11/0/0.1
Fruchtzwerge (Danone) | Petit Suisse (Danone) | Danonino ; 100 ; 6.4 ; Becher=50 ; N:2.5/12/11/0/0.1
Müller Froop | Müller Froop | Müller Froop ; 105 ; 3.5 ; Becher=150 ; N:3/15/14/0.2/0.1
Monte (Zott) | Monte (Zott) | Monte (Zott) ; 165 ; 3.6 ; Becher=55 ; N:9/17/16/0.3/0.1
Paula Pudding (Dr. Oetker) | Paula pudding (Dr. Oetker) | Natillas Paula (Dr. Oetker) ; 105 ; 3 ; Becher=125 ; N:3/17/14/0.3/0.1
Alpro Joghurtalternative | Alpro plant yogurt | Yogur vegetal Alpro ; 50 ; 4 ; Becher=150 ; N:2.5/2/0.5/1/0.1
Buttermilch | Buttermilk | Suero de leche ; 37 ; 3.5 ; Glas=250 ; N:0.5/4/4/0/0.1
Kefir | Kefir | Kéfir ; 60 ; 3.4 ; Glas=250 ; N:1.5/4/4/0/0.1
Gouda | Gouda | Queso gouda ; 360 ; 25 ; Scheibe=25 ; N:28/0/0/0/1.8
Emmentaler | Emmental | Queso emmental ; 380 ; 28 ; Scheibe=25 ; N:30/0/0/0/0.5
Bergkäse | Mountain cheese | Queso de montaña ; 400 ; 28 ; Scheibe=25 ; N:32/0/0/0/1.5
Manchego | Manchego | Queso manchego ; 420 ; 26 ; Scheibe=20 | Portion=40 ; N:34/0.5/0.5/0/1.6
Queso fresco | Fresh cheese (queso fresco) | Queso fresco ; 200 ; 12 ; Scheibe=40 ; N:15/2/2/0/0.8
Mozzarella | Mozzarella | Mozzarella ; 250 ; 18 ; Kugel=125 | Scheibe=20 ; N:18/1/1/0/0.5
Mozzarella light | Light mozzarella | Mozzarella light ; 160 ; 19 ; Kugel=125 ; N:9/1/1/0/0.5
Feta | Feta | Queso feta ; 270 ; 17 ; Portion=50 ; N:21/0.7/0.7/0/2.5
Camembert | Camembert | Camembert ; 300 ; 20 ; Ecke=30 ; N:24/0.1/0.1/0/1.6
Brie | Brie | Brie ; 330 ; 20 ; Ecke=30 ; N:28/0.1/0.1/0/1.5
Parmesan | Parmesan | Parmesano ; 400 ; 32 ; EL=5 | Portion=10 ; N:29/0/0/0/1.6
Frischkäse | Cream cheese | Queso crema ; 240 ; 6 ; Portion=30 | TL=10 ; N:22/3.5/3.5/0/0.8
Frischkäse light | Light cream cheese | Queso crema light ; 140 ; 8 ; Portion=30 ; N:10/4/4/0/0.8
Schmelzkäse | Processed cheese | Queso fundido ; 280 ; 13 ; Ecke=17 ; N:22/6/5/0/2.3
Babybel | Babybel | Babybel ; 300 ; 22 ; Stück=22 ; N:23/0/0/0/1.7
Halloumi | Halloumi | Halloumi ; 320 ; 22 ; Scheibe=40 ; N:25/2/2/0/2.8
Butter | Butter | Mantequilla ; 740 ; 0.7 ; Portion=10 | TL=5 ; N:82/0.6/0.6/0/0
Margarine | Margarine | Margarina ; 700 ; 0 ; TL=5 ; N:78/0.5/0.5/0/0.4
Sahne | Cream | Nata ; 290 ; 2.4 ; EL=15 ; N:30/3.2/3.2/0/0.1
Schmand | Sour cream (24%) | Nata agria ; 240 ; 3 ; EL=20 ; N:24/3.5/3.5/0/0.1
Sprühsahne | Whipped cream (spray) | Nata montada ; 260 ; 2 ; Portion=20 ; N:23/11/10/0/0.1
Ei (roh) | Egg (raw) | Huevo crudo ; 155 ; 12.5 ; Stück (M)=58 | Stück (L)=68 ; N:10/0.7/0.7/0/0.35
Eiweiß (Eiklar) | Egg white | Clara de huevo ; 48 ; 11 ; Stück=33 ; N:0.2/0.7/0.7/0/0.4
Eigelb | Egg yolk | Yema de huevo ; 320 ; 16 ; Stück=18 ; N:28/0.3/0.3/0/0.1
Mascarpone | Mascarpone | Mascarpone ; 440 ; 4.5 ; EL=20 | Packung=250 ; N:46/3.5/3.5/0/0.1
Ricotta | Ricotta | Ricotta ; 150 ; 8.5 ; EL=20 | Packung=250 ; N:11/3.5/3.5/0/0.2
Crème fraîche | Crème fraîche | Crème fraîche ; 290 ; 2.5 ; EL=15 | Becher=150 ; N:30/2.5/2.5/0/0.1
Saure Sahne | Sour cream | Nata agria ; 180 ; 3 ; EL=15 | Becher=200 ; N:18/3.5/3.5/0/0.1
Kochsahne 15 % | Cooking cream 15 % | Nata para cocinar 15 % ; 160 ; 3 ; Schuss=30 | Packung=200 ; N:15/4/4/0/0.1
Schlagsahne 30 % | Whipping cream 30 % | Nata para montar ; 290 ; 2.4 ; EL=15 | Becher=200 ; N:30/3.2/3.2/0/0.1
Kondensmilch | Evaporated milk | Leche evaporada ; 130 ; 6.5 ; TL=5 | Portion (10 g)=10 ; N:7.5/10/10/0/0.3
Gezuckerte Kondensmilch | Sweetened condensed milk | Leche condensada ; 320 ; 7.5 ; EL=20 ; N:8/55/55/0/0.3
Cheddar | Cheddar | Cheddar ; 400 ; 25 ; Scheibe=20 ; N:33/0.5/0.5/0/1.7
Butterkäse | Butter cheese | Queso mantecoso ; 350 ; 22 ; Scheibe=20 ; N:28/0/0/0/1.6
Tilsiter | Tilsit cheese | Queso tilsit ; 350 ; 26 ; Scheibe=20 ; N:28/0/0/0/1.8
Edamer | Edam | Edam ; 330 ; 25 ; Scheibe=20 ; N:25/0/0/0/1.9
Maasdamer | Maasdam | Maasdam ; 350 ; 27 ; Scheibe=20 ; N:28/0/0/0/1
Leerdammer | Leerdammer | Leerdammer ; 350 ; 27 ; Scheibe=20 ; N:28/0/0/0/1
Old Amsterdam | Old Amsterdam | Old Amsterdam ; 400 ; 29 ; Scheibe=20 ; N:31/0/0/0/1.7
Ziegenkäse | Goat cheese | Queso de cabra ; 290 ; 19 ; Scheibe=25 ; N:23/1/1/0/1.2
Gorgonzola | Gorgonzola | Gorgonzola ; 350 ; 19 ; Portion=30 ; N:30/0.5/0.5/0/1.6
Grana Padano | Grana Padano | Grana Padano ; 390 ; 33 ; EL gerieben=7 ; N:29/0/0/0/1.5
Pecorino | Pecorino | Pecorino ; 390 ; 28 ; EL gerieben=7 ; N:32/0/0/0/2.3
Harzer Käse | Harzer cheese | Queso Harz ; 120 ; 29 ; Stück=30 ; N:0.7/0/0/0/4.5
Reibekäse (Gouda) | Grated cheese | Queso rallado ; 360 ; 25 ; Handvoll=30 | Packung=200 ; N:28/0/0/0/1.8
Pizzakäse | Pizza cheese | Queso para pizza ; 300 ; 22 ; Handvoll=30 ; N:22/0.5/0.5/0/1.4
Burrata | Burrata | Burrata ; 260 ; 14 ; Stück=125 ; N:22/1/1/0/0.4
Grillkäse | Grilling cheese | Queso para la parrilla ; 300 ; 21 ; Stück=80 ; N:24/1/1/0/2
Queso curado | Cured cheese | Queso curado ; 420 ; 28 ; Scheibe=20 ; N:35/0.5/0.5/0/1.6
Queso de Burgos | Burgos cheese | Queso de Burgos ; 180 ; 12 ; Portion=60 ; N:13/3/3/0/0.6
Philadelphia | Philadelphia | Philadelphia ; 230 ; 5.5 ; EL=15 | Packung=175 ; N:21/4/4/0/0.7
Hüttenkäse light | Cottage cheese light | Requesón light ; 70 ; 12 ; Becher=200 ; N:1.5/3/3/0/0.7
Protein-Joghurt (Ehrmann) | High-protein yoghurt (Ehrmann) | Yogur proteico (Ehrmann) ; 75 ; 10 ; Becher=200 ; N:0.3/8/6/0/0.2
Protein-Quark (Exquisa) | Protein quark (Exquisa) | Quark proteico (Exquisa) ; 60 ; 10 ; Becher=200 ; N:0.3/4/4/0/0.1
Vla (Vanille) | Vanilla custard (vla) | Natillas holandesas ; 105 ; 3 ; Schale=150 ; N:3/16/13/0/0.1
Vanillepudding | Vanilla pudding | Natillas ; 105 ; 3 ; Becher=125 ; N:3/17/14/0.3/0.1
Grießpudding (Becher) | Semolina pudding | Pudin de sémola ; 110 ; 3.5 ; Becher=125 ; N:3/18/12/0.3/0.1
Danette | Danette | Danette ; 125 ; 3 ; Becher=125 ; N:4.5/18/15/0.5/0.1
Natillas | Natillas | Natillas ; 115 ; 3 ; Becher=125 ; N:3/19/15/0/0.1
Arroz con leche | Spanish rice pudding | Arroz con leche ; 130 ; 3.5 ; Becher=125 ; N:3.5/21/12/0.3/0.1
Ayran | Ayran | Ayran ; 35 ; 1.5 ; Becher=250 ; N:1.8/2.5/2.5/0/0.4
Lassi | Lassi | Lassi ; 75 ; 3 ; Glas=250 ; N:2/11/10/0/0.1
Kakao-Drink (fertig) | Chocolate milk | Batido de cacao ; 65 ; 3.3 ; Flasche=500 | Glas=250 ; N:1.5/10/10/0.5/0.1
Laktosefreie Milch 1,5 % | Lactose-free milk 1.5 % | Leche sin lactosa 1,5 % ; 46 ; 3.4 ; Glas=250 ; N:1.5/4.7/4.7/0/0.1
Kokosmilch (Drink) | Coconut milk drink | Bebida de coco ; 20 ; 0.1 ; Glas=250 ; N:1/2.5/2/0/0.1
Reisdrink | Rice drink | Bebida de arroz ; 50 ; 0.1 ; Glas=250 ; N:1/10/7/0.1/0.1
Kokosjoghurt | Coconut yoghurt | Yogur de coco ; 120 ; 1 ; Becher=125 ; N:10/7/3/0.5/0.1
Quarkspeise | Quark dessert | Postre de quark ; 130 ; 6 ; Becher=150 ; N:7/12/11/0/0.1
Zott Sahne-Joghurt | Zott cream yoghurt | Yogur cremoso Zott ; 120 ; 3 ; Becher=150 ; N:9/9/9/0/0.1
Ehrmann Almighurt | Ehrmann Almighurt | Ehrmann Almighurt ; 100 ; 3.5 ; Becher=150 ; N:3/15/14/0.2/0.1
Landliebe Joghurt | Landliebe yoghurt | Yogur Landliebe ; 100 ; 3.5 ; Becher=150 ; N:3.5/14/13/0.2/0.1
Müller Joghurt mit der Ecke | Müller corner yoghurt | Yogur Müller con esquina ; 125 ; 3.5 ; Becher=150 ; N:4/18/17/0.3/0.1
Dr. Oetker Paula | Dr. Oetker Paula pudding | Pudin Paula Dr. Oetker ; 110 ; 3 ; Becher=125 ; N:3/18/15/0.3/0.1
Danone Dany Sahne | Danone Dany cream dessert | Dany Sahne Danone ; 140 ; 3 ; Becher=115 ; N:7/17/15/0/0.1
Arla Skyr Natur | Arla skyr plain | Skyr natural Arla ; 60 ; 11 ; Becher=150 ; N:0.2/3.5/3.5/0/0.1
Exquisa Frischkäse | Exquisa cream cheese | Queso crema Exquisa ; 220 ; 6 ; EL=15 ; N:20/4/4/0/0.7
Weihenstephan H-Milch 3,5 % | Weihenstephan milk 3.5 % | Leche Weihenstephan 3,5 % ; 64 ; 3.4 ; Glas=250 ; N:3.5/4.8/4.8/0/0.1
Bärenmarke Kondensmilch | Bärenmarke evaporated milk | Leche evaporada Bärenmarke ; 130 ; 6.5 ; Portion (10 g)=10 ; N:7.5/10/10/0/0.3
Kerrygold Butter | Kerrygold butter | Mantequilla Kerrygold ; 740 ; 0.7 ; TL=5 | EL=12 ; N:82/0.6/0.6/0/0
Rama | Rama margarine | Margarina Rama ; 530 ; 0 ; TL=5 | EL=12 ; N:59/0.5/0.5/0/0.3
Lätta | Lätta spread | Lätta ; 360 ; 0.5 ; TL=5 ; N:39/2/1/0/0.4
Babybel (Stück) | Babybel (piece) | Babybel (unidad) ; 300 ; 22 ; Stück=20 ; N:23/0/0/0/1.7
La vache qui rit (Ecke) | The Laughing Cow (wedge) | La vaca que ríe (porción) ; 240 ; 10 ; Ecke=16 ; N:20/6/6/0/2
Danone Actimel | Danone Actimel | Actimel Danone ; 75 ; 2.7 ; Fläschchen=100 ; N:1.5/12/11/0/0.1
Yakult | Yakult | Yakult ; 65 ; 1.3 ; Fläschchen=65 ; N:0/15/14/0/0
Central Lechera Asturiana Semidesnatada | Asturiana semi-skimmed milk | Leche semidesnatada Asturiana ; 46 ; 3.1 ; Glas=250 ; N:1.6/4.6/4.6/0/0.1
Pascual Yogur Natural | Pascual plain yoghurt | Yogur natural Pascual ; 60 ; 3.5 ; Becher=125 ; N:3/4.5/4.5/0/0.1
Danone Natillas | Danone natillas | Natillas Danone ; 120 ; 3 ; Becher=125 ; N:4/18/15/0/0.1
Magertopfen / Magerquark | Low-fat quark | Quark desnatado ; 67 ; 12 ; Becher=250 | EL=30 ; N:0.3/4/4/0/0.1
Topfen 20 % | Quark 20 % fat | Quark 20 % ; 110 ; 12.5 ; Becher=250 | EL=30 ; N:5/3.5/3.5/0/0.1
Topfen 40 % | Quark 40 % fat | Quark 40 % ; 160 ; 11 ; Becher=250 ; N:11/3/3/0/0.1
Laktosefreier Magertopfen | Lactose-free low-fat quark | Quark desnatado sin lactosa ; 70 ; 12 ; Becher=250 ; N:0.3/4/4/0/0.1
Körniger Frischkäse (fettarm) | Cottage cheese (low fat) | Requesón granulado bajo en grasa ; 70 ; 12 ; Becher=200 ; N:2/3/3/0/0.5
Griechischer Joghurt 0 % | Greek yoghurt 0 % | Yogur griego 0 % ; 55 ; 10 ; Becher=170 | EL=20 ; N:0.2/3.5/3.5/0/0.1
Griechischer Joghurt 2 % | Greek yoghurt 2 % | Yogur griego 2 % ; 75 ; 9 ; Becher=170 ; N:2/3.5/3.5/0/0.1
Naturjoghurt fettarm 1,5 % | Low-fat plain yoghurt 1.5 % | Yogur natural bajo en grasa ; 48 ; 4 ; Becher=150 | EL=20 ; N:1.5/4.5/4.5/0/0.1
Joghurt 0,1 % | Fat-free yoghurt | Yogur desnatado ; 40 ; 4.5 ; Becher=150 ; N:0.1/4.5/4.5/0/0.1
Laktosefreier Joghurt | Lactose-free yoghurt | Yogur sin lactosa ; 60 ; 4 ; Becher=150 ; N:3/4.5/4.5/0/0.1
Skyr Vanille | Vanilla skyr | Skyr vainilla ; 80 ; 9 ; Becher=150 ; N:0.2/10/9.5/0/0.1
Skyr Erdbeere | Strawberry skyr | Skyr fresa ; 78 ; 9 ; Becher=150 ; N:0.2/10/9.5/0.2/0.1
Eiweißpudding (Schoko) | Protein pudding (chocolate) | Pudin proteico (chocolate) ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Milch 0,5 % | Skimmed milk 0.5 % | Leche desnatada ; 35 ; 3.5 ; Glas=250 ; N:0.5/4.8/4.8/0/0.1
Leichtmilch 1,5 % | Semi-skimmed milk 1.5 % | Leche semidesnatada ; 47 ; 3.4 ; Glas=250 ; N:1.5/4.8/4.8/0/0.1
Cremefine 7 % | Cremefine 7 % cooking cream | Crema para cocinar 7 % ; 86 ; 3 ; EL=15 | Packung=250 ; N:7/4/4/0/0.1
Cremefine 15 % | Cremefine 15 % | Crema para cocinar 15 % ; 160 ; 2.8 ; EL=15 | Packung=250 ; N:15/4/4/0/0.1
Leichter Rahm / Kochrahm 10 % | Light cream 10 % | Nata ligera 10 % ; 120 ; 3 ; EL=15 | Becher=200 ; N:10/4/4/0/0.1
Sauerrahm 15 % | Sour cream 15 % | Nata agria 15 % ; 160 ; 2.8 ; EL=15 | Becher=200 ; N:15/3.5/3.5/0/0.1
Frischkäse (mager / 0,2 %) | Fat-free cream cheese | Queso crema desnatado ; 70 ; 11 ; EL=20 | Packung=200 ; N:0.2/4/4/0/0.7
Hirtenkäse light | Light white cheese | Queso blanco light ; 160 ; 19 ; Portion=50 ; N:9/1/1/0/2.5
Feta light | Light feta | Feta light ; 180 ; 20 ; Portion=50 ; N:10/1/1/0/2.5
Reibekäse light | Light grated cheese | Queso rallado light ; 260 ; 30 ; Handvoll=30 | EL=8 ; N:16/0/0/0/1.8
Gouda light | Light gouda | Gouda light ; 270 ; 30 ; Scheibe=20 ; N:17/0/0/0/1.8
Hüttenkäse mit Kräutern | Herb cottage cheese | Requesón con hierbas ; 100 ; 11 ; Becher=200 ; N:4/3/3/0/0.8
Parmesan (gerieben) | Grated parmesan | Parmesano rallado ; 400 ; 35 ; EL=7 ; N:29/0/0/0/1.6
Raclettekäse | Raclette cheese | Queso raclette ; 350 ; 23 ; Scheibe=30 ; N:27/0/0/0/1.8
Schafskäse | Sheep's cheese | Queso de oveja ; 260 ; 17 ; Portion=50 ; N:20/1/1/0/2.5
Ziegenfrischkäse | Fresh goat cheese | Queso fresco de cabra ; 250 ; 12 ; Portion=30 ; N:20/1.5/1.5/0/0.8
Milchshake (Fastfood) | Fast food milkshake | Batido de comida rápida ; 110 ; 3 ; Becher=400 ; N:3/18/16/0.3/0.2
Ehrmann High Protein Joghurt Vanille | Ehrmann high protein yoghurt vanilla | Yogur Ehrmann proteico vainilla ; 70 ; 10 ; Becher=200 ; N:0.3/7/5/0/0.2
Ehrmann High Protein Drink Schoko | Ehrmann high protein drink chocolate | Bebida proteica Ehrmann chocolate ; 60 ; 8 ; Flasche=250 ; N:0.8/5/3/0.5/0.2
Müller High Protein Pudding | Müller high protein pudding | Pudin proteico Müller ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Arla Protein Joghurt | Arla protein yoghurt | Yogur proteico Arla ; 65 ; 10 ; Becher=200 ; N:0.3/6/5/0/0.2
Milram Kefir | Milram kefir | Kéfir Milram ; 60 ; 3.3 ; Glas=250 ; N:1.5/4/4/0/0.1
Weihenstephan Rahmjoghurt | Weihenstephan cream yoghurt | Yogur cremoso Weihenstephan ; 120 ; 3 ; Becher=150 ; N:10/4/4/0/0.1
Bauer Fruchtjoghurt | Bauer fruit yoghurt | Yogur de frutas Bauer ; 100 ; 3.5 ; Becher=150 ; N:3/15/14/0.2/0.1
Zott Monte Drink | Zott Monte drink | Bebida Zott Monte ; 90 ; 3 ; Flasche=200 ; N:4/11/10/0.2/0.1
Dr. Oetker Grießpudding | Dr. Oetker semolina pudding | Pudin de sémola Dr. Oetker ; 110 ; 3.5 ; Becher=150 ; N:3/18/12/0.3/0.1
Alpro Skyr-Style | Alpro skyr style | Alpro estilo skyr ; 60 ; 10 ; Becher=150 ; N:1.5/3/1/1/0.1
Philadelphia Balance | Philadelphia balance | Philadelphia balance ; 150 ; 7 ; EL=15 ; N:11/5/5/0/0.8
Kiri (Würfel) | Kiri (portion) | Kiri (porción) ; 340 ; 7 ; Würfel=18 ; N:32/3/3/0/1.2
Bresso | Bresso | Bresso ; 280 ; 7 ; EL=15 ; N:25/3/3/0/1.3
Président Camembert | Président camembert | Camembert Président ; 300 ; 20 ; Ecke=30 ; N:24/0.1/0.1/0/1.6
Galbani Mozzarella | Galbani mozzarella | Mozzarella Galbani ; 250 ; 18 ; Kugel=125 ; N:18/1/1/0/0.5
Galbani Ricotta | Galbani ricotta | Ricotta Galbani ; 150 ; 8 ; EL=20 ; N:11/3.5/3.5/0/0.2
Grünländer | Grünländer cheese | Queso Grünländer ; 350 ; 24 ; Scheibe=20 ; N:28/0/0/0/1.6
Milkana Schmelzkäse | Milkana processed cheese | Queso fundido Milkana ; 250 ; 12 ; Ecke=25 ; N:19/6/5/0/2.2
Patros Feta | Patros feta | Feta Patros ; 270 ; 17 ; Portion=50 ; N:21/0.7/0.7/0/2.5
Gervais Hüttenkäse | Gervais cottage cheese | Requesón Gervais ; 100 ; 12 ; Becher=200 ; N:4.5/3/3/0/0.8
Schmelzkäse light | Light processed cheese | Queso fundido light ; 170 ; 14 ; EL=20 | Packung=200 ; N:9/8/6/0/2.2
Landliebe Landmilch 3,8 % | Landliebe whole milk 3.8% | Landliebe leche entera 3,8 % ; 67 ; 3.4 ; Glas=250 ; N:3.8/4.8/4.8/0/0.1
Landliebe Joghurt mild | Landliebe mild yoghurt | Landliebe yogur suave ; 75 ; 3.8 ; Becher=150 ; N:3.5/4.5/4.5/0/0.1
Landliebe Fruchtjoghurt Erdbeere | Landliebe strawberry yoghurt | Landliebe yogur de fresa ; 100 ; 3.3 ; Becher=150 ; N:3/14/13/0.2/0.1
Landliebe Grießpudding | Landliebe semolina pudding | Landliebe pudin de sémola ; 120 ; 3.5 ; Becher=150 ; N:3.5/18/12/0.3/0.1
Landliebe Sahnepudding Vanille | Landliebe vanilla cream pudding | Landliebe pudin de vainilla ; 130 ; 3 ; Becher=150 ; N:6/16/13/0.2/0.1
Landliebe Butter | Landliebe butter | Mantequilla Landliebe ; 740 ; 0.7 ; TL=5 | EL=12 ; N:82/0.6/0.6/0/0
Landliebe Quark | Landliebe quark | Requesón Landliebe ; 140 ; 11 ; EL=30 ; N:8/4/4/0/0.1
Müller Müllermilch Schoko | Müllermilch chocolate | Müllermilch chocolate ; 65 ; 3.4 ; Flasche=400 ; N:1.5/9/9/0.5/0.1
Müller Müllermilch Erdbeer | Müllermilch strawberry | Müllermilch fresa ; 65 ; 3.3 ; Flasche=400 ; N:1.5/9.5/9.5/0/0.1
Müller Müllermilch Protein | Müllermilch protein | Müllermilch proteína ; 60 ; 7 ; Flasche=400 ; N:0.5/5/4.5/0/0.1
Danone Activia Natur | Danone Activia plain | Danone Activia natural ; 70 ; 4 ; Becher=115 ; N:3/5/5/0/0.1
Danone Fruchtzwerge | Danone Fruchtzwerge | Danone Petit Suisse ; 100 ; 5.5 ; Becher=50 ; N:2.5/12/11/0/0.1
Danone Dany Sahne Vanille | Danone Dany vanilla | Danone Dany vainilla ; 120 ; 2.5 ; Becher=115 ; N:6/15/13/0/0.1
Danone Oikos Griechischer Joghurt | Danone Oikos Greek yoghurt | Danone Oikos yogur griego ; 120 ; 4 ; Becher=115 ; N:9/4.5/4/0/0.1
Zott Sahnejoghurt | Zott cream yoghurt | Zott yogur cremoso ; 120 ; 3 ; Becher=150 ; N:9/9/9/0/0.1
Zott Sahnepudding | Zott cream pudding | Zott pudin cremoso ; 130 ; 3 ; Becher=150 ; N:6/17/14/0.2/0.1
Bärenmarke Alpenmilch 3,8 % | Bärenmarke alpine milk 3.8% | Bärenmarke leche alpina 3,8 % ; 67 ; 3.4 ; Glas=250 ; N:3.8/4.8/4.8/0/0.1
Weihenstephan H-Milch 1,5 % | Weihenstephan UHT milk 1.5% | Weihenstephan leche UHT 1,5 % ; 47 ; 3.4 ; Glas=250 ; N:1.5/4.8/4.8/0/0.1
Arla Buko Frischkäse | Arla Buko cream cheese | Arla Buko queso crema ; 250 ; 6 ; EL=15 ; N:23/3.5/3.5/0/0.8
Exquisa Frischkäse 0,2 % | Exquisa cream cheese 0.2% | Exquisa queso crema 0,2 % ; 65 ; 11 ; EL=15 ; N:0.2/4/4/0/0.7
Kerrygold Original Irische Butter | Kerrygold Irish butter | Mantequilla irlandesa Kerrygold ; 740 ; 0.6 ; TL=5 | EL=12 ; N:82/0.6/0.6/0/0
Leerdammer Original | Leerdammer original | Leerdammer original ; 360 ; 27 ; Scheibe=25 ; N:27/0/0/0/1
Gouda jung (Frau Antje) | Young gouda | Gouda tierno ; 360 ; 24 ; Scheibe=25 ; N:28/0/0/0/1.8
Bergader Bavaria Blu | Bavaria Blu | Bavaria Blu ; 420 ; 14 ; Portion=30 ; N:39/0.5/0.5/0/1.6
Rougette Grillkäse | Rougette grilling cheese | Queso para la parrilla Rougette ; 320 ; 20 ; Stück=90 ; N:25/1/1/0/2
Hochland Grünländer Scheiben | Hochland Grünländer slices | Lonchas Hochland Grünländer ; 350 ; 24 ; Scheibe=20 ; N:28/0/0/0/1.6
Patros Natur | Patros feta | Patros feta ; 270 ; 17 ; Portion=50 ; N:21/0.7/0.7/0/2.5
Milch 0,1 % (Magermilch) | Skimmed milk 0.1% | Leche desnatada 0,1 % ; 34 ; 3.4 ; Glas=250 | EL=15 | Tasse=150 ; N:0.1/4.8/4.8/0/0.1
Milch 0,3 % | Milk 0.3% | Leche 0,3 % ; 35 ; 3.4 ; Glas=250 | EL=15 ; N:0.3/4.8/4.8/0/0.1
Milch 1,8 % | Milk 1.8% | Leche 1,8 % ; 49 ; 3.4 ; Glas=250 | EL=15 ; N:1.8/4.8/4.8/0/0.1
Milch 3,8 % (Vollmilch) | Whole milk 3.8% | Leche entera 3,8 % ; 67 ; 3.3 ; Glas=250 | EL=15 ; N:3.8/4.8/4.8/0/0.1
Milch laktosefrei 1,5 % | Lactose-free milk 1.5% | Leche sin lactosa 1,5 % ; 46 ; 3.4 ; Glas=250 | EL=15 ; N:1.5/4.7/4.7/0/0.1
Milch laktosefrei 3,5 % | Lactose-free milk 3.5% | Leche sin lactosa 3,5 % ; 64 ; 3.3 ; Glas=250 | EL=15 ; N:3.5/4.7/4.7/0/0.1
Protein-Milch (Milch mit extra Eiweiß) | High-protein milk | Leche con extra de proteína ; 45 ; 6 ; Glas=250 ; N:1.5/4.8/4.8/0/0.1
Kochsahne 7 % | Cooking cream 7% | Nata para cocinar 7 % ; 90 ; 3 ; EL=15 | Becher=200 ; N:7/4/4/0/0.1
Kochsahne 10 % | Cooking cream 10% | Nata para cocinar 10 % ; 120 ; 3 ; EL=15 | Becher=200 ; N:10/4/4/0/0.1
Kochsahne 12 % | Cooking cream 12% | Nata para cocinar 12 % ; 140 ; 3 ; EL=15 | Becher=200 ; N:12/4/4/0/0.1
Kochsahne 20 % | Cooking cream 20% | Nata para cocinar 20 % ; 205 ; 2.7 ; EL=15 | Becher=200 ; N:20/3.5/3.5/0/0.1
Schlagsahne 32 % | Whipping cream 32% | Nata para montar 32 % ; 305 ; 2.3 ; EL=15 | Becher=200 ; N:32/3/3/0/0.1
Schlagsahne 36 % (Schlagobers) | Double cream 36% | Nata para montar 36 % ; 340 ; 2.1 ; EL=15 | Becher=250 ; N:36/3/3/0/0.1
Sahne laktosefrei 30 % | Lactose-free cream 30% | Nata sin lactosa 30 % ; 290 ; 2.4 ; EL=15 | Becher=200 ; N:30/3.2/3.2/0/0.1
Saure Sahne 10 % | Sour cream 10% | Nata agria 10 % ; 115 ; 3.1 ; EL=20 | Becher=200 ; N:10/4/4/0/0.1
Saure Sahne 20 % | Sour cream 20% | Nata agria 20 % ; 200 ; 2.8 ; EL=20 | Becher=200 ; N:20/3.5/3.5/0/0.1
Schmand 24 % | Schmand 24% | Schmand 24 % ; 240 ; 2.7 ; EL=20 | Becher=200 ; N:24/3.5/3.5/0/0.1
Crème fraîche 30 % | Crème fraîche 30% | Crème fraîche 30 % ; 295 ; 2.4 ; EL=20 | Becher=150 ; N:30/2.5/2.5/0/0.1
Crème fraîche light 15 % | Light crème fraîche 15% | Crème fraîche light 15 % ; 165 ; 3 ; EL=20 | Becher=150 ; N:15/4/4/0/0.1
Crème légère 12 % | Crème légère 12% | Crème légère 12 % ; 140 ; 3 ; EL=20 | Becher=150 ; N:12/4/4/0/0.1
Kaffeesahne 4 % | Coffee creamer 4% | Crema para café 4 % ; 60 ; 3.3 ; Kännchen=10 | EL=15 ; N:4/5/5/0/0.1
Kaffeesahne 10 % | Coffee creamer 10% | Crema para café 10 % ; 120 ; 3 ; Kännchen=10 | EL=15 ; N:10/4/4/0/0.1
Kondensmilch 4 % | Evaporated milk 4% | Leche evaporada 4 % ; 110 ; 6.5 ; EL=15 | Kännchen=10 ; N:4/9.5/9.5/0/0.3
Kondensmilch 7,5 % | Evaporated milk 7.5% | Leche evaporada 7,5 % ; 135 ; 6.5 ; EL=15 | Kännchen=10 ; N:7.5/10/10/0/0.3
Kondensmilch 10 % | Evaporated milk 10% | Leche evaporada 10 % ; 180 ; 8 ; EL=15 | Kännchen=10 ; N:10/12/12/0/0.3
Joghurt 3,5 % | Yoghurt 3.5% | Yogur 3,5 % ; 65 ; 3.8 ; Becher=150 | EL=20 ; N:3.5/4.5/4.5/0/0.1
Joghurt 1,5 % (fettarm) | Low-fat yoghurt 1.5% | Yogur bajo en grasa 1,5 % ; 48 ; 4 ; Becher=150 | EL=20 ; N:1.5/4.5/4.5/0/0.1
Joghurt 0,1 % (Magerjoghurt) | Fat-free yoghurt 0.1% | Yogur desnatado 0,1 % ; 37 ; 4.5 ; Becher=150 | EL=20 ; N:0.1/4.5/4.5/0/0.1
Joghurt laktosefrei 1,5 % | Lactose-free yoghurt 1.5% | Yogur sin lactosa 1,5 % ; 48 ; 4 ; Becher=150 ; N:1.5/4.5/4.5/0/0.1
Quark 0,2 % (Magerquark) | Low-fat quark 0.2% | Requesón desnatado 0,2 % ; 67 ; 12 ; EL=30 | Packung=250 ; N:0.3/4/4/0/0.1
Quark 20 % (Speisequark) | Quark 20% | Requesón 20 % ; 110 ; 12 ; EL=30 | Packung=250 ; N:5/3.5/3.5/0/0.1
Quark 40 % (Sahnequark) | Cream quark 40% | Requesón cremoso 40 % ; 160 ; 11 ; EL=30 | Packung=250 ; N:11/3/3/0/0.1
Topfen 10 % | Topfen 10% | Topfen 10 % ; 90 ; 12.5 ; EL=30 | Packung=250 ; N:2.5/3.5/3.5/0/0.1
Frischkäse Doppelrahm | Full-fat cream cheese | Queso crema doble nata ; 250 ; 6 ; EL=15 | Packung=200 ; N:23/3.5/3.5/0/0.8
Frischkäse 15 % (halbfett) | Cream cheese 15% | Queso crema 15 % ; 190 ; 7 ; EL=15 | Packung=200 ; N:15/4/4/0/0.8
Frischkäse 5 % (leicht) | Light cream cheese 5% | Queso crema ligero 5 % ; 110 ; 9 ; EL=15 | Packung=200 ; N:5/5/5/0/0.8
Hüttenkäse 4 % | Cottage cheese 4% | Requesón cottage 4 % ; 100 ; 12 ; Becher=200 | EL=30 ; N:4.5/3/3/0/0.8
Hüttenkäse 0,8 % (light) | Light cottage cheese 0.8% | Requesón cottage light 0,8 % ; 70 ; 13 ; Becher=200 | EL=30 ; N:0.8/3/3/0/0.7
Kefir 1,5 % | Kefir 1.5% | Kéfir 1,5 % ; 45 ; 3.4 ; Glas=250 ; N:1.5/4/4/0/0.1
Kefir 3,5 % | Kefir 3.5% | Kéfir 3,5 % ; 63 ; 3.3 ; Glas=250 ; N:3.5/4/4/0/0.1
Buttermilch 0,5 % | Buttermilk 0.5% | Suero de leche 0,5 % ; 37 ; 3.5 ; Glas=250 ; N:0.5/4/4/0/0.1
Butter (82 %) | Butter (82%) | Mantequilla (82 %) ; 740 ; 0.7 ; TL=5 | EL=12 | Scheibe=10 ; N:82/0.6/0.6/0/0
Halbfettbutter (40 %) | Half-fat butter (40%) | Mantequilla semidesnatada (40 %) ; 370 ; 1 ; TL=5 | EL=12 ; N:40/0.5/0.5/0/0
Mozzarella 8 % (light) | Light mozzarella 8% | Mozzarella light 8 % ; 165 ; 19 ; Kugel=125 | Portion=60 ; N:8/1/1/0/0.5
Mozzarella 19 % | Mozzarella 19% | Mozzarella 19 % ; 250 ; 18 ; Kugel=125 | Portion=60 ; N:19/1/1/0/0.5
Gouda 30 % Fett i. Tr. | Gouda 30% fat in dry matter | Gouda 30 % materia grasa ; 270 ; 30 ; Scheibe=25 | EL (gerieben)=8 ; N:17/0/0/0/1.8
Gouda 48 % Fett i. Tr. | Gouda 48% fat in dry matter | Gouda 48 % materia grasa ; 360 ; 24 ; Scheibe=25 | EL (gerieben)=8 ; N:28/0/0/0/1.8
Emmentaler 45 % | Emmental 45% | Emmental 45 % ; 380 ; 28 ; Scheibe=25 | EL (gerieben)=8 ; N:30/0/0/0/0.5
Bergkäse 50 % | Mountain cheese 50% | Queso de montaña 50 % ; 400 ; 27 ; Scheibe=25 ; N:32/0/0/0/1.5
Feta 22 % (light) | Light feta 22% | Feta light 22 % ; 180 ; 21 ; Portion=50 | Packung=200 ; N:10/1/1/0/2.5
Feta 45 % | Feta 45% | Feta 45 % ; 270 ; 17 ; Portion=50 | Packung=200 ; N:21/0.7/0.7/0/2.5
Parmesan gerieben | Grated parmesan | Parmesano rallado ; 420 ; 35 ; EL=6 | Portion=10 ; N:29/0/0/0/1.6
Ricotta (13 %) | Ricotta 13% | Ricotta 13 % ; 140 ; 9 ; EL=25 | Packung=250 ; N:10/3.5/3.5/0/0.2
Mascarpone (40 %) | Mascarpone 40% | Mascarpone 40 % ; 410 ; 4.5 ; EL=25 | Packung=250 ; N:42/3.5/3.5/0/0.1
Skyr natur (0,2 %) | Plain skyr 0.2% | Skyr natural 0,2 % ; 63 ; 11 ; Becher=150 | EL=25 ; N:0.2/4/4/0/0.1
High-Protein-Pudding (Vanille) | High-protein pudding (vanilla) | Pudin alto en proteína (vainilla) ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Müller Joghurt mit der Ecke Erdbeere | Müller Corner yoghurt strawberry | Müller Corner yogur fresa ; 115 ; 3.6 ; Becher=150 ; N:4/15/14/0.2/0.1
Müller Joghurt mit der Ecke Schoko-Balls | Müller Corner yoghurt choco balls | Müller Corner yogur bolitas de chocolate ; 135 ; 4 ; Becher=150 ; N:4.5/19/16/0.3/0.1
Müller Froop Pfirsich-Maracuja | Müller Froop peach passion fruit | Müller Froop melocotón y maracuyá ; 105 ; 3 ; Becher=150 ; N:3/15/14/0.2/0.1
Ehrmann Almighurt Pfirsich | Ehrmann Almighurt peach | Ehrmann Almighurt melocotón ; 100 ; 3.4 ; Becher=150 ; N:3/15/14/0.2/0.1
Ehrmann Almighurt Stracciatella | Ehrmann Almighurt stracciatella | Ehrmann Almighurt stracciatella ; 115 ; 3.5 ; Becher=150 ; N:4/15/14/0.2/0.1
Ehrmann High Protein Joghurt Erdbeer | Ehrmann high protein yoghurt strawberry | Ehrmann yogur proteico fresa ; 70 ; 10 ; Becher=200 ; N:0.3/7/5/0/0.2
Bauer Joghurt Kirsche | Bauer cherry yoghurt | Bauer yogur de cereza ; 100 ; 3.5 ; Becher=250 ; N:3/15/14/0.2/0.1
Weihenstephan Joghurt mild 3,5 % | Weihenstephan mild yoghurt 3.5% | Weihenstephan yogur suave 3,5 % ; 70 ; 4 ; Becher=150 | Glas=500 ; N:3.5/4.5/4.5/0/0.1
Andechser Bio Joghurt mild 3,7 % | Andechser organic mild yoghurt 3.7% | Andechser yogur suave bio 3,7 % ; 70 ; 4 ; Becher=150 ; N:3.7/4.5/4.5/0/0.1
Zott Sahnejoghurt Erdbeere | Zott cream yoghurt strawberry | Zott yogur cremoso fresa ; 125 ; 3 ; Becher=150 ; N:9/10/10/0/0.1
Danone Activia Erdbeere | Danone Activia strawberry | Danone Activia fresa ; 90 ; 3.5 ; Becher=115 ; N:2.5/13/12/0/0.1
Danone Activia 0 % Natur | Danone Activia 0% plain | Danone Activia 0 % natural ; 45 ; 4.5 ; Becher=115 ; N:0.1/6/5/0/0.1
Fruchtzwerge | Fruchtzwerge | Petit Suisse de frutas ; 100 ; 6 ; Becher=50 ; N:2.5/12/11/0/0.1
Kinder Pingui-Joghurt | Kinder joghurt | Yogur Kinder ; 135 ; 4 ; Becher=125 ; N:8/13/12/0/0.1
Griechischer Joghurt mit Honig | Greek yoghurt with honey | Yogur griego con miel ; 130 ; 5 ; Becher=150 ; N:6/13/12/0/0.1
Joghurt mit Müsli (Becher) | Yoghurt with muesli (pot) | Yogur con muesli ; 120 ; 4 ; Becher=150 ; N:3/17/12/1/0.1
Skyr Heidelbeere | Skyr blueberry | Skyr arándano ; 80 ; 9 ; Becher=150 ; N:0.2/10/9.5/0.3/0.1
Skyr Pfirsich-Maracuja | Skyr peach passion fruit | Skyr melocotón maracuyá ; 80 ; 9 ; Becher=150 ; N:0.2/10/9.5/0.2/0.1
Kokosjoghurt (vegan) | Coconut yoghurt (vegan) | Yogur de coco (vegano) ; 110 ; 1 ; Becher=150 ; N:9/7/3/0.5/0.1
Joghurt-Drink Erdbeere | Strawberry yoghurt drink | Bebida de yogur de fresa ; 75 ; 3 ; Flasche=250 ; N:1.5/12/11/0/0.1
Ayran (Flasche) | Ayran (bottle) | Ayran (botella) ; 35 ; 1.7 ; Flasche=250 ; N:1.8/2.5/2.5/0/0.4
Milbona High Protein Pudding Schoko (Lidl) | Milbona high protein pudding chocolate (Lidl) | Milbona pudín proteico chocolate (Lidl) ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Milbona High Protein Pudding Vanille (Lidl) | Milbona high protein pudding vanilla (Lidl) | Milbona pudín proteico vainilla (Lidl) ; 72 ; 10 ; Becher=200 ; N:1.5/5.5/3/0.3/0.2
Arla Protein Pudding Schoko | Arla protein pudding chocolate | Arla pudín proteico chocolate ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Ehrmann High Protein Pudding Kokos | Ehrmann high protein pudding coconut | Ehrmann pudín proteico coco ; 78 ; 10 ; Becher=200 ; N:2/6/3/0.5/0.2
Ehrmann High Protein Joghurt Heidelbeere | Ehrmann high protein yoghurt blueberry | Ehrmann yogur proteico arándano ; 65 ; 10 ; Becher=200 ; N:0.3/6/5/0/0.2
Ehrmann High Protein Quark Vanille | Ehrmann high protein quark vanilla | Ehrmann quark proteico vainilla ; 70 ; 12 ; Becher=200 ; N:0.3/5/4/0/0.1
Müller Pro Joghurt Natur | Müller PRO yoghurt natural | Müller PRO yogur natural ; 55 ; 10 ; Becher=200 ; N:0.2/4/4/0/0.1
Arla Protein Joghurt Erdbeer | Arla protein yoghurt strawberry | Arla yogur proteico fresa ; 62 ; 10 ; Becher=200 ; N:0.3/5.5/5/0/0.2
Arla Protein Quark Vanille | Arla protein quark vanilla | Arla quark proteico vainilla ; 68 ; 12 ; Becher=200 ; N:0.3/5/4/0/0.1
Milbona High Protein Quark (Lidl) | Milbona high protein quark (Lidl) | Milbona quark proteico (Lidl) ; 65 ; 12 ; Becher=200 ; N:0.3/4/4/0/0.1
Milbona Skyr Drink (Lidl) | Milbona skyr drink (Lidl) | Milbona bebida de skyr (Lidl) ; 60 ; 6 ; Flasche=350 ; N:0.5/7/6/0/0.1
Protein-Grießpudding (Eigenmarke) | Protein semolina pudding (store brand) | Sémola proteica (marca blanca) ; 80 ; 10 ; Becher=200 ; N:1/7/4/0.3/0.2
Protein-Milchreis (Becher) | Protein rice pudding (cup) | Arroz con leche proteico (vasito) ; 90 ; 10 ; Becher=200 ; N:1.5/9/5/0.3/0.2

@Wurst, Fleisch & Fisch | Meat, cold cuts & fish | Embutidos, carne y pescado ; 🥓
Rauchwurst (Rookworst) | Smoked sausage (rookworst) | Salchicha ahumada (rookworst) ; 300 ; 13 ; Stück=275 | Scheibe=15 ; N:27/2/1/0/2.2
Mettwurst | Mettwurst | Mettwurst ; 400 ; 17 ; Scheibe=10 | Stück=100 ; N:35/0.5/0.5/0/2.5
Salami | Salami | Salami ; 380 ; 22 ; Scheibe=8 ; N:32/1/1/0/4.5
Kochschinken | Cooked ham | Jamón york ; 110 ; 19 ; Scheibe=20 ; N:3/1/1/0/2
Jamón serrano | Serrano ham | Jamón serrano ; 240 ; 30 ; Scheibe=15 | Portion=50 ; N:13/0.5/0/0/5
Chorizo | Chorizo | Chorizo ; 450 ; 24 ; Scheibe=8 | Portion=50 ; N:38/2/1/0/3.5
Lomo embuchado | Cured pork loin | Lomo embuchado ; 250 ; 40 ; Scheibe=8 ; N:8/1/0.5/0/4
Hähnchenbrust-Aufschnitt | Chicken breast slices | Pechuga de pollo en lonchas ; 100 ; 20 ; Scheibe=15 ; N:1.5/1/1/0/1.8
Putenbrust-Aufschnitt | Turkey breast slices | Pechuga de pavo en lonchas ; 100 ; 21 ; Scheibe=15 ; N:1.5/1.5/1/0/1.8
Lachsschinken | Lachsschinken (cured loin) | Lomo curado ; 120 ; 21 ; Scheibe=10 ; N:4/1/1/0/3
Leberwurst | Liver sausage | Paté de hígado ; 300 ; 14 ; Portion=25 ; N:26/2/1/0/1.8
Mortadella | Mortadella | Mortadela ; 300 ; 15 ; Scheibe=20 ; N:27/1/1/0/2
Leberkäse / Fleischkäse | Leberkäse (meatloaf) | Leberkäse ; 280 ; 12 ; Scheibe=100 ; N:25/1/0.5/0/1.9
Wiener Würstchen | Frankfurter sausage | Salchicha de Frankfurt ; 270 ; 13 ; Stück=50 ; N:24/1/0.5/0/2
Weißwurst | Weisswurst | Salchicha blanca bávara ; 280 ; 11 ; Stück=80 ; N:25/0.5/0.5/0/1.6
Bacon | Bacon | Beicon ; 400 ; 14 ; Scheibe=10 ; N:35/1/0/0/3
Mett | Seasoned raw pork | Carne picada cruda (mett) ; 260 ; 18 ; Portion=50 ; N:19/0.5/0.3/0/1.5
Räucherlachs | Smoked salmon | Salmón ahumado ; 180 ; 20 ; Scheibe=20 ; N:9/0/0/0/3
Thunfisch (Dose) | Tuna (canned) | Atún en lata ; 110 ; 25 ; Dose=150 ; N:1/0/0/0/0.9
Garnelen | Prawns / shrimp | Gambas ; 90 ; 19 ; Portion=100 ; N:1/0.5/0/0/1
Hackfleisch gemischt (roh) | Mixed minced meat (raw) | Carne picada mixta cruda ; 245 ; 18 ; Packung=500 | Portion=125 ; N:19/0/0/0/0.15
Rinderhack (roh) | Minced beef (raw) | Carne picada de ternera ; 215 ; 19 ; Packung=500 | Portion=125 ; N:15/0/0/0/0.15
Rinderhack mager 5 % (roh) | Lean minced beef 5 % (raw) | Carne picada magra 5 % ; 125 ; 21 ; Packung=400 | Portion=125 ; N:5/0/0/0/0.15
Hähnchenhack (roh) | Minced chicken (raw) | Carne picada de pollo ; 145 ; 19 ; Packung=400 ; N:8/0/0/0/0.2
Putenhack (roh) | Minced turkey (raw) | Carne picada de pavo ; 150 ; 20 ; Packung=400 ; N:8/0/0/0/0.2
Hähnchenbrust (roh) | Chicken breast (raw) | Pechuga de pollo cruda ; 110 ; 23 ; Stück=180 | Packung=400 ; N:1.5/0/0/0/0.15
Hähnchenschenkel (roh) | Chicken thigh (raw) | Muslo de pollo crudo ; 170 ; 18 ; Stück=200 ; N:9/0/0/0/0.2
Hähnchenflügel (roh) | Chicken wings (raw) | Alitas de pollo crudas ; 200 ; 18 ; Stück=40 ; N:13/0/0/0/0.2
Putenbrust (roh) | Turkey breast (raw) | Pechuga de pavo cruda ; 105 ; 24 ; Stück=200 ; N:1/0/0/0/0.15
Putenschnitzel (roh) | Turkey escalope (raw) | Filete de pavo crudo ; 105 ; 24 ; Stück=150 ; N:1/0/0/0/0.15
Schweineschnitzel (roh) | Pork escalope (raw) | Filete de cerdo crudo ; 115 ; 22 ; Stück=150 ; N:2/0/0/0/0.15
Schweinefilet (roh) | Pork tenderloin (raw) | Solomillo de cerdo crudo ; 120 ; 22 ; Portion=150 ; N:3/0/0/0/0.15
Schweinebauch (roh) | Pork belly (raw) | Panceta cruda ; 400 ; 15 ; Scheibe=100 ; N:37/0/0/0/0.15
Kotelett (roh) | Pork chop (raw) | Chuleta de cerdo cruda ; 190 ; 20 ; Stück=200 ; N:10/0/0/0/0.15
Kassler | Smoked pork loin | Lomo de cerdo ahumado ; 135 ; 20 ; Scheibe=100 ; N:6/0.5/0.5/0/2.2
Rindersteak (roh) | Beef steak (raw) | Filete de ternera crudo ; 150 ; 22 ; Stück=200 ; N:6/0/0/0/0.15
Rinderfilet (roh) | Beef fillet (raw) | Solomillo de ternera crudo ; 120 ; 21 ; Stück=180 ; N:4/0/0/0/0.15
Rindergulasch (roh) | Beef for stew (raw) | Ternera para guisar cruda ; 140 ; 21 ; Portion=200 ; N:5/0/0/0/0.15
Lammkotelett (roh) | Lamb chop (raw) | Chuleta de cordero cruda ; 250 ; 17 ; Stück=80 ; N:20/0/0/0/0.2
Hähnchenbrust-Streifen (gegart) | Cooked chicken strips | Tiras de pollo cocinadas ; 140 ; 24 ; Packung=150 ; N:3/0.5/0/0/0.6
Chicken Nuggets (TK, roh) | Frozen chicken nuggets | Nuggets congelados ; 230 ; 14 ; Stück=18 ; N:13/15/0.5/1/1.1
Cevapcici | Cevapcici | Cevapcici ; 260 ; 16 ; Stück=30 ; N:20/2/0.5/0.5/1.6
Merguez | Merguez | Merguez ; 300 ; 14 ; Stück=60 ; N:25/2/1/0/2.2
Nürnberger Rostbratwürstchen | Nuremberg sausages | Salchichas de Núremberg ; 330 ; 14 ; Stück=25 ; N:28/1/0.5/0/2
Grillwurst | Grilling sausage | Salchicha para la parrilla ; 300 ; 13 ; Stück=100 ; N:26/1.5/0.5/0/1.9
Geflügelwürstchen | Poultry sausages | Salchichas de ave ; 210 ; 13 ; Stück=50 ; N:16/1/0.5/0/1.9
Lyoner | Lyoner | Lyoner ; 290 ; 12 ; Scheibe=20 ; N:26/1/0.5/0/2
Bierschinken | Ham sausage | Embutido de jamón ; 220 ; 16 ; Scheibe=20 ; N:15/1/0.5/0/2
Teewurst | Spreadable sausage | Paté de embutido ahumado ; 370 ; 13 ; Portion=20 ; N:33/1/1/0/2.4
Cabanossi | Cabanossi | Cabanossi ; 450 ; 22 ; Stück=30 ; N:38/1/1/0/3.5
Landjäger | Landjäger | Landjäger ; 470 ; 24 ; Stück=50 ; N:40/1/1/0/4
Schinkenwürfel | Diced ham | Taquitos de jamón ; 200 ; 17 ; Packung=125 | Portion=50 ; N:14/1/0.5/0/3
Speckwürfel | Diced bacon | Taquitos de bacon ; 330 ; 15 ; Packung=125 | Portion=50 ; N:30/0.5/0/0/3
Prosciutto | Prosciutto | Prosciutto ; 250 ; 27 ; Scheibe=15 ; N:15/0/0/0/5
Bresaola | Bresaola | Bresaola ; 150 ; 32 ; Scheibe=10 ; N:2.5/0.5/0.5/0/4
Pastrami | Pastrami | Pastrami ; 150 ; 22 ; Scheibe=20 ; N:6/2/1/0/3
Roastbeef (Aufschnitt) | Roast beef (sliced) | Rosbif en lonchas ; 130 ; 23 ; Scheibe=20 ; N:4/0.5/0.5/0/1.5
Salchichón | Salchichón | Salchichón ; 400 ; 26 ; Scheibe=8 ; N:32/1.5/1/0/4
Fuet | Fuet | Fuet ; 450 ; 25 ; Stück=150 | Scheibe=5 ; N:38/2/1/0/4.5
Jamón ibérico | Ibérico ham | Jamón ibérico ; 375 ; 30 ; Scheibe=15 ; N:29/0.5/0/0/4.5
Sobrasada | Sobrasada | Sobrasada ; 530 ; 14 ; EL=20 ; N:54/1/1/0/3
Morcilla | Morcilla | Morcilla ; 380 ; 15 ; Scheibe=30 ; N:32/10/1/1/1.5
Butifarra | Butifarra | Butifarra ; 300 ; 15 ; Stück=100 ; N:25/1/0.5/0/2
Lachs (roh) | Salmon fillet (raw) | Salmón crudo ; 205 ; 20 ; Filet=125 ; N:13/0/0/0/0.1
Kabeljau (roh) | Cod (raw) | Bacalao fresco ; 80 ; 18 ; Filet=150 ; N:0.7/0/0/0/0.2
Seelachs (roh) | Pollock (raw) | Abadejo crudo ; 80 ; 18 ; Filet=125 ; N:0.9/0/0/0/0.2
Pangasius (roh) | Pangasius (raw) | Panga cruda ; 80 ; 15 ; Filet=150 ; N:2.5/0/0/0/0.2
Forelle | Trout | Trucha ; 110 ; 20 ; Stück=250 ; N:3/0/0/0/0.1
Thunfisch (Dose, in Öl) | Tuna in oil (canned) | Atún en aceite ; 200 ; 25 ; Dose (abgetropft)=140 ; N:12/0/0/0/0.9
Sardinen (Dose) | Sardines (canned) | Sardinas en lata ; 210 ; 24 ; Dose=90 ; N:13/0/0/0/0.8
Makrele (geräuchert) | Smoked mackerel | Caballa ahumada ; 230 ; 19 ; Filet=100 ; N:16/0/0/0/2.5
Hering in Tomatensoße | Herring in tomato sauce | Arenque en tomate ; 190 ; 14 ; Dose=200 ; N:13/4/3/0/1.5
Bismarckhering | Pickled herring | Arenque en vinagre ; 210 ; 16 ; Stück=70 ; N:15/2/2/0/3
Krabben (Nordsee) | Brown shrimp | Quisquillas ; 90 ; 19 ; Portion=50 ; N:1.5/0.5/0/0/2
Surimi | Surimi sticks | Palitos de cangrejo ; 100 ; 8 ; Stück=17 ; N:1/15/6/0.5/2
Muscheln (gekocht) | Mussels (cooked) | Mejillones cocidos ; 120 ; 17 ; Portion=200 ; N:3/4/0/0/0.8
Tintenfischringe (roh) | Squid rings (raw) | Anillas de calamar crudas ; 80 ; 16 ; Portion=150 ; N:1/2/0/0/0.4
Boquerones | Marinated anchovies | Boquerones en vinagre ; 150 ; 18 ; Portion=60 ; N:8/0.5/0/0/2
Anchovis | Anchovies | Anchoas ; 210 ; 29 ; Stück=4 ; N:10/0/0/0/9
Rügenwalder Teewurst | Rügenwalder Teewurst | Teewurst Rügenwalder ; 370 ; 14 ; Portion=20 ; N:33/1/1/0/2.4
Rügenwalder Veggie-Schinken Spicker | Rügenwalder veggie ham | Jamón vegetal Rügenwalder ; 160 ; 16 ; Scheibe=10 ; N:9/3/1/2/2.2
Like Meat Like Chicken | Like Meat like chicken | Like Meat como pollo ; 180 ; 21 ; Portion=90 ; N:8/3/0.5/3/1.3
Gutfried Geflügelwurst | Gutfried poultry sausage | Embutido de ave Gutfried ; 180 ; 14 ; Scheibe=15 ; N:12/1/1/0/1.8
Herta Finesse Schinken | Herta Finesse ham | Jamón Herta Finesse ; 110 ; 19 ; Scheibe=15 ; N:3/1/1/0/2
Meica Wiener Würstchen | Meica Wiener sausages | Salchichas Meica ; 270 ; 13 ; Stück=50 ; N:24/1/0.5/0/2
Wiesenhof Hähnchen-Brustfilet Aufschnitt | Wiesenhof chicken breast slices | Pechuga de pollo en lonchas Wiesenhof ; 105 ; 22 ; Scheibe=15 ; N:1.5/1/1/0/1.6
ElPozo Pechuga de Pavo | ElPozo turkey breast | Pechuga de pavo ElPozo ; 100 ; 19 ; Scheibe=10 ; N:1.5/2.5/1/0/1.8
Campofrío Chorizo | Campofrío chorizo | Chorizo Campofrío ; 450 ; 24 ; Scheibe=5 ; N:38/2/1/0/3.5
Calvo Atún Claro | Calvo light tuna | Atún claro Calvo ; 200 ; 25 ; Dose (abgetropft)=52 ; N:12/0/0/0/0.9
Isabel Atún | Isabel tuna | Atún Isabel ; 200 ; 25 ; Dose (abgetropft)=60 ; N:12/0/0/0/0.9
La Piara Paté | La Piara pâté | Paté La Piara ; 300 ; 12 ; Portion=25 ; N:27/3/1/0/1.5
Hähnchenbrustfilet (roh) | Chicken breast fillet (raw) | Filete de pechuga de pollo crudo ; 105 ; 23.5 ; Stück=170 | Packung=600 ; N:1.2/0/0/0/0.15
Hühnerfleisch (Brust, gebraten) | Chicken (breast, fried) | Pollo (pechuga, a la plancha) ; 150 ; 30 ; Portion=150 ; N:3.5/0/0/0/0.3
Hähnchen-Innenfilet (roh) | Chicken mini fillets (raw) | Solomillos de pollo crudos ; 105 ; 23 ; Stück=40 ; N:1.2/0/0/0/0.15
Hähnchen (gegrillt, ganz) | Rotisserie chicken | Pollo asado ; 210 ; 24 ; Viertel=250 | Hälfte=500 ; N:13/0.5/0/0/0.8
Hähnchenkeule (gebraten) | Fried chicken leg | Muslo de pollo asado ; 215 ; 24 ; Stück=180 ; N:13/0/0/0/0.4
Putenbrust (gebraten) | Fried turkey breast | Pechuga de pavo a la plancha ; 140 ; 30 ; Portion=150 ; N:2/0/0/0/0.3
Putenbrust-Aufschnitt (mager) | Lean turkey breast slices | Pechuga de pavo en lonchas ; 100 ; 20 ; Scheibe=15 | Packung=100 ; N:1.5/1.5/1/0/1.8
Rinderhack (Tatar, fettarm) | Lean minced beef (tartare) | Carne picada de ternera magra ; 120 ; 21 ; Packung=250 | Portion=150 ; N:3.5/0/0/0/0.15
Rinderhack 20 % Fett | Minced beef 20 % fat | Carne picada de ternera 20 % ; 250 ; 18 ; Packung=500 ; N:20/0/0/0/0.15
Rinderhüftsteak (roh) | Beef rump steak (raw) | Cadera de ternera cruda ; 115 ; 22 ; Stück=200 ; N:3/0/0/0/0.15
Rumpsteak (roh) | Sirloin steak (raw) | Lomo de ternera crudo ; 160 ; 22 ; Stück=220 ; N:8/0/0/0/0.15
Rindersteak (gebraten) | Fried beef steak | Filete de ternera a la plancha ; 190 ; 29 ; Stück=180 ; N:8/0/0/0/0.3
Schweinekarree / Karreesteak (roh) | Pork loin steak (raw) | Chuleta de lomo de cerdo cruda ; 125 ; 22 ; Stück=150 | Packung=1000 ; N:4/0/0/0/0.15
Schweinefilet (gebraten) | Fried pork tenderloin | Solomillo de cerdo a la plancha ; 155 ; 28 ; Portion=150 ; N:6/0/0/0/0.3
Schnitzel (Schwein, paniert, gebraten) | Breaded pork schnitzel | Escalope de cerdo empanado ; 230 ; 18 ; Stück=180 ; N:12/13/0.5/0.5/0.7
Wiener Schnitzel (Kalb) | Wiener schnitzel (veal) | Escalope vienés ; 220 ; 19 ; Stück=180 ; N:11/12/0.5/0.5/0.7
Leberkäse | Leberkäse | Leberkäse ; 300 ; 12 ; Scheibe=100 ; N:27/1/0.5/0/2
Leberkäsesemmel | Leberkäse roll | Bocadillo de leberkäse ; 290 ; 11 ; Stück=170 ; N:16/25/2/1.5/1.9
Fleischlaibchen / Frikadelle | Meat patty | Hamburguesa casera ; 230 ; 15 ; Stück=90 ; N:15/8/1/0.5/1.1
Hackbällchen (Rind, gebraten) | Beef meatballs (fried) | Albóndigas de ternera ; 220 ; 17 ; Stück=25 | Portion (8)=200 ; N:14/5/1/0.5/1
Geflügelwurst | Poultry sausage | Salchicha de ave ; 210 ; 14 ; Stück=80 | Scheibe=15 ; N:16/1/1/0/1.8
Geflügel-Bratwurst | Poultry bratwurst | Salchicha de ave a la parrilla ; 200 ; 16 ; Stück=100 ; N:13/1/0.5/0/1.6
Geflügel-Wiener | Poultry frankfurter | Salchicha de ave tipo Viena ; 200 ; 13 ; Stück=50 ; N:15/1/0.5/0/1.9
Kabanos (Geflügel) | Poultry kabanos | Kabanos de ave ; 350 ; 25 ; Stück=30 ; N:25/2/1/0/3.5
Schinken (gekocht, mager) | Lean cooked ham | Jamón cocido magro ; 105 ; 19 ; Scheibe=20 ; N:2.5/1/1/0/2
Speck (Bauchspeck) | Bacon (belly) | Panceta ; 450 ; 12 ; Scheibe=15 ; N:46/0/0/0/1.5
Bacon (gebraten) | Fried bacon | Bacon frito ; 540 ; 37 ; Scheibe=10 ; N:42/1.5/0/0/4.5
Fischfilet (natur, roh) | White fish fillet (raw) | Filete de pescado blanco crudo ; 80 ; 18 ; Filet=125 ; N:0.8/0/0/0/0.2
Scholle (roh) | Plaice (raw) | Platija cruda ; 85 ; 17 ; Filet=125 ; N:2/0/0/0/0.2
Rotbarsch (roh) | Redfish (raw) | Gallineta cruda ; 105 ; 18 ; Filet=125 ; N:3.5/0/0/0/0.2
Zander (roh) | Pike-perch (raw) | Lucioperca cruda ; 85 ; 19 ; Filet=150 ; N:1/0/0/0/0.1
Dorade (roh) | Sea bream (raw) | Dorada cruda ; 100 ; 20 ; Stück=300 ; N:3/0/0/0/0.2
Lachsfilet (gebraten) | Fried salmon fillet | Salmón a la plancha ; 230 ; 25 ; Filet=125 ; N:14/0/0/0/0.3
Garnelen (gekocht) | Cooked prawns | Gambas cocidas ; 95 ; 20 ; Portion=150 | Handvoll=60 ; N:1.5/0/0/0/1
Garnelen (TK, roh) | Frozen raw prawns | Gambas congeladas crudas ; 70 ; 16 ; Portion=150 | Packung=400 ; N:0.8/0/0/0/0.8
Thunfisch im eigenen Saft | Tuna in brine | Atún al natural ; 110 ; 25 ; Dose (abgetropft)=140 ; N:1/0/0/0/0.9
Thunfisch-Steak (roh) | Tuna steak (raw) | Filete de atún crudo ; 110 ; 24 ; Stück=150 ; N:1/0/0/0/0.1
Fischstäbchen (gebacken) | Baked fish fingers | Varitas de pescado horneadas ; 210 ; 13 ; Stück=30 ; N:10/17/1/1/0.9
Mock Duck (Dose) | Mock duck (canned) | Pato vegano en lata ; 150 ; 20 ; Dose (abgetropft)=180 | Portion=100 ; N:6/4/1/1/1.5
Rinderhack (gebraten) | Beef mince (fried) | Carne picada de ternera frita ; 250 ; 26 ; Portion=120 ; N:15/0/0/0/0.3
Rindfleisch (gebraten) | Beef (fried) | Ternera a la plancha ; 190 ; 29 ; Portion=120 ; N:8/0/0/0/0.3
Schweinefleisch (gebraten) | Pork (fried) | Cerdo a la plancha ; 210 ; 28 ; Portion=120 ; N:10/0/0/0/0.3
Lachs (gebraten) | Salmon (fried) | Salmón a la plancha ; 220 ; 25 ; Stück=125 ; N:13/0/0/0/0.3
Fischfilet (gebraten) | White fish fillet (fried) | Filete de pescado a la plancha ; 120 ; 23 ; Stück=125 ; N:3/0/0/0/0.4
Tafelspitz (roh) | Beef rump cap (raw) | Tapa de cadera de ternera cruda ; 140 ; 21 ; Portion=200 ; N:6/0/0/0/0.15
Rinderrouladen (roh) | Beef roulade slices (raw) | Filetes de ternera para rollitos crudos ; 130 ; 22 ; Stück=175 ; N:4/0/0/0/0.15
Thüringer Rostbratwurst | Thuringian sausage | Salchicha de Turingia ; 300 ; 14 ; Stück=100 ; N:26/1/0.5/0/2
Nürnberger Rostbratwürstchen (3 Stück) | Nuremberg sausages (3) | Salchichas de Núremberg (3) ; 310 ; 14 ; Portion=75 | Stück=25 ; N:27/1/0.5/0/2
Krakauer | Krakauer sausage | Krakauer ; 250 ; 15 ; Stück=100 ; N:20/1/0.5/0/2.2
Käsekrainer (Stück) | Käsekrainer (piece) | Käsekrainer (unidad) ; 310 ; 13 ; Stück=120 ; N:27/1/0.5/0/2
Debreziner | Debreziner sausage | Debreziner ; 290 ; 13 ; Stück=80 ; N:26/1/0.5/0/2.2
Weißwurst (Stück) | Weisswurst (piece) | Salchicha blanca (unidad) ; 270 ; 11 ; Stück=80 ; N:24/0.5/0.5/0/1.6
Leberkäse (Scheibe) | Leberkäse (slice) | Leberkäse (loncha) ; 290 ; 12 ; Scheibe=100 ; N:26/1/0.5/0/1.9
Kalbsschnitzel (roh) | Veal escalope (raw) | Escalope de ternera crudo ; 110 ; 22 ; Stück=150 ; N:2/0/0/0/0.15
Schweinebraten (Schulter, roh) | Pork shoulder (raw) | Paletilla de cerdo cruda ; 180 ; 18 ; Portion=200 ; N:12/0/0/0/0.15
Jagdwurst | Jagdwurst (German sausage) | Jagdwurst (embutido alemán) ; 230 ; 15 ; Scheibe=30 | Portion=150 ; N:17/1/0.5/0/2
Entenbrust (roh) | Duck breast (raw) | Magret de pato crudo ; 200 ; 19 ; Stück=300 ; N:14/0/0/0/0.2
Leberkäse fein (Scheibe, gebraten) | Fine Leberkäse (slice, fried) | Leberkäse fino (loncha, frito) ; 300 ; 12 ; Scheibe=100 | Scheibe (dünn)=60 ; N:27/1/0.5/0/2
Pferdeleberkäse | Horse Leberkäse | Leberkäse de caballo ; 250 ; 14 ; Scheibe=100 ; N:19/1/0.5/0/2
Käseleberkäse | Cheese Leberkäse | Leberkäse con queso ; 310 ; 13 ; Scheibe=100 ; N:27/1/0.5/0/2.2
Pizzaleberkäse | Pizza Leberkäse | Leberkäse pizza ; 300 ; 12 ; Scheibe=100 ; N:26/2/1/0/2.1
Puten-Leberkäse | Turkey Leberkäse | Leberkäse de pavo ; 190 ; 14 ; Scheibe=100 ; N:13/1.5/0.5/0/1.8
Frikadelle / Bulette (gebraten) | Meat patty (fried) | Albóndiga alemana (frita) ; 240 ; 16 ; Stück=80 ; N:17/7/1/0.5/1.1
Fleischkäse (Schweiz) | Fleischkäse (Swiss) | Fleischkäse suizo ; 290 ; 12 ; Scheibe=100 ; N:26/1/0.5/0/1.9

@Snacks & Süßes | Snacks & sweets | Snacks y dulces ; 🍫
Pringles Original | Pringles Original | Pringles Original ; 520 ; 4.5 ; Handvoll=25 | kleine Dose=40 | Dose=165 ; N:32/52/1.5/3.5/1.2
Pringles Sour Cream & Onion | Pringles Sour Cream & Onion | Pringles Sour Cream & Onion ; 515 ; 5 ; Handvoll=25 | Dose=165 ; N:31/52/3/3/1.3
Lay's Classic | Lay's Classic | Lay's Clásicas ; 540 ; 6 ; Handvoll=25 | Tüte=150 ; N:33/53/0.5/4.5/1.3
Chio Chips | Chio chips | Patatas Chio ; 530 ; 6 ; Handvoll=25 | Tüte=175 ; N:33/50/1/4.5/1.4
Kartoffelchips | Potato crisps / chips | Patatas fritas de bolsa ; 530 ; 6 ; Handvoll=25 | Tüte=175 ; N:33/52/1/4.5/1.4
Erdnussflips | Peanut puffs | Gusanitos de cacahuete ; 520 ; 12 ; Handvoll=25 | Tüte=200 ; N:31/46/3/3/1.5
Salzstangen | Pretzel sticks | Palitos salados ; 360 ; 10 ; Handvoll=20 ; N:4.5/72/3/3/4
Popcorn (süß) | Popcorn (sweet) | Palomitas dulces ; 450 ; 6 ; Portion=50 ; N:19/66/30/7/0.1
Popcorn (salzig) | Popcorn (salted) | Palomitas saladas ; 400 ; 10 ; Portion=30 ; N:23/47/1/9/1.5
Tortilla-Chips | Tortilla chips | Nachos (bolsa) ; 490 ; 7 ; Handvoll=25 | Tüte=200 ; N:24/60/1.5/5/1.2
Erdnüsse (geröstet) | Peanuts (roasted) | Cacahuetes tostados ; 600 ; 25 ; Handvoll=30 ; N:49/12/4/8/1
Nüsse gemischt | Mixed nuts | Frutos secos variados ; 600 ; 18 ; Handvoll=30 ; N:52/14/4/8/0.1
Mandeln | Almonds | Almendras ; 600 ; 21 ; Handvoll=30 ; N:52/6/4.5/12/0
Cashews | Cashews | Anacardos ; 580 ; 18 ; Handvoll=30 ; N:46/27/6/3/0
Walnüsse | Walnuts | Nueces ; 650 ; 15 ; Handvoll=30 ; N:65/7/2.6/6.7/0
Studentenfutter | Trail mix | Mezcla de frutos secos ; 480 ; 13 ; Handvoll=30 ; N:32/38/30/6/0
Pipas (Sonnenblumenkerne) | Sunflower seeds | Pipas ; 580 ; 21 ; Handvoll=30 ; N:50/12/2/9/1.5
Reiswaffel | Rice cake | Tortita de arroz ; 380 ; 8 ; Stück=8 ; N:3/80/0.5/4/0.3
Schoko-Reiswaffel | Chocolate rice cake | Tortita de arroz con chocolate ; 480 ; 7 ; Stück=17 ; N:20/64/28/3/0.2
Milchschokolade | Milk chocolate | Chocolate con leche ; 540 ; 7 ; Stück (Rippe)=10 | Tafel=100 ; N:31/57/56/2/0.2
Zartbitterschokolade | Dark chocolate | Chocolate negro ; 550 ; 8 ; Stück (Rippe)=10 | Tafel=100 ; N:38/35/30/10/0
Weiße Schokolade | White chocolate | Chocolate blanco ; 560 ; 6 ; Stück (Rippe)=10 | Tafel=100 ; N:33/59/59/0/0.3
Milka Alpenmilch | Milka milk chocolate | Milka chocolate con leche ; 530 ; 6.3 ; Stück (Rippe)=4.5 | Tafel=100 ; N:29/59/58/1.5/0.3
Ritter Sport (Vollmilch) | Ritter Sport (milk chocolate) | Ritter Sport (chocolate con leche) ; 550 ; 8 ; Stück=6 | Tafel=100 ; N:34/52/50/2/0.2
Lindt Lindor Kugel | Lindt Lindor truffle | Bombón Lindt Lindor ; 620 ; 5 ; Stück=12.5 ; N:47/43/41/2/0.2
Mars | Mars | Mars ; 450 ; 4 ; Riegel=51 ; N:17/70/60/1/0.4
Snickers | Snickers | Snickers ; 490 ; 9 ; Riegel=50 ; N:24/55/48/2/0.6
Twix | Twix | Twix ; 500 ; 5 ; Riegel=25 | Packung (2 Riegel)=50 ; N:24/64/49/1.5/0.4
KitKat | KitKat | KitKat ; 520 ; 7 ; Riegel=41 ; N:26/61/48/2/0.2
Bounty | Bounty | Bounty ; 490 ; 4 ; Riegel=28 | Packung=57 ; N:26/59/48/3/0.2
Balisto | Balisto | Balisto ; 500 ; 7 ; Riegel=18.5 ; N:27/55/40/3/0.6
Knoppers | Knoppers | Knoppers ; 545 ; 9 ; Stück=25 ; N:31/54/29/3/0.4
Duplo | Duplo | Duplo ; 550 ; 6 ; Riegel=18 ; N:34/52/44/2/0.3
Kinder Riegel | Kinder chocolate bar | Kinder Chocolate barrita ; 560 ; 9 ; Riegel=21 ; N:35/53/53/0/0.3
Kinder Bueno | Kinder Bueno | Kinder Bueno ; 570 ; 9 ; Riegel=21 | Packung (2)=43 ; N:37/50/42/2/0.3
Kinder Pingui | Kinder Pingui | Kinder Pingui ; 450 ; 7 ; Stück=30 ; N:30/38/33/0.5/0.3
Kinder Country | Kinder Country | Kinder Country ; 560 ; 9 ; Riegel=23.5 ; N:36/51/43/2/0.3
Milchschnitte | Milk-Slice (Kinder) | Kinder Milk-Slice ; 420 ; 8 ; Stück=28 ; N:26/39/30/0.5/0.4
Hanuta | Hanuta | Hanuta ; 540 ; 8 ; Stück=22 ; N:34/51/40/2.5/0.3
Yogurette | Yogurette | Yogurette ; 560 ; 5 ; Riegel=12.5 ; N:37/50/50/0.5/0.2
Toffifee | Toffifee | Toffifee ; 510 ; 6 ; Stück=8 ; N:26/59/49/2/0.2
Merci | Merci chocolates | Bombones Merci ; 560 ; 8 ; Riegel=10 ; N:35/52/50/2/0.2
M&M's | M&M's | M&M's ; 490 ; 5 ; Handvoll=25 | Tüte=45 ; N:19/70/67/2/0.1
Ferrero Rocher | Ferrero Rocher | Ferrero Rocher ; 600 ; 8 ; Stück=12.5 ; N:43/44/40/3/0.2
Raffaello | Raffaello | Raffaello ; 630 ; 7 ; Stück=10 ; N:48/39/36/2/0.3
Gummibärchen | Gummy bears | Ositos de goma ; 340 ; 7 ; Handvoll=25 | Tüte=200 ; N:0.5/77/46/0/0
Fruchtgummi / Lakritz | Fruit gums / liquorice | Gominolas / regaliz ; 340 ; 4 ; Handvoll=25 ; N:0.5/80/50/0/0.2
Skittles | Skittles | Skittles ; 400 ; 0 ; Handvoll=25 | Tüte=38 ; N:4/91/75/0/0
Butterkekse (Leibniz) | Butter biscuits (Leibniz) | Galletas de mantequilla (Leibniz) ; 440 ; 7.5 ; Stück=8 ; N:12/73/22/2.5/0.8
Schokokekse (Prinzenrolle) | Chocolate sandwich biscuits | Galletas rellenas de chocolate ; 480 ; 6 ; Stück=13 ; N:21/67/33/3/0.6
Pick Up! (Leibniz) | Pick Up! (Leibniz) | Pick Up! (Leibniz) ; 510 ; 7 ; Riegel=28 ; N:27/59/34/2/0.6
Oreo | Oreo | Oreo ; 480 ; 5 ; Stück=11 ; N:20/68/38/2.5/0.8
Galletas María | Marie biscuits | Galletas María ; 440 ; 7 ; Stück=6 ; N:13/72/20/3/0.6
Waffeln (Manner) | Wafers (Manner) | Barquillos (Manner) ; 520 ; 6 ; Stück=7 ; N:29/60/33/2/0.2
Müsliriegel | Cereal bar | Barrita de cereales ; 400 ; 6 ; Riegel=25 ; N:13/63/25/5/0.4
Proteinriegel | Protein bar | Barrita de proteínas ; 350 ; 33 ; Riegel=60 ; N:12/32/4/8/0.6
Eis Vanille | Vanilla ice cream | Helado de vainilla ; 200 ; 3.5 ; Kugel=60 ; N:11/23/21/0/0.2
Eis Schokolade | Chocolate ice cream | Helado de chocolate ; 210 ; 4 ; Kugel=60 ; N:11/24/21/1/0.2
Ben & Jerry's | Ben & Jerry's | Ben & Jerry's ; 260 ; 4 ; Becher (465 ml)=410 | Portion=100 ; N:15/27/24/1/0.2
Magnum | Magnum | Magnum ; 330 ; 4 ; Stück=75 ; N:21/31/27/1/0.2
Cornetto | Cornetto | Cornetto ; 300 ; 4 ; Stück=75 ; N:15/37/24/1/0.3
Wassereis | Ice lolly | Polo de hielo ; 80 ; 0 ; Stück=60 ; N:0/20/18/0/0
Nutella | Nutella | Nutella ; 540 ; 6 ; TL=10 | Portion=15 ; N:31/57/56/3.5/0.1
Marmelade | Jam | Mermelada ; 250 ; 0.4 ; TL=10 | Portion=20 ; N:0.1/60/55/1/0
Erdnussbutter | Peanut butter | Crema de cacahuete ; 600 ; 25 ; EL=15 | TL=7 ; N:50/14/6/7/0.8
Tiramisu | Tiramisu | Tiramisú ; 280 ; 5 ; Portion=150 ; N:18/25/18/0.5/0.1
Mousse au Chocolat | Chocolate mousse | Mousse de chocolate ; 290 ; 5 ; Portion=100 ; N:21/22/20/1.5/0.1
Panna cotta | Panna cotta | Panna cotta ; 230 ; 3 ; Portion=120 ; N:16/20/17/0/0.1
Gebrannte Mandeln | Candied almonds | Almendras garrapiñadas ; 500 ; 13 ; Tüte=100 | Handvoll=30 ; N:28/50/40/6/0.1
Turrón | Turrón | Turrón ; 520 ; 10 ; Stück=30 ; N:32/48/40/4/0.1
Spekulatius | Speculoos biscuits | Galletas speculoos ; 480 ; 6 ; Stück=8 ; N:22/63/32/2/0.7
Dominosteine | Dominosteine | Dominosteine ; 390 ; 5 ; Stück=10 ; N:10/70/45/2/0.1
Haribo Goldbären | Haribo Gold-Bears | Haribo Ositos de Oro ; 343 ; 6.9 ; Handvoll=25 | Tüte=175 ; N:0.5/77/46/0/0
Haribo Happy Cola | Haribo Happy Cola | Haribo Happy Cola ; 343 ; 6.6 ; Handvoll=25 | Tüte=175 ; N:0.5/77/52/0/0
Haribo Color-Rado | Haribo Color-Rado | Haribo Color-Rado ; 346 ; 4.2 ; Handvoll=25 | Tüte=175 ; N:4/77/48/0/0.2
Haribo Tropifrutti | Haribo Tropifrutti | Haribo Tropifrutti ; 343 ; 6.9 ; Handvoll=25 | Tüte=175 ; N:0.5/77/47/0/0
Haribo Starmix | Haribo Starmix | Haribo Starmix ; 344 ; 6.5 ; Handvoll=25 | Tüte=175 ; N:0.5/77/47/0/0
Haribo Phantasia | Haribo Phantasia | Haribo Phantasia ; 344 ; 6.2 ; Handvoll=25 | Tüte=175 ; N:0.5/79/53/0/0.1
Haribo Saure Pommes | Haribo sour fries | Haribo patatas ácidas ; 350 ; 3.5 ; Handvoll=25 | Tüte=175 ; N:0.5/82/60/0/0.1
Haribo Pfirsiche | Haribo peaches | Haribo melocotones ; 350 ; 3.5 ; Handvoll=25 | Tüte=175 ; N:0.5/82/57/0/0.1
Haribo Lakritzschnecken | Haribo liquorice wheels | Haribo ruedas de regaliz ; 341 ; 3.1 ; Stück=18 | Tüte=200 ; N:0.5/77/35/1/0.2
Haribo Primavera Erdbeeren | Haribo strawberries | Haribo fresas ; 350 ; 3 ; Handvoll=25 | Tüte=175 ; N:0.5/84/62/0/0
Trolli Saure Glühwürmchen | Trolli sour glowworms | Trolli gusanos ácidos ; 340 ; 3.4 ; Handvoll=25 | Tüte=150 ; N:0.5/80/55/0/0.1
Katjes Weingummi | Katjes wine gums | Gominolas Katjes ; 340 ; 0.5 ; Handvoll=25 | Tüte=200 ; N:0.1/80/45/0/0.1
Nimm2 Bonbons | Nimm2 sweets | Caramelos Nimm2 ; 390 ; 0 ; Stück=4 ; N:0/97/75/0/0
Mentos | Mentos | Mentos ; 380 ; 0 ; Stück=2.7 | Rolle=38 ; N:1.5/92/72/0/0
Tic Tac | Tic Tac | Tic Tac ; 390 ; 0 ; Stück=0.5 | Packung=18 ; N:0/97/94/0/0
Chupa Chups | Chupa Chups | Chupa Chups ; 390 ; 0 ; Stück=12 ; N:0/97/70/0/0
Milka Noisette | Milka Noisette | Milka Noisette ; 550 ; 7 ; Stück (Rippe)=4.5 | Tafel=100 ; N:35/51/49/2.5/0.2
Milka Oreo | Milka Oreo | Milka Oreo ; 555 ; 6 ; Stück (Rippe)=4.5 | Tafel=100 ; N:32/59/50/2/0.4
Milka Daim | Milka Daim | Milka Daim ; 540 ; 5.5 ; Stück (Rippe)=4.5 | Tafel=100 ; N:30/60/57/1/0.4
Milka Erdbeer | Milka strawberry | Milka fresa ; 565 ; 5 ; Stück (Rippe)=4.5 | Tafel=100 ; N:35/56/54/0.5/0.3
Milka Ganze Haselnüsse | Milka whole hazelnuts | Milka avellanas enteras ; 555 ; 8 ; Stück=8 | Tafel=100 ; N:37/47/46/3/0.2
Milka Caramel | Milka caramel | Milka caramelo ; 525 ; 5 ; Stück (Rippe)=4.5 | Tafel=100 ; N:27/63/58/1/0.4
Milka Lu | Milka Lu | Milka Lu ; 525 ; 6.5 ; Stück (Rippe)=4.5 | Tafel=87 ; N:28/62/46/2/0.4
Ritter Sport Nugat | Ritter Sport nougat | Ritter Sport turrón ; 570 ; 6 ; Stück=6 | Tafel=100 ; N:37/50/49/2/0.1
Ritter Sport Marzipan | Ritter Sport marzipan | Ritter Sport mazapán ; 485 ; 6.5 ; Stück=6 | Tafel=100 ; N:23/57/48/3/0.1
Ritter Sport Joghurt | Ritter Sport yogurt | Ritter Sport yogur ; 580 ; 5 ; Stück=6 | Tafel=100 ; N:39/51/50/0.5/0.3
Ritter Sport Knusperflakes | Ritter Sport cornflakes | Ritter Sport copos crujientes ; 540 ; 7 ; Stück=6 | Tafel=100 ; N:30/58/50/2/0.3
Ritter Sport Ganze Haselnüsse | Ritter Sport whole hazelnuts | Ritter Sport avellanas enteras ; 580 ; 10 ; Stück=6 | Tafel=100 ; N:42/42/40/4/0.1
Ritter Sport Mini | Ritter Sport mini | Ritter Sport mini ; 545 ; 7 ; Stück=16.7 ; N:33/53/50/2/0.2
Lindt Excellence 70 % | Lindt Excellence 70% | Lindt Excellence 70 % ; 570 ; 9.5 ; Stück (Rippe)=10 | Tafel=100 ; N:41/34/29/11/0
Lindt Excellence 85 % | Lindt Excellence 85% | Lindt Excellence 85 % ; 590 ; 12 ; Stück (Rippe)=10 | Tafel=100 ; N:46/19/11/15/0
Lindt Goldhase | Lindt Gold Bunny | Conejito de oro Lindt ; 540 ; 7 ; Stück=100 | kleiner=50 ; N:31/57/56/2/0.2
Kinder Schokolade (Riegel) | Kinder Chocolate (bar) | Kinder Chocolate (barrita) ; 565 ; 8.7 ; Riegel=12.5 ; N:35/53/53/0/0.3
Kinder Maxi King | Kinder Maxi King | Kinder Maxi King ; 510 ; 6.5 ; Stück=35 ; N:30/55/45/1.5/0.4
Kinder Happy Hippo | Kinder Happy Hippo | Kinder Happy Hippo ; 565 ; 8 ; Stück=20.7 ; N:36/52/42/1/0.3
Kinder Überraschung | Kinder Surprise | Huevo Kinder Sorpresa ; 560 ; 8.5 ; Stück=20 ; N:35/53/53/0/0.3
Kinder Delice | Kinder Délice | Kinder Delice ; 440 ; 6 ; Stück=42 ; N:25/48/38/1/0.4
Giotto | Giotto | Giotto ; 570 ; 7 ; Stück=4.3 ; N:41/45/40/2/0.2
Mon Chéri | Mon Chéri | Mon Chéri ; 460 ; 3 ; Stück=10.5 ; N:16/63/40/1.5/0.1
Ferrero Küsschen | Ferrero Küsschen | Ferrero Küsschen ; 580 ; 8.5 ; Stück=8.6 ; N:40/43/40/2.5/0.1
Schogetten | Schogetten | Schogetten ; 550 ; 6 ; Stück=4.2 ; N:32/58/56/1.5/0.2
Toblerone | Toblerone | Toblerone ; 530 ; 5.5 ; Stück (Dreieck)=8 | Riegel=100 ; N:29/60/59/3/0.2
Milky Way | Milky Way | Milky Way ; 450 ; 4 ; Riegel=21.5 ; N:17/70/60/1/0.4
KitKat Chunky | KitKat Chunky | KitKat Chunky ; 520 ; 6.5 ; Riegel=40 ; N:26/60/47/2/0.2
M&M's Peanut | M&M's Peanut | M&M's cacahuete ; 500 ; 9.5 ; Handvoll=25 | Tüte=45 ; N:26/57/50/3/0.1
Maltesers | Maltesers | Maltesers ; 500 ; 8 ; Handvoll=20 | Tüte=37 ; N:25/61/50/1/0.4
Corny Schoko (Müsliriegel) | Corny chocolate cereal bar | Barrita Corny chocolate ; 440 ; 6.5 ; Riegel=25 ; N:15/66/35/4/0.3
Corny Protein | Corny protein bar | Barrita Corny proteína ; 400 ; 30 ; Riegel=30 ; N:14/28/3/12/0.6
Nature Valley Crunchy | Nature Valley Crunchy | Nature Valley Crunchy ; 470 ; 8 ; Riegel=21 ; N:18/64/28/5/0.8
Pringles Paprika | Pringles Paprika | Pringles pimentón ; 520 ; 5 ; Handvoll=25 | kleine Dose=40 | Dose=165 ; N:32/52/2/3.5/1.4
Pringles Hot & Spicy | Pringles Hot & Spicy | Pringles Hot & Spicy ; 515 ; 5 ; Handvoll=25 | Dose=165 ; N:31/52/2/3.5/1.5
funny-frisch Chipsfrisch ungarisch | funny-frisch paprika crisps | Patatas funny-frisch pimentón ; 530 ; 6 ; Handvoll=25 | Tüte=175 ; N:33/52/2/4.5/1.4
Lay's Paprika | Lay's Paprika | Lay's pimentón ; 530 ; 6 ; Handvoll=25 | Tüte=150 ; N:33/51/2/4.5/1.4
Doritos Nacho Cheese | Doritos Nacho Cheese | Doritos Nacho Cheese ; 500 ; 7 ; Handvoll=25 | Tüte=110 ; N:25/59/3/4.5/1.3
Crunchips | Crunchips | Crunchips ; 530 ; 6 ; Handvoll=25 | Tüte=175 ; N:33/52/1.5/4.5/1.4
Leibniz Choco | Leibniz chocolate biscuits | Galletas Leibniz choco ; 510 ; 7 ; Stück=12.5 ; N:25/63/32/2.5/0.5
Lotus Biscoff | Lotus Biscoff | Galletas Lotus Biscoff ; 485 ; 4.9 ; Stück=7.8 ; N:19/73/38/1.3/0.8
Conguitos | Conguitos (chocolate peanuts) | Conguitos ; 520 ; 10 ; Handvoll=25 | Tüte=80 ; N:34/41/35/4/0.1
Lacasitos | Lacasitos | Lacasitos ; 480 ; 5 ; Handvoll=25 | Tubo=40 ; N:20/69/64/1/0.1
Phoskitos | Phoskitos | Phoskitos ; 430 ; 4 ; Stück=36 ; N:20/56/30/2/0.4
Bollycao | Bollycao | Bollycao ; 400 ; 8 ; Stück=60 ; N:18/51/20/2/0.5
Donettes | Donettes | Donettes ; 500 ; 5 ; Stück=15 ; N:27/58/26/2/0.5
Filipinos | Filipinos | Filipinos ; 520 ; 7 ; Stück=7 ; N:25/64/30/2/0.6
Galletas Príncipe | Príncipe biscuits | Galletas Príncipe ; 480 ; 6 ; Stück=11 ; N:20/66/30/2.5/0.4
Palmera de chocolate | Chocolate palmier | Palmera de chocolate ; 520 ; 6 ; Stück=100 ; N:30/56/25/2/0.4
Gusanitos | Corn puffs (Gusanitos) | Gusanitos ; 470 ; 5 ; Handvoll=20 | Tüte=35 ; N:20/68/3/2/2
Stroopwafels (Daelmans) | Stroopwafels (Daelmans) | Stroopwafels (Daelmans) ; 460 ; 4 ; Stück=29 ; N:19/69/39/1.5/0.6
Mini-Stroopwafels | Mini stroopwafels | Mini stroopwafels ; 460 ; 4 ; Stück=8 | Handvoll=40 ; N:19/69/39/1.5/0.6
Drop (Lakritz, salzig) | Salty liquorice (drop) | Regaliz salado ; 350 ; 3 ; Stück=4 | Handvoll=30 ; N:0.5/85/20/1/3
Hagelslag (Schokostreusel) | Chocolate sprinkles (hagelslag) | Fideos de chocolate ; 480 ; 5 ; EL=15 | Brot-Portion=12 ; N:20/69/66/3/0
Vruchtenhagel | Fruit sprinkles | Fideos de frutas ; 400 ; 0.5 ; EL=15 ; N:0/99/99/0/0
Pindakaas (Calvé) | Peanut butter (Calvé) | Crema de cacahuete (Calvé) ; 620 ; 24 ; EL=15 ; N:50/13/6/7/1
Chocomel | Chocomel | Chocomel ; 80 ; 3.4 ; Glas=250 | Packung=200 ; N:1.6/12/12/0.5/0.1
Tony's Chocolonely Vollmilch | Tony's Chocolonely milk | Tony's Chocolonely con leche ; 550 ; 8 ; Riegel (Stück)=15 | Tafel=180 ; N:32/55/52/2/0.2
Tony's Chocolonely Karamell-Meersalz | Tony's Chocolonely caramel sea salt | Tony's Chocolonely caramelo y sal ; 540 ; 7 ; Riegel (Stück)=15 | Tafel=180 ; N:31/56/53/1.5/0.5
Côte d'Or | Côte d'Or | Côte d'Or ; 540 ; 7 ; Riegel (Stück)=10 | Tafel=200 ; N:31/55/52/2/0.2
Leonidas Praline | Leonidas praline | Bombón Leonidas ; 500 ; 6 ; Stück=12 ; N:30/52/48/2/0.1
Lotus Biscoff Creme | Lotus Biscoff spread | Crema Lotus ; 580 ; 3 ; EL=15 ; N:39/52/35/1/0.6
Kinder Joy | Kinder Joy | Kinder Joy ; 550 ; 8 ; Stück=20 ; N:36/50/46/0.5/0.3
Kinder Cards | Kinder Cards | Kinder Cards ; 510 ; 9 ; Packung (2)=26 ; N:28/56/35/2/0.4
Kinder Schoko-Bons | Kinder Schoko-Bons | Kinder Schoko-Bons ; 570 ; 9 ; Stück=6 ; N:37/50/46/1/0.3
Kinder Riegel White | Kinder Riegel white | Kinder Riegel blanco ; 570 ; 8 ; Riegel=21 ; N:36/54/54/0/0.3
Lion | Lion | Lion ; 480 ; 5 ; Riegel=42 ; N:23/63/46/1.5/0.4
Twix White | Twix White | Twix White ; 500 ; 5 ; Packung (2 Riegel)=46 ; N:25/64/50/0.5/0.4
Snickers White | Snickers White | Snickers White ; 490 ; 8 ; Riegel=49 ; N:24/56/50/1.5/0.6
Bounty Dark | Bounty Dark | Bounty Dark ; 480 ; 3 ; Packung (2 Riegel)=57 ; N:25/58/45/5/0.1
Milky Way Crispy Rolls | Milky Way Crispy Rolls | Milky Way Crispy Rolls ; 520 ; 6 ; Packung=25 ; N:28/60/40/2/0.3
Daim | Daim | Daim ; 530 ; 4 ; Riegel=28 ; N:29/61/58/1/0.4
Rocher-Kugel (Ferrero) | Ferrero Rocher (piece) | Ferrero Rocher (unidad) ; 600 ; 8 ; Stück=12.5 ; N:43/44/40/3/0.2
Hanuta Riegel | Hanuta bar | Barrita Hanuta ; 540 ; 8 ; Riegel=22 ; N:34/51/40/2.5/0.3
Knoppers NussRiegel | Knoppers nut bar | Knoppers barrita de nueces ; 540 ; 10 ; Riegel=40 ; N:32/52/28/3/0.4
Ritter Sport Olympia | Ritter Sport Olympia | Ritter Sport Olympia ; 540 ; 7 ; Tafel=100 | Stück=6 ; N:30/56/50/2/0.3
Ritter Sport Rum Traube Nuss | Ritter Sport rum raisin nut | Ritter Sport ron, pasas y nueces ; 510 ; 6 ; Tafel=100 | Stück=6 ; N:26/59/52/3/0.1
Ritter Sport Cornflakes | Ritter Sport cornflakes | Ritter Sport cornflakes ; 520 ; 7 ; Tafel=100 | Stück=6 ; N:28/60/48/2/0.4
Milka Luflée | Milka Luflée | Milka Luflée ; 560 ; 6 ; Tafel=100 | Stück=5 ; N:34/56/55/2/0.2
Milka Choco Moo | Milka Choco Moo | Milka Choco Moo ; 520 ; 6 ; Stück=5 ; N:29/60/52/2/0.3
Milka Tender | Milka Tender | Milka Tender ; 440 ; 6 ; Stück=37 ; N:22/54/36/1/0.4
Milka Choco Wafer | Milka Choco Wafer | Milka Choco Wafer ; 530 ; 6 ; Stück=30 ; N:30/59/42/2/0.3
Milka Kekse (Choco Grains) | Milka cookies | Galletas Milka ; 490 ; 7 ; Stück=14 ; N:22/65/30/3/0.6
Lindt Lindor Milch (Tafel) | Lindt Lindor milk (bar) | Lindt Lindor con leche (tableta) ; 620 ; 5 ; Tafel=100 | Stück=8 ; N:47/44/42/2/0.2
Lindt Hello | Lindt Hello | Lindt Hello ; 560 ; 7 ; Stück=7 ; N:31/59/45/2/0.4
Raffaello (Stück) | Raffaello (piece) | Raffaello (unidad) ; 630 ; 8 ; Stück=10 ; N:48/39/36/2/0.3
Kinder Bueno White | Kinder Bueno white | Kinder Bueno blanco ; 570 ; 9 ; Riegel (2er)=39 ; N:37/51/41/1/0.3
Schokobons (Kinder) | Kinder chocolate bonbons | Bombones Kinder ; 570 ; 9 ; Stück=6 ; N:37/50/46/1/0.3
After Eight | After Eight | After Eight ; 420 ; 2 ; Stück=8 ; N:13/76/70/2/0
Mozartkugel | Mozartkugel | Bombón Mozart ; 500 ; 5 ; Stück=20 ; N:27/56/52/2/0.1
Marzipanbrot | Marzipan bar | Mazapán con chocolate ; 470 ; 7 ; Stück=40 ; N:23/56/48/4/0.1
Marzipan | Marzipan | Mazapán ; 450 ; 8 ; Stück=10 ; N:21/57/50/4/0.1
Nougat | Nougat | Turrón blando ; 530 ; 7 ; Stück=10 ; N:31/58/54/2/0.1
Pralinen (gemischt) | Assorted chocolates | Bombones variados ; 500 ; 6 ; Stück=12 ; N:27/56/50/3/0.2
Schokoküsse / Schaumküsse | Chocolate marshmallow kisses | Besos de chocolate ; 400 ; 3 ; Stück=25 ; N:17/59/50/1/0.1
Marshmallows | Marshmallows | Nubes ; 330 ; 3 ; Stück=7 | Handvoll=30 ; N:0/80/60/0/0.1
Lakritz (süß) | Sweet liquorice | Regaliz dulce ; 350 ; 3 ; Handvoll=30 ; N:0.5/80/45/1/0.3
Maoam | Maoam | Maoam ; 410 ; 0.5 ; Stück=6 | Packung=22 ; N:7/85/60/0/0.1
Mamba | Mamba | Mamba ; 400 ; 0.5 ; Stück=6 ; N:7/84/60/0/0.1
Werther's Original | Werther's Original | Werther's Original ; 410 ; 0.5 ; Stück=5 ; N:9/85/70/0/0.6
Halls | Halls | Halls ; 390 ; 0 ; Stück=4 ; N:0/97/60/0/0
Ricola | Ricola | Ricola ; 390 ; 0 ; Stück=4 ; N:0/97/70/0/0
Fisherman's Friend | Fisherman's Friend | Fisherman's Friend ; 370 ; 0 ; Stück=1 ; N:0/95/60/0/0
Kaugummi | Chewing gum | Chicle ; 200 ; 0 ; Stück=1.5 ; N:0/65/0/0/0
Haribo Tangfastics | Haribo Tangfastics | Haribo Tangfastics ; 360 ; 6 ; Handvoll=30 | Tüte=175 ; N:0.5/84/60/0/0.1
Haribo Rotella | Haribo Rotella | Haribo Rotella ; 350 ; 3 ; Stück=10 | Tüte=200 ; N:0.5/80/35/1/0.2
Haribo Schlümpfe | Haribo Smurfs | Haribo Pitufos ; 345 ; 7 ; Handvoll=30 | Tüte=175 ; N:0.5/77/47/0/0
Haribo Super Mario | Haribo Super Mario | Haribo Super Mario ; 345 ; 7 ; Handvoll=30 | Tüte=175 ; N:0.5/77/47/0/0
Haribo Fruitmania | Haribo Fruitmania | Haribo Fruitmania ; 340 ; 6 ; Handvoll=30 | Tüte=175 ; N:0.5/79/50/0/0
Haribo Pico-Balla | Haribo Pico-Balla | Haribo Pico-Balla ; 340 ; 5 ; Handvoll=30 | Tüte=160 ; N:0.5/80/50/0/0.1
Haribo Saft Goldbären | Haribo juice gold bears | Haribo ositos de zumo ; 340 ; 6 ; Handvoll=30 | Tüte=175 ; N:0.5/78/47/0/0
Haribo Fruchtgummi vegan | Haribo vegan gummies | Gominolas veganas Haribo ; 345 ; 0.5 ; Handvoll=30 ; N:0.1/84/50/0/0.1
Katjes Grün-Ohr Hase | Katjes Grün-Ohr bunny | Katjes conejito ; 340 ; 0.5 ; Handvoll=30 | Tüte=175 ; N:0.1/84/45/0/0.1
Katjes Yoghurt-Gums | Katjes yoghurt gums | Katjes gominolas de yogur ; 360 ; 0.5 ; Handvoll=30 ; N:1/88/60/0/0.1
Trolli Glühwürmchen | Trolli glow worms | Gusanos Trolli ; 340 ; 3 ; Stück=7 | Tüte=150 ; N:0.5/80/55/0/0.1
Nimm2 Lachgummi | Nimm2 Lachgummi | Nimm2 Lachgummi ; 330 ; 6 ; Handvoll=30 | Tüte=225 ; N:0.5/76/52/0/0.1
Ahoj-Brause | Ahoj fizz | Polvo efervescente Ahoj ; 380 ; 0 ; Tüte=6 ; N:0/95/95/0/0
Fruit Tella | Fruittella | Fruittella ; 400 ; 0.5 ; Stück=4 ; N:7/85/66/0/0
Mentos Fruit | Mentos Fruit | Mentos frutas ; 390 ; 0 ; Stück=3 ; N:1.5/92/70/0/0
Smarties | Smarties | Smarties ; 470 ; 4.5 ; Handvoll=30 | Rolle=38 ; N:18/70/65/2/0.1
Schokolinsen | Chocolate buttons | Lentejas de chocolate ; 480 ; 5 ; Handvoll=30 ; N:20/68/64/2/0.1
Schokorosinen | Chocolate raisins | Pasas con chocolate ; 430 ; 5 ; Handvoll=30 ; N:17/64/60/3/0.1
Joghurt-Rosinen | Yoghurt raisins | Pasas con yogur ; 450 ; 3 ; Handvoll=30 ; N:18/70/66/1.5/0.2
Erdnüsse im Teigmantel | Coated peanuts | Cacahuetes recubiertos ; 510 ; 14 ; Handvoll=30 ; N:30/44/7/4/1.2
Wasabi-Erbsen | Wasabi peas | Guisantes wasabi ; 410 ; 14 ; Handvoll=30 ; N:11/63/12/7/2
Kürbiskerne (geröstet) | Roasted pumpkin seeds | Pipas de calabaza ; 580 ; 30 ; Handvoll=25 ; N:49/10/1.5/6/1.2
Pistazien | Pistachios | Pistachos ; 600 ; 20 ; Handvoll=30 ; N:46/28/8/10/0.1
Haselnüsse | Hazelnuts | Avellanas ; 650 ; 15 ; Handvoll=30 ; N:61/10/4/8/0
Macadamia | Macadamia nuts | Nueces de macadamia ; 720 ; 8 ; Handvoll=30 ; N:76/14/4.5/8.6/0
Paranüsse | Brazil nuts | Nueces de Brasil ; 680 ; 14 ; Stück=5 | Handvoll=30 ; N:67/12/2.3/7.5/0
Pekannüsse | Pecans | Nueces pecanas ; 700 ; 9 ; Handvoll=30 ; N:72/14/4/9.6/0
Erdnüsse (gesalzen) | Salted peanuts | Cacahuetes salados ; 600 ; 25 ; Handvoll=30 ; N:49/12/4/8/1.2
Cashews (geröstet, gesalzen) | Roasted salted cashews | Anacardos tostados ; 600 ; 19 ; Handvoll=30 ; N:47/30/6/3/1.2
Trail-Mix (Nüsse & Schoko) | Trail mix with chocolate | Mezcla de frutos secos con chocolate ; 500 ; 12 ; Handvoll=35 ; N:32/40/28/5/0.2
Chips light | Light crisps | Patatas fritas light ; 470 ; 6 ; Handvoll=25 | Tüte=150 ; N:21/63/1/5/1.3
Chips (Sea Salt) | Sea salt crisps | Patatas fritas con sal marina ; 520 ; 6 ; Handvoll=25 | Tüte=150 ; N:31/53/0.5/4.5/1.4
Kettle Chips | Kettle chips | Patatas fritas artesanas ; 500 ; 6 ; Handvoll=25 | Tüte=150 ; N:27/58/1/5/1.3
Lay's Oven Baked | Lay's Oven Baked | Lay's al horno ; 430 ; 6 ; Handvoll=25 | Tüte=150 ; N:15/72/5/5/1.4
Lay's Salt & Vinegar | Lay's salt & vinegar | Lay's sal y vinagre ; 530 ; 6 ; Handvoll=25 | Tüte=150 ; N:33/52/2/4/1.8
Pringles Salt & Vinegar | Pringles salt & vinegar | Pringles sal y vinagre ; 520 ; 5 ; Handvoll (10 Chips)=20 | Dose=185 ; N:31/52/2/3.5/1.5
Pringles BBQ | Pringles BBQ | Pringles barbacoa ; 520 ; 5 ; Handvoll (10 Chips)=20 | Dose=185 ; N:31/53/3/3.5/1.4
Pringles Cheese & Onion | Pringles cheese & onion | Pringles queso y cebolla ; 520 ; 5 ; Handvoll (10 Chips)=20 | Dose=185 ; N:31/53/3/3.5/1.4
Doritos Sweet Chili | Doritos sweet chili | Doritos chili dulce ; 500 ; 7 ; Handvoll=25 | Tüte=110 ; N:24/60/5/4.5/1.3
Takis | Takis | Takis ; 510 ; 6 ; Handvoll=25 | Tüte=90 ; N:26/64/3/4/2.4
Pom-Bär | Pom-Bär | Pom-Bär ; 520 ; 4 ; Tüte=75 | Handvoll=25 ; N:29/60/2/4/1.3
Monster Munch | Monster Munch | Monster Munch ; 500 ; 6 ; Tüte=75 ; N:25/62/3/3/1.6
Hula Hoops | Hula Hoops | Hula Hoops ; 520 ; 3.5 ; Tüte=34 ; N:28/61/2/3/1.4
Erdnusslocken (Ültje) | Peanut puffs (Ültje) | Gusanitos de cacahuete (Ültje) ; 520 ; 12 ; Handvoll=25 | Tüte=150 ; N:30/48/3/3/1.6
Brezeln (Snack) | Pretzel snacks | Pretzels ; 390 ; 10 ; Handvoll=30 ; N:4.5/74/3/3/4
Cracker (TUC) | TUC crackers | Galletas saladas TUC ; 480 ; 8 ; Stück=4 | Packung=100 ; N:22/63/8/3/2
Ritz Cracker | Ritz crackers | Galletas Ritz ; 490 ; 7 ; Stück=3 ; N:25/62/8/2/1.6
Käsecracker | Cheese crackers | Galletas de queso ; 500 ; 10 ; Handvoll=25 ; N:24/57/4/3/2.2
Mini Babybel light | Mini Babybel light | Mini Babybel light ; 205 ; 25 ; Stück=20 ; N:11/0/0/0/1.6
Reiswaffel mit Joghurt | Yoghurt rice cake | Tortita de arroz con yogur ; 480 ; 5 ; Stück=17 ; N:21/67/33/2/0.2
Maiswaffel | Corn cake | Tortita de maíz ; 380 ; 8 ; Stück=8 ; N:3/78/0.5/6/0.5
Proteinchips | Protein crisps | Chips proteicos ; 400 ; 45 ; Tüte=30 ; N:9/28/3/8/3
Protein Bar (Barebells) | Barebells protein bar | Barrita proteica Barebells ; 360 ; 36 ; Riegel=55 ; N:13/27/2/13/0.5
Protein Bar (Esn) | ESN protein bar | Barrita proteica ESN ; 360 ; 35 ; Riegel=45 ; N:13/30/2/10/0.5
Quest Bar | Quest bar | Barrita Quest ; 350 ; 33 ; Riegel=60 ; N:9/24/1.5/18/0.9
Clif Bar | Clif bar | Barrita Clif ; 390 ; 14 ; Riegel=68 ; N:8/66/28/7/0.6
Fruchtschnitte | Fruit bar | Barrita de fruta ; 340 ; 3 ; Stück=25 ; N:1.5/77/60/6/0.1
Müsliriegel (Schoko) | Chocolate cereal bar | Barrita de cereales con chocolate ; 440 ; 6 ; Riegel=25 ; N:17/63/32/4/0.4
Kellogg's Rice Krispies Riegel | Rice Krispies bar | Barrita Rice Krispies ; 410 ; 4 ; Riegel=20 ; N:11/75/30/1/0.6
Leibniz Minis | Leibniz minis | Leibniz minis ; 440 ; 8 ; Handvoll=25 | Tüte=125 ; N:13/73/22/2.5/0.8
Leibniz Zoo | Leibniz Zoo | Leibniz Zoo ; 440 ; 7 ; Handvoll=25 ; N:12/74/24/2/0.8
Prinzen Rolle (Stück) | Prinzen Rolle cookie | Galleta Prinzen Rolle ; 480 ; 6 ; Stück=12 ; N:21/67/33/3/0.6
Choco Leibniz (Stück) | Choco Leibniz biscuit | Galleta Choco Leibniz ; 510 ; 7 ; Stück=13 ; N:25/63/32/2.5/0.5
Bahlsen Comtess | Bahlsen Comtess cake | Bizcocho Bahlsen Comtess ; 420 ; 6 ; Scheibe=30 ; N:21/52/33/1.5/0.5
Bahlsen Afrika | Bahlsen Afrika | Bahlsen Afrika ; 540 ; 7 ; Stück=4 ; N:32/53/45/3/0.1
Delice (Biscotti) | Biscotti | Biscotti ; 420 ; 9 ; Stück=10 ; N:14/68/30/2/0.5
Cantuccini | Cantuccini | Carquiñolis ; 430 ; 10 ; Stück=8 ; N:16/62/32/4/0.3
Löffelbiskuits | Ladyfingers | Bizcochos de soletilla ; 380 ; 8 ; Stück=6 ; N:4/79/50/1/0.2
Amarettini | Amarettini | Amarettini ; 450 ; 8 ; Stück=4 ; N:16/69/50/3/0.2
Kokosmakronen | Coconut macaroons | Macarons de coco ; 450 ; 5 ; Stück=15 ; N:25/53/45/7/0.1
Macarons | Macarons | Macarons ; 430 ; 6 ; Stück=12 ; N:21/56/50/2/0.1
Vanillekipferl | Vanilla crescents | Medialunas de vainilla ; 540 ; 6 ; Stück=7 ; N:33/53/22/3/0.1
Zimtsterne | Cinnamon stars | Estrellas de canela ; 440 ; 9 ; Stück=8 ; N:17/64/55/4/0.1
Printen | Printen | Printen ; 370 ; 5 ; Stück=25 ; N:4/80/40/2/0.3
Elisenlebkuchen | Elisen gingerbread | Pan de especias Elisen ; 420 ; 7 ; Stück=75 ; N:22/48/38/5/0.1
Pfeffernüsse | Pfeffernüsse | Pfeffernüsse ; 380 ; 5 ; Stück=10 ; N:3/82/45/2/0.2
Christstollen (Scheibe) | Stollen (slice) | Stollen (rebanada) ; 400 ; 6 ; Scheibe=50 ; N:18/52/30/3/0.4
Schokoladen-Weihnachtsmann | Chocolate Santa | Papá Noel de chocolate ; 540 ; 7 ; Stück=100 | Mini=12 ; N:31/57/55/2/0.2
Adventskalender-Schokolade | Advent calendar chocolate | Chocolate de calendario de adviento ; 540 ; 7 ; Türchen=4 ; N:31/57/55/2/0.2
Osterei (Schoko) | Chocolate Easter egg | Huevo de Pascua de chocolate ; 540 ; 7 ; Stück=10 ; N:31/57/55/2/0.2
Eis am Stiel (Milcheis) | Ice lolly (dairy) | Polo de helado ; 290 ; 4 ; Stück=70 ; N:16/33/27/1/0.2
Nogger | Nogger | Nogger ; 300 ; 4 ; Stück=70 ; N:17/33/27/1/0.2
Cornetto Erdbeer | Cornetto strawberry | Cornetto fresa ; 260 ; 3 ; Stück=70 ; N:13/34/22/1/0.2
Magnum Mandel | Magnum almond | Magnum almendra ; 330 ; 5 ; Stück=86 ; N:22/29/26/1/0.1
Magnum Mini | Magnum mini | Magnum mini ; 330 ; 4 ; Stück=40 ; N:21/31/28/1/0.2
Ed von Schleck | Ed von Schleck | Ed von Schleck ; 120 ; 0.5 ; Stück=55 ; N:2/28/24/0.3/0.1
Calippo | Calippo | Calippo ; 90 ; 0 ; Stück=105 ; N:0/22/20/0/0
Langnese Cremissimo | Langnese Cremissimo | Langnese Cremissimo ; 210 ; 3.5 ; Kugel=60 | Portion (100 g)=100 ; N:10/26/22/0.5/0.1
Häagen-Dazs | Häagen-Dazs | Häagen-Dazs ; 250 ; 4 ; Becher (460 ml)=400 | Portion=100 ; N:16/22/20/0/0.2
Frozen Yogurt | Frozen yoghurt | Yogur helado ; 130 ; 4 ; Becher=150 ; N:2.5/22/20/0/0.2
Halo Top | Halo Top | Halo Top ; 80 ; 5 ; Becher=270 | Portion=100 ; N:3/13/6/3/0.2
Schokoladeneis am Stiel (Magnum Classic) | Magnum Classic | Magnum Classic ; 290 ; 4 ; Stück=79 ; N:18/29/26/1/0.2
Waffeleis (Kugel) | Ice cream cone (scoop) | Cucurucho de helado ; 220 ; 3.5 ; Kugel mit Waffel=80 ; N:10/28/22/0.5/0.2
Sorbet | Sorbet | Sorbete ; 120 ; 0.3 ; Kugel=60 ; N:0.2/30/27/1/0
Kaiserschmarrn (TK) | Frozen Kaiserschmarrn | Kaiserschmarrn congelado ; 220 ; 6 ; Portion=200 ; N:8/32/14/1/0.2
Germknödel (TK) | Frozen yeast dumpling | Germknödel congelado ; 250 ; 6 ; Stück=180 ; N:9/37/15/2/0.2
Pudding mit Sahne (Paula) | Pudding with cream | Pudin con nata ; 140 ; 3 ; Becher=125 ; N:6/17/13/0.2/0.1
Wackelpudding | Jelly | Gelatina ; 70 ; 1 ; Becher=125 ; N:0/16/15/0/0.1
Zuckerwatte | Candy floss | Algodón de azúcar ; 390 ; 0 ; Stück=40 ; N:0/98/98/0/0
Kandierte Äpfel | Candied apple | Manzana de caramelo ; 160 ; 0.3 ; Stück=200 ; N:0.2/40/36/2/0
Crêpe mit Zucker | Crêpe with sugar | Crepe con azúcar ; 250 ; 6 ; Stück=90 ; N:10/34/15/1/0.3
Churros (Kirmes, mit Zucker) | Fair churros with sugar | Churros de feria con azúcar ; 400 ; 5 ; Portion=150 ; N:20/48/12/2/0.8
Merci (Stück) | Merci (piece) | Merci (unidad) ; 560 ; 7 ; Stück=10 ; N:35/52/50/2/0.2
Kinder Bueno Mini | Kinder Bueno mini | Kinder Bueno mini ; 570 ; 9 ; Stück=5.4 ; N:37/50/42/2/0.3
Kinder Chocolate Mini | Kinder chocolate mini | Kinder chocolate mini ; 560 ; 9 ; Stück=6 ; N:35/53/53/0/0.3
Kinder Milchschnitte | Kinder Milch-Schnitte | Kinder Milch-Schnitte ; 420 ; 8 ; Stück=28 ; N:26/39/30/0.5/0.4
Kinder Paradiso | Kinder Paradiso | Kinder Paradiso ; 450 ; 7 ; Stück=29 ; N:26/49/30/0.5/0.3
Duplo Chocnut | Duplo Chocnut | Duplo Chocnut ; 570 ; 8 ; Riegel=26 ; N:36/50/42/2.5/0.3
Hanuta Minis | Hanuta minis | Hanuta minis ; 550 ; 8 ; Stück=6.5 ; N:34/51/40/2.5/0.3
KitKat Ball (Cerealien) | KitKat cereal | Cereales KitKat ; 390 ; 7 ; Schale=30 ; N:4/77/28/6/0.4
KitKat Mini | KitKat mini | KitKat mini ; 520 ; 6 ; Stück=17 ; N:26/61/48/2/0.2
Mars Mini | Mars mini | Mars mini ; 450 ; 4 ; Stück=17 ; N:17/70/60/1/0.4
Snickers Mini | Snickers mini | Snickers mini ; 490 ; 9 ; Stück=18 ; N:24/55/48/2/0.6
Twix Mini | Twix mini | Twix mini ; 500 ; 5 ; Stück=17 ; N:24/64/49/1.5/0.4
Bounty Mini | Bounty mini | Bounty mini ; 490 ; 4 ; Stück=15 ; N:26/59/48/3/0.2
Celebrations (Stück) | Celebrations (piece) | Celebrations (unidad) ; 490 ; 6 ; Stück=9 ; N:25/61/48/2/0.4
Galaxy | Galaxy | Galaxy ; 545 ; 6.5 ; Riegel=42 ; N:31/59/56/1.5/0.2
Cadbury Dairy Milk | Cadbury Dairy Milk | Cadbury Dairy Milk ; 530 ; 7 ; Riegel=45 | Stück=7 ; N:30/57/56/2/0.2
Cadbury Crunchie | Cadbury Crunchie | Cadbury Crunchie ; 465 ; 4 ; Riegel=40 ; N:17/73/64/0.5/0.6
Cadbury Twirl | Cadbury Twirl | Cadbury Twirl ; 530 ; 7.5 ; Riegel=43 ; N:30/56/55/1/0.2
Cadbury Creme Egg | Cadbury Creme Egg | Cadbury Creme Egg ; 440 ; 3.5 ; Stück=40 ; N:15/72/70/0.5/0.2
Yorkie | Yorkie | Yorkie ; 530 ; 6 ; Riegel=46 ; N:29/60/58/1.5/0.2
Jaffa Cakes | Jaffa Cakes | Jaffa Cakes ; 380 ; 4 ; Stück=12 ; N:8/70/50/2/0.2
McVitie's Digestives | McVitie's digestives | Galletas Digestive McVitie's ; 480 ; 7 ; Stück=15 ; N:20/63/17/4/1
McVitie's Schoko-Digestives | McVitie's chocolate digestives | Digestive de chocolate McVitie's ; 500 ; 6.5 ; Stück=17 ; N:24/62/28/3/0.9
Hobnobs | Hobnobs | Hobnobs ; 470 ; 7 ; Stück=15 ; N:19/66/24/5/0.8
Walkers Ready Salted | Walkers ready salted | Walkers con sal ; 520 ; 6.5 ; Tüte=25 ; N:32/52/0.5/4.5/1.4
Walkers Cheese & Onion | Walkers cheese & onion | Walkers queso y cebolla ; 520 ; 6.5 ; Tüte=25 ; N:32/52/2/4.5/1.4
Quavers | Quavers | Quavers ; 520 ; 2.5 ; Tüte=16 ; N:31/59/2/2/1.8
Wotsits | Wotsits | Wotsits ; 530 ; 6 ; Tüte=16.5 ; N:32/54/3/1.5/2
Lorenz Crunchips Paprika | Lorenz Crunchips paprika | Lorenz Crunchips pimentón ; 530 ; 6 ; Handvoll=25 | Tüte=150 ; N:33/51/2/4.5/1.4
Lorenz Saltletts | Lorenz Saltletts | Lorenz Saltletts ; 400 ; 11 ; Handvoll=25 ; N:12/64/3/3/3.5
funny-frisch Linsenchips | funny-frisch lentil crisps | Chips de lentejas funny-frisch ; 450 ; 15 ; Handvoll=25 ; N:20/55/3/9/1.5
Chio Tortillas Nacho Cheese | Chio tortillas nacho cheese | Chio tortillas queso ; 500 ; 6 ; Handvoll=25 | Tüte=110 ; N:25/59/3/5/1.3
XOX Erdnussflips | XOX peanut puffs | Gusanitos de cacahuete XOX ; 520 ; 13 ; Handvoll=25 ; N:30/50/3/3/1.6
Oreo Double Creme | Oreo double creme | Oreo doble crema ; 490 ; 4 ; Stück=14 ; N:23/67/44/2/0.6
Oreo Thins | Oreo thins | Oreo thins ; 480 ; 5 ; Stück=6.6 ; N:21/68/38/2.5/0.7
Toffifee (Stück) | Toffifee (piece) | Toffifee (unidad) ; 520 ; 6 ; Stück=8.3 ; N:26/59/49/2/0.2
Duplo (Stück) | Duplo (piece) | Duplo (unidad) ; 550 ; 7 ; Riegel=18 ; N:34/52/44/2/0.3
Knoppers (Stück) | Knoppers (piece) | Knoppers (unidad) ; 540 ; 8 ; Stück=25 ; N:31/54/29/3/0.4
Corny Schoko | Corny chocolate bar | Barrita Corny chocolate ; 430 ; 6 ; Riegel=25 ; N:15/67/35/4/0.3
Storck Riesen | Storck Riesen | Storck Riesen ; 460 ; 3 ; Stück=8 ; N:13/76/56/0.5/0.4
Mamba Sticks | Mamba sticks | Mamba sticks ; 400 ; 0.5 ; Stück=10 ; N:7/84/60/0/0.1
Haribo Phantasia (Tüte) | Haribo Phantasia (bag) | Haribo Phantasia (bolsa) ; 340 ; 6 ; Handvoll=30 | Tüte=175 ; N:0.5/79/53/0/0.1
Haribo Color-Rado (Tüte) | Haribo Color-Rado (bag) | Haribo Color-Rado (bolsa) ; 380 ; 4 ; Handvoll=30 | Tüte=175 ; N:4/77/48/0/0.2
Haribo Matador Mix | Haribo Matador mix | Haribo Matador mix ; 355 ; 5 ; Handvoll=30 | Tüte=175 ; N:2/80/45/0/0.1
Haribo Balla Balla | Haribo Balla Balla | Haribo Balla Balla ; 340 ; 3 ; Handvoll=30 ; N:0.5/80/55/0/0.1
Haribo Roulette | Haribo Roulette | Haribo Roulette ; 340 ; 5 ; Stück=25 ; N:0.5/79/50/0/0
Haribo Weinland | Haribo Weinland | Haribo Weinland ; 340 ; 6 ; Handvoll=30 ; N:0.5/77/45/0/0
Katjes Wunderland | Katjes Wunderland | Katjes Wunderland ; 340 ; 0.5 ; Handvoll=30 ; N:0.1/84/48/0/0.1
Ben & Jerry's Cookie Dough | Ben & Jerry's Cookie Dough | Ben & Jerry's Cookie Dough ; 270 ; 4 ; Becher (465 ml)=406 | Portion=100 ; N:14/33/27/1/0.3
Ben & Jerry's Chocolate Fudge Brownie | Ben & Jerry's Chocolate Fudge Brownie | Ben & Jerry's Chocolate Fudge Brownie ; 260 ; 4.5 ; Becher (465 ml)=406 | Portion=100 ; N:13/33/28/2/0.2
Magnum Double Caramel | Magnum Double Caramel | Magnum Double Caramel ; 340 ; 4 ; Stück=74 ; N:21/34/30/1/0.2
Cornetto Classico | Cornetto Classico | Cornetto Classico ; 280 ; 4 ; Stück=75 ; N:16/30/21/1/0.3
Lacasitos (Tüte) | Lacasitos (bag) | Lacasitos (bolsa) ; 480 ; 6 ; Handvoll=25 ; N:20/69/64/1/0.1
Chocapic (Riegel) | Chocapic bar | Barrita Chocapic ; 400 ; 6 ; Riegel=25 ; N:14/64/30/4/0.4
Pantera Rosa | Pantera Rosa cake | Pantera Rosa ; 410 ; 3 ; Stück=55 ; N:19/55/38/1/0.4
Tigretón | Tigretón | Tigretón ; 390 ; 4 ; Stück=55 ; N:19/50/30/2/0.4
Galletas María (Cuétara) | María biscuits (Cuétara) | Galletas María (Cuétara) ; 430 ; 7 ; Stück=6 ; N:12/72/22/3/0.6
Tostarica (Cuétara) | Tostarica biscuits | Galletas Tostarica ; 460 ; 7 ; Stück=8 ; N:15/70/24/3/0.6
Napolitana (Bimbo) | Bimbo chocolate pastry | Napolitana Bimbo ; 420 ; 6 ; Stück=65 ; N:21/52/18/2/0.5
Pan Bimbo (Scheibe) | Bimbo sliced bread | Pan Bimbo (rebanada) ; 260 ; 8 ; Scheibe=27 ; N:4/47/5/3/1.2
Chupa Chups (Stück) | Chupa Chups (piece) | Chupa Chups (unidad) ; 390 ; 0 ; Stück=12 ; N:0/97/70/0/0
Pipas Facundo | Facundo sunflower seeds | Pipas Facundo ; 600 ; 20 ; Handvoll=25 | Tüte=90 ; N:51/13/2/9/2.5
Risitos | Risitos corn puffs | Risitos ; 520 ; 5 ; Tüte=40 ; N:26/64/2/2/1.6
Ruffles Jamón | Ruffles ham crisps | Ruffles jamón ; 520 ; 6 ; Handvoll=25 ; N:32/53/2/4/1.6
Reiswaffeln (natur) | Plain rice cakes | Tortitas de arroz natural ; 385 ; 8 ; Stück=8 | Packung=100 ; N:3/80/0.5/4/0.3
Reiswaffeln mit Schoko | Chocolate rice cakes | Tortitas de arroz con chocolate ; 490 ; 6 ; Stück=17 ; N:23/63/30/3/0.2
Maiswaffeln mit Salz | Salted corn cakes | Tortitas de maíz con sal ; 380 ; 8 ; Stück=6 ; N:3/78/0.5/6/0.8
Protein-Riegel (Durchschnitt) | Protein bar (average) | Barrita proteica (media) ; 370 ; 33 ; Riegel=50 ; N:13/32/3/10/0.6
Protein-Cookie | Protein cookie | Galleta proteica ; 420 ; 27 ; Stück=75 ; N:18/37/6/7/0.8
Proteinchips (Paprika) | Protein crisps (paprika) | Chips proteicos (pimentón) ; 400 ; 45 ; Tüte=30 ; N:9/28/3/8/3
Protein-Waffeln | Protein wafers | Gofres proteicos ; 450 ; 30 ; Stück=13 ; N:20/35/4/6/0.5
Popcorn (Mikrowelle) | Microwave popcorn | Palomitas de microondas ; 480 ; 8 ; Beutel=90 ; N:26/54/1/9/1.6
Gemüsechips | Vegetable crisps | Chips de verduras ; 480 ; 5 ; Handvoll=25 ; N:30/47/18/10/1.2
Apfelchips | Apple chips | Chips de manzana ; 350 ; 1.5 ; Handvoll=20 ; N:1/80/65/12/0.1
Kichererbsen-Snack (geröstet) | Roasted chickpea snack | Garbanzos tostados ; 400 ; 20 ; Handvoll=30 ; N:9/50/3/15/1.5
Edamame (geröstet) | Roasted edamame | Edamame tostado ; 440 ; 40 ; Handvoll=30 ; N:20/25/3/15/1
Beef Jerky | Beef jerky | Cecina de ternera ; 290 ; 45 ; Tüte=25 | Packung=70 ; N:3/10/8/0/4.5
Chicken Jerky | Chicken jerky | Cecina de pollo ; 260 ; 50 ; Tüte=25 ; N:2/5/4/0/4
Zartbitterschokolade 70 % | Dark chocolate 70 % | Chocolate negro 70 % ; 580 ; 9 ; Stück=5 | Tafel=100 ; N:41/34/28/11/0
Vollmilchschokolade | Milk chocolate | Chocolate con leche ; 540 ; 7 ; Stück=5 | Tafel=100 ; N:31/57/55/2/0.2
Schokolade (zuckerfrei) | Sugar-free chocolate | Chocolate sin azúcar ; 480 ; 8 ; Stück=5 | Tafel=100 ; N:37/50/6/9/0.2
Nutella (Portion) | Nutella (portion) | Nutella (porción) ; 540 ; 6 ; Portion=15 | Glas=450 ; N:31/57/56/3.5/0.1
Erdnussmus (100 % Erdnüsse) | Peanut butter (100 % peanuts) | Crema de cacahuete 100 % ; 610 ; 26 ; TL=8 | EL=15 ; N:50/12/6/8/0
Mandelmus (weiß) | White almond butter | Crema de almendra blanca ; 630 ; 22 ; EL=15 ; N:55/7/4/10/0
Flavour Drops / Geschmackstropfen | Flavour drops | Gotas de sabor ; 0 ; 0 ; Spritzer=0.5 ; N:0/0/0/0/0
Zero-Sirup | Zero syrup | Sirope zero ; 5 ; 0 ; EL=15 ; N:0/1/0/0/0
Orangen-Sirup Zero (SodaStream) | Orange syrup zero (SodaStream) | Sirope de naranja zero (SodaStream) ; 10 ; 0 ; EL=15 | Schuss=30 ; N:0/2/0/0/0
Gummibärchen (zuckerreduziert) | Reduced-sugar gummies | Gominolas bajas en azúcar ; 240 ; 6 ; Handvoll=30 ; N:0.5/72/20/10/0
Fruchtgummi (vegan) | Vegan fruit gums | Gominolas veganas ; 340 ; 0.5 ; Handvoll=30 ; N:0.1/82/50/0/0.1
Lebkuchen (Herzen) | Gingerbread hearts | Corazones de pan de jengibre ; 390 ; 5 ; Stück=25 ; N:3/82/45/2/0.2
Marzipankartoffeln | Marzipan potatoes | Patatas de mazapán ; 470 ; 8 ; Stück=6 ; N:21/57/50/4/0.1
Mannerschnitten | Manner wafers | Barquillos Manner ; 510 ; 6 ; Stück=8 | Packung=75 ; N:28/62/35/2/0.2
Manner Mignon | Manner Mignon | Manner Mignon ; 530 ; 6 ; Stück=6 ; N:30/62/40/2/0.2
Mozartkugel (Reber) | Mozartkugel (Reber) | Bombón Mozart (Reber) ; 500 ; 5 ; Stück=17 ; N:27/56/52/2/0.1
Milka Herzen | Milka hearts | Corazones Milka ; 560 ; 6 ; Stück=8 ; N:35/54/53/1/0.3
Haribo Goldbären (Minibeutel) | Haribo gold bears (mini bag) | Haribo ositos (bolsita) ; 340 ; 7 ; Minibeutel=10 ; N:0.5/77/46/0/0
Kekse (Butterkeks, Stück) | Butter biscuit (piece) | Galleta de mantequilla ; 450 ; 7 ; Stück=5 ; N:15/72/24/2.5/0.8
Schoko-Cookies (Packung) | Chocolate chip cookies (pack) | Galletas con pepitas de chocolate ; 490 ; 6 ; Stück=10 ; N:24/64/36/3/0.6
Gefüllte Kekse (Schoko) | Chocolate sandwich cookies | Galletas rellenas de chocolate ; 480 ; 5 ; Stück=11 ; N:22/67/38/2.5/0.6
Waffelröllchen | Wafer rolls | Barquillos ; 470 ; 5 ; Stück=5 ; N:22/64/42/1.5/0.2
Eis (Vanille, Kugel) | Vanilla ice cream (scoop) | Helado de vainilla (bola) ; 200 ; 3.5 ; Kugel=60 ; N:11/23/21/0/0.2
Eis (Schoko, Kugel) | Chocolate ice cream (scoop) | Helado de chocolate (bola) ; 215 ; 4 ; Kugel=60 ; N:11/25/22/1/0.2
Eis (Erdbeer, Kugel) | Strawberry ice cream (scoop) | Helado de fresa (bola) ; 180 ; 3 ; Kugel=60 ; N:8/26/23/0.5/0.1
Eiscreme (Protein) | Protein ice cream | Helado proteico ; 90 ; 7 ; Becher=473 | Portion=100 ; N:3/10/3/3/0.2
Lindt Lindor Kugel Milch | Lindt Lindor milk truffle | Lindt Lindor con leche ; 620 ; 5 ; Kugel=12.5 ; N:47/43/41/2/0.2
Lindt Lindor Kugel Zartbitter | Lindt Lindor dark truffle | Lindt Lindor negro ; 610 ; 5 ; Kugel=12.5 ; N:46/38/32/5/0.1
Lindt Excellence Meersalz | Lindt Excellence sea salt | Lindt Excellence sal marina ; 570 ; 7 ; Stück=10 | Tafel=100 ; N:37/43/35/8/0.5
Ritter Sport Alpenmilch | Ritter Sport alpine milk | Ritter Sport leche alpina ; 550 ; 8 ; Tafel=100 | Stück=6 ; N:34/52/50/2/0.2
Ritter Sport Haselnuss | Ritter Sport hazelnut | Ritter Sport avellana ; 560 ; 8 ; Tafel=100 | Stück=6 ; N:36/50/46/3/0.2
Ritter Sport Kakao-Klasse 74 % | Ritter Sport 74 % cocoa | Ritter Sport 74 % cacao ; 580 ; 10 ; Tafel=100 | Stück=6 ; N:45/28/22/12/0
Ritter Sport Pfefferminz | Ritter Sport peppermint | Ritter Sport menta ; 490 ; 4 ; Tafel=100 | Stück=6 ; N:23/64/60/2/0.1
Ritter Sport Erdbeer Joghurt | Ritter Sport strawberry yoghurt | Ritter Sport fresa yogur ; 560 ; 6 ; Tafel=100 | Stück=6 ; N:37/53/50/1/0.3
Ritter Sport Dunkle Voll-Nuss | Ritter Sport dark whole hazelnut | Ritter Sport negro avellanas enteras ; 580 ; 9 ; Tafel=100 | Stück=6 ; N:43/40/35/7/0.1
Milka Oreo White | Milka Oreo white | Milka Oreo blanco ; 560 ; 5 ; Tafel=100 | Stück=5 ; N:34/58/52/1/0.4
Milka Bubbly | Milka Bubbly | Milka Bubbly ; 550 ; 6 ; Tafel=90 | Stück=5 ; N:34/55/55/1.5/0.3
Milka Mmmax Toffee | Milka Mmmax toffee | Milka Mmmax toffee ; 520 ; 5 ; Tafel=300 | Stück=5 ; N:29/60/53/1/0.4
Milka Haselnusscreme | Milka hazelnut | Milka crema de avellana ; 550 ; 6 ; Tafel=100 | Stück=5 ; N:36/51/47/2/0.2
Milka Darkmilk | Milka darkmilk | Milka darkmilk ; 560 ; 8 ; Tafel=85 | Stück=5 ; N:36/50/46/3/0.2
Kinder Country Riegel | Kinder Country bar | Kinder Country ; 560 ; 9 ; Riegel=23.5 ; N:36/51/43/2/0.3
Kinder Happy Hippo Haselnuss | Kinder Happy Hippo hazelnut | Kinder Happy Hippo avellana ; 560 ; 8 ; Stück=20.7 ; N:34/54/44/1/0.3
Kinder Maxi | Kinder Maxi | Kinder Maxi ; 560 ; 9 ; Riegel=21 ; N:35/53/53/0/0.3
Kinder Bueno Dark | Kinder Bueno dark | Kinder Bueno negro ; 570 ; 9 ; Riegel (2er)=43 ; N:38/47/37/4/0.3
Kinder Schokolade (Tafel) | Kinder chocolate (bar) | Chocolate Kinder (tableta) ; 560 ; 9 ; Tafel=100 | Riegel=12.5 ; N:35/53/53/0/0.3
Nutella B-ready | Nutella B-ready | Nutella B-ready ; 530 ; 8 ; Stück=22 ; N:28/60/35/3/0.4
Nutella Biscuits | Nutella Biscuits | Nutella Biscuits ; 520 ; 7 ; Stück=14 ; N:26/62/30/3/0.4
Ferrero Rondnoir | Ferrero Rondnoir | Ferrero Rondnoir ; 550 ; 6 ; Stück=10 ; N:36/52/40/3/0.2
Hanuta Haselnuss | Hanuta hazelnut | Hanuta avellana ; 540 ; 8 ; Stück=22 ; N:34/51/40/2.5/0.3
Raider / Twix Classic | Twix classic | Twix clásico ; 500 ; 5 ; Riegel=25 ; N:24/64/49/1.5/0.4
Mars Protein | Mars protein bar | Mars barrita proteica ; 370 ; 30 ; Riegel=50 ; N:12/39/18/3/0.5
Snickers Protein | Snickers protein bar | Snickers barrita proteica ; 400 ; 34 ; Riegel=47 ; N:14/34/18/4/0.6
Bounty Protein | Bounty protein bar | Bounty barrita proteica ; 380 ; 30 ; Riegel=52 ; N:14/38/18/6/0.4
KitKat Chunky Peanut | KitKat Chunky peanut | KitKat Chunky cacahuete ; 530 ; 9 ; Riegel=42 ; N:31/55/42/3/0.3
KitKat White | KitKat white | KitKat blanco ; 540 ; 6 ; Riegel=41.5 ; N:28/63/55/0.5/0.3
M&M's Crispy | M&M's crispy | M&M's crispy ; 490 ; 5 ; Tüte=36 | Handvoll=25 ; N:22/67/60/1.5/0.3
M&M's Hazelnut | M&M's hazelnut | M&M's avellana ; 530 ; 8 ; Tüte=38 | Handvoll=25 ; N:31/58/50/3/0.2
Mentos Mint | Mentos mint | Mentos menta ; 390 ; 0 ; Stück=2.7 ; N:0.5/96/75/0/0
Haribo Happy Cherries | Haribo Happy Cherries | Haribo cerezas ; 340 ; 6 ; Handvoll=30 ; N:0.5/77/47/0/0
Haribo Frogs | Haribo frogs | Haribo ranas ; 350 ; 4 ; Handvoll=30 ; N:0.5/80/55/0/0.1
Haribo Cola Fläschchen sauer | Haribo sour cola bottles | Haribo botellitas de cola ácidas ; 340 ; 5 ; Handvoll=30 ; N:0.5/79/55/0/0.1
Haribo Kirsch-Cola | Haribo cherry cola | Haribo cola cereza ; 340 ; 6 ; Handvoll=30 ; N:0.5/77/48/0/0
Haribo Dinosaurier | Haribo dinosaurs | Haribo dinosaurios ; 340 ; 6 ; Handvoll=30 ; N:0.5/77/47/0/0
Haribo Pasta Frutta | Haribo Pasta Frutta | Haribo Pasta Frutta ; 350 ; 3 ; Handvoll=30 ; N:0.5/81/60/0/0.1
Haribo Ingwer-Zitrone | Haribo ginger lemon | Haribo jengibre limón ; 340 ; 5 ; Handvoll=30 ; N:0.5/78/48/0/0
Haribo Konfekt | Haribo liquorice allsorts | Haribo regaliz surtido ; 380 ; 3 ; Handvoll=30 ; N:4/80/35/1/0.2
Katjes Fröschli | Katjes Fröschli | Katjes ranitas ; 350 ; 0.5 ; Handvoll=30 ; N:0.1/85/50/0/0.1
Katjes Tappsy | Katjes Tappsy | Katjes Tappsy ; 340 ; 0.5 ; Handvoll=30 ; N:0.1/84/50/0/0.1
Trolli Burger | Trolli burger | Trolli hamburguesa ; 360 ; 3 ; Stück=10 ; N:0.5/84/60/0/0.1
Fizzers | Fizzers | Fizzers ; 380 ; 0 ; Rolle=24 ; N:0/95/80/0/0
Center Shock | Center Shock | Center Shock ; 390 ; 0 ; Stück=4 ; N:0/97/70/0/0
Airheads | Airheads | Airheads ; 380 ; 0 ; Stück=15.6 ; N:2/90/60/0/0.2
Nerds | Nerds | Nerds ; 390 ; 0 ; Packung=47 ; N:0/98/94/0/0
Reese's Peanut Butter Cups | Reese's peanut butter cups | Reese's ; 515 ; 10 ; Stück=21 ; N:31/52/47/3/0.8
Hershey's Milchschokolade | Hershey's milk chocolate | Chocolate con leche Hershey's ; 530 ; 8 ; Riegel=43 ; N:30/59/56/2/0.2
Butterfinger | Butterfinger | Butterfinger ; 450 ; 5 ; Riegel=54 ; N:18/70/47/2/0.6
Twinkies | Twinkies | Twinkies ; 370 ; 3 ; Stück=38 ; N:13/60/38/0.5/0.8
Pop-Tarts | Pop-Tarts | Pop-Tarts ; 400 ; 4 ; Stück=48 ; N:11/70/30/1.5/0.9
Cheetos | Cheetos | Cheetos ; 550 ; 6 ; Handvoll=25 | Tüte=75 ; N:34/52/3/2/1.5
Doritos Cool Americain | Doritos cool american | Doritos cool american ; 500 ; 7 ; Handvoll=25 | Tüte=110 ; N:25/59/4/4.5/1.4
Doritos Chili Cheese | Doritos chilli cheese | Doritos chili queso ; 500 ; 7 ; Handvoll=25 ; N:25/59/4/4.5/1.4
Pringles Texas BBQ | Pringles Texas BBQ | Pringles Texas BBQ ; 520 ; 5 ; Handvoll (10 Chips)=20 ; N:31/53/3/3.5/1.4
Pringles Paprika (Minidose) | Pringles paprika (mini can) | Pringles pimentón (mini) ; 520 ; 5 ; Minidose=40 ; N:32/52/2/3.5/1.4
Lay's Sea Salt & Vinegar | Lay's sea salt & vinegar | Lay's sal marina y vinagre ; 530 ; 6 ; Handvoll=25 ; N:33/52/2/4/1.8
Lay's Max Paprika | Lay's Max paprika | Lay's Max pimentón ; 530 ; 6 ; Handvoll=25 ; N:33/51/2/4.5/1.4
funny-frisch Ofen Chips | funny-frisch oven chips | funny-frisch chips al horno ; 440 ; 6 ; Handvoll=25 ; N:15/75/4/4/1.4
funny-frisch Chio Riffels | Chio ridged crisps | Chio onduladas ; 530 ; 6 ; Handvoll=25 ; N:33/52/1.5/4.5/1.4
Crunchips Western Style | Crunchips western style | Crunchips estilo western ; 530 ; 6 ; Handvoll=25 ; N:33/51/2/4.5/1.4
Ültje Erdnüsse geröstet & gesalzen | Ültje roasted salted peanuts | Cacahuetes Ültje tostados ; 610 ; 25 ; Handvoll=30 ; N:50/12/4/8/1.2
Ültje Pistazien | Ültje pistachios | Pistachos Ültje ; 600 ; 20 ; Handvoll=30 ; N:47/27/8/10/1.2
Kelly's Chips | Kelly's crisps | Patatas Kelly's ; 530 ; 6 ; Handvoll=25 ; N:33/52/1/4.5/1.4
Soletti Salzstangen | Soletti pretzel sticks | Palitos salados Soletti ; 390 ; 11 ; Handvoll=25 ; N:6/74/3/3/4
Clever Snack Mix | Store-brand snack mix | Mezcla de snacks ; 500 ; 10 ; Handvoll=30 ; N:24/56/5/4/1.8
Bifi Original | Bifi original | Bifi original ; 520 ; 23 ; Stück=22.5 ; N:42/5/2/0/4.5
Bifi Roll | Bifi Roll | Bifi Roll ; 450 ; 15 ; Stück=45 ; N:26/32/3/2/2.5
Babybel Original | Babybel original | Babybel original ; 300 ; 22 ; Stück=22 ; N:24/0/0/0/1.7
Leerdammer Snack-Würfel | Leerdammer snack cubes | Dados de Leerdammer ; 360 ; 27 ; Packung=40 ; N:27/0/0/0/1
Rice Krispies Treats | Rice Krispies treats | Rice Krispies treats ; 410 ; 3 ; Stück=22 ; N:11/76/32/0.5/0.5
Kekse Oreo Golden | Oreo golden | Oreo golden ; 480 ; 4 ; Stück=11 ; N:21/70/38/1.5/0.6
Leibniz Keks'n Cream | Leibniz Keks'n Cream | Leibniz Keks'n Cream ; 490 ; 6 ; Stück=19 ; N:23/64/34/2/0.6
Bahlsen Messino | Bahlsen Messino | Bahlsen Messino ; 380 ; 4 ; Stück=12 ; N:9/70/38/1.5/0.3
Bahlsen Ohne Gleichen | Bahlsen Ohne Gleichen | Bahlsen Ohne Gleichen ; 510 ; 6 ; Stück=12 ; N:28/58/38/2/0.3
De Beukelaer Cereal | De Beukelaer cereal biscuits | Galletas de cereales De Beukelaer ; 480 ; 7 ; Stück=10 ; N:22/64/25/5/0.7
Lotus Biscoff Kekse | Lotus Biscoff biscuits | Galletas Lotus Biscoff ; 485 ; 5 ; Stück=7.8 ; N:19/73/38/1.3/0.8
Lambertz Aachener Printen | Lambertz Aachener Printen | Lambertz Aachener Printen ; 380 ; 5 ; Stück=25 ; N:4/80/40/2/0.3
Brandt Markenzwieback Schoko | Brandt chocolate rusks | Biscotes con chocolate Brandt ; 470 ; 8 ; Stück=13 ; N:18/65/28/4/0.5
Manner Original Neapolitaner (Packung) | Manner wafers (pack) | Barquillos Manner (paquete) ; 510 ; 6 ; Packung=75 ; N:28/62/35/2/0.2
Haas Knusper-Müsli Riegel | Muesli bar | Barrita de muesli ; 430 ; 6 ; Riegel=25 ; N:16/65/30/4/0.4
Ehrmann High Protein Riegel | Ehrmann high protein bar | Barrita Ehrmann alta en proteína ; 360 ; 33 ; Riegel=60 ; N:12/32/3/12/0.6
ESN Crispy Protein Bar | ESN crispy protein bar | Barrita ESN crispy ; 370 ; 35 ; Riegel=45 ; N:13/30/2/10/0.5
Barebells Caramel Cashew | Barebells caramel cashew | Barebells caramelo anacardo ; 360 ; 36 ; Riegel=55 ; N:13/27/2/13/0.5
Barebells Cookies & Cream | Barebells cookies & cream | Barebells cookies & cream ; 360 ; 36 ; Riegel=55 ; N:13/27/2/13/0.5
Grenade Carb Killa | Grenade Carb Killa | Grenade Carb Killa ; 360 ; 33 ; Riegel=60 ; N:14/23/2/18/0.6
Oh Yeah! One Bar | Oh Yeah! One bar | Oh Yeah! One ; 360 ; 33 ; Riegel=60 ; N:13/30/3/12/0.6
More Nutrition Protein Bar | More Nutrition protein bar | Barrita More Nutrition ; 360 ; 33 ; Riegel=50 ; N:13/30/3/12/0.6
Got2b Protein Pudding | Protein pudding | Pudin proteico ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Kinder Überraschungsei | Kinder Surprise egg | Huevo Kinder Sorpresa ; 560 ; 8 ; Stück=20 ; N:35/53/53/0/0.3
Kinder Überraschung Maxi (Ei) | Kinder Surprise Maxi egg | Huevo Kinder Sorpresa Maxi ; 560 ; 8 ; Stück=100 ; N:35/53/53/0/0.3
Kinder Schoko-Weihnachtsmann | Kinder chocolate Santa | Papá Noel de chocolate Kinder ; 560 ; 9 ; Stück=55 | Stück (klein)=15 ; N:35/53/53/0/0.3
Kinder Schoko-Osterhase | Kinder chocolate Easter bunny | Conejo de Pascua de chocolate Kinder ; 560 ; 9 ; Stück=55 ; N:35/53/53/0/0.3
Kinder Mix Adventskalender (Türchen) | Kinder advent calendar (door) | Calendario de Adviento Kinder (puerta) ; 550 ; 8 ; Türchen=12 ; N:33/55/50/1/0.3
Kinder Schokolade Adventskalender (Türchen) | Kinder Schokolade advent calendar (door) | Calendario de Adviento Kinder chocolate (puerta) ; 560 ; 9 ; Türchen=6 ; N:35/53/53/0/0.3
Kinder Schokobons | Kinder Schokobons | Kinder Schokobons ; 570 ; 8 ; Stück=6 ; N:37/50/46/1/0.3
Kinder Schokobons White | Kinder Schokobons white | Kinder Schokobons blanco ; 570 ; 8 ; Stück=6 ; N:37/52/48/0.5/0.3
Kinder Milch-Schnitte | Kinder Milch-Schnitte | Kinder Milch-Schnitte ; 420 ; 8 ; Stück=28 ; N:26/39/30/0.5/0.4
Kinder Délice | Kinder Délice | Kinder Délice ; 460 ; 6 ; Stück=39 ; N:25/52/38/1/0.4
Kinder Riegel Weihnachtsedition | Kinder bar Christmas edition | Kinder barrita edición navidad ; 560 ; 9 ; Riegel=21 ; N:35/53/53/0/0.3
Milka Schoko-Weihnachtsmann | Milka chocolate Santa | Papá Noel de chocolate Milka ; 530 ; 6 ; Stück=100 | Stück (klein)=15 ; N:29/59/58/1.5/0.3
Milka Schmunzelhase | Milka chocolate Easter bunny | Conejo de Pascua Milka ; 530 ; 6 ; Stück=100 ; N:29/59/58/1.5/0.3
Milka Kugeln (Christbaumkugeln) | Milka chocolate baubles | Bolas de chocolate Milka ; 540 ; 6 ; Kugel=8 ; N:30/58/56/1.5/0.3
Milka Adventskalender (Türchen) | Milka advent calendar (door) | Calendario de Adviento Milka (puerta) ; 530 ; 6 ; Türchen=8 ; N:29/59/58/1.5/0.3
Milka Zarte Momente | Milka tender moments | Milka momentos tiernos ; 560 ; 6 ; Stück=7 ; N:35/55/50/1.5/0.3
Milka Lebkuchen-Schokolade | Milka gingerbread chocolate | Chocolate de pan de jengibre Milka ; 530 ; 6 ; Tafel=100 | Stück=5 ; N:28/60/55/2/0.3
Milka Naps | Milka Naps | Milka Naps ; 530 ; 6 ; Stück=5 ; N:29/59/58/1.5/0.3
Lindt Teddy | Lindt Teddy | Lindt Teddy ; 550 ; 7 ; Stück=100 | Stück (klein)=10 ; N:31/57/55/2/0.2
Lindt Weihnachtsmann | Lindt chocolate Santa | Papá Noel de chocolate Lindt ; 550 ; 7 ; Stück=70 ; N:31/57/55/2/0.2
Lindt Lindor Adventskalender (Türchen) | Lindt Lindor advent calendar (door) | Calendario de Adviento Lindor (puerta) ; 620 ; 5 ; Türchen=12 ; N:47/43/41/2/0.2
Riegelein Schoko-Weihnachtsmann | Riegelein chocolate Santa | Papá Noel de chocolate Riegelein ; 520 ; 6 ; Stück=50 ; N:29/59/56/1.5/0.2
Schoko-Weihnachtsmann (Hohlfigur, Vollmilch) | Hollow milk chocolate Santa | Papá Noel hueco de chocolate con leche ; 540 ; 7 ; Stück=100 | Stück (klein)=25 ; N:31/57/55/2/0.2
Schoko-Nikolaus Zartbitter | Dark chocolate Santa | Papá Noel de chocolate negro ; 540 ; 7 ; Stück=100 ; N:34/50/45/6/0.1
Schoko-Osterhase (Hohlfigur) | Hollow chocolate Easter bunny | Conejo de Pascua hueco de chocolate ; 540 ; 7 ; Stück=100 ; N:31/57/55/2/0.2
Schokoladen-Adventskalender (Türchen) | Chocolate advent calendar (door) | Calendario de Adviento de chocolate (puerta) ; 540 ; 7 ; Türchen=5 ; N:31/57/55/2/0.2
Ferrero Rocher Adventskalender (Türchen) | Ferrero Rocher advent calendar (door) | Calendario de Adviento Ferrero Rocher (puerta) ; 600 ; 8 ; Türchen=12.5 ; N:43/44/40/3/0.2
Ferrero Küsschen (Stück) | Ferrero Küsschen (piece) | Ferrero Küsschen (unidad) ; 570 ; 9 ; Stück=9 ; N:40/43/40/2.5/0.1
Merci Petits | Merci petits | Merci petits ; 560 ; 7 ; Stück=6 ; N:36/51/49/2/0.2
Merci Finest Selection (Riegel) | Merci finest selection (bar) | Merci finest selection (barrita) ; 560 ; 7 ; Riegel=10 ; N:36/51/49/2/0.2
Mon Chéri (Stück) | Mon Chéri (piece) | Mon Chéri (unidad) ; 450 ; 3 ; Stück=10.5 ; N:16/63/40/1.5/0.1
Rafaello (Stück) | Raffaello (piece) | Raffaello (unidad) ; 620 ; 7 ; Stück=10 ; N:48/39/36/2/0.3
Ferrero Pocket Coffee | Ferrero Pocket Coffee | Ferrero Pocket Coffee ; 460 ; 4 ; Stück=12.5 ; N:22/62/55/2/0.1
Hachez Braune Blätter | Hachez Braune Blätter | Hachez Braune Blätter ; 530 ; 7 ; Stück=2 ; N:31/54/50/5/0.1
Dominostein | Dominostein | Dominostein ; 390 ; 5 ; Stück=14 ; N:10/70/45/2/0.1
Lambertz Dominosteine (Packung) | Lambertz Dominosteine (pack) | Lambertz Dominosteine (paquete) ; 390 ; 5 ; Packung=250 ; N:10/70/45/2/0.1
Lambertz Lebkuchen Herzen Sterne Brezeln | Lambertz gingerbread hearts, stars & pretzels | Lambertz corazones, estrellas y lazos de jengibre ; 390 ; 5 ; Stück=10 ; N:3/82/45/2/0.2
Aachener Printen mit Schokolade | Aachener Printen with chocolate | Aachener Printen con chocolate ; 420 ; 5 ; Stück=25 ; N:9/74/42/2.5/0.3
Vanillekipferl (gekauft) | Vanilla crescents (bought) | Medialunas de vainilla (compradas) ; 530 ; 6 ; Stück=8 ; N:32/54/22/3/0.1
Butterspritzgebäck | Butter spritz cookies | Galletas de mantequilla ; 500 ; 6 ; Stück=8 ; N:27/59/24/2/0.3
Spitzbuben | Spitzbuben (jam cookies) | Spitzbuben (galletas con mermelada) ; 460 ; 5 ; Stück=12 ; N:20/66/35/2/0.2
Spekulatius (Stück) | Speculoos (piece) | Speculoos (unidad) ; 470 ; 6 ; Stück=8 ; N:20/67/33/2/0.7
Christstollen | Christmas stollen | Stollen navideño ; 400 ; 6 ; Scheibe=50 ; N:18/52/30/3/0.4
Quarkstollen | Quark stollen | Stollen de requesón ; 350 ; 7 ; Scheibe=50 ; N:14/48/22/2.5/0.4
Marzipanbrot mit Schokolade | Marzipan bar with chocolate | Barrita de mazapán con chocolate ; 470 ; 7 ; Riegel=40 ; N:23/56/48/4/0.1
Niederegger Marzipan Klassiker | Niederegger marzipan classic | Mazapán Niederegger clásico ; 480 ; 8 ; Riegel=12.5 ; N:22/55/50/4/0.1
Schoko-Nüsse gemischt | Chocolate-coated nuts | Frutos secos con chocolate ; 560 ; 10 ; Handvoll=30 ; N:36/45/40/5/0.1
Schokoladenkugeln (Christbaumschmuck) | Chocolate tree ornaments | Adornos de chocolate para el árbol ; 540 ; 6 ; Stück=10 ; N:31/57/55/2/0.2
Nougat-Pralinen | Nougat pralines | Bombones de turrón ; 560 ; 6 ; Stück=12 ; N:34/55/50/2/0.1
Weihnachtsplätzchen gemischt | Mixed Christmas cookies | Galletas navideñas variadas ; 470 ; 6 ; Stück=10 ; N:24/62/30/2/0.4
Bratapfel-Schokolade | Baked apple chocolate | Chocolate de manzana asada ; 530 ; 6 ; Stück=5 ; N:29/60/57/2/0.2
Kinder Happy Hippo Kakao | Kinder Happy Hippo cocoa | Kinder Happy Hippo cacao ; 560 ; 8 ; Stück=20.7 ; N:36/52/42/1/0.3
Nutella (Glas) | Nutella (jar) | Nutella (tarro) ; 540 ; 6 ; TL=10 | EL=20 ; N:31/57/56/3.5/0.1
Hanuta Weihnachtsedition | Hanuta Christmas edition | Hanuta edición navideña ; 540 ; 8 ; Stück=22 ; N:34/51/40/2.5/0.3
Mikado Milchschokolade | Mikado milk chocolate | Mikado chocolate con leche ; 500 ; 7.5 ; Stäbchen=1.3 | Packung=75 ; N:22/65/33/3/0.4
Mikado Zartbitter | Mikado dark chocolate | Mikado chocolate negro ; 495 ; 7.5 ; Stäbchen=1.3 | Packung=75 ; N:21/64/30/5/0.4
Mikado White | Mikado white chocolate | Mikado chocolate blanco ; 505 ; 7 ; Stäbchen=1.3 | Packung=75 ; N:22/67/38/1.5/0.4
Mikado King Choco | Mikado King choco | Mikado King choco ; 505 ; 7.5 ; Stäbchen=4 | Packung=51 ; N:25/62/38/3/0.3
Pocky Matcha | Pocky matcha | Pocky matcha ; 500 ; 6.5 ; Stäbchen=1.2 | Packung=33 ; N:24/64/30/2/0.4
Pejoy (gefüllte Stäbchen) | Pejoy filled sticks | Pejoy palitos rellenos ; 500 ; 7 ; Packung=37 ; N:24/63/33/2/0.4
KitKat Matcha (Japan) | KitKat matcha (Japan) | KitKat matcha (Japón) ; 540 ; 7 ; Riegel=11.6 ; N:29/63/50/1/0.2
KitKat Erdbeer (Japan) | KitKat strawberry (Japan) | KitKat fresa (Japón) ; 535 ; 6 ; Riegel=11.6 ; N:28/64/52/0.5/0.2
KitKat Dark | KitKat dark | KitKat negro ; 515 ; 6.5 ; Riegel=41.5 ; N:27/58/42/5/0.1
KitKat Pop Choc | KitKat Pop Choc | KitKat Pop Choc ; 525 ; 6.5 ; Beutel=40 ; N:27/63/48/2/0.2
KitKat Chunky White | KitKat Chunky white | KitKat Chunky blanco ; 540 ; 6 ; Riegel=40 ; N:28/63/55/0.5/0.3
KitKat Chunky Caramel | KitKat Chunky caramel | KitKat Chunky caramelo ; 510 ; 5.5 ; Riegel=43.5 ; N:25/64/48/1/0.4
KitKat Senses | KitKat Senses | KitKat Senses ; 545 ; 6 ; Stück=12 ; N:31/59/46/2/0.2
KitKat Cookie Dough | KitKat cookie dough | KitKat cookie dough ; 525 ; 6 ; Riegel=41.5 ; N:27/63/48/1.5/0.3
KitKat Vegan | KitKat vegan | KitKat vegano ; 520 ; 5 ; Riegel=41.5 ; N:27/63/44/2.5/0.2
Seetangchips (Nori-Snack) | Seaweed snack (nori) | Snack de algas (nori) ; 520 ; 20 ; Packung=5 | Blatt=0.5 ; N:35/40/10/5/3
Seetangchips Wasabi | Seaweed snack wasabi | Snack de algas wasabi ; 520 ; 18 ; Packung=5 ; N:35/42/12/5/3.5
Seetangchips Teriyaki | Seaweed snack teriyaki | Snack de algas teriyaki ; 510 ; 17 ; Packung=5 ; N:33/44/15/5/3.5
Tao Kae Noi Crispy Seaweed | Tao Kae Noi crispy seaweed | Tao Kae Noi algas crujientes ; 520 ; 22 ; Packung=32 ; N:35/38/8/6/3
Seetang-Reiscracker (Senbei) | Rice crackers with seaweed (senbei) | Galletas de arroz con alga (senbei) ; 390 ; 7 ; Stück=4 | Packung=100 ; N:3/82/5/1/2
Reiscracker-Mix (japanisch) | Japanese rice cracker mix | Mezcla de galletas de arroz japonesas ; 410 ; 9 ; Handvoll=25 | Packung=100 ; N:6/80/8/2/2.2
Shrimp Chips (Calbee) | Calbee shrimp chips | Calbee chips de gamba ; 510 ; 6 ; Packung=40 ; N:27/63/4/1/1.6
Honig-Butter-Chips (Korea) | Honey butter chips (Korea) | Patatas mantequilla y miel (Corea) ; 555 ; 5 ; Packung=60 ; N:34/59/10/3/0.8
Choco Pie (Orion) | Choco Pie (Orion) | Choco Pie (Orion) ; 430 ; 4.5 ; Stück=28 ; N:17/63/38/1.5/0.5
Melonpan | Melon pan | Melon pan ; 370 ; 7.5 ; Stück=90 ; N:11/58/20/2/0.6
Hi-Chew | Hi-Chew | Hi-Chew ; 400 ; 0.5 ; Stück=5 | Packung=50 ; N:7/86/60/0/0.1
Milkita (Milchbonbons) | Milkita milk candy | Caramelos de leche Milkita ; 400 ; 8 ; Stück=3.5 ; N:10/70/60/0/0.3
White Rabbit (Milchbonbons) | White Rabbit candy | Caramelos White Rabbit ; 420 ; 5 ; Stück=7 ; N:9/82/65/0/0.2
Lotte Pepero | Lotte Pepero | Lotte Pepero ; 495 ; 7.5 ; Packung=47 ; N:24/63/35/2.5/0.4
Toppo | Toppo | Toppo ; 495 ; 6.5 ; Packung=36 ; N:24/64/38/2/0.4
Hanuta Weiß | Hanuta white | Hanuta blanco ; 545 ; 8 ; Stück=22 ; N:34/52/42/1.5/0.3
Duplo White | Duplo white | Duplo blanco ; 555 ; 6 ; Stück=18 ; N:35/53/45/1/0.3
Duplo Mini | Duplo mini | Duplo mini ; 555 ; 5.5 ; Stück=7 ; N:35/53/45/1.5/0.3
Kinder Bueno Coconut | Kinder Bueno coconut | Kinder Bueno coco ; 570 ; 8 ; Riegel=39 ; N:37/50/40/3/0.3
Kinder Pingui Kokos | Kinder Pingui coconut | Kinder Pingui coco ; 430 ; 6 ; Stück=30 ; N:28/40/33/2/0.3
Milka Kuhflecken | Milka Kuhflecken | Milka Kuhflecken ; 535 ; 6.5 ; Tafel=100 | Stück=6 ; N:32/56/54/1/0.3
Milka Daim Riegel | Milka Daim bar | Milka Daim barrita ; 530 ; 5 ; Riegel=37 ; N:30/60/57/1/0.4
Milka Nussini | Milka Nussini | Milka Nussini ; 545 ; 7 ; Riegel=31.5 ; N:32/57/45/2/0.3
Milka Waffelini | Milka Waffelini | Milka Waffelini ; 530 ; 6.5 ; Riegel=31 ; N:29/61/40/2/0.3
Milka Leo | Milka Leo | Milka Leo ; 530 ; 6 ; Riegel=33.3 ; N:27/63/45/2/0.3
Milka Tuc | Milka Tuc | Milka Tuc ; 525 ; 7 ; Tafel=87 ; N:29/59/38/2/0.8
Milka Biscuit | Milka biscuit | Milka galleta ; 515 ; 6.5 ; Tafel=100 ; N:27/63/40/2/0.4
Milka Weiße Schokolade | Milka white chocolate | Milka chocolate blanco ; 550 ; 6 ; Tafel=100 ; N:32/60/60/0/0.3
Ritter Sport Mini Mix (Stück) | Ritter Sport mini (piece) | Ritter Sport mini (unidad) ; 545 ; 7 ; Stück=16.7 ; N:33/53/50/2/0.2
Ritter Sport Vegan Amazing Cashew | Ritter Sport vegan cashew | Ritter Sport vegano anacardo ; 560 ; 7 ; Tafel=100 ; N:37/49/39/4/0.1
Ritter Sport Weiße Voll-Nuss | Ritter Sport white whole hazelnuts | Ritter Sport blanco avellanas ; 575 ; 8.5 ; Tafel=100 ; N:40/45/45/2/0.2
Ritter Sport Butterkeks | Ritter Sport butter biscuit | Ritter Sport galleta ; 540 ; 6.5 ; Tafel=100 ; N:30/60/48/1.5/0.4
Ritter Sport Nuss-Splitter | Ritter Sport nut splinters | Ritter Sport trocitos de avellana ; 560 ; 7.5 ; Tafel=100 ; N:37/48/45/3/0.2
Lindt Excellence 90 % | Lindt Excellence 90 % | Lindt Excellence 90 % ; 590 ; 10 ; Tafel=100 | Stück=10 ; N:55/14/7/14/0
Lindt Excellence Orange | Lindt Excellence orange | Lindt Excellence naranja ; 540 ; 6 ; Tafel=100 ; N:33/48/40/7/0
Lindt Lindor Weiß | Lindt Lindor white | Lindt Lindor blanco ; 645 ; 4 ; Kugel=12.5 ; N:52/40/40/0/0.3
Lindt Lindor Salted Caramel | Lindt Lindor salted caramel | Lindt Lindor caramelo salado ; 620 ; 4.5 ; Kugel=12.5 ; N:48/44/42/1/0.5
Lindt Champs-Élysées (Praline) | Lindt Champs-Élysées praline | Bombón Lindt Champs-Élysées ; 540 ; 6 ; Stück=10 ; N:33/52/48/2/0.1
Lindt Pistachio Tafel | Lindt pistachio bar | Lindt tableta pistacho ; 560 ; 8 ; Tafel=100 ; N:34/50/45/3/0.2
Dubai-Schokolade (Pistazie) | Dubai chocolate (pistachio) | Chocolate de Dubái (pistacho) ; 570 ; 10 ; Tafel=100 | Stück=12 ; N:35/50/40/4/0.3
Kinder Choco Fresh | Kinder Choco fresh | Kinder Choco fresh ; 560 ; 8.5 ; Riegel=20.5 ; N:36/52/48/1/0.3
Kinder Joy Funko | Kinder Joy | Kinder Joy ; 560 ; 8 ; Ei=20 ; N:36/50/46/0.5/0.3
Ferrero Rocher Dark | Ferrero Rocher dark | Ferrero Rocher negro ; 600 ; 7.5 ; Kugel=12.5 ; N:43/42/35/6/0.1
Ferrero Rocher Tafel | Ferrero Rocher bar | Ferrero Rocher tableta ; 590 ; 8 ; Tafel=90 ; N:39/50/44/3/0.2
Nutella Muffin | Nutella muffin | Muffin Nutella ; 450 ; 6 ; Stück=70 ; N:23/54/30/2/0.6
Mars Eis Riegel | Mars ice cream bar | Helado Mars ; 350 ; 4 ; Stück=51 ; N:18/42/38/1/0.3
Snickers Eis Riegel | Snickers ice cream bar | Helado Snickers ; 370 ; 6 ; Stück=53 ; N:22/38/33/1.5/0.4
Twix Eis Riegel | Twix ice cream bar | Helado Twix ; 360 ; 4 ; Stück=40 ; N:19/44/35/1/0.3
Bounty Eis | Bounty ice cream | Helado Bounty ; 345 ; 3.5 ; Stück=39 ; N:22/34/30/2/0.2
Milky Way Magic Stars | Milky Way Magic Stars | Milky Way Magic Stars ; 540 ; 5.5 ; Beutel=33 ; N:31/60/59/1/0.3
Maltesers Teasers | Maltesers Teasers | Maltesers Teasers ; 530 ; 7 ; Riegel=35 ; N:31/55/50/2/0.4
M&M's Caramel | M&M's caramel | M&M's caramelo ; 485 ; 4.5 ; Beutel=36 ; N:21/70/66/1/0.2
M&M's Mint | M&M's mint | M&M's menta ; 490 ; 4.5 ; Beutel=45 ; N:21/69/66/2/0.1
Twix Xtra | Twix Xtra | Twix Xtra ; 495 ; 4.5 ; Packung=75 ; N:24/62/44/2/0.4
Snickers Crisper | Snickers Crisper | Snickers Crisper ; 510 ; 7 ; Riegel=40 ; N:27/56/42/3/0.6
Lion Peanut | Lion peanut | Lion cacahuete ; 500 ; 8 ; Riegel=41 ; N:24/60/40/2/0.5
Lion White | Lion white | Lion blanco ; 495 ; 6 ; Riegel=42 ; N:23/65/48/0.5/0.4
Smarties Riegel | Smarties bar | Smarties tableta ; 530 ; 6 ; Riegel=32 ; N:26/62/54/2/0.3
Aero | Aero | Aero ; 540 ; 7 ; Riegel=36 ; N:31/58/55/2/0.2
Rolo | Rolo | Rolo ; 480 ; 3.5 ; Rolle=52 | Stück=5 ; N:21/69/62/0.5/0.4
Toffifee Weiß | Toffifee white | Toffifee blanco ; 525 ; 6 ; Stück=8.3 ; N:29/61/50/1.5/0.3
Merci Mousse au Chocolat | Merci mousse au chocolat | Merci mousse au chocolat ; 570 ; 6 ; Stück=8 ; N:38/50/45/2/0.2
Schokobons Kokos | Coconut choco bons | Bombones de coco ; 560 ; 6 ; Stück=6 ; N:37/52/46/3/0.2
Ferrero Rafaello Mandel-Kokos | Raffaello almond coconut | Raffaello almendra y coco ; 625 ; 7.5 ; Stück=10 ; N:50/37/35/4/0.2
Ritter Sport Kakao-Mousse | Ritter Sport cocoa mousse | Ritter Sport mousse de cacao ; 560 ; 6 ; Tafel=100 ; N:37/49/46/4/0.1
Lebkuchenherz (Jahrmarkt) | Gingerbread heart (fair) | Corazón de pan de jengibre ; 370 ; 5 ; Stück=100 ; N:3/82/50/1.5/0.2
Russisch Brot | Russian bread biscuits | Galletas Russisch Brot ; 370 ; 7 ; Handvoll=20 | Packung=100 ; N:0.5/85/55/1/0.4
Prinzen Rolle Minis | Prinzen Rolle minis | Prinzen Rolle minis ; 475 ; 6 ; Beutel=40 ; N:20/66/33/3/0.6
Leibniz Pick Up! Black n White | Leibniz Pick Up black & white | Leibniz Pick Up blanco y negro ; 515 ; 6.5 ; Riegel=28 ; N:27/61/36/2/0.6
Leibniz Butterkeks Vollkorn | Leibniz wholegrain butter biscuit | Leibniz galleta integral ; 450 ; 8 ; Stück=8.3 ; N:14/67/22/6/0.8
Bahlsen Hit | Bahlsen Hit | Bahlsen Hit ; 480 ; 5.5 ; Stück=11 ; N:21/68/38/2/0.4
Bahlsen Chokini | Bahlsen Chokini | Bahlsen Chokini ; 525 ; 6 ; Stück=12.5 ; N:30/57/34/2/0.4
Bahlsen Choco Leibniz Zartherb | Choco Leibniz dark | Choco Leibniz negro ; 505 ; 6.5 ; Stück=12.5 ; N:27/57/30/4/0.4
Hanuta Riegel Erdnuss | Hanuta bar peanut | Hanuta barrita cacahuete ; 555 ; 10 ; Riegel=34.5 ; N:35/48/36/3/0.4
Knoppers Black & White | Knoppers black & white | Knoppers blanco y negro ; 545 ; 9 ; Stück=25 ; N:33/51/28/3/0.4
Knoppers Kakao | Knoppers cocoa | Knoppers cacao ; 540 ; 9 ; Stück=25 ; N:32/52/28/3.5/0.4
Balisto Korn-Mix | Balisto grain mix | Balisto cereales ; 490 ; 7 ; Riegel=18.5 ; N:25/58/38/4/0.4
Balisto Joghurt-Beeren | Balisto yoghurt berries | Balisto yogur y frutos rojos ; 485 ; 6 ; Riegel=18.5 ; N:24/61/40/3/0.4
Pickup Choco | Pickup choco | Pickup choco ; 515 ; 7 ; Riegel=28 ; N:25/63/35/3/0.6
Mamba Sauer | Mamba sour | Mamba ácido ; 385 ; 0.3 ; Stück=4.4 ; N:7/85/62/0/0.1
Maoam Bloxx | Maoam Bloxx | Maoam Bloxx ; 395 ; 0.5 ; Stück=4.4 ; N:8/86/62/0/0.1
Maoam Kracher | Maoam Kracher | Maoam Kracher ; 400 ; 0.5 ; Stück=2.5 ; N:8/87/65/0/0.1
Haribo Rainbow Pixel | Haribo rainbow pixel | Haribo rainbow pixel ; 345 ; 6 ; Beutel=160 ; N:0.5/79/50/0/0
Haribo Fruity Bussi | Haribo Fruity Bussi | Haribo Fruity Bussi ; 345 ; 6 ; Beutel=200 ; N:0.5/79/50/0/0
Haribo Saure Goldbären | Haribo sour gold bears | Haribo ositos de oro ácidos ; 350 ; 5.5 ; Beutel=175 ; N:0.5/80/55/0/0.1
Haribo Super Gurken | Haribo super cucumbers | Haribo pepinos ; 345 ; 3 ; Beutel=175 ; N:0.5/81/55/0/0.1
Haribo Schaumzucker (Erdbeer) | Haribo marshmallow strawberries | Haribo nubes fresa ; 350 ; 3.5 ; Beutel=175 ; N:0.5/83/60/0/0.1
Haribo Goldbären Zero | Haribo gold bears sugar-free | Haribo ositos sin azúcar ; 235 ; 4 ; Beutel=100 ; N:0.5/81/2/0/0
Katjes Salzige Heringe | Katjes salty herrings | Katjes arenques salados ; 345 ; 2.5 ; Beutel=200 ; N:0.5/82/40/0/1.2
Katjes Glücksgefühle | Katjes Glücksgefühle | Katjes Glücksgefühle ; 330 ; 0.5 ; Beutel=200 ; N:0.1/80/46/0/0.1
Katjes Peaches | Katjes peaches | Katjes melocotones ; 330 ; 0.1 ; Beutel=200 ; N:0.1/82/50/0/0.1
Katjes Lakritz Katzen | Katjes liquorice cats | Katjes gatitos de regaliz ; 315 ; 3.5 ; Beutel=200 ; N:0.3/75/30/1/0.3
Vivil Bonbons | Vivil sweets | Caramelos Vivil ; 240 ; 0 ; Stück=2 ; N:0/97/0/0/0
Em-eukal Bonbons | Em-eukal drops | Caramelos Em-eukal ; 380 ; 0 ; Stück=3 ; N:0/95/70/0/0
Fritt Kaubonbons | Fritt chewy candy | Caramelos Fritt ; 405 ; 0.4 ; Streifen=17.5 ; N:9/82/62/0/0.1
Hubba Bubba | Hubba Bubba | Hubba Bubba ; 300 ; 0 ; Stück=5 ; N:0/75/55/0/0
Brausepulver (Tütchen) | Sherbet powder | Polvo efervescente ; 380 ; 0 ; Tütchen=5 ; N:0/95/90/0/0
Lutscher (Lolli) | Lollipop | Piruleta ; 390 ; 0 ; Stück=12 ; N:0/97/70/0/0
Zuckerstange (Weihnachten) | Candy cane | Bastón de caramelo ; 395 ; 0 ; Stück=14 ; N:0/98/80/0/0
Liebesperlen | Candy beads | Perlas de azúcar ; 390 ; 0 ; Röhrchen=11 ; N:0/97/95/0/0
Esspapier-Ufos | Flying saucers | Platillos volantes ; 370 ; 1 ; Stück=1.5 ; N:0.5/90/70/0/0.1
Kaubonbons (gemischt) | Chewy candy (mixed) | Caramelos masticables ; 400 ; 0.5 ; Stück=5 ; N:7/85/60/0/0.1
Schokoladen-Rosinen (Zartbitter) | Dark chocolate raisins | Pasas con chocolate negro ; 430 ; 4.5 ; Handvoll=25 ; N:17/62/55/5/0
Schokomandeln | Chocolate almonds | Almendras con chocolate ; 545 ; 12 ; Handvoll=25 ; N:37/38/34/6/0
Schoko-Erdnüsse | Chocolate peanuts | Cacahuetes con chocolate ; 530 ; 13 ; Handvoll=25 ; N:32/44/38/5/0.1
Schokobananen | Chocolate bananas | Plátanos de chocolate ; 385 ; 1.5 ; Stück=11 ; N:6/82/70/1/0.1
Schokoladen-Taler (Goldmünzen) | Chocolate coins | Monedas de chocolate ; 530 ; 7 ; Stück=6 ; N:31/57/55/2/0.2
Schokoladen-Osterhase | Chocolate easter bunny | Conejo de chocolate ; 540 ; 7 ; Stück=100 ; N:31/57/55/2/0.2
Schokoladen-Nikolaus (klein) | Small chocolate Santa | Papá Noel de chocolate pequeño ; 540 ; 7 ; Stück=40 ; N:31/57/55/2/0.2
Nussecke | Nut corner pastry | Nussecke (pastelito de nueces) ; 500 ; 8 ; Stück=80 ; N:30/48/35/4/0.3
Cookie (Bäckerei, Schoko) | Bakery chocolate cookie | Galleta de chocolate de panadería ; 480 ; 5.5 ; Stück=75 ; N:24/62/36/2/0.6
Soft Cookie (American) | Soft cookie (American) | Galleta blanda americana ; 460 ; 5 ; Stück=50 ; N:22/62/34/2/0.7
Donut (Zuckerglasur) | Glazed donut | Donut glaseado ; 420 ; 5 ; Stück=60 ; N:22/50/25/1.5/0.6
Donut (Schoko) | Chocolate donut | Donut de chocolate ; 440 ; 5 ; Stück=70 ; N:25/48/26/2/0.6
Cake Pop | Cake pop | Cake pop ; 420 ; 4 ; Stück=40 ; N:20/56/45/1/0.4
Waffel (Belgisch, mit Zucker) | Belgian waffle with sugar | Gofre belga con azúcar ; 400 ; 6 ; Stück=90 ; N:20/50/24/1.5/0.5
Schokowaffel (Hanuta-Art) | Chocolate wafer | Barquillo de chocolate ; 530 ; 7 ; Stück=20 ; N:32/54/42/2/0.3
Erdnussflips Protein | Protein peanut puffs | Gusanitos de cacahuete proteicos ; 460 ; 30 ; Beutel=50 ; N:18/35/3/5/2
Protein-Mikado-Sticks | Protein choco sticks | Palitos de chocolate proteicos ; 430 ; 25 ; Packung=40 ; N:15/45/15/6/0.4
Popchips | Popchips | Popchips ; 420 ; 5 ; Beutel=23 ; N:13/66/3/4/1.6
Pringles Sour Cream (klein) | Pringles sour cream (small can) | Pringles sour cream (lata pequeña) ; 520 ; 5 ; Dose=40 ; N:32/52/3/3.5/1.4
Linsenchips | Lentil chips | Chips de lenteja ; 450 ; 14 ; Beutel=75 ; N:20/56/3/8/1.5
Kichererbsenchips | Chickpea chips | Chips de garbanzo ; 460 ; 12 ; Beutel=75 ; N:22/54/3/9/1.5
Grünkohlchips | Kale chips | Chips de kale ; 470 ; 12 ; Beutel=40 ; N:28/30/4/12/1.5
Kokoschips (geröstet) | Coconut chips | Chips de coco ; 650 ; 7 ; Handvoll=20 ; N:60/19/10/15/0.1
Mangostreifen (getrocknet) | Dried mango strips | Tiras de mango seco ; 330 ; 2.5 ; Handvoll=30 ; N:1/77/68/5/0.1
Ananas (getrocknet) | Dried pineapple | Piña deshidratada ; 345 ; 2 ; Handvoll=30 ; N:1/85/70/5/0
Datteln mit Schoko | Chocolate-covered dates | Dátiles con chocolate ; 420 ; 4 ; Stück=12 ; N:15/65/60/6/0
Energy Balls (Datteln & Nüsse) | Energy balls (dates & nuts) | Bolitas energéticas ; 420 ; 9 ; Stück=25 ; N:20/50/35/7/0.1
Rice Cake mit Zartbitter | Rice cake with dark chocolate | Tortita de arroz con chocolate negro ; 480 ; 6.5 ; Stück=17 ; N:22/64/26/3/0.2
Puffreis-Schokolade | Puffed rice chocolate | Chocolate con arroz inflado ; 520 ; 6 ; Riegel=30 ; N:30/59/54/1.5/0.2
Marshmallow-Schokokuss (Mini) | Mini chocolate marshmallow | Beso de chocolate mini ; 400 ; 3 ; Stück=10 ; N:17/61/50/1/0.1
Dickmann's Schokoküsse | Dickmann's chocolate marshmallows | Besos de chocolate Dickmann's ; 395 ; 3.5 ; Stück=25 ; N:16/61/52/1/0.1
Kokosriegel (Bounty-Art) | Coconut bar | Barrita de coco ; 480 ; 4 ; Riegel=28.5 ; N:26/59/48/3/0.2
Eiskonfekt | Ice confectionery | Bombones helados ; 560 ; 4 ; Stück=7 ; N:46/40/38/2/0.1
Gelee-Bananen | Jelly bananas | Plátanos de gelatina ; 360 ; 1 ; Stück=10 ; N:0.5/88/65/0/0
Weingummi (Fruchtgummi, sauer) | Sour wine gums | Gominolas ácidas ; 345 ; 5 ; Handvoll=30 ; N:0.5/81/55/0/0.1
Lakritzschnecken | Liquorice wheels | Ruedas de regaliz ; 330 ; 4 ; Stück=17 ; N:0.5/78/35/1/0.2
Salmiakpastillen | Salmiak pastilles | Pastillas de salmiak ; 360 ; 2 ; Stück=1 ; N:0.5/85/35/0.5/4
Erdbeer-Schaumgummi | Strawberry marshmallow sweets | Gominolas de fresa espumosas ; 345 ; 3.5 ; Handvoll=30 ; N:0.5/82/55/0/0
Toblerone Mini | Toblerone mini | Toblerone mini ; 525 ; 5.5 ; Stück=8 ; N:29/60/59/3/0.2
Toblerone Weiß | Toblerone white | Toblerone blanco ; 545 ; 6 ; Riegel=100 ; N:31/61/60/0.5/0.3
Galaxy Caramel | Galaxy caramel | Galaxy caramelo ; 480 ; 4.5 ; Riegel=48 ; N:26/58/55/0.5/0.3
Cadbury Fruit & Nut | Cadbury Fruit & Nut | Cadbury Fruit & Nut ; 500 ; 8 ; Tafel=110 ; N:27/56/54/2/0.1
Cadbury Mini Eggs | Cadbury Mini Eggs | Cadbury Mini Eggs ; 495 ; 4.5 ; Beutel=80 ; N:21/70/67/1/0.2
Reese's Pieces | Reese's Pieces | Reese's Pieces ; 500 ; 12 ; Beutel=43 ; N:24/58/50/3/0.5
Hershey's Kisses | Hershey's Kisses | Hershey's Kisses ; 510 ; 7 ; Stück=4.5 ; N:30/59/54/2/0.2
Oreo Bites (mit Schoko überzogen) | Oreo bites | Oreo bites ; 520 ; 5 ; Beutel=110 ; N:27/61/44/2/0.5
Oreo Golden Creme | Oreo golden creme | Oreo golden ; 475 ; 4.5 ; Stück=11 ; N:20/69/38/1.5/0.6
Biscoff Brotaufstrich Crunchy | Biscoff spread crunchy | Biscoff crema crujiente ; 580 ; 3 ; EL=15 ; N:39/53/35/1/0.6
Nutella Plant-Based | Nutella plant-based | Nutella vegetal ; 540 ; 6 ; EL=15 ; N:31/56/48/4/0.1
Shortbread (Butterkekse, schottisch) | Shortbread (Scottish butter biscuits) | Shortbread (galletas escocesas de mantequilla) ; 520 ; 6 ; Stück=18 | Packung=150 ; N:28/61/20/2/0.6
Walkers Shortbread Fingers | Walkers shortbread fingers | Walkers shortbread fingers ; 525 ; 5.5 ; Stück=20 | Packung=150 ; N:29/61/18/2/0.6
Walkers Shortbread Rounds | Walkers shortbread rounds | Walkers shortbread redondas ; 525 ; 5.5 ; Stück=13 ; N:29/61/18/2/0.6
Walkers Shortbread Chocolate Chip | Walkers shortbread chocolate chip | Walkers shortbread con chocolate ; 520 ; 5.5 ; Stück=13 ; N:27/62/22/2/0.6
Millionaire's Shortbread (Karamell-Schnitte) | Millionaire's shortbread | Millionaire's shortbread ; 500 ; 4.5 ; Stück=50 ; N:28/58/40/1.5/0.5
Schaumkuss / Schokokuss | Chocolate-coated marshmallow | Beso de chocolate (merengue) ; 390 ; 3 ; Stück=20 ; N:17/60/52/1/0.1
Super Dickmann's Schokoküsse | Super Dickmann's chocolate marshmallows | Super Dickmann's besos de chocolate ; 395 ; 3.5 ; Stück=28 ; N:16/61/52/1/0.1
Schaumkuss weiß (weiße Schokolade) | White chocolate marshmallow kiss | Beso de chocolate blanco ; 400 ; 3 ; Stück=20 ; N:18/59/54/0.5/0.1
Schaumkuss-Brötchen (Schaumkuss im Brötchen) | Marshmallow kiss in a bread roll | Panecillo con beso de chocolate ; 300 ; 6 ; Stück=75 ; N:10/46/22/1.5/0.6
Kartoffelchips Paprika | Paprika crisps | Patatas fritas de pimentón ; 530 ; 6 ; Handvoll=25 | Tüte=175 ; N:33/51/2/4.5/1.4
Kartoffelchips gesalzen | Salted crisps | Patatas fritas saladas ; 540 ; 6 ; Handvoll=25 | Tüte=175 ; N:34/52/0.5/4.5/1.4
Kartoffelchips Salt & Vinegar | Salt & vinegar crisps | Patatas fritas sal y vinagre ; 520 ; 6 ; Handvoll=25 | Tüte=175 ; N:31/52/2/4/1.8
Kartoffelchips Sour Cream & Onion | Sour cream & onion crisps | Patatas fritas crema agria y cebolla ; 530 ; 6 ; Handvoll=25 | Tüte=175 ; N:32/52/3/4/1.4
Lay's Oven Baked Paprika | Lay's oven baked paprika | Lay's al horno pimentón ; 440 ; 6 ; Handvoll=25 | Tüte=150 ; N:15/72/5/5/1.4
Funny-frisch Chipsfrisch gesalzen | Funny-frisch Chipsfrisch salted | Funny-frisch Chipsfrisch saladas ; 540 ; 6 ; Handvoll=25 | Tüte=175 ; N:34/52/0.5/4.5/1.4
Funny-frisch Ofen Chips Paprika | Funny-frisch oven chips paprika | Funny-frisch chips al horno pimentón ; 445 ; 7 ; Handvoll=25 | Tüte=125 ; N:14/72/5/5/1.4
Chio Chips Red Paprika | Chio chips red paprika | Chio chips pimentón rojo ; 530 ; 6 ; Handvoll=25 | Tüte=175 ; N:33/51/2/4.5/1.4
Crunchips Paprika | Crunchips paprika | Crunchips pimentón ; 525 ; 6 ; Handvoll=25 | Tüte=175 ; N:32/52/2/4.5/1.4
Kelly's Chips Paprika | Kelly's crisps paprika | Kelly's patatas pimentón ; 530 ; 6 ; Handvoll=25 | Tüte=150 ; N:33/51/2/4.5/1.4
Kelly's Chips Classic gesalzen | Kelly's crisps classic salted | Kelly's patatas clásicas saladas ; 540 ; 6 ; Handvoll=25 | Tüte=150 ; N:34/52/0.5/4.5/1.4
Kettle Chips Sea Salt | Kettle chips sea salt | Kettle chips sal marina ; 505 ; 6.5 ; Handvoll=25 | Tüte=150 ; N:27/59/1/5/1.3
Tyrrells Chips Sea Salt | Tyrrells crisps sea salt | Tyrrells patatas sal marina ; 500 ; 6 ; Handvoll=25 | Tüte=150 ; N:26/59/0.5/5/1.3
Tortilla Chips gesalzen | Salted tortilla chips | Tortilla chips saladas ; 490 ; 7 ; Handvoll=25 | Tüte=200 ; N:24/60/1.5/5/1.2
Tortilla Chips Chili | Chili tortilla chips | Tortilla chips con chile ; 490 ; 7 ; Handvoll=25 | Tüte=200 ; N:24/60/2/5/1.3
Popcorn gesalzen (fertig) | Salted popcorn (ready) | Palomitas saladas ; 470 ; 9 ; Handvoll=15 | Tüte=100 ; N:25/52/1/9/1.6
Popcorn süß (fertig) | Sweet popcorn (ready) | Palomitas dulces ; 440 ; 5 ; Handvoll=15 | Tüte=100 ; N:17/66/30/7/0.2
Popcorn (Mikrowelle, gesalzen) | Microwave popcorn salted | Palomitas microondas saladas ; 480 ; 8 ; Beutel=90 ; N:26/54/1/9/1.6
Erdnussflips (ultrafrisch) | Peanut puffs (Erdnussflips) | Gusanitos de cacahuete ; 520 ; 14 ; Handvoll=20 | Tüte=200 ; N:31/46/3/3/1.5
Pom-Bär Original | Pom-Bär original | Pom-Bär original ; 520 ; 4 ; Handvoll=20 | Tüte=75 ; N:29/60/2/4/1.3
Bugles Nacho Cheese | Bugles nacho cheese | Bugles queso nacho ; 520 ; 5 ; Handvoll=20 | Tüte=95 ; N:28/61/4/2/1.5
Salzbrezeln (Mini) | Mini pretzels | Mini pretzels ; 390 ; 10 ; Handvoll=25 ; N:4.5/74/3/3/4
Cracker (gesalzen, TUC-Art) | Salted crackers | Galletas saladas (crackers) ; 485 ; 7.5 ; Stück=4 ; N:23/62/8/3/2
Nussmischung geröstet & gesalzen | Roasted salted mixed nuts | Frutos secos tostados y salados ; 620 ; 20 ; Handvoll=30 ; N:54/14/4/8/1
Erdnüsse geröstet & gesalzen | Roasted salted peanuts | Cacahuetes tostados y salados ; 610 ; 26 ; Handvoll=30 ; N:50/12/4/8/1.2
Cashewkerne geröstet | Roasted cashews | Anacardos tostados ; 590 ; 18 ; Handvoll=30 ; N:47/27/6/3/0.8
Pistazien geröstet & gesalzen | Roasted salted pistachios | Pistachos tostados y salados ; 590 ; 21 ; Handvoll=30 ; N:47/22/7/10/1.2
Reiswaffeln Schoko (Vollmilch) | Milk chocolate rice cakes | Tortitas de arroz con chocolate con leche ; 480 ; 7 ; Stück=17 ; N:22/64/28/3/0.2
Reiswaffeln Joghurt | Yoghurt rice cakes | Tortitas de arroz con yogur ; 490 ; 6 ; Stück=17 ; N:23/66/34/2/0.2
Maiswaffeln | Corn cakes | Tortitas de maíz ; 385 ; 8 ; Stück=7 ; N:3/78/0.5/6/0.6
Corny Nussvoll | Corny nut | Corny frutos secos ; 480 ; 8 ; Riegel=24 ; N:28/50/28/5/0.3
Corny Banane-Schoko | Corny banana chocolate | Corny plátano y chocolate ; 430 ; 6 ; Riegel=25 ; N:16/65/35/4/0.3
Barebells Proteinriegel Salty Peanut | Barebells protein bar salty peanut | Barebells barrita proteica cacahuete salado ; 360 ; 27 ; Riegel=55 ; N:15/28/2/12/0.8
Barebells Proteinriegel Cookies & Cream | Barebells protein bar cookies & cream | Barebells barrita proteica cookies & cream ; 360 ; 36 ; Riegel=55 ; N:13/27/2/13/0.5
ESN Designer Bar Crunchy | ESN Designer Bar crunchy | ESN Designer Bar crunchy ; 360 ; 35 ; Riegel=45 ; N:13/30/2/10/0.5
Weingummi Cola-Fläschchen | Cola bottle gummies | Gominolas botellas de cola ; 345 ; 6 ; Handvoll=30 ; N:0.5/77/52/0/0
Saure Zungen | Sour gummy strips | Lenguas ácidas ; 350 ; 3 ; Stück=5 ; N:0.5/82/58/0/0.2
Mochi (Matcha) | Matcha mochi | Mochi de matcha ; 250 ; 4 ; Stück=40 ; N:4/50/25/1/0.1
Turkish Delight / Lokum | Turkish delight | Delicia turca (lokum) ; 350 ; 0.5 ; Stück=12 ; N:0.2/87/70/0/0
Halva (Sesam) | Sesame halva | Halva de sésamo ; 520 ; 12 ; Stück=30 ; N:30/52/45/4/0.2
Quest Protein Chips Nacho Cheese | Quest protein chips nacho cheese | Quest chips proteicas queso nacho ; 440 ; 59 ; Tüte=32 ; N:18/10/1/3/2.5
Quest Protein Chips BBQ | Quest protein chips BBQ | Quest chips proteicas barbacoa ; 440 ; 59 ; Tüte=32 ; N:18/10/2/3/2.5
Myprotein Protein Pops Sour Cream | Myprotein protein pops sour cream | Myprotein protein pops crema agria ; 400 ; 40 ; Tüte=30 ; N:12/34/3/5/2.5
Protein-Chips (Soja/Erbse, Paprika) | Protein crisps (soy/pea, paprika) | Chips proteicas (soja/guisante, pimentón) ; 430 ; 40 ; Tüte=40 ; N:14/34/3/6/2.5
Protein-Chips (Eigenmarke Lidl/Aldi) | Protein crisps (store brand) | Chips proteicas (marca blanca) ; 440 ; 35 ; Tüte=50 ; N:16/36/3/6/2.5
Linsen-Chips mit Protein | Lentil protein crisps | Chips de lenteja proteicas ; 440 ; 22 ; Tüte=75 ; N:18/50/3/7/1.5
Protein-Puffs / Protein-Crispies | Protein puffs / crispies | Puffs / crispies proteicos ; 390 ; 60 ; Handvoll=20 | Tüte=100 ; N:3/25/2/3/1.5
Barebells Proteinriegel Caramel Cashew | Barebells protein bar caramel cashew | Barebells barrita proteica caramelo anacardo ; 360 ; 36 ; Riegel=55 ; N:13/27/2/13/0.5
Barebells Proteinriegel Hazelnut Nougat | Barebells protein bar hazelnut nougat | Barebells barrita proteica avellana turrón ; 360 ; 36 ; Riegel=55 ; N:13/27/2/13/0.5
Barebells Proteinriegel White Chocolate Almond | Barebells protein bar white choc almond | Barebells barrita proteica chocolate blanco almendra ; 360 ; 36 ; Riegel=55 ; N:14/26/2/12/0.4
Barebells Soft Bar Caramel Choco | Barebells soft bar caramel choco | Barebells soft bar caramelo chocolate ; 370 ; 28 ; Riegel=55 ; N:15/35/10/8/0.5
ESN Designer Bar Hazelnut | ESN Designer Bar hazelnut | ESN Designer Bar avellana ; 360 ; 35 ; Riegel=45 ; N:13/30/2/10/0.5
ESN Designer Bar Salty Peanut | ESN Designer Bar salty peanut | ESN Designer Bar cacahuete salado ; 360 ; 35 ; Riegel=45 ; N:14/29/2/10/0.8
ESN Protein Cookie Chocolate Chip | ESN protein cookie chocolate chip | ESN galleta proteica chocolate ; 420 ; 30 ; Stück=60 ; N:18/35/4/10/0.8
Quest Bar Cookies & Cream | Quest bar cookies & cream | Quest barrita cookies & cream ; 350 ; 35 ; Riegel=60 ; N:9/24/1.5/18/0.9
Quest Bar Chocolate Chip Cookie Dough | Quest bar chocolate chip cookie dough | Quest barrita cookie dough ; 350 ; 35 ; Riegel=60 ; N:10/23/1.5/17/0.9
Powerbar Protein Plus 30 % Schoko | Powerbar Protein Plus 30 % chocolate | Powerbar Protein Plus 30 % chocolate ; 370 ; 30 ; Riegel=55 ; N:12/36/22/5/0.5
Snickers Hi Protein | Snickers Hi Protein | Snickers Hi Protein ; 390 ; 35 ; Riegel=55 ; N:14/34/18/4/0.6
Mars Hi Protein | Mars Hi Protein | Mars Hi Protein ; 370 ; 34 ; Riegel=59 ; N:12/39/18/3/0.5
Bounty Hi Protein | Bounty Hi Protein | Bounty Hi Protein ; 390 ; 30 ; Riegel=52 ; N:14/38/18/6/0.4
Twix Protein | Twix protein | Twix proteína ; 410 ; 25 ; Riegel=50 ; N:15/45/20/3/0.5
Weider 32 % Protein Bar | Weider 32 % protein bar | Weider barrita 32 % proteína ; 360 ; 32 ; Riegel=60 ; N:12/30/3/10/0.5
Myprotein Layered Protein Bar | Myprotein layered protein bar | Myprotein barrita proteica de capas ; 350 ; 30 ; Riegel=60 ; N:10/33/3/9/0.5
Misfits Vegan Protein Bar | Misfits vegan protein bar | Misfits barrita proteica vegana ; 370 ; 33 ; Riegel=45 ; N:14/28/2/15/0.4
Nature Valley Protein Peanut & Chocolate | Nature Valley protein peanut & chocolate | Nature Valley protein cacahuete y chocolate ; 480 ; 25 ; Riegel=40 ; N:30/33/20/8/0.6
Corny Protein Schoko | Corny protein chocolate | Corny protein chocolate ; 420 ; 30 ; Riegel=45 ; N:13/31/3/12/0.6
Crownfield Proteinriegel (Lidl) | Crownfield protein bar (Lidl) | Crownfield barrita proteica (Lidl) ; 380 ; 30 ; Riegel=45 ; N:13/32/3/10/0.5
Proteinriegel (Eigenmarke dm/Rossmann) | Protein bar (drugstore brand) | Barrita proteica (marca droguería) ; 370 ; 30 ; Riegel=45 ; N:13/32/3/10/0.5
Lenny & Larry's Complete Cookie | Lenny & Larry's Complete Cookie | Lenny & Larry's Complete Cookie ; 400 ; 14 ; Stück=113 ; N:18/50/25/8/0.9
Myprotein Protein Cookie | Myprotein protein cookie | Myprotein galleta proteica ; 420 ; 35 ; Stück=75 ; N:18/30/4/12/0.8
Quest Protein Cookie | Quest protein cookie | Quest galleta proteica ; 420 ; 25 ; Stück=59 ; N:25/30/1/10/1
Protein-Kekse (Eigenmarke) | Protein biscuits (store brand) | Galletas proteicas (marca blanca) ; 430 ; 25 ; Stück=12 ; N:18/40/6/10/0.8
Myprotein Protein Brownie | Myprotein protein brownie | Myprotein brownie proteico ; 380 ; 33 ; Stück=75 ; N:12/30/5/12/0.4
Protein-Muffin (Fertig) | Protein muffin (ready) | Muffin proteico (listo) ; 330 ; 20 ; Stück=60 ; N:12/35/10/5/0.6
Protein-Waffel | Protein wafer | Gofre proteico ; 450 ; 30 ; Stück=40 ; N:20/35/4/6/0.5
Protein-Kuchen (selbst gebacken, mit Whey) | Protein cake (homemade with whey) | Bizcocho proteico (casero con whey) ; 260 ; 18 ; Stück=80 ; N:9/25/10/3/0.4
Protein-Backmischung Brownie (zubereitet) | Protein brownie mix (prepared) | Mezcla brownie proteico (preparado) ; 300 ; 22 ; Stück=60 ; N:11/30/10/5/0.4
Protein-Pancakes (Mix, zubereitet) | Protein pancakes (mix, prepared) | Tortitas proteicas (mezcla, preparadas) ; 190 ; 18 ; Stück=50 ; N:4/22/5/2/0.6
Protein-Eis Vanille | Protein ice cream vanilla | Helado proteico vainilla ; 110 ; 9 ; Becher=500 | Kugel=60 ; N:3/13/6/3/0.2
Protein-Eis Schoko | Protein ice cream chocolate | Helado proteico chocolate ; 115 ; 9 ; Becher=500 | Kugel=60 ; N:3.5/13/6/3/0.2
Protein-Fruchtgummi | Protein gummies | Gominolas proteicas ; 320 ; 30 ; Tüte=50 ; N:0.5/30/3/30/0.1

@Getränke | Drinks | Bebidas ; 🥤
Coca-Cola | Coca-Cola | Coca-Cola ; 42 ; 0 ; Glas=250 | Dose=330 | Flasche=500 ; N:0/10.6/10.6/0/0
Coca-Cola Zero / Light | Coca-Cola Zero / Diet | Coca-Cola Zero / Light ; 0.3 ; 0 ; Glas=250 | Dose=330 | Flasche=500 ; N:0/0/0/0/0
Fanta | Fanta | Fanta ; 38 ; 0 ; Glas=250 | Dose=330 | Flasche=500 ; N:0/9/9/0/0
Sprite | Sprite | Sprite ; 37 ; 0 ; Glas=250 | Dose=330 | Flasche=500 ; N:0/9/9/0/0
Limonade | Lemonade / soda | Refresco ; 38 ; 0 ; Glas=250 | Dose=330 ; N:0/9.5/9.5/0/0
Eistee (Lipton) | Iced tea (Lipton) | Té helado (Lipton) ; 28 ; 0 ; Glas=250 | Flasche=500 ; N:0/7/7/0/0
Capri-Sun | Capri-Sun | Capri-Sun ; 40 ; 0 ; Beutel=200 ; N:0/10/9.5/0/0
Apfelsaft | Apple juice | Zumo de manzana ; 46 ; 0 ; Glas=200 ; N:0.1/11/10/0.2/0
Apfelschorle | Apple spritzer | Zumo de manzana con gas ; 24 ; 0 ; Glas=300 | Flasche=500 ; N:0/6/5.5/0/0
Orangensaft | Orange juice | Zumo de naranja ; 45 ; 0.7 ; Glas=200 ; N:0.2/9/8.5/0.2/0
Multivitaminsaft | Multivitamin juice | Zumo multivitamínico ; 50 ; 0.4 ; Glas=200 ; N:0.1/12/11/0.2/0
Red Bull | Red Bull | Red Bull ; 46 ; 0 ; Dose=250 ; N:0/11/11/0/0.1
Red Bull Sugarfree | Red Bull Sugarfree | Red Bull Sugarfree ; 3 ; 0 ; Dose=250 ; N:0/0/0/0/0.1
Monster Energy | Monster Energy | Monster Energy ; 47 ; 0 ; Dose=500 ; N:0/12/11/0/0.2
Monster Ultra (zuckerfrei) | Monster Ultra (sugar-free) | Monster Ultra (sin azúcar) ; 2 ; 0 ; Dose=500 ; N:0/0.9/0/0/0.2
Bier (Pils) | Beer (lager) | Cerveza ; 42 ; 0.5 ; kleine Flasche=330 | Flasche=500 | Caña=200 ; N:0/3/0.2/0/0
Weißbier | Wheat beer | Cerveza de trigo ; 45 ; 0.5 ; Glas=500 ; N:0/3.5/0.3/0/0
Radler | Shandy | Clara (cerveza con limón) ; 35 ; 0.3 ; Flasche=500 ; N:0/6/5/0/0
Alkoholfreies Bier | Alcohol-free beer | Cerveza sin alcohol ; 25 ; 0.4 ; Flasche=500 ; N:0/5/2.5/0/0
Rotwein | Red wine | Vino tinto ; 85 ; 0 ; Glas=200 | kleines Glas=100 ; N:0/2.6/0.6/0/0
Weißwein | White wine | Vino blanco ; 80 ; 0 ; Glas=200 | kleines Glas=100 ; N:0/2.5/1/0/0
Sekt / Prosecco | Sparkling wine / prosecco | Cava / prosecco ; 80 ; 0 ; Glas=100 ; N:0/2/1.5/0/0
Sangria | Sangria | Sangría ; 90 ; 0 ; Glas=250 ; N:0/11/10/0/0
Tinto de verano | Tinto de verano | Tinto de verano ; 50 ; 0 ; Glas=300 ; N:0/6/5.5/0/0
Aperol Spritz | Aperol Spritz | Aperol Spritz ; 90 ; 0 ; Glas=250 ; N:0/9/8/0/0
Gin Tonic | Gin & tonic | Gin-tonic ; 80 ; 0 ; Glas=250 ; N:0/6/6/0/0
Cocktail (Caipirinha, Mojito) | Cocktail (caipirinha, mojito) | Cóctel (caipiriña, mojito) ; 150 ; 0 ; Glas=250 ; N:0/18/17/0/0
Schnaps / Wodka (Shot) | Spirit / vodka (shot) | Chupito ; 230 ; 0 ; Shot (2 cl)=20 ; N:0/0/0/0/0
Kaffee schwarz | Black coffee | Café solo ; 2 ; 0.1 ; Tasse=150 | Becher=250 ; N:0/0.3/0/0/0
Espresso | Espresso | Espresso ; 2 ; 0.1 ; Tasse=30 ; N:0.2/0/0/0/0
Cappuccino | Cappuccino | Capuchino ; 40 ; 2 ; Tasse=200 ; N:1.8/3.5/3.5/0/0.1
Latte Macchiato | Latte macchiato | Latte macchiato ; 50 ; 2.5 ; Glas=300 ; N:2/4.5/4.5/0/0.1
Café con leche | Café con leche | Café con leche ; 45 ; 2.2 ; Tasse=200 ; N:2/4/4/0/0.1
Milchkaffee | Milky coffee | Café con leche grande ; 45 ; 2.2 ; Tasse=250 ; N:2/4/4/0/0.1
Caramel Macchiato (Starbucks) | Caramel macchiato (Starbucks) | Caramel macchiato (Starbucks) ; 70 ; 2.5 ; Tall=350 | Grande=470 ; N:2/10/9.5/0/0.1
Kakao mit Milch | Hot chocolate | Cacao con leche ; 75 ; 3.4 ; Tasse=250 ; N:2.5/10/9.5/0.5/0.1
Chai Latte | Chai latte | Chai latte ; 60 ; 2 ; Becher=300 ; N:1.5/9/8.5/0/0.1
Frappuccino / Eiskaffee | Frappuccino / iced coffee | Frappuccino / café helado ; 70 ; 1.5 ; Becher=400 ; N:2/11/10/0/0.1
Tee (ungesüßt) | Tea (unsweetened) | Té (sin azúcar) ; 1 ; 0 ; Tasse=250 ; N:0/0.2/0/0/0
Proteinshake mit Milch | Protein shake with milk | Batido de proteínas con leche ; 80 ; 9 ; Shaker=350 ; N:1.5/5/5/0/0.2
Yfood Trinkmahlzeit | Yfood meal drink | Bebida Yfood ; 100 ; 6 ; Flasche=500 ; N:4/10/5/1/0.3
Fuze Tea | Fuze Tea | Fuze Tea ; 19 ; 0 ; Flasche=400 ; N:0/4.5/4.5/0/0
Aquarius | Aquarius | Aquarius ; 24 ; 0 ; Flasche=500 | Dose=330 ; N:0/6/6/0/0.1
Fritz-Kola | Fritz-Kola | Fritz-Kola ; 43 ; 0 ; Flasche=330 ; N:0/10.5/10.5/0/0
Club-Mate | Club-Mate | Club-Mate ; 20 ; 0 ; Flasche=500 ; N:0/5/5/0/0
Paulaner Spezi | Paulaner Spezi | Paulaner Spezi ; 42 ; 0 ; Flasche=500 ; N:0/10.5/10.5/0/0
ColaCao mit Milch | ColaCao with milk | ColaCao con leche ; 80 ; 3.5 ; Tasse=250 ; N:2/13/12/0.5/0.1
Wasser | Water | Agua ; 0 ; 0 ; Glas=250 | Flasche=500 ; N:0/0/0/0/0
Mineralwasser | Sparkling water | Agua con gas ; 0 ; 0 ; Glas=250 | Flasche=1000 ; N:0/0/0/0/0
Wasser mit Geschmack | Flavoured water | Agua con sabor ; 20 ; 0 ; Flasche=500 ; N:0/5/5/0/0
Pepsi | Pepsi | Pepsi ; 43 ; 0 ; Dose=330 | Flasche=500 ; N:0/11/11/0/0
Pepsi Max | Pepsi Max | Pepsi Max ; 0.4 ; 0 ; Dose=330 | Flasche=500 ; N:0/0/0/0/0
Mezzo Mix | Mezzo Mix | Mezzo Mix ; 40 ; 0 ; Flasche=500 | Glas=250 ; N:0/10/10/0/0
Schwip Schwap | Schwip Schwap | Schwip Schwap ; 40 ; 0 ; Flasche=500 ; N:0/10/10/0/0
Spezi | Spezi | Spezi ; 40 ; 0 ; Flasche=500 | Glas=250 ; N:0/10/10/0/0
Almdudler | Almdudler | Almdudler ; 33 ; 0 ; Flasche=500 ; N:0/8/8/0/0
Bionade | Bionade | Bionade ; 25 ; 0 ; Flasche=330 ; N:0/6/6/0/0
Ginger Ale | Ginger ale | Ginger ale ; 35 ; 0 ; Dose=330 ; N:0/8.5/8.5/0/0
Tonic Water | Tonic water | Tónica ; 35 ; 0 ; Flasche=200 ; N:0/8.5/8.5/0/0
Bitter Lemon | Bitter lemon | Bitter lemon ; 45 ; 0 ; Flasche=200 ; N:0/11/11/0/0
Fanta Zero | Fanta Zero | Fanta Zero ; 3 ; 0 ; Dose=330 | Flasche=500 ; N:0/0.5/0.5/0/0
Sprite Zero | Sprite Zero | Sprite Zero ; 1 ; 0 ; Dose=330 | Flasche=500 ; N:0/0/0/0/0
Coca-Cola Cherry | Coca-Cola Cherry | Coca-Cola Cherry ; 45 ; 0 ; Dose=330 ; N:0/11/11/0/0
Dr Pepper | Dr Pepper | Dr Pepper ; 42 ; 0 ; Dose=330 ; N:0/10.5/10.5/0/0
7Up | 7Up | 7Up ; 42 ; 0 ; Dose=330 ; N:0/10.5/10.5/0/0
Kombucha | Kombucha | Kombucha ; 20 ; 0 ; Flasche=330 ; N:0/4.5/4/0/0
Vitaminwater | Vitaminwater | Vitaminwater ; 20 ; 0 ; Flasche=500 ; N:0/5/5/0/0
Isostar / Iso-Drink | Sports drink | Bebida isotónica ; 25 ; 0 ; Flasche=500 ; N:0/6/5/0/0.1
Gatorade | Gatorade | Gatorade ; 25 ; 0 ; Flasche=500 ; N:0/6/6/0/0.1
Powerade | Powerade | Powerade ; 16 ; 0 ; Flasche=500 ; N:0/4/4/0/0.1
Rockstar Energy | Rockstar Energy | Rockstar Energy ; 47 ; 0 ; Dose=500 ; N:0/11.5/11/0/0.2
Monster Mango Loco | Monster Mango Loco | Monster Mango Loco ; 46 ; 0 ; Dose=500 ; N:0/11/11/0/0.2
Holy Energy (zubereitet) | Holy Energy (prepared) | Holy Energy (preparado) ; 5 ; 0 ; Glas=300 ; N:0/1/0/0/0
true fruits Smoothie | true fruits smoothie | Smoothie true fruits ; 60 ; 0.7 ; Flasche=250 ; N:0.2/13/12/1/0
innocent Smoothie | innocent smoothie | Smoothie innocent ; 55 ; 0.7 ; Flasche=250 ; N:0.2/12/11/1/0
Traubensaft | Grape juice | Zumo de uva ; 70 ; 0.3 ; Glas=200 ; N:0/16/16/0.1/0
Kirschsaft | Cherry juice | Zumo de cereza ; 55 ; 0.5 ; Glas=200 ; N:0.1/13/12/0.1/0
Ananassaft | Pineapple juice | Zumo de piña ; 50 ; 0.3 ; Glas=200 ; N:0.1/12/11/0.1/0
Tomatensaft | Tomato juice | Zumo de tomate ; 18 ; 0.8 ; Glas=200 ; N:0.1/3/3/0.5/0.4
Karottensaft | Carrot juice | Zumo de zanahoria ; 30 ; 0.6 ; Glas=200 ; N:0.1/6/6/0.5/0.1
Mangosaft / -nektar | Mango nectar | Néctar de mango ; 55 ; 0.2 ; Glas=200 ; N:0.1/13/12/0.2/0
Orangensaft (frisch gepresst) | Fresh orange juice | Zumo de naranja natural ; 45 ; 0.7 ; Glas=200 ; N:0.2/9/8.5/0.2/0
Saftschorle (Johannisbeere) | Blackcurrant spritzer | Refresco de grosella ; 25 ; 0 ; Glas=400 ; N:0/6/6/0/0
Holunderblütensirup (verdünnt) | Elderflower cordial (diluted) | Sirope de saúco diluido ; 30 ; 0 ; Glas=250 ; N:0/7.5/7.5/0/0
Sirup (verdünnt) | Fruit syrup (diluted) | Sirope de frutas diluido ; 35 ; 0 ; Glas=250 ; N:0/8.5/8.5/0/0
Eistee (Pfanner) | Iced tea (Pfanner) | Té helado (Pfanner) ; 25 ; 0 ; Glas=250 | Packung=2000 ; N:0/6/6/0/0
Eistee zuckerfrei | Sugar-free iced tea | Té helado sin azúcar ; 2 ; 0 ; Glas=250 ; N:0/0.3/0.3/0/0
Matcha Latte | Matcha latte | Matcha latte ; 55 ; 2.5 ; Becher=300 ; N:2/8/7.5/0.2/0.1
Flat White | Flat white | Flat white ; 60 ; 3.2 ; Tasse=180 ; N:3/4.5/4.5/0/0.1
Americano | Americano | Café americano ; 1 ; 0.1 ; Tasse=250 ; N:0/0.2/0/0/0
Cortado | Cortado | Cortado ; 30 ; 1.6 ; Tasse=60 ; N:1.5/2.5/2.5/0/0.1
Kaffee mit Milch | Coffee with milk | Café con leche (taza) ; 15 ; 0.8 ; Tasse=200 ; N:0.5/1/1/0/0
Kaffee mit Milch & Zucker | Coffee with milk & sugar | Café con leche y azúcar ; 30 ; 0.8 ; Tasse=200 ; N:0.5/5/5/0/0
Latte (Hafermilch) | Oat milk latte | Latte con avena ; 45 ; 0.8 ; Becher=350 ; N:1.5/6.5/3.5/0.6/0.1
Eiskaffee mit Eis & Sahne | Iced coffee with ice cream | Café helado con helado ; 150 ; 3 ; Glas=300 ; N:8/17/16/0/0.1
Cold Brew | Cold brew | Cold brew ; 2 ; 0.2 ; Glas=300 ; N:0/0.3/0/0/0
Starbucks Frappuccino (Flasche) | Starbucks Frappuccino (bottle) | Starbucks Frappuccino (botella) ; 65 ; 3 ; Flasche=250 ; N:1.5/11/10/0/0.1
Emmi Caffè Latte | Emmi Caffè Latte | Emmi Caffè Latte ; 60 ; 3 ; Becher=230 ; N:2/9/9/0/0.1
Kakao (Pulver mit Milch) | Hot chocolate (powder + milk) | Cacao en polvo con leche ; 80 ; 3.4 ; Tasse=250 ; N:2.5/12/11/0.5/0.1
Heiße Schokolade | Hot chocolate | Chocolate caliente ; 95 ; 3.5 ; Tasse=250 ; N:3/14/13/0.5/0.1
Glühwein | Mulled wine | Vino caliente ; 105 ; 0 ; Becher=200 ; N:0/12/11/0/0
Kinderpunsch | Children's punch | Ponche sin alcohol ; 45 ; 0 ; Becher=200 ; N:0/11/10.5/0/0
Eierlikör | Egg liqueur | Licor de huevo ; 280 ; 4 ; Glas (2 cl)=20 ; N:8/25/24/0/0.1
Baileys | Baileys | Baileys ; 330 ; 3 ; Glas (4 cl)=40 ; N:13/25/20/0/0.2
Likör | Liqueur | Licor ; 300 ; 0 ; Glas (2 cl)=20 ; N:0/33/32/0/0
Jägermeister | Jägermeister | Jägermeister ; 250 ; 0 ; Shot (2 cl)=20 ; N:0/11/11/0/0
Ouzo / Raki | Ouzo / raki | Ouzo / raki ; 240 ; 0 ; Shot (2 cl)=20 ; N:0/2/2/0/0
Whisky | Whisky | Whisky ; 250 ; 0 ; Glas (4 cl)=40 ; N:0/0/0/0/0
Rum | Rum | Ron ; 230 ; 0 ; Glas (4 cl)=40 ; N:0/0/0/0/0
Cuba Libre | Cuba libre | Cubata ; 85 ; 0 ; Glas=300 ; N:0/9/9/0/0
Hugo | Hugo spritz | Hugo spritz ; 70 ; 0 ; Glas=250 ; N:0/7/6.5/0/0
Lillet Wild Berry | Lillet wild berry | Lillet wild berry ; 55 ; 0 ; Glas=250 ; N:0/6/5.5/0/0
Weinschorle | Wine spritzer | Vino con gaseosa ; 40 ; 0 ; Glas=250 ; N:0/1.5/0.8/0/0
Rosé | Rosé wine | Vino rosado ; 75 ; 0 ; Glas=200 ; N:0/2/1/0/0
Cider | Cider | Sidra ; 45 ; 0 ; Flasche=330 ; N:0/4.5/4/0/0
Bier (Heineken) | Beer (Heineken) | Cerveza (Heineken) ; 42 ; 0.4 ; Flasche=330 | Dose=500 ; N:0/3/0.2/0/0
Mahou / Estrella | Spanish lager | Cerveza española ; 43 ; 0.4 ; Caña=200 | Tercio=330 ; N:0/3.2/0.2/0/0
Craft Beer (IPA) | IPA craft beer | Cerveza IPA ; 55 ; 0.5 ; Flasche=330 ; N:0/4.5/0.5/0/0
Bier alkoholfrei (Erdinger) | Alcohol-free wheat beer | Cerveza de trigo sin alcohol ; 25 ; 0.4 ; Flasche=500 ; N:0/5.3/2.5/0/0
Radler alkoholfrei | Alcohol-free shandy | Clara sin alcohol ; 25 ; 0.2 ; Flasche=500 ; N:0/6/5.5/0/0
Hard Seltzer | Hard seltzer | Hard seltzer ; 30 ; 0 ; Dose=330 ; N:0/1/1/0/0
Piña Colada | Piña colada | Piña colada ; 180 ; 0.5 ; Glas=250 ; N:5/22/20/0.3/0
Mojito | Mojito | Mojito ; 80 ; 0 ; Glas=250 ; N:0/9/9/0/0
Espresso Martini | Espresso martini | Espresso martini ; 170 ; 0 ; Glas=120 ; N:0/12/11/0/0
Lycheesaft / Litschisaft | Lychee juice | Zumo de lichi ; 55 ; 0.3 ; Glas=200 | Flasche=1000 ; N:0.1/13/12/0.2/0
Litschi-Drink (Asia) | Lychee drink (Asian) | Bebida de lichi ; 50 ; 0 ; Dose=330 ; N:0/12/12/0/0
Guavensaft | Guava juice | Zumo de guayaba ; 55 ; 0.2 ; Glas=200 ; N:0.1/13/12/0.5/0
Maracujasaft | Passion fruit juice | Zumo de maracuyá ; 60 ; 0.4 ; Glas=200 ; N:0.1/14/13/0.2/0
Granatapfelsaft | Pomegranate juice | Zumo de granada ; 60 ; 0.2 ; Glas=200 ; N:0.2/14/13/0.1/0
Cranberrysaft | Cranberry juice | Zumo de arándano rojo ; 50 ; 0 ; Glas=200 ; N:0/12/12/0/0
Pfirsichnektar | Peach nectar | Néctar de melocotón ; 50 ; 0.3 ; Glas=200 ; N:0.1/12/11/0.3/0
Birnensaft | Pear juice | Zumo de pera ; 50 ; 0.2 ; Glas=200 ; N:0.1/12/11/0.3/0
Aprikosennektar | Apricot nectar | Néctar de albaricoque ; 55 ; 0.3 ; Glas=200 ; N:0.1/13/12/0.4/0
Bananennektar | Banana nectar | Néctar de plátano ; 60 ; 0.3 ; Glas=200 ; N:0.1/14/12/0.5/0
Rhabarbersaft | Rhubarb juice | Zumo de ruibarbo ; 40 ; 0.2 ; Glas=200 ; N:0/9/8/0.2/0
Rote-Bete-Saft | Beetroot juice | Zumo de remolacha ; 40 ; 1 ; Glas=200 ; N:0.1/9/8/0.5/0.1
Holundersaft | Elderberry juice | Zumo de saúco ; 40 ; 0.5 ; Glas=200 ; N:0.1/9/8/0.3/0
Sanddornsaft | Sea buckthorn juice | Zumo de espino amarillo ; 50 ; 0.5 ; Shot=40 | Glas=200 ; N:1/10/9/0.3/0
Aroniasaft | Aronia juice | Zumo de aronia ; 45 ; 0.4 ; Glas=200 ; N:0.1/10/8/0.5/0
Grapefruitsaft | Grapefruit juice | Zumo de pomelo ; 40 ; 0.5 ; Glas=200 ; N:0.1/9/8.5/0.1/0
Zitronensaft | Lemon juice | Zumo de limón ; 25 ; 0.4 ; EL=15 | Glas=200 ; N:0.2/6/2.5/0.3/0
Limettensaft | Lime juice | Zumo de lima ; 25 ; 0.4 ; EL=15 ; N:0.1/6/2/0.3/0
Apfel-Kirsch-Saft | Apple-cherry juice | Zumo de manzana y cereza ; 50 ; 0.2 ; Glas=200 ; N:0.1/12/11/0.2/0
Apfel-Mango-Saft | Apple-mango juice | Zumo de manzana y mango ; 50 ; 0.2 ; Glas=200 ; N:0.1/12/11/0.2/0
ACE-Saft | ACE juice | Zumo ACE ; 45 ; 0.3 ; Glas=200 ; N:0.1/10/9.5/0.2/0
Gemüsesaft | Vegetable juice | Zumo de verduras ; 20 ; 0.8 ; Glas=200 ; N:0.1/3.5/3/0.6/0.4
Kokoswasser | Coconut water | Agua de coco ; 20 ; 0.2 ; Glas=250 | Packung=330 ; N:0.2/4/3.5/0.3/0.1
Aloe-Vera-Drink | Aloe vera drink | Bebida de aloe vera ; 35 ; 0 ; Flasche=500 ; N:0/8/8/0/0
Ingwer-Shot | Ginger shot | Shot de jengibre ; 40 ; 0.5 ; Shot=60 ; N:0.2/9/7/0.5/0
Rhabarberschorle | Rhubarb spritzer | Refresco de ruibarbo ; 25 ; 0 ; Flasche=330 ; N:0/6/6/0/0
Maracuja-Schorle | Passion fruit spritzer | Refresco de maracuyá ; 28 ; 0 ; Flasche=500 ; N:0/7/7/0/0
hohes C Orange | hohes C orange | hohes C naranja ; 45 ; 0.7 ; Glas=200 | Flasche=1000 ; N:0.1/9.5/9/0.2/0
hohes C Multivitamin | hohes C multivitamin | hohes C multivitamina ; 50 ; 0.4 ; Glas=200 | Flasche=1000 ; N:0.1/12/11/0.2/0
granini Orange | granini orange | granini naranja ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
granini Pfirsich | granini peach | granini melocotón ; 50 ; 0.3 ; Glas=200 ; N:0.1/12/11/0.3/0
granini Trinkgenuss Rhabarber | granini rhubarb | granini ruibarbo ; 45 ; 0.2 ; Glas=200 ; N:0.1/11/10/0.2/0
Valensina Orange | Valensina orange | Valensina naranja ; 45 ; 0.7 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Rauch Happy Day Orange | Rauch Happy Day orange | Rauch Happy Day naranja ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Rauch Eistee Pfirsich | Rauch iced tea peach | Rauch té helado melocotón ; 28 ; 0 ; Glas=250 | Packung=500 ; N:0/7/7/0/0
Capri-Sun Mystery Drink | Capri-Sun Mystery Drink | Capri-Sun Mystery Drink ; 30 ; 0 ; Beutel=200 ; N:0/7.5/7.5/0/0
Capri-Sun Orange | Capri-Sun orange | Capri-Sun naranja ; 30 ; 0 ; Beutel=200 ; N:0/7.5/7.5/0/0
innocent Orangensaft | innocent orange juice | Zumo innocent de naranja ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
true fruits No. 1 (gelb) | true fruits yellow | true fruits amarillo ; 60 ; 0.6 ; Flasche=250 ; N:0.2/13/12/1/0
Rio d'Oro Apfelsaft | Rio d'Oro apple juice | Zumo de manzana Rio d'Oro ; 45 ; 0.1 ; Glas=200 ; N:0.1/11/10/0.2/0
Lift Apfelschorle | Lift apple spritzer | Lift manzana con gas ; 24 ; 0 ; Flasche=500 ; N:0/6/5.5/0/0
Vio Bio Limo | Vio organic lemonade | Vio limonada ecológica ; 20 ; 0 ; Flasche=500 ; N:0/5/5/0/0
Volvic Juicy | Volvic Juicy | Volvic Juicy ; 20 ; 0 ; Flasche=500 ; N:0/5/5/0/0
Gerolsteiner Naturell | Still mineral water | Agua mineral sin gas ; 0 ; 0 ; Flasche=750 ; N:0/0/0/0/0
Fritz-Limo Orange | Fritz-Limo orange | Fritz-Limo naranja ; 45 ; 0 ; Flasche=330 ; N:0/11/11/0/0
Fritz-Kola zuckerfrei | Fritz-Kola sugar-free | Fritz-Kola sin azúcar ; 1 ; 0 ; Flasche=330 ; N:0/0/0/0/0
Afri Cola | Afri Cola | Afri Cola ; 45 ; 0 ; Flasche=330 ; N:0/11/11/0/0
Sinalco | Sinalco | Sinalco ; 40 ; 0 ; Flasche=500 ; N:0/10/10/0/0
Schweppes Russian Wild Berry | Schweppes wild berry | Schweppes frutos rojos ; 35 ; 0 ; Flasche=500 ; N:0/8.5/8.5/0/0
Club-Mate Granat | Club-Mate pomegranate | Club-Mate granada ; 22 ; 0 ; Flasche=500 ; N:0/5.5/5.5/0/0
Red Bull Red Edition | Red Bull Red Edition | Red Bull Red Edition ; 46 ; 0 ; Dose=250 ; N:0/11/11/0/0.1
Monster Ultra Paradise | Monster Ultra Paradise | Monster Ultra Paradise ; 2 ; 0 ; Dose=500 ; N:0/0.9/0/0/0.2
Celsius Energy | Celsius energy drink | Bebida Celsius ; 1 ; 0 ; Dose=355 ; N:0/0/0/0/0
Lipton Ice Tea Zero | Lipton ice tea zero | Lipton té helado zero ; 1 ; 0 ; Flasche=500 ; N:0/0.2/0/0/0
Fuze Tea Pfirsich | Fuze Tea peach | Fuze Tea melocotón ; 19 ; 0 ; Flasche=400 ; N:0/4.5/4.5/0/0
Nestea Limón | Nestea lemon | Nestea limón ; 19 ; 0 ; Dose=330 ; N:0/4.5/4.5/0/0
Kas Naranja | Kas orange | Kas naranja ; 35 ; 0 ; Dose=330 ; N:0/8.5/8.5/0/0
Kas Limón | Kas lemon | Kas limón ; 35 ; 0 ; Dose=330 ; N:0/8.5/8.5/0/0
Trina Naranja | Trina orange | Trina naranja ; 35 ; 0 ; Dose=330 ; N:0/8.5/8.5/0/0
Aquarius Naranja | Aquarius orange | Aquarius naranja ; 25 ; 0 ; Dose=330 | Flasche=500 ; N:0/6/6/0/0.1
Fanta Limón | Fanta lemon | Fanta limón ; 30 ; 0 ; Dose=330 ; N:0/7/7/0/0
Font Vella | Font Vella water | Agua Font Vella ; 0 ; 0 ; Flasche=500 ; N:0/0/0/0/0
Horchata | Horchata | Horchata ; 70 ; 0.5 ; Glas=250 ; N:2/13/11/0.5/0
Bitter Kas | Bitter Kas | Bitter Kas ; 45 ; 0 ; Flasche=200 ; N:0/11/11/0/0
Zumo Don Simón Naranja | Don Simón orange juice | Zumo Don Simón naranja ; 45 ; 0.6 ; Glas=200 | Packung=1000 ; N:0.2/9.5/9/0.2/0
Pascual Bifrutas | Pascual Bifrutas | Pascual Bifrutas ; 40 ; 0.5 ; Packung=200 ; N:0.2/8/7.5/0.2/0.1
Cola Cao (Pulver mit Milch) | Cola Cao with milk | Cola Cao con leche ; 80 ; 3.5 ; Tasse=250 ; N:2/13/12/0.5/0.1
Ribena | Ribena | Ribena ; 40 ; 0 ; Flasche=500 | Glas (verdünnt)=250 ; N:0/10/10/0/0
Lucozade Energy | Lucozade Energy | Lucozade Energy ; 45 ; 0 ; Flasche=380 ; N:0/11/11/0/0
Irn-Bru | Irn-Bru | Irn-Bru ; 20 ; 0 ; Dose=330 ; N:0/4.7/4.7/0/0
Tango Orange | Tango orange | Tango naranja ; 19 ; 0 ; Dose=330 ; N:0/4.5/4.5/0/0
Arizona Green Tea | Arizona green tea | Arizona té verde ; 27 ; 0 ; Dose=500 ; N:0/7/7/0/0
Starbucks Doubleshot | Starbucks Doubleshot | Starbucks Doubleshot ; 65 ; 3 ; Dose=200 ; N:1.5/10/10/0/0.1
Emmi Caffè Latte Macchiato | Emmi Caffè Latte macchiato | Emmi Caffè Latte macchiato ; 55 ; 3 ; Becher=230 ; N:1.5/8/8/0/0.1
Alpro Barista Hafer | Alpro Barista oat | Alpro Barista avena ; 45 ; 0.5 ; Schuss=30 | Glas=250 ; N:1.5/6.5/3.5/0.8/0.1
Oatly Hafer Drink | Oatly oat drink | Bebida de avena Oatly ; 45 ; 1 ; Glas=250 ; N:1.5/6.7/4/0.8/0.1
Mandeldrink (Alpro, ungesüßt) | Almond drink (Alpro, unsweetened) | Bebida de almendra (Alpro, sin azúcar) ; 13 ; 0.4 ; Glas=250 ; N:1.1/0/0/0.4/0.1
Müllermilch Schoko | Müllermilch chocolate | Müllermilch chocolate ; 65 ; 3.3 ; Flasche=400 ; N:1.5/9/9/0.5/0.1
Müllermilch Banane | Müllermilch banana | Müllermilch plátano ; 65 ; 3.3 ; Flasche=400 ; N:1.5/9.5/9.5/0/0.1
Müllermilch Erdbeere | Müllermilch strawberry | Müllermilch fresa ; 65 ; 3.3 ; Flasche=400 ; N:1.5/9.5/9.5/0/0.1
Protein-Shake (fertig, Milch) | Ready protein shake | Batido de proteínas listo ; 65 ; 8 ; Flasche=330 ; N:0.5/5/4.5/0.3/0.2
Bier (Becks) | Beer (Beck's) | Cerveza (Beck's) ; 42 ; 0.4 ; Flasche=330 ; N:0/3/0.2/0/0
Krombacher Pils | Krombacher pilsner | Krombacher pilsner ; 42 ; 0.4 ; Flasche=500 ; N:0/3/0.2/0/0
Augustiner Hell | Augustiner Helles | Augustiner Helles ; 43 ; 0.4 ; Flasche=500 ; N:0/3.3/0.2/0/0
Corona | Corona | Corona ; 42 ; 0.4 ; Flasche=355 ; N:0/3/0.2/0/0
Rebujito | Rebujito | Rebujito ; 55 ; 0 ; Glas=200 ; N:0/5/4.5/0/0
Cola Zero | Cola Zero | Cola Zero ; 0.3 ; 0 ; Dose=330 | Flasche=500 | Glas=250 ; N:0/0/0/0/0
Wasser mit Zitrone | Water with lemon | Agua con limón ; 2 ; 0 ; Glas=250 ; N:0/0.5/0.3/0/0
SodaStream Sirup Zero (zubereitet) | SodaStream zero syrup (prepared) | SodaStream sirope zero (preparado) ; 2 ; 0 ; Glas=250 ; N:0/0.5/0/0/0
Proteinshake mit Wasser | Protein shake with water | Batido de proteínas con agua ; 40 ; 8 ; Shaker=330 ; N:0.5/1.5/1/0/0.1
Whey (Pulver) | Whey (powder) | Whey (polvo) ; 380 ; 78 ; Messlöffel=30 ; N:6/7/5/1/0.5
ESN Designer Whey | ESN Designer Whey | ESN Designer Whey ; 380 ; 76 ; Messlöffel=30 ; N:6/6/4/1/0.5
Clear Whey (zubereitet) | Clear whey (prepared) | Clear whey (preparado) ; 20 ; 4.5 ; Shaker=500 ; N:0/0.5/0.2/0/0.1
EAA-Drink | EAA drink | Bebida EAA ; 5 ; 1 ; Shaker=500 ; N:0/0.2/0/0/0
BCAA-Drink | BCAA drink | Bebida BCAA ; 4 ; 1 ; Shaker=500 ; N:0/0.2/0/0/0
Pre-Workout (zubereitet) | Pre-workout (prepared) | Pre-entreno (preparado) ; 3 ; 0 ; Shaker=300 ; N:0/0.5/0/0/0.1
Elektrolyt-Drink | Electrolyte drink | Bebida de electrolitos ; 10 ; 0 ; Glas=500 ; N:0/2/1.5/0/0.3
Früchtetee | Fruit tea | Infusión de frutas ; 2 ; 0 ; Tasse=250 ; N:0/0.3/0/0/0
Grüner Tee | Green tea | Té verde ; 1 ; 0 ; Tasse=250 ; N:0/0.2/0/0/0
Melange | Viennese melange | Melange vienés ; 45 ; 2.5 ; Tasse=200 ; N:2.3/3.5/3.5/0/0.1
Eiskaffee (zuckerfrei) | Iced coffee (sugar-free) | Café helado sin azúcar ; 25 ; 1.5 ; Glas=300 ; N:1/2.5/2.5/0/0.1
Almdudler Zero | Almdudler Zero | Almdudler Zero ; 1 ; 0 ; Flasche=500 ; N:0/0.2/0/0/0
Römerquelle Emotion | Römerquelle Emotion | Römerquelle Emotion ; 20 ; 0 ; Flasche=500 ; N:0/5/5/0/0
Red Bull Zero | Red Bull Zero | Red Bull Zero ; 1 ; 0 ; Dose=250 ; N:0/0.2/0/0/0
Spezi Zero | Spezi zero | Spezi zero ; 1 ; 0 ; Flasche=500 ; N:0/0.2/0/0/0
Mezzo Mix Zero | Mezzo Mix Zero | Mezzo Mix Zero ; 1 ; 0 ; Flasche=500 ; N:0/0.2/0/0/0
Eistee Zero (Pfirsich) | Peach iced tea zero | Té helado de melocotón zero ; 1 ; 0 ; Glas=250 ; N:0/0.2/0/0/0
Stiegl Goldbräu | Stiegl Goldbräu | Stiegl Goldbräu ; 43 ; 0.4 ; Flasche=500 ; N:0/3.3/0.2/0/0
Ottakringer Helles | Ottakringer Helles | Ottakringer Helles ; 42 ; 0.4 ; Flasche=500 ; N:0/3.3/0.2/0/0
Gösser Märzen | Gösser Märzen | Gösser Märzen ; 43 ; 0.4 ; Flasche=500 ; N:0/3.3/0.2/0/0
Grüner Veltliner | Grüner Veltliner | Grüner Veltliner ; 75 ; 0 ; Glas=125 | Achtel=125 ; N:0/1/0.5/0/0
Gespritzter (Weißwein mit Soda) | White wine spritzer | Vino blanco con soda ; 40 ; 0 ; Glas=250 ; N:0/1/0.5/0/0
Prosecco | Prosecco | Prosecco ; 75 ; 0 ; Glas=100 ; N:0/1.5/1.5/0/0
Sekt | Sparkling wine | Vino espumoso ; 80 ; 0 ; Glas=100 ; N:0/2/1.5/0/0
Wodka | Vodka | Vodka ; 230 ; 0 ; Shot (2 cl)=20 ; N:0/0/0/0/0
Schnaps (Obstler) | Fruit brandy | Aguardiente de frutas ; 230 ; 0 ; Shot (2 cl)=20 ; N:0/0/0/0/0
Apfelsaft naturtrüb | Cloudy apple juice | Zumo de manzana turbio ; 46 ; 0.1 ; Glas=200 | Flasche=1000 ; N:0.1/11/10/0.2/0
Orangensaft mit Fruchtfleisch | Orange juice with pulp | Zumo de naranja con pulpa ; 45 ; 0.7 ; Glas=200 ; N:0.2/9/8.5/0.3/0
Mandarinensaft | Mandarin juice | Zumo de mandarina ; 45 ; 0.5 ; Glas=200 ; N:0.1/10/9.5/0.2/0
Blutorangensaft | Blood orange juice | Zumo de naranja sanguina ; 48 ; 0.6 ; Glas=200 ; N:0.2/10/9.5/0.2/0
Pink-Grapefruit-Saft | Pink grapefruit juice | Zumo de pomelo rosa ; 40 ; 0.5 ; Glas=200 ; N:0.1/9/8.5/0.1/0
Kiwisaft | Kiwi juice | Zumo de kiwi ; 55 ; 0.5 ; Glas=200 ; N:0.3/12/10/1/0
Wassermelonensaft | Watermelon juice | Zumo de sandía ; 30 ; 0.5 ; Glas=250 ; N:0.1/7/6.5/0.3/0
Melonen-Saft | Melon juice | Zumo de melón ; 35 ; 0.5 ; Glas=250 ; N:0.1/8/7.5/0.3/0
Erdbeersaft / -nektar | Strawberry nectar | Néctar de fresa ; 55 ; 0.3 ; Glas=200 ; N:0.2/13/12/0.5/0
Himbeernektar | Raspberry nectar | Néctar de frambuesa ; 55 ; 0.3 ; Glas=200 ; N:0.2/13/12/0.5/0
Heidelbeersaft | Blueberry juice | Zumo de arándanos ; 50 ; 0.3 ; Glas=200 ; N:0.2/12/11/0.5/0
Brombeersaft | Blackberry juice | Zumo de mora ; 45 ; 0.4 ; Glas=200 ; N:0.2/10/9/0.5/0
Johannisbeernektar (schwarz) | Blackcurrant nectar | Néctar de grosella negra ; 55 ; 0.3 ; Glas=200 ; N:0.1/13/12/0.3/0
Sauerkirschnektar | Sour cherry nectar | Néctar de guinda ; 60 ; 0.4 ; Glas=200 ; N:0.1/14/13/0.2/0
Pflaumensaft | Prune juice | Zumo de ciruela ; 70 ; 0.6 ; Glas=200 ; N:0.1/16/15/1/0
Quittensaft | Quince juice | Zumo de membrillo ; 50 ; 0.2 ; Glas=200 ; N:0.1/12/11/0.3/0
Papayanektar | Papaya nectar | Néctar de papaya ; 55 ; 0.2 ; Glas=200 ; N:0.1/13/12/0.3/0
Guaven-Nektar (Rubicon) | Guava nectar (Rubicon) | Néctar de guayaba (Rubicon) ; 55 ; 0.2 ; Glas=200 ; N:0.1/13/12/0.4/0
Rubicon Mango | Rubicon mango | Rubicon mango ; 55 ; 0.1 ; Dose=330 ; N:0/13/13/0.2/0
Litschi-Nektar | Lychee nectar | Néctar de lichi ; 55 ; 0.2 ; Glas=200 ; N:0.1/13/12/0.2/0
Kokos-Ananas-Saft | Coconut pineapple juice | Zumo de piña y coco ; 55 ; 0.3 ; Glas=200 ; N:0.5/13/12/0.3/0
Multivitamin-Nektar | Multivitamin nectar | Néctar multivitamínico ; 50 ; 0.3 ; Glas=200 ; N:0.1/12/11/0.2/0
Orange-Karotte-Zitrone | Orange carrot lemon juice | Zumo de naranja, zanahoria y limón ; 40 ; 0.5 ; Glas=200 ; N:0.1/9/8.5/0.3/0.1
Gemüsesaft (Tomate-Paprika) | Tomato pepper juice | Zumo de tomate y pimiento ; 20 ; 0.8 ; Glas=200 ; N:0.1/3.5/3/0.6/0.4
Selleriesaft | Celery juice | Zumo de apio ; 15 ; 0.7 ; Glas=250 ; N:0.1/3/2/0.5/0.2
Grüner Smoothie | Green smoothie | Smoothie verde ; 45 ; 1 ; Flasche=250 ; N:0.3/9/7/1.5/0
Beeren-Smoothie | Berry smoothie | Smoothie de frutos rojos ; 55 ; 0.7 ; Flasche=250 ; N:0.2/12/10/1.5/0
Mango-Maracuja-Smoothie | Mango passion fruit smoothie | Smoothie de mango y maracuyá ; 60 ; 0.6 ; Flasche=250 ; N:0.2/13/12/1/0
Protein-Smoothie | Protein smoothie | Smoothie proteico ; 70 ; 6 ; Flasche=330 ; N:1/9/7/0.5/0.1
Albi Orange | Albi orange juice | Zumo de naranja Albi ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Albi Apfel | Albi apple juice | Zumo de manzana Albi ; 45 ; 0.1 ; Glas=200 ; N:0.1/11/10/0.2/0
Pfanner Orange | Pfanner orange juice | Zumo de naranja Pfanner ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Pfanner Eistee Zitrone | Pfanner iced tea lemon | Té helado limón Pfanner ; 25 ; 0 ; Glas=250 ; N:0/6/6/0/0
Rauch Bravo Orange | Rauch Bravo orange | Rauch Bravo naranja ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Rauch Juice Bar Ananas | Rauch Juice Bar pineapple | Rauch Juice Bar piña ; 50 ; 0.3 ; Glas=200 ; N:0.1/12/11/0.1/0
Beckers Bester Apfel | Beckers Bester apple juice | Zumo de manzana Beckers Bester ; 45 ; 0.1 ; Glas=200 ; N:0.1/11/10/0.2/0
Beckers Bester Rote Rübe | Beckers Bester beetroot juice | Zumo de remolacha Beckers Bester ; 40 ; 1 ; Glas=200 ; N:0.1/8/7.5/0.5/0.1
Voelkel Gemüsesaft | Voelkel vegetable juice | Zumo de verduras Voelkel ; 25 ; 1 ; Glas=200 ; N:0.2/4/3.5/0.7/0.4
Amecke Mild & Sanft | Amecke mild orange | Amecke naranja suave ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Dr. Koch's Trink 10 | Dr. Koch's Trink 10 | Dr. Koch's Trink 10 ; 10 ; 0 ; Glas=200 ; N:0/2.5/2.5/0/0
Hohes C Mild | hohes C mild | hohes C suave ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Hohes C Plus Eisen | hohes C plus iron | hohes C con hierro ; 48 ; 0.5 ; Glas=200 ; N:0.1/10.5/10/0.2/0
Granini Kirsche | granini cherry | granini cereza ; 55 ; 0.3 ; Glas=200 ; N:0.1/13/12/0.2/0
Granini Multivitamin | granini multivitamin | granini multivitamina ; 50 ; 0.3 ; Glas=200 ; N:0.1/12/11/0.2/0
Granini Mango | granini mango | granini mango ; 55 ; 0.2 ; Glas=200 ; N:0.1/13/12/0.2/0
Valensina Mild | Valensina mild | Valensina suave ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Innocent Mango Maracuja | innocent mango passion fruit | innocent mango y maracuyá ; 60 ; 0.6 ; Flasche=250 ; N:0.2/13/12/1/0
Innocent Erdbeer Banane | innocent strawberry banana | innocent fresa y plátano ; 55 ; 0.6 ; Flasche=250 ; N:0.2/12/11/1/0
True Fruits Pink | true fruits pink | true fruits rosa ; 55 ; 0.6 ; Flasche=250 ; N:0.2/12/11/1/0
Chiquita Smoothie | Chiquita smoothie | Smoothie Chiquita ; 60 ; 0.6 ; Flasche=250 ; N:0.2/13/12/1/0
Capri-Sun Kirsch-Granatapfel | Capri-Sun cherry pomegranate | Capri-Sun cereza y granada ; 30 ; 0 ; Beutel=200 ; N:0/7.5/7.5/0/0
Capri-Sun Multivitamin | Capri-Sun multivitamin | Capri-Sun multivitamina ; 30 ; 0 ; Beutel=200 ; N:0/7.5/7.5/0/0
Caprisonne Zero | Capri-Sun Zero | Capri-Sun Zero ; 3 ; 0 ; Beutel=200 ; N:0/0.7/0.5/0/0
Punica Orange | Punica orange | Punica naranja ; 40 ; 0.3 ; Glas=200 ; N:0/10/10/0/0
Sunny D | Sunny D | Sunny D ; 45 ; 0 ; Glas=250 ; N:0/11/10/0/0.1
Tropicana Orange | Tropicana orange | Tropicana naranja ; 45 ; 0.7 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Don Simón Melocotón | Don Simón peach | Don Simón melocotón ; 50 ; 0.3 ; Glas=200 ; N:0.1/12/11/0.3/0
Granini Piña | granini pineapple | granini piña ; 50 ; 0.2 ; Glas=200 ; N:0.1/12/11/0.1/0
Zumosol Naranja | Zumosol orange | Zumosol naranja ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Minute Maid Orange | Minute Maid orange | Minute Maid naranja ; 45 ; 0.6 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Oasis Tropical | Oasis tropical | Oasis tropical ; 35 ; 0 ; Flasche=500 ; N:0/8.5/8.5/0/0
Fanta Exotic | Fanta exotic | Fanta exotic ; 30 ; 0 ; Dose=330 ; N:0/7/7/0/0
Fanta Mango | Fanta mango | Fanta mango ; 30 ; 0 ; Dose=330 ; N:0/7/7/0/0
Sprite Lemon Lime Zero | Sprite zero | Sprite zero ; 1 ; 0 ; Dose=330 ; N:0/0/0/0/0
Coca-Cola Vanilla | Coca-Cola vanilla | Coca-Cola vainilla ; 45 ; 0 ; Dose=330 ; N:0/11/11/0/0
Pepsi Zero Lime | Pepsi zero lime | Pepsi zero lima ; 1 ; 0 ; Dose=330 ; N:0/0/0/0/0
Schweppes Ginger Ale | Schweppes ginger ale | Schweppes ginger ale ; 35 ; 0 ; Flasche=200 ; N:0/8.5/8.5/0/0
Thomas Henry Tonic | Thomas Henry tonic | Tónica Thomas Henry ; 35 ; 0 ; Flasche=200 ; N:0/8.5/8.5/0/0
Fever-Tree Tonic | Fever-Tree tonic | Tónica Fever-Tree ; 35 ; 0 ; Flasche=200 ; N:0/8.5/8.5/0/0
ChariTea Mate | ChariTea mate | ChariTea mate ; 20 ; 0 ; Flasche=330 ; N:0/5/5/0/0
Mate-Tee (zubereitet) | Mate tea | Mate ; 2 ; 0 ; Tasse=250 ; N:0/0.3/0.3/0/0
Paulaner Spezi Zero | Paulaner Spezi zero | Paulaner Spezi zero ; 1 ; 0 ; Flasche=500 ; N:0/0/0/0/0
Vöslauer Balance Pfirsich | Vöslauer Balance peach | Vöslauer Balance melocotón ; 12 ; 0 ; Flasche=500 ; N:0/3/3/0/0
Gerolsteiner Apfelschorle | Gerolsteiner apple spritzer | Gerolsteiner manzana con gas ; 25 ; 0 ; Flasche=500 ; N:0/6/5.5/0/0
Bad Liebenwerda Apfel | Flavoured water apple | Agua con sabor a manzana ; 15 ; 0 ; Flasche=500 ; N:0/3.5/3.5/0/0
Monster Energy Pipeline Punch | Monster Pipeline Punch | Monster Pipeline Punch ; 46 ; 0 ; Dose=500 ; N:0/11/11/0/0.2
Monster Energy Zero Ultra | Monster Zero Ultra | Monster Zero Ultra ; 2 ; 0 ; Dose=500 ; N:0/0.9/0/0/0.2
Red Bull White Edition | Red Bull White Edition | Red Bull White Edition ; 45 ; 0 ; Dose=250 ; N:0/11/11/0/0.1
Rockstar Zero | Rockstar zero | Rockstar zero ; 2 ; 0 ; Dose=500 ; N:0/0.5/0/0/0.1
Booster Energy | Booster energy drink | Bebida energética Booster ; 46 ; 0 ; Dose=500 ; N:0/11/11/0/0.1
Effect Energy | Effect energy drink | Bebida energética Effect ; 48 ; 0 ; Dose=330 ; N:0/12/11/0/0.1
Prime Hydration | Prime Hydration | Prime Hydration ; 5 ; 0 ; Flasche=500 ; N:0/1/1/0/0.1
Powerade Zero | Powerade zero | Powerade zero ; 1 ; 0 ; Flasche=500 ; N:0/0/0/0/0
Gatorade Zero | Gatorade zero | Gatorade zero ; 1 ; 0 ; Flasche=500 ; N:0/0/0/0/0
Oatly Haferdrink Schoko | Oatly chocolate oat drink | Bebida de avena con chocolate Oatly ; 60 ; 1 ; Glas=250 ; N:1.5/9.5/7/0.8/0.1
Alpro Soja Vanille | Alpro soy vanilla | Alpro soja vainilla ; 60 ; 3 ; Glas=250 ; N:2/6/5.5/0.5/0.1
Alpro Kokos | Alpro coconut drink | Alpro bebida de coco ; 20 ; 0.1 ; Glas=250 ; N:1/2.5/2/0/0.1
Barista Hafermilch | Barista oat milk | Leche de avena barista ; 60 ; 1 ; Schuss=30 | Glas=250 ; N:3/6.6/3.4/0.8/0.1
Kaffee mit Hafermilch | Coffee with oat milk | Café con leche de avena ; 20 ; 0.3 ; Tasse=200 ; N:0.5/2/1.2/0.2/0
Iced Latte | Iced latte | Latte con hielo ; 45 ; 2.5 ; Glas=350 ; N:2/4/4/0/0.1
Frappé | Frappé | Frappé ; 80 ; 2 ; Glas=300 ; N:3/11/10/0/0.1
Caotina Original (Pulver) | Caotina original (powder) | Caotina original (polvo) ; 400 ; 7 ; TL=5 | EL=15 | Portion=15 ; N:4/85/75/5/0.1
Caotina Noir (Pulver) | Caotina noir (powder) | Caotina noir (polvo) ; 410 ; 9 ; EL=15 | Portion=15 ; N:5/80/70/8/0.1
Caotina mit Milch 1,5 % (Tasse) | Caotina with 1.5% milk (cup) | Caotina con leche 1,5 % (taza) ; 75 ; 3.6 ; Tasse=250 ; N:1.5/12/11/0.5/0.1
Kaba Original (Pulver) | Kaba original (powder) | Kaba original (polvo) ; 380 ; 3 ; EL=15 | Portion=15 ; N:2/85/80/4/0.1
Kaba Fit (Pulver) | Kaba Fit (powder) | Kaba Fit (polvo) ; 330 ; 5 ; EL=15 | Portion=15 ; N:3/67/30/12/0.1
Nesquik (Pulver) | Nesquik (powder) | Nesquik (polvo) ; 375 ; 4 ; EL=14 | Portion=14 ; N:3/80/75/6/0.1
Nesquik weniger Zucker (Pulver) | Nesquik less sugar (powder) | Nesquik menos azúcar (polvo) ; 360 ; 6 ; EL=14 ; N:3/74/60/8/0.1
Nesquik mit Milch 1,5 % (Glas) | Nesquik with 1.5% milk (glass) | Nesquik con leche 1,5 % (vaso) ; 68 ; 3.5 ; Glas=250 ; N:1.6/11/10/0.5/0.1
Ovomaltine (Pulver) | Ovomaltine (powder) | Ovomaltine (polvo) ; 380 ; 9 ; EL=15 | Portion=20 ; N:3/75/50/4/0.4
Ovomaltine Crunchy Cream | Ovomaltine crunchy cream | Ovomaltine crema crujiente ; 530 ; 6 ; TL=10 | EL=20 ; N:32/58/45/2/0.3
Benco (Pulver) | Benco (powder) | Benco (polvo) ; 380 ; 3 ; EL=15 ; N:3/82/78/5/0.1
Suchard Express (Pulver) | Suchard Express (powder) | Suchard Express (polvo) ; 380 ; 4 ; EL=15 ; N:3/82/78/5/0.1
Kakaopulver entölt (ungesüßt) | Unsweetened cocoa powder | Cacao en polvo sin azúcar ; 350 ; 20 ; TL=4 | EL=8 ; N:11/12/1/32/0.1
Trinkschokolade (Pulver, hochwertig) | Drinking chocolate powder | Chocolate a la taza en polvo ; 420 ; 6 ; EL=15 | Portion=25 ; N:12/70/60/7/0.1
Heiße Schokolade mit Milch 1,5 % | Hot chocolate with 1.5% milk | Chocolate caliente con leche 1,5 % ; 80 ; 3.5 ; Tasse=250 ; N:2/12/11/0.5/0.1
Kakao mit Hafermilch | Cocoa with oat milk | Cacao con leche de avena ; 65 ; 1 ; Tasse=250 ; N:1.8/11/8/1/0.1
Kakao-Mix Protein (Pulver) | Protein cocoa mix (powder) | Mezcla de cacao proteica (polvo) ; 370 ; 35 ; EL=15 | Portion=25 ; N:5/35/10/10/0.5
Ovomaltine mit Milch 1,5 % (Tasse) | Ovomaltine with 1.5% milk (cup) | Ovomaltine con leche 1,5 % (taza) ; 75 ; 4 ; Tasse=250 ; N:1.7/12/10/0.3/0.1
Chai Latte Pulver | Chai latte powder | Chai latte en polvo ; 420 ; 3 ; Portion=20 ; N:8/80/65/1/0.4
Cappuccino Pulver (Instant) | Instant cappuccino powder | Capuchino instantáneo en polvo ; 440 ; 8 ; Portion=15 ; N:18/63/40/1/0.6
Nescafé Gold (Pulver) | Nescafé Gold (instant coffee) | Nescafé Gold (café soluble) ; 120 ; 8 ; TL=2 ; N:0.2/22/3/30/0.1
Milchkaffee mit Milch 1,5 % | Café au lait with 1.5% milk | Café con leche 1,5 % ; 25 ; 1.7 ; Tasse=250 ; N:0.8/2.5/2.5/0/0.1
Latte Macchiato mit Milch 1,5 % | Latte macchiato with 1.5% milk | Latte macchiato con leche 1,5 % ; 35 ; 2.6 ; Glas=300 ; N:1/3.5/3.5/0/0.1
Rotwein trocken (Glas) | Dry red wine (glass) | Vino tinto seco (copa) ; 85 ; 0.1 ; Glas (0,2 l)=200 | Glas (0,1 l)=100 | Flasche=750 ; N:0/2.6/0.6/0/0
Rotwein halbtrocken | Medium-dry red wine | Vino tinto semiseco ; 95 ; 0.1 ; Glas (0,2 l)=200 ; N:0/4/2.5/0/0
Rotwein lieblich | Sweet red wine | Vino tinto dulce ; 105 ; 0.1 ; Glas (0,2 l)=200 ; N:0/7/5.5/0/0
Weißwein trocken (Glas) | Dry white wine (glass) | Vino blanco seco (copa) ; 80 ; 0.1 ; Glas (0,2 l)=200 | Glas (0,1 l)=100 | Flasche=750 ; N:0/2.5/1/0/0
Weißwein halbtrocken | Medium-dry white wine | Vino blanco semiseco ; 90 ; 0.1 ; Glas (0,2 l)=200 ; N:0/4/3/0/0
Weißwein lieblich | Sweet white wine | Vino blanco dulce ; 100 ; 0.1 ; Glas (0,2 l)=200 ; N:0/7/6/0/0
Riesling | Riesling | Riesling ; 80 ; 0.1 ; Glas (0,2 l)=200 ; N:0/2.5/1/0/0
Weißweinschorle / G'spritzter | White wine spritzer | Vino blanco con soda ; 40 ; 0 ; Glas (0,25 l)=250 | Glas (0,5 l)=500 ; N:0/1.2/0.5/0/0
Rotweinschorle | Red wine spritzer | Vino tinto con soda ; 42 ; 0 ; Glas (0,25 l)=250 ; N:0/1.3/0.4/0/0
Sekt trocken (Glas) | Dry sparkling wine (glass) | Espumoso seco (copa) ; 85 ; 0.1 ; Glas=100 ; N:0/2/1.5/0/0
Prosecco (Glas) | Prosecco (glass) | Prosecco (copa) ; 75 ; 0.1 ; Glas=100 ; N:0/1.5/1.5/0/0
Champagner | Champagne | Champán ; 80 ; 0.1 ; Glas=100 ; N:0/1.5/1.2/0/0
Federweißer | Federweißer (new wine) | Vino nuevo Federweißer ; 65 ; 0.3 ; Glas=200 ; N:0/10/9/0/0
Sturm (Österreich) | Sturm (new wine) | Sturm (mosto fermentado) ; 60 ; 0.3 ; Glas=250 ; N:0/10/9/0/0
Glühwein rot (Becher) | Red mulled wine (mug) | Vino caliente tinto (taza) ; 100 ; 0 ; Becher=200 ; N:0/12/11/0/0
Glühwein weiß (Becher) | White mulled wine (mug) | Vino caliente blanco (taza) ; 100 ; 0 ; Becher=200 ; N:0/12/11/0/0
Glühwein alkoholfrei | Alcohol-free mulled wine | Vino caliente sin alcohol ; 55 ; 0 ; Becher=200 ; N:0/13/12/0/0
Pils (Flasche 0,5 l) | Pilsner (0.5 l) | Cerveza pilsner (0,5 l) ; 42 ; 0.5 ; Flasche=500 | Glas (0,3 l)=300 | Maß=1000 ; N:0/3/0.2/0/0
Helles | Helles lager | Cerveza Helles ; 45 ; 0.5 ; Flasche=500 | Maß=1000 ; N:0/3.3/0.2/0/0
Weißbier / Weizen | Wheat beer | Cerveza de trigo ; 48 ; 0.5 ; Glas=500 ; N:0/3.5/0.3/0/0
Alkoholfreies Weizen | Alcohol-free wheat beer | Cerveza de trigo sin alcohol ; 25 ; 0.4 ; Glas=500 ; N:0/5.3/2.5/0/0
Radler / Alsterwasser | Shandy | Clara (cerveza con limón) ; 35 ; 0.3 ; Flasche=500 ; N:0/6/5/0/0
Märzen | Märzen beer | Cerveza Märzen ; 48 ; 0.5 ; Glas=500 ; N:0/3.6/0.2/0/0
Starkbier / Bock | Bock beer | Cerveza bock ; 65 ; 0.7 ; Glas=500 ; N:0/5.5/0.5/0/0
Wodka Lemon | Vodka lemon | Vodka con limón ; 75 ; 0 ; Glas=250 ; N:0/8/8/0/0
Caipirinha | Caipirinha | Caipiriña ; 140 ; 0 ; Glas=200 ; N:0/16/15/0/0
Sex on the Beach | Sex on the beach | Sex on the beach ; 90 ; 0 ; Glas=250 ; N:0/12/11/0/0
Tequila Sunrise | Tequila sunrise | Tequila sunrise ; 90 ; 0 ; Glas=250 ; N:0/12/11/0/0
Long Island Iced Tea | Long Island iced tea | Long Island iced tea ; 110 ; 0 ; Glas=300 ; N:0/8/7.5/0/0
Moscow Mule | Moscow mule | Moscow mule ; 70 ; 0 ; Glas=250 ; N:0/7/6.5/0/0
Margarita | Margarita | Margarita ; 170 ; 0 ; Glas=150 ; N:0/12/11/0/0
Swimming Pool | Swimming pool cocktail | Swimming pool ; 130 ; 0.5 ; Glas=250 ; N:2/13/12/0.2/0
Alkoholfreier Cocktail (Virgin Colada) | Virgin colada | Virgin colada ; 100 ; 0.5 ; Glas=250 ; N:3/18/16/0.3/0
Gin | Gin | Ginebra ; 260 ; 0 ; Shot (2 cl)=20 | Glas (4 cl)=40 ; N:0/0/0/0/0
Obstler / Schnaps | Fruit brandy | Aguardiente de fruta ; 230 ; 0 ; Stamperl (2 cl)=20 ; N:0/0/0/0/0
Williamsbirne Schnaps | Williams pear brandy | Aguardiente de pera Williams ; 230 ; 0 ; Stamperl (2 cl)=20 ; N:0/0/0/0/0
Ramazzotti / Kräuterlikör | Herbal liqueur | Licor de hierbas ; 270 ; 0 ; Glas (4 cl)=40 ; N:0/25/25/0/0
Bowle | Punch bowl | Ponche ; 75 ; 0 ; Glas=200 ; N:0/9/8/0/0
Feigling (Wodka-Feige) | Feigling (fig vodka) | Feigling (vodka de higo) ; 270 ; 0 ; Fläschchen=20 ; N:0/28/27/0/0
Hohes C Apfel | hohes C apple | hohes C manzana ; 46 ; 0.1 ; Glas=200 ; N:0.1/11/10/0.2/0
Granini Banane | granini banana | granini plátano ; 60 ; 0.4 ; Glas=200 ; N:0.1/14/12/0.5/0
Granini Sauerkirsche | granini sour cherry | granini guinda ; 55 ; 0.3 ; Glas=200 ; N:0.1/13/12/0.2/0
Rauch Happy Day Apfel | Rauch Happy Day apple | Rauch Happy Day manzana ; 46 ; 0.1 ; Glas=200 ; N:0.1/11/10/0.2/0
Pfanner 100 % Orange | Pfanner 100% orange | Pfanner 100 % naranja ; 45 ; 0.7 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Pago Erdbeere | Pago strawberry | Pago fresa ; 55 ; 0.2 ; Flasche=200 ; N:0.1/13/12/0.3/0
Pago Maracuja | Pago passion fruit | Pago maracuyá ; 60 ; 0.3 ; Flasche=200 ; N:0.1/14/13/0.3/0
Pago Johannisbeere | Pago blackcurrant | Pago grosella negra ; 60 ; 0.3 ; Flasche=200 ; N:0.1/14/13/0.3/0
Lindavia Apfelsaft | Lindavia apple juice | Zumo de manzana Lindavia ; 46 ; 0.1 ; Glas=200 ; N:0.1/11/10/0.2/0
Beckers Bester Multivitamin | Beckers Bester multivitamin | Beckers Bester multivitamina ; 50 ; 0.3 ; Glas=200 ; N:0.1/12/11/0.2/0
Innocent Orange mit Fruchtfleisch | innocent orange with bits | innocent naranja con pulpa ; 45 ; 0.7 ; Glas=200 ; N:0.2/9/8.5/0.3/0
Innocent Smoothie Mango-Ananas | innocent smoothie mango pineapple | innocent smoothie mango piña ; 60 ; 0.5 ; Flasche=250 ; N:0.2/13/12/1/0
True Fruits Yellow | true fruits yellow | true fruits amarillo ; 60 ; 0.6 ; Flasche=250 ; N:0.2/13/12/1/0
Tropicana Pure Premium Orange | Tropicana pure premium orange | Tropicana naranja premium ; 45 ; 0.7 ; Glas=200 ; N:0.2/9.5/9/0.2/0
Apfelschorle (Fertig) | Apple spritzer (ready) | Manzana con gas (lista) ; 25 ; 0 ; Glas=330 | Flasche=500 ; N:0/6/5.5/0/0
Johannisbeerschorle | Blackcurrant spritzer | Grosella con gas ; 25 ; 0 ; Glas=330 ; N:0/6/6/0/0
Spezi / Mezzo Mix | Cola-orange mix | Cola con naranja ; 42 ; 0 ; Glas=330 ; N:0/10/10/0/0
Club Mate | Club-Mate | Club-Mate ; 20 ; 0 ; Flasche=500 ; N:0/5/5/0/0
Eistee Pfirsich (Lipton) | Lipton peach iced tea | Té helado melocotón Lipton ; 28 ; 0 ; Glas=330 | Flasche=1500 ; N:0/7/7/0/0
Rauch Eistee Zitrone | Rauch lemon iced tea | Té helado limón Rauch ; 30 ; 0 ; Dose=355 ; N:0/7.5/7.5/0/0
Mango Lassi (Flasche, fertig) | Mango lassi (bottled) | Mango lassi (botella) ; 85 ; 2.8 ; Flasche=250 | Glas=200 ; N:2.5/14/13/0.2/0.1
Mango Lassi (Restaurant) | Mango lassi (restaurant) | Mango lassi (restaurante) ; 110 ; 3 ; Glas=300 ; N:3/18/17/0.3/0.1
Salziger Lassi | Salted lassi | Lassi salado ; 45 ; 3 ; Glas=300 ; N:1.5/4/4/0/0.5
Litschi-Saft (Asia, Dose) | Lychee juice drink (can) | Bebida de lichi (lata) ; 55 ; 0 ; Dose=330 ; N:0/13/13/0/0
Bubble Tea Milchtee (Tapioka) | Bubble tea milk tea (tapioca) | Bubble tea té con leche (tapioca) ; 70 ; 0.8 ; Becher=500 ; N:1.5/13/10/0.2/0.1
Bubble Tea Fruchttee (Popping Boba) | Bubble tea fruit tea (popping boba) | Bubble tea afrutado (popping boba) ; 50 ; 0.1 ; Becher=500 ; N:0/12/11/0.1/0
Matcha Latte (Hafermilch) | Matcha latte (oat milk) | Matcha latte (bebida de avena) ; 55 ; 1 ; Becher=300 ; N:1.8/8/5/0.6/0.1
Eistee Pfirsich | Peach iced tea | Té helado de melocotón ; 28 ; 0 ; Glas=250 | Flasche=500 ; N:0/7/7/0/0
Eistee Zitrone | Lemon iced tea | Té helado de limón ; 27 ; 0 ; Glas=250 | Flasche=500 ; N:0/6.7/6.7/0/0
Ehrmann High Protein Drink Vanille | Ehrmann high protein drink vanilla | Ehrmann bebida proteica vainilla ; 60 ; 8 ; Flasche=250 ; N:0.8/5/3/0.3/0.2
Ehrmann High Protein Drink Erdbeer | Ehrmann high protein drink strawberry | Ehrmann bebida proteica fresa ; 60 ; 8 ; Flasche=250 ; N:0.8/5/3/0.3/0.2
Müller Pro High Protein Drink Schoko | Müller PRO high protein drink chocolate | Müller PRO bebida proteica chocolate ; 62 ; 8 ; Flasche=400 ; N:0.8/5/3/0.5/0.2
Arla Protein Milchdrink Schoko | Arla protein milk drink chocolate | Arla bebida láctea proteica chocolate ; 60 ; 8 ; Flasche=479 ; N:0.8/5/3.5/0.5/0.2
Arla Protein Milchdrink Banane | Arla protein milk drink banana | Arla bebida láctea proteica plátano ; 58 ; 8 ; Flasche=479 ; N:0.8/5/3.5/0/0.2
Barebells Protein Milkshake Schoko | Barebells protein milkshake chocolate | Barebells batido proteico chocolate ; 54 ; 9.6 ; Packung=330 ; N:1/2.3/1/0.3/0.2
Barebells Protein Milkshake Vanille | Barebells protein milkshake vanilla | Barebells batido proteico vainilla ; 54 ; 9.6 ; Packung=330 ; N:1/2.3/1/0.3/0.2
Barebells Protein Milkshake Salted Caramel | Barebells protein milkshake salted caramel | Barebells batido proteico caramelo salado ; 54 ; 9.6 ; Packung=330 ; N:1/2.3/1/0.3/0.2
Oh! Protein Drink Schoko | Oh! protein drink chocolate | Oh! bebida proteica chocolate ; 60 ; 8 ; Flasche=250 ; N:1/5/3/0.5/0.2
Alpro Protein Drink Schoko (vegan) | Alpro protein drink chocolate (vegan) | Alpro bebida proteica chocolate (vegana) ; 65 ; 5 ; Packung=250 ; N:2/6/4/1/0.1
Powerbar Protein Plus Shake | Powerbar Protein Plus shake | Powerbar Protein Plus batido ; 60 ; 6.5 ; Flasche=330 ; N:1/5/3/0.3/0.2
Weider Protein Shake (fertig) | Weider protein shake (ready) | Weider batido proteico (listo) ; 58 ; 8 ; Flasche=250 ; N:0.8/4/2/0.3/0.2
Milbona High Protein Drink (Lidl) | Milbona high protein drink (Lidl) | Milbona bebida proteica (Lidl) ; 60 ; 8 ; Flasche=330 ; N:0.8/5/3/0.3/0.2
Protein-Milchdrink (Eigenmarke Aldi/Hofer) | Protein milk drink (Aldi store brand) | Bebida proteica (marca Aldi) ; 60 ; 8 ; Flasche=330 ; N:0.8/5/3/0.3/0.2
REWE Beste Wahl High Protein Drink | REWE Beste Wahl high protein drink | REWE Beste Wahl bebida proteica ; 60 ; 8 ; Flasche=330 ; N:0.8/5/3/0.3/0.2
YFood Trinkmahlzeit Classic Choco | YFood drink meal classic choco | YFood comida bebible chocolate ; 100 ; 6.3 ; Flasche=500 ; N:4.5/9/3/1.5/0.3
YFood Trinkmahlzeit Vanilla | YFood drink meal vanilla | YFood comida bebible vainilla ; 100 ; 6.3 ; Flasche=500 ; N:4.5/9/3/1.5/0.3
Huel Ready-to-drink Schoko | Huel ready-to-drink chocolate | Huel listo para beber chocolate ; 80 ; 4.5 ; Flasche=500 ; N:3.5/8/2/2/0.3
Whey-Shake mit Wasser (30 g Pulver) | Whey shake with water (30 g powder) | Batido de whey con agua (30 g polvo) ; 38 ; 7.5 ; Shaker=330 ; N:0.5/1/0.7/0/0.1
Whey-Shake mit Milch 1,5 % (30 g Pulver) | Whey shake with 1.5 % milk (30 g powder) | Batido de whey con leche 1,5 % (30 g polvo) ; 80 ; 9.5 ; Shaker=330 ; N:2/5.5/5/0/0.2
More Nutrition Chunky Flavour (mit Wasser) | More Nutrition Chunky Flavour (with water) | More Nutrition Chunky Flavour (con agua) ; 38 ; 7.5 ; Shaker=330 ; N:0.5/1/0.5/0/0.1
ESN Designer Whey (mit Wasser) | ESN Designer Whey (with water) | ESN Designer Whey (con agua) ; 38 ; 7.5 ; Shaker=330 ; N:0.5/1/0.7/0/0.1
Myprotein Impact Whey (mit Wasser) | Myprotein Impact Whey (with water) | Myprotein Impact Whey (con agua) ; 36 ; 7 ; Shaker=330 ; N:0.5/1/0.7/0/0.1
Clear Whey Eistee Pfirsich (zubereitet) | Clear whey peach iced tea (prepared) | Clear whey té helado melocotón (preparado) ; 20 ; 4.5 ; Shaker=500 ; N:0/0.5/0.2/0/0.1
Clear Whey Eistee Zitrone (zubereitet) | Clear whey lemon iced tea (prepared) | Clear whey té helado limón (preparado) ; 20 ; 4.5 ; Shaker=500 ; N:0/0.5/0.2/0/0.1
Myprotein Clear Whey Isolate (zubereitet) | Myprotein Clear Whey Isolate (prepared) | Myprotein Clear Whey Isolate (preparado) ; 20 ; 4.5 ; Shaker=500 ; N:0/0.5/0.2/0/0.1
Protein-Eistee (fertig, Flasche) | Protein iced tea (ready, bottle) | Té helado proteico (listo, botella) ; 20 ; 4 ; Flasche=500 ; N:0/0.8/0.5/0/0.1
Protein-Wasser (Flasche) | Protein water (bottle) | Agua proteica (botella) ; 16 ; 4 ; Flasche=500 ; N:0/0/0/0/0.1
Lipton Ice Tea Peach | Lipton Ice Tea peach | Lipton Ice Tea melocotón ; 19 ; 0 ; Flasche=500 | Glas=250 ; N:0/4.5/4.5/0/0
Lipton Ice Tea Lemon | Lipton Ice Tea lemon | Lipton Ice Tea limón ; 19 ; 0 ; Flasche=500 | Glas=250 ; N:0/4.5/4.5/0/0
Lipton Ice Tea Zero Peach | Lipton Ice Tea zero peach | Lipton Ice Tea zero melocotón ; 1 ; 0 ; Flasche=500 ; N:0/0.2/0/0/0
Fuze Tea Pfirsich-Hibiskus | Fuze Tea peach hibiscus | Fuze Tea melocotón e hibisco ; 19 ; 0 ; Flasche=400 ; N:0/4.5/4.5/0/0
Fuze Tea Zitrone-Zitronengras | Fuze Tea lemon lemongrass | Fuze Tea limón y limoncillo ; 19 ; 0 ; Flasche=400 ; N:0/4.5/4.5/0/0
Pfanner Eistee Pfirsich | Pfanner iced tea peach | Pfanner té helado melocotón ; 30 ; 0 ; Packung=500 | Glas=250 ; N:0/7.5/7.5/0/0
Pfanner Grüner Tee Kaktusfeige | Pfanner green tea prickly pear | Pfanner té verde higo chumbo ; 24 ; 0 ; Packung=500 ; N:0/6/6/0/0
Arizona Green Tea mit Honig | Arizona green tea with honey | Arizona té verde con miel ; 28 ; 0 ; Dose=500 ; N:0/7/7/0/0
Eistee Pfirsich (Eigenmarke, Tetrapack) | Peach iced tea (store brand, carton) | Té helado melocotón (marca blanca) ; 25 ; 0 ; Packung=1500 | Glas=250 ; N:0/6/6/0/0

@Frühstück & Müsli | Breakfast & cereal | Desayuno y cereales ; 🥣
Haferflocken | Oats | Copos de avena ; 370 ; 13.5 ; EL=10 | Portion=50 ; N:7/59/1/10/0
Früchtemüsli | Fruit muesli | Muesli de frutas ; 360 ; 9 ; Portion=50 ; N:5.5/63/20/7/0.1
Schokomüsli | Chocolate muesli | Muesli de chocolate ; 430 ; 9 ; Portion=50 ; N:14/63/22/7/0.2
Cornflakes | Cornflakes | Copos de maíz ; 375 ; 7 ; Portion=30 ; N:0.9/84/8/3/1.1
Knuspermüsli / Granola | Granola | Granola ; 460 ; 9 ; Portion=50 ; N:18/62/22/6/0.2
Chiasamen | Chia seeds | Semillas de chía ; 490 ; 17 ; EL=12 ; N:31/8/0/34/0
Leinsamen | Linseed | Semillas de lino ; 530 ; 18 ; EL=10 ; N:42/2/1.5/39/0.1
Proteinpulver | Protein powder | Proteína en polvo ; 380 ; 75 ; Portion=30 ; N:6/7/5/1/0.5
Hagelslag-Brot | Bread with chocolate sprinkles | Pan con fideos de chocolate ; 330 ; 7 ; Scheibe=50 ; N:13/48/22/3/0.8
Ontbijtkoek mit Butter | Spiced cake with butter | Ontbijtkoek con mantequilla ; 380 ; 4 ; Scheibe=30 ; N:14/60/30/3/0.5
Haferflocken (zart) | Rolled oats (fine) | Copos de avena finos ; 370 ; 13.5 ; EL=10 | Portion=50 ; N:7/59/1/10/0
Instant-Porridge | Instant porridge | Porridge instantáneo ; 370 ; 10 ; Beutel=40 ; N:6/64/15/8/0.3
Porridge mit Wasser | Porridge with water | Porridge con agua ; 70 ; 2.5 ; Schale=250 ; N:1.4/12/0.2/2/0
Porridge mit Hafermilch | Porridge with oat milk | Porridge con bebida de avena ; 95 ; 2.5 ; Schale=300 ; N:2/15/3/2/0.1
Kellogg's Frosties | Kellogg's Frosties | Kellogg's Frosties ; 375 ; 4.5 ; Schale=30 ; N:0.6/87/37/2/0.8
Kellogg's Smacks | Kellogg's Smacks | Kellogg's Smacks ; 380 ; 6 ; Schale=30 ; N:1.5/82/43/3/0.4
Kellogg's Special K | Kellogg's Special K | Kellogg's Special K ; 380 ; 9 ; Schale=30 ; N:1.5/77/15/2.5/0.9
Nesquik Cerealien | Nesquik cereal | Cereales Nesquik ; 380 ; 8 ; Schale=30 ; N:4/77/25/7/0.4
Cini Minis | Cini Minis | Cini Minis ; 410 ; 6 ; Schale=30 ; N:9/76/26/6/0.8
Chocapic | Chocapic | Chocapic ; 380 ; 8 ; Schale=30 ; N:4/77/25/8/0.4
Lion Cereal | Lion cereal | Cereales Lion ; 400 ; 6 ; Schale=30 ; N:9/75/31/5/0.6
Crunchy Nut | Crunchy Nut | Crunchy Nut ; 400 ; 6 ; Schale=30 ; N:5.5/81/35/3/0.9
Fitness Cerealien | Fitness cereal | Cereales Fitness ; 370 ; 9 ; Schale=30 ; N:2/76/13/9/0.8
Dinkel-Flakes | Spelt flakes | Copos de espelta ; 360 ; 12 ; Schale=40 ; N:2/72/10/9/0.5
Kölln Müsli | Kölln muesli | Muesli Kölln ; 380 ; 10 ; Schale=50 ; N:7/60/15/9/0.1
Seitenbacher Müsli | Seitenbacher muesli | Muesli Seitenbacher ; 370 ; 10 ; Schale=50 ; N:6/62/15/9/0.1
Mymuesli | Mymuesli | Mymuesli ; 400 ; 11 ; Schale=50 ; N:10/60/15/9/0.1
Bircher Müsli | Bircher muesli | Muesli Bircher ; 120 ; 4 ; Schale=250 ; N:3/18/10/2.5/0.1
Chia-Pudding | Chia pudding | Pudin de chía ; 130 ; 4 ; Glas=200 ; N:7/10/5/7/0.1
Açaí-Bowl | Açaí bowl | Bowl de açaí ; 110 ; 2 ; Schale=350 ; N:3/18/13/3/0
Pancakes (amerikanisch) | American pancakes | Tortitas americanas ; 230 ; 6 ; Stück=40 ; N:9/30/7/1/0.8
Pancakes mit Ahornsirup | Pancakes with maple syrup | Tortitas con sirope de arce ; 260 ; 5 ; Portion (3 Stück)=180 ; N:8/40/18/1/0.6
French Toast | French toast | Tostada francesa ; 230 ; 8 ; Scheibe=70 ; N:10/27/8/1.5/0.6
Eggs Benedict | Eggs Benedict | Huevos Benedict ; 230 ; 11 ; Portion=250 ; N:16/13/1.5/1/1.2
Avocado-Toast | Avocado toast | Tostada de aguacate ; 210 ; 5 ; Scheibe=110 ; N:11/21/2/6/0.7
Rührei mit Speck | Scrambled eggs with bacon | Huevos revueltos con bacon ; 220 ; 14 ; Portion=180 ; N:17/1/0.5/0/1
Englisches Frühstück | Full English breakfast | Desayuno inglés ; 180 ; 9 ; Teller=450 ; N:11/11/3/2/1.1
Strammer Max | Ham and egg on bread | Pan con jamón y huevo ; 230 ; 12 ; Stück=200 ; N:13/17/2/2.5/1.5
Brot mit Butter | Bread with butter | Pan con mantequilla ; 320 ; 7 ; Scheibe=50 ; N:14/40/2.5/6/1
Brot mit Nutella | Bread with Nutella | Pan con Nutella ; 360 ; 6.5 ; Scheibe=55 ; N:16/48/25/4/0.6
Brot mit Marmelade | Bread with jam | Pan con mermelada ; 280 ; 5.5 ; Scheibe=60 ; N:5/52/25/4/0.7
Brot mit Käse | Bread with cheese | Pan con queso ; 300 ; 14 ; Scheibe=70 ; N:14/28/2/5/1.5
Brot mit Wurst | Bread with cold cuts | Pan con embutido ; 280 ; 11 ; Scheibe=70 ; N:13/30/2/5/1.8
Brötchen mit Butter & Marmelade | Roll with butter & jam | Panecillo con mantequilla y mermelada ; 310 ; 6 ; Stück=90 ; N:9/52/20/2/0.9
Toast mit Erdnussbutter | Toast with peanut butter | Tostada con crema de cacahuete ; 400 ; 14 ; Scheibe=45 ; N:22/33/5/5/1
Tostada con aceite | Toast with olive oil | Tostada con aceite ; 330 ; 7 ; Stück=70 ; N:14/44/2.5/2.5/1.2
Tostada con mantequilla y mermelada | Toast with butter and jam | Tostada con mantequilla y mermelada ; 340 ; 6 ; Stück=80 ; N:12/50/15/2.5/1
Honig | Honey | Miel ; 305 ; 0.4 ; TL=8 | EL=20 ; N:0/81/80/0/0
Ahornsirup | Maple syrup | Sirope de arce ; 260 ; 0 ; EL=20 ; N:0.1/67/60/0/0
Agavendicksaft | Agave syrup | Sirope de agave ; 310 ; 0 ; EL=20 ; N:0/76/68/0/0
Dattelsirup | Date syrup | Sirope de dátiles ; 290 ; 1 ; EL=20 ; N:0.1/72/65/2/0
Zuckerrübensirup | Sugar beet syrup | Melaza de remolacha ; 300 ; 1 ; EL=20 ; N:0/70/60/0/0.1
Nuss-Nougat-Creme (Eigenmarke) | Hazelnut spread (store brand) | Crema de cacao y avellanas ; 540 ; 6 ; TL=10 | EL=20 ; N:31/57/55/3/0.1
Nocilla | Nocilla | Nocilla ; 540 ; 5 ; EL=20 ; N:32/56/52/3/0.2
Mandelmus | Almond butter | Crema de almendra ; 620 ; 22 ; EL=15 ; N:55/7/4/10/0
Cashewmus | Cashew butter | Crema de anacardo ; 600 ; 18 ; EL=15 ; N:48/25/6/3/0
Tahin | Tahini | Tahini ; 600 ; 18 ; EL=15 ; N:54/10/0.5/9/0
Kokosöl | Coconut oil | Aceite de coco ; 900 ; 0 ; TL=5 | EL=12 ; N:99/0/0/0/0
Erdnussbutter (crunchy) | Crunchy peanut butter | Crema de cacahuete crujiente ; 610 ; 25 ; EL=15 ; N:50/14/6/8/0.8
Konfitüre extra | Jam (extra) | Confitura extra ; 250 ; 0.3 ; TL=8 | EL=20 ; N:0.1/61/58/1/0
Fruchtaufstrich (zuckerreduziert) | Reduced-sugar fruit spread | Mermelada baja en azúcar ; 140 ; 0.4 ; TL=8 | EL=20 ; N:0.2/34/30/1.5/0
Apfelkraut | Apple butter | Melaza de manzana ; 270 ; 0.4 ; TL=10 ; N:0.2/65/50/2/0
Weetabix | Weetabix | Weetabix ; 360 ; 12 ; Stück=19 ; N:2/69/4.4/10/0.3
Shreddies | Shreddies | Shreddies ; 370 ; 10 ; Schale=40 ; N:2/70/15/10/0.5
Coco Pops | Coco Pops | Coco Pops ; 380 ; 5 ; Schale=30 ; N:2.5/84/30/2/0.7
Kellogg's Tresor | Kellogg's Tresor | Kellogg's Tresor ; 450 ; 7 ; Schale=30 ; N:15/68/30/3/0.6
Kellogg's Corn Flakes | Kellogg's Corn Flakes | Kellogg's Corn Flakes ; 380 ; 7 ; Schale=30 ; N:0.9/84/8/3/1.1
Nestlé Fitness | Nestlé Fitness | Nestlé Fitness ; 370 ; 9 ; Schale=30 ; N:2/76/13/9/0.8
Kölln Knusper Schoko | Kölln crunchy chocolate oats | Kölln avena crujiente chocolate ; 450 ; 9 ; Schale=50 ; N:16/62/24/7/0.2
Brandt Zwieback | Brandt rusks | Biscotes Brandt ; 400 ; 10 ; Stück=10 ; N:5/76/12/4/0.6
Leicht & Cross | Leicht & Cross crispbread | Leicht & Cross ; 380 ; 11 ; Scheibe=7 ; N:2.5/72/2/8/1.5
Bonne Maman Konfitüre | Bonne Maman jam | Mermelada Bonne Maman ; 240 ; 0.5 ; TL=8 | EL=20 ; N:0.1/59/57/1/0
Zentis Konfitüre | Zentis jam | Mermelada Zentis ; 250 ; 0.4 ; TL=8 | EL=20 ; N:0.1/61/58/1/0
Protein-Müsli | Protein muesli | Muesli proteico ; 380 ; 30 ; Portion=50 ; N:7/38/10/12/0.3
Protein-Granola | Protein granola | Granola proteica ; 420 ; 28 ; Portion=50 ; N:14/40/10/9/0.3
Protein-Porridge (Mix) | Protein porridge (mix) | Porridge proteico (mezcla) ; 370 ; 30 ; Portion=60 ; N:6/42/5/9/0.2
Protein-Brot (Low Carb) | Protein bread (low carb) | Pan proteico (bajo en carbohidratos) ; 260 ; 24 ; Scheibe=50 ; N:12/7/2/11/1.2
Protein-Brötchen | Protein roll | Panecillo proteico ; 270 ; 22 ; Stück=70 ; N:11/15/2/10/1.3
Protein-Aufstrich Haselnuss | Protein hazelnut spread | Crema proteica de avellana ; 440 ; 20 ; EL=15 ; N:30/32/10/6/0.2
Protein-Nudeln (Linsen/Erbsen, roh) | Protein pasta (lentil/pea, dry) | Pasta proteica (lenteja/guisante, cruda) ; 340 ; 25 ; Portion=80 ; N:2/47/1/11/0

@Soßen & Dips | Sauces & dips | Salsas ; 🥫
Ketchup | Ketchup | Kétchup ; 110 ; 1.2 ; EL=15 ; N:0.2/25/23/1/2
Mayonnaise | Mayonnaise | Mayonesa ; 680 ; 1 ; EL=15 ; N:75/2/1.5/0/1.2
Remoulade | Remoulade | Salsa remoulade ; 500 ; 1 ; EL=15 ; N:53/4/3/0.5/1.5
Senf | Mustard | Mostaza ; 90 ; 5 ; TL=5 ; N:4/6/4/5/4
Sauce Hollandaise | Hollandaise sauce | Salsa holandesa ; 450 ; 1.5 ; Portion=50 ; N:48/3/2/0/1.5
Bratensoße | Gravy | Salsa de asado ; 50 ; 1 ; Portion=60 ; N:2.5/5/1/0.3/1.2
Pesto | Pesto | Pesto ; 450 ; 5 ; EL=15 ; N:45/5/3/2/2.5
Hummus | Hummus | Hummus ; 230 ; 7 ; EL=20 | Portion=50 ; N:17/12/0.5/5/1
Tzatziki | Tzatziki | Tzatziki ; 120 ; 4 ; EL=20 | Portion=50 ; N:10/4/3.5/0.3/0.8
Guacamole | Guacamole | Guacamole ; 160 ; 2 ; EL=20 ; N:14/6/1/5/0.8
Alioli | Aioli | Alioli ; 600 ; 1 ; EL=15 ; N:65/2/1/0/1.5
Salsa brava | Salsa brava | Salsa brava ; 120 ; 1 ; EL=15 ; N:9/8/5/1.5/1.2
Joghurt-Dressing | Yogurt dressing | Aliño de yogur ; 120 ; 2 ; EL=15 ; N:10/6/4/0.2/1
Balsamico-Dressing | Balsamic dressing | Vinagreta balsámica ; 250 ; 0.5 ; EL=15 ; N:22/12/10/0.3/1.2
Olivenöl | Olive oil | Aceite de oliva ; 820 ; 0 ; EL=10 | TL=4 ; N:100/0/0/0/0
Sojasoße | Soy sauce | Salsa de soja ; 60 ; 8 ; EL=15 ; N:0.1/6/1/0.5/15
Sweet-Chili-Soße | Sweet chili sauce | Salsa de chile dulce ; 220 ; 0.3 ; EL=15 ; N:0.5/52/50/1/2.5
BBQ-Soße | BBQ sauce | Salsa barbacoa ; 150 ; 1 ; EL=15 ; N:0.5/35/30/1/2
Erdnusssoße (Saté) | Peanut sauce (satay) | Salsa de cacahuete ; 300 ; 8 ; EL=20 ; N:22/18/12/3/1.5
Frietsaus | Fritessaus | Salsa para patatas holandesa ; 300 ; 1 ; Portion=30 ; N:30/8/6/0/1.2
Joppiesaus | Joppiesaus | Salsa Joppie ; 480 ; 1 ; EL=15 ; N:50/8/6/0/1.5
Sambal Oelek | Sambal oelek | Sambal oelek ; 40 ; 1.5 ; TL=5 ; N:1/6/4/3/7
Sriracha | Sriracha | Sriracha ; 100 ; 2 ; TL=5 ; N:1/20/17/2/6
Tabasco | Tabasco | Tabasco ; 12 ; 1 ; Spritzer=1 ; N:0.5/1/0.5/0.5/3
Worcestersoße | Worcestershire sauce | Salsa Worcestershire ; 100 ; 0 ; TL=5 ; N:0/24/20/0/3
Teriyaki-Soße | Teriyaki sauce | Salsa teriyaki ; 120 ; 3 ; EL=15 ; N:0/24/20/0/8
Hoisin-Soße | Hoisin sauce | Salsa hoisin ; 220 ; 3 ; EL=15 ; N:3/45/36/2/5
Austernsoße | Oyster sauce | Salsa de ostras ; 110 ; 2 ; EL=15 ; N:0.3/24/10/0.3/10
Fischsoße | Fish sauce | Salsa de pescado ; 35 ; 5 ; TL=6 ; N:0/3.5/3.5/0/25
Currysoße (Fertig) | Curry sauce (ready) | Salsa curry ; 140 ; 1 ; EL=15 | Glas=400 ; N:9/13/10/1/2
Curry-Paste (rot) | Red curry paste | Pasta de curry rojo ; 140 ; 3 ; TL=8 | EL=15 ; N:9/12/5/4/7
Tomatenmark | Tomato paste | Concentrado de tomate ; 95 ; 4.5 ; EL=15 | TL=5 ; N:0.5/15/12/4/0.3
Passierte Tomaten | Passata | Tomate triturado ; 30 ; 1.4 ; Packung=500 | Portion=100 ; N:0.2/5/4.5/1.5/0.1
Gehackte Tomaten (Dose) | Chopped tomatoes (canned) | Tomate troceado en lata ; 22 ; 1.2 ; Dose=400 ; N:0.2/4/3.5/1/0.2
Tomatensoße (Glas) | Tomato sauce (jar) | Salsa de tomate en tarro ; 55 ; 1.5 ; Glas=400 | Portion=125 ; N:2.5/6/5/1.5/1
Tomate frito | Tomate frito | Tomate frito ; 80 ; 1.5 ; EL=15 | Packung=350 ; N:4/9/6/1.5/1.2
Pesto rosso | Pesto rosso | Pesto rosso ; 380 ; 5 ; EL=15 | Glas=190 ; N:35/10/8/3/2.5
Pesto (Barilla) | Pesto (Barilla) | Pesto (Barilla) ; 500 ; 5 ; EL=15 | Glas=190 ; N:50/6/4/2/2.8
Bolognese-Soße (Glas) | Bolognese sauce (jar) | Salsa boloñesa en tarro ; 80 ; 4 ; Glas=400 | Portion=125 ; N:4/6/4/1.5/1
Carbonara-Soße (Glas) | Carbonara sauce (jar) | Salsa carbonara en tarro ; 140 ; 3 ; Glas=400 ; N:12/5/2/0.3/1.2
Sahnesoße | Cream sauce | Salsa de nata ; 150 ; 2 ; Portion=100 ; N:13/5/3/0.3/0.9
Käsesoße | Cheese sauce | Salsa de queso ; 180 ; 5 ; Portion=60 ; N:14/7/3/0.3/1.3
Pfeffersoße | Pepper sauce | Salsa a la pimienta ; 110 ; 1.5 ; Portion=60 ; N:8/7/3/0.5/1.3
Jägersoße | Hunter's sauce | Salsa de champiñones ; 70 ; 1.5 ; Portion=80 ; N:3.5/7/3/1/1.3
Knoblauchsoße | Garlic sauce | Salsa de ajo ; 400 ; 1.5 ; EL=15 ; N:42/4/2/0.3/1.3
Kräuterbutter | Herb butter | Mantequilla de hierbas ; 700 ; 1 ; Scheibe=10 | EL=15 ; N:77/1/1/0/1.2
Aioli (Glas) | Aioli (jar) | Alioli en tarro ; 600 ; 1 ; EL=15 ; N:65/2/1/0/1.5
Mayonnaise light | Light mayonnaise | Mayonesa light ; 300 ; 1 ; EL=15 ; N:30/7/4/0/1.5
Cocktailsoße | Cocktail sauce | Salsa rosa ; 400 ; 1 ; EL=15 ; N:40/8/7/0/1.5
Burger-Soße | Burger sauce | Salsa hamburguesa ; 380 ; 1 ; EL=15 ; N:37/10/8/0.5/1.6
Honig-Senf-Soße | Honey mustard sauce | Salsa de miel y mostaza ; 300 ; 2 ; EL=15 ; N:25/18/15/1/1.2
Süßer Senf | Sweet mustard | Mostaza dulce ; 160 ; 5 ; TL=8 ; N:3/30/25/2/2.5
Dijon-Senf | Dijon mustard | Mostaza de Dijon ; 150 ; 7 ; TL=6 ; N:11/4/3/4/5.5
Meerrettich | Horseradish | Rábano picante ; 90 ; 2.5 ; TL=6 ; N:3/11/8/6/1.5
Ketchup (zuckerreduziert) | Reduced-sugar ketchup | Kétchup bajo en azúcar ; 60 ; 1.5 ; EL=15 ; N:0.2/11/8/1/2
Curry-Ketchup | Curry ketchup | Kétchup al curry ; 120 ; 1.5 ; EL=15 ; N:0.2/27/24/1/2.5
Salsa (Dip) | Salsa dip | Salsa mexicana ; 30 ; 1.4 ; EL=15 | Glas=300 ; N:0.2/5/3.5/1.5/1.2
Käse-Dip (Nacho) | Nacho cheese dip | Salsa de queso para nachos ; 140 ; 2.5 ; EL=20 ; N:10/8/2/0.3/2
Sour-Cream-Dip | Sour cream dip | Dip de nata agria ; 200 ; 2.5 ; EL=20 ; N:19/4/3/0/0.8
Baba Ghanoush | Baba ghanoush | Baba ganoush ; 110 ; 2 ; EL=20 ; N:8/7/2.5/3/0.8
Ajvar | Ajvar | Ajvar ; 80 ; 1.5 ; EL=15 ; N:4/9/7/2/1.4
Kräuter-Dressing | Herb dressing | Aliño de hierbas ; 300 ; 1 ; EL=15 ; N:30/6/4/0.3/1.6
Caesar-Dressing | Caesar dressing | Aliño César ; 450 ; 2 ; EL=15 ; N:47/3/2/0/2
French Dressing | French dressing | Aliño francés ; 330 ; 1 ; EL=15 ; N:30/15/12/0.3/1.8
Vinaigrette | Vinaigrette | Vinagreta ; 400 ; 0 ; EL=15 ; N:43/4/3/0/1.5
Balsamico-Creme | Balsamic glaze | Crema de balsámico ; 250 ; 0.5 ; TL=5 | EL=15 ; N:0/60/55/0/0.2
Balsamico-Essig | Balsamic vinegar | Vinagre balsámico ; 90 ; 0.5 ; EL=15 ; N:0/17/15/0/0
Essig (Weißwein) | White wine vinegar | Vinagre de vino blanco ; 20 ; 0 ; EL=15 ; N:0/0.5/0/0/0
Apfelessig | Apple cider vinegar | Vinagre de manzana ; 20 ; 0 ; EL=15 ; N:0/1/0.5/0/0
Brühe (zubereitet) | Stock (prepared) | Caldo preparado ; 8 ; 0.5 ; Tasse=250 | Liter=1000 ; N:0.3/0.5/0.3/0/0.9
Bratensaft (Fond) | Gravy stock | Fondo de carne ; 20 ; 2 ; Portion=60 ; N:0.5/2/0.5/0/1.2
Heinz Tomato Ketchup | Heinz tomato ketchup | Kétchup Heinz ; 100 ; 1.2 ; EL=15 ; N:0.1/24/23/0.3/1.8
Hellmann's Mayonnaise | Hellmann's mayonnaise | Mayonesa Hellmann's ; 720 ; 1 ; EL=15 ; N:79/1.5/1.3/0/1.5
Kühne Gewürzgurken | Kühne gherkins | Pepinillos Kühne ; 20 ; 0.5 ; Stück=30 ; N:0.1/3.5/3/1/1.5
Develey Senf mittelscharf | Develey mustard | Mostaza Develey ; 100 ; 6 ; TL=8 ; N:6/5/1.5/4/4.5
Thomy Les Sauces Hollandaise | Thomy hollandaise | Salsa holandesa Thomy ; 400 ; 1 ; EL=15 | Packung=250 ; N:43/3/2/0/1.5
Knorr Salatkrönung | Knorr salad seasoning | Aliño Knorr ; 120 ; 4 ; Portion (zubereitet)=20 ; N:1/22/10/0.5/30
Barilla Basilico | Barilla basilico sauce | Salsa Barilla basilico ; 55 ; 1.5 ; Glas=400 | Portion=125 ; N:2.5/6/5/1.5/1
Mondamin Soßenbinder | Mondamin sauce thickener | Espesante Mondamin ; 400 ; 0 ; EL=8 ; N:0/95/0/1/0.1
Uncle Ben's Süß-Sauer | Uncle Ben's sweet & sour | Salsa agridulce Uncle Ben's ; 85 ; 0.5 ; Glas=400 | Portion=125 ; N:0.2/20/17/0.6/0.8
Kikkoman Sojasoße | Kikkoman soy sauce | Salsa de soja Kikkoman ; 80 ; 10 ; EL=15 ; N:0/3.2/0.6/0/16.9
Sojasauce (dunkel) | Dark soy sauce | Salsa de soja oscura ; 80 ; 7 ; EL=15 ; N:0.1/13/10/0.5/14
Sojasauce (hell) | Light soy sauce | Salsa de soja clara ; 55 ; 8 ; EL=15 ; N:0.1/5/1/0.3/16
Gochujang (Chilipaste) | Gochujang (chilli paste) | Gochujang (pasta de chile) ; 230 ; 4 ; EL=20 | TL=7 ; N:2/46/25/3/7
Tomatenpüree / Passata | Tomato purée / passata | Tomate triturado / passata ; 30 ; 1.4 ; EL=15 | Packung=500 ; N:0.2/5/4.5/1.5/0.1
Bratensauce (zubereitet) | Gravy (prepared) | Salsa de asado preparada ; 40 ; 1 ; Portion=60 ; N:2/4/1/0.3/1
Bratensauce (Pulver) | Gravy powder | Salsa de asado en polvo ; 380 ; 8 ; EL=10 ; N:10/60/5/2/15
Süß-Sauer-Soße (selbst gemacht, light) | Homemade light sweet and sour sauce | Salsa agridulce casera light ; 45 ; 1 ; Portion=100 ; N:0.2/10/7/0.5/0.8
Currysauce light (Cola Zero & Tomate) | Light curry sauce (cola zero & tomato) | Salsa curry light ; 30 ; 1.2 ; Portion=80 ; N:0.3/5/3/0.8/0.8
Tzatziki (selbst gemacht) | Homemade tzatziki | Tzatziki casero ; 70 ; 5 ; EL=20 ; N:3.5/4/3.5/0.3/0.6
Guacamole (selbst gemacht) | Homemade guacamole | Guacamole casero ; 150 ; 2 ; EL=20 ; N:13/6/1/5/0.8
Joghurt-Kräuter-Dip | Yoghurt herb dip | Dip de yogur y hierbas ; 60 ; 4 ; EL=20 ; N:2.5/4/3.5/0.2/0.5
Salsa verde | Salsa verde | Salsa verde ; 300 ; 1 ; EL=15 ; N:31/2/1/1.5/1.2
Chimichurri | Chimichurri | Chimichurri ; 400 ; 1 ; EL=15 ; N:42/2/0.5/1.5/1.5
Mango-Chutney | Mango chutney | Chutney de mango ; 230 ; 0.5 ; EL=20 ; N:0.2/55/50/1.5/1.5
Preiselbeeren (Glas) | Lingonberry compote | Compota de arándano rojo ; 180 ; 0.3 ; EL=20 ; N:0.2/44/42/1.5/0
Pesto (light) | Light pesto | Pesto light ; 250 ; 4 ; EL=15 ; N:23/6/3/1.5/1.8
Hummus (light) | Light hummus | Hummus light ; 180 ; 7 ; EL=20 ; N:11/13/0.5/5/1
Erdnusssoße light | Light peanut sauce | Salsa de cacahuete light ; 180 ; 8 ; EL=20 ; N:12/9/6/2/1.2
Salatdressing (Essig-Öl) | Vinaigrette | Vinagreta ; 300 ; 0.3 ; EL=15 ; N:32/3/2/0/1.2
Obatzda | Obatzda | Obatzda ; 290 ; 12 ; EL=25 | Portion=80 ; N:25/2/1/0/2
Vanillesoße | Custard | Natillas ; 110 ; 3 ; Portion=100 ; N:3/18/14/0/0.1
Rahmsoße | Cream sauce (Rahmsoße) | Salsa de nata ; 130 ; 1.5 ; Portion=100 | EL=15 ; N:12/4.5/2.5/0.2/0.9
Rahmsoße light (Kochcreme 7 %) | Light cream sauce | Salsa de nata ligera ; 70 ; 2 ; Portion=100 | EL=15 ; N:4.5/5/3/0.2/0.9
Champignon-Rahmsoße | Mushroom cream sauce | Salsa de champiñones con nata ; 110 ; 2 ; Portion=100 ; N:9/5/2.5/0.8/0.9
Pilzrahmsoße (Fix, zubereitet) | Mushroom cream sauce (mix, prepared) | Salsa de setas (sobre, preparada) ; 95 ; 2 ; Portion=100 ; N:7/6/2/0.5/1.1
Rahmsoße (Fix, zubereitet) | Cream sauce mix (prepared) | Salsa de nata (sobre, preparada) ; 100 ; 2 ; Portion=100 ; N:7.5/6/2/0.3/1.1
Knorr Fix Rahm-Geschnetzeltes (Pulver) | Knorr Fix creamy strips (powder) | Knorr Fix carne a la crema (polvo) ; 380 ; 9 ; Beutel=40 ; N:14/55/12/3/12
Maggi Fix Rahm-Schnitzel (Pulver) | Maggi Fix cream schnitzel (powder) | Maggi Fix escalope a la crema (polvo) ; 370 ; 8 ; Beutel=38 ; N:12/57/10/3/12
Zwiebelsoße | Onion sauce | Salsa de cebolla ; 80 ; 1.5 ; Portion=100 ; N:5/8/4/1/1
Paprikasoße (Zigeunersoße) | Paprika sauce | Salsa de pimiento ; 75 ; 1.2 ; Portion=100 | Glas=400 ; N:2.5/11/9/1.5/1.3
Senfsoße | Mustard sauce | Salsa de mostaza ; 120 ; 2.5 ; Portion=80 ; N:10/5/2.5/0.8/1.2
Dillsoße | Dill sauce | Salsa de eneldo ; 120 ; 2 ; Portion=80 ; N:10/5/2.5/0.3/1
Meerrettichsoße | Horseradish sauce | Salsa de rábano picante ; 150 ; 2 ; Portion=60 | EL=15 ; N:13/6/4/1/1
Béchamelsoße | Béchamel sauce | Salsa bechamel ; 120 ; 3.5 ; Portion=100 | EL=15 ; N:8/8/4.5/0.3/0.6
Kräutersoße (Joghurt) | Herb yoghurt sauce | Salsa de yogur a las hierbas ; 90 ; 3 ; EL=15 | Portion=60 ; N:5/5/4/0.3/0.8
Pfeffer-Rahmsoße | Peppercorn cream sauce | Salsa de pimienta con nata ; 140 ; 1.8 ; Portion=80 ; N:12/5/2.5/0.4/1.1
Käse-Sahne-Soße | Cheese cream sauce | Salsa de queso y nata ; 200 ; 6 ; Portion=100 ; N:17/4/3/0/1.2
Gorgonzolasoße | Gorgonzola sauce | Salsa de gorgonzola ; 210 ; 6 ; Portion=100 ; N:18/5/3/0/1.2
Tomaten-Sahne-Soße | Tomato cream sauce | Salsa de tomate y nata ; 95 ; 2 ; Portion=125 ; N:6.5/6/5/1/0.8
Spinat-Sahne-Soße | Spinach cream sauce | Salsa de espinacas y nata ; 100 ; 2.5 ; Portion=125 ; N:8/4/2.5/1/0.8
Sauce Bernaise | Béarnaise sauce | Salsa bearnesa ; 470 ; 1 ; EL=15 | Portion=50 ; N:51/2/1/0/1.2
Schwammerlsoße | Mushroom sauce (Austrian) | Salsa de setas ; 100 ; 2 ; Portion=100 ; N:8/5/2/1/1
Rahmsoße mit Speck | Cream sauce with bacon | Salsa de nata con bacon ; 180 ; 4 ; Portion=100 ; N:16/4/2.5/0.3/1.4
Grüne Soße (Frankfurter) | Green sauce (Frankfurt style) | Salsa verde de Fráncfort ; 120 ; 4 ; Portion=100 ; N:9/4/3/1/0.8
Sauce Tartare | Tartar sauce | Salsa tártara ; 450 ; 1 ; EL=15 ; N:47/7/5/0.3/1.5
Tahini-Soße | Tahini sauce | Salsa de tahini ; 250 ; 7 ; EL=15 ; N:20/10/2/3/1

@Vegetarisch & Vegan | Vegetarian & vegan | Vegetariano y vegano ; 🌱
Ofenchampignons vegan (Mensa) | Oven-baked mushrooms, vegan (canteen) | Champiñones al horno veganos (comedor) ; 151 ; 2.7 ; Portion=200 ; N:15.3/0.6/0.4/1.8/0.6
Tofu natur | Tofu (plain) | Tofu natural ; 120 ; 13 ; Portion=100 | Packung=200 ; N:7/1.5/0.5/2/0
Räuchertofu | Smoked tofu | Tofu ahumado ; 160 ; 17 ; Portion=100 ; N:10/2/1/1/1.3
Seitan | Seitan | Seitán ; 140 ; 25 ; Portion=100 ; N:2/9/1/1/1.2
Veggie-Burger-Patty | Veggie burger patty | Hamburguesa vegetal ; 230 ; 17 ; Stück=100 ; N:13/8/1.5/4/1.4
Veggie-Nuggets | Veggie nuggets | Nuggets vegetales ; 220 ; 14 ; Stück=20 ; N:11/16/1.5/4/1.3
Tempeh | Tempeh | Tempeh ; 190 ; 19 ; Portion=100 ; N:11/6/1/5/0
Sojajoghurt | Soy yogurt | Yogur de soja ; 50 ; 4 ; Becher=150 ; N:2.5/1.5/0.5/1/0.1
Falafel-Bowl | Falafel bowl | Bowl de falafel ; 160 ; 6 ; Schale=400 ; N:8/17/3/4/0.8
Beyond Burger | Beyond Burger | Beyond Burger ; 250 ; 18 ; Stück=113 ; N:18/5/0.5/2/1.1
Rügenwalder Veggie-Mühlen-Hack | Rügenwalder veggie mince | Carne picada vegetal Rügenwalder ; 180 ; 20 ; Packung=180 ; N:9/4/1/5/1.3
Veganes Hack | Vegan mince | Carne picada vegana ; 200 ; 18 ; Portion=125 ; N:11/5/1/5/1.3
Vegane Würstchen | Vegan sausages | Salchichas veganas ; 220 ; 15 ; Stück=50 ; N:15/5/1/3/1.8
Veganer Aufschnitt | Vegan cold cuts | Embutido vegano ; 200 ; 14 ; Scheibe=15 ; N:13/7/1/3/1.9
Veganer Käse | Vegan cheese | Queso vegano ; 290 ; 1 ; Scheibe=20 ; N:23/21/0/0/2
Vegane Butter | Vegan butter | Mantequilla vegana ; 640 ; 0 ; TL=5 | EL=12 ; N:70/0.5/0.5/0/0.3
Soja-Schnetzel (trocken) | Textured soy protein (dry) | Soja texturizada seca ; 340 ; 50 ; Portion=50 ; N:1/17/7/18/0
Tofu (Seidentofu) | Silken tofu | Tofu sedoso ; 55 ; 5 ; Packung=400 | Portion=150 ; N:3/1.5/0.5/0.5/0
Tofu geräuchert (Taifun) | Smoked tofu (Taifun) | Tofu ahumado (Taifun) ; 160 ; 18 ; Packung=200 ; N:10/2/1/1/1.3
Lupinenfilet | Lupin fillet | Filete de lupino ; 200 ; 15 ; Stück=90 ; N:11/4/1/9/1
Jackfruit | Jackfruit | Yaca ; 30 ; 1 ; Portion=150 ; N:0.3/5/3/3/0.2
Falafel (TK) | Frozen falafel | Falafel congelado ; 230 ; 7 ; Stück=20 ; N:12/22/2/6/1.2
Gemüsebratling | Vegetable patty | Hamburguesa vegetal ; 190 ; 5 ; Stück=80 ; N:10/19/3/4/1.1
Halloumi-Burger | Halloumi burger | Hamburguesa de halloumi ; 280 ; 14 ; Stück=230 ; N:19/12/3/1.5/1.8
Linsen-Bolognese | Lentil bolognese | Boloñesa de lentejas ; 95 ; 6 ; Portion=250 ; N:2.5/12/5/3/0.4
Hafer-Cuisine | Oat cooking cream | Nata de avena para cocinar ; 150 ; 1 ; Schuss=30 | Packung=200 ; N:13/7/3/0.5/0.1
Soja-Cuisine | Soy cooking cream | Nata de soja para cocinar ; 170 ; 3 ; Schuss=30 ; N:16/3/1/0.5/0.1
Kokosmilch (Dose) | Coconut milk (canned) | Leche de coco en lata ; 180 ; 1.8 ; Dose=400 | EL=15 ; N:18/3/2.5/0/0
Kokosmilch light (Dose) | Light coconut milk (canned) | Leche de coco light ; 80 ; 0.8 ; Dose=400 ; N:8/2/1.5/0/0
Hefeflocken | Nutritional yeast | Levadura nutricional ; 370 ; 45 ; EL=5 ; N:5/30/1/20/0.1
Sojahack (vegan) | Vegan soy mince | Carne picada de soja vegana ; 190 ; 18 ; Portion=125 | Packung=250 ; N:10/4/1/5/1.3
Sojaschnetzel (trocken) | Dried soy chunks | Soja texturizada seca ; 340 ; 50 ; Portion=50 ; N:1/17/7/18/0
Hafer-Kochcreme (vegan) | Oat cooking cream | Nata de avena para cocinar ; 150 ; 1 ; EL=15 | Packung=200 ; N:13/7/3/0.5/0.1
Soja-Kochcreme (vegan) | Soy cooking cream | Nata de soja para cocinar ; 180 ; 3 ; EL=15 | Packung=200 ; N:17/3/1/0.5/0.1
Veganer Reibekäse | Vegan grated cheese | Queso rallado vegano ; 290 ; 1 ; EL=10 | Portion=30 ; N:23/21/0/0/2
Veganer Frischkäse | Vegan cream cheese | Queso crema vegano ; 230 ; 5 ; EL=15 ; N:20/7/1.5/0.5/1
Vegane Mayonnaise | Vegan mayonnaise | Mayonesa vegana ; 600 ; 0.5 ; EL=15 ; N:65/3/1/0/1.2
Veganes Proteinpulver | Vegan protein powder | Proteína vegana en polvo ; 380 ; 75 ; Messlöffel=30 ; N:6/6/1/3/1.5
Haferdrink | Oat drink | Bebida de avena ; 45 ; 0.5 ; Glas=250 ; N:1.5/6.7/4/0.8/0.1
Mandeldrink (ungesüßt) | Unsweetened almond drink | Bebida de almendra sin azúcar ; 13 ; 0.5 ; Glas=250 ; N:1.1/0/0/0.4/0.1
Vegane Butter (Block) | Vegan butter block | Mantequilla vegana ; 710 ; 0 ; EL=12 ; N:80/0.5/0/0/0.3
Hafer-Joghurt | Oat yoghurt | Yogur de avena ; 80 ; 1 ; Becher=150 ; N:3/9/4/1.5/0.1
Vegane Hähnchenstücke | Vegan chicken pieces | Trozos de pollo veganos ; 160 ; 18 ; Portion=100 ; N:4/6/1/4/1.3
Vegane Bratwurst | Vegan sausage | Salchicha vegana ; 240 ; 16 ; Stück=75 ; N:16/6/1/3/1.8
Veganes Hack (Erbse) | Vegan pea mince | Picada vegana de guisante ; 190 ; 16 ; Portion=125 ; N:10/5/1/5/1.2
Jackfruit (Dose, abgetropft) | Canned jackfruit | Yaca en lata ; 35 ; 1 ; Portion=150 ; N:0.3/6/4/3/0.3
Glutenfreie Nudeln (roh) | Gluten-free pasta (uncooked) | Pasta sin gluten cruda ; 355 ; 7 ; Portion=100 ; N:1.5/78/1/2/0
Glutenfreies Brot | Gluten-free bread | Pan sin gluten ; 250 ; 3 ; Scheibe=35 ; N:6/41/3/7/1.1
Laktosefreie Kochsahne | Lactose-free cooking cream | Nata para cocinar sin lactosa ; 160 ; 3 ; EL=15 ; N:15/4/4/0/0.1
Falafel (TK, gebacken) | Frozen falafel (baked) | Falafel congelado horneado ; 250 ; 8 ; Stück=20 | Portion=100 ; N:13/24/2/6/1.2
Rügenwalder Mühle Veganes Mühlen Hack | Rügenwalder vegan mince | Picada vegana Rügenwalder ; 180 ; 19 ; Portion=90 | Packung=180 ; N:9/4/1/5/1.3
Rügenwalder Mühle Vegane Mühlen Frikadellen | Rügenwalder vegan patties | Hamburguesitas veganas Rügenwalder ; 210 ; 17 ; Stück=40 ; N:12/8/1/4/1.4
Rügenwalder Mühle Vegane Mühlen Nuggets | Rügenwalder vegan nuggets | Nuggets veganos Rügenwalder ; 220 ; 13 ; Stück=20 | Packung=200 ; N:11/17/1/4/1.3
Rügenwalder Mühle Veganes Mühlen Schnitzel | Rügenwalder vegan schnitzel | Escalope vegano Rügenwalder ; 225 ; 15 ; Stück=90 ; N:11/18/1/4/1.3
Rügenwalder Mühle Vegane Mühlen Bratwurst | Rügenwalder vegan bratwurst | Salchicha vegana Rügenwalder ; 210 ; 17 ; Stück=50 ; N:12/5/1/4/1.9
Rügenwalder Mühle Vegane Mühlen Cordon Bleu | Rügenwalder vegan cordon bleu | Cordon bleu vegano Rügenwalder ; 235 ; 12 ; Stück=90 ; N:13/18/1.5/3/1.5
Rügenwalder Mühle Veganer Schinken Spicker | Rügenwalder vegan ham slices | Lonchas de jamón vegano Rügenwalder ; 130 ; 15 ; Scheibe=10 | Packung=80 ; N:6/5/1/3/2
Rügenwalder Mühle Vegane Mühlen Salami | Rügenwalder vegan salami | Salami vegano Rügenwalder ; 230 ; 14 ; Scheibe=5 | Packung=80 ; N:15/7/1/3/2.5
Rügenwalder Mühle Veganes Mühlen Filet Streifen | Rügenwalder vegan chicken-style strips | Tiras veganas tipo pollo Rügenwalder ; 170 ; 20 ; Portion=80 | Packung=160 ; N:4/5/1/4/1.3
Rügenwalder Mühle Vegetarische Mühlen Frikadellen | Rügenwalder vegetarian patties | Hamburguesitas vegetarianas Rügenwalder ; 200 ; 17 ; Stück=40 ; N:12/6/1/3/1.4
Rügenwalder Mühle Vegetarischer Mühlen Teewurst | Rügenwalder vegetarian teewurst | Teewurst vegetariano Rügenwalder ; 280 ; 12 ; EL=15 ; N:22/8/1/1/1.6
Beyond Meat Beyond Burger | Beyond Burger | Beyond Burger ; 250 ; 17 ; Stück=113 ; N:18/5/0.5/2/1.1
Beyond Meat Beyond Mince | Beyond Mince | Beyond Mince ; 230 ; 17 ; Portion=100 | Packung=300 ; N:15/5/0.5/3/1
Beyond Meat Beyond Sausage | Beyond Sausage | Beyond Sausage ; 230 ; 16 ; Stück=100 ; N:16/6/1/2/1.6
Beyond Meat Beyond Steak Stücke | Beyond Steak pieces | Beyond Steak trozos ; 190 ; 21 ; Portion=100 ; N:7/6/1/3/1.4
Like Meat Like Gyros | Like Meat Like Gyros | Like Meat Like Gyros ; 190 ; 19 ; Portion=90 ; N:7/7/1/3/1.5
Like Meat Like Kebab | Like Meat Like Kebab | Like Meat Like Kebab ; 185 ; 19 ; Portion=90 ; N:7/7/1/3/1.5
Like Meat Like Schnitzel | Like Meat Like Schnitzel | Like Meat Like Schnitzel ; 220 ; 14 ; Stück=90 ; N:11/16/1/3/1.3
Garden Gourmet Sensational Burger | Garden Gourmet Sensational Burger | Garden Gourmet Sensational Burger ; 240 ; 19 ; Stück=113 ; N:13/6/1/4/1.1
Garden Gourmet Vegane Filetstreifen | Garden Gourmet vegan fillet strips | Tiras de filete veganas Garden Gourmet ; 150 ; 19 ; Portion=80 ; N:3.5/5/0.5/5/1
Garden Gourmet Falafel | Garden Gourmet falafel | Falafel Garden Gourmet ; 230 ; 6 ; Stück=20 ; N:13/20/2/6/1.3
Planted Chicken Nature | Planted chicken nature | Planted chicken natural ; 110 ; 23 ; Portion=100 | Packung=200 ; N:1/2/0.5/6/0.8
Planted Kebab | Planted kebab | Planted kebab ; 140 ; 20 ; Portion=100 ; N:4/4/1/5/1.2
Planted Pulled BBQ | Planted pulled BBQ | Planted pulled BBQ ; 150 ; 20 ; Portion=100 ; N:5/6/4/5/1.3
Vegini Vegane Nuggets | Vegini vegan nuggets | Nuggets veganos Vegini ; 220 ; 14 ; Stück=20 ; N:11/17/1/4/1.3
The Vegetarian Butcher Chickeneers | The Vegetarian Butcher chicken pieces | Trozos tipo pollo The Vegetarian Butcher ; 160 ; 20 ; Portion=90 ; N:4/4/1/3/1.2
The Vegetarian Butcher Hackmeister | The Vegetarian Butcher vegan mince | Picada vegana The Vegetarian Butcher ; 190 ; 18 ; Portion=90 ; N:10/4/1/5/1.2
Taifun Räuchertofu | Taifun smoked tofu | Tofu ahumado Taifun ; 160 ; 17 ; Packung=200 | Portion=100 ; N:10/2/1/1/1.3
Taifun Tofu Rosso | Taifun tofu rosso | Tofu Rosso Taifun ; 180 ; 15 ; Packung=200 ; N:12/4/2/1/1.3
Taifun Tofu Basilico | Taifun tofu basilico | Tofu Basilico Taifun ; 175 ; 15 ; Packung=200 ; N:11/4/1/1/1.3
Taifun Tofu-Würstchen | Taifun tofu sausages | Salchichas de tofu Taifun ; 250 ; 16 ; Stück=50 ; N:18/5/1/1/2
Taifun Seidentofu | Taifun silken tofu | Tofu sedoso Taifun ; 55 ; 5.5 ; Packung=400 ; N:3/1.5/0.5/0.5/0
Alnatura Tofu natur | Alnatura plain tofu | Tofu natural Alnatura ; 130 ; 14 ; Packung=200 ; N:7.5/1.5/0.5/2/0
Alnatura Tempeh | Alnatura tempeh | Tempeh Alnatura ; 200 ; 19 ; Packung=200 ; N:11/6/1/5/0
EDEKA My Veggie Veganes Hack | EDEKA My Veggie vegan mince | Picada vegana EDEKA My Veggie ; 180 ; 18 ; Portion=90 | Packung=180 ; N:9/4/1/5/1.3
EDEKA My Veggie Vegane Burger Patties | EDEKA My Veggie vegan burger patties | Hamburguesas veganas EDEKA My Veggie ; 230 ; 17 ; Stück=113 ; N:13/8/1.5/4/1.4
EDEKA My Veggie Vegane Nuggets | EDEKA My Veggie vegan nuggets | Nuggets veganos EDEKA My Veggie ; 220 ; 13 ; Stück=20 ; N:11/17/1/4/1.3
EDEKA My Veggie Vegane Bratwurst | EDEKA My Veggie vegan bratwurst | Salchicha vegana EDEKA My Veggie ; 200 ; 16 ; Stück=55 ; N:12/5/1/4/1.8
EDEKA My Veggie Vegane Hähnchen-Art Stücke | EDEKA My Veggie vegan chicken-style pieces | Trozos veganos tipo pollo EDEKA My Veggie ; 160 ; 19 ; Portion=80 ; N:4/6/1/4/1.3
EDEKA My Veggie Veganer Aufschnitt | EDEKA My Veggie vegan cold cuts | Embutido vegano EDEKA My Veggie ; 150 ; 14 ; Scheibe=10 ; N:7/6/1/3/1.9
EDEKA My Veggie Hafer Drink | EDEKA My Veggie oat drink | Bebida de avena EDEKA My Veggie ; 45 ; 0.5 ; Glas=250 ; N:1.5/6.7/4/0.8/0.1
EDEKA My Veggie Soja Joghurt | EDEKA My Veggie soy yoghurt | Yogur de soja EDEKA My Veggie ; 55 ; 4 ; Becher=150 ; N:2.5/2/0.5/1/0.1
REWE Bio + vegan Tofu | REWE Bio vegan tofu | Tofu REWE Bio vegano ; 130 ; 14 ; Packung=200 ; N:7.5/1.5/0.5/2/0
REWE Bio + vegan Haferdrink | REWE Bio vegan oat drink | Bebida de avena REWE Bio ; 45 ; 0.5 ; Glas=250 ; N:1.5/6.7/4/0.8/0.1
Vemondo (Lidl) Veganes Hack | Vemondo vegan mince | Picada vegana Vemondo ; 180 ; 18 ; Portion=90 ; N:9/4/1/5/1.3
Vemondo (Lidl) Vegane Burger | Vemondo vegan burgers | Hamburguesas veganas Vemondo ; 230 ; 17 ; Stück=113 ; N:13/8/1.5/4/1.4
Vemondo (Lidl) Vegane Nuggets | Vemondo vegan nuggets | Nuggets veganos Vemondo ; 220 ; 13 ; Stück=20 ; N:11/17/1/4/1.3
Vemondo (Lidl) Veganer Gouda-Genuss | Vemondo vegan gouda style | Queso vegano tipo gouda Vemondo ; 300 ; 0.5 ; Scheibe=20 ; N:23/21/0/0/2
Wilmersburger Vegane Scheiben | Wilmersburger vegan cheese slices | Lonchas de queso vegano Wilmersburger ; 290 ; 0.5 ; Scheibe=20 ; N:22/22/0/0/2
Wilmersburger Pizzaschmelz | Wilmersburger vegan pizza melt | Queso vegano para pizza Wilmersburger ; 280 ; 0.5 ; Portion=30 ; N:21/21/0/0/2
Violife Original Block | Violife original block | Violife original bloque ; 300 ; 0 ; Portion=30 ; N:23/23/0/0/2.2
Violife Geriebener Käse | Violife grated | Violife rallado ; 300 ; 0 ; Portion=30 ; N:23/23/0/0/2.2
Violife Frischkäse | Violife cream cheese | Violife queso crema ; 230 ; 1 ; EL=15 ; N:21/9/0/0/1.2
Simply V Gerieben | Simply V grated | Simply V rallado ; 300 ; 0.5 ; Portion=30 ; N:23/21/0/0/2
Simply V Streichgenuss | Simply V spread | Simply V para untar ; 230 ; 1 ; EL=15 ; N:21/9/1/0/1.1
Simply V Hirtenkäse-Art | Simply V feta style | Simply V tipo feta ; 270 ; 0.5 ; Portion=50 ; N:22/15/0/0/2.5
Alpro Skyr-Style Natur | Alpro skyr style plain | Alpro estilo skyr natural ; 60 ; 10 ; Becher=150 ; N:1.5/3/1/1/0.1
Alpro Joghurtalternative Natur | Alpro plain yoghurt alternative | Alpro alternativa al yogur natural ; 50 ; 4 ; Becher=150 | EL=20 ; N:2.3/0.2/0.1/1/0.2
Alpro Protein Drink | Alpro protein drink | Alpro bebida proteica ; 55 ; 5 ; Glas=250 ; N:2/4/2.5/0.5/0.1
Alpro Haferdrink | Alpro oat drink | Alpro bebida de avena ; 45 ; 0.5 ; Glas=250 ; N:1.5/6.7/4/0.8/0.1
Alpro Mandeldrink ungesüßt | Alpro unsweetened almond drink | Alpro bebida de almendra sin azúcar ; 13 ; 0.4 ; Glas=250 ; N:1.1/0/0/0.4/0.1
Alpro Soja Kochcreme | Alpro soy cooking cream | Alpro crema de soja para cocinar ; 170 ; 2.5 ; EL=15 | Packung=250 ; N:16/3/1.5/0.5/0.1
Alpro Pudding Schoko | Alpro chocolate dessert | Alpro postre de chocolate ; 85 ; 3 ; Becher=125 ; N:2/13/11/1/0.1
Oatly Barista | Oatly barista | Oatly barista ; 60 ; 1 ; Glas=250 | Schuss=30 ; N:3/6.6/3.4/0.8/0.1
Oatly Hafer Cuisine | Oatly oat cooking cream | Oatly nata de avena para cocinar ; 150 ; 1 ; EL=15 | Packung=250 ; N:13/7/3/0.5/0.1
Oatly Haferghurt Natur | Oatly oatgurt plain | Oatly yogur de avena natural ; 60 ; 1 ; Becher=150 ; N:2.5/8/3/1.5/0.1
Oatly Eis Schoko | Oatly chocolate ice cream | Oatly helado de chocolate ; 220 ; 2 ; Kugel=60 ; N:13/23/20/1.5/0.1
Provamel Soja Natur | Provamel soy plain | Provamel soja natural ; 40 ; 4 ; Glas=250 ; N:2.3/0.1/0.1/0.6/0
Berief Bio Soja Drink | Berief organic soy drink | Bebida de soja Berief ; 40 ; 3.5 ; Glas=250 ; N:2/1/0.5/0.5/0
Vly Erbsenprotein Drink | Vly pea protein drink | Bebida de proteína de guisante Vly ; 45 ; 2.5 ; Glas=250 ; N:2/3.5/3/0/0.1
Rama Vegan Pflanzenmargarine | Rama vegan margarine | Margarina vegana Rama ; 530 ; 0 ; TL=5 | EL=12 ; N:59/0.5/0/0/0.3
Becel Pro Activ | Becel pro activ | Becel pro activ ; 320 ; 0 ; TL=5 ; N:35/1/0.5/0/0.5
Kerrygold Vegan Butter | Kerrygold vegan butter | Mantequilla vegana Kerrygold ; 720 ; 0 ; TL=5 ; N:79/0.5/0.5/0/0.3
Ben & Jerry's Non-Dairy | Ben & Jerry's non-dairy | Ben & Jerry's sin lácteos ; 260 ; 3 ; Becher=465 | Kugel=60 ; N:14/31/25/1.5/0.2
Magnum Vegan Classic | Magnum vegan classic | Magnum vegano clásico ; 290 ; 2.5 ; Stück=70 ; N:18/29/25/1/0.1
Veganz Proteinriegel | Veganz protein bar | Barrita proteica Veganz ; 390 ; 30 ; Riegel=50 ; N:13/33/4/10/0.5
Hellmann's Vegan Mayo | Hellmann's vegan mayo | Mayonesa vegana Hellmann's ; 540 ; 0.5 ; EL=15 ; N:58/4/3/0/1.2
Knorr Veganes Gemüsebrühe Pulver | Knorr vegetable stock powder | Caldo de verduras en polvo Knorr ; 220 ; 8 ; TL=5 ; N:6/30/15/1/50
Valsoia Reis Drink | Valsoia rice drink | Bebida de arroz Valsoia ; 50 ; 0.1 ; Glas=250 ; N:1/10/7/0.1/0.1
Lupinenschrot (vegan) | Lupin grits | Altramuz triturado ; 370 ; 40 ; Portion=50 ; N:7/10/1/40/0
Seitan (Wheaty Bratwurst) | Wheaty seitan bratwurst | Salchicha de seitán Wheaty ; 230 ; 24 ; Stück=50 ; N:12/7/1/2/2.2
Wheaty Veganes Gyros | Wheaty vegan gyros | Gyros vegano Wheaty ; 250 ; 24 ; Portion=100 ; N:13/8/1.5/2/2

@Zutaten & Backen | Baking & pantry | Ingredientes y repostería ; 🧂
Weizenmehl (Type 405) | Wheat flour | Harina de trigo ; 350 ; 10 ; EL=10 | Tasse=125 ; N:1/72/0.5/4/0
Weizenmehl (Type 550) | Bread flour | Harina de fuerza ; 350 ; 11 ; EL=10 | Tasse=125 ; N:1/70/0.5/4/0
Dinkelmehl | Spelt flour | Harina de espelta ; 345 ; 12 ; EL=10 | Tasse=125 ; N:1.5/68/1/5/0
Vollkornmehl | Wholemeal flour | Harina integral ; 330 ; 12 ; EL=10 | Tasse=125 ; N:2/60/1/10/0
Roggenmehl | Rye flour | Harina de centeno ; 320 ; 8 ; EL=10 ; N:1.5/66/1/9/0
Mandelmehl | Almond flour | Harina de almendra ; 600 ; 24 ; EL=8 ; N:52/5/4/10/0
Maismehl | Cornmeal | Harina de maíz ; 360 ; 8 ; EL=10 ; N:2/74/1/7/0
Speisestärke | Cornstarch | Maicena ; 350 ; 0.3 ; TL=3 | EL=10 ; N:0.1/86/0/1/0
Grieß | Semolina | Sémola ; 340 ; 11 ; EL=12 ; N:1/69/0.5/3.5/0
Paniermehl | Breadcrumbs | Pan rallado ; 350 ; 11 ; EL=10 ; N:3/70/4/4/1.2
Panko | Panko | Panko ; 370 ; 12 ; EL=6 ; N:3/75/4/3/1
Zucker | Sugar | Azúcar ; 400 ; 0 ; TL=4 | EL=12 | Stück (Würfel)=3 ; N:0/100/100/0/0
Brauner Zucker | Brown sugar | Azúcar moreno ; 390 ; 0 ; TL=4 | EL=12 ; N:0/98/97/0/0
Puderzucker | Icing sugar | Azúcar glas ; 400 ; 0 ; TL=3 | EL=8 ; N:0/100/100/0/0
Vanillezucker | Vanilla sugar | Azúcar avainillado ; 400 ; 0 ; Päckchen=8 ; N:0/100/100/0/0
Kokosblütenzucker | Coconut sugar | Azúcar de coco ; 380 ; 1 ; TL=4 | EL=12 ; N:0/93/90/0/0
Süßstoff | Sweetener | Edulcorante ; 0 ; 0 ; Tablette=0.1 ; N:0/0/0/0/0
Erythrit | Erythritol | Eritritol ; 0 ; 0 ; TL=4 | EL=12 ; N:0/0/0/0/0
Backpulver | Baking powder | Levadura química ; 100 ; 0 ; Päckchen=15 | TL=4 ; N:0/25/0/0/25
Natron | Baking soda | Bicarbonato ; 0 ; 0 ; TL=5 ; N:0/0/0/0/68
Hefe (frisch) | Fresh yeast | Levadura fresca ; 100 ; 12 ; Würfel=42 ; N:1.5/4/0/8/0
Trockenhefe | Dried yeast | Levadura seca ; 330 ; 40 ; Päckchen=7 ; N:6/18/0/27/0.1
Gelatine | Gelatine | Gelatina neutra ; 340 ; 85 ; Blatt=1.7 ; N:0/0/0/0/0.5
Agar-Agar | Agar-agar | Agar-agar ; 160 ; 2 ; TL=2 ; N:0.3/5/0/75/0.2
Kakaopulver (ungesüßt) | Cocoa powder (unsweetened) | Cacao puro en polvo ; 360 ; 20 ; TL=3 | EL=7 ; N:21/11/1/32/0.1
Backkakao | Baking cocoa | Cacao para repostería ; 360 ; 20 ; EL=7 ; N:21/11/1/32/0.1
Schokotropfen | Chocolate chips | Pepitas de chocolate ; 500 ; 6 ; EL=12 | Handvoll=30 ; N:28/60/52/4/0
Kuvertüre (Zartbitter) | Dark chocolate couverture | Cobertura de chocolate negro ; 540 ; 7 ; Stück=10 | Packung=200 ; N:35/38/32/9/0
Kuvertüre (Vollmilch) | Milk chocolate couverture | Cobertura de chocolate con leche ; 550 ; 7 ; Stück=10 | Packung=200 ; N:33/55/52/2/0.2
Zuckerstreusel | Sugar sprinkles | Fideos de colores ; 400 ; 0 ; TL=4 ; N:2/95/90/0/0
Puddingpulver | Custard powder | Polvo para natillas ; 350 ; 0.3 ; Päckchen=37 ; N:0.1/87/0/1/0.6
Tortenguss | Cake glaze | Gelatina para tartas ; 340 ; 0 ; Päckchen=12 ; N:0/85/50/0/0.2
Sahnesteif | Whipped cream stabiliser | Estabilizante de nata ; 380 ; 0 ; Päckchen=8 ; N:0/95/70/0/0
Mandeln (gemahlen) | Ground almonds | Almendra molida ; 610 ; 24 ; EL=8 | Packung=200 ; N:53/5/4.5/10/0
Haselnüsse (gemahlen) | Ground hazelnuts | Avellana molida ; 650 ; 15 ; EL=8 ; N:61/10/4/8/0
Mandelblättchen | Flaked almonds | Almendra laminada ; 600 ; 24 ; EL=6 ; N:53/5/4.5/10/0
Pinienkerne | Pine nuts | Piñones ; 680 ; 14 ; EL=10 ; N:68/4/3.5/4/0
Sonnenblumenkerne | Sunflower seeds | Pipas de girasol peladas ; 590 ; 22 ; EL=10 ; N:49/12/2.5/9/0
Kürbiskerne | Pumpkin seeds | Semillas de calabaza ; 570 ; 30 ; EL=10 ; N:49/10/1.5/6/0
Sesam | Sesame seeds | Sésamo ; 580 ; 18 ; TL=3 | EL=9 ; N:50/10/0.5/12/0.1
Walnüsse (gehackt) | Chopped walnuts | Nueces picadas ; 680 ; 15 ; EL=8 ; N:65/7/2.6/6.7/0
Rosinen (Backen) | Baking raisins | Pasas para repostería ; 300 ; 2.5 ; EL=12 ; N:0.5/68/65/4/0.1
Rapsöl | Rapeseed oil | Aceite de colza ; 900 ; 0 ; TL=5 | EL=12 ; N:100/0/0/0/0
Sonnenblumenöl | Sunflower oil | Aceite de girasol ; 900 ; 0 ; TL=5 | EL=12 ; N:100/0/0/0/0
Sesamöl | Sesame oil | Aceite de sésamo ; 900 ; 0 ; TL=5 | EL=12 ; N:100/0/0/0/0
Walnussöl | Walnut oil | Aceite de nuez ; 900 ; 0 ; EL=12 ; N:100/0/0/0/0
Leinöl | Linseed oil | Aceite de linaza ; 900 ; 0 ; EL=12 ; N:100/0/0/0/0
Bratöl / Frittierfett | Frying oil | Aceite para freír ; 900 ; 0 ; EL=12 ; N:100/0/0/0/0
Butterschmalz | Clarified butter | Mantequilla clarificada ; 900 ; 0 ; TL=5 | EL=12 ; N:99.5/0/0/0/0
Ghee | Ghee | Ghee ; 900 ; 0 ; TL=5 | EL=12 ; N:99.5/0/0/0/0
Schmalz | Lard | Manteca ; 900 ; 0 ; EL=12 ; N:99.5/0/0/0/0
Sprühöl | Cooking spray | Aceite en spray ; 800 ; 0 ; Sprühstoß=0.3 ; N:89/0/0/0/0
Olivenöl extra vergine | Extra virgin olive oil | Aceite de oliva virgen extra ; 900 ; 0 ; TL=5 | EL=12 ; N:100/0/0/0/0
Fertig-Blätterteig | Ready-made puff pastry | Hojaldre ; 400 ; 5 ; Packung=275 | Viertel=70 ; N:25/34/2/2/1
Fertig-Pizzateig | Ready-made pizza dough | Masa de pizza ; 270 ; 7 ; Packung=400 ; N:9/45/3/2/1.2
Fertig-Mürbeteig | Ready-made shortcrust | Masa quebrada ; 440 ; 6 ; Packung=275 ; N:25/47/15/2/0.6
Yufka-Teig | Filo / yufka pastry | Pasta filo ; 300 ; 8 ; Blatt=30 ; N:5/55/1/2.5/1.2
Wan-Tan-Blätter | Wonton wrappers | Obleas wonton ; 290 ; 9 ; Stück=8 ; N:1.5/58/1/2/1.2
Reispapier | Rice paper | Papel de arroz ; 340 ; 0.5 ; Blatt=9 ; N:0.5/84/0/1/0.5
Lasagneplatten | Lasagne sheets | Láminas de lasaña ; 355 ; 12 ; Platte=20 ; N:1.5/71/3.5/3/0
Cannelloni (roh) | Cannelloni (uncooked) | Canelones crudos ; 355 ; 12 ; Stück=8 ; N:1.5/71/3.5/3/0
Brühwürfel | Stock cube | Pastilla de caldo ; 250 ; 10 ; Würfel=10 ; N:15/15/5/0/55
Gemüsebrühe (Pulver) | Vegetable stock powder | Caldo de verduras en polvo ; 230 ; 8 ; TL=5 | EL=12 ; N:6/30/12/1/45
Hühnerbrühe (Pulver) | Chicken stock powder | Caldo de pollo en polvo ; 250 ; 10 ; TL=5 ; N:7/25/10/0.5/48
Saucenbinder | Sauce thickener | Espesante para salsas ; 400 ; 0 ; EL=8 ; N:0/95/0/1/0.1
Fix-Tüte (Würzmischung) | Seasoning mix packet | Sobre de condimento ; 320 ; 8 ; Tüte=40 | Portion=10 ; N:3/60/15/5/12
Instant-Kaffeepulver | Instant coffee | Café soluble ; 350 ; 12 ; TL=2 ; N:0.2/60/3/30/0.2
Kaffeesahne | Coffee creamer | Leche para café ; 120 ; 3.5 ; Portion=10 ; N:10/4/4/0/0.1
Kaffeeweißer (Pulver) | Coffee whitener | Blanqueador de café ; 540 ; 3 ; TL=3 ; N:35/55/50/0/0.5
Kakaopulver (Instant, Kaba/Nesquik) | Instant cocoa (Nesquik) | Cacao soluble (Nesquik) ; 380 ; 4 ; TL=6 | EL=15 ; N:2/85/80/4/0.1
Proteinpulver (vegan) | Vegan protein powder | Proteína vegana en polvo ; 380 ; 75 ; Messlöffel=30 ; N:6/6/1/3/1.5
Kollagenpulver | Collagen powder | Colágeno en polvo ; 360 ; 90 ; Messlöffel=10 ; N:0/0/0/0/0.5
Speisestärke (Maisstärke) | Cornflour | Maicena ; 350 ; 0.3 ; TL=3 | EL=10 ; N:0.1/86/0/1/0
Semmelbrösel | Breadcrumbs | Pan rallado ; 350 ; 11 ; EL=10 ; N:3/70/4/4/1.2
Cornflakes (ungesüßt, zum Panieren) | Unsweetened cornflakes (for breading) | Copos de maíz sin azúcar ; 370 ; 7 ; Handvoll=20 ; N:1/84/6/3/1.2
Eiklar (flüssig) | Liquid egg white | Clara de huevo líquida ; 48 ; 11 ; Schuss=50 | Packung=500 ; N:0.2/0.7/0.7/0/0.4
Vollei | Whole egg | Huevo entero ; 155 ; 12.5 ; Stück (M)=58 ; N:10/0.7/0.7/0/0.35
Mehl (Universal / glatt) | Plain flour | Harina común ; 350 ; 10 ; EL=10 ; N:1/72/0.5/4/0
Haferflocken (kernig) | Jumbo rolled oats | Copos de avena gruesos ; 370 ; 13.5 ; EL=10 | Portion=50 ; N:7/59/1/10/0
Haferkleie | Oat bran | Salvado de avena ; 320 ; 17 ; EL=8 ; N:7/50/1/25/0
Flohsamenschalen | Psyllium husk | Cáscara de psyllium ; 200 ; 2 ; TL=4 ; N:1/5/0/85/0
Mandeln (ganz) | Whole almonds | Almendras enteras ; 600 ; 24 ; Stück=1.2 | Handvoll=30 ; N:52/6/4.5/12/0
Mandeln (gehobelt) | Flaked almonds | Almendras laminadas ; 600 ; 24 ; EL=6 ; N:52/6/4.5/12/0
Cashewkerne | Cashew nuts | Anacardos ; 570 ; 18 ; Handvoll=30 | EL=10 ; N:44/30/6/3/0
Erdnüsse (ungesalzen) | Unsalted peanuts | Cacahuetes sin sal ; 570 ; 25 ; Handvoll=30 ; N:48/12/4/8/0
Kokosöl (nativ) | Virgin coconut oil | Aceite de coco virgen ; 900 ; 0 ; TL=5 | EL=12 ; N:100/0/0/0/0
Rapsöl (kalt gepresst) | Cold-pressed rapeseed oil | Aceite de colza prensado en frío ; 900 ; 0 ; TL=5 | EL=12 ; N:100/0/0/0/0
Kürbiskernöl | Pumpkin seed oil | Aceite de pepitas de calabaza ; 900 ; 0 ; EL=12 ; N:100/0/0/0/0
Ananas (Dose, im eigenen Saft) | Canned pineapple (in juice) | Piña en su jugo ; 55 ; 0.4 ; Dose (abgetropft)=340 | Scheibe=40 ; N:0.1/13/12/1/0
Ananassaft (aus der Dose) | Pineapple juice from the can | Jugo de piña de lata ; 50 ; 0.3 ; EL=15 | Portion=100 ; N:0.1/12/11/0.1/0
Gemüsebrühe (zubereitet) | Vegetable stock | Caldo de verduras ; 5 ; 0.3 ; Tasse=250 | Liter=1000 ; N:0.1/0.6/0.3/0/0.8
Hühnerbrühe (zubereitet) | Chicken stock | Caldo de pollo ; 7 ; 0.8 ; Tasse=250 | Liter=1000 ; N:0.2/0.5/0.2/0/0.8
Rinderbrühe (zubereitet) | Beef stock | Caldo de carne ; 7 ; 0.8 ; Tasse=250 | Liter=1000 ; N:0.2/0.5/0.2/0/0.8
Ketjap Manis | Kecap manis | Kecap manis ; 280 ; 3 ; EL=15 ; N:0.3/65/60/0.5/9
Pfefferkörner | Peppercorns | Granos de pimienta ; 250 ; 10 ; TL=3 ; N:3/38/0.6/25/0.1
Zimt (gemahlen) | Ground cinnamon | Canela molida ; 250 ; 4 ; TL=3 ; N:1/28/2/53/0
Strudelteig | Strudel pastry | Masa de strudel ; 290 ; 7 ; Packung=250 | Blatt=60 ; N:3/58/1/2.5/1
Mandeln gemahlen | Ground almonds | Almendra molida ; 600 ; 24 ; EL=8 ; N:52/6/4.5/12/0
Risottoreis (roh) | Risotto rice (uncooked) | Arroz para risotto crudo ; 350 ; 7 ; Portion=80 ; N:0.7/78/0.2/1.4/0
Marillenmarmelade | Apricot jam | Mermelada de albaricoque ; 250 ; 0.4 ; EL=20 | TL=8 ; N:0.1/61/58/1/0
Glühweingewürz | Mulling spices | Especias para vino caliente ; 250 ; 4 ; Beutel=3 ; N:4/50/3/30/0.1
Mohn (gemahlen) | Ground poppy seeds | Amapola molida ; 525 ; 18 ; EL=10 ; N:42/4/4/20/0
Gemahlene Haselnüsse | Ground hazelnuts | Avellana molida ; 650 ; 15 ; EL=8 ; N:61/10/4/8/0
Tapiokastärke | Tapioca starch | Almidón de tapioca ; 355 ; 0.2 ; EL=10 ; N:0/88/0/1/0
Maismehl (vorgekocht, für Arepas) | Pre-cooked corn flour (for arepas) | Harina de maíz precocida ; 360 ; 7 ; Portion=75 ; N:2/76/1/7/0
Chipotle in Adobo | Chipotle in adobo | Chipotle en adobo ; 90 ; 1.5 ; EL=15 ; N:3/12/6/4/3
Hartweizengrieß | Semolina | Sémola de trigo duro ; 350 ; 12 ; EL=12 ; N:1.5/69/0.5/4/0
Blätterteig | Puff pastry | Hojaldre ; 400 ; 6 ; Rolle=275 ; N:25/34/2/2/1
Tahini (Sesammus) | Tahini (sesame paste) | Tahini (pasta de sésamo) ; 600 ; 18 ; EL=15 ; N:54/10/0.5/9/0
Kokosmilch light | Light coconut milk | Leche de coco light ; 75 ; 0.8 ; Dose=400 | EL=15 ; N:7/2/1.5/0/0
Fischsauce | Fish sauce | Salsa de pescado ; 35 ; 5 ; TL=6 | EL=18 ; N:0/3.5/3.5/0/25
Panko (Paniermehl) | Panko breadcrumbs | Pan rallado panko ; 370 ; 11 ; EL=8 ; N:3/75/4/3/1
Leinsamen geschrotet | Ground flaxseed | Linaza molida ; 530 ; 18 ; EL=10 ; N:42/2/1.5/39/0.1
Hanfsamen geschält | Hulled hemp seeds | Semillas de cáñamo peladas ; 590 ; 31 ; EL=10 ; N:49/5/1.5/4/0
Erythrit (Zuckerersatz) | Erythritol (sweetener) | Eritritol (edulcorante) ; 0 ; 0 ; TL=4 | EL=12 ; N:0/0/0/0/0
Xylit / Birkenzucker | Xylitol (birch sugar) | Xilitol (azúcar de abedul) ; 240 ; 0 ; TL=4 | EL=12 ; N:0/100/0/0/0
Proteinpulver Vanille (Whey) | Vanilla whey protein powder | Proteína whey vainilla (polvo) ; 380 ; 75 ; Messlöffel=30 ; N:6/7/5/1/0.5
Proteinpulver vegan (Erbse/Reis) | Vegan protein powder (pea/rice) | Proteína vegana en polvo (guisante/arroz) ; 380 ; 72 ; Messlöffel=30 ; N:6/6/1/3/1.5
Kakaonibs | Cacao nibs | Nibs de cacao ; 600 ; 13 ; EL=10 ; N:52/13/1/33/0
Backkakao (stark entölt) | Cocoa powder (low fat) | Cacao en polvo desgrasado ; 355 ; 27 ; EL=7 ; N:11/15/1/32/0.1

@Gewürze & Kräuter | Spices & herbs | Especias y hierbas ; 🌿
Salz | Salt | Sal ; 0 ; 0 ; Prise=0.5 | TL=6 ; N:0/0/0/0/100
Pfeffer (schwarz) | Black pepper | Pimienta negra ; 255 ; 10 ; Prise=0.3 | TL=2.5 ; N:3/38/0.6/25/0.1
Pfeffer (weiß) | White pepper | Pimienta blanca ; 295 ; 10 ; Prise=0.3 | TL=2.5 ; N:2/49/0/26/0
Paprikapulver (edelsüß) | Sweet paprika | Pimentón dulce ; 290 ; 14 ; Prise=0.3 | TL=2.5 | EL=7 ; N:13/22/10/35/0.2
Paprikapulver (rosenscharf) | Hot paprika | Pimentón picante ; 290 ; 14 ; Prise=0.3 | TL=2.5 ; N:13/22/10/35/0.2
Rauchpaprika | Smoked paprika | Pimentón de la Vera ; 290 ; 14 ; TL=2.5 ; N:13/22/10/35/0.2
Currypulver | Curry powder | Curry en polvo ; 325 ; 14 ; TL=2 | EL=6 ; N:14/25/3/33/0.1
Kurkuma | Turmeric | Cúrcuma ; 310 ; 10 ; TL=3 ; N:3/44/3/21/0.1
Kreuzkümmel | Cumin | Comino ; 375 ; 18 ; TL=2 ; N:22/34/2/10/0.4
Kümmel | Caraway | Alcaravea ; 333 ; 20 ; TL=2 ; N:15/12/0.6/38/0
Koriander (gemahlen) | Ground coriander | Cilantro molido ; 300 ; 12 ; TL=2 ; N:18/13/0/42/0.1
Zimt | Cinnamon | Canela ; 250 ; 4 ; Prise=0.3 | TL=2.5 ; N:1/28/2/53/0
Muskatnuss | Nutmeg | Nuez moscada ; 525 ; 6 ; Prise=0.3 | TL=2 ; N:36/28/3/21/0
Ingwer (gemahlen) | Ground ginger | Jengibre molido ; 335 ; 9 ; TL=2 ; N:4/58/3/14/0.1
Knoblauchpulver | Garlic powder | Ajo en polvo ; 330 ; 17 ; TL=3 ; N:0.7/63/2/9/0.1
Zwiebelpulver | Onion powder | Cebolla en polvo ; 340 ; 10 ; TL=2.5 ; N:1/68/7/6/0.1
Chiliflocken | Chilli flakes | Copos de chile ; 315 ; 12 ; Prise=0.3 | TL=1.5 ; N:14/25/10/34/0.1
Chilipulver | Chilli powder | Chile en polvo ; 280 ; 13 ; TL=2.5 ; N:14/25/7/35/2.5
Cayennepfeffer | Cayenne pepper | Cayena ; 320 ; 12 ; Prise=0.3 | TL=2 ; N:17/30/10/27/0.1
Oregano (getrocknet) | Dried oregano | Orégano seco ; 265 ; 9 ; TL=1 ; N:4/26/4/43/0
Basilikum (getrocknet) | Dried basil | Albahaca seca ; 230 ; 23 ; TL=1 ; N:4/10/2/38/0.2
Thymian (getrocknet) | Dried thyme | Tomillo seco ; 275 ; 9 ; TL=1 ; N:7/24/2/37/0.1
Rosmarin (getrocknet) | Dried rosemary | Romero seco ; 330 ; 5 ; TL=1.2 ; N:15/21/0/43/0.1
Majoran (getrocknet) | Dried marjoram | Mejorana seca ; 270 ; 13 ; TL=1 ; N:7/20/4/40/0.2
Kräuter der Provence | Herbes de Provence | Hierbas provenzales ; 260 ; 9 ; TL=1.5 ; N:6/25/3/37/0.1
Italienische Kräuter | Italian herbs | Hierbas italianas ; 260 ; 10 ; TL=1.5 ; N:6/25/3/37/0.1
Petersilie (getrocknet) | Dried parsley | Perejil seco ; 290 ; 27 ; TL=1 ; N:5/21/7/27/1.1
Lorbeerblatt | Bay leaf | Hoja de laurel ; 315 ; 8 ; Blatt=0.2 ; N:8/48/0/26/0.1
Gewürznelken | Cloves | Clavo ; 275 ; 6 ; Stück=0.1 | TL=2 ; N:13/31/2/34/0.6
Kardamom | Cardamom | Cardamomo ; 310 ; 11 ; TL=2 ; N:7/41/0/28/0
Sternanis | Star anise | Anís estrellado ; 340 ; 18 ; Stück=0.5 ; N:16/35/0/15/0
Garam Masala | Garam masala | Garam masala ; 380 ; 14 ; TL=2 ; N:15/45/5/15/0.2
Ras el Hanout | Ras el hanout | Ras el hanout ; 330 ; 12 ; TL=2 ; N:12/40/5/20/0.5
Za'atar | Za'atar | Za'atar ; 300 ; 10 ; TL=2 ; N:12/35/3/20/2
Gyros-Gewürz | Gyros seasoning | Especias para gyros ; 280 ; 10 ; TL=3 ; N:8/40/8/20/20
Hähnchen-Gewürz | Chicken seasoning | Especias para pollo ; 270 ; 9 ; TL=3 ; N:6/40/15/10/35
Grillgewürz | BBQ rub | Especias para barbacoa ; 250 ; 8 ; TL=3 ; N:6/40/15/10/35
Pizzagewürz | Pizza seasoning | Especias para pizza ; 260 ; 10 ; TL=1.5 ; N:6/40/5/30/8
Taco-Gewürz | Taco seasoning | Especias para tacos ; 300 ; 8 ; TL=3 | Tüte=30 ; N:10/45/8/15/15
Vanilleschote | Vanilla pod | Vaina de vainilla ; 290 ; 3 ; Stück=3 ; N:0.5/50/10/10/0
Vanilleextrakt | Vanilla extract | Extracto de vainilla ; 290 ; 0 ; TL=4 ; N:0.1/13/13/0/0
Senfkörner | Mustard seeds | Semillas de mostaza ; 510 ; 26 ; TL=3 ; N:36/28/7/15/0
Fenchelsamen | Fennel seeds | Semillas de hinojo ; 345 ; 16 ; TL=2 ; N:15/13/0/40/0.2
Safran | Saffron | Azafrán ; 310 ; 11 ; Prise=0.05 ; N:6/65/0/4/0.4
Kräutersalz | Herb salt | Sal de hierbas ; 0 ; 0 ; Prise=0.5 | TL=6 ; N:0/2/0/0/90
Petersilie (frisch) | Fresh parsley | Perejil fresco ; 36 ; 3 ; EL gehackt=4 | Bund=30 ; N:0.8/6/0.9/3.3/0.1
Schnittlauch | Chives | Cebollino ; 30 ; 3.3 ; EL=4 | Bund=25 ; N:0.7/4/1.9/2.5/0
Dill (frisch) | Fresh dill | Eneldo fresco ; 43 ; 3.5 ; EL=3 | Bund=25 ; N:1.1/7/0/2/0.2
Koriander (frisch) | Fresh coriander | Cilantro fresco ; 23 ; 2.1 ; EL=3 | Bund=25 ; N:0.5/4/0.9/2.8/0.1
Basilikum (frisch) | Fresh basil | Albahaca fresca ; 23 ; 3.2 ; Blatt=0.5 | Handvoll=10 ; N:0.6/2.7/0.3/1.6/0
Minze (frisch) | Fresh mint | Menta fresca ; 70 ; 3.8 ; Blatt=0.3 | Handvoll=10 ; N:0.9/15/0/8/0.1
Thymian (frisch) | Fresh thyme | Tomillo fresco ; 100 ; 5.6 ; Zweig=0.5 ; N:1.7/24/0/14/0
Rosmarin (frisch) | Fresh rosemary | Romero fresco ; 130 ; 3.3 ; Zweig=1 ; N:5.9/21/0/14/0.1
Salbei (frisch) | Fresh sage | Salvia fresca ; 315 ; 10 ; Blatt=0.3 ; N:13/20/2/40/0
Zitronengras | Lemongrass | Hierba limón ; 100 ; 1.8 ; Stange=20 ; N:0.5/25/0/1/0
TK-Kräuter (8-Kräuter) | Frozen mixed herbs | Hierbas congeladas ; 40 ; 3 ; EL=5 ; N:0.7/5/1/3/0.1
Paprikapulver (geräuchert) | Smoked paprika powder | Pimentón ahumado ; 290 ; 14 ; TL=2.5 ; N:13/22/10/35/0.2
Hähnchengewürz (Grill) | Chicken grill seasoning | Especias para pollo a la parrilla ; 270 ; 9 ; TL=3 ; N:6/40/15/10/35
Steakgewürz | Steak seasoning | Especias para carne ; 250 ; 8 ; TL=3 ; N:6/40/10/10/40
Fischgewürz | Fish seasoning | Especias para pescado ; 250 ; 8 ; TL=3 ; N:4/40/10/10/40
Kartoffelgewürz | Potato seasoning | Especias para patatas ; 260 ; 8 ; TL=3 ; N:5/45/10/10/35
Gemüsegewürz | Vegetable seasoning | Especias para verduras ; 250 ; 8 ; TL=3 ; N:4/45/15/10/35
Knoblauchzehe | Garlic clove | Diente de ajo ; 149 ; 6.4 ; Stück=4 ; N:0.5/30/1/2.1/0
Ingwer (gerieben) | Grated ginger | Jengibre rallado ; 80 ; 1.8 ; TL=4 | EL=10 ; N:0.8/16/1.7/2/0
Chili (getrocknet) | Dried chilli | Guindilla seca ; 320 ; 12 ; Stück=1 ; N:14/25/10/34/0.1
Zimt-Zucker | Cinnamon sugar | Azúcar con canela ; 390 ; 0.4 ; TL=4 ; N:0.3/97/96/2/0
Muskatnuss (gerieben) | Grated nutmeg | Nuez moscada rallada ; 525 ; 6 ; Prise=0.3 ; N:36/28/3/21/0
Kräuter (gemischt, frisch) | Mixed fresh herbs | Hierbas frescas variadas ; 40 ; 3 ; EL=4 | Handvoll=10 ; N:0.7/5/1/3/0.1


@Asiatisch | Asian | Asiático ; 🥢
Nori-Blatt | Nori sheet | Hoja de nori ; 330 ; 40 ; Blatt=3 ; N:4/40/3/30/1.5
Wakame (getrocknet) | Dried wakame | Wakame seco ; 250 ; 15 ; EL=3 ; N:3/30/3/40/8
Wakame-Salat | Wakame salad | Ensalada de wakame ; 70 ; 1.5 ; Portion=100 ; N:3/9/6/3/2.5
Algensalat (Seetang) | Seaweed salad | Ensalada de algas ; 70 ; 1.5 ; Portion=100 ; N:3/9/6/3/2.5
Miso-Paste | Miso paste | Pasta de miso ; 200 ; 12 ; EL=18 | TL=6 ; N:6/26/6/5/11
Misosuppe | Miso soup | Sopa de miso ; 20 ; 1.5 ; Schale=250 ; N:0.6/2/0.5/0.5/1
Misosuppe (Instant) | Instant miso soup | Sopa de miso instantánea ; 330 ; 20 ; Beutel=10 ; N:9/40/10/5/40
Dashi (zubereitet) | Dashi stock | Caldo dashi ; 3 ; 0.4 ; Tasse=250 ; N:0/0.2/0/0/0.3
Mirin | Mirin | Mirin ; 240 ; 0.3 ; EL=15 ; N:0/43/30/0/0.5
Reisessig | Rice vinegar | Vinagre de arroz ; 20 ; 0 ; EL=15 ; N:0/5/4/0/0
Sushi-Essig | Sushi vinegar | Vinagre para sushi ; 120 ; 0 ; EL=15 ; N:0/30/28/0/5
Sake | Sake | Sake ; 135 ; 0.5 ; Glas (100 ml)=100 ; N:0/5/0/0/0
Wasabi (Paste) | Wasabi paste | Pasta de wasabi ; 250 ; 3 ; TL=4 ; N:9/40/20/5/6
Ingwer (eingelegt, Sushi) | Pickled sushi ginger | Jengibre encurtido ; 50 ; 0.2 ; EL=10 ; N:0.2/12/10/1/2
Ponzu | Ponzu | Ponzu ; 60 ; 3 ; EL=15 ; N:0.2/10/6/0.2/6
Tonkatsu-Soße | Tonkatsu sauce | Salsa tonkatsu ; 130 ; 1 ; EL=15 ; N:0.2/30/25/1/5
Okonomiyaki-Soße | Okonomiyaki sauce | Salsa okonomiyaki ; 130 ; 1.5 ; EL=15 ; N:0.3/30/25/1/4
Japanische Mayonnaise (Kewpie) | Japanese mayonnaise (Kewpie) | Mayonesa japonesa (Kewpie) ; 700 ; 2 ; EL=15 ; N:75/2/1/0/1.6
Furikake | Furikake | Furikake ; 400 ; 20 ; TL=3 ; N:20/30/15/10/15
Shichimi Togarashi | Shichimi togarashi | Shichimi togarashi ; 350 ; 12 ; Prise=0.3 ; N:14/30/5/30/3
Katsuobushi (Bonitoflocken) | Bonito flakes | Copos de bonito ; 350 ; 75 ; EL=2 ; N:3/0.5/0/0/1.5
Udon-Nudeln (vorgekocht) | Udon noodles (pre-cooked) | Fideos udon precocidos ; 125 ; 3 ; Packung=200 ; N:0.5/26/0.5/1/0.3
Soba-Nudeln (roh) | Soba noodles (uncooked) | Fideos soba crudos ; 340 ; 13 ; Portion=90 ; N:2/70/2/4/1.5
Ramen-Nudeln (frisch) | Fresh ramen noodles | Fideos ramen frescos ; 280 ; 9 ; Portion=130 ; N:2/56/1/2/1
Glasnudeln (roh) | Glass noodles (uncooked) | Fideos de cristal crudos ; 350 ; 0.2 ; Portion=60 ; N:0.1/86/0/1/0
Reisbandnudeln (roh) | Flat rice noodles (uncooked) | Tallarines de arroz crudos ; 360 ; 6 ; Portion=80 ; N:0.6/80/0/1.5/0.1
Eiernudeln asiatisch (gekocht) | Cooked Asian egg noodles | Fideos de huevo cocidos ; 140 ; 5 ; Portion=200 ; N:1.5/27/0.5/1/0.2
Klebreis (roh) | Glutinous rice (uncooked) | Arroz glutinoso crudo ; 370 ; 7 ; Portion=80 ; N:0.6/81/0/1/0
Klebreis (gekocht) | Cooked glutinous rice | Arroz glutinoso cocido ; 100 ; 2 ; Portion=200 ; N:0.2/22/0/0.5/0
Tempura-Mehl | Tempura flour | Harina para tempura ; 350 ; 8 ; EL=10 ; N:1.5/76/1/2/1
Gyoza-Teigblätter | Gyoza wrappers | Obleas para gyoza ; 280 ; 9 ; Stück=6 ; N:1/58/1/2/1
Tofu (fest) | Firm tofu | Tofu firme ; 145 ; 15 ; Packung=400 | Portion=150 ; N:8.5/2/0.5/2/0
Tofu (frittiert) | Fried tofu | Tofu frito ; 270 ; 17 ; Portion=100 ; N:20/9/1/1/0.1
Edamame (TK, geschält) | Shelled frozen edamame | Edamame pelado congelado ; 120 ; 12 ; Portion=100 ; N:5/9/2/5/0
Kimchi | Kimchi | Kimchi ; 25 ; 1.5 ; Portion=80 | Glas=300 ; N:0.5/3/2/2/1.5
Gochugaru (Chiliflocken) | Gochugaru (chilli flakes) | Gochugaru ; 290 ; 12 ; TL=2 ; N:10/35/10/35/0.1
Doenjang (Sojabohnenpaste) | Doenjang (soybean paste) | Doenjang ; 190 ; 12 ; EL=18 ; N:6/20/6/6/12
Koreanische BBQ-Soße | Korean BBQ sauce | Salsa barbacoa coreana ; 200 ; 2 ; EL=20 ; N:1/45/40/1/4
Tteok (Reiskuchen) | Tteok (rice cakes) | Tteok (pastelitos de arroz) ; 230 ; 4 ; Portion=150 ; N:0.5/50/0/1/0.3
Rote Currypaste | Red curry paste | Pasta de curry rojo ; 140 ; 3 ; TL=8 | EL=15 ; N:9/12/5/4/7
Grüne Currypaste | Green curry paste | Pasta de curry verde ; 130 ; 3 ; TL=8 | EL=15 ; N:8/12/4/4/7
Gelbe Currypaste | Yellow curry paste | Pasta de curry amarillo ; 150 ; 3 ; TL=8 | EL=15 ; N:10/13/5/4/7
Massaman-Currypaste | Massaman curry paste | Pasta de curry massaman ; 200 ; 4 ; EL=15 ; N:15/15/7/4/5
Tamarindenpaste | Tamarind paste | Pasta de tamarindo ; 240 ; 2.8 ; EL=15 ; N:0.6/63/50/5/0.1
Palmzucker | Palm sugar | Azúcar de palma ; 380 ; 0.4 ; EL=12 ; N:0/95/90/0/0
Süße Chilisoße | Sweet chilli sauce | Salsa de chile dulce ; 230 ; 0.5 ; EL=15 ; N:0.5/56/54/1/2.5
Thai-Basilikum | Thai basil | Albahaca tailandesa ; 25 ; 3 ; Handvoll=10 ; N:0.6/2.7/0.3/1.6/0
Kaffirlimettenblätter | Kaffir lime leaves | Hojas de lima kaffir ; 40 ; 2 ; Blatt=0.3 ; N:0.5/10/0/5/0
Galgant | Galangal | Galanga ; 70 ; 1 ; Stück=10 ; N:0.5/15/1/2/0
Erdnüsse (geröstet, ungesalzen) | Roasted unsalted peanuts | Cacahuetes tostados sin sal ; 590 ; 25 ; EL=10 | Handvoll=30 ; N:49/12/4/8/0
Röstzwiebeln | Crispy fried onions | Cebolla frita crujiente ; 600 ; 6 ; EL=5 ; N:44/44/8/4/1
Krupuk (Krabbenchips) | Prawn crackers | Chips de gambas ; 520 ; 3 ; Handvoll=15 | Tüte=75 ; N:28/64/3/1/2
Bambussprossen (Dose) | Bamboo shoots (canned) | Brotes de bambú en lata ; 20 ; 2 ; Portion=100 ; N:0.3/3/1/2/0.3
Wasserkastanien (Dose) | Water chestnuts (canned) | Castañas de agua en lata ; 55 ; 1 ; Portion=100 ; N:0.1/12/3/2.5/0
Mu-Err-Pilze (getrocknet) | Dried wood ear mushrooms | Setas oreja de Judas secas ; 280 ; 10 ; Handvoll=10 ; N:1/25/0/70/0.1
Lotuswurzel | Lotus root | Raíz de loto ; 75 ; 2.6 ; Portion=100 ; N:0.1/17/0.5/5/0.1
Daikon-Rettich | Daikon radish | Daikon ; 18 ; 0.6 ; Portion=100 ; N:0.1/4/2.5/1.6/0
Thai-Aubergine | Thai aubergine | Berenjena tailandesa ; 25 ; 1 ; Portion=100 ; N:0.2/6/3/3/0
Chinesischer Brokkoli (Gai Lan) | Chinese broccoli | Brócoli chino ; 22 ; 1.1 ; Portion=150 ; N:0.7/4/1/2.5/0
Wasserspinat | Water spinach | Espinaca de agua ; 19 ; 2.6 ; Portion=150 ; N:0.2/3/0.5/2/0.3
Schwarze Bohnensoße | Black bean sauce | Salsa de soja negra ; 160 ; 6 ; EL=15 ; N:4/20/10/3/10
Chiliöl (Lao Gan Ma) | Chilli crisp oil (Lao Gan Ma) | Aceite de chile crujiente (Lao Gan Ma) ; 600 ; 4 ; TL=5 | EL=12 ; N:60/8/3/3/2
Sichuanpfeffer | Sichuan pepper | Pimienta de Sichuan ; 300 ; 11 ; TL=2 ; N:9/50/0/25/0
Fünf-Gewürze-Pulver | Five-spice powder | Cinco especias chinas ; 350 ; 10 ; TL=2 ; N:11/60/5/25/0.1
Pflaumensoße | Plum sauce | Salsa de ciruela ; 220 ; 0.5 ; EL=15 ; N:0.2/53/50/1/1.5
Lee Kum Kee Austernsoße | Lee Kum Kee oyster sauce | Salsa de ostras Lee Kum Kee ; 110 ; 2 ; EL=15 ; N:0.3/24/10/0.3/10
Kikkoman Teriyaki-Marinade | Kikkoman teriyaki marinade | Marinada teriyaki Kikkoman ; 120 ; 5 ; EL=15 ; N:0.1/22/18/0/9
Indomie Mi Goreng | Indomie Mi Goreng | Indomie Mi Goreng ; 470 ; 9 ; Packung=80 ; N:20/62/3/3/6
Mama Instantnudeln (Huhn) | Mama instant noodles (chicken) | Fideos instantáneos Mama (pollo) ; 460 ; 9 ; Packung=55 ; N:20/62/3/3/6
Shin Ramyun | Shin Ramyun | Shin Ramyun ; 440 ; 8 ; Packung=120 ; N:16/66/4/3/5.5
Buldak Hot Chicken Ramen | Buldak hot chicken ramen | Ramen picante Buldak ; 440 ; 9 ; Packung=140 ; N:15/66/8/3/4
Nissin Demae Ramen | Nissin Demae Ramen | Nissin Demae Ramen ; 450 ; 9 ; Packung=100 ; N:20/62/3/3/6
Koka Instantnudeln | Koka instant noodles | Fideos instantáneos Koka ; 450 ; 9 ; Packung=85 ; N:20/62/3/3/6
Pocky Schoko | Pocky chocolate | Pocky chocolate ; 480 ; 7 ; Packung=47 | Stick=1.2 ; N:18/70/35/3/0.5
Pocky Erdbeer | Pocky strawberry | Pocky fresa ; 490 ; 6 ; Packung=45 ; N:20/71/38/1.5/0.5
Yan Yan | Yan Yan | Yan Yan ; 520 ; 6 ; Packung=44 ; N:28/60/30/1.5/0.7
Hello Panda | Hello Panda | Hello Panda ; 500 ; 6 ; Packung=50 ; N:25/62/28/2/0.6
Koala's March | Koala's March | Koala's March ; 520 ; 5 ; Packung=37 ; N:28/62/30/2/0.6
Mochi (Eis) | Mochi ice cream | Mochi helado ; 200 ; 3 ; Stück=35 ; N:5/37/26/0.5/0.1
Mochi (Daifuku) | Mochi (daifuku) | Mochi (daifuku) ; 240 ; 4 ; Stück=50 ; N:1/54/30/2/0.1
Dorayaki | Dorayaki | Dorayaki ; 280 ; 6 ; Stück=80 ; N:4/55/30/2/0.3
Matcha-Pulver | Matcha powder | Té matcha en polvo ; 320 ; 30 ; TL=2 ; N:5/39/0/38/0
Bubble Tea (Milchtee mit Tapioka) | Bubble tea (milk tea with tapioca) | Bubble tea con tapioca ; 80 ; 1 ; Becher=500 ; N:2/15/11/0.2/0.1
Bubble Tea (Fruchttee) | Fruit bubble tea | Bubble tea de frutas ; 60 ; 0 ; Becher=500 ; N:0/15/12/0.1/0
Ramune (Limonade) | Ramune soda | Refresco Ramune ; 45 ; 0 ; Flasche=200 ; N:0/11/11/0/0
Calpis / Calpico | Calpis | Calpis ; 45 ; 0.3 ; Dose=350 ; N:0/11/11/0/0
Aloe-Drink (OKF) | OKF aloe drink | Bebida de aloe OKF ; 40 ; 0 ; Flasche=500 ; N:0/10/9/0/0
Kokosnusswasser (Dose) | Canned coconut water | Agua de coco en lata ; 20 ; 0.2 ; Dose=320 ; N:0.2/4/3.5/0.3/0.1
Sojamilch (gesüßt, asiatisch) | Sweetened soy milk (Asian) | Leche de soja dulce ; 50 ; 3 ; Packung=250 ; N:1.5/6/5/0.5/0.1
Grasgelee-Drink | Grass jelly drink | Bebida de gelatina de hierba ; 40 ; 0 ; Dose=300 ; N:0/10/9/0/0
Yum Yum Instantnudeln Ente | Yum Yum instant noodles duck | Yum Yum fideos instantáneos pato ; 460 ; 9 ; Packung=60 ; N:20/61/3/3/6
Yum Yum Instantnudeln Rind | Yum Yum instant noodles beef | Yum Yum fideos instantáneos ternera ; 460 ; 9 ; Packung=60 ; N:20/61/3/3/6
Yum Yum Instantnudeln Garnele | Yum Yum instant noodles shrimp | Yum Yum fideos instantáneos gamba ; 455 ; 9 ; Packung=60 ; N:20/61/3/3/6
Yum Yum Instantnudeln Gemüse | Yum Yum instant noodles vegetable | Yum Yum fideos instantáneos verduras ; 455 ; 8.5 ; Packung=60 ; N:20/61/3/3/6
Yum Yum Instantnudeln Curry | Yum Yum instant noodles curry | Yum Yum fideos instantáneos curry ; 460 ; 9 ; Packung=60 ; N:20/61/3/3/6
Yum Yum Instantnudeln Tom Yum | Yum Yum instant noodles tom yum | Yum Yum fideos instantáneos tom yum ; 455 ; 9 ; Packung=60 ; N:20/61/3/3/6
Yum Yum Cup Huhn | Yum Yum cup chicken | Yum Yum vaso pollo ; 450 ; 9 ; Becher=70 ; N:20/61/3/3/6
Nissin Cup Noodles Huhn | Nissin Cup Noodles chicken | Nissin Cup Noodles pollo ; 445 ; 9 ; Becher=63 ; N:20/61/3/3/6
Nissin Cup Noodles Shrimp | Nissin Cup Noodles shrimp | Nissin Cup Noodles gamba ; 440 ; 9 ; Becher=63 ; N:20/61/3/3/6
Nissin Cup Noodles Spicy Chili | Nissin Cup Noodles spicy chili | Nissin Cup Noodles chile picante ; 445 ; 9 ; Becher=63 ; N:20/61/3/3/6
Nissin Soba Classic | Nissin Soba classic | Nissin Soba clásico ; 450 ; 9 ; Packung=109 ; N:18/64/6/3/5
Nissin Soba Cup Classic | Nissin Soba cup classic | Nissin Soba vaso clásico ; 440 ; 8.5 ; Becher=90 ; N:18/63/7/3/5
Nissin Soba Cup Teriyaki | Nissin Soba cup teriyaki | Nissin Soba vaso teriyaki ; 440 ; 8.5 ; Becher=90 ; N:17/64/10/3/5
Nissin Soba Cup Chili | Nissin Soba cup chili | Nissin Soba vaso chile ; 440 ; 8.5 ; Becher=92 ; N:17/64/7/3/5
Nissin Demae Ramen Sesam | Nissin Demae Ramen sesame | Nissin Demae Ramen sésamo ; 460 ; 9.5 ; Packung=100 ; N:20/61/3/3/6
Nissin Demae Ramen Tonkotsu | Nissin Demae Ramen tonkotsu | Nissin Demae Ramen tonkotsu ; 460 ; 9.5 ; Packung=100 ; N:20/61/3/3/6
Nissin Raoh Tonkotsu | Nissin Raoh tonkotsu | Nissin Raoh tonkotsu ; 420 ; 10 ; Packung=97 ; N:14/64/4/3/5
Indomie Mi Goreng scharf | Indomie Mi Goreng hot | Indomie Mi Goreng picante ; 470 ; 9 ; Packung=80 ; N:20/61/3/3/6
Indomie Soto Ayam | Indomie Soto Ayam | Indomie Soto Ayam ; 450 ; 9 ; Packung=70 ; N:20/61/3/3/6
Nongshim Shin Ramyun | Nongshim Shin Ramyun | Nongshim Shin Ramyun ; 420 ; 8.5 ; Packung=120 ; N:16/66/4/3/5.5
Nongshim Shin Ramyun Cup | Nongshim Shin Ramyun cup | Nongshim Shin Ramyun vaso ; 420 ; 8.5 ; Becher=68 ; N:16/66/4/3/5.5
Nongshim Neoguri | Nongshim Neoguri | Nongshim Neoguri ; 410 ; 8 ; Packung=120 ; N:15/66/4/3/5
Nongshim Chapaghetti | Nongshim Chapaghetti | Nongshim Chapaghetti ; 430 ; 8.5 ; Packung=140 ; N:17/64/6/3/4.5
Nongshim Kimchi Ramyun | Nongshim Kimchi ramyun | Nongshim ramyun de kimchi ; 410 ; 8 ; Packung=120 ; N:15/66/4/3/5
Samyang Buldak Hot Chicken | Samyang Buldak hot chicken | Samyang Buldak pollo picante ; 380 ; 8.5 ; Packung=140 ; N:13/60/8/3/3.5
Samyang Buldak Carbonara | Samyang Buldak carbonara | Samyang Buldak carbonara ; 395 ; 8.5 ; Packung=130 ; N:14/61/8/3/3.5
Samyang Buldak 2x Spicy | Samyang Buldak 2x spicy | Samyang Buldak 2x picante ; 380 ; 8.5 ; Packung=140 ; N:13/60/8/3/3.5
Samyang Buldak Käse | Samyang Buldak cheese | Samyang Buldak queso ; 390 ; 8.5 ; Packung=140 ; N:14/60/8/3/3.5
Ottogi Jin Ramen mild | Ottogi Jin Ramen mild | Ottogi Jin Ramen suave ; 420 ; 8.5 ; Packung=120 ; N:16/64/4/3/5
Ottogi Jin Ramen scharf | Ottogi Jin Ramen spicy | Ottogi Jin Ramen picante ; 420 ; 8.5 ; Packung=120 ; N:16/64/4/3/5
Mama Instantnudeln Tom Yum Shrimp | Mama instant noodles tom yum shrimp | Mama fideos instantáneos tom yum gamba ; 460 ; 9 ; Packung=60 ; N:20/61/3/3/6
Mama Instantnudeln Ente | Mama instant noodles duck | Mama fideos instantáneos pato ; 460 ; 9 ; Packung=60 ; N:20/61/3/3/6
Mama Instantnudeln Schwein | Mama instant noodles pork | Mama fideos instantáneos cerdo ; 460 ; 9 ; Packung=60 ; N:20/61/3/3/6
Koka Instantnudeln Curry | Koka instant noodles curry | Koka fideos instantáneos curry ; 450 ; 9 ; Packung=85 ; N:20/61/3/3/6
Koka Instantnudeln Tom Yum | Koka instant noodles tom yum | Koka fideos instantáneos tom yum ; 450 ; 9 ; Packung=85 ; N:20/61/3/3/6
Maggi Magic Asia Nudel Snack Huhn | Maggi Magic Asia noodle snack chicken | Maggi Magic Asia fideos pollo ; 440 ; 9 ; Packung=62 ; N:20/61/3/3/6
Maggi Magic Asia Nudel Snack Ente | Maggi Magic Asia noodle snack duck | Maggi Magic Asia fideos pato ; 440 ; 9 ; Packung=62 ; N:20/61/3/3/6
Maggi Magic Asia Nudel Snack Curry | Maggi Magic Asia noodle snack curry | Maggi Magic Asia fideos curry ; 440 ; 9 ; Packung=62 ; N:20/61/3/3/6
Maggi Magic Asia Gebratene Nudeln Teriyaki | Maggi Magic Asia fried noodles teriyaki | Maggi Magic Asia fideos fritos teriyaki ; 430 ; 10 ; Packung=130 ; N:17/62/8/3/4
Knorr Asia Snack Nudeln Huhn | Knorr Asia snack noodles chicken | Knorr Asia fideos pollo ; 430 ; 10 ; Packung=70 ; N:17/60/4/3/5
Bamboo Garden Mie Nudeln Snack | Bamboo Garden mie noodle snack | Bamboo Garden fideos mie ; 440 ; 10 ; Packung=65 ; N:18/62/4/3/5
Instant-Udon (Becher) | Instant udon cup | Udon instantáneo (vaso) ; 380 ; 8 ; Becher=100 ; N:10/66/4/3/5
Instant-Pho (Becher) | Instant pho cup | Pho instantáneo (vaso) ; 380 ; 7 ; Becher=70 ; N:8/72/3/2/5
Instantnudeln (Eigenmarke, Hofer/Aldi/Lidl) | Instant noodles (store brand) | Fideos instantáneos (marca blanca) ; 455 ; 9 ; Packung=60 ; N:20/61/3/3/6

@Japanisch | Japanese | Japonés ; 🍣
Sushi Maki Lachs (Stück) | Salmon maki (piece) | Maki de salmón (pieza) ; 150 ; 5 ; Stück=25 ; N:2.5/26/5/1/0.8
Sushi Maki Gurke (Stück) | Cucumber maki (piece) | Maki de pepino (pieza) ; 130 ; 3 ; Stück=22 ; N:0.5/30/5/1/0.8
Sushi Maki Thunfisch (Stück) | Tuna maki (piece) | Maki de atún (pieza) ; 145 ; 6 ; Stück=25 ; N:1/27/5/1/0.8
Nigiri Lachs (Stück) | Salmon nigiri (piece) | Nigiri de salmón (pieza) ; 170 ; 7 ; Stück=35 ; N:3.5/26/5/0.5/0.8
Nigiri Thunfisch (Stück) | Tuna nigiri (piece) | Nigiri de atún (pieza) ; 150 ; 8 ; Stück=35 ; N:1/26/5/0.5/0.8
Nigiri Garnele (Stück) | Prawn nigiri (piece) | Nigiri de gamba (pieza) ; 140 ; 6 ; Stück=33 ; N:1/27/5/0.5/0.9
California Roll (Stück) | California roll (piece) | California roll (pieza) ; 170 ; 5 ; Stück=30 ; N:5/26/5/1.5/0.9
Inside-Out-Roll Lachs Avocado (Stück) | Salmon avocado inside-out roll (piece) | Uramaki de salmón y aguacate (pieza) ; 180 ; 6 ; Stück=30 ; N:6/25/5/1.5/0.8
Crunchy Roll (Stück) | Crunchy roll (piece) | Rollo crujiente (pieza) ; 220 ; 5 ; Stück=32 ; N:10/26/5/1/1
Temaki Lachs | Salmon temaki | Temaki de salmón ; 170 ; 7 ; Stück=110 ; N:3/27/5/1/0.9
Sashimi Lachs | Salmon sashimi | Sashimi de salmón ; 205 ; 20 ; Scheibe=15 | Portion=100 ; N:13/0/0/0/0.1
Sashimi Thunfisch | Tuna sashimi | Sashimi de atún ; 110 ; 24 ; Scheibe=15 | Portion=100 ; N:1/0/0/0/0.1
Onigiri Lachs | Salmon onigiri | Onigiri de salmón ; 180 ; 5 ; Stück=110 ; N:2/36/1/0.5/0.8
Onigiri Thunfisch-Mayo | Tuna mayo onigiri | Onigiri de atún con mayonesa ; 200 ; 5 ; Stück=110 ; N:6/33/1.5/0.5/0.9
Ramen Tonkotsu | Tonkotsu ramen | Ramen tonkotsu ; 95 ; 5 ; Schale=650 ; N:4/10/1/0.5/1.2
Ramen Shoyu | Shoyu ramen | Ramen shoyu ; 75 ; 4 ; Schale=600 ; N:2/10/1/0.5/1.3
Ramen Miso | Miso ramen | Ramen de miso ; 85 ; 4.5 ; Schale=650 ; N:3/11/1.5/0.5/1.4
Udon-Suppe | Udon soup | Sopa udon ; 70 ; 3 ; Schale=550 ; N:0.5/13/1/0.5/1
Yaki Udon | Yaki udon | Yaki udon ; 150 ; 6 ; Teller=350 ; N:4/22/3/1.5/1.1
Yakisoba | Yakisoba | Yakisoba ; 160 ; 6 ; Teller=350 ; N:5/22/4/1.5/1.1
Katsu Curry mit Reis | Katsu curry with rice | Curry katsu con arroz ; 170 ; 7 ; Teller=500 ; N:7/22/3/1/0.9
Tonkatsu | Tonkatsu (breaded pork) | Tonkatsu ; 280 ; 18 ; Stück=150 ; N:16/15/1/1/0.8
Chicken Katsu | Chicken katsu | Pollo katsu ; 250 ; 19 ; Stück=150 ; N:12/15/1/1/0.8
Karaage (frittiertes Hähnchen) | Karaage (fried chicken) | Karaage ; 260 ; 18 ; Stück=30 | Portion=150 ; N:15/10/0.5/0.5/1.2
Teriyaki-Hähnchen mit Reis | Teriyaki chicken with rice | Pollo teriyaki con arroz ; 150 ; 10 ; Teller=400 ; N:3/21/6/0.5/0.9
Gyudon (Rindfleisch-Reisschale) | Gyudon (beef rice bowl) | Gyudon ; 160 ; 7 ; Schale=450 ; N:5/24/4/0.5/0.9
Oyakodon | Oyakodon | Oyakodon ; 150 ; 8 ; Schale=450 ; N:4/21/3/0.5/0.8
Okonomiyaki | Okonomiyaki | Okonomiyaki ; 190 ; 8 ; Stück=300 ; N:10/18/5/1.5/1
Takoyaki | Takoyaki | Takoyaki ; 200 ; 7 ; Stück=25 | Portion (6)=150 ; N:10/22/3/1/1
Tempura Garnelen | Prawn tempura | Tempura de gambas ; 250 ; 12 ; Stück=30 ; N:13/20/1/1/0.8
Gemüse-Tempura | Vegetable tempura | Tempura de verduras ; 230 ; 3 ; Portion=150 ; N:14/22/2/2/0.6
Edamame (gesalzen, Restaurant) | Salted edamame (restaurant) | Edamame con sal ; 125 ; 11 ; Portion=150 ; N:5/9/2/5/1
Gyoza (gebraten) | Fried gyoza | Gyoza a la plancha ; 210 ; 8 ; Stück=25 | Portion (6)=150 ; N:9/23/2/1.5/1.2
Agedashi Tofu | Agedashi tofu | Tofu agedashi ; 150 ; 8 ; Portion=200 ; N:9/9/2/0.5/1
Chawanmushi | Chawanmushi | Chawanmushi ; 60 ; 5 ; Schale=150 ; N:3.5/2/1/0/0.7
Japanisches Curry (Würfel) | Japanese curry roux | Curry japonés en pastilla ; 510 ; 6 ; Würfel=20 ; N:37/46/6/3/11
Bento-Box (Hähnchen) | Chicken bento box | Caja bento de pollo ; 150 ; 9 ; Box=400 ; N:4/20/4/1/0.9

@Chinesisch | Chinese | Chino ; 🥡
Gebratener Reis mit Ei | Egg fried rice | Arroz frito con huevo ; 170 ; 5 ; Teller=350 ; N:6/24/1/1/0.9
Gebratene Nudeln mit Gemüse | Fried noodles with vegetables | Fideos fritos con verduras ; 150 ; 5 ; Teller=350 ; N:5/22/3/1.5/1
Gebratene Nudeln mit Hähnchen | Fried noodles with chicken | Fideos fritos con pollo ; 160 ; 8 ; Teller=400 ; N:5/20/3/1.5/1
Chop Suey | Chop suey | Chop suey ; 90 ; 7 ; Teller=400 ; N:3/6/3/1.5/0.9
Chow Mein | Chow mein | Chow mein ; 150 ; 7 ; Teller=400 ; N:5/18/3/1.5/1.1
Hähnchen Kung Pao | Kung pao chicken | Pollo kung pao ; 170 ; 13 ; Portion=300 ; N:9/9/4/1.5/1
Hähnchen süß-sauer (Restaurant) | Sweet and sour chicken (restaurant) | Pollo agridulce (restaurante) ; 200 ; 10 ; Portion=350 ; N:9/20/10/0.5/0.8
Ente knusprig (Restaurant) | Crispy duck (restaurant) | Pato crujiente (restaurante) ; 300 ; 15 ; Portion=250 ; N:20/10/4/0.5/1
Peking-Ente mit Pfannkuchen | Peking duck with pancakes | Pato pekinés con crepes ; 260 ; 14 ; Portion=250 ; N:15/18/7/1/1
Rindfleisch mit Brokkoli (Restaurant) | Beef with broccoli (restaurant) | Ternera con brócoli (restaurante) ; 130 ; 10 ; Portion=350 ; N:6/7/3/1.5/1
Mapo Tofu | Mapo tofu | Mapo tofu ; 130 ; 8 ; Portion=300 ; N:9/4/1.5/1/1
Dan Dan Nudeln | Dan dan noodles | Fideos dan dan ; 200 ; 8 ; Schale=400 ; N:9/22/2/1.5/1.3
Wan-Tan-Suppe | Wonton soup | Sopa wonton ; 60 ; 4 ; Schale=400 ; N:2/7/1/0.5/1
Sauer-Scharf-Suppe | Hot and sour soup | Sopa agripicante ; 45 ; 3 ; Schale=350 ; N:1.5/5/2/0.5/1.1
Frühlingsrolle (Restaurant) | Spring roll (restaurant) | Rollito de primavera (restaurante) ; 230 ; 5 ; Stück=60 ; N:12/25/3/2/1.2
Dim Sum Har Gow (Garnele) | Har gow (prawn dumpling) | Har gow ; 160 ; 7 ; Stück=25 ; N:4/25/1/1/0.9
Dim Sum Siu Mai | Siu mai | Siu mai ; 200 ; 9 ; Stück=25 ; N:9/20/2/1/1.1
Char Siu Bao | Char siu bao | Char siu bao ; 250 ; 8 ; Stück=70 ; N:6/40/12/1.5/0.9
Baozi (Gemüse) | Vegetable baozi | Baozi de verduras ; 210 ; 6 ; Stück=80 ; N:5/35/5/2/0.8
Jiaozi (gekocht) | Boiled jiaozi | Jiaozi hervidos ; 200 ; 8 ; Stück=22 ; N:7/25/1.5/1.5/0.9
Char Siu (Schweinebraten) | Char siu (roast pork) | Char siu ; 250 ; 24 ; Portion=100 ; N:10/14/12/0/2
Glückskeks | Fortune cookie | Galleta de la fortuna ; 380 ; 4 ; Stück=8 ; N:2/84/45/1/0.1
Mondkuchen | Mooncake | Pastel de luna ; 420 ; 6 ; Stück=120 ; N:18/58/35/3/0.2
Sesambällchen | Sesame balls | Bolitas de sésamo ; 350 ; 5 ; Stück=30 ; N:15/48/20/2/0.1

@Koreanisch | Korean | Coreano ; 🇰🇷
Bibimbap (Restaurant) | Bibimbap (restaurant) | Bibimbap (restaurante) ; 140 ; 6 ; Schale=500 ; N:4/21/3/2/0.8
Bulgogi | Bulgogi | Bulgogi ; 180 ; 17 ; Portion=200 ; N:9/9/7/0.5/1.4
Korean Fried Chicken | Korean fried chicken | Pollo frito coreano ; 280 ; 17 ; Stück=40 | Portion=250 ; N:16/18/8/0.5/1.2
Japchae | Japchae | Japchae ; 160 ; 4 ; Teller=300 ; N:6/25/6/1.5/1
Tteokbokki | Tteokbokki | Tteokbokki ; 170 ; 3 ; Portion=300 ; N:3/32/7/1/1.3
Kimbap (Stück) | Kimbap (piece) | Kimbap (pieza) ; 160 ; 4 ; Stück=25 ; N:4/26/3/1/0.9
Kimchi-Jjigae | Kimchi stew | Guiso de kimchi ; 60 ; 5 ; Schale=450 ; N:3/3/1/1/1.3
Sundubu-Jjigae | Soft tofu stew | Guiso de tofu suave ; 55 ; 5 ; Schale=450 ; N:3/2/1/0.5/1.2
Korean BBQ (Schweinebauch) | Korean BBQ pork belly | Panceta a la barbacoa coreana ; 400 ; 15 ; Portion=150 ; N:35/1/1/0/0.8
Kimchi-Bokkeumbap | Kimchi fried rice | Arroz frito con kimchi ; 170 ; 5 ; Teller=350 ; N:6/23/2/1/1.1
Hotteok | Hotteok | Hotteok ; 300 ; 5 ; Stück=80 ; N:10/48/20/1.5/0.5

@Thailändisch & Vietnamesisch | Thai & Vietnamese | Tailandés y vietnamita ; 🍜
Pad Thai mit Hähnchen | Chicken pad thai | Pad thai de pollo ; 170 ; 9 ; Teller=400 ; N:6/21/6/1/1
Pad Thai mit Garnelen | Prawn pad thai | Pad thai de gambas ; 160 ; 8 ; Teller=400 ; N:6/21/6/1/1
Pad Thai mit Tofu | Tofu pad thai | Pad thai de tofu ; 165 ; 7 ; Teller=400 ; N:7/21/6/1.5/1
Grünes Thai-Curry mit Hähnchen | Thai green chicken curry | Curry verde tailandés con pollo ; 130 ; 9 ; Portion=350 ; N:7/5/3/1/0.9
Rotes Thai-Curry mit Ente | Thai red curry with duck | Curry rojo tailandés con pato ; 160 ; 9 ; Portion=350 ; N:11/6/4/1/0.9
Massaman-Curry | Massaman curry | Curry massaman ; 160 ; 8 ; Portion=350 ; N:10/9/5/1.5/0.9
Panang-Curry | Panang curry | Curry panang ; 160 ; 9 ; Portion=350 ; N:10/7/4/1/0.9
Tom Kha Gai | Tom kha gai | Tom kha gai ; 80 ; 5 ; Schale=400 ; N:6/3/2/0.5/0.8
Tom Yum Goong | Tom yum goong | Tom yum goong ; 45 ; 5 ; Schale=400 ; N:1.5/3/1.5/0.5/1.2
Pad Kra Pao (Basilikum-Hähnchen) | Pad kra pao (basil chicken) | Pad kra pao ; 160 ; 13 ; Portion=250 ; N:8/6/3/1/1.2
Som Tam (Papayasalat) | Som tam (papaya salad) | Som tam ; 55 ; 1.5 ; Portion=200 ; N:1/10/7/2/1.5
Larb Gai | Larb gai | Larb gai ; 120 ; 15 ; Portion=200 ; N:5/4/2/1/1.1
Satay-Spieße (Hähnchen) | Chicken satay skewers | Brochetas satay de pollo ; 200 ; 20 ; Stück=40 ; N:9/5/4/1/1
Mango Sticky Rice | Mango sticky rice | Arroz glutinoso con mango ; 200 ; 3 ; Portion=250 ; N:5/37/15/1/0.1
Pho Bo (Rind) | Pho bo (beef) | Pho bo ; 60 ; 5 ; Schale=650 ; N:1/6/0.5/0.5/0.9
Pho Ga (Huhn) | Pho ga (chicken) | Pho ga ; 55 ; 5 ; Schale=650 ; N:0.8/6/0.5/0.5/0.9
Bun Bo Nam Bo | Bun bo nam bo | Bun bo nam bo ; 150 ; 8 ; Schale=400 ; N:5/18/4/1.5/0.8
Bun Cha | Bun cha | Bun cha ; 160 ; 9 ; Portion=400 ; N:6/18/5/1/0.8
Sommerrolle mit Garnelen | Summer roll with prawns | Rollito vietnamita con gambas ; 120 ; 6 ; Stück=80 ; N:2/20/3/1.5/0.6
Banh Mi mit Hähnchen | Chicken banh mi | Banh mi de pollo ; 220 ; 12 ; Stück=250 ; N:7/25/4/2/1.2
Vietnamesischer Eiskaffee | Vietnamese iced coffee | Café helado vietnamita ; 90 ; 1.5 ; Glas=250 ; N:3/15/15/0/0.1
Thai-Eistee | Thai iced tea | Té helado tailandés ; 90 ; 1 ; Glas=300 ; N:3/15/15/0/0.1

@Indisch & Indonesisch | Indian & Indonesian | Indio e indonesio ; 🍛
Chicken Tikka Masala | Chicken tikka masala | Pollo tikka masala ; 150 ; 12 ; Portion=350 ; N:8/6/3/1/0.9
Butter Chicken | Butter chicken | Pollo a la mantequilla ; 170 ; 12 ; Portion=350 ; N:11/6/4/1/0.9
Chicken Korma | Chicken korma | Pollo korma ; 170 ; 12 ; Portion=350 ; N:11/7/4/1/0.8
Chicken Vindaloo | Chicken vindaloo | Pollo vindaloo ; 140 ; 12 ; Portion=350 ; N:7/5/2/1.5/1
Lamm Rogan Josh | Lamb rogan josh | Cordero rogan josh ; 160 ; 13 ; Portion=350 ; N:9/4/2/1/0.9
Palak Paneer | Palak paneer | Palak paneer ; 140 ; 7 ; Portion=300 ; N:10/5/2/2/0.8
Paneer Tikka | Paneer tikka | Paneer tikka ; 250 ; 14 ; Portion=200 ; N:17/5/3/1/1
Paneer | Paneer | Paneer ; 320 ; 20 ; Portion=100 | Packung=200 ; N:25/3/2/0/0.1
Chana Masala (Restaurant) | Chana masala (restaurant) | Chana masala (restaurante) ; 140 ; 6 ; Portion=300 ; N:5/18/3/5/0.7
Dal Makhani | Dal makhani | Dal makhani ; 140 ; 6 ; Portion=300 ; N:7/14/2/5/0.8
Aloo Gobi | Aloo gobi | Aloo gobi ; 90 ; 2.5 ; Portion=300 ; N:4/10/3/3/0.6
Biryani mit Hähnchen | Chicken biryani | Biryani de pollo ; 170 ; 9 ; Teller=450 ; N:6/22/1.5/1/0.8
Gemüse-Biryani | Vegetable biryani | Biryani de verduras ; 150 ; 4 ; Teller=450 ; N:5/23/2/2/0.7
Tandoori-Hähnchen | Tandoori chicken | Pollo tandoori ; 160 ; 25 ; Portion=250 ; N:6/2/1/0.3/1
Pakora (Gemüse) | Vegetable pakora | Pakora de verduras ; 290 ; 7 ; Stück=30 ; N:18/25/3/4/1
Garlic Naan | Garlic naan | Naan de ajo ; 310 ; 9 ; Stück=90 ; N:10/47/3/2/1.3
Cheese Naan | Cheese naan | Naan de queso ; 330 ; 12 ; Stück=120 ; N:12/44/3/2/1.4
Chapati | Chapati | Chapati ; 300 ; 9 ; Stück=40 ; N:8/50/2/6/1
Papadam | Papadum | Papadum ; 370 ; 20 ; Stück=12 ; N:3/60/1/13/3.5
Basmatireis mit Safran (Pilau) | Pilau rice | Arroz pilau ; 160 ; 3 ; Portion=200 ; N:4/28/0.5/0.5/0.4
Raita | Raita | Raita ; 60 ; 3 ; EL=20 | Schale=100 ; N:3/5/4/0.3/0.4
Mango-Lassi | Mango lassi | Lassi de mango ; 90 ; 3 ; Glas=300 ; N:2.5/14/13/0.2/0.1
Gulab Jamun | Gulab jamun | Gulab jamun ; 320 ; 4 ; Stück=40 ; N:15/43/35/0.5/0.2
Rendang (Rind) | Beef rendang | Rendang de ternera ; 190 ; 17 ; Portion=250 ; N:12/4/3/1/1
Gado-Gado | Gado-gado | Gado-gado ; 140 ; 6 ; Teller=350 ; N:8/10/5/3/0.8
Mie Goreng | Mie goreng | Mie goreng ; 170 ; 6 ; Teller=400 ; N:6/24/3/1.5/1.1
Ayam Goreng | Ayam goreng | Ayam goreng ; 250 ; 22 ; Stück=150 ; N:15/5/0.5/0.3/0.9
Nasi Lemak | Nasi lemak | Nasi lemak ; 180 ; 6 ; Teller=400 ; N:7/24/2/1/0.6
Laksa | Laksa | Laksa ; 110 ; 5 ; Schale=550 ; N:7/8/2/1/1
Adobo (Huhn, philippinisch) | Chicken adobo (Filipino) | Adobo de pollo filipino ; 180 ; 16 ; Portion=250 ; N:11/4/3/0.3/1.3

@International | International | Internacional ; 🌍
Tacos al Pastor | Tacos al pastor | Tacos al pastor ; 210 ; 11 ; Stück=100 ; N:9/22/3/2/0.8
Tacos mit Rindfleisch | Beef tacos | Tacos de ternera ; 220 ; 12 ; Stück=100 ; N:10/21/2/2.5/0.8
Chili-Cheese-Fries | Chilli cheese fries | Patatas con chili y queso ; 260 ; 8 ; Portion=300 ; N:15/24/1.5/2.5/1
Guacamole mit Tortillachips | Guacamole with tortilla chips | Guacamole con nachos ; 330 ; 5 ; Portion=150 ; N:19/35/2/5/0.9
Empanada (Rind) | Beef empanada | Empanada de carne ; 280 ; 10 ; Stück=120 ; N:15/27/2/1.5/1
Arepa mit Käse | Arepa with cheese | Arepa con queso ; 260 ; 9 ; Stück=150 ; N:10/33/1.5/2/1
Ceviche | Ceviche | Ceviche ; 90 ; 14 ; Portion=200 ; N:1/6/2/1/0.6
Feijoada | Feijoada | Feijoada ; 160 ; 10 ; Teller=400 ; N:8/11/1/4/1.1
Pão de Queijo | Pão de queijo | Pan de queso ; 330 ; 6 ; Stück=25 ; N:20/30/1.5/0.5/1
Falafel-Wrap | Falafel wrap | Wrap de falafel ; 220 ; 7 ; Stück=300 ; N:8/28/3/4/0.9
Shawarma (Hähnchen, Wrap) | Chicken shawarma wrap | Shawarma de pollo ; 220 ; 12 ; Stück=300 ; N:8/23/2.5/1.5/1.1
Hummus mit Fladenbrot | Hummus with flatbread | Hummus con pan de pita ; 260 ; 8 ; Portion=200 ; N:10/33/1.5/4/1
Baba Ganoush mit Brot | Baba ganoush with bread | Baba ganoush con pan ; 210 ; 5 ; Portion=200 ; N:8/30/2/3/0.9
Tabouleh | Tabbouleh | Tabulé ; 120 ; 3 ; Portion=200 ; N:6/13/2/3/0.5
Fattoush | Fattoush | Fattoush ; 100 ; 2 ; Portion=200 ; N:6/10/3/2/0.6
Couscous mit Lamm | Couscous with lamb | Cuscús con cordero ; 170 ; 10 ; Teller=450 ; N:7/17/2/2/0.6
Tajine (Huhn) | Chicken tagine | Tajín de pollo ; 130 ; 12 ; Portion=400 ; N:6/5/3/1.5/0.8
Shakshuka (Restaurant) | Shakshuka (restaurant) | Shakshuka (restaurante) ; 110 ; 7 ; Portion=350 ; N:7/6/4/1.5/0.6
İskender Kebap | İskender kebab | İskender kebab ; 180 ; 11 ; Teller=450 ; N:10/12/3/1/1
Köfte mit Reis | Köfte with rice | Köfte con arroz ; 180 ; 10 ; Teller=400 ; N:10/16/2/1/0.8
Linsensuppe (türkisch) | Turkish lentil soup | Sopa de lentejas turca ; 60 ; 3.5 ; Schale=350 ; N:1.5/8/1.5/2/0.7
Baklava | Baklava | Baklava ; 430 ; 6 ; Stück=30 ; N:28/40/25/2.5/0.3
Halva | Halva | Halva ; 520 ; 12 ; Stück=30 ; N:30/52/45/4/0.2
Börek mit Hackfleisch | Börek with minced meat | Börek de carne ; 300 ; 11 ; Stück=150 ; N:18/25/2/1.5/1.1
Souvlaki-Spieß | Souvlaki skewer | Brocheta souvlaki ; 200 ; 22 ; Stück=100 ; N:10/1/0.5/0.5/0.8
Moussaka (Restaurant) | Moussaka (restaurant) | Musaca (restaurante) ; 150 ; 7 ; Portion=400 ; N:9/8/3/1.5/0.7
Spanakopita | Spanakopita | Spanakopita ; 280 ; 9 ; Stück=150 ; N:18/21/2/2/1.1
Pierogi | Pierogi | Pierogi ; 200 ; 6 ; Stück=40 ; N:7/28/2/1.5/0.7
Borschtsch | Borscht | Borsch ; 50 ; 2 ; Schale=400 ; N:2/6/4/1.5/0.6
Pelmeni | Pelmeni | Pelmeni ; 250 ; 11 ; Portion=250 ; N:11/26/1/1/1
Gulasch (ungarisch) | Hungarian goulash | Gulash húngaro ; 110 ; 9 ; Schale=400 ; N:5/7/3/1.5/0.9
Fish and Chips | Fish and chips | Fish and chips ; 220 ; 10 ; Portion=450 ; N:11/21/0.5/2/0.6
Full English Breakfast | Full English breakfast | Desayuno inglés completo ; 180 ; 9 ; Teller=450 ; N:11/11/3/2/1.1
Pancakes mit Bacon & Ahornsirup | Pancakes with bacon & maple syrup | Tortitas con bacon y sirope ; 270 ; 8 ; Portion=250 ; N:10/37/15/1/0.9
Bagel mit Frischkäse & Lachs | Bagel with cream cheese & salmon | Bagel con queso crema y salmón ; 250 ; 12 ; Stück=170 ; N:10/27/3/1.5/1.4
Club Sandwich | Club sandwich | Sándwich club ; 220 ; 12 ; Stück=300 ; N:11/18/3/1.5/1.2
Caesar Salad mit Hähnchen | Chicken Caesar salad | Ensalada César con pollo ; 140 ; 12 ; Portion=300 ; N:8/6/2/1.5/0.8
Cobb Salad | Cobb salad | Ensalada Cobb ; 150 ; 11 ; Portion=350 ; N:10/4/2/1.5/0.8
Poutine | Poutine | Poutine ; 230 ; 6 ; Portion=400 ; N:13/22/1/2/1
Jambalaya | Jambalaya | Jambalaya ; 150 ; 9 ; Teller=400 ; N:4/18/2/1/0.9
Pulled Pork mit Coleslaw | Pulled pork with coleslaw | Cerdo desmechado con ensalada de col ; 180 ; 13 ; Portion=350 ; N:9/12/7/1/0.9
Bratwurst mit Sauerkraut | Bratwurst with sauerkraut | Salchicha con chucrut ; 180 ; 9 ; Teller=350 ; N:13/6/1/2/1.6
Raclette (Portion mit Kartoffeln) | Raclette (portion with potatoes) | Raclette con patatas ; 220 ; 10 ; Portion=400 ; N:13/15/1/1/1.3
Fondue (Fleisch, Portion) | Meat fondue (portion) | Fondue de carne ; 250 ; 20 ; Portion=300 ; N:18/1/0.5/0/0.8
Paella (Restaurant) | Paella (restaurant) | Paella (restaurante) ; 160 ; 9 ; Teller=450 ; N:5/20/1/1/0.7
Pizza Margherita (Restaurant) | Pizza margherita (restaurant) | Pizza margarita (restaurante) ; 240 ; 10 ; ganze Pizza=450 ; N:8/31/3/2/1.1
Pizza Diavolo | Pizza diavola | Pizza diavola ; 260 ; 11 ; ganze Pizza=480 ; N:11/29/3/2/1.4
Lasagne (Restaurant) | Lasagne (restaurant) | Lasaña (restaurante) ; 160 ; 9 ; Portion=400 ; N:9/11/3/1/0.7
Spaghetti alle Vongole | Spaghetti alle vongole | Espaguetis con almejas ; 150 ; 8 ; Teller=400 ; N:4/20/1/1/0.8
Risotto Milanese | Risotto milanese | Risotto a la milanesa ; 160 ; 4 ; Teller=350 ; N:6/22/0.5/0.5/0.6
Crème brûlée | Crème brûlée | Crema catalana ; 300 ; 5 ; Stück=120 ; N:25/15/14/0/0.1
Croque Monsieur | Croque monsieur | Croque monsieur ; 270 ; 14 ; Stück=200 ; N:15/20/3/1.5/1.6
Quiche mit Gemüse | Vegetable quiche | Quiche de verduras ; 240 ; 8 ; Stück=150 ; N:15/18/3/1.5/0.8

@Weihnachtsmarkt | Christmas market | Mercado navideño ; 🎄
Glühwein (Becher) | Mulled wine (mug) | Vino caliente (taza) ; 100 ; 0 ; Becher=200 ; N:0/12/11/0/0
Glühwein weiß | White mulled wine | Vino caliente blanco ; 100 ; 0 ; Becher=200 ; N:0/12/11/0/0
Glühwein mit Schuss | Mulled wine with a shot | Vino caliente con chupito ; 130 ; 0 ; Becher=220 ; N:0/14/13/0/0
Heidelbeer-Glühwein | Blueberry mulled wine | Vino caliente de arándanos ; 105 ; 0 ; Becher=200 ; N:0/13/12/0/0
Kinderpunsch (Becher) | Children's punch (mug) | Ponche sin alcohol (taza) ; 50 ; 0 ; Becher=200 ; N:0/12/11.5/0/0
Feuerzangenbowle | Feuerzangenbowle | Feuerzangenbowle ; 150 ; 0 ; Becher=200 ; N:0/15/14/0/0
Eierpunsch | Egg punch | Ponche de huevo ; 180 ; 3 ; Becher=200 ; N:7/20/19/0/0.1
Heiße Schokolade mit Sahne | Hot chocolate with cream | Chocolate caliente con nata ; 110 ; 3 ; Becher=250 ; N:6/13/12/0.5/0.1
Jagertee | Jagertee | Jagertee ; 130 ; 0 ; Becher=200 ; N:0/11/11/0/0
Apfelpunsch | Apple punch | Ponche de manzana ; 55 ; 0 ; Becher=200 ; N:0/13/12/0/0
Handbrot mit Schinken & Käse | Handbrot with ham & cheese | Handbrot de jamón y queso ; 290 ; 12 ; Stück=300 ; N:12/33/2/2/1.6
Handbrot mit Champignons | Handbrot with mushrooms | Handbrot de champiñones ; 260 ; 9 ; Stück=300 ; N:10/33/2/2.5/1.3
Schupfnudeln mit Sauerkraut & Speck | Potato noodles with sauerkraut & bacon | Schupfnudeln con chucrut y bacon ; 170 ; 5 ; Portion=350 ; N:8/20/1/2.5/1.1
Thüringer Rostbratwurst im Brötchen | Thuringian sausage in a bun | Salchicha de Turingia en panecillo ; 275 ; 11 ; Stück=190 ; N:15/24/2/1/1.6
Rote Wurst im Brötchen | Red sausage in a bun | Salchicha roja en panecillo ; 280 ; 11 ; Stück=180 ; N:16/24/2/1/1.6
Krakauer im Brötchen | Krakauer in a bun | Krakauer en panecillo ; 270 ; 11 ; Stück=200 ; N:14/24/2/1/1.7
Currywurst mit Pommes (Stand) | Currywurst with chips (stall) | Currywurst con patatas (puesto) ; 230 ; 7 ; Portion=400 ; N:13/22/3/2/1
Currywurst ohne Pommes | Currywurst without chips | Currywurst sin patatas ; 220 ; 9 ; Portion=200 ; N:18/8/6/0.5/1.8
Bockwurst | Bockwurst | Bockwurst ; 270 ; 12 ; Stück=100 ; N:23/1/0.5/0/2.2
Steak im Brötchen | Steak in a bun | Filete en panecillo ; 250 ; 15 ; Stück=220 ; N:10/23/2/1.5/1
Schaschlik-Spieß | Shashlik skewer | Brocheta shashlik ; 220 ; 16 ; Stück=180 ; N:13/5/3/1/1.2
Champignons in Knoblauchsoße | Mushrooms in garlic sauce | Champiñones en salsa de ajo ; 110 ; 3 ; Schale=250 ; N:8/6/2/1.5/0.8
Ofenchampignons mit Knoblauchsoße (Stand) | Oven-baked mushrooms with garlic sauce (stall) | Champiñones al horno con salsa de ajo (puesto) ; 105 ; 3 ; Schale=300 ; N:8.5/4.5/2/1.5/0.8
Kartoffelpuffer mit Apfelmus (Stand) | Potato pancakes with apple sauce (stall) | Tortitas de patata con compota (puesto) ; 200 ; 3 ; Portion=300 ; N:9/26/8/2/0.5
Reibekuchen (3 Stück) | Potato fritters (3) | Tortitas de patata (3) ; 230 ; 3 ; Portion=240 ; N:13/23/1/2.5/0.6
Langos mit Knoblauch (Stand) | Lángos with garlic (stall) | Lángos con ajo (puesto) ; 330 ; 7 ; Stück=250 ; N:16/40/2/2/1
Langos mit Käse & Schmand | Lángos with cheese & sour cream | Lángos con queso y nata agria ; 340 ; 10 ; Stück=300 ; N:17/36/2/2/1.2
Flammkuchen klassisch (Stand) | Classic tarte flambée (stall) | Tarte flambée clásica (puesto) ; 260 ; 9 ; Stück=350 ; N:13/27/3/1.5/1.2
Raclettebrot | Raclette bread | Pan con raclette ; 300 ; 13 ; Stück=220 ; N:15/28/2/2/1.6
Crêpe mit Zimt & Zucker | Crêpe with cinnamon & sugar | Crepe con canela y azúcar ; 270 ; 6 ; Stück=150 ; N:10/37/15/1/0.3
Poffertjes (10 Stück) | Poffertjes (10) | Poffertjes (10) ; 300 ; 6 ; Portion=150 ; N:10/44/14/1.5/0.4
Mutzen (Portion) | Mutzen (fried dough) | Mutzen (buñuelos) ; 420 ; 6 ; Portion=150 ; N:22/46/18/1.5/0.3
Schmalzkuchen (Tüte) | Schmalzkuchen (bag) | Schmalzkuchen (bolsa) ; 410 ; 6 ; Tüte=150 ; N:22/45/18/1.5/0.3
Gebrannte Mandeln (Tüte) | Candied almonds (bag) | Almendras garrapiñadas (bolsa) ; 520 ; 15 ; Tüte=100 | Handvoll=30 ; N:30/50/40/6/0.1
Gebrannte Cashews (Tüte) | Candied cashews | Anacardos garrapiñados ; 510 ; 13 ; Tüte=100 ; N:28/52/40/3/0.1
Schokofrüchte am Spieß | Chocolate-dipped fruit skewer | Brocheta de fruta con chocolate ; 220 ; 2 ; Stück=150 ; N:10/30/26/2/0
Schoko-Banane | Chocolate banana | Plátano con chocolate ; 200 ; 2.5 ; Stück=150 ; N:9/28/25/2/0
Paradiesapfel / Liebesapfel | Candy apple | Manzana de caramelo ; 160 ; 0.3 ; Stück=250 ; N:0.1/40/36/2/0
Maroni (Tüte, geröstet) | Roasted chestnuts (bag) | Castañas asadas (bolsa) ; 190 ; 3 ; Tüte=150 ; N:2/41/9/7/0
Bratapfel mit Vanillesoße | Baked apple with custard | Manzana asada con natillas ; 150 ; 2 ; Stück=300 ; N:3/28/22/2/0.1
Germknödel mit Mohn | Yeast dumpling with poppy seeds | Germknödel con amapola ; 290 ; 7 ; Stück=250 ; N:11/42/18/2.5/0.2
Baumstriezel / Kürtőskalács | Chimney cake | Kürtőskalács ; 380 ; 7 ; Stück=200 ; N:13/58/25/2/0.4
Lebkuchenherz (klein) | Gingerbread heart (small) | Corazón de pan de jengibre (pequeño) ; 390 ; 5 ; Stück=100 ; N:3/82/45/2/0.2
Brezel (Weihnachtsmarkt, groß) | Large pretzel | Pretzel grande ; 280 ; 8 ; Stück=150 ; N:2.5/56/1.5/2.5/2.4
Fischbrötchen mit Bismarckhering | Bismarck herring roll | Bocadillo de arenque Bismarck ; 230 ; 11 ; Stück=150 ; N:10/25/4/1.5/2
Käsespätzle (Stand) | Cheese spätzle (stall) | Käsespätzle (puesto) ; 240 ; 10 ; Portion=350 ; N:11/22/1.5/1.5/0.9

@Süßes & Desserts | Sweets & desserts | Dulces y postres ; 🍮
Dr. Oetker Milchreis Klassisch (Beutel, zubereitet) | Dr. Oetker rice pudding classic (prepared) | Dr. Oetker arroz con leche clásico (preparado) ; 115 ; 3.5 ; Portion=200 | Packung (4 Portionen)=800 ; N:2.5/20/9/0.3/0.1
Dr. Oetker Milchreis Vanille (zubereitet) | Dr. Oetker vanilla rice pudding (prepared) | Dr. Oetker arroz con leche vainilla (preparado) ; 120 ; 3.5 ; Portion=200 ; N:2.5/21/10/0.3/0.1
Müller Milchreis Zimt | Müller rice pudding cinnamon | Müller arroz con leche canela ; 110 ; 3.2 ; Becher=200 ; N:3/18/9/0.3/0.1
Müller Milchreis Kirsche | Müller rice pudding cherry | Müller arroz con leche cereza ; 115 ; 3 ; Becher=200 ; N:3/19/11/0.3/0.1
Müller Milchreis Schoko | Müller rice pudding chocolate | Müller arroz con leche chocolate ; 120 ; 3.4 ; Becher=200 ; N:3.5/19/11/0.4/0.1
Ehrmann High Protein Milchreis | Ehrmann high protein rice pudding | Ehrmann arroz con leche proteico ; 85 ; 8 ; Becher=200 ; N:1.5/11/5/0.2/0.2
Mondamin Milchreis (Becher, zubereitet) | Mondamin rice pudding pot (prepared) | Mondamin arroz con leche (preparado) ; 110 ; 3 ; Becher=200 ; N:2.5/19/9/0.3/0.1
Dr. Oetker Pudding Schoko (mit Milch 1,5 %) | Dr. Oetker chocolate pudding (with 1.5% milk) | Dr. Oetker pudin de chocolate (con leche 1,5 %) ; 95 ; 3.5 ; Portion=150 | Packung (4 Portionen)=550 ; N:1.5/16/12/0.5/0.1
Dr. Oetker Pudding Vanille (mit Milch 1,5 %) | Dr. Oetker vanilla pudding (with 1.5% milk) | Dr. Oetker pudin de vainilla (con leche 1,5 %) ; 90 ; 3.4 ; Portion=150 ; N:1.4/15/12/0.2/0.1
Dr. Oetker Pudding Sahne (mit Milch 1,5 %) | Dr. Oetker cream pudding (with 1.5% milk) | Dr. Oetker pudin de nata (con leche 1,5 %) ; 95 ; 3.4 ; Portion=150 ; N:1.5/16/12/0.2/0.1
Dr. Oetker Grießpudding (mit Milch 1,5 %) | Dr. Oetker semolina pudding (with 1.5% milk) | Dr. Oetker pudin de sémola (con leche 1,5 %) ; 100 ; 4 ; Portion=150 ; N:1.5/16/9/0.3/0.1
Dr. Oetker Paradiescreme Schoko | Dr. Oetker Paradiescreme chocolate | Dr. Oetker Paradiescreme chocolate ; 130 ; 3.5 ; Portion=125 ; N:7/15/13/0.5/0.1
Dr. Oetker Paradiescreme Vanille | Dr. Oetker Paradiescreme vanilla | Dr. Oetker Paradiescreme vainilla ; 125 ; 3.3 ; Portion=125 ; N:7/15/13/0.2/0.1
Dr. Oetker Mousse au Chocolat (zubereitet) | Dr. Oetker chocolate mousse (prepared) | Dr. Oetker mousse de chocolate (preparada) ; 170 ; 4 ; Portion=100 ; N:9/18/15/1.5/0.1
Dr. Oetker Rote Grütze | Dr. Oetker red berry compote | Dr. Oetker compota de frutos rojos ; 100 ; 0.5 ; Portion=150 ; N:0.3/24/20/1.5/0
Dr. Oetker Götterspeise (zubereitet) | Dr. Oetker jelly (prepared) | Dr. Oetker gelatina (preparada) ; 70 ; 1.5 ; Portion=125 ; N:0/16/15/0/0
Dr. Oetker Wackelpudding zuckerfrei | Dr. Oetker sugar-free jelly | Dr. Oetker gelatina sin azúcar ; 5 ; 1 ; Portion=125 ; N:0/0.5/0/0/0.1
Mondamin Pudding Vanille (Becher) | Mondamin vanilla pudding pot | Mondamin pudin de vainilla ; 110 ; 3 ; Becher=125 ; N:3/18/14/0.3/0.1
Danone Dany Sahne Schoko | Danone Dany chocolate | Danone Dany chocolate ; 125 ; 2.8 ; Becher=115 ; N:6/16/13/0.3/0.1
Zott Sahnepudding Schoko | Zott cream pudding chocolate | Zott pudin de chocolate ; 135 ; 3 ; Becher=150 ; N:6.5/17/14/0.3/0.1
Ehrmann High Protein Pudding Schoko | Ehrmann high protein chocolate pudding | Ehrmann pudin proteico chocolate ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Alpro Dessert Vanille | Alpro vanilla dessert | Alpro postre de vainilla ; 80 ; 3 ; Becher=125 ; N:2/13/10/0.5/0.1
Grießbrei (selbst gemacht, Milch 1,5 %) | Semolina porridge (homemade) | Gachas de sémola (caseras) ; 95 ; 4 ; Schale=250 ; N:1.5/15/6/0.3/0.1
Riebel (Vorarlberger Maisgrieß-Riebel) | Riebel (Vorarlberg cornmeal dish) | Riebel (sémola de maíz de Vorarlberg) ; 170 ; 3.5 ; Portion=250 ; N:7/25/3/1.5/0.2
Riebel mit Apfelmus | Riebel with apple sauce | Riebel con compota de manzana ; 150 ; 3 ; Portion=350 ; N:5/25/10/1.5/0.2
Riebel mit Zwetschgenröster | Riebel with plum compote | Riebel con compota de ciruela ; 160 ; 3 ; Portion=350 ; N:5/27/12/1.5/0.2
Ehrmann Grand Dessert Vanille | Ehrmann Grand Dessert vanilla | Ehrmann Grand Dessert vainilla ; 140 ; 3 ; Becher=200 ; N:7/16/14/0/0.1
Ehrmann Grand Dessert Schoko | Ehrmann Grand Dessert chocolate | Ehrmann Grand Dessert chocolate ; 150 ; 3.4 ; Becher=200 ; N:7/18/16/0.5/0.1
Ehrmann Grand Dessert Double Choc | Ehrmann Grand Dessert double choc | Ehrmann Grand Dessert doble chocolate ; 160 ; 3.5 ; Becher=200 ; N:8/19/17/0.8/0.1
Ehrmann Grand Dessert Nuss | Ehrmann Grand Dessert hazelnut | Ehrmann Grand Dessert avellana ; 155 ; 3.3 ; Becher=200 ; N:8/17/15/0.3/0.1
Ehrmann Grand Dessert Karamell | Ehrmann Grand Dessert caramel | Ehrmann Grand Dessert caramelo ; 145 ; 3 ; Becher=200 ; N:6.5/18/16/0/0.1
Ehrmann Grand Dessert Stracciatella | Ehrmann Grand Dessert stracciatella | Ehrmann Grand Dessert stracciatella ; 150 ; 3.2 ; Becher=200 ; N:7/18/16/0.3/0.1
Ehrmann Grand Dessert Cookies & Cream | Ehrmann Grand Dessert cookies & cream | Ehrmann Grand Dessert cookies & cream ; 150 ; 3.2 ; Becher=200 ; N:7/18/15/0.3/0.1
Ehrmann Grand Dessert Zero | Ehrmann Grand Dessert zero | Ehrmann Grand Dessert zero ; 80 ; 3.5 ; Becher=200 ; N:3/9/4/0.5/0.1
Ehrmann Grießpudding | Ehrmann semolina pudding | Ehrmann pudín de sémola ; 115 ; 3.4 ; Becher=200 ; N:3/18/12/0.3/0.1
Ehrmann High Protein Pudding Vanille | Ehrmann high protein pudding vanilla | Ehrmann pudín proteico vainilla ; 75 ; 10 ; Becher=200 ; N:1.5/5.5/3/0.3/0.2
Ehrmann High Protein Pudding Karamell | Ehrmann high protein pudding caramel | Ehrmann pudín proteico caramelo ; 75 ; 10 ; Becher=200 ; N:1.5/5.5/3/0.3/0.2
Ehrmann High Protein Grießpudding | Ehrmann high protein semolina | Ehrmann sémola proteica ; 80 ; 10 ; Becher=200 ; N:1.5/7/4/0.3/0.2
Dr. Oetker Paula Vanille-Schoko-Flecken | Dr. Oetker Paula vanilla with choc spots | Dr. Oetker Paula vainilla con manchas ; 125 ; 3 ; Becher=125 | 4er=500 ; N:3/18/15/0.3/0.1
Dr. Oetker Paula Schoko-Vanille-Flecken | Dr. Oetker Paula choc with vanilla spots | Dr. Oetker Paula chocolate con manchas ; 130 ; 3.2 ; Becher=125 ; N:3.5/18/15/0.3/0.1
Dr. Oetker Paula Erdbeer | Dr. Oetker Paula strawberry | Dr. Oetker Paula fresa ; 120 ; 2.9 ; Becher=125 ; N:3/18/15/0.2/0.1
Dr. Oetker Paula Cookies | Dr. Oetker Paula cookies | Dr. Oetker Paula cookies ; 130 ; 3 ; Becher=125 ; N:3.5/19/15/0.3/0.1
Dr. Oetker Wölkchen Schoko | Dr. Oetker Wölkchen chocolate mousse | Dr. Oetker Wölkchen chocolate ; 190 ; 4 ; Becher=115 ; N:11/18/16/0.5/0.1
Dr. Oetker Wölkchen Vanille | Dr. Oetker Wölkchen vanilla mousse | Dr. Oetker Wölkchen vainilla ; 180 ; 3.5 ; Becher=115 ; N:10/19/17/0/0.1
Dr. Oetker Crème Brûlée (zubereitet) | Dr. Oetker crème brûlée | Dr. Oetker crème brûlée ; 250 ; 4 ; Portion=100 ; N:19/15/14/0/0.1
Dr. Oetker Panna Cotta (zubereitet) | Dr. Oetker panna cotta | Dr. Oetker panna cotta ; 190 ; 3 ; Portion=100 ; N:14/13/12/0/0.1
Dr. Oetker Pudding Schoko (Becher) | Dr. Oetker chocolate pudding cup | Dr. Oetker pudín chocolate (vasito) ; 115 ; 3 ; Becher=125 ; N:3/19/15/0.5/0.1
Dr. Oetker Grießpudding Klassik (Becher) | Dr. Oetker semolina pudding cup | Dr. Oetker sémola (vasito) ; 110 ; 3.2 ; Becher=125 ; N:3/18/12/0.3/0.1
Dr. Oetker High Protein Pudding Schoko | Dr. Oetker high protein pudding chocolate | Dr. Oetker pudín proteico chocolate ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Zott Monte Original | Zott Monte original | Zott Monte original ; 175 ; 3 ; Becher=55 | 4er=220 ; N:10/18/16/0.3/0.1
Zott Monte Maxi | Zott Monte Maxi | Zott Monte Maxi ; 175 ; 3 ; Becher=100 ; N:10/18/16/0.3/0.1
Zott Monte Snack | Zott Monte snack | Zott Monte snack ; 440 ; 8 ; Stück=29 ; N:27/41/30/2/0.4
Zott Monte Protein | Zott Monte protein | Zott Monte proteína ; 90 ; 10 ; Becher=200 ; N:2/6/4/0.3/0.2
Zott Sahnepudding Vanille | Zott cream pudding vanilla | Zott pudín de nata vainilla ; 125 ; 3 ; Becher=150 ; N:6/15/13/0.2/0.1
Zott Sahnepudding Karamell | Zott cream pudding caramel | Zott pudín de nata caramelo ; 130 ; 3 ; Becher=150 ; N:6/17/15/0/0.1
Zott Sahne-Grießpudding | Zott cream semolina pudding | Zott sémola con nata ; 125 ; 3.4 ; Becher=150 ; N:5/16/11/0.3/0.1
Danette Schoko | Danette chocolate | Danette chocolate ; 125 ; 3 ; Becher=125 | 4er=500 ; N:4.5/18/15/0.5/0.1
Danette Vanille | Danette vanilla | Danette vainilla ; 115 ; 3 ; Becher=125 ; N:3.5/17/14/0.2/0.1
Danette Karamell | Danette caramel | Danette caramelo ; 120 ; 3 ; Becher=125 ; N:3.5/18/15/0/0.1
Danette Pistazie | Danette pistachio | Danette pistacho ; 125 ; 3 ; Becher=125 ; N:4.5/18/15/0.3/0.1
Danette Mousse Schoko | Danette chocolate mousse | Danette mousse de chocolate ; 180 ; 4.5 ; Becher=60 ; N:10/18/16/1/0.1
Landliebe Sahnepudding Schoko | Landliebe cream pudding chocolate | Landliebe pudín de nata chocolate ; 130 ; 3.3 ; Becher=150 ; N:6/16/13/0.5/0.1
Landliebe Milchreis | Landliebe rice pudding | Landliebe arroz con leche ; 115 ; 3.3 ; Becher=150 ; N:3/18/9/0.3/0.1
Landliebe Grießbrei Zimt | Landliebe semolina cinnamon | Landliebe sémola con canela ; 120 ; 3.5 ; Becher=150 ; N:3/19/10/0.3/0.1
Müller Milchreis Original | Müller rice pudding original | Müller arroz con leche original ; 110 ; 3.3 ; Becher=200 ; N:3/17/9/0.2/0.1
Müller Milchreis Apfel | Müller rice pudding apple | Müller arroz con leche manzana ; 110 ; 3 ; Becher=200 ; N:3/18/11/0.3/0.1
Müller Milchreis Erdbeer | Müller rice pudding strawberry | Müller arroz con leche fresa ; 110 ; 3 ; Becher=200 ; N:3/18/11/0.3/0.1
Müller Grießpudding Original | Müller semolina pudding | Müller sémola original ; 105 ; 3.3 ; Becher=200 ; N:3/15/10/0.2/0.1
Müller Grießpudding Himbeere | Müller semolina raspberry | Müller sémola frambuesa ; 110 ; 3 ; Becher=200 ; N:3/16/11/0.3/0.1
Müller Pro Pudding Schoko | Müller PRO pudding chocolate | Müller PRO pudín chocolate ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Oh! Protein Pudding Schoko | Oh! protein pudding chocolate | Oh! pudín proteico chocolate ; 80 ; 10 ; Becher=180 ; N:1.5/6.5/3/0.5/0.2
Oh! Protein Pudding Vanille | Oh! protein pudding vanilla | Oh! pudín proteico vainilla ; 78 ; 10 ; Becher=180 ; N:1.5/6.5/3/0.3/0.2
Alpro Dessert Schoko | Alpro dessert chocolate | Alpro postre chocolate ; 85 ; 3 ; Becher=125 ; N:2/13/10/1/0.1
Alpro Dessert Karamell | Alpro dessert caramel | Alpro postre caramelo ; 85 ; 3 ; Becher=125 ; N:2/13/10/0.5/0.1
Alpro Dessert Dunkle Schokolade | Alpro dessert dark chocolate | Alpro postre chocolate negro ; 95 ; 3.3 ; Becher=125 ; N:2.5/15/11/1.5/0.1
Provamel Dessert Schoko | Provamel dessert chocolate | Provamel postre chocolate ; 90 ; 3 ; Becher=125 ; N:2.5/13/10/1/0.1
Andros Gourmand & Végétal Dessert | Andros plant-based dessert | Andros postre vegetal ; 120 ; 1.5 ; Becher=100 ; N:6/15/12/1/0.1
Mövenpick Feinjoghurt | Mövenpick fine yoghurt | Mövenpick yogur fino ; 135 ; 3 ; Becher=150 ; N:7/15/14/0.2/0.1
Mövenpick Mousse au Chocolat | Mövenpick chocolate mousse | Mövenpick mousse de chocolate ; 230 ; 4.5 ; Becher=90 ; N:15/18/16/1.5/0.1
Tiramisu (Becher, Kühlregal) | Tiramisu cup (chilled) | Tiramisú en vasito ; 270 ; 4.5 ; Becher=100 ; N:17/25/18/0.5/0.1
Panna Cotta mit Erdbeersoße (Becher) | Panna cotta with strawberry sauce | Panna cotta con salsa de fresa ; 200 ; 2.5 ; Becher=100 ; N:13/17/15/0.3/0.1
Crème Caramel (Becher) | Crème caramel cup | Flan en vasito ; 130 ; 3 ; Becher=100 ; N:2.5/23/21/0/0.1
Schokopudding mit Sahnehaube (Eigenmarke) | Chocolate pudding with cream (store brand) | Pudín de chocolate con nata (marca blanca) ; 150 ; 3 ; Becher=200 ; N:7/18/15/0.5/0.1
Vanillepudding mit Sahnehaube (Eigenmarke) | Vanilla pudding with cream (store brand) | Pudín de vainilla con nata (marca blanca) ; 140 ; 3 ; Becher=200 ; N:6/18/15/0.2/0.1
Milchreis (Eigenmarke, Becher) | Rice pudding cup (store brand) | Arroz con leche (marca blanca) ; 115 ; 3.2 ; Becher=200 ; N:3/19/10/0.3/0.1
Grießpudding (Eigenmarke, Becher) | Semolina pudding cup (store brand) | Sémola (marca blanca) ; 110 ; 3.3 ; Becher=200 ; N:3/18/12/0.3/0.1
Protein-Pudding (Eigenmarke) | Protein pudding (store brand) | Pudín proteico (marca blanca) ; 75 ; 10 ; Becher=200 ; N:1.5/6/3/0.5/0.2
Milbona Pudding mit Sahne (Lidl) | Milbona pudding with cream (Lidl) | Milbona pudín con nata (Lidl) ; 145 ; 3 ; Becher=200 ; N:7/18/15/0.3/0.1
Desira Dessert mit Sahne (Aldi) | Desira dessert with cream (Aldi) | Desira postre con nata (Aldi) ; 145 ; 3 ; Becher=200 ; N:7/18/15/0.3/0.1
Ja! Schokoladenpudding (Rewe) | Ja! chocolate pudding (Rewe) | Ja! pudín de chocolate (Rewe) ; 110 ; 3 ; Becher=125 ; N:3/18/15/0.5/0.1
Gut & Günstig Grießpudding (Edeka) | Gut & Günstig semolina pudding (Edeka) | Gut & Günstig sémola (Edeka) ; 110 ; 3.3 ; Becher=125 ; N:3/18/12/0.3/0.1
Leckerpudding Schoko | Chocolate pudding (classic cup) | Pudín de chocolate clásico ; 115 ; 3 ; Becher=125 ; N:3/18/15/0.5/0.1
Ehrmann Mousse au Chocolat | Ehrmann chocolate mousse | Ehrmann mousse de chocolate ; 200 ; 4 ; Becher=80 ; N:12/19/17/1.5/0.1
Bonne Maman Crème Brûlée | Bonne Maman crème brûlée | Bonne Maman crème brûlée ; 290 ; 3.5 ; Becher=100 ; N:23/17/16/0/0.1
Bonne Maman Mousse au Chocolat | Bonne Maman chocolate mousse | Bonne Maman mousse de chocolate ; 260 ; 5 ; Becher=70 ; N:17/22/20/2/0.1
Bonne Maman Pot de Crème Schoko | Bonne Maman chocolate pot de crème | Bonne Maman crema de chocolate ; 180 ; 3.5 ; Becher=100 ; N:9/20/18/1/0.1
Rote Grütze mit Vanillesoße (Becher) | Red berry pudding with vanilla sauce | Rote Grütze con salsa de vainilla ; 130 ; 1.5 ; Becher=200 ; N:2.5/24/20/1/0.1
Vanillesoße (fertig) | Vanilla sauce (ready-made) | Salsa de vainilla (lista) ; 100 ; 3 ; EL=15 | Becher=500 ; N:3/17/14/0/0.1
Schokoladensoße (fertig) | Chocolate sauce (ready-made) | Salsa de chocolate (lista) ; 300 ; 2.5 ; EL=20 ; N:10/50/45/2/0.1
Karamellsoße (fertig) | Caramel sauce (ready-made) | Salsa de caramelo (lista) ; 330 ; 1.5 ; EL=20 ; N:10/58/50/0/0.6

@Kuchen & Torten | Cakes & tarts | Tartas y pasteles ; 🍰
Apfelkuchen gedeckt (Stück) | Covered apple pie (slice) | Tarta de manzana cubierta (porción) ; 260 ; 3 ; Stück=120 ; N:11/37/18/1.5/0.2
Apfelkuchen mit Streuseln (Stück) | Apple crumble cake (slice) | Tarta de manzana con crumble (porción) ; 280 ; 3.5 ; Stück=120 ; N:12/39/20/1.5/0.2
Käsekuchen / Käsesahne (Stück) | Cheesecake (slice) | Tarta de queso (porción) ; 250 ; 8 ; Stück=130 ; N:14/23/17/0.3/0.3
Käsekuchen mit Mandarinen (Stück) | Cheesecake with mandarins (slice) | Tarta de queso con mandarinas (porción) ; 230 ; 7 ; Stück=130 ; N:10/26/18/0.5/0.3
Erdbeerkuchen mit Tortenguss (Stück) | Strawberry cake (slice) | Tarta de fresas (porción) ; 180 ; 3 ; Stück=120 ; N:5/30/20/1.5/0.1
Erdbeer-Sahne-Torte (Stück) | Strawberry cream cake (slice) | Tarta de fresa y nata (porción) ; 260 ; 4 ; Stück=130 ; N:15/27/20/1/0.1
Schwarzwälder Kirschtorte (Stück) | Black Forest gateau (slice) | Tarta Selva Negra (porción) ; 290 ; 4 ; Stück=130 ; N:18/28/21/1/0.2
Sachertorte (Stück) | Sachertorte (slice) | Tarta Sacher (porción) ; 380 ; 5 ; Stück=100 ; N:18/47/38/3/0.2
Donauwelle (Stück) | Danube wave cake (slice) | Pastel ola del Danubio (porción) ; 370 ; 5 ; Stück=110 ; N:21/40/28/1.5/0.3
Bienenstich (Stück) | Bee sting cake (slice) | Pastel picadura de abeja (porción) ; 330 ; 5 ; Stück=110 ; N:17/40/22/1.5/0.4
Frankfurter Kranz (Stück) | Frankfurt crown cake (slice) | Corona de Frankfurt (porción) ; 380 ; 5 ; Stück=110 ; N:22/40/30/0.5/0.3
Marmorkuchen (Stück) | Marble cake (slice) | Bizcocho mármol (porción) ; 390 ; 6 ; Stück=70 ; N:20/50/30/1.5/0.5
Zitronenkuchen (Stück) | Lemon cake (slice) | Bizcocho de limón (porción) ; 380 ; 5 ; Stück=70 ; N:19/49/32/1/0.4
Rührkuchen (Stück) | Pound cake (slice) | Bizcocho (porción) ; 400 ; 6 ; Stück=70 ; N:20/50/28/1.2/0.5
Nusskuchen (Stück) | Nut cake (slice) | Bizcocho de nueces (porción) ; 420 ; 7 ; Stück=70 ; N:24/43/28/3/0.3
Rüblitorte (Stück) | Carrot cake (slice) | Pastel de zanahoria (porción) ; 350 ; 6 ; Stück=100 ; N:19/38/28/3/0.3
Mohnkuchen mit Streuseln (Stück) | Poppy seed crumble cake (slice) | Tarta de amapola (porción) ; 360 ; 8 ; Stück=110 ; N:17/40/22/4/0.3
Zwetschgenkuchen (Stück) | Plum cake (slice) | Tarta de ciruela (porción) ; 210 ; 3.5 ; Stück=120 ; N:7/33/18/2/0.1
Rhabarberkuchen (Stück) | Rhubarb cake (slice) | Tarta de ruibarbo (porción) ; 240 ; 4 ; Stück=120 ; N:9/36/22/1.5/0.2
Kirschstreusel (Stück) | Cherry crumble cake (slice) | Tarta de cerezas con crumble (porción) ; 290 ; 4 ; Stück=120 ; N:12/42/22/1.5/0.2
Butterkuchen (Stück) | Butter cake (slice) | Pastel de mantequilla (porción) ; 380 ; 6 ; Stück=90 ; N:18/48/20/1.5/0.5
Streuselkuchen (Stück) | Crumble cake (slice) | Pastel de crumble (porción) ; 390 ; 6 ; Stück=90 ; N:18/52/25/1.5/0.4
Eierschecke (Stück) | Eierschecke (slice) | Eierschecke (porción) ; 300 ; 7 ; Stück=120 ; N:15/32/20/0.5/0.3
Linzer Torte (Stück) | Linzer torte (slice) | Tarta Linzer (porción) ; 420 ; 6 ; Stück=90 ; N:22/50/25/3/0.2
Esterhazy-Schnitte | Esterházy slice | Porción Esterházy ; 430 ; 7 ; Stück=90 ; N:26/40/33/3/0.1
Punschkrapfen | Punschkrapfen | Punschkrapfen ; 400 ; 3 ; Stück=80 ; N:16/60/48/1/0.2
Cremeschnitte | Cream slice | Milhojas de crema ; 300 ; 4 ; Stück=120 ; N:17/32/18/0.5/0.3
Malakofftorte (Stück) | Malakoff cake (slice) | Tarta Malakoff (porción) ; 380 ; 5 ; Stück=120 ; N:22/38/28/1/0.2
Topfentorte (Stück) | Quark cake (slice) | Tarta de requesón (porción) ; 240 ; 8 ; Stück=120 ; N:11/26/18/0.5/0.3
Muffin Schoko | Chocolate muffin | Muffin de chocolate ; 420 ; 6 ; Stück=100 ; N:22/50/30/2/0.6
Muffin Blaubeere | Blueberry muffin | Muffin de arándanos ; 380 ; 5 ; Stück=100 ; N:18/48/26/1.5/0.6
Cupcake mit Frosting | Cupcake with frosting | Cupcake con glaseado ; 420 ; 4 ; Stück=80 ; N:21/54/40/1/0.4
Cheesecake New York (Stück) | New York cheesecake (slice) | Cheesecake Nueva York (porción) ; 330 ; 6 ; Stück=130 ; N:23/25/18/0.5/0.5
Tiramisu (Portion, Konditorei) | Tiramisu (portion, bakery) | Tiramisú (porción, pastelería) ; 290 ; 6 ; Portion=130 ; N:18/26/18/0.5/0.1`;
