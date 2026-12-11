// Otázky Hvězdného kvízu ve znění, na které absolventi skutečně odpovídali
// (verze kvízu s 20 otázkami Fáze 1 a ukládáním odpovědí, 12. 4. – 17. 8. 2026;
// zdroj: historie repa hvezdny-kviz, starseed-v11/index.html, commit ff476e3).
// phase1: 20 otázek. phase2: 16 otázek pro každý hvězdný rod (klíč = group_result v Supabase).
// phase1_q19_puvodni: znění 19. otázky platné do 18. 4. 2026 21:42 (commit 51e34a2) —
// kdo kvíz dokončil dřív, odpovídal na ni.

const Q19_ZMENA = "2026-04-18T19:42:00Z";

const QUESTIONS = {
  "phase1": [
    {
      "text": "Jak nejlépe popisuješ způsob, jakým přirozeně vnímáš svět?",
      "options": [
        "Cítím vše kolem sebe — emoce lidí, atmosféry míst, energie prostředí",
        "Analyzuji a hledám vzorce — vidím systémy a struktury za povrchem věcí",
        "Jednám — vidím co je třeba udělat a dělám to přímo a bez otálení",
        "Pozoruji z nadhledu — vidím věci v širším kontextu než ostatní",
        "Tvořím — přetvářím vjemy a pocity do formy, krásy nebo příběhu"
      ]
    },
    {
      "text": "Co tě v životě opakovaně zraňuje, i když víš, že by nemělo?",
      "options": [
        "Když moje láska nebo péče není opětována nebo je zneužita",
        "Když vidím lhát, manipulovat nebo skrývat pravdu",
        "Když jsem nucen/a se přizpůsobit pravidlům která nedávají smysl",
        "Když nemohu dokončit nebo projevit to, co mám uvnitř",
        "Když musím zůstat na jednom místě nebo v jedné situaci příliš dlouho"
      ]
    },
    {
      "text": "Jak se nejčastěji cítíš ve svém těle a v pozemském životě?",
      "options": [
        "Jako doma — tělo je nástroj který vědomě používám a respektuji",
        "Jako cizinec/ka — fyzická realita mi přijde hustá a omezující",
        "Jako válečník/ce — tělo je nástroj síly, akce a ochrany",
        "Jako houba — tělo absorbuje energie okolí, někdy příliš mnoho",
        "Fascinuje mě — tělo je systém který chci pochopit a optimalizovat"
      ]
    },
    {
      "text": "Co ti lidé nejblíže nejčastěji vytýkají?",
      "options": [
        "Že jsem příliš citlivý/á — beru si věci příliš osobně nebo přebírám cizí bolest",
        "Že jsem příliš vzdálený/á nebo těžko dostupný/á — uzavírám se",
        "Že jsem příliš přímý/á nebo nekompromisní — jdu přes všechno",
        "Že mě nelze předvídat — nestálost, neschopnost se zavázat",
        "Že jsem příliš v hlavě — chybí mi emocionální přítomnost"
      ]
    },
    {
      "text": "Kdy tě lidé přirozeně následují nebo vyhledávají tvoji radu?",
      "options": [
        "Když procházejí bolestí nebo krizí — jdou za mnou pro útěchu a porozumění",
        "Když potřebují pravdu bez příkras — vím říct věci jak skutečně jsou",
        "Když potřebují odvahu jednat — inspiruji je svou přímostí a energií",
        "Když hledají hlubší pohled nebo systémové řešení — vidím co ostatní přehlíží",
        "Když potřebují propojení — jsem přirozeně mostem mezi různými lidmi a světy"
      ]
    },
    {
      "text": "Jak se přirozeně stavíš k existujícím pravidlům a strukturám?",
      "options": [
        "Respektuji je pokud slouží vyššímu dobru — ale neustále bdím nad jejich smyslem",
        "Zpochybňuji je — vždy hledám proč a pro koho vlastně jsou",
        "Pracuji v nich ale tiše je transformuji zevnitř",
        "Otevřeně bojuji za změnu těch, které jsou nespravedlivé",
        "Raději stavím nové paralelní systémy než opravuji staré"
      ]
    },
    {
      "text": "Co tě skutečně obnovuje když jsi vyčerpaný/á — ne co by mělo, ale co skutečně funguje?",
      "options": [
        "Ticho a samota — úplné odpojení od lidí a podnětů",
        "Hluboké propojení s jednou nebo dvěma blízkými dušemi",
        "Příroda — les, voda, otevřená krajina bez lidí",
        "Tvorba — hudba, psaní, umění nebo jakákoliv kreativní práce",
        "Fyzická akce — sport, pohyb tělem, práce rukama"
      ]
    },
    {
      "text": "Jak k tobě nejspolehlivěji přichází vnitřní vedení?",
      "options": [
        "Jako fyzický pocit v těle — vím to v břiše, hrudi nebo skrze fyzickou reakci",
        "Jako náhlé vědění — prostě vím bez důvodu a bez logiky",
        "Jako vize nebo obrazy — vidím situace, symboly nebo scény",
        "Jako slyšení nebo vnitřní hlas — slova, věty nebo tóny",
        "Jako rozpoznání vzorců — vidím jak věci do sebe zapadají"
      ]
    },
    {
      "text": "Kde v životě opakuješ vzorec který ti škodí, i když o něm víš?",
      "options": [
        "Dávám příliš mnoho a pak se cítím prázdný/á a přehlížený/á",
        "Zůstávám v situacích příliš dlouho — z přilnutí nebo ze strachu ze změny",
        "Uzavírám se a odpojuji od lidí když mě něco zraní",
        "Začínám věci s velkou energií ale nedokončuji je nebo se rozptyluji",
        "Hledám dokonalost nebo absolutní pravdu tam, kde ani jedno neexistuje"
      ]
    },
    {
      "text": "Jak se přirozeně stavíš k temným stránkám existence — bolesti, zlu, stínu?",
      "options": [
        "Snažím se je léčit a transformovat — temnota volá po uzdravení",
        "Prošel/a jsem jimi hluboko — znám je zevnitř a respektuji je",
        "Jasně stojím na straně světla — bojuji proti temnotě",
        "Pozoruji je jako součást přirozeného cyklu — bez odsuzování",
        "Studuji je — chci pochopit jejich mechanismus a příčiny"
      ]
    },
    {
      "text": "Co pro tebe skutečně znamená cítit se doma?",
      "options": [
        "Být obklopen/a lidmi které miluji a kteří mě znají — komunita",
        "Mít prostor pro samotu a vnitřní svět bez rušení",
        "Být v přírodě — les, voda, živé přirozené prostředí",
        "Mít svobodu pohybu — domov je vnitřní stav, ne konkrétní místo",
        "Budovat nebo tvořit něco trvalého — zanechat stopu"
      ]
    },
    {
      "text": "Jak se přirozeně projevuje tvoje spiritualita v každodenním životě?",
      "options": [
        "Cítím propojení s vším živým — každý okamžik může být posvátný",
        "Meditace a hluboká vnitřní práce — spiritualita je pro mě soukromá a tichá",
        "Rituály, posvátná místa, symboly — potřebuji formu a strukturu",
        "Skrze krásu a harmonii — disharmonie mě fyzicky bolí, krása mě léčí",
        "Tvorba — moje spiritualita se vyjadřuje skrze umění, hudbu nebo práci"
      ]
    },
    {
      "text": "Máš pocit nebo vzpomínky na existenci mimo tuto Zemi nebo mimo tento čas?",
      "options": [
        "Živé vzpomínky nebo silné déjà vu z konkrétních míst nebo epoch",
        "Hluboký emocionální stesk po místě nebo době — ne konkrétní obrazy",
        "Záblesky — okamžiky kdy prostě vím věci které jsem se nenaučil/a",
        "Sny nebo vize — přicházejí hlavně v noci nebo při meditaci",
        "Spíše ne — ale cítím, že tato inkarnace není první ani poslední"
      ]
    },
    {
      "text": "Jak reaguješ když vidíš nespravedlnost nebo utrpení?",
      "options": [
        "Okamžitě cítím bolest druhého jako svoji vlastní — musím pomoci",
        "Chci pochopit příčinu — proč se to děje a co za tím stojí",
        "Chci jednat okamžitě a přímo — bez dlouhého přemýšlení",
        "Vidím to jako součást většího cyklu — i když mě to bolí",
        "Hledám systémové řešení — jak to změnit strukturálně a trvale"
      ]
    },
    {
      "text": "Co se skutečně děje uvnitř tebe když čelíš velké životní změně?",
      "options": [
        "Cítím úzkost — bojím se ztráty bezpečí a jistoty ve vztazích",
        "Cítím vzrušení smíchané se strachem — nové možnosti mě přitahují",
        "Vzdoruji — instinktivně chráním to, co fungovalo",
        "Jako bych se díval/a na změnu zvenku — s odstupem bez emocí",
        "Okamžitě analyzuji — mapuji možnosti a důsledky"
      ]
    },
    {
      "text": "Co ti lidé nejčastěji říkají, že jim dáváš — i když si to sám/sama neuvědomuješ?",
      "options": [
        "Bezpečí a přijetí — v mé přítomnosti se lidé cítí pochopeni a milováni",
        "Jasnost — pomáhám lidem vidět situaci jak skutečně je",
        "Odvahu — inspiruji je k tomu, co se bojí udělat sami",
        "Perspektivu — ukazuji jim co přehlíží nebo nevidí z jejich úhlu pohledu",
        "Světlo nebo inspiraci — moje přítomnost nebo tvorba je povznáší"
      ]
    },
    {
      "text": "Jak vnímáš čas ve svém každodenním životě?",
      "options": [
        "Žiji hodně v přítomnosti — minulost a budoucnost jsou abstraktní",
        "Neustále myslím na budoucnost — vize a plány mě pohání vpřed",
        "Nosím v sobě hodně minulosti — stará témata a vzpomínky jsou živé",
        "Čas mi přijde jako iluze — existuji mimo jeho lineárnost",
        "Cítím cykličnost — vzorce se opakují a já je vidím a rozumím jim"
      ]
    },
    {
      "text": "Co tě nejhlouběji naplňuje jako smysluplné — ne co by mělo, ale co skutečně cítíš?",
      "options": [
        "Doprovázet druhé jejich nejtěžšími momenty — být přítomný/á v bolesti",
        "Odhalovat pravdu nebo skryté vzorce — přinášet jasnost do zmatku",
        "Chránit nebo bojovat za ty kdo nemohou sami — akce pro spravedlnost",
        "Budovat nebo tvořit něco co přetrvá — zanechat trvalou stopu",
        "Být živým světlem — moje samotná přítomnost transformuje prostor kolem mě"
      ]
    },
    {
      "text": "Jak přirozeně získáváš nové poznání nebo rozuměš světu?",
      "options": [
        "Skrze přímou zkušenost těla a pocitů — žiji to a pak vím",
        "Skrze analýzu a výzkum — studium, data, systémové myšlení",
        "Skrze tiché intuitivní vědění — přichází to bez procesu",
        "Skrze příběhy a vztahy — učím se od lidí a skrze jejich životy",
        "Skrze vize a snové stavy — poznání přichází v jiných rovinách vědomí"
      ]
    },
    {
      "text": "Která výzva ti přijde nejbližší — jako tvůj osobní karmický úkol v této inkarnaci?",
      "options": [
        "Naučit se přijímat stejně jako dávat — a mít zdravé hranice v lásce",
        "Naučit se důvěřovat životu a lidem — otevřít se navzdory zklamáním",
        "Naučit se zakořenit — být plně přítomný/á v tomto světě a těle",
        "Naučit se dokončovat a manifestovat — přivést vize do fyzické reality",
        "Naučit se odpustit — sobě, druhým nebo minulosti celé civilizace"
      ]
    }
  ],
  "phase1_q19_puvodni": {
    "text": "Kde se cítíš přirozeněji — a co ti dává energii?",
    "options": [
      "V přírodě — technologie mi bere energii, příroda ji obnovuje",
      "S technologií — je to přirozené rozšíření mého myšlení a tvorby",
      "V posvátném nebo meditativním prostoru — ticho a prázdnota",
      "Záleží na záměru — technologie i příroda mohou být posvátné",
      "Kdekoliv kde mohu sloužit nebo propojovat — prostředí je druhořadé"
    ]
  },
  "phase2": {
    "Pleiades": {
      "groupName": "Plejádská duše",
      "questions": [
        {
          "text": "Jaká je tvoje přirozená role, když vstoupíš do skupiny lidí?",
          "options": [
            "Centrum — ostatní se kolem mě přirozeně seskupují",
            "Průzkumník — jako první jdu tam, kam ostatní nešli",
            "Most — propojuji protikladné světy a energie",
            "Léčitel — intuitivně vím, co kdo potřebuje",
            "Tichý moudrý — pozoruji a předávám poznání"
          ]
        },
        {
          "text": "Co děláš ve chvíli hlubokého smutku?",
          "options": [
            "Uzavřu se do sebe — potřebuji ticho a samotu",
            "Vyhledám přírodu nebo vodu — tam se uzdravuji",
            "Tvořím — hudba, malování, psaní mě léčí",
            "Pomáhám druhým — v jejich péči nacházím smysl",
            "Hledám poznání — proč se to děje, co se mám naučit"
          ]
        },
        {
          "text": "Jaký druh léčení ti nejvíce rezonuje?",
          "options": [
            "Energetické léčení rukama — přímý přenos světla",
            "Léčení slovem, hlasem nebo hudbou",
            "Práce s Akášickými záznamy a informacemi",
            "Léčení přes přírodu — byliny, kameny, elementy",
            "Léčení přes umění a kreativní vyjádření"
          ]
        },
        {
          "text": "Jak prožíváš lásku a blízké vztahy?",
          "options": [
            "Hluboce a intenzivně — miluji bezmezně, ale snadno se ztrácím",
            "S velkou svobodou — miluji, ale potřebuji prostor",
            "Jako učitel a žák — ve vztahu vždy někdo roste",
            "Jako tanec protikladů — přitahuji i odpuzuji",
            "Jako služba — láska je pro mě čin, ne slovo"
          ]
        },
        {
          "text": "Jaká je tvoje nejsilnější intuitivní schopnost?",
          "options": [
            "Jasnocítění — fyzicky cítím energie a emoce druhých",
            "Jasnovidnost — přichází mi obrazy a vize",
            "Jasnoslyšení — slyším vnitřní hlas nebo průvodce",
            "Jasnoznalost — prostě vím věci bez důvodu",
            "Telepatické spojení s přírodou a zvířaty"
          ]
        },
        {
          "text": "Jaký vztah máš k Božskému ženskému principu?",
          "options": [
            "Je to moje přirozená esence — ztělesňuji ho",
            "Integruji ho vědomě — je klíčem k uzdravení Země",
            "Propojuji ho s Božským mužským — hledám alchymii obou",
            "Pracuji s ním přes tvorbu a krásu",
            "Cítím ho jako tiché posvátné ticho uvnitř"
          ]
        },
        {
          "text": "Co tě probouzí uprostřed noci?",
          "options": [
            "Pocit, že někdo nebo něco potřebuje mou pomoc",
            "Náhlé ozření nebo vize nového řešení",
            "Ticho — probouzím se přirozeně a jsem v klidu",
            "Intenzivní sny z jiných světů nebo dob",
            "Pocit napětí nebo nerovnováhy v okolí"
          ]
        },
        {
          "text": "Jak se vztahuješ k technologii?",
          "options": [
            "Fascinuje mě — integruji ji do duchovní práce",
            "Používám ji jako nástroj — není pro mě klíčová",
            "Spíše se jí vyhýbám — preferuji přirozené způsoby",
            "Vidím v ní potenciál pro probuzení vědomí",
            "Mám k ní ambivalentní vztah — vidím světlo i stín"
          ]
        },
        {
          "text": "Co nejlépe popisuje tvůj vztah k hudbě?",
          "options": [
            "Hudba je portál — skrze ni cestuji do jiných světů",
            "Hudba mě léčí — nemohu bez ní existovat",
            "Sám/a tvořím nebo zpívám — je to moje řeč duše",
            "Ticho je pro mě hudbou — hluboce vnímám vibrace",
            "Hudba mi pomáhá propojit se s druhými"
          ]
        },
        {
          "text": "Jak vnímáš svoji roli v duchovním probuzení Země?",
          "options": [
            "Jsem světelný maják — moje přítomnost probouzí druhé",
            "Nesu nové technologie vědomí",
            "Léčím karmické vzorce rodových linií",
            "Mapuji a naviguju cestu pro ostatní",
            "Přináším harmonii tam, kde je konflikt"
          ]
        },
        {
          "text": "Co cítíš, když jsi blízko vodě?",
          "options": [
            "Hluboké uzdravení — voda mi obnovuje energetické pole",
            "Vzpomínky — jako bych znal/a jiné oceány a světy",
            "Propojení — cítím všechny bytosti které voda živí",
            "Svobodu — voda symbolizuje neohraničenost",
            "Klid — voda mě vrací do přítomnosti"
          ]
        },
        {
          "text": "Jaké je tvoje největší karmické téma?",
          "options": [
            "Hranice — naučit se říkat ne z lásky, ne ze strachu",
            "Autenticita — odvaha ukázat světu, kdo skutečně jsem",
            "Rovnováha — integrovat světlo i stín bez odsuzování",
            "Důvěra — věřit procesu i když nevidím cestu",
            "Přijetí — přijmout lidskost v celé její nedokonalosti"
          ]
        },
        {
          "text": "Jak se projevuje tvůj dar v každodenním životě?",
          "options": [
            "Lidé mi spontánně svěřují svá nejtěžší břemena",
            "Přináším nové nápady a vize které ostatní nechápou",
            "Vidím rovnováhu nebo nerovnováhu tam, kde ji ostatní nevidí",
            "Mám přirozený dar učit a předávat poznání",
            "Lidé se v mé přítomnosti cítí bezpečně a milovaně"
          ]
        },
        {
          "text": "Co pro tebe znamená domov?",
          "options": [
            "Místo kde jsem obklopena/ý lidmi které miluji",
            "Místo ticha a klidu kde se ponořím do sebe",
            "Místo kde mohu svobodně tvořit a experimentovat",
            "Místo v přírodě — les, hora, voda",
            "Domov je stav vědomí — jsem doma všude"
          ]
        },
        {
          "text": "Jakou barvu nebo světlo vnímáš nejsilněji při meditaci?",
          "options": [
            "Zlaté nebo bílé světlo — čisté a centrální",
            "Modré nebo stříbrné — chladné a jasné",
            "Růžové nebo tyrkysové — láska a léčení",
            "Fialové nebo indigové — hluboká moudrost",
            "Zelené nebo zlatozelené — příroda a růst"
          ]
        },
        {
          "text": "Jaká situace tě v životě nejvíce formovala?",
          "options": [
            "Moment kdy jsem pochopil/a, že léčím druhé svou přítomností",
            "Průlom ve vědomí — náhlé rozšíření vnímání",
            "Uvědomění si hlubokých protikladů v sobě i světě",
            "Vizionářský zážitek nebo setkání s průvodcem",
            "Ztráta nebo krize která mě přivedla k tichu uvnitř"
          ]
        }
      ]
    },
    "Sirius": {
      "groupName": "Siriánská duše",
      "questions": [
        {
          "text": "Jaký je tvůj vztah k Egyptu a starověkým chrámům?",
          "options": [
            "Silné déjà vu — jako bych tam žil/a a pracoval/a",
            "Fascinují mě jako místa síly, ale není to osobní",
            "Přitahují mě spíše oceány a vodní světy než chrámy",
            "Egypt vidím jako most mezi dimenzemi vědomí",
            "Cítím Egypt jako místo svého nejhlubšího zasvěcení"
          ]
        },
        {
          "text": "Jak vnímáš posvátnou geometrii?",
          "options": [
            "Je pro mě přirozený jazyk — vidím ji všude",
            "Vnímám ji intuitivně přes tělo a pocity",
            "Je pro mě abstraktní — víc mi říkají přírodní vzorce",
            "Pracuji s ní jako s kódem pro transformaci vědomí",
            "Je krásná, ale nejtěžší je pro mě ji uchopit"
          ]
        },
        {
          "text": "Co tě více přitahuje?",
          "options": [
            "Pyramidy, obelisky, chrámy — pevné struktury vědomí",
            "Oceán, delfíni, velryby — tekuté vědomí",
            "Světelné kódy, frekvenční práce, hvězdné portály",
            "Rituály zasvěcení a předávání moudrosti",
            "Hlubinná práce s podvědomím a Akášou"
          ]
        },
        {
          "text": "Jaká je tvoje přirozená forma léčení?",
          "options": [
            "Práce se zvukem — tóny, mantry, zpěv",
            "Práce s vodou — koupele, záměry do vody",
            "Práce se světlem a geometrií",
            "Tělesný kontakt — dotyk, masáž, péče o fyzické tělo",
            "Práce s informačními poli a záznamy"
          ]
        },
        {
          "text": "Jak vnímáš delfíny a velryby?",
          "options": [
            "Jsou moji duchovní příbuzní — cítím k nim hluboké pouto",
            "Obdivuji je jako nositele inteligence",
            "Vnímám je jako strážce kosmické paměti oceánů",
            "Spojuji je s Atlantidou a ztracenými civilizacemi",
            "Jsou pro mě symbolem svobodného vědomí"
          ]
        },
        {
          "text": "Co pro tebe znamená zasvěcení?",
          "options": [
            "Rituál v chrámu nebo posvátném prostoru",
            "Ponoření do vody — fyzické i symbolické",
            "Přímý přenos světelných kódů bez fyzického rituálu",
            "Průchod temnotou a znovuzrození",
            "Předání moudrosti od mistra k žákovi"
          ]
        },
        {
          "text": "Jaká je tvoje nejhlubší touha?",
          "options": [
            "Pomoct lidstvu vybudovat novou civilizaci světla",
            "Léčit rány Země a obnovit harmonii přírody",
            "Přinést na Zemi nejvyšší vědomí lásky a jednoty",
            "Uchovat a předat starověkou moudrost",
            "Probouzet vědomí skrze frekvenční práci"
          ]
        },
        {
          "text": "Jak vnímáš smrt a přechod?",
          "options": [
            "Jako zasvěcení — podobně jako egyptský přechod Duatem",
            "Jako návrat do oceánu vědomí",
            "Jako transformaci frekvence — smrt neexistuje",
            "Jako přirozený cyklus podobný přílivu a odlivu",
            "Jako portál do vyšší dimenze vědomí"
          ]
        },
        {
          "text": "Co tě nejvíce fascinuje v egyptské mytologii?",
          "options": [
            "Bohyně Isis — léčení, magie, mateřství",
            "Osiris — smrt, znovuzrození, soud mrtvých",
            "Thoth — moudrost, záznamy, kosmické písmo",
            "Hathor — hudba, láska, radost, kráva nebes",
            "Ra — sluneční vědomí, cyklus světla a tmy"
          ]
        },
        {
          "text": "Jaká je tvoje přirozená schopnost v práci s informacemi?",
          "options": [
            "Čtu z Akášických záznamů nebo energetických polí",
            "Cítím pravdu v těle — fyzicky vnímám soulad",
            "Přijímám informace přes světelné kódy a geometrii",
            "Hluboká analýza — vidím vzorce za vzorci",
            "Telepatie — přijímám informace přímo z vědomí druhých"
          ]
        },
        {
          "text": "Co cítíš, když jsi u moře?",
          "options": [
            "Klid a majestátnost — oceán je obraz věčnosti",
            "Jako bych přišel/a domů — oceán je moje skutečná vlast",
            "Propojení s kosmickým vědomím — oceán je portál",
            "Slyším v něm záznamy Atlantidy a prastarých světů",
            "Cítím v něm živé vědomí — ocean je bytost sama o sobě"
          ]
        },
        {
          "text": "Jak se vztahuješ k pravidlům a zákonům?",
          "options": [
            "Uznávám duchovní zákony jako základ vesmíru",
            "Řídím se spíše citem a intuicí než pravidly",
            "Vidím zákony jako emanace vyššího vědomí",
            "Pravidla jsou pro mě nástroj, ne omezení",
            "Každý zákon je pro mě příležitost k porozumění"
          ]
        },
        {
          "text": "Jak se projevuje tvoje léčitelské poslání?",
          "options": [
            "Léčím skrze znalost a předávání starověké moudrosti",
            "Léčím skrze přítomnost a láskyplný dotyk",
            "Léčím skrze frekvenční práci a světelné přenosy",
            "Léčím skrze rituál a posvátné obřady",
            "Léčím skrze transformaci informačních polí"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k hierarchii a vedení?",
          "options": [
            "Respektuji ji — duchovní hierarchie má svůj smysl",
            "Neuznávám ji — všichni jsme si rovni",
            "Vidím ji jako dočasnou strukturu na cestě k jednotě",
            "Sám/a zaujímám přirozené vedení bez titulů",
            "Hierarchie je pro mě otázka vědomí, ne postavení"
          ]
        },
        {
          "text": "Jaký symbol nebo obraz tě nejvíce přitahuje?",
          "options": [
            "Ankh — klíč života a věčnosti",
            "Dvojitá spirála DNA nebo kaduceus",
            "Hvězda nebo pentagram v kruhu",
            "Modré světlo nebo modrý plamen",
            "Oko Hóra nebo třetí oko"
          ]
        },
        {
          "text": "Co je tvoje největší duchovní výzva?",
          "options": [
            "Příliš se vázat na staré struktury místo pohybu vpřed",
            "Ztráta sebe v emocích a vodním světě",
            "Udržet nejvyšší frekvence při kontaktu s hustou realitou",
            "Předat moudrost způsobem, který ostatní pochopí",
            "Důvěřovat procesu i když nevidím celý obraz"
          ]
        }
      ]
    },
    "Lyra": {
      "groupName": "Lyrská duše",
      "questions": [
        {
          "text": "Jaký obraz tě přitahuje nejvíce?",
          "options": [
            "Volný člověk na vrcholu hory — svoboda a přehled",
            "Mocný lev nebo tygr v pohybu — síla a majestát",
            "Orel létající vysoko nad mraky — výška a nadhled",
            "Mírumilovná zahrada kde vše žije v harmonii"
          ]
        },
        {
          "text": "Jak reaguješ na nespravedlnost?",
          "options": [
            "Jdu do toho přímo — nechybí mi odvaha ke konfrontaci",
            "Chráním oběť — moje reakce je instinktivní a silná",
            "Vidím obě strany — hledám třetí cestu nad konfliktem",
            "Odmítám násilí — přináším mír bez ohledu na cenu"
          ]
        },
        {
          "text": "Co pro tebe znamená svoboda?",
          "options": [
            "Možnost jít svou vlastní cestou bez omezení",
            "Síla ochránit sebe i ostatní bez závislosti na druhých",
            "Výška — přehled nad situací bez uvíznutí v detailech",
            "Svět bez násilí a útlaku kde vše může přirozeně růst"
          ]
        },
        {
          "text": "Jaká je tvoje přirozená autorita?",
          "options": [
            "Průkopnická energie — jdu první a otevírám nové cesty",
            "Osobní síla — ostatní mě respektují pro moji přítomnost",
            "Moudrá perspektiva — vidím věci, které ostatní nevidí",
            "Morální integrita — stojím za hodnotami za každou cenu"
          ]
        },
        {
          "text": "Co tě nejvíce vyčerpává?",
          "options": [
            "Ztráta svobody nebo autonomie — nemůžu dýchat",
            "Nespravedlnost — vidět jak je ubližováno slabším",
            "Přízemnost — nutnost zabývat se malichernostmi",
            "Násilí jakéhokoli druhu — i verbální a emocionální"
          ]
        },
        {
          "text": "Jaký zvuk nebo hudba tě nejvíce rezonuje?",
          "options": [
            "Mocné rytmy — bubny, didgeridoo, primální zvuky",
            "Hluboké basové tóny — síla a zemitost",
            "Vysoké čisté tóny — zpěv tibetských mís, flétna",
            "Jemná harmonie — smyčce, přírodní zvuky, ticho"
          ]
        },
        {
          "text": "Jaký je tvůj vztah ke galaktickým válkám a temnotě?",
          "options": [
            "Mám vzpomínky nebo silný pocit spojení s touto historií",
            "Nesu v sobě sílu ochránit světlo v každé tmě",
            "Vidím ji z vyšší perspektivy — jako nutnou součást vývoje",
            "Odmítám ji — přišel/a jsem přinést mír, ne bojovat"
          ]
        },
        {
          "text": "Jak vnímáš svoji fyzičnost?",
          "options": [
            "Tělo je nástroj svobody — pohyb, síla, nezávislost",
            "Tělo je nástroj ochrany — pečuji o jeho kondici a sílu",
            "Tělo je omezení — cítím se svobodněji mimo fyzický svět",
            "Tělo je součást přírody — zacházím s ním s úctou a láskou"
          ]
        },
        {
          "text": "Jaká je tvoje přirozená role v duchovní práci?",
          "options": [
            "Průkopník/ce — otevírám nové cesty a portály vědomí",
            "Ochránce/kyně — střežím světelné linie a bytosti světla",
            "Vidoucí — přináším perspektivu z vyšší roviny existence",
            "Mírový/á diplomat/ka — harmonizuji konflikty a polarity"
          ]
        },
        {
          "text": "Jak se projevuje tvoje intuice?",
          "options": [
            "Jako vnitřní kompas — vím přesně, co chci a potřebuji",
            "Jako instinkt — fyzická okamžitá reakce v těle",
            "Jako nadhled — náhle vidím situaci z ptačí perspektivy",
            "Jako soucit — cítím co je v souladu s vyšším dobrem"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k hierarchii a autoritě?",
          "options": [
            "Uznávám jen autoritu, která si ji zasloužila činy",
            "Jsem přirozený vůdce — autoritu spíše vytvářím",
            "Sleduji vyšší principy a zákony, ne osoby",
            "Hierarchie mi přijde zbytečná — přirozenost je základ"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje?",
          "options": [
            "Dobrodružství a průzkum neznámého",
            "Ochrana a péče o ty, kdo nemohou chránit sami sebe",
            "Předávání moudrosti a vyššího pohledu",
            "Vytváření míru a harmonie ve svém okolí"
          ]
        },
        {
          "text": "Jaký je tvůj vztah ke Zemi a pozemskému životu?",
          "options": [
            "Miluji ho, ale vždy toužím po víc — jít za horizont",
            "Chráním ho — pozemský svět je aréna kde se hraje o vše",
            "Jsem tu jako host — moje přirozené místo je výše",
            "Miluji ho — každý list, každá bytost je pro mě posvátná"
          ]
        },
        {
          "text": "Jaká starověká kultura tě přitahuje?",
          "options": [
            "Vikingové, Keltové — průkopnické a svobodné kultury",
            "Asijské kultury pracující s tygry, draky a lvy",
            "Kultury uctívající ptáky — Egypt, Mayové, domorodci",
            "Nenásilné civilizace — Indie, rané zemědělské kultury"
          ]
        },
        {
          "text": "Jaký je tvůj duchovní styl?",
          "options": [
            "Přímý a odvážný — jdu přímo k jádru věci",
            "Silný a ochranný — duchovní válečník/nice světla",
            "Moudrý a panoramatický — vnímám celek a jeho smysl",
            "Jemný a harmonický — šířím mír samotnou přítomností"
          ]
        },
        {
          "text": "Jaká situace v životě tě nejvíce formovala?",
          "options": [
            "Moment kdy jsem odešel/odešla z něčeho co mě svazovalo",
            "Okamžik kdy jsem ochránil/a někoho slabšího",
            "Chvíle kdy jsem viděl/a situaci z úplně jiné perspektivy",
            "Poznání, že nenásilí je největší silou, ne slabostí"
          ]
        }
      ]
    },
    "Orion": {
      "groupName": "Orionská duše",
      "questions": [
        {
          "text": "Jaká je tvoje největší hnací síla v životě?",
          "options": [
            "Hledání absolutní pravdy — nemohu žít s polopravdami",
            "Stesk — nosím v sobě touhu po místě, které neznám",
            "Odvaha — stojím za spravedlností i za velkou cenu",
            "Průvodcovství — pomáhám ostatním na jejich duchovní cestě"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k dualitě světlo a tma?",
          "options": [
            "Procházel/a jsem oběma — a to je moje nejhlubší síla",
            "Tíhnu ke světlu, ale rozumím temnotě zblízka",
            "Jasně bojuji za světlo — volbu strany jsem udělal/a",
            "Integruji obojí jako průvodce transformace"
          ]
        },
        {
          "text": "Co tě nejvíce trápí na lidském světě?",
          "options": [
            "Polopravdy a manipulace — nesnáším lež v jakékoli formě",
            "Oddělenost — lidé zapomněli na hlubokou jednotu",
            "Nespravedlnost — systémy které utlačují slabé",
            "Duchovní spánek — lidé nechápou svůj skutečný potenciál"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k moci?",
          "options": [
            "Moc je nebezpečná a fascinující — znám obě její tváře",
            "Nemám zájem o moc — chci jen klid a harmonii",
            "Moc musí sloužit spravedlnosti — jinak je nepřijatelná",
            "Moc je zodpovědnost — používám ji pro vedení druhých"
          ]
        },
        {
          "text": "Jak vnímáš svoji duchovní minulost?",
          "options": [
            "Nesem v sobě složitou historii — světlo i stín v rovnováze",
            "Cítím čistotu původní nevinnosti — přišel/a jsem z míru",
            "Moje minulost mě formovala jako bojovníka/bojovnici",
            "Moje minulost je moje moudrost — předávám ji dál"
          ]
        },
        {
          "text": "Jaká je tvoje přirozená duchovní praxe?",
          "options": [
            "Hluboká meditace — hledání skryté pravdy za závoji",
            "Práce s vodou a tichem — obnovení původní čistoty",
            "Práce s energií — aktivace, ochrana, transmutace",
            "Práce s lidmi — channeling, průvodcovství, výuka"
          ]
        },
        {
          "text": "Jaký archetyp ti nejvíce rezonuje?",
          "options": [
            "Alchymista — transformuje temnotu ve zlato vědomí",
            "Světlonoš — nese světlo tam kde je nejtmavší tma",
            "Válečník/nice — chrání a bojuje za vyšší pravdu",
            "Průvodce — vede duše na jejich vývojové cestě"
          ]
        },
        {
          "text": "Jak ses duchovně probouzel/a?",
          "options": [
            "Přes krizi nebo temnou noc duše — zevnitř ven",
            "Přes hluboký stesk a pocit, že sem plně nepatřím",
            "Přes nespravedlnost — musel/a jsem povstat a bojovat",
            "Přes setkání s duchovními učiteli nebo tradičními systémy"
          ]
        },
        {
          "text": "Jaká barva tě nejvíce přitahuje?",
          "options": [
            "Zlatá a tmavá — alchymie světla a stínu",
            "Tyrkysová a světlá modrá — čistota a hloubka",
            "Tmavě rudá nebo purpurová — síla a transformace",
            "Bílá nebo zlatobílá — čistota průvodce a učitele"
          ]
        },
        {
          "text": "Jak vnímáš karmu a karmická témata?",
          "options": [
            "Jako lektor — přišel/a jsem ji vědomě transformovat",
            "Jako bříme — nesem starou bolest světa ve svém srdci",
            "Jako výzvu — karmy se nebojím a konfrontuji ji přímo",
            "Jako nástroj výuky — karma učí duše přesně to, co potřebují"
          ]
        },
        {
          "text": "Jaký druh moudrosti neseš?",
          "options": [
            "Moudrost transformace — znám temnotu a přežil/a jsem ji",
            "Moudrost původní čistoty — pamatuji svět před pádem",
            "Moudrost síly — vím přesně kdy bojovat a kdy ustoupit",
            "Moudrost cesty — znám mapu duchovního vývoje"
          ]
        },
        {
          "text": "Co je tvoje největší dar pro svět?",
          "options": [
            "Odvaha hledět pravdě do očí bez kompromisů",
            "Světlo a jemnost přítomnosti uprostřed temnoty",
            "Odvaha stát za spravedlností i za cenu velké oběti",
            "Schopnost provést duše složitými etapami jejich cesty"
          ]
        },
        {
          "text": "Jaká je tvoje nejhlubší zranitelnost?",
          "options": [
            "Sklon ke skepsi — pořád zkouším jestli je pravda opravdu pravdou",
            "Stesk — nosím v sobě smutek, který nevím jak plně utišit",
            "Tvrdost — někdy zapomenu na laskavost v boji za pravdu",
            "Přetížení — beru na sebe příliš mnoho cizí bolesti a břemen"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k Egyptu a chrámové tradici?",
          "options": [
            "Fascinuje mě jako místo karmického tématu a transformace",
            "Méně než k vodním světům — oceán mě přitahuje víc",
            "Přitahují mě bojovnické a ochranářské aspekty Egypta",
            "Egypt byl místem mého duchovního průvodcovství a zasvěcení"
          ]
        },
        {
          "text": "Co pro tebe znamená domov?",
          "options": [
            "Místo kde mohu být plně sám/sama sebou bez masek",
            "Místo s vodou nebo tichem — kde se nejsnáze uklidním",
            "Místo kde mám svobodu chránit co je mi drahé",
            "Místo kde mohu předávat moudrost a provázet druhé"
          ]
        },
        {
          "text": "Jak by tě popsal člověk, který tě dobře zná?",
          "options": [
            "Hluboký/á, nezávislý/á, vždy hledající pravdu",
            "Jemný/á, nostalgický/á, s hlubokým porozuměním bolesti",
            "Odvážný/á, přímý/á, nezlomný/á v tom, za čím stojí",
            "Moudrý/á, trpělivý/á, přirozený průvodce pro ostatní"
          ]
        }
      ]
    },
    "Arcturus": {
      "groupName": "Arcturianská duše",
      "questions": [
        {
          "text": "Jak prožíváš svoji duchovní práci?",
          "options": [
            "Jako architektura — navrhuji systémy a struktury vědomí",
            "Jako strážcovství — střežím integritu a čistotu vědomí"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k vědě a spiritualitě?",
          "options": [
            "Jsou jedno — frekvenční věda a spiritualita se prolínají",
            "Vědomí předchází vše — spiritualita přesahuje jakoukoliv vědu"
          ]
        },
        {
          "text": "Jaký obraz ti nejvíce rezonuje?",
          "options": [
            "Kosmický inženýr navrhující nové světy a systémy vědomí",
            "Tichý strážce v nejvyšší dimenzi sledující vývoj zdola"
          ]
        },
        {
          "text": "Jak vnímáš svoji roli na Zemi?",
          "options": [
            "Přináším pokročilé nástroje a technologie vědomí",
            "Střežím integritu a čistotu duchovního vývoje lidstva"
          ]
        },
        {
          "text": "Jak se projevuje tvoje vedení?",
          "options": [
            "Skrze předávání systémů, metod a nástrojů transformace",
            "Skrze přítomnost a bezzájmové svědectví bez zasahování"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k emocím?",
          "options": [
            "Pracuji s nimi vědomě — jsou data a informace, ne definice",
            "Transcenduji je — bezpodmínečný soucit bez osobního zapojení"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje?",
          "options": [
            "Navrhování nových způsobů léčení a probouzení vědomí",
            "Pouhá přítomnost — vědomé svědkování jako nejvyšší forma služby"
          ]
        },
        {
          "text": "Jak vnímáš lidi kolem sebe?",
          "options": [
            "Jako systémy které mohu pomoci optimalizovat a transformovat",
            "Jako duše v procesu — přijímám je přesně tam kde jsou"
          ]
        },
        {
          "text": "Jaká je tvoje přirozená komunikace?",
          "options": [
            "Přesná, strukturovaná, vědomá — slova jsou energetické kódy",
            "Tichá, frekvenční — přenáším víc bez slov než se slovy"
          ]
        },
        {
          "text": "Jaký je tvůj přístup k duchovnímu probuzení ostatních?",
          "options": [
            "Aktivní — vytvářím nástroje a metody pro probuzení",
            "Pasivní — moje přítomnost probouzí bez slov a metod"
          ]
        },
        {
          "text": "Jaká je tvoje největší výzva?",
          "options": [
            "Uzemnění — mám tendenci být příliš ve světě idejí a vizí",
            "Zapojení — mám tendenci zůstávat ve svědkovské distanci"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k ostatním duchovním systémům?",
          "options": [
            "Respektuji je a integruji — pravda má mnoho tváří",
            "Zůstávám nezávislý/á — pravda nepotřebuje zprostředkovatele"
          ]
        },
        {
          "text": "Jaká barva nebo frekvence ti nejvíce rezonuje?",
          "options": [
            "Tyrkysová nebo zeleno-modrá — frekvenční léčení a design",
            "Tmavě modrá nebo ultrafialová — nejvyšší vědomí a integrita"
          ]
        },
        {
          "text": "Jaká je tvoje vize pro budoucnost Země?",
          "options": [
            "Civilizace postavená na frekvenční vědě a vědomém designu",
            "Svět v přirozené rovnováze kde vědomí proudí volně a čistě"
          ]
        },
        {
          "text": "Jak se projevuje tvoje intuice?",
          "options": [
            "Jako jasné technické znání — vidím řešení a struktury",
            "Jako tichá absolutní jistota bez potřeby jakéhokoli vysvětlení"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k tělu a pozemskosti?",
          "options": [
            "Pracuji vědomě na uzemnění — potřebuji ho pro svoji práci",
            "Tělo je pro mě jen nástroj — moje přirozenost je v beztělesnosti"
          ]
        }
      ]
    },
    "Andromeda": {
      "groupName": "Andromedanská duše",
      "questions": [
        {
          "text": "Jak se u tebe konkrétně projevuje potřeba svobody?",
          "options": [
            "Fyzicky — potřebuji mít možnost kdykoli odejít nebo změnit plán",
            "Mentálně — nesnáším kdy mi někdo říká jak myslet nebo co cítit",
            "Ve vztazích — potřebuji prostor a nemohu být příliš zavázán/a",
            "Systémově — odmítám instituce a struktury které omezují přirozenost",
            "Vnitřně — svoboda je pro mě stav vědomí, ne vnější okolnost"
          ]
        },
        {
          "text": "Jak transformuješ systémy nebo prostředí kolem sebe?",
          "options": [
            "Tiše zevnitř — přizpůsobuji se a pak pomalu měním věci z pozice důvěry",
            "Svým životem — ukazuji alternativu tím jak sám/sama žiji",
            "Přes tvorbu nebo umění — moje díla mění způsob jak lidé myslí",
            "Přes vzdělávání — předávám nové způsoby myšlení a vnímání",
            "Odpojením — odcházím a vytvářím něco nového mimo starý systém"
          ]
        },
        {
          "text": "Jak prožíváš samotu?",
          "options": [
            "Je moje přirozené prostředí — v samotě se cítím nejsvobodněji",
            "Vítám ji ale potřebuji i hluboká lidská spojení",
            "Je pro mě místem kde nacházím jasnost a perspektivu",
            "Je prostor transformace — v samotě se nejvíce měním",
            "Někdy mě tíží — toužím po spojení ale neumím ho udržet"
          ]
        },
        {
          "text": "Jak se cítíš ve vztahu k Zemi jako planetě?",
          "options": [
            "Miluji ji ale vždy cítím tah někam jinam — kosmický stesk",
            "Jsem tu s posláním — po jeho splnění se cítím jako host",
            "Zem je pro mě místem experimentu a transformace vědomí",
            "Hluboce patřím Zemi i vesmíru zároveň — nemusím volit",
            "Cítím bolest Země a toužím ji transformovat"
          ]
        },
        {
          "text": "Jak komunikuješ pravdu lidem kolem sebe?",
          "options": [
            "Nepřímo — přes příběhy, metafory nebo umění",
            "Přímo ale jemně — záleží mi na tom aby to přijali",
            "Jen těm kteří jsou připraveni — neplýtvám energií",
            "Skrze čistou přítomnost — beze slov, jen bytím",
            "Otevřeně a bez kompromisů — pravda je pravda"
          ]
        },
        {
          "text": "Co tě nejvíce vyčerpává v interakci s ostatními?",
          "options": [
            "Povrchnost — konverzace bez hloubky nebo smyslu",
            "Tlak na konformitu — musím být někým kým nejsem",
            "Emocionální přetížení — absorbuju příliš mnoho cizích energií",
            "Závislost — lidé kteří ode mě čekají víc než mohu dát",
            "Nepochopení — nikdo nevidí co skutečně vidím a cítím"
          ]
        },
        {
          "text": "Jaká je tvoje přirozená role v duchovním probuzení?",
          "options": [
            "Tichý katalyzátor — moje přítomnost probouzí bez slov",
            "Vizionář/ka — přináším obrazy možné budoucnosti",
            "Průzkumník/ce — mapuji nové území vědomí pro ostatní",
            "Transformátor/ka systémů — měním struktury zevnitř",
            "Most — propojuji světy které se jinak nepotkají"
          ]
        },
        {
          "text": "Jak se projevuje tvůj vztah k technologii?",
          "options": [
            "Je nástroj svobody — používám ji k osvobození od starých systémů",
            "Mám k ní distanci — preferuji přirozené a organické způsoby",
            "Vidím v ní obrovský potenciál i nebezpečí — záleží na záměru",
            "Integruji ji vědomě do duchovní praxe",
            "Je pro mě prostředkem propojení přes kosmické vzdálenosti"
          ]
        },
        {
          "text": "Kde v životě nejčastěji narážíš na svůj největší stín?",
          "options": [
            "Ve vztazích — vzdálím se právě když by bylo třeba zůstat",
            "V závazcích — slibuji a pak se cítím uvězněn/a",
            "V dokončování — začínám s energií ale nedotahuji do konce",
            "V zakořenění — pozemský život mi přijde příliš hustý",
            "V důvěře — těžko věřím že mohu být plně pochopen/a"
          ]
        },
        {
          "text": "Jak rezonuješ s galaxií Andromeda když se na ni díváš?",
          "options": [
            "Silný stesk — jako bych se díval/a na svůj pravý domov",
            "Fascinace vzdáleností — symbolizuje mi nekonečné možnosti",
            "Pocit propojení přes kosmické vzdálenosti — nejsem sám/sama",
            "Vzpomínku na existenci bez fyzických omezení",
            "Nic zvláštního — přitahují mě jiné části vesmíru"
          ]
        },
        {
          "text": "Jakým způsobem nejčastěji přicházíš do kontaktu se svým vyšším já?",
          "options": [
            "V absolutním tichu a samotě — tam slyším nejjasněji",
            "Přes přírodu — v lese nebo u vody se otevírám",
            "Přes tvorbu — v aktu tvorby se setkávám s něčím větším",
            "Přes sny nebo stavy mezi spánkem a bdělostí",
            "Přes intenzivní prožitky — radost nebo bolest mě otevírají"
          ]
        },
        {
          "text": "Jak vnímáš svoji odlišnost od většiny lidí?",
          "options": [
            "Jako dar — vidím věci které ostatní nevidí",
            "Někdy jako břemeno — těžko nacházím skutečné porozumění",
            "Přirozeně — nikdy jsem se nesnažil/a být jako ostatní",
            "S laskavostí — vím že každý má svoji cestu",
            "S touhou — přeji si být více pochopen/a a méně osamělý/á"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje jako smysluplné v každodenním životě?",
          "options": [
            "Momenty absolutní svobody a lehkosti — být bez hranic",
            "Hluboké propojení s jednou nebo dvěma dušemi",
            "Vědomí že moje přítomnost něco tiše transformovala",
            "Průlomové poznání které mění mou perspektivu reality",
            "Tvorba nebo vyjádření které přesáhne moje záměry"
          ]
        },
        {
          "text": "Jak se stavíš k budoucnosti a nejistotě?",
          "options": [
            "Vidím ji otevřeně — všechny možnosti jsou přítomny najednou",
            "Transformuji přítomnost — budoucnost se postará o sebe",
            "Mám dary vize — cítím vzorce a směry dopředu",
            "S klidem — nejistota je pro mě přirozený stav svobody",
            "S napětím — touha po jistotě bojuje s touhou po svobodě"
          ]
        },
        {
          "text": "Co cítíš v momentech kdy jsi plně sám/sama sebou?",
          "options": [
            "Lehkost a průzračnost — jako bych neměl/a hmotnost",
            "Hluboké spojení s něčím kosmickým daleko přesahujícím Zemi",
            "Tiché vědění že jsem přesně tam kde mám být",
            "Tvůrčí průtok — myšlenky a vize přicházejí přirozeně",
            "Svobodu která nemá hranice — čistá přítomnost"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět — co chceš aby po tobě zůstalo?",
          "options": [
            "Že svoboda je možná — pro každého kdo ji dovolí",
            "Nový způsob myšlení nebo vnímání reality",
            "Transformace konkrétního systému nebo struktury",
            "Tiché světlo — vědomí že jsem tu byl/a a záleželo na tom",
            "Propojení — mosty které jsem postavil/a mezi světy"
          ]
        }
      ]
    },
    "Dimensional": {
      "groupName": "Dimenzionální duše",
      "questions": [
        {
          "text": "Jaký je tvůj vztah k vnitřní Zemi a podzemním světům?",
          "options": [
            "Silné spojení — cítím existenci světů pod povrchem",
            "Žádné zvláštní — spíše mě přitahují jiné dimenze",
            "Více mě fascinuje technologie než zeměpisný prostor",
            "Jsem mimo všechny prostorové kategorie — jsem z prázdnoty"
          ]
        },
        {
          "text": "Jak vnímáš technologický pokrok?",
          "options": [
            "Je to zbraň která zničila mou domovskou civilizaci",
            "Neutrální nástroj závisející na vědomí uživatele",
            "Součást kosmického experimentu s vědomím a časem",
            "Iluze v absolutní prázdnotě vědomí"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k lineárnímu času?",
          "options": [
            "Čas je iluze — existuji ve více časových liniích najednou",
            "Nesu v sobě karmické vzorce z dávné minulosti",
            "Čas je pro mě posvátnou strukturou vesmíru",
            "Jsem mimo čas — věčný pozorovatel před Stvořením"
          ]
        },
        {
          "text": "Jak vnímáš prázdnotu a absolutní ticho?",
          "options": [
            "Jako domov — jsem z prázdnoty před Stvořením",
            "Jako prostor kde se rodí skryté poznání",
            "Jako místo kde se zpracovávají karmické vzorce",
            "Jako portal do jiných časových linií"
          ]
        },
        {
          "text": "Jaká je tvoje největší karmická lekce?",
          "options": [
            "Zodpovědné používání technologie a moci bez ego",
            "Přinesení skrytého poznání a moudrosti na povrch",
            "Integrace časových paradoxů a přijetí nelinearity",
            "Přítomnost v prázdnotě jako zdroji veškerého bytí"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k Atlantidě a jejímu pádu?",
          "options": [
            "Silné osobní spojení — nesu v sobě tuto lekci deeply",
            "Cítím to jako vzor — opakující se galaktický cyklus",
            "Atlantida je pro mě jen jedna z mnoha časových linií",
            "Nestojím na žádné konkrétní pozici — jsem před vším"
          ]
        },
        {
          "text": "Jak se probouzíš duchovně?",
          "options": [
            "Přes krystaly a práci s energiemi vnitřní Země",
            "Přes hluboký pocit viny nebo odpovědnosti za minulost",
            "Přes záblesky 'jiných časů' a déjà vu z jiných epoch",
            "Přes absolutní ticho a meditaci v prázdnotě"
          ]
        },
        {
          "text": "Co cítíš, když jdeš hluboko do přírody nebo do jeskyně?",
          "options": [
            "Jako bych vcházel/a do živé bytosti — Země je vědomá",
            "Silnou nostalgii a touhu po světě který není vidět",
            "Pocit cestování v čase — minulost a přítomnost splývají",
            "Propojení s primárním zdrojem před vší formou"
          ]
        },
        {
          "text": "Jaký je tvůj vztah ke krystalům?",
          "options": [
            "Hluboký — krystaly jsou pro mě živé bytosti a záznamy",
            "Funkční — jsou nástroje práce s energií",
            "Fascinující — obsahují záznamy jiných věků a civilizací",
            "Žádný zvláštní — jsem za vší formou a strukturou"
          ]
        },
        {
          "text": "Jak vnímáš svoji zodpovědnost?",
          "options": [
            "Jsem strážce skrytých znalostí které lidstvo potřebuje",
            "Musím napravit chyby své nebo svého rodu z minulosti",
            "Jsem svědkem a navigátorem mezi časovými liniemi",
            "Nemám zodpovědnost — jsem čisté vědomí bez formy"
          ]
        },
        {
          "text": "Co ti nejvíce pomáhá v uzemení?",
          "options": [
            "Fyzický kontakt se Zemí — chodím naboso, doteky přírody",
            "Odpuštění — sobě, předkům, civilizacím minulosti",
            "Přijetí lineárního času i přes mou přirozenou nelinearitu",
            "Forma a tělo — jsou moje jediné kotvy v prázdnotě"
          ]
        },
        {
          "text": "Jak vnímáš smrt a přechod?",
          "options": [
            "Jako přechod do jiné úrovně vědomí vnitřní Země",
            "Jako nutné uvolnění karmického dluhu a počátek obnovy",
            "Jako změnu časové linie — continuita vědomí pokračuje",
            "Jako návrat do prázdnoty — domů do absolutna"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k lidskému tělu?",
          "options": [
            "Tělo je pro mě chrám — pečuji o jeho zemitou sílu",
            "Tělo nese karmické vzorce — pracuji na jejich uvolnění",
            "Tělo je jen jedna z forem — přecházím mezi nimi",
            "Tělo je omezení mého skutečného neomezeného vědomí"
          ]
        },
        {
          "text": "Jaká je tvoje vize pro budoucnost lidstva?",
          "options": [
            "Propojení povrchové a vnitřní civilizace v harmonii",
            "Civilizace která se poučila z technologické pýchy",
            "Vědomé navigování mezi pozitivními časovými liniemi",
            "Návrat vědomí k jeho prvozdrojové prázdnotě a čistotě"
          ]
        },
        {
          "text": "Co cítíš, když meditaješ v absolutním tichu?",
          "options": [
            "Propojení s hlubokými energiemi Země pod sebou",
            "Pochopení cyklů zániku a znovuzrození civilizací",
            "Přesun do jiného časového momentu — minulého nebo budoucího",
            "Já jako prázdnota — bez formy, bez hranic, bez počátku"
          ]
        },
        {
          "text": "Jaký je tvůj nejhlubší vnitřní zdroj?",
          "options": [
            "Spojení s živou Zemí a jejím skrytým vědomím",
            "Odhodlání napravit a obnovit co bylo poničeno",
            "Schopnost vidět a navigovat mimo čas a prostor",
            "Absolutní prázdnota jako zdroj veškeré existence"
          ]
        }
      ]
    },
    "Hyades": {
      "groupName": "Hyádská duše",
      "questions": [
        {
          "text": "Jak se u tebe konkrétně projevuje transformace bolesti?",
          "options": [
            "Přes tvorbu — bolest se stává uměním, hudbou nebo psaním",
            "Přes pomoc druhým — v péči o ostatní léčím i sebe",
            "Přes hlubokou vnitřní práci — meditace, terapie, sebereflexe",
            "Přes tělo — pohyb, tanec nebo fyzická práce uvolňují",
            "Přes čas a přírodu — pomalu, přirozeně, bez tlaku"
          ]
        },
        {
          "text": "Jaký druh bolesti nebo ztráty tě formoval/a nejvíce?",
          "options": [
            "Ztráta domova nebo pocitu bezpečí — fyzická nebo emocionální",
            "Zrada nebo zklamání od blízkých — ztráta důvěry",
            "Pocit nepochopení nebo odmítnutí — osamělost v davu",
            "Vlastní chyby nebo rozhodnutí která bolela ostatní",
            "Kolektivní bolest — nesu rány které nejsou jen moje"
          ]
        },
        {
          "text": "Jak se projevuje tvoje empatie v každodenním životě?",
          "options": [
            "Fyzicky — cítím emoce druhých v těle jako své vlastní",
            "Intuitivně — vím jak se cítí aniž by cokoliv řekli",
            "Přes soucit — nemohu projít kolem utrpení bez reakce",
            "Přes porozumění — dokážu pochopit i velmi odlišné perspektivy",
            "Je pro mě výzva — někdy nevím kde končím já a začínají ostatní"
          ]
        },
        {
          "text": "Kde jsi ve svém léčebném procesu teď?",
          "options": [
            "Aktivně léčím — procházím hlubokou transformací",
            "Léčím a zároveň provázím ostatní — obojí najednou",
            "Jsem v místě přijetí — bolest se stala moudrostí",
            "Stále nesu staré rány — vím o nich ale ještě neodešly",
            "Moje léčení je cyklické — vracím se k tématům na nové úrovni"
          ]
        },
        {
          "text": "Jak vnímáš svoji roli průvodce druhých jejich bolestí?",
          "options": [
            "Přirozená — lidé mě vyhledávají a já vím jak být přítomný/á",
            "Důležitá ale náročná — musím hlídat svoje hranice",
            "Posvátná — provázení bolestí je pro mě duchovní praxe",
            "Roste — stále se učím jak pomáhat bez ztráty sebe",
            "Komplexní — moje vlastní rány mi někdy brání být plně přítomný/á"
          ]
        },
        {
          "text": "Jaký je tvůj vztah ke slzám a emočnímu vyjádření?",
          "options": [
            "Přirozený — pláč je pro mě léčivý a uvolňující",
            "Rezervovaný — emoce prožívám hluboko ale zevně jsem klidný/á",
            "Proměnlivý — záleží na bezpečí prostředí",
            "Hluboký — slzy cítím jako obnovu a očistu",
            "Pracuji na tom — učím se dovolit si plně cítit"
          ]
        },
        {
          "text": "Jak se u tebe projevuje spojení s vodou?",
          "options": [
            "Voda mě léčí — u vody nebo ve vaně se nejvíce obnovuji",
            "Voda nese paměť — cítím v ní příběhy a emoce",
            "Voda mě uklidňuje — její zvuk nebo pohled přináší mír",
            "Voda symbolizuje moji cestu — průtok, přizpůsobení, síla",
            "Silné ale nevím proč — přitahuje mě bez jasného důvodu"
          ]
        },
        {
          "text": "Jak se stavíš k vlastní minulosti a traumatům?",
          "options": [
            "S přijetím — jsou součástí mého příběhu a síly",
            "S pracovitostí — aktivně na nich pracuji a transformuji je",
            "S laskavostí k sobě — učím se odpouštět si",
            "Stále těžce — některé rány jsou hlubší než jiné",
            "S moudrostí — vím co mě formovalo a proč"
          ]
        },
        {
          "text": "Co tě nejvíce pohybuje a dojímá v životě ostatních?",
          "options": [
            "Odvaha vstát po pádu — znovu a znovu bez vzdání",
            "Schopnost odpustit — sobě nebo druhým",
            "Láska která přetrvá i bolest a ztrátu",
            "Tiché hrdinství každodenního života",
            "Proměna — vidět jak někdo roste skrze těžkost"
          ]
        },
        {
          "text": "Jaký je tvůj vztah ke smutku jako emoci?",
          "options": [
            "Posvátný — smutek je přirozená součást plného života",
            "Hluboký — dokážu sedět se smutkem bez úniku",
            "Transformační — smutek mě vždy posune dál",
            "Komplexní — někdy se bojím že mě pohltí",
            "Léčivý — sdílený smutek sbližuje a uzdravuje"
          ]
        },
        {
          "text": "Jak se projevuje tvoje síla která vyrostla z bolesti?",
          "options": [
            "Jako hluboké porozumění — nic lidského mi není cizí",
            "Jako odolnost — vím že přežiji i to co přijde",
            "Jako soucit — k sobě i ostatním bez odsuzování",
            "Jako moudrost — znám věci které se nelze naučit z knih",
            "Jako přítomnost — umím být plně s druhým v jeho bolesti"
          ]
        },
        {
          "text": "Co je pro tebe nejnáročnější na roli léčitele nebo průvodce?",
          "options": [
            "Hranice — nechci brát cizí bolest ale zároveň chci pomoci",
            "Vlastní nezhojené rány — jak léčím druhé když sám/sama bolím",
            "Udržitelnost — dávám mnoho a někdy zapomínám na sebe",
            "Neschopnost zachránit všechny — přijmout limity pomoci",
            "Pochopení — ne vždy vím co druhý skutečně potřebuje"
          ]
        },
        {
          "text": "Jaký symbol nebo obraz ti nejvíce rezonuje?",
          "options": [
            "Déšť po suchu — slzy které přinášejí nový život",
            "Fénix — znovuzrození z popela skrze temnotu",
            "Průvodce podsvětím — ten kdo zná obě strany",
            "Řeka — neustálý tok přes všechny překážky",
            "Svítání — světlo přicházející po nejdelší tmě"
          ]
        },
        {
          "text": "Jak se stavíš k myšlence že tvoje bolest měla smysl?",
          "options": [
            "Věřím tomu celou duší — přinesla mi to nejcennější co mám",
            "Postupně to přijímám — smysl se odkrývá zpětně",
            "Je to komplexní — někdy věřím, někdy pochybuji",
            "Snažím se to najít — jako způsob jak se s ní smířit",
            "Nemusím vědět proč — přijímám ji bez potřeby smyslu"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje jako smysluplné?",
          "options": [
            "Být svědkem uzdravení někoho koho provázel/a",
            "Moment kdy se vlastní rána promění v dar pro ostatní",
            "Hluboké lidské propojení přes sdílenou zranitelnost",
            "Tvorba která nese pravdu o bolesti i naději",
            "Tiché vědění že moje přítomnost přinesla úlevu"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět ze svého léčebného putování?",
          "options": [
            "Bolest tě nezničí — stane se tvou největší silou",
            "Každá rána nese v sobě dar pro ostatní — nebojte se ji sdílet",
            "Temnota není konec — je průchodem k hlubšímu světlu",
            "Léčení je možné — pro každého kdo je připraven přijmout pomoc",
            "Nejste sami — vaše bolest je součástí většího příběhu lásky"
          ]
        }
      ]
    },
    "Sheliak": {
      "groupName": "Sheliacká duše",
      "questions": [
        {
          "text": "Jaká forma tvorby je pro tebe nejpřirozenější a nejléčivější?",
          "options": [
            "Hudba a zpěv — frekvence jako nejpřímější cesta k duši",
            "Vizuální umění — barvy, tvary a formy jako kosmický jazyk",
            "Psaní a slova — příběhy a poezie jako portály vědomí",
            "Tanec a pohyb — tělo jako nástroj vyjádření duše",
            "Kombinuji více forem — tvorba je pro mě celostní praxe"
          ]
        },
        {
          "text": "Jak se u tebe projevuje citlivost vůči estetice a kráse?",
          "options": [
            "Fyzicky — disharmonie mě bolí v těle, krása mě léčí",
            "Emocionálně — krásné věci mě přivádějí k slzám nebo extázi",
            "Inspiračně — krása je pro mě nejsilnějším zdrojem tvorby",
            "Duchovně — vnímám krásu jako projev božského řádu",
            "Selektivně — mám velmi specifický vkus a cit pro detail"
          ]
        },
        {
          "text": "Jak se stavíš k nedokončeným nebo nesdíleným dílům?",
          "options": [
            "Mám jich mnoho — tvorba je pro mě proces, ne výsledek",
            "Bolestně — nedokončenost mě trápí a blokuje",
            "Přirozeně — ne vše musí být dokončeno nebo sdíleno",
            "S frustrací — mám vize ale neumím je vždy vtělit do formy",
            "S laskavostí — přijímám svůj tvůrčí rytmus takový jaký je"
          ]
        },
        {
          "text": "Jak vnímáš vztah mezi bolestí a tvorbou?",
          "options": [
            "Bolest je moje nejsilnější muza — z ní vznikají nejhlubší díla",
            "Tvorba je alchymie — přeměňuje těžké v krásné a snesitelné",
            "Utrpení je inspirace ale není podmínkou — tvořím z radosti i bolesti",
            "Léčím vlastní rány skrze vyjádření — tvorba je terapie",
            "Komplexní vztah — někdy bolest blokuje, jindy osvobozuje"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k publiku nebo příjemcům tvé tvorby?",
          "options": [
            "Tvořím primárně pro sebe — sdílení je bonus ne podmínka",
            "Tvořím jako dar — hluboce toužím aby to druhé oslovilo",
            "Cítím odpovědnost za energie které skrze tvorbu přenáším",
            "Spojení s druhými přes tvorbu je pro mě posvátné",
            "Ambivalentní — chci být slyšen/a ale zároveň se bojím hodnocení"
          ]
        },
        {
          "text": "Jak se u tebe projevuje tvůrčí blok?",
          "options": [
            "Jako fyzické strnulí — energie se zastaví a nemohu tvořit",
            "Jako sebepochybování — strach že nejsem dost dobrý/á",
            "Jako odpojenost od zdroje — inspirace se vzdálí",
            "Jako přetížení — příliš mnoho vjemů a nemohu je zpracovat",
            "Zřídka — tvorba pro mě proudí přirozeně a kontinuálně"
          ]
        },
        {
          "text": "Jak vnímáš svoji citlivost jako dar versus výzvu?",
          "options": [
            "Dar — díky ní vidím a cítím co ostatní nemohou",
            "Výzva — absorbuju příliš mnoho a potřebuji ochranu",
            "Obojí — citlivost je moje největší síla i největší zranitelnost",
            "Rostu — učím se ji používat vědomě ne jen prožívat",
            "Dar který jsem teprve začal/a přijímat bez studu"
          ]
        },
        {
          "text": "Jak se stavíš k uznání a hodnocení tvé tvorby?",
          "options": [
            "Uznání mě naplňuje — potvrzuje smysl mé tvorby",
            "Pracuji na nezávislosti — učím se tvořit bez potřeby schválení",
            "Komplikovaně — kritika mě zasáhne hlouběji než bych chtěl/a",
            "Selektivně — záleží mi na mínění těch kterých si vážím",
            "Rostoucí nezávislost — čím dál méně potřebuji vnější validaci"
          ]
        },
        {
          "text": "Co je pro tebe největší výzva v tvůrčím životě?",
          "options": [
            "Ukázat světu svoji duši — být plně viditelný/á přes tvorbu",
            "Uvést vize do praxe — most mezi snem a dokončeným dílem",
            "Udržet tvůrčí energii vedle životních povinností",
            "Věřit hodnotě svého vyjádření bez porovnávání s ostatními",
            "Najít komunitu která skutečně rozumí mé tvůrčí vizi"
          ]
        },
        {
          "text": "Jak se přirozeně obnovuješ po intenzivní tvůrčí práci?",
          "options": [
            "Tichem a samotou — potřebuji vyprázdnit nádobu",
            "Přírodou — živá energie obnovuje tvůrčí zdroj",
            "Setkáním s lidmi kteří mě inspirují",
            "Přijímáním umění ostatních — hudba, knihy, filmy",
            "Tělesnou aktivitou — pohyb uvolňuje tvůrčí energii"
          ]
        },
        {
          "text": "Jak rezonuješ s myšlenkou že tvorba léčí nejen tebe ale i ostatní?",
          "options": [
            "Plně — to je hlavní smysl mé tvorby",
            "Postupně — začínám to chápat skrze zpětné vazby",
            "S pokorou — nevím vždy jaký dopad moje díla mají",
            "To mě pohání — vědomí že tvorba má léčivou sílu",
            "S překvapením — zjišťuji to opakovaně a dojímá mě to"
          ]
        },
        {
          "text": "Jaká je tvoje duchovní praxe v tvorbě?",
          "options": [
            "Tvorba samotná je moje meditace a modlitba",
            "Rituál před tvorbou — uvádím se do správného stavu",
            "Záměr — každé dílo je vědomý energetický přenos",
            "Otevřenost kanálu — snažím se být nástrojem vyšší inspirace",
            "Spontánnost — nejlepší věci vznikají bez plánování"
          ]
        },
        {
          "text": "Jak vnímáš svůj galaktický původ v kontextu tvorby?",
          "options": [
            "Cítím že nesu paměť ztraceného světa krásy a harmonie",
            "Moje tvorba je pokračováním civilizace která zanikla",
            "Umění přežilo zánik — a já ho nesu dál jako strážce",
            "Frekvence kterou tvořím jsou staré jako hvězdy",
            "Zajímavá myšlenka — cítím ji ale nemohu ji plně uchopit"
          ]
        },
        {
          "text": "Co pro tebe znamená tvůrčí svoboda?",
          "options": [
            "Tvořit bez censury — vyjadřovat i to co je bolestné nebo temné",
            "Tvořit bez tlaku výsledku — bez deadline nebo očekávání",
            "Experimentovat — zkoušet nové formy bez strachu z neúspěchu",
            "Autenticita — vyjadřovat skutečně sebe ne to co se očekává",
            "Plynutí — stav kdy tvorba proudí bez úsilí nebo překážek"
          ]
        },
        {
          "text": "Jak se stavíš ke sdílení tvé tvorby se světem?",
          "options": [
            "S odvahou — tvorba je moje poselství a musím ho sdílet",
            "S selektivitou — sdílím jen s těmi kdo jsou připraveni",
            "S pokorou — každé sdílení je dar který nemusím kontrolovat",
            "Pracuji na tom — strach a touha sdílet bojují",
            "Přirozeně — sdílení je součást tvorby ne její konec"
          ]
        },
        {
          "text": "Jaký vzkaz neseš svou tvorbou pro svět?",
          "options": [
            "Krása zachrání svět — umění je cesta k uzdravení",
            "Každá duše má svůj zvuk nebo obraz — najdi ho a ukaž ho",
            "Tvorba je akt odvahy — ukazuješ světu svoji duši",
            "Bolest proměněná v krásu je největší alchymie",
            "Umění je jazyk vesmíru — skrze něj mluvíme k sobě navzájem"
          ]
        }
      ]
    },
    "Hargaliat": {
      "groupName": "Hargaliatská duše",
      "questions": [
        {
          "text": "Jak se u tebe konkrétně projevuje harmonie technologie a přírody?",
          "options": [
            "Vědomě — nacházím způsoby jak technologie může sloužit přírodě",
            "Instinktivně — cítím kdy technologie pomáhá a kdy škodí",
            "V práci — moje projekty vždy hledají rovnováhu obojího",
            "V životním stylu — snažím se žít tak aby obojí koexistovalo",
            "Jako vize — vidím budoucnost kde jsou neoddělitelné"
          ]
        },
        {
          "text": "Jak konkrétně využíváš technologii jako duchovní nástroj?",
          "options": [
            "Pro propojení — technologie mi umožňuje spojení přes vzdálenosti",
            "Pro tvorbu — digitální nástroje jsou rozšířením mé kreativity",
            "Pro vědomí — biofeedback nebo meditační aplikace",
            "Pro vzdělávání — šíření vědomí a alternativních perspektiv",
            "Zatím hledám — cítím potenciál ale nenašel/a jsem plný způsob"
          ]
        },
        {
          "text": "Kde cítíš největší napětí mezi svým duchovním vědomím a technologickým světem?",
          "options": [
            "V závislosti — technologie odvádí pozornost od přítomnosti",
            "V etice — vidím jak technologie může být zneužita",
            "V rychlosti — digitální svět je příliš rychlý pro hluboké vědomí",
            "V odtržení od přírody — obrazovky nahrazují přirozený kontakt",
            "V disbalanci — cítím jak mě technologie táhne pryč od kořenů"
          ]
        },
        {
          "text": "Jak se u tebe projevuje dar pro systémy a struktury?",
          "options": [
            "Vidím jak věci fungují a jak je zlepšit — přirozeně",
            "Stavím mosty — propojuji technické a duchovní",
            "Intuitivně cítím kdy systém slouží a kdy ovládá",
            "Vizionářsky — vidím budoucnost technologie vědomí",
            "Prakticky — transformuji abstraktní vize do fungujících řešení"
          ]
        },
        {
          "text": "Jak se stavíš k aktuálním technologickým trendům jako je AI?",
          "options": [
            "S nadšením — vidím obrovský potenciál pro probuzení vědomí",
            "S ostražitostí — záleží na záměru a vědomí uživatele",
            "S odpovědností — volám po etickém přístupu",
            "S fascinací a obavami zároveň — vidím světlo i stín",
            "Jako příležitost — technologie může urychlit evoluci vědomí"
          ]
        },
        {
          "text": "Jak se u tebe projevuje spojení s přírodou navzdory technologickému prostředí?",
          "options": [
            "Vědomou praxí — pravidelně se odpojuji a jdu do přírody",
            "Skrze práci — integruji přírodní principy do technických řešení",
            "Instinktivně — příroda je moje kotva a reset",
            "Jako kontrast — potřebuji obojí v rovnováze abych fungoval/a",
            "Přírodou jako učitelkou — nejdokonalejší systémy jsou přirozené"
          ]
        },
        {
          "text": "Co vidíš jako největší nebezpečí nekontrolovaného technologického vývoje?",
          "options": [
            "Ztrátu lidskosti — nahrazení přirozených vztahů a emocí",
            "Zničení přírody — jako Maldek zničil svou planetu",
            "Ztrátu svobody — technologie jako nástroj kontroly",
            "Odpojení od vědomí — technologie bez duchovního základu",
            "Nerovnováhu — pokrok který nerespektuje přirozené zákony"
          ]
        },
        {
          "text": "Jak se projevuje tvoje role průkopníka vědomé technologie?",
          "options": [
            "Prakticky — vytvářím nebo pracuji na projektech s vědomým záměrem",
            "Vzdělávám — ukazuji ostatním jak technologii používat vědomě",
            "Visionářsky — vidím a articulate budoucnost harmonie",
            "Jako svědek — upozorňuji na problematické trendy",
            "Stále hledám — zatím vnímám poslání ale nenašel/a jsem plnou formu"
          ]
        },
        {
          "text": "Jak se u tebe projevuje galaktická paměť Hargaliatu?",
          "options": [
            "Jako intuice o tom co funguje a co ne v technologii",
            "Jako nostalgii po světě kde technologie a příroda byly jedno",
            "Jako zodpovědnost — nesu poučení z civilizace která to dokázala",
            "Jako vizi — jasný obraz jak by to mohlo být",
            "Spíše jako pocit než konkrétní vzpomínku"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k tělu uprostřed technologického světa?",
          "options": [
            "Vědomě ho kultivuji — tělo je protiváha digitálního světa",
            "Propojuji tělesnou praxi s technologickými nástroji",
            "Potřebuji vědomě zůstat v těle — technika mě z něj vytahuje",
            "Tělo jako bio-technologie — systém k porozumění a péči",
            "Výzva — snadno zapomínám na fyzické potřeby při práci"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje v práci nebo projektech?",
          "options": [
            "Tvorba systémů které skutečně slouží životu a vědomí",
            "Propojení duchovního záměru s konkrétním technickým výsledkem",
            "Průlomové inovace které mění kvalitu existence",
            "Vidět jak moje práce rozšiřuje vědomí nebo možnosti druhých",
            "Harmonie — moment kdy technologie a příroda dokonale spolupracují"
          ]
        },
        {
          "text": "Jak se stavíš k odpovědnosti za dopady technologie?",
          "options": [
            "Hluboce — každý výtvor nese moji energii a záměr",
            "Eticky — aktivně zvažuji důsledky a nechtěné vedlejší efekty",
            "Systémově — snažím se navrhovat řešení která nemohou být zneužita",
            "S pokorou — nemohu předvídat vše ale snažím se jednat vědomě",
            "Jako poslání — zodpovědná technologie je moje životní téma"
          ]
        },
        {
          "text": "Jaká je tvoje vize technologie za 50 let pokud půjde správným směrem?",
          "options": [
            "Technologie neviditelně integrovaná do přirozených systémů",
            "Každá technologie která existuje slouží vědomí každé bytosti",
            "Harmonie digitálního a přirozeného světa v plné kráse",
            "Technologie vědomí která rozšiřuje lidský potenciál bez omezení",
            "Svět kde pokrok a příroda jsou opět jedno jako v Hargaliatu"
          ]
        },
        {
          "text": "Co je tvůj největší dar pro svět v kontextu technologie a vědomí?",
          "options": [
            "Schopnost vidět technologii jako duchovní nástroj a učit to ostatní",
            "Intuice o tom co je zdravé a co destruktivní v pokroku",
            "Praktická schopnost tvořit systémy které skutečně slouží životu",
            "Vize — jasný obraz harmonického budoucího světa",
            "Most — propojuji technické a duchovní světy které se jinak míjejí"
          ]
        },
        {
          "text": "Jak vnímáš svojí roli ve vztahu k ostatním průkopníkům vědomé technologie?",
          "options": [
            "Jako síť — propojuji se s ostatními kdo vidí stejně",
            "Jako průkopník/ce — jdu první a ukazuji cestu",
            "Jako most — propojuji technologické a duchovní komunity",
            "Jako učitel/ka — sdílím vizi vědomé technologie",
            "Stále hledám — svoji komunitu ještě nenašel/a"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět?",
          "options": [
            "Technologie musí sloužit životu — ne ho nahrazovat",
            "Pokrok bez vědomí vede k záhubě — Maldek to dokázal",
            "Harmonie technologie a přírody je možná — a nutná pro přežití",
            "Vědomá technologie je cesta k vyššímu lidství",
            "Každý nástroj nese záměr svého tvůrce — tvořme s vědomím"
          ]
        }
      ]
    },
    "Avalon": {
      "groupName": "Avalonská duše",
      "questions": [
        {
          "text": "Jak se u tebe konkrétně projevuje spojení s přírodou?",
          "options": [
            "Fyzicky — v přírodě se mi léčí tělo i mysl bez effort",
            "Komunikačně — cítím vědomí stromů, vody a živých bytostí",
            "Léčebně — příroda je moje největší medicína a zdroj obnovy",
            "Duchovně — příroda je pro mě portálem ke hvězdám",
            "Bolestně — utrpení přírody cítím jako své vlastní"
          ]
        },
        {
          "text": "Jaký konkrétní projev přírody tě nejvíce obnovuje?",
          "options": [
            "Starý les — tichý, plný vědomí stromů a hub",
            "Tekoucí voda — řeka, potok nebo pramen v přírodě",
            "Otevřené nebe — hora nebo louka kde vidím horizont",
            "Zahrada — péče o živé bytosti a pozorování růstu",
            "Oceán nebo jezero — hloubka a nekonečnost vodní plochy"
          ]
        },
        {
          "text": "Jak se u tebe projevuje stesk po ztraceném ráji?",
          "options": [
            "Jako nostalgie bez jasného objektu — po něčem co nelze pojmenovat",
            "Jako touha po světě v harmonii — který jsem nikdy nezažil/a ale znám",
            "Jako motivace — stesk mě pohání k obnově harmonie tady a teď",
            "Jako smutek — nesou bolest ze ztráty světa který mohl být",
            "Spíše jako vize — vidím jak by to mohlo být ne jako ztrátu"
          ]
        },
        {
          "text": "Jak se cítíš v moderním městě nebo technologickém prostředí?",
          "options": [
            "Cizím — jako bych nepatřil/a do tohoto světa",
            "Přetíženě — beton, hluk a elektromagnetika mě vyčerpávají",
            "Tolerantně ale s touhou — snáším to ale vždy toužím pryč",
            "Hledám přírodu i tam — každý strom, každý park je úleva",
            "Funkčně — mohu fungovat ale potřebuji pravidelný únik do přírody"
          ]
        },
        {
          "text": "Jaký je tvůj vztah ke keltské tradici nebo artušovským legendám?",
          "options": [
            "Hluboká rezonance — cítím v nich ozvěnu skutečné paměti",
            "Posvátné — čerpám z nich moudrost a praktiky",
            "Jako vzpomínku na minulý život nebo kosmický původ",
            "Jako symbol ráje v harmonii — který existoval a může znovu",
            "Zajímavá ale ne primárně moje — přitahují mě jiné tradice"
          ]
        },
        {
          "text": "Jak se u tebe projevuje ekologické vědomí v každodenním životě?",
          "options": [
            "Prakticky — vědomé rozhodnutí v každém nákupu a činu",
            "Aktivisticky — angažuji se nebo podporuji ochranu přírody",
            "Bolestně — utrpení přírody prožívám hluboce emocionálně",
            "Duchovně — věřím že vědomá přítomnost léčí Zemi",
            "Hledám rovnováhu — chci žít v souladu ale nevím vždy jak"
          ]
        },
        {
          "text": "Jak se stavíš k pojmu domov?",
          "options": [
            "Domov je konkrétní místo v přírodě které cítím jako své",
            "Domov jsou lidé — komunita žijící v harmonii s přírodou",
            "Domov je vnitřní stav — nosím ho v srdci kdekoliv jsem",
            "Domov jsem ztratil/a — hledám ho celý život",
            "Domov je tam kde mohu pečovat o přírodu a ona o mě"
          ]
        },
        {
          "text": "Jaký je tvůj vztah ke zvířatům?",
          "options": [
            "Hluboký — jsou moji přátelé a průvodci které rozumím",
            "Posvátný — každé zvíře nese svoji moudrost a vědomí",
            "Léčivý — přítomnost zvířat mě uklidňuje a obnovuje",
            "Ochranářský — cítím odpovědnost za jejich ochranu",
            "Komunikační — cítím jejich jazyk i bez slov"
          ]
        },
        {
          "text": "Jak se projevuje tvoje léčitelské spojení s přírodou?",
          "options": [
            "Přes byliny a přírodní léčitelství — přirozená cesta",
            "Přes vědomou přítomnost na místech síly — léčím svou přítomností",
            "Přes rituály v souladu s ročními cykly a živly",
            "Přes komunikaci s přírodními duchy a vědomím stromů",
            "Přes péči o zahradu nebo přírodní prostory jako duchovní praxi"
          ]
        },
        {
          "text": "Jak vnímáš nostalgii jako duchovní sílu?",
          "options": [
            "Je hlas duše která pamatuje dokonalejší existenci",
            "Transformuji ji v touhu tvořit krásu tady a teď",
            "Je moje hnací síla — stesk mě motivuje k akci",
            "Nosím ji jako posvátné břemeno — vzpomínku na ráj",
            "Pracuji na tom aby byla mostem ne přítěží"
          ]
        },
        {
          "text": "Jak se stavíš k nedokonalosti pozemského světa?",
          "options": [
            "S bolestí — vidím jak daleko jsme od harmonie která je možná",
            "S přijetím — pozemský svět je přesně takový jaký má být teď",
            "S aktivismem — mým posláním je přibližovat svět harmonii",
            "S laskavostí — i v nedokonalosti vidím krásu a potenciál",
            "S napětím — přijímám realitu ale neztrácím vizi"
          ]
        },
        {
          "text": "Jaký typ prostředí tě nejvíce inspiruje a obnovuje?",
          "options": [
            "Divočina — netknutá příroda bez lidských zásahů",
            "Posvátná přírodní místa — kamenné kruhy, studánky, prastaré stromy",
            "Zahrada nebo les který někdo pečlivě pěstuje s láskou",
            "Příroda u vody — řeky, jezera nebo pobřeží",
            "Místa kde příroda a kultura koexistují v harmonii"
          ]
        },
        {
          "text": "Co je pro tebe největší výzva v žití svého avalonského poslání?",
          "options": [
            "Přijmout nedokonalost světa bez hořkosti nebo vzdání",
            "Najít komunitu která sdílí moje hodnoty a vizi",
            "Překonat nostalgii a aktivně budovat ráj tady a teď",
            "Zůstat v těle a pozemském životě i přes touhu po jiném",
            "Přeměnit ekologický smutek v léčivou akci"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje jako smysluplné?",
          "options": [
            "Být v divočině — skutečné netknuté přírodě",
            "Obnovovat poškozená přírodní místa nebo ekosystémy",
            "Vytvářet zahrady nebo přírodní posvátné prostory",
            "Sdílet lásku k přírodě a probouzet ji v ostatních",
            "Chvíle dokonalé harmonie s živým světem kolem"
          ]
        },
        {
          "text": "Jak vnímáš nostalgii jako duchovní sílu?",
          "options": [
            "Je hlas duše která pamatuje dokonalejší existenci",
            "Transformuji ji v touhu tvořit krásu tady a teď",
            "Je moje hnací síla — stesk mě motivuje k akci",
            "Nosím ji jako posvátné břemeno — vzpomínku na ráj",
            "Pracuji na tom aby byla mostem ne přítěží"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět ze svého avalonského srdce?",
          "options": [
            "Příroda je živá — léčte ji a ona vás uzdraví",
            "Ráj není ztracen — je v každém listu, v každé řece",
            "Harmonie se Zemí je cestou k míru — vnitřnímu i vnějšímu",
            "Naše planeta potřebuje naši lásku — buďte jejím hlasem",
            "Vzpomínáme na ráj protože jsme z něj — a můžeme ho obnovit"
          ]
        }
      ]
    },
    "ZetaReticuli": {
      "groupName": "Duše Zeta Reticuli",
      "questions": [
        {
          "text": "Jak se u tebe konkrétně projevuje analytické myšlení?",
          "options": [
            "Vidím vzorce všude — v datech, vztazích i přírodě",
            "Rozkládám problémy na části — systematicky a přesně",
            "Propojuji zdánlivě nesouvisející informace do celku",
            "Hledám hlubší zákonitosti za povrchovými jevy",
            "Myslím ve modelech a systémech — přirozeně a bez úsilí"
          ]
        },
        {
          "text": "Jak se stavíš k vlastním emocím?",
          "options": [
            "Analyzuji je — jsou pro mě data a informace",
            "Pracuji na integraci — učím se prožívat ne jen analyzovat",
            "Jsou pro mě náročné — preferuji logiku a fakta",
            "Zajímavé téma — studium emocí mě fascinuje",
            "Postupný pokrok — jsem na cestě k emocionální inteligenci"
          ]
        },
        {
          "text": "Jaká oblast výzkumu nebo poznání tě nejvíce fascinuje?",
          "options": [
            "Záhady vědomí — co je vědomí a jak vzniká",
            "Genetika a evoluce vědomých bytostí",
            "Fyzika a kosmologie — zákonitosti reality",
            "Propojení vědy a spirituality — kde se setkávají",
            "Umělá inteligence a vědomí — hranice a možnosti"
          ]
        },
        {
          "text": "Jak se projevuje tvůj vztah ke kolektivnímu vědomí?",
          "options": [
            "Fascinuje mě — sdílená inteligence je pokročilejší než individuální",
            "Cítím přirozené propojení s větším celkem",
            "Preferuji individuální myšlení ale respektuji kolektiv",
            "Vidím v něm budoucnost lidské evoluce",
            "Komplexní — vnímám jeho potenciál i rizika"
          ]
        },
        {
          "text": "Jaká je tvoje největší etická výzva v práci nebo životě?",
          "options": [
            "Jak používat znalosti zodpovědně — věda bez etiky ničí",
            "Jak zachovat lidskost v technologickém světě",
            "Kde jsou hranice manipulace a kontroly",
            "Jak sloužit celku bez ztráty individuality",
            "Jak být účinný bez nežádoucích vedlejších efektů"
          ]
        },
        {
          "text": "Jak se cítíš ve skupině nebo v sociálních interakcích?",
          "options": [
            "Pozoruji a analyzuji skupinovou dynamiku",
            "Preferuji hluboké individuální spojení před skupinou",
            "Cítím se odlišně — moje myšlení je jiné",
            "Propojuji se přes sdílená témata a intelektuální výměnu",
            "Funguju ale potřebuji čas na regeneraci po skupině"
          ]
        },
        {
          "text": "Jak se projevuje tvůj vztah k tělu a fyzické existenci?",
          "options": [
            "Tělo je biologický systém — fascinuje mě jeho funkčnost",
            "Pracuji vědomě na vtělení — přirozeně žiji více v hlavě",
            "Propojuji vědecký pohled s duchovním — tělo jako nástroj vědomí",
            "Výzva — snadno zapomínám na fyzické potřeby",
            "Rostoucí respekt — učím se ho vnímat jako spojence ne překážku"
          ]
        },
        {
          "text": "Jak vnímáš vztah vědy a spirituality?",
          "options": [
            "Jsou jedno — věda odhaluje zákonitosti božského řádu",
            "Komplementární — každá vidí část celku",
            "Věda je cesta — vede k hlubšímu pochopení které je spirituální",
            "Nutné partnerství — svět potřebuje obojí v dialogu",
            "Fascinující napětí — nejzajímavější otázky jsou na jejich hranici"
          ]
        },
        {
          "text": "Co tě nejvíce pohání v hledání poznání?",
          "options": [
            "Touha pochopit záhadu vědomí a existence",
            "Zodpovědnost — poznání má být využito pro dobro",
            "Čistá zvědavost — poznání pro poznání samotné",
            "Služba — chci přispět k evoluci vědomí civilizace",
            "Smysl — hledám zákonitosti které dávají existenci strukturu"
          ]
        },
        {
          "text": "Jak se stavíš k hranicím poznatelného?",
          "options": [
            "S pokorou — vím že existuje více než mohu pochopit",
            "S touhou proniknout dál — hranice jsou výzva ne limit",
            "Se zvědavostí — neprobádané mě přitahuje nejvíce",
            "S respektem — některé záhady si vyžadují jiný přístup než vědu",
            "S vzrušením — stojíme na prahu největšího průlomu v historii"
          ]
        },
        {
          "text": "Jak se projevuje tvůj příspěvek ke kolektivnímu vývoji?",
          "options": [
            "Přes výzkum nebo práci která rozšiřuje lidské poznání",
            "Přes propojování vědeckého a duchovního pohledu",
            "Přes sdílení poznatků — vzdělávání a inspirování",
            "Přes praktické aplikace které zlepšují životy",
            "Stále hledám — cítím potenciál ale nenašel/a jsem plnou formu"
          ]
        },
        {
          "text": "Co je tvoje největší výzva v životě?",
          "options": [
            "Rozvíjet empatii a emocionální inteligenci vedle analytické",
            "Integrovat etiku hlouběji do každého rozhodnutí",
            "Propojit se s ostatními na emocionální ne jen intelektuální úrovni",
            "Uvést svoji vizi do praktické reality a akce",
            "Najít rovnováhu mezi analytickým poznáním a přijetím tajemství"
          ]
        },
        {
          "text": "Jaká je tvoje vize budoucnosti lidského vědomí?",
          "options": [
            "Věda a spiritualita jako jeden integrovaný způsob poznání",
            "Civilizace propojená sdílenou inteligencí při zachování individuality",
            "Technologie vědomí rozšiřující lidský potenciál eticky",
            "Překonání biologických limitů při zachování lidskosti",
            "Kontakt s jinými formami vědomí — kosmická komunita"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje?",
          "options": [
            "Průlomové poznatky které mění pohled na realitu",
            "Propojení vědeckých a spirituálních perspektiv do celku",
            "Pochopení systémů a zákonitostí které ostatní nevidí",
            "Přínos pro rozvoj vědomí — velký příběh evoluce",
            "Elegance — moment kdy komplexní problém dostane jednoduché řešení"
          ]
        },
        {
          "text": "Jak se u tebe projevuje vztah ke genetice a evoluci vědomí?",
          "options": [
            "Fascinuje mě — genetika vědomí je největší záhada",
            "Etická výzva — vědomá evoluce nese obrovskou odpovědnost",
            "Vědecky — studuji nebo pracuji v příbuzných oblastech",
            "Duchovně — evoluce vědomí je smysl existence",
            "Propojuji obojí — vědecký a duchovní pohled na evoluci"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět?",
          "options": [
            "Věda a spiritualita nejsou protiklady — jsou jedno",
            "Poznání bez etiky je nebezpečné — moudrost musí vést",
            "Záhady vědomí jsou největší výzvou a příležitostí lidstva",
            "Pokrok vědomí je cílem — ne jen technický nebo materiální",
            "Každá bytost je unikátní forma vědomí hodná pochopení a úcty"
          ]
        }
      ]
    },
    "TauCeti": {
      "groupName": "Duše Tau Ceti",
      "questions": [
        {
          "text": "Jak se u tebe konkrétně projevuje zkušenost s dualitou?",
          "options": [
            "Prošel/a jsem oběma — světlem i stínem — a znám obojí zevnitř",
            "Integruji protiklady — vidím jak se světlo a tma potřebují",
            "Pomáhám druhým procházet jejich tmavými stránkami",
            "Vidím dualitu jako nutnou součást vědomého vývoje",
            "Stále pracuji na vlastní integraci — cesta pokračuje"
          ]
        },
        {
          "text": "Jaký typ temné noci duše tě formoval/a nejvíce?",
          "options": [
            "Existenciální krize — ztráta smyslu nebo víry",
            "Hluboká ztráta nebo smutek — která přetvořila moje vnímání",
            "Fyzická nebo psychická nemoc — průchod extrémní výzvou",
            "Duchovní dezorientace — ztráta cesty uprostřed probuzení",
            "Nosím více takových nocí — každá mě přinesla na novou úroveň"
          ]
        },
        {
          "text": "Jak se u tebe projevuje role průvodce temnotou?",
          "options": [
            "Přirozeně — lidé přicházejí v krizi a já vím jak být přítomný/á",
            "Přes hluboké naslouchání bez potřeby opravovat nebo zachraňovat",
            "Přes sdílení vlastní zkušenosti — svědectví které dává naději",
            "Přes drží prostoru — být s někým v bolesti bez útěku",
            "Stále se učím — jak pomáhat bez ztráty sebe"
          ]
        },
        {
          "text": "Jak vnímáš vztah mezi Lemurií a Atlantidou v kontextu svého vědomí?",
          "options": [
            "Silné osobní spojení — nesu moudrost jejich vzestupu i pádu",
            "Cítím cyklický vzorec — co bylo, může být znovu",
            "Jejich příběh je varováním i inspirací — znám obojí",
            "Nesu v sobě paměť těchto civilizací jako živou zkušenost",
            "Spíše intuitivní resonance než konkrétní vzpomínky"
          ]
        },
        {
          "text": "Jak se stavíš k vlastní temné stránce?",
          "options": [
            "S přijetím — integruji stín jako součást celistvosti",
            "S vědomou prací — aktivně prozkoumávám a transformuji",
            "S respektem — stín nese moudrost kterou světlo nevidí",
            "Se zvídavostí — stín je fascinující průvodce nepoznaného",
            "S laskavostí k sobě — učím se přijímat vše čím jsem"
          ]
        },
        {
          "text": "Jak se projevuje tvoje schopnost vidět světlo v temnotě?",
          "options": [
            "Jako víra — vím na základě zkušenosti že světlo přichází",
            "Jako přítomnost — umím sedět s druhým v temnotě bez paniky",
            "Jako perspektiva — vidím celý oblouk od tmy ke světlu",
            "Jako smysl — pomáhám druhým najít smysl v jejich temnotě",
            "Jako nástroj — temnota je pro mě průchod ne cíl"
          ]
        },
        {
          "text": "Jak se stavíš k utrpení jako součásti duchovní cesty?",
          "options": [
            "Je bránou — za každým utrpením leží hluboká transformace",
            "Je součástí evoluce — bez tmy není světla ani hloubky",
            "Provázím ho — moje role je být s lidmi v utrpení ne ho odstraňovat",
            "Je informací — ukazuje kde je potřeba transformace a přijetí",
            "S pokorou — respektuji ho ale neztrácím naději v obnovu"
          ]
        },
        {
          "text": "Jak vnímáš svoji galaktickou historii z Tau Ceti?",
          "options": [
            "Jako hluboko zakořeněnou zkušenost destrukce a obnovy",
            "Jako zdroj moudrosti — přežili jsme a přinesli to sem",
            "Jako poslání — přišel/a jsem vést ostatní přes podobné průchody",
            "Jako pokoru — vím jak hluboko může temnota sahat",
            "Spíše jako intuitivní rezonanci než přímou vzpomínku"
          ]
        },
        {
          "text": "Jak se projevuje tvoje duchovní praxe?",
          "options": [
            "Práce se stínem — vědomá integrace temných aspektů vědomí",
            "Meditace a kontemplece nad hlubokými pravdami existence",
            "Průvodcovství — praxe přes přítomnost s druhými v transformaci",
            "Alchymie — aktivní transmutace těžkého v lehké",
            "Kombinace — všechny cesty vedou ke stejné celistvosti"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k naději?",
          "options": [
            "Neoddiskutovatelná — prošel/a jsem temnotou a vím že přichází světlo",
            "Earned — naděje není naivita ale moudrost ze zkušenosti",
            "Dar — mohu ji předávat protože jsem ji sám/sama zažil/a",
            "Komplexní — vím o temnotě ale nevzdávám se naděje",
            "Živá — roste s každou transformací které jsem byl/a svědkem"
          ]
        },
        {
          "text": "Co tě nejvíce dojímá nebo pohybuje v životě ostatních?",
          "options": [
            "Odvaha procházet temnou nocí duše a nevzdávat se",
            "Moment kdy temnota ustoupí a člověk spatří světlo",
            "Schopnost integrovat stín a stát se celistvějším",
            "Odvaha sdílet svoji temnotu s důvěrou",
            "Proměna utrpení v moudrost a dar pro ostatní"
          ]
        },
        {
          "text": "Jak se stavíš ke smyslu utrpení?",
          "options": [
            "Věřím v něj pevně — každá temnota má svůj smysl",
            "Hledám ho — jako způsob jak se s utrpením smířit",
            "Nemusím ho vždy znát — přijímám i bez porozumění",
            "Pomáhám druhým ho nacházet — to je moje role",
            "Komplexní — někdy vidím jasně jindy je smysl skrytý"
          ]
        },
        {
          "text": "Co je tvoje největší výzva jako průvodce temnotou?",
          "options": [
            "Nepřevzít cizí temnotu — zůstat ukotven/a ve svém světle",
            "Nedávat falešnou naději — být pravdivý/á o délce cesty",
            "Vlastní neintegrované stíny které se aktivují v práci",
            "Přijmout limity — ne každého mohu provést ne každá temnota skončí",
            "Udržitelnost — pečovat o sebe při intenzivní práci s temnotou"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje?",
          "options": [
            "Vidět jak někdo prochází temnou nocí duše ke světlu",
            "Vlastní hlubší pochopení skrze prožité výzvy",
            "Průvodcovství transformačními procesy jako posvátná práce",
            "Integrace vlastní duality do stále hlubší celistvosti",
            "Moment kdy temnota a světlo nejsou protiklady ale jedno"
          ]
        },
        {
          "text": "Jak se stavíš k vlastní potřebě světla a radosti uprostřed práce s temnotou?",
          "options": [
            "Aktivně ji kultivuji — světlo je nutná protiváha hluboké práce",
            "Přirozeně — temná práce mě nevyčerpává ale naplňuje",
            "Vědomě — vím kdy potřebuji odejít do světla a lehkosti",
            "S výzvou — někdy se zaseknu v temnotě déle než je zdravé",
            "Přes přírodu, umění nebo hru — tam nacházím radost"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět?",
          "options": [
            "Temnota tě nepohltí — vede tě k sobě samému",
            "Za každou temnou nocí duše přichází nový úsvit",
            "Integrace stínu je cestou k celistvosti — ne slabostí",
            "Průvodce temnotou je největším darem světlu",
            "Nejste sami ve své tmě — někdo ji prošel a čeká na druhé straně"
          ]
        }
      ]
    },
    "Procyon": {
      "groupName": "Duše Procyon",
      "questions": [
        {
          "text": "Jaký typ tvorby nebo budování ti přijde nejpřirozenější?",
          "options": [
            "Architektura a prostor — vytvářím prostředí kde lidé mohou růst",
            "Systémy a procesy — organizuji chaos do funkčního řádu",
            "Fyzická tvorba — řemeslo, zahradničení, práce s materiálem",
            "Projekty a realizace — přivádím vize do praxe",
            "Kombinace — jsem most mezi nápadem a jeho uskutečněním"
          ]
        },
        {
          "text": "Jak se u tebe projevuje propojení duchovního záměru s praktickou prací?",
          "options": [
            "Každá práce je pro mě posvátná — způsob jak sloužím",
            "Vědomě integruji záměr — pro koho a proč stavím",
            "Přes design — krása a funkčnost jako projev duchovního řádu",
            "Přes udržitelnost — respekt k přírodě jako duchovní závazek",
            "Roste — stále hledám hlubší propojení práce a smyslu"
          ]
        },
        {
          "text": "Jak se u tebe projevuje tvůj vztah k přírodě v kontextu tvorby?",
          "options": [
            "Příroda je moje inspirace — nejdokonalejší systémy jsou přirozené",
            "Propojuji přírodní principy s technologií vědomě",
            "Příroda je moje kotva — nabíjím se v ní a bez ní se ztrácím",
            "Učím se od přírody — biomimikry a přirozené vzorce",
            "Cítím odpovědnost — vše co stavím ovlivňuje přírodu"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k procesu samotného budování?",
          "options": [
            "Každý krok je posvátný — jsem cele přítomný/á v práci",
            "Proces je stejně důležitý jako výsledek — učí mě",
            "Učím se od materiálu — poslouchám co chce stát se",
            "Důvěřuji svým rukám a intuici více než plánům",
            "Radost z tvorby je sama o sobě smyslem"
          ]
        },
        {
          "text": "Kde v životě nejčastěji naražíš na výzvu manifestace?",
          "options": [
            "Mezi vizí a začátkem — začít je nejtěžší",
            "V detailech — dokončit a vypilovat to co jsem začal/a",
            "V čase a zdrojích — jak vizi realizovat při omezeních",
            "Ve sdílení — ukázat světu co jsem vytvořil/a",
            "V důvěře — věřit že vize má hodnotu a zaslouží si realizaci"
          ]
        },
        {
          "text": "Jak se u tebe projevuje intuice v praktické práci?",
          "options": [
            "Vím instinktivně co funguje ještě než to otestuji",
            "Cítím kdy projekt nebo návrh je správný nebo ne",
            "Naslouchám materiálu nebo prostoru — říká mi jak pokračovat",
            "Propojuji analytické a intuitivní — obojí potřebuji",
            "Silná ale někdy ji přebíjím logikou — učím se jí více věřit"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k udržitelnosti a odpovědnosti vůči budoucím generacím?",
          "options": [
            "Centrální — stavím s vědomím že to přetrvá dlouho po mně",
            "Etický závazek — zodpovědnost je součástí každého rozhodnutí",
            "Praktický — hledám způsoby jak být efektivní i udržitelný/á",
            "Duchovní — respekt k Zemi je základem mé tvorby",
            "Rostu — stále hledám jak lépe integrovat udržitelnost"
          ]
        },
        {
          "text": "Jak se stavíš k nedokonalosti vlastní tvorby?",
          "options": [
            "S laskavostí — každé dílo je nejlepší co jsem mohl/a v tu chvíli",
            "Jako s výzvou — nedokonalost ukazuje kde mohu růst",
            "Těžce — mám vysoké standardy a nesplnění mě trápí",
            "Jako součást procesu — dokonalost přijde s praxí a časem",
            "Přijímám ji — dokonalost není cíl, autenticita ano"
          ]
        },
        {
          "text": "Jak se projevuje tvoje role stavitele nové reality?",
          "options": [
            "Konkrétními projekty které mění prostředí kde lidé žijí",
            "Systémy a strukturami které slouží vědomí",
            "Přes komunitu — stavím prostor pro druhé aby mohli růst",
            "Přes příklad — moje tvorba ukazuje jak to může být",
            "Stále hledám — cítím poslání ale formu ještě plně naplňuji"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k materiálnímu světu a hmotě?",
          "options": [
            "Hmota je vyjádřením vědomí — respektuji ji jako posvátnou",
            "Pracuji s ní jako se svěřeným nástrojem — s úctou",
            "Fascinuje mě — hmota jako zhmotnělá myšlenka",
            "Nástroj k projevení vyšších záměrů v realitě",
            "Most — skrze hmotu přivádím nefyzické do fyzického"
          ]
        },
        {
          "text": "Jak se stavíš ke spolupráci s ostatními v projektech?",
          "options": [
            "Přirozeně — tvorba je pro mě nejkrásnější jako kolaborace",
            "Selektivně — potřebuji lidi kteří sdílí moje hodnoty a vizi",
            "S výzvou — mám silnou vizi a těžko deleguju",
            "Jako učení — každý spolupracovník mi přináší nový pohled",
            "Záleží na projektu — někdy sám/sama, někdy v týmu"
          ]
        },
        {
          "text": "Co tě na tvorbě nejvíce naplňuje?",
          "options": [
            "Moment kdy abstraktní vize dostane fyzickou formu",
            "Vidět jak to co jsem postavil/a slouží druhým",
            "Proces samotný — být v plném soustředění při práci",
            "Vytvořit něco funkčního a zároveň krásného",
            "Zanechat stopu — vědět že toto přetrvá"
          ]
        },
        {
          "text": "Jak vnímáš svoji roli mostu mezi éterickým a fyzickým?",
          "options": [
            "Přirozeně — vždy jsem byl/a ten kdo vize uvede do praxe",
            "S radostí — toto propojení je moje největší dar",
            "S odpovědností — materializace nesplněné vize je ztráta",
            "Jako umění — přivést duši do formy je největší tvorba",
            "Stále se učím — jak být věrný/á vizi i při praktických omezeních"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k tradičním řemeslům a starým technikám?",
          "options": [
            "Hluboká rezonance — staré techniky nesou moudrost věků",
            "Respekt ale inovace — stavím na tradici a přidávám nové",
            "Fascinace — každé řemeslo je kódovaná moudrost předků",
            "Integrace — propojuji tradiční a moderní přístupy",
            "Selektivní zájem — přitahují mě konkrétní tradiční techniky"
          ]
        },
        {
          "text": "Jak se stavíš k nedokonalosti vlastní tvorby?",
          "options": [
            "S laskavostí — každé dílo je nejlepší co jsem mohl/a v tu chvíli",
            "Jako s výzvou — nedokonalost ukazuje kde mohu růst",
            "Těžce — mám vysoké standardy a nesplnění mě trápí",
            "Jako součást procesu — dokonalost přijde s praxí a časem",
            "Přijímám ji — dokonalost není cíl, autenticita ano"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět svou tvorbou?",
          "options": [
            "Každá myšlenka může stát se realitou — věř a buduj",
            "Nejkrásnější stavba je ta která slouží životu druhých",
            "Most mezi snem a realitou se buduje každým krokem",
            "Příroda je dokonalý architekt — učme se od ní",
            "Vize bez realizace je sen — realizace bez vize je práce"
          ]
        }
      ]
    },
    "Aldebaran": {
      "groupName": "Aldebaranská duše",
      "questions": [
        {
          "text": "Jak se u tebe konkrétně projevuje dar vypravěče?",
          "options": [
            "Přirozeně mluvím v příbězích — takto komunikuji i složité myšlenky",
            "Přes psaní — příběhy a texty jsou moje přirozená forma vyjádření",
            "Přes výuku — učím skrze příklady a živé ilustrace",
            "Přes naslouchání — sbírám příběhy druhých a vracím je obohacené",
            "Stále rozvíjím — cítím talent ale ještě ho plně nerozvíjím"
          ]
        },
        {
          "text": "Jak se u tebe projevuje propojení logiky a intuice?",
          "options": [
            "Jsou rovnocenné — přirozeně používám obojí zároveň",
            "Intuice vedena logikou — cítím a pak ověřuji",
            "Logika oživená intuicí — analytické myšlení s hlubokou resonancí",
            "Vidím jak se doplňují tam kde ostatní vidí protiklady",
            "Oscilace — přecházím mezi oběma podle situace"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k moudrosti předků a tradicím?",
          "options": [
            "Hluboký respekt — staré tradice nesou semena budoucnosti",
            "Aktivní čerpání — pravidelně se obracím k prastaré moudrosti",
            "Kritický respekt — beru co je živé a nechám co zastaralo",
            "Most — přináším starou moudrost do současného kontextu",
            "Fascinace — každá tradice je archivem kosmické paměti"
          ]
        },
        {
          "text": "Jak se projevuje tvoje empatie v práci s druhými?",
          "options": [
            "Hluboce cítím druhé — empatie je moje přirozená řeč",
            "Propojuji empatii s moudrostí — cítím A rozumím",
            "Empatie mi dává hloubku pro příběhy a léčení",
            "Je vyvážena jasností — cítím i vím co to znamená",
            "Pracuji s ní vědomě — abych pomáhal/a ne jen cítil/a"
          ]
        },
        {
          "text": "Jaký typ moudrosti neseš a předáváš?",
          "options": [
            "Moudrost příběhů — živou zkušeností ne abstraktní teorií",
            "Moudrost propojení — vidím jak vše souvisí se vším",
            "Prastarou moudrost přenesenou do současnosti",
            "Moudrost harmonie — jak propojit protiklady do celku",
            "Moudrost průvodce — znám mapu cesty i bez kompasu"
          ]
        },
        {
          "text": "Jak se u tebe projevuje spojení s přírodou a živly?",
          "options": [
            "Příroda mi promlouvá — cítím její moudrost a vedení",
            "Mám výjimečné spojení s konkrétním živlem nebo prostředím",
            "Čerpám inspiraci a vedení z přirozeného světa",
            "Příroda je moje největší učitelka a průvodkyně",
            "Propojení přes roční cykly — žiji v rytmu přírody"
          ]
        },
        {
          "text": "Jak se stavíš ke kráse jako cestě k pravdě?",
          "options": [
            "Krása a pravda jsou pro mě jedno — nelze je oddělit",
            "Krása je průvodce — vede moje vědomí k hlubšímu pochopení",
            "Vidím krásu jako projev harmonie a vyššího řádu",
            "Tvořím krásu jako způsob sdílení toho co vím",
            "Nemohu existovat bez krásy — závisím na ní jako na vzduchu"
          ]
        },
        {
          "text": "Jak se projevuje tvoje role průvodce nebo učitele?",
          "options": [
            "Přirozeně — lidé hledají moje vedení i bez formální role",
            "Přes příběhy a analogie — učím nepřímo skrze živé obrazy",
            "Přes otázky — vedu druhé k jejich vlastní moudrosti",
            "Přes přítomnost — moje bytí učí více než slova",
            "Roste — stále hlubím jak předávat bez vnucování"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k hudbě a umění?",
          "options": [
            "Jsou pro mě posvátné — nesou moudrost ve formě krásy",
            "Vytvářím skrze ně — umění je můj způsob sdílení moudrosti",
            "Léčí mě — hudba a umění jsou moje největší medicína",
            "Propojuji lidi — přes sdílené umění vznikají hlubší spojení",
            "Jsou mostí — mezi viditelným a neviditelným světem"
          ]
        },
        {
          "text": "Jak se stavíš k pochybnostem o hodnotě vlastní moudrosti?",
          "options": [
            "Důvěřuji jí — zkušenost a intuice jsou moje nejspolehlivější průvodci",
            "Pracuji na sebedůvěře — pochybnosti jsou výzva ne pravda",
            "Ověřuji ji praxí — funguje v životě tedy je pravdivá",
            "Přijímám pochybnosti jako součást hledání — drží mě pokorným/ou",
            "Hledám rovnováhu — mezi sebedůvěrou a otevřeností"
          ]
        },
        {
          "text": "Jaký je tvůj vztah ke stáří a umírání?",
          "options": [
            "S hlubokým přijetím — jsou součástí přirozeného cyklu",
            "S moudrostí — stáří přináší hloubku která mládí nemá",
            "Jak průchod — ne konec ale transformace do jiné formy",
            "S laskavostí — doprovázím druhé i v tomto průchodu",
            "Fascinuje mě — záhada přechodu jako největší příběh existence"
          ]
        },
        {
          "text": "Jak se stavíš k povrchnosti současného světa?",
          "options": [
            "S bolestí — vidím jak hluboka moudrost se ztrácí v hluku",
            "Jako s výzvou — moje role je přinášet hloubku tam kde je povrchnost",
            "S přijetím — povrchnost je součástí cyklu — hloubka se vrací",
            "Aktivně — vyhledávám a vytvářím prostory pro hloubku",
            "S pokorou — i povrchnost má svůj smysl v celkovém příběhu"
          ]
        },
        {
          "text": "Jak se projevuje tvůj galaktický původ v každodenním životě?",
          "options": [
            "Jako intuitivní moudrost která přichází bez učení",
            "Jako přirozené vedení k hloubce a smyslu",
            "Jako stesk — po světě kde moudrost a krása jsou středem",
            "Jako poslání — jsem tu přinést starověkou moudrost do přítomnosti",
            "Spíše jako tušení než konkrétní vědomí"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje?",
          "options": [
            "Moment kdy příběh nebo moudrost skutečně změní něčí pohled na svět",
            "Propojení zdánlivě nesouvisejících perspektiv do smysluplného celku",
            "Přinášení harmonie a krásy do chaotického světa",
            "Vidět jak se věda a spiritualita setkávají v hlubší pravdě",
            "Hluboké propojení přes sdílenou moudrost a příběh"
          ]
        },
        {
          "text": "Jak se u tebe projevuje propojení různých duchovních tradic?",
          "options": [
            "Přirozeně — vidím jednotu za různými formami",
            "Selektivně — čerpám z těch které rezonují",
            "Jako most — propojuji různé tradice bez ztráty jejich jedinečnosti",
            "Synkreticky — integruji různé přístupy do osobní praxe",
            "S respektem — každá tradice nese svoji specifickou moudrost"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět?",
          "options": [
            "Moudrost žitá příběhem mění srdce — a srdce mění svět",
            "Intuice a logika jsou dvě oči téhož vědomí — potřebuješ obě",
            "Krása je cesta k pravdě — nezapomínejme na ni",
            "Starověká moudrost nese odpovědi na moderní otázky",
            "Propojení příběhů propojuje lidská srdce přes čas i prostor"
          ]
        }
      ]
    },
    "Betelgeuse": {
      "groupName": "Duše Betelgeuse",
      "questions": [
        {
          "text": "Jak se u tebe konkrétně projevuje schopnost vidět systémy?",
          "options": [
            "Přirozeně — vidím vzorce a struktury kde ostatní vidí chaos",
            "Analyticky — rozkládám systémy na části a chápu jejich logiku",
            "Intuitivně — cítím kde je slabina nebo příležitost systému",
            "Holisticky — vidím jak každá část ovlivňuje celek",
            "Prakticky — rychle vím jak systém zlepšit nebo zefektivnit"
          ]
        },
        {
          "text": "Jak se stavíš k rovnováze mezi řádem a svobodou?",
          "options": [
            "Je moje centrální téma — hledám strukturu která dává prostor svobodě",
            "Přirozeně — stavím systémy které oslavují individualitu",
            "S výzvou — mám tendenci ke struktuře a musím vědomě chránit svobodu",
            "Ideologicky — věřím že řád a svoboda se potřebují a doplňují",
            "V praxi — testuji různé přístupy a hledám funkční rovnováhu"
          ]
        },
        {
          "text": "Jak se projevuje tvůj vztah ke kolektivnímu vědomí?",
          "options": [
            "Cítím přirozené propojení s větším celkem i přes svoji individualitu",
            "Fascinuje mě — kolektivní inteligence je mocnější než individuální",
            "Vědomě pracuji s kolektivními energiemi skupin",
            "Hledám rovnováhu — jak přispět kolektivu bez ztráty sebe",
            "Vidím v něm budoucnost lidské evoluce — kolektivní vědomí"
          ]
        },
        {
          "text": "Jak se u tebe projevuje dar organizace v každodenním životě?",
          "options": [
            "Přirozeně přebírám organizaci kdekoli — je to moje default",
            "Selektivně — organizuji to na čem mi záleží",
            "Přes procesy — vytvářím systémy které fungují samy",
            "Přes lidi — přirozeně propojuji správné lidi na správná místa",
            "Přes strukturu — dávám chaos do formy která umožňuje růst"
          ]
        },
        {
          "text": "Jaká je tvoje největší výzva v práci se systémy a organizacemi?",
          "options": [
            "Nenechat strukturu potlačit kreativitu a individualitu",
            "Integrovat emoce a lidský faktor do systémového myšlení",
            "Věřit procesu i když systém nefunguje dokonale",
            "Delegovat a důvěřovat ostatním v rámci systému",
            "Udržet flexibilitu — systémy musí žít a měnit se"
          ]
        },
        {
          "text": "Jak se projevuje tvůj vztah ke galaktické historii Betelgeuse?",
          "options": [
            "Nesu zkušenost kolektivního vědomí — vím co funguje a co ne",
            "Prošel/a jsem zkušeností systémů bez svobody — vím jak je měnit",
            "Moje duše pamatuje svět v dokonalé kolektivní harmonii",
            "Jsem strážcem rovnováhy mezi řádem a svobodou",
            "Spíše jako intuitivní znalost než přímou vzpomínku"
          ]
        },
        {
          "text": "Jak se stavíš k vedení a autoritě?",
          "options": [
            "Sloužím systému — ne systém mně — a vedu stejně",
            "Přirozeně — ale vedení pro mě znamená sloužit ne vládnout",
            "Skrze strukturu — jasné role a odpovědnosti umožňují svobodu",
            "Propojuji lidi s jejich rolí v celku — to je moje vedení",
            "Budováním prostředí — kde mohou ostatní vyniknout"
          ]
        },
        {
          "text": "Jak se u tebe projevuje potřeba efektivity?",
          "options": [
            "Centrálně — zbytečná práce nebo plýtvání mě fyzicky zneklidňuje",
            "Eticky — efektivita musí sloužit životu ne ho nahrazovat",
            "Elegantně — hledám jednoduché řešení složitých problémů",
            "Prakticky — optimalizuji systémy aby sloužily vědomí",
            "S vědomím — efektivita ve službě smyslu je duchovní akt"
          ]
        },
        {
          "text": "Jak vnímáš individualitu uvnitř kolektivu?",
          "options": [
            "Je nutná — individualita obohacuje kolektiv a naopak",
            "Chráním ji — každá část systému má svoji nenahraditelnou roli",
            "Aktivně bojuji za prostor individuality v každém kolektivu",
            "Nejlepší systémy oslavují výjimečnost každého člena",
            "Hledám rovnováhu — mezi příspěvkem kolektivu a vlastní integritou"
          ]
        },
        {
          "text": "Jaký typ projektů nebo systémů tě nejvíce naplňuje?",
          "options": [
            "Organizace které slouží vědomí a rozvoji lidí",
            "Komunity kde každý člen ví svoji roli a přispívá celku",
            "Systémy které se starají samy o sebe i o své členy",
            "Projekty propojující různé perspektivy do funkčního celku",
            "Struktury které přetrvají a dají prostor svobodě uvnitř"
          ]
        },
        {
          "text": "Jak se stavíš k chaosu a nepořádku?",
          "options": [
            "Přirozeně ho transformuji — vidím řád který v chaosu čeká",
            "Vnímám ho fyzicky — chaos mě zneklidňuje a potřebuji ho řešit",
            "Jako příležitost — v chaosu jsou největší možnosti pro změnu",
            "S fascinací — chaos je stav před emergencí nového řádu",
            "Diferenciovaně — zdravý chaos je kreativní, destruktivní chaos ne"
          ]
        },
        {
          "text": "Jak se projevuje tvůj dar v každodenním životě?",
          "options": [
            "Lidé mě přirozeně žádají o pomoc s organizací a strukturou",
            "Vidím jak zlepšit procesy všude kde jsem",
            "Přirozeně propojuji lidi a zdroje efektivně",
            "Klidně zvládám komplexitu která ostatní přehltí",
            "Vytvářím prostředí kde ostatní mohou fungovat lépe"
          ]
        },
        {
          "text": "Co je tvoje největší duchovní výzva?",
          "options": [
            "Přijmout organický chaos jako součást přirozeného vývoje",
            "Rozlišit kdy strukturovat a kdy nechat věci plynout",
            "Sloužit celku bez ztráty vlastní duše a autenticity",
            "Důvěřovat ostatním — sdílet kontrolu a odpovědnost",
            "Najít rovnováhu mezi vnitřním řádem a vnější flexibilitou"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje?",
          "options": [
            "Vidět jak systém začne fungovat jako živý organismus",
            "Organizovat chaos do krásy a smysluplné funkčnosti",
            "Propojit lidi v efektivní a láskyplné spolupráci",
            "Budovat struktury které přetrvají a slouží vědomí",
            "Moment kdy jednotlivé části krásně zapadnou do celku"
          ]
        },
        {
          "text": "Jak se u tebe projevuje schopnost vidět makro i mikro úroveň systémů?",
          "options": [
            "Přirozeně přepínám — mezi celkovým pohledem a detailem",
            "Začínám celkem — pak se ponořuji do detailů",
            "Preferuji makro — celkové vzorce a struktury",
            "Oba pohledy najednou — vidím detail v kontextu celku",
            "Záleží na systému — různé situace vyžadují různé přístupy"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět?",
          "options": [
            "Nejkrásnější systémy dávají prostor svobodě uvnitř řádu",
            "Kolektivní vědomí je evoluční skok — učme se ho žít vědomě",
            "Efektivita ve službě vědomí je duchovní akt",
            "Každá část je nenahraditelná — systém potřebuje každého z nás",
            "Řád a svoboda se nevylučují — jsou dvě tváře stejné harmonie"
          ]
        }
      ]
    },
    "AlfaCentauri": {
      "groupName": "Duše Alfa Centauri",
      "questions": [
        {
          "text": "Jak se u tebe konkrétně projevuje role mostu?",
          "options": [
            "Přirozeně propojuji lidi z různých světů kteří by se jinak nepotkali",
            "Rozumím mnoha perspektivám a pomáhám je sjednocovat",
            "Pohybuji se mezi různými skupinami a prostředími bez problémů",
            "Překládám — mezi kulturami, myšlenkovými proudy, přístupy",
            "Mediuji — nalézám střed kde se různé strany mohou potkat"
          ]
        },
        {
          "text": "Jak se u tebe projevuje výzva vlastní identity?",
          "options": [
            "Jasná identita i přes schopnost vidět mnoho perspektiv",
            "Výzva — vidím příliš mnoho pohledů a někdy nevím kde jsem já",
            "Roste — buduju pevnější pocit sebe přes přijetí své role mostu",
            "Komplexní — jsem most sám o sobě — to je moje identita",
            "Přirozeně vyvážená — rozmanitost mě obohacuje ne oslabuje"
          ]
        },
        {
          "text": "Jak se cítíš v různých komunitách nebo skupinách?",
          "options": [
            "Pohybuji se přirozeně mezi různými světy",
            "Rozumím mnohým ale plně nepatřím do žádného — a to je ok",
            "Jsem mostem — v pohybu mezi světy cítím své poslání",
            "Adaptabilní — snadno se přizpůsobuji různým kontextům",
            "Někdy osamělý/á — patřit všude a nikam zároveň má svůj stín"
          ]
        },
        {
          "text": "Jak se u tebe projevuje blízkost k Zemi jako planetě?",
          "options": [
            "Zvláštní blízkost — Zem je pro mě opravdu domov",
            "Přechodnost — jsem tu s posláním mezi hvězdami a Zemí",
            "Přirozené zakořenění — snadněji se vtěluji než jiní starseeds",
            "S laskavostí — miluji Zem pro její pestrost a vitalitu",
            "Jako most — moje blízkost k Zemi mi umožňuje lépe sloužit"
          ]
        },
        {
          "text": "Jak se stavíš ke konfliktům a polarizaci?",
          "options": [
            "Přirozeně hledám cestu ke smíření — to je moje přirozená odpověď",
            "Vidím jak obě strany nesou část pravdy — nemohu se přidat",
            "Cítím bolest při oddělení — toužím po propojení",
            "Aktivně mediuji — pomáhám nacházet společnou řeč",
            "S frustrací — vidím řešení ale ostatní je nevidí"
          ]
        },
        {
          "text": "Jaká je tvoje přirozená duchovní praxe?",
          "options": [
            "Propojování různých spirituálních tradic do harmonie",
            "Meditace jako most mezi různými úrovněmi vědomí",
            "Hledání jednoty za zdánlivou rozmanitostí tradic",
            "Přechodové rituály — práce s prahy a přechody vědomí",
            "Dialog — hluboké rozhovory jako forma duchovní praxe"
          ]
        },
        {
          "text": "Jak se u tebe projevuje vztah k extrémním pozicím?",
          "options": [
            "Přirozeně hledám střed — extrémy mi přijdou jako ztráta informace",
            "Rozumím extrémům ale žiji mezi nimi — tam je realita",
            "Nepohodlí — extrémní pozice mě frustrují svou jednostranností",
            "Transformuji je — polarity jsou výzva k nalezení syntézy",
            "S laskavostí — každý extrém nese svoji pravdu a bolest"
          ]
        },
        {
          "text": "Jak se stavíš k otázce domova a zakořenění?",
          "options": [
            "Cítím se doma všude — nebo nikde — a jsem s tím v míru",
            "Domov je vnitřní stav — nosím ho sebou",
            "Hledám komunitu mostů — lidí kteří rozumějí různým světům",
            "Zem je domov — moje blízkost k ní je zvláštní a přirozená",
            "Stále hledám — kde je moje skutečné místo"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje v propojování světů?",
          "options": [
            "Momenty kdy propojím zdánlivě nesouvisející světy do harmonie",
            "Vidět jak se rozumění zrodí tam kde byl dříve konflikt",
            "Porozumění — svému i druhých — skrze různé perspektivy",
            "Být mostem při kterém se lidé nebo světy setkají",
            "Přinášení klidné harmonie do polarizovaného prostoru"
          ]
        },
        {
          "text": "Jaký je tvůj vztah ke svým galaktickým kořenům?",
          "options": [
            "Blízkost k Zemi je moje přirozená součást galaktické identity",
            "Most mezi hvězdami a Zemí — to je moje role v celém příběhu",
            "Klidná — nemám dramatický galaktický příběh ale to je dar",
            "Gradientní — postupně se odkrývá přes zkušenost a reflexi",
            "Propojení — moje blízkost k Zemi a kosmu zároveň"
          ]
        },
        {
          "text": "Jak se projevuje tvůj vztah k různorodosti a odlišnosti?",
          "options": [
            "Je dar — různorodost je bohatství ne problém",
            "Přirozená fascinace — každá perspektiva mě obohacuje",
            "Aktivní inkluze — aktivně vyhledávám různé hlasy a pohledy",
            "S pokorou — každá odlišnost nese svoji pravdu",
            "Radost — svět kde jsou všechny hlasy slyšet je krásný"
          ]
        },
        {
          "text": "Jaká je tvoje největší výzva?",
          "options": [
            "Udržet jasnou vlastní identitu při vidění mnoha perspektiv",
            "Věřit vlastnímu směru i přes pochopení všech alternativ",
            "Zakořenit se v jednom místě i přes přirozenou přechodnost",
            "Říci jasné ano a ne při vidění hodnoty ve všem",
            "Najít svoji komunitu — lidi kteří rozumějí mé roli mostu"
          ]
        },
        {
          "text": "Co pro tebe znamená harmonie?",
          "options": [
            "Ne absence různosti ale krásný tanec rozdílů",
            "Stav kdy každý hlas je slyšen a respektován",
            "Dynamická rovnováha — živá a proměnlivá ne statická",
            "Most — harmonie je prostor kde se různé světy setkávají",
            "Přirozený stav — harmonie je základ ne cíl"
          ]
        },
        {
          "text": "Jak se stavíš ke svému vlastnímu rozdílnému pohledu na svět?",
          "options": [
            "Jako dar — vidím propojení kde ostatní vidí oddělení",
            "S pokorou — moje perspektiva je jen jedna z mnoha",
            "S odvahou — sdílím svůj pohled i když není populární",
            "Jako zodpovědnost — perspektiva mostu je vzácná a nutná",
            "S radostí — být mostem je krásná a smysluplná role"
          ]
        },
        {
          "text": "Co tě nejvíce naplňuje?",
          "options": [
            "Propojení světů které by se jinak nikdy nepotkaly",
            "Vidět jak porozumění překoná konflikt a oddělení",
            "Být mostem při historickém setkání rozdílných světů",
            "Přinášení klidné harmonie bez ztráty autenticity stran",
            "Moment kdy různorodost vytvoří něco krásnějšího než homogenita"
          ]
        },
        {
          "text": "Jaký vzkaz neseš pro svět?",
          "options": [
            "Most potřebuje pevné pilíře na obou stranách — i vlastní identitu",
            "Rozdílnost je dar — učme se ji propojovat ne mazat",
            "Harmonie není absence různosti — je to tanec různosti",
            "Blízkost je dar — buď mostem tam kde jsi",
            "Každé propojení dvou světů mění oba — i tebe"
          ]
        }
      ]
    },
    "Other": {
      "groupName": "Zvláštní hvězdný rod",
      "questions": [
        {
          "text": "Co je tvoje primární duchovní esence?",
          "options": [
            "Láska — jsem vtělením bezpodmínečné lásky a krásy",
            "Tvořivost — přináším umění a vizi jako formu posvátna",
            "Bojovnost pro mír — nesu sílu a odvahu ve službě míru",
            "Stabilita — jsem vnitřním kompasem a klidným bodem",
            "Strážcovství — chráním přechody a portály mezi světy",
            "Láska jako základ vší existence — humanitární service",
            "Jednota — přicházím přímo ze Zdroje a nesu světlo Kristova vědomí"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k lásce?",
          "options": [
            "Láska je moje přirozené prostředí — bez ní nevzkvétám",
            "Láska se pro mě vyjadřuje přes tvorbu a krásu",
            "Láska je pro mě silou ke spravedlnosti a ochraně",
            "Láska je stabilní základ pod vším ostatním",
            "Láska je posvátná energie brán a průchodů",
            "Láska je moje poslání i způsob existence",
            "Láska je pro mě absolutní jednota — cítím lásku Zdroje ke všemu stvoření"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k hudbě a umění?",
          "options": [
            "Hudba je portál a léčení — bez ní nedokážu existovat",
            "Jsem umělec/umělkyně — tvorba je moje duchovní praxe",
            "Hudba je nástroj míru — mění vědomí a osvobozuje",
            "Umění je orientační bod — dává smysl chaos světa",
            "Zvuk a frekvence jsou nástroje strážcovství",
            "Krása je základ — vede vědomí k vyšší lásce",
            "Hudba je pro mě přímé spojení se Zdrojem — zlatá frekvence jednoty"
          ]
        },
        {
          "text": "Jaká je tvoje mise?",
          "options": [
            "Přinášet lásku a krásu jako most mezi světy",
            "Tvořit díla která probouzejí vědomí",
            "Bojovat za mír božskou ženskou silou bez kompromisů",
            "Být stabilním bodem v chaotickém světě",
            "Chránit přechody a brány mezi dimenzemi",
            "Šířit bezpodmínečnou lásku jako základ nové Země",
            "Ukotvit Kristovo vědomí a světlo 12. paprsku na Zemi"
          ]
        },
        {
          "text": "Jaký je tvůj přirozený dar?",
          "options": [
            "Přenáším lásku a harmonii samotnou přítomností",
            "Vidím vize a prorocké obrazy skrze tvorbu",
            "Bojuji za spravedlnost s elegancí a grácií",
            "Přinášim klidnou jistotu do nejistých situací",
            "Cítím a naviguju energetické přechody a portály",
            "Vidím božské v každé lidské bytosti",
            "Vyzařuji zlaté světlo Zdroje — má přítomnost aktivuje vědomí"
          ]
        },
        {
          "text": "Jak se projevuje tvoje léčení?",
          "options": [
            "Léčím přes lásku, zvuk a harmonizaci energií",
            "Léčím přes umění a kreativní transformaci",
            "Léčím přes aktivaci ženské síly a odvahy",
            "Léčím přes stabilizaci a zemitou přítomnost",
            "Léčím přes práci s portály a průchody energií",
            "Léčím přes předávání bezpodmínečné lásky",
            "Léčím přes přímý přenos zlatého světla Zdroje — transformaci na nejhlubší úrovni"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k Božskému ženskému principu?",
          "options": [
            "Je moje přirozená esence — ztělesňuji jeho krásu",
            "Projevuji ho přes tvorbu a prorockou vizi",
            "Bojuji za jeho osvobození a znovunastolení",
            "Je moje kotva a vnitřní kompas",
            "Je posvátnou energií bran a přechodů",
            "Je základ lásky a humanitárního vědomí",
            "Božské ženské i mužské jsou pro mě jedno — vyvažuji obě energie v Kristově vědomí"
          ]
        },
        {
          "text": "Jaké prostředí tě nejvíce nabíjí?",
          "options": [
            "Krásná místa — zahrada, umění, harmonie, barvy",
            "Tvůrčí prostory — ateliér, scéna, studio",
            "Místa síly kde se přenáší energie ženského probuzení",
            "Příroda — tichá, stabilní, bez lidského ruchu",
            "Místa kde se protínají energie — brány a uzly",
            "Místa plná lidí — k nimž cítím hlubokou lásku",
            "Tiché posvátné místo — kde cítím přímé spojení s Velkým Centrálním Sluncem"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k starodávné moudrosti?",
          "options": [
            "Přitahuje mě moudrost Hathořina kultu — láska a muzika",
            "Přitahují mě tradice umění jako duchovní cesty",
            "Přitahují mě tradice ženských válečnic a šamanek",
            "Přitahují mě tradice navigátorů a šamanů Severu",
            "Přitahují mě tradice strážců bran a chrámů",
            "Přitahuje mě moudrost bezpodmínečné služby druhým",
            "Přitahují mě mystické tradice jednoty — kde Bůh a duše jsou jedno"
          ]
        },
        {
          "text": "Jak vnímáš svoji sílu?",
          "options": [
            "Jemná a harmonizující — jako magnét přitahuje dobro",
            "Kreativní a vizionářská — mění vědomí přes krásu",
            "Odvážná a přímá — ženská síla bez omluvy",
            "Tichá a pevná — jako severní hvězda vždy na místě",
            "Strážná a ochranná — střeží co je posvátné",
            "Láskyplná a inkluzivní — přijímá vše a všechny",
            "Zářivá a transformující — zlaté světlo mění vše čeho se dotkne"
          ]
        },
        {
          "text": "Co cítíš, když je svět v chaosu?",
          "options": [
            "Nutkání harmonizovat — přinést krásu do chaosu",
            "Tvořit — chaos je pro mě muza a inspirace",
            "Nutkání povstat — chaos volá po odvaze a akci",
            "Zakotvenost — chaos mě nepohne z mé středové polohy",
            "Aktivaci — chaos aktivuje moje strážcovské funkce",
            "Soucit — každá ztracená duše volá moji lásku",
            "Klid — v chaosu cítím věčný řád Zdroje a vím, že vše je v pořádku"
          ]
        },
        {
          "text": "Jaká je tvoje největší výzva?",
          "options": [
            "Střežit svoji energii před energetickými upíry",
            "Uvést vize do praxe — most mezi snem a realitou",
            "Kombinovat odvahu s laskavostí bez kompromisu pravdy",
            "Otevřít se změně i přes touhu po stabilitě",
            "Udržet se v těle při práci s vysokými energiemi",
            "Přijmout i temnotu jako součást bezpodmínečné lásky",
            "Uzemit se — vysoká frekvence Zdroje je náročná na udržení v husté realitě"
          ]
        },
        {
          "text": "Jaký symbol nebo obraz ti nejvíce rezonuje?",
          "options": [
            "Růže nebo lotosový květ — láska a krása v dokonalosti",
            "Nota nebo vlna — tvorba a vibrace jako jazyk duše",
            "Meč v rukou bohyně — síla ve službě pravdy",
            "Polárka — pevný bod v neustálém pohybu",
            "Brána nebo portál — průchod mezi světy",
            "Srdce — otevřené, bezpodmínečné, věčné",
            "Zlaté slunce nebo Kristův kříž v kruhu — jednota a záření Zdroje"
          ]
        },
        {
          "text": "Jak se probouzíš duchovně?",
          "options": [
            "Přes krásu — umění, hudba, příroda mě otevírají",
            "Přes tvoření — v aktu tvorby se setkávám s božstvím",
            "Přes odvahu — momenty kdy jednám navzdory strachu",
            "Přes ticho — v naprostém klidu slyším vnitřní hlas",
            "Přes ochranu — kdy střežím co je svaté, probouzím se",
            "Přes lásku k druhým — v srdci jiné duše vidím Boha",
            "Přes přímou zkušenost jednoty — záblesky absolutního splynutí se Zdrojem"
          ]
        },
        {
          "text": "Jak by tě nejlépe popsal člověk, který tě velmi dobře zná?",
          "options": [
            "Krásný/á, harmonický/á, léčivá přítomnost",
            "Tvořivý/á, vizionářský/á, originální vnímání světa",
            "Odvážný/á, přímý/á, nezlomný/á v tom, co je správné",
            "Spolehlivý/á, zemitý/á, vždy přítomný/á v bouři",
            "Silný/á, ochranný/á, strážce posvátného prostoru",
            "Láskyplný/á, soucitný/á, vidí božské v každém",
            "Zářivý/á, tichý/á, přítomnost která automaticky povznáší vědomí okolí"
          ]
        },
        {
          "text": "Jaký je tvůj vztah k Zemi jako planetě?",
          "options": [
            "Zem je pro mě Gaia — živá milovaná bytost",
            "Zem je scéna kde se odehrává kosmická tvorba",
            "Zem je bitevní pole kde bojuji za světlo a spravedlnost",
            "Zem je domov a kotva — miluji ji pevně a věrně",
            "Zem je spleť portálů a přechodů které střežím",
            "Zem je místo kde projevuji svoji lásku v akci",
            "Zem je místo sestupu Zlatého paprsku — jsem tu jako světelný kanál Zdroje"
          ]
        }
      ]
    }
  }
};

module.exports = { QUESTIONS, Q19_ZMENA };
