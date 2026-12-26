/* =====================================================================
   LA CARTE DU RESTAURANT POLONIA
   C'est ICI qu'on change un plat ou un prix.

   prix  : en centimes (550 = 5,50 €)
           null = "Prix sur place"      "?" = "À confirmer"
   photo : ajoutez photo:"images/mon-plat.jpg" pour remplacer le dessin
   Textes : toujours dans l'ordre [français, polonais, anglais, allemand]
   ===================================================================== */
(function () {
  "use strict";
  var L = function (a) { return { fr: a[0], pl: a[1], en: a[2], de: a[3] }; };
  function P(id, nom, prix, tags, art, court, long, plus) {
    var x = { id: id, nom: nom, prix: prix, tags: tags, art: art, court: L(court), long: L(long) };
    for (var k in plus) x[k] = plus[k];
    return x;
  }
  function C(id, label) { return { id: id, label: L(label) }; }
  function O(id, label, choix) { return { id: id, label: L(label), choix: choix }; }
  var V = ["veg"], M = ["viande"], F = ["poisson"];

  /* ---------- Choix proposés dans les fiches ---------- */
  var CUISSON = O("cuisson", ["Préparation", "Sposób podania", "Preparation", "Zubereitung"], [
    C("eau", ["Traditionnelles", "Gotowane", "Boiled", "Gekocht"]),
    C("poele", ["Poêlées", "Smażone", "Pan-fried", "Gebraten"])
  ]);
  var ACCOMP = O("accomp", ["Accompagnement souhaité (à confirmer avec l’équipe)", "Wybrany dodatek (do potwierdzenia z obsługą)", "Preferred side (please confirm with the staff)", "Gewünschte Beilage (bitte mit dem Team abklären)"], [
    C("apres", ["Je choisirai sur place", "Wybiorę na miejscu", "I’ll choose there", "Vor Ort wählen"]),
    C("slaskie", ["Kluski śląskie", "Kluski śląskie", "Kluski śląskie", "Kluski śląskie"]),
    C("kopytka", ["Kopytka", "Kopytka", "Kopytka", "Kopytka"]),
    C("para", ["Kluski na parze", "Kluski na parze", "Kluski na parze", "Kluski na parze"]),
    C("placki", ["Placki", "Placki", "Placki", "Placki"]),
    C("puree", ["Purée", "Purée ziemniaczane", "Mashed potatoes", "Kartoffelpüree"])
  ]);
  var CHAMPI = O("champi", ["Champignons", "Grzyby", "Mushrooms", "Pilze"], [
    C("bois", ["Des bois", "Borowiki", "Porcini", "Steinpilze"]),
    C("paris", ["De Paris", "Pieczarki", "Button mushrooms", "Champignons"])
  ]);
  var CORNI = O("corni", ["Cornichon", "Ogórek", "Pickle", "Gurke"], [
    C("saumure", ["Au saumure", "Kiszony", "Brine-fermented", "Salzgurke"]),
    C("doux", ["Aigre-doux", "Konserwowy", "Sweet and sour", "Süßsauer"])
  ]);
  var FRUIT = O("fruit", ["Fruit (selon la saison)", "Owoce (w sezonie)", "Fruit (in season)", "Obst (je nach Saison)"], [
    C("myrtille", ["Myrtilles", "Borówki", "Blueberries", "Heidelbeeren"]),
    C("fraise", ["Fraises", "Truskawki", "Strawberries", "Erdbeeren"])
  ]);
  function liste(label, noms) {
    return O("parfum", label, noms.map(function (n) {
      var a = Array.isArray(n) ? n : [n, n, n, n];
      return C(a[0], a);
    }));
  }
  var PARFUM = ["Parfum", "Smak", "Flavour", "Sorte"];
  var MARQUE = ["Vodka", "Wódka", "Vodka", "Wodka"];
  var SOPLICA = liste(PARFUM, [
    ["Noisette", "Orzech laskowy", "Hazelnut", "Haselnuss"],
    ["Prune", "Śliwka", "Plum", "Pflaume"],
    ["Framboise", "Malina", "Raspberry", "Himbeere"],
    ["Citron / miel", "Cytryna z miodem", "Lemon / honey", "Zitrone / Honig"],
    ["Chocolat / noisette", "Czekolada z orzechami", "Chocolate / hazelnut", "Schokolade / Nuss"],
    ["Myrtille", "Borówka", "Blueberry", "Heidelbeere"],
    ["Cerise", "Wiśnia", "Cherry", "Kirsche"],
    ["Mirabelle", "Mirabelka", "Mirabelle plum", "Mirabelle"],
    ["Pomme", "Jabłko", "Apple", "Apfel"]
  ]);

  /* ---------- Phrases communes ---------- */
  var SOPL = ["25° à 30°, 3 cl", "25–30%, 3 cl", "25–30% ABV, 3 cl", "25–30 % Vol., 3 cl"];

  window.CARTE = [
  /* ================= ENTRÉES ================= */
  { id: "entrees", pl: "Przystawki", nom: L(["Entrées", "Przystawki", "Starters", "Vorspeisen"]), groupes: [{ plats: [
    P("sledz-huile", "Filet ze śledzia w oleju", 550, F, "hareng",
      ["Filet de hareng à l’huile", "Filet śledziowy w oleju", "Herring fillet in oil", "Heringsfilet in Öl"],
      ["Un filet de hareng fondant, adouci par l’huile. En Pologne, c’est souvent la première assiette posée sur la table, avec un verre de vodka bien fraîche à côté.",
       "Delikatny filet śledziowy w oleju. Klasyka polskiego stołu, najlepsza z kieliszkiem dobrze schłodzonej wódki.",
       "A tender herring fillet mellowed in oil. In Poland it is often the first plate on the table, next to a well-chilled glass of vodka.",
       "Ein zartes, in Öl mildes Heringsfilet. In Polen steht es oft als Erstes auf dem Tisch, neben einem eiskalten Wodka."]),
    P("sledz-tomates", "Tradycyjny śledź z suszonymi pomidorami", null, F, "hareng-tomates",
      ["Hareng mariné aux tomates séchées", "Śledź marynowany z suszonymi pomidorami", "Marinated herring with sun-dried tomatoes", "Marinierter Hering mit getrockneten Tomaten"],
      ["Le hareng mariné rencontre la tomate séchée : salé, acidulé et ensoleillé à la fois. Une entrée pleine de caractère.",
       "Marynowany śledź z suszonymi pomidorami: słony, kwaskowy i wyrazisty.",
       "Marinated herring meets sun-dried tomato: salty, tangy and bright. A starter with real character.",
       "Marinierter Hering trifft auf getrocknete Tomaten: salzig, säuerlich und würzig. Eine Vorspeise mit Charakter."]),
    P("sledz-moutarde", "Tradycyjny śledź w sosie musztardowym i kawior", null, F, "hareng-moutarde",
      ["Hareng mariné sauce moutarde et caviar", "Śledź w sosie musztardowym z kawiorem", "Marinated herring, mustard sauce and caviar", "Marinierter Hering in Senfsauce mit Kaviar"],
      ["Une sauce moutarde onctueuse qui relève le hareng, et de petites perles de caviar qui éclatent en bouche. L’entrée des jours de fête.",
       "Kremowy sos musztardowy podkreśla smak śledzia, a kawior dodaje odświętnego charakteru.",
       "A creamy mustard sauce lifts the herring, with little pearls of caviar that pop on the tongue. A festive starter.",
       "Cremige Senfsauce bringt den Hering zur Geltung, dazu kleine Kaviarperlen. Eine festliche Vorspeise."]),
    P("wedlin", "Talerzyk wędlin", 830, M, "wedlin",
      ["Assiette de charcuteries", "Wybór wędlin", "Plate of Polish cold cuts", "Polnische Wurstplatte"],
      ["Un assortiment de charcuteries à la polonaise, à picorer et à partager pendant que les plats chauds se préparent.",
       "Talerz tradycyjnych wędlin, w sam raz do podzielenia się przed daniem głównym.",
       "A selection of Polish-style cold cuts, made for sharing while the hot dishes are on their way.",
       "Eine Auswahl polnischer Wurstwaren zum Teilen, während die warmen Gerichte zubereitet werden."]),
    P("smalec", "Smalec i ogórek", 590, M, "smalec",
      ["Saindoux à tartiner et cornichon au saumure", "Smalec z ogórkiem kiszonym", "Lard spread with brine pickle", "Schmalz mit Salzgurke"],
      ["Le grand classique des tables de campagne : un saindoux à tartiner généreusement sur le pain, réveillé par le croquant acidulé du cornichon au saumure.",
       "Wiejski klasyk: smalec na chlebie i chrupiący ogórek kiszony.",
       "A countryside classic: lard spread thickly on bread, woken up by the sour crunch of a brine pickle.",
       "Ein Klassiker vom Land: Schmalz dick aufs Brot, dazu die säuerlich-knackige Salzgurke."]),
    P("surowki-e", "Surówki", 480, V, "surowki",
      ["Salade de crudités marinées", "Zestaw surówek", "Marinated raw vegetable salad", "Marinierter Rohkostsalat"],
      ["Des crudités marinées, fraîches et croquantes. La touche acidulée qui ouvre l’appétit.",
       "Świeże, chrupiące surówki, które pobudzają apetyt.",
       "Fresh, crunchy marinated vegetables with the tang that opens the appetite.",
       "Frisches, knackiges mariniertes Gemüse, das den Appetit anregt."])
  ]}]},

  /* ================= SOUPES ================= */
  { id: "soupes", pl: "Zupy", nom: L(["Soupes", "Zupy", "Soups", "Suppen"]), groupes: [{ plats: [
    P("zurek", "Żurek", 750, M, "zurek",
      ["Seigle fermenté et saucisse fumée", "Na zakwasie żytnim z wędzoną kiełbasą", "Sour rye soup with smoked sausage", "Saure Roggensuppe mit Räucherwurst"],
      ["La soupe la plus emblématique de Pologne. Le seigle fermenté lui donne une acidité franche, la saucisse fumée apporte la profondeur. Réconfortante dès la première cuillère.",
       "Najbardziej polska z zup: kwaskowy żurek na zakwasie z wędzoną kiełbasą. Rozgrzewa od pierwszej łyżki.",
       "Poland’s most emblematic soup. Fermented rye gives it a clean sourness, smoked sausage gives it depth. Comforting from the first spoonful.",
       "Die wohl typischste Suppe Polens. Vergorener Roggen sorgt für feine Säure, Räucherwurst für Tiefe. Wärmt ab dem ersten Löffel."]),
    P("zurek-pain", "Żurek w chlebie", 880, M, "zurek-pain",
      ["Żurek servi dans un pain (7,50 € + 1,30 €)", "Żurek podany w chlebie (7,50 € + 1,30 €)", "Żurek served in a bread bowl (€7.50 + €1.30)", "Żurek im Brotlaib serviert (7,50 € + 1,30 €)"],
      ["Le żurek servi au cœur d’un pain creusé. On savoure la soupe, puis on dévore le bol, imprégné de tous ses parfums.",
       "Żurek w bochenku chleba: najpierw zupa, potem pyszna, nasiąknięta skórka.",
       "Żurek served inside a hollowed loaf. Enjoy the soup, then eat the bowl, soaked in all its flavour.",
       "Żurek im ausgehöhlten Brot: erst die Suppe genießen, dann die aromatisch durchzogene Schale essen."]),
    P("barszcz", "Barszcz czerwony", 600, [], "barszcz",
      ["Soupe à la betterave rouge", "Klasyczny barszcz z buraków", "Red beetroot soup", "Rote-Bete-Suppe"],
      ["Une soupe d’un rouge rubis, à la betterave, douce et légèrement acidulée. Élégante, légère, et très polonaise.",
       "Rubinowy barszcz z buraków, delikatnie kwaskowy i aromatyczny.",
       "A ruby-red beetroot soup, gently sweet and tangy. Elegant, light and thoroughly Polish.",
       "Eine rubinrote Rote-Bete-Suppe, mild-süß und leicht säuerlich. Elegant, leicht und typisch polnisch."]),
    P("flaczki", "Flaczkowa", null, M, "flaczki",
      ["Soupe aux tripes", "Tradycyjne flaki", "Tripe soup", "Kuttelsuppe"],
      ["La soupe aux tripes, plat de caractère que les connaisseurs réclament. Un bouillon relevé et nourrissant.",
       "Treściwe, dobrze doprawione flaki dla prawdziwych smakoszy.",
       "Tripe soup, a dish with character that connoisseurs ask for. A well-seasoned, hearty broth.",
       "Kuttelsuppe, ein Gericht mit Charakter für Kenner. Eine kräftig gewürzte, sättigende Brühe."]),
    P("zupa-jour", "Zupa z dnia", 700, [], "zupa-jour",
      ["Soupe du jour", "Zupa dnia", "Soup of the day", "Tagessuppe"],
      ["La soupe change selon le jour. Demandez à l’équipe ce qui mijote aujourd’hui.",
       "Codziennie inna. Zapytaj obsługę, co dziś gotujemy.",
       "It changes from day to day. Ask the staff what is simmering today.",
       "Sie wechselt täglich. Fragen Sie das Team, was heute im Topf ist."])
  ]}]},

  /* ================= PLATS ================= */
  { id: "plats", pl: "Nasze Dania", nom: L(["Plats", "Dania", "Mains", "Hauptgerichte"]), groupes: [
    { titre: L(["Pierogi tradycyjne", "Pierogi tradycyjne", "Pierogi tradycyjne", "Pierogi tradycyjne"]),
      sous: L(["Ravioles polonaises, 10 pièces, traditionnelles ou poêlées", "10 sztuk, gotowane albo smażone", "Polish dumplings, 10 pieces, boiled or pan-fried", "Polnische Teigtaschen, 10 Stück, gekocht oder gebraten"]),
      regle: L(["Pas de mélange possible", "Bez mieszania smaków", "No mixed plates", "Keine gemischten Teller"]), plats: [
      P("ruskie", "Ruskie", "?", V, "pierogi-ruskie",
        ["Pommes de terre et fromage", "Ziemniaki i ser", "Potato and cheese", "Kartoffeln und Käse"],
        ["Les pierogi les plus aimés : une pâte souple qui renferme une farce fondante de pommes de terre et de fromage. Poêlés, ils dorent et croustillent sur les bords.",
         "Najbardziej lubiane pierogi: miękkie ciasto i kremowy farsz z ziemniaków i sera. Smażone są rumiane i chrupiące.",
         "The best-loved pierogi: soft dough around a melting filling of potato and cheese. Pan-fried, the edges turn golden and crisp.",
         "Die beliebtesten Pierogi: weicher Teig mit cremiger Füllung aus Kartoffeln und Käse. Gebraten werden die Ränder goldbraun und knusprig."], { opts: [CUISSON] }),
      P("swojskie", "Swojskie", null, M, "pierogi-swojskie",
        ["Pommes de terre et saucisse de porc", "Ziemniaki i kiełbasa", "Potato and pork sausage", "Kartoffeln und Schweinswurst"],
        ["La version rustique : la douceur de la pomme de terre relevée par la saucisse de porc. Généreux et savoureux.",
         "Swojski smak: ziemniaki i wieprzowa kiełbasa. Sycące i aromatyczne.",
         "The rustic version: mellow potato livened up with pork sausage. Generous and full of flavour.",
         "Die rustikale Variante: milde Kartoffel mit würziger Schweinswurst. Herzhaft und großzügig."], { opts: [CUISSON] }),
      P("szpinak", "Szpinakowe z serem", null, V, "pierogi-epinards",
        ["Épinards et fromage", "Szpinak i ser", "Spinach and cheese", "Spinat und Käse"],
        ["Des épinards et du fromage dans une pâte délicate : un accord vert, crémeux et plein de fraîcheur.",
         "Delikatne ciasto, a w środku szpinak z serem: kremowo i świeżo.",
         "Spinach and cheese in delicate dough: green, creamy and fresh-tasting.",
         "Spinat und Käse in zartem Teig: cremig und angenehm frisch."], { opts: [CUISSON] }),
      P("choux-champi", "Kapustą i grzybami", null, V, "pierogi-choux",
        ["Choux et champignons", "Kapusta i grzyby", "Cabbage and mushroom", "Kraut und Pilze"],
        ["Le duo des forêts polonaises : le chou et les champignons. C’est la farce que l’on retrouve sur les tables de Noël en Pologne.",
         "Kapusta z grzybami, czyli smak polskiej Wigilii.",
         "The great Polish woodland pairing of cabbage and mushrooms, the filling served on Polish Christmas Eve tables.",
         "Kraut und Pilze, das klassische Paar der polnischen Küche, wie es an Heiligabend auf den Tisch kommt."], { opts: [CUISSON] }),
      P("viande", "Z mięsem", null, M, "pierogi-viande",
        ["Viande de bœuf et porc", "Wołowina i wieprzowina", "Beef and pork", "Rind- und Schweinefleisch"],
        ["Une farce de bœuf et de porc, juteuse et bien assaisonnée, pour les gros appétits.",
         "Soczysty farsz z wołowiny i wieprzowiny dla głodnych.",
         "A juicy, well-seasoned beef and pork filling for hearty appetites.",
         "Eine saftige, gut gewürzte Füllung aus Rind und Schwein für den großen Hunger."], { opts: [CUISSON] }),
      P("oie", "Z gęsi", "?", M, "pierogi-oie",
        ["Viande d’oie", "Mięso z gęsi", "Goose meat", "Gänsefleisch"],
        ["La viande d’oie donne à ces pierogi une saveur riche et parfumée. Une variante plus rare, à essayer.",
         "Pierogi z gęsiną o bogatym, szlachetnym smaku.",
         "Goose meat gives these pierogi a rich, fragrant flavour. A rarer version worth trying.",
         "Gänsefleisch gibt diesen Pierogi ein volles, feines Aroma. Eine seltenere Variante, die sich lohnt."], { opts: [CUISSON] }),
      P("veau", "Z cielęciną", null, M, "pierogi-veau",
        ["Viande de veau", "Mięso cielęce", "Veal", "Kalbfleisch"],
        ["Une farce au veau, tendre et délicate, pour celles et ceux qui aiment les saveurs tout en finesse.",
         "Delikatny farsz cielęcy dla lubiących subtelne smaki.",
         "A tender, delicate veal filling for those who like their flavours subtle.",
         "Eine zarte, feine Kalbfleischfüllung für alle, die es dezent mögen."], { opts: [CUISSON] }),
      P("pierogi-jour", "Albo Pierogi z dnia", null, [], "pierogi-jour",
        ["Ravioles du jour", "Pierogi dnia", "Pierogi of the day", "Pierogi des Tages"],
        ["La farce du moment, au choix de la cuisine. Demandez-la à l’équipe.",
         "Farsz dnia. Zapytaj obsługę.",
         "Today’s filling, chosen by the kitchen. Ask the staff.",
         "Die Füllung des Tages nach Wahl der Küche. Fragen Sie das Team."], { opts: [CUISSON] })
    ]},
    { titre: L(["Les autres plats", "Pozostałe dania", "Other mains", "Weitere Gerichte"]), plats: [
      P("placki-g", "Placki góralskie", "?", V, "placki-sauce",
        ["Râpés de pommes de terre, sauce aux champignons des bois", "Placki ziemniaczane z sosem borowikowym", "Potato pancakes with wild mushroom sauce", "Kartoffelpuffer mit Steinpilzsauce"],
        ["Des galettes de pommes de terre râpées, croustillantes dehors et moelleuses dedans, nappées d’une sauce aux champignons des bois. Le goût des montagnes polonaises.",
         "Chrupiące placki ziemniaczane polane aromatycznym sosem z grzybów leśnych. Smak gór.",
         "Grated potato pancakes, crisp outside and soft inside, covered in wild mushroom sauce. A taste of the Polish highlands.",
         "Geriebene Kartoffelpuffer, außen knusprig und innen weich, mit Waldpilzsauce. Ein Geschmack der polnischen Berge."]),
      P("krupniok", "Krupnioki « Kaszanka Śląska »", "?", M, "krupniok",
        ["Boudin à l’orge, pommes de terre ou purée, cornichon", "Z ziemniakami lub purée i ogórkiem", "Barley blood sausage, potatoes or mash, pickle", "Grützwurst mit Kartoffeln oder Püree und Gurke"],
        ["Le boudin de Silésie à l’orge, bien doré, avec ses pommes de terre et son cornichon. Un plat de mineurs, franc et généreux.",
         "Śląski krupniok z kaszą, z ziemniakami i ogórkiem. Proste, sycące, prawdziwe.",
         "Silesian barley blood sausage with potatoes and pickle. A miners’ dish, honest and generous.",
         "Schlesische Grützwurst mit Gerste, Kartoffeln und Gurke. Ein ehrliches, kräftiges Bergmannsgericht."]),
      P("klops", "Kotlet mielony i puree « Klops »", null, M, "klops",
        ["Fricadelle à la polonaise et purée", "Kotlet mielony z puree", "Polish meatball patty with mash", "Polnische Frikadelle mit Püree"],
        ["La fricadelle dorée à la poêle, tendre à cœur, posée près d’une purée onctueuse. Le plat qui rappelle la maison.",
         "Rumiany kotlet mielony z kremowym puree. Smak domowego obiadu.",
         "A pan-browned meat patty, tender inside, beside smooth mashed potatoes. Home cooking at its most comforting.",
         "Goldbraun gebratene Frikadelle, innen saftig, mit cremigem Püree. Schmeckt wie zu Hause."]),
      P("golabki", "Gołąbki (2)", null, [], "golabki",
        ["Choux farcis, 2 pièces", "Dwie sztuki", "Stuffed cabbage rolls, 2 pieces", "Kohlrouladen, 2 Stück"],
        ["Deux rouleaux de chou farcis, longuement mijotés jusqu’à devenir fondants. Un incontournable des repas de famille.",
         "Dwa gołąbki duszone do miękkości, klasyk rodzinnych obiadów.",
         "Two stuffed cabbage rolls, slowly simmered until meltingly soft. A family-table favourite.",
         "Zwei Kohlrouladen, langsam geschmort, bis sie butterweich sind. Ein Liebling am Familientisch."]),
      P("bigos", "Bigos i dodatki na wybór", null, [], "bigos",
        ["Choucroute polonaise, accompagnement au choix", "Z dodatkiem do wyboru", "Polish hunter’s stew with a side of your choice", "Polnischer Krauteintopf mit Beilage nach Wahl"],
        ["Le plat national : du chou mijoté longuement jusqu’à concentrer tous les parfums. On dit en Pologne qu’il est encore meilleur réchauffé.",
         "Narodowe danie: długo duszona kapusta pełna aromatów. Mówią, że odgrzewany smakuje najlepiej.",
         "The national dish: cabbage stewed slowly until every flavour is concentrated. Poles say it is even better reheated.",
         "Das Nationalgericht: lange geschmortes Kraut mit konzentriertem Aroma. In Polen heißt es, aufgewärmt schmecke er noch besser."], { opts: [ACCOMP] }),
      P("oie-chou", "Gęś w kapuście i dodatki na wybór", null, M, "oie-chou",
        ["Choucroute à l’oie, accompagnement au choix", "Z dodatkiem do wyboru", "Goose with cabbage and a side of your choice", "Gans im Kraut mit Beilage nach Wahl"],
        ["L’oie mijotée dans le chou : la chair parfume la choucroute, le chou garde l’oie moelleuse. Un plat de grande occasion.",
         "Gęś duszona w kapuście: soczyste mięso i aromatyczna kapusta. Danie od święta.",
         "Goose cooked in cabbage: the meat flavours the cabbage, the cabbage keeps the goose moist. A dish for special occasions.",
         "Gans im Kraut geschmort: Das Fleisch würzt das Kraut, das Kraut hält die Gans saftig. Ein Festtagsgericht."], { opts: [ACCOMP] }),
      P("gulasz", "Gulasz wieprzowy i dodatki na wybór", 2180, M, "gulasz",
        ["Goulache de porc, accompagnement au choix", "Z dodatkiem do wyboru", "Pork goulash with a side of your choice", "Schweinegulasch mit Beilage nach Wahl"],
        ["Des morceaux de porc fondants dans une sauce épaisse et parfumée. Avec des kluski pour ne pas en laisser une goutte.",
         "Miękka wieprzowina w gęstym, aromatycznym sosie. Kluski zbiorą go do ostatniej kropli.",
         "Melting pieces of pork in a thick, fragrant sauce. Add kluski to mop up every last drop.",
         "Zarte Schweinefleischstücke in sämiger, würziger Sauce. Mit Kluski bleibt kein Tropfen übrig."], { opts: [ACCOMP] })
    ]},
    { titre: L(["Krokiety i sos grzybowy", "Krokiety i sos grzybowy", "Krokiety i sos grzybowy", "Krokiety i sos grzybowy"]),
      sous: L(["2 crêpes panées et farcies, fricassée de champignons des bois", "2 sztuki z sosem z leśnych grzybów", "2 breaded stuffed crêpes with wild mushroom fricassee", "2 panierte, gefüllte Pfannkuchen mit Waldpilzragout"]), plats: [
      P("krok-champi", "Krokiety z grzybami i serem", 1380, V, "krokiety",
        ["Champignons et fromage", "Grzyby i ser", "Mushroom and cheese", "Pilze und Käse"],
        ["Deux crêpes roulées, panées puis dorées : ça croustille, puis le cœur aux champignons et au fromage fond en bouche.",
         "Dwa chrupiące krokiety z grzybami i ciągnącym się serem.",
         "Two rolled crêpes, breaded and browned: first the crunch, then a melting mushroom and cheese centre.",
         "Zwei gerollte, panierte Pfannkuchen: erst knusprig, dann schmelzend mit Pilzen und Käse."]),
      P("krok-viande", "Krokiety z mięsem", 1380, M, "krokiety-viande",
        ["Viande de bœuf et porc", "Wołowina i wieprzowina", "Beef and pork", "Rind- und Schweinefleisch"],
        ["Deux crêpes farcies à la viande, à la panure croustillante, avec la sauce aux champignons qui fait tout le charme.",
         "Dwa krokiety z mięsem w chrupiącej panierce, z sosem grzybowym.",
         "Two meat-filled crêpes in a crisp crumb, with the mushroom sauce that makes all the difference.",
         "Zwei fleischgefüllte Pfannkuchen in knuspriger Panade, mit der Pilzsauce, die alles abrundet."])
    ]}
  ]},

  /* ================= ACCOMPAGNEMENTS ================= */
  { id: "accompagnements", pl: "Nasze Dodatki", nom: L(["Accompagnements & Sauces", "Dodatki i sosy", "Sides & Sauces", "Beilagen & Saucen"]), groupes: [
    { titre: L(["Accompagnements", "Dodatki", "Sides", "Beilagen"]), plats: [
      P("kluski-para", "Kluski na parze (2)", 550, V, "kluski-para",
        ["Pains vapeur, 2 pièces", "Drożdżowe, na parze", "Steamed bread dumplings, 2 pieces", "Hefeklöße, 2 Stück"],
        ["Des boules de pâte à pain cuites à la vapeur, légères comme un nuage, idéales pour saucer.",
         "Puszyste kluski na parze, idealne do sosu.",
         "Steamed balls of bread dough, light as a cloud and perfect with sauce.",
         "Luftige, gedämpfte Hefeklöße, ideal zum Auftunken der Sauce."]),
      P("slaskie", "Kluski śląskie (6)", 450, V, "slaskie",
        ["Boulettes de pommes de terre, 6 pièces", "Ziemniaczane z dołeczkiem", "Silesian potato dumplings, 6 pieces", "Schlesische Kartoffelklöße, 6 Stück"],
        ["Les boulettes de Silésie et leur petit creux au milieu, fait pour retenir la sauce. Moelleuses et douces.",
         "Śląskie kluski z dołeczkiem na sos.",
         "Silesian dumplings with their little dimple, made to hold the sauce. Soft and mellow.",
         "Schlesische Klöße mit der kleinen Mulde für die Sauce. Weich und mild."]),
      P("kopytka", "Kopytka", 450, V, "kopytka",
        ["Quenelles de pommes de terre", "Kluseczki ziemniaczane", "Potato dumplings", "Kartoffelnocken"],
        ["De petites quenelles de pommes de terre taillées en losange. Leur nom veut dire « petits sabots ».",
         "Małe ziemniaczane kopytka, które lubi każdy.",
         "Small diamond-cut potato dumplings. Their name means “little hooves”.",
         "Kleine, rautenförmig geschnittene Kartoffelnocken. Ihr Name bedeutet „kleine Hufe“."]),
      P("placki2", "Placki (2)", 550, V, "placki",
        ["Râpés de pommes de terre, 2 pièces", "Placki ziemniaczane", "Potato pancakes, 2 pieces", "Kartoffelpuffer, 2 Stück"],
        ["Deux galettes de pommes de terre bien dorées et croustillantes.",
         "Dwa rumiane, chrupiące placki ziemniaczane.",
         "Two golden, crispy potato pancakes.",
         "Zwei goldbraune, knusprige Kartoffelpuffer."]),
      P("puree", "Purée", 400, V, "puree",
        ["Purée de pommes de terre", "Purée ziemniaczane", "Mashed potatoes", "Kartoffelpüree"],
        ["Une purée de pommes de terre douce et onctueuse.",
         "Kremowe puree ziemniaczane.",
         "Smooth, creamy mashed potatoes.",
         "Cremiges, mildes Kartoffelpüree."]),
      P("ogorek", "Ogórek kiszony / konserwowy", 200, V, "ogorki",
        ["Cornichon au saumure ou aigre-doux", "Kiszony albo konserwowy", "Brine or sweet-and-sour pickle", "Salzgurke oder süßsaure Gurke"],
        ["Le cornichon à la polonaise, fermenté au saumure ou aigre-doux : le croquant qui rafraîchit chaque bouchée.",
         "Chrupiący ogórek, który odświeża każdy kęs.",
         "The Polish pickle, brine-fermented or sweet-and-sour: a crunch that refreshes every bite.",
         "Die polnische Gurke, milchsauer oder süßsauer: ein erfrischender Biss zu allem."], { opts: [CORNI] }),
      P("surowka", "Surówka / Sałatka", 480, V, "surowki",
        ["Crudités marinées, 50 g", "50 g", "Marinated raw vegetables, 50 g", "Marinierte Rohkost, 50 g"],
        ["Des crudités marinées pour apporter fraîcheur et croquant à votre plat.",
         "Świeży, chrupiący dodatek do dania.",
         "Marinated vegetables to add freshness and crunch to your plate.",
         "Mariniertes Gemüse für Frische und Biss zum Hauptgericht."])
    ]},
    { titre: L(["Sauces et crème", "Sosy i śmietana", "Sauces and cream", "Saucen und Sahne"]), plats: [
      P("sos", "Sos Borowikowy / Pieczarkowy", 430, [], "sauce",
        ["Sauce aux champignons, 50 g", "Grzybowy, 50 g", "Mushroom sauce, 50 g", "Pilzsauce, 50 g"],
        ["La sauce qui change tout : champignons des bois ou de Paris, à verser sur les placki, les kluski ou la purée.",
         "Sos, który zmienia wszystko: do placków, klusek i puree.",
         "The sauce that changes everything, with porcini or button mushrooms. Pour it over placki, kluski or mash.",
         "Die Sauce, die alles verwandelt: mit Steinpilzen oder Champignons, zu Puffern, Klößen oder Püree."], { opts: [CHAMPI] }),
      P("smietana", "Śmietana", 100, V, "smietana",
        ["Crème fraîche", "Do pierogów i zup", "Sour cream", "Sauerrahm"],
        ["Une cuillère de crème fraîche, la compagne naturelle des pierogi.",
         "Łyżka śmietany, najlepsza przyjaciółka pierogów.",
         "A spoonful of sour cream, the natural companion to pierogi.",
         "Ein Löffel Sauerrahm, der natürliche Begleiter der Pierogi."])
    ]},
    { titre: L(["Condiments", "Przyprawy", "Condiments", "Würzsaucen"]), sansPrix: true, plats: [
      P("moutarde", "Musztarda stołowa", null, V, "musztarda",
        ["Moutarde", "Klasyczna", "Table mustard", "Tafelsenf"],
        ["La moutarde de table.", "Klasyczna musztarda.", "Table mustard.", "Klassischer Tafelsenf."]),
      P("moutarde-miel", "Musztarda miodowa", null, V, "miodowa",
        ["Moutarde au miel", "Z miodem", "Honey mustard", "Honigsenf"],
        ["La douceur du miel et le piquant de la moutarde.", "Słodycz miodu i ostrość musztardy.", "Sweet honey with a mustard kick.", "Süßer Honig trifft auf die Schärfe des Senfs."]),
      P("chrzan", "Chrzan", null, V, "chrzan",
        ["Raifort", "Ostry", "Horseradish", "Meerrettich"],
        ["Le raifort, vif et piquant, qui réveille les charcuteries.", "Ostry chrzan, świetny do wędlin.", "Sharp, fiery horseradish that wakes up cold cuts.", "Scharfer Meerrettich, der zur Wurst perfekt passt."]),
      P("ail", "Sos czosnkowy", null, V, "ail",
        ["Sauce à l’ail", "Sos z czosnkiem", "Garlic sauce", "Knoblauchsauce"],
        ["Une sauce à l’ail parfumée.", "Aromatyczny sos czosnkowy.", "A fragrant garlic sauce.", "Eine aromatische Knoblauchsauce."])
    ]}
  ]},

  /* ================= DESSERTS ================= */
  { id: "desserts", pl: "Nasze Desery", nom: L(["Desserts", "Desery", "Desserts", "Desserts"]), groupes: [
    { titre: L(["Chauds, à la crème fraîche", "Na ciepło ze śmietaną", "Warm, with sour cream", "Warm, mit Sauerrahm"]), plats: [
      P("d-twarog", "3 Pierogi z twarogiem", null, V, "d-twarog",
        ["Ravioles au fromage blanc « Twarog »", "Trzy słodkie pierogi z twarogiem", "Three pierogi with twaróg curd cheese", "Drei Pierogi mit Twaróg-Quark"],
        ["Trois ravioles chaudes au cœur de fromage blanc, servies avec de la crème fraîche. La douceur, tout simplement.",
         "Trzy ciepłe pierogi z twarogiem i śmietaną. Sama słodycz.",
         "Three warm dumplings with a curd cheese centre, served with sour cream. Pure comfort.",
         "Drei warme Teigtaschen mit Quarkfüllung und Sauerrahm. Einfach wohltuend."]),
      P("d-nalesnik", "Naleśnik z serem i wiśnie", null, V, "nalesnik",
        ["Crêpe au fromage blanc et cerises", "Z twarogiem i wiśniami", "Curd cheese crêpe with cherries", "Quarkpfannkuchen mit Kirschen"],
        ["Une crêpe garnie de twarog, avec des cerises légèrement acidulées : chaud, fruité et crémeux à la fois.",
         "Naleśnik z twarogiem i lekko kwaśnymi wiśniami.",
         "A crêpe filled with twaróg and topped with tart cherries: warm, fruity and creamy at once.",
         "Ein mit Twaróg gefüllter Pfannkuchen mit säuerlichen Kirschen: warm, fruchtig und cremig."]),
      P("d-fruits", "3 Pierogi z borówkami lub truskawkami (w sezonie)", null, V, "d-fruits",
        ["Ravioles aux myrtilles ou fraises, en saison", "Tylko w sezonie", "Blueberry or strawberry pierogi, in season", "Pierogi mit Heidelbeeren oder Erdbeeren, saisonal"],
        ["Des ravioles sucrées qui éclatent de fruit à la première bouchée. Seulement en saison : un plaisir qui se mérite.",
         "Pierogi pełne owoców, tylko w sezonie.",
         "Sweet dumplings bursting with fruit at the first bite. Only in season, which makes them special.",
         "Süße Teigtaschen, aus denen beim ersten Biss die Frucht quillt. Nur in der Saison."], { opts: [FRUIT] })
    ]},
    { titre: L(["Froids", "Na zimno", "Cold", "Kalt"]), plats: [
      P("ciasta", "Domowe ciasta", null, V, "ciasta",
        ["Pâtisseries faites maison, selon la semaine", "Domowe wypieki, co tydzień inne", "Home-made cakes, changing weekly", "Hausgemachte Kuchen, wöchentlich wechselnd"],
        ["Les gâteaux faits maison, qui changent au fil des semaines. Demandez ce qui sort du four.",
         "Domowe ciasta, co tydzień inne. Zapytaj, co dziś mamy.",
         "Home-made cakes that change from week to week. Ask what has just come out of the oven.",
         "Hausgemachte Kuchen, die jede Woche wechseln. Fragen Sie, was gerade aus dem Ofen kommt."]),
      P("sernik", "Sernik", null, V, "sernik",
        ["Gâteau au fromage blanc « Twarog »", "Klasyczny sernik z twarogu", "Twaróg cheesecake", "Käsekuchen mit Twaróg"],
        ["Le gâteau au fromage blanc à la polonaise, dense et fondant, avec la fraîcheur du twarog.",
         "Tradycyjny sernik: gęsty, kremowy, niezastąpiony.",
         "Polish cheesecake, dense and melting, with the fresh tang of twaróg.",
         "Polnischer Käsekuchen: dicht, zartschmelzend und mit der Frische des Twaróg."]),
      P("seromak", "Seromak", null, V, "seromak",
        ["Fromage blanc sur lit de graines de pavot", "Sernik z makiem", "Cheesecake on a poppy seed layer", "Käsekuchen auf Mohnschicht"],
        ["Deux trésors de la pâtisserie polonaise réunis : la couche sombre et parfumée du pavot sous la douceur claire du twarog.",
         "Sernik i makowiec w jednym: aromatyczny mak pod delikatnym serem.",
         "Two treasures of Polish baking in one: a dark, fragrant poppy seed layer under pale, gentle twaróg.",
         "Zwei Schätze der polnischen Backkunst vereint: dunkler, duftender Mohn unter hellem Twaróg."]),
      P("ciasto-glace", "Ciasto i gałka loda", null, V, "ciasto-glace",
        ["Gâteau et boule de glace", "Ciasto z lodami", "Cake with a scoop of ice cream", "Kuchen mit einer Kugel Eis"],
        ["Une part de gâteau et une boule de glace : pour ne pas avoir à choisir.",
         "Kawałek ciasta i gałka lodów, czyli nie trzeba wybierać.",
         "A slice of cake and a scoop of ice cream, so you don’t have to choose.",
         "Ein Stück Kuchen und eine Kugel Eis, damit man sich nicht entscheiden muss."])
    ]},
    { titre: L(["Glaces et sorbets", "Lody i sorbety", "Ice cream and sorbet", "Eis und Sorbet"]), plats: [
      P("glace", "Gałka loda śmietankowego", null, V, "glace",
        ["Boule de crème glacée", "Lody śmietankowe", "Scoop of dairy ice cream", "Kugel Sahneeis"],
        ["Une boule de crème glacée, douce et onctueuse.", "Kremowe lody śmietankowe.", "A smooth, creamy scoop of ice cream.", "Eine cremige Kugel Sahneeis."]),
      P("sorbet", "Gałka sorbet", null, V, "sorbet",
        ["Boule de sorbet", "Sorbet", "Scoop of sorbet", "Kugel Sorbet"],
        ["Une boule de sorbet pour finir sur une note fraîche.", "Orzeźwiający sorbet na koniec.", "A scoop of sorbet for a fresh finish.", "Eine Kugel Sorbet als frischer Abschluss."])
    ]}
  ]},

  /* ================= VODKAS ================= */
  { id: "vodkas", pl: "Nasze Wódki", nom: L(["Vodkas (3 cl)", "Wódki (3 cl)", "Vodkas (3 cl)", "Wodkas (3 cl)"]), alcool: true, groupes: [{ plats: [
    P("soplica", "Przyprawione Soplica", 670, [], "v-soplica",
      ["Soplica aromatisées, 25° à 30°", "Soplica smakowa, " + SOPL[1], "Flavoured Soplica, 25–30%", "Aromatisierte Soplica, 25–30 %"],
      ["La Soplica en version parfumée : noisette, prune, framboise, mirabelle et bien d’autres. La plus douce façon de découvrir la vodka polonaise.",
       "Soplica w wielu smakach: orzech, śliwka, malina, mirabelka i inne.",
       "Flavoured Soplica: hazelnut, plum, raspberry, mirabelle and more. The gentlest way into Polish vodka.",
       "Soplica mit Aroma: Haselnuss, Pflaume, Himbeere, Mirabelle und mehr. Der sanfteste Einstieg."], { opts: [SOPLICA] }),
    P("aromat", "Przyprawione inne", 720, [], "v-autres",
      ["Autres vodkas aromatisées, 32° à 40°", "Inne smakowe, 32–40%", "Other flavoured vodkas, 32–40%", "Weitere aromatisierte Wodkas, 32–40 %"],
      ["Des vodkas aromatisées de caractère, comme la Żubrówka à l’herbe de bison ou la Żołądkowa Gorzka aux accents amers.",
       "Wyraziste smaki, między innymi Żubrówka z trawą żubrową i Żołądkowa Gorzka.",
       "Flavoured vodkas with character, such as bison grass Żubrówka or the bittersweet Żołądkowa Gorzka.",
       "Charaktervolle Wodkas wie die Żubrówka mit Büffelgras oder die herbe Żołądkowa Gorzka."], {
      opts: [liste(MARQUE, ["Turówka", "Żubrówka", "Copernicus", "Dębowa", "Żołądkowa Gorzka", "Copoha", "Nemiroff"])] }),
    P("blanche", "Białe Wódki", 670, [], "v-blanche",
      ["Vodkas blanches, 40°", "Czyste, 40%", "Clear vodkas, 40%", "Klare Wodkas, 40 %"],
      ["La vodka pure, à servir bien fraîche. Elle accompagne à merveille le hareng et les charcuteries.",
       "Czysta, dobrze schłodzona wódka, idealna do śledzia i wędlin.",
       "Clear vodka, served well chilled. A fine partner for herring and cold cuts.",
       "Klarer Wodka, gut gekühlt. Passt wunderbar zu Hering und Wurst."], {
      opts: [liste(MARQUE, ["Soplica", "Lubuski", "Krakus", "Żubrówka", "Mzuria", "Żytnia", "Kłosówka", "Kalashnikoff"])] }),
    P("speciale", "Specjalne", 850, [], "v-speciale",
      ["Les spéciales, 95°", "Specjalne, 95%", "Specials, 95%", "Spezialitäten, 95 %"],
      ["Les spéciales de la maison, très fortes. À déguster avec une grande prudence.",
       "Bardzo mocne trunki specjalne. Pić z umiarem.",
       "The house specials, very strong. Approach with great care.",
       "Sehr starke Spezialitäten. Mit großer Vorsicht zu genießen."], {
      opts: [liste(MARQUE, ["Spirytus Premium", "Polonia Myrtille"])] })
  ]}]}
  ];
})();
