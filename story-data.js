/* 禾临阁 HELIN NOODLES — the story page: every text in four languages (zh, en, nl, fr).
   trial: true  = a trial that is not published: the top line says so and the dashed boxes (todo) are shown.
   trial: false = the published page: the todo boxes are left out.
   open: false  = before the opening day: the last block says the wheat is still growing.
   open: true   = the shop is open: the last block says the noodles are ready.

   Version of 2026-12-21 (late evening): the story rewritten from original texts. Nothing here is guessed.
   Each fact stands in one of the sources listed at the end of this file (sources), which the page shows too.
   The passages in quote blocks are copied character for character from those sources:
   - 《说文解字》卷七 禾部, 《齐民要术》卷九 饼法, 《竹屿山房杂部》卷二 撦麫: read on zh.wikisource.org, 2026-12-21.
   - 段玉裁's note on 禾 (zdic.net) and the oracle-bone form (CUHK character database): read 2026-12-21.
   - The Lajia bowl: the abstract of Lu et al., Nature 437 (2005), and the excavators' own article (kaogu.cssn.cn,
     archived copy): read 2026-12-21. The excavators say it is NOT certain these were pulled noodles; never call
     them 拉面, and never say they were wheat (they were millet: 粟 and 黍).
   - The national heritage entry (ihchina.cn/project_details/23794): read 2026-12-21.
   - 1915 (Xinhua, 2026-12-11), 1919 at 东城壕 (光明日报 2022-07-13; 兰州日报 2019-12-02), 1925 (兰州日报 2019-12-02),
     「进店一碗汤」 (人民日报海外版 2024-12-05): read 2026-12-21. The early years have no written record of their own
     time (兰州日报 says so), which is why the broth custom is told with 「据说」.
   - The street and the house: Inventaris Onroerend Erfgoed, themas/998 and erfgoedobjecten/4634, read 2026-12-21.
     The inventory dates the house at number 30 to a design of 1847.
   - The underground waterways: ruien.be, read 2026-12-21.
   - 《庄子·养生主》 (the cook and the ox) and 王勃《滕王阁序》 (飛閣流丹，下臨無地): read on zh.wikisource.org, 2026-12-22.
   - What each of the five colours stands for, and the step 溜条: the page 「一碗面」 of the Lanzhou city government
     (archived copy of 2026-02-10), read 2026-12-22.
   - Added 2026-12-24 (the step from 禾 to wheat, chapter 一): 《诗经·豳风·七月》 and 朱熹's note on it (詩經集傳, 卷之三),
     孔穎達's sub-commentary (毛詩正義, 卷八: 「麻與菽、麥則無禾稱」), all read on zh.wikisource.org, 2026-12-24;
     wheat, rice and foxtail millet in one family (禾本科): iplant.cn, read 2026-12-24.
     Careful: the old commentators say wheat was NOT called 禾. Never write that 禾 meant wheat in the old texts.
   - Our own way of working (resting the dough, the broth, the four shapes, pulling to order, the name, why we chose
     this craft, where we learned it): the owner's own answers, 2026-12-07 to 2026-12-21. */
window.HELIN_STORY = {
  trial: false,
  open: false,

  ui: {
    trialNote: '试稿，没有发布。图片是 AI 做的样板。',
    eyebrow: { zh: '我们的故事', en: 'Our story', nl: 'Ons verhaal', fr: 'Notre histoire' },
    title: {
      zh: '一碗面，\n从一株禾开始。',
      en: 'A bowl of noodles begins with a stalk of grain.',
      nl: 'Een kom noedels begint bij een halm graan.',
      fr: 'Un bol de nouilles commence par un épi.'
    },
    lead: {
      zh: '禾，是长在田里的庄稼。有了它才有面粉，有了面粉才有面。我们店名的第一个字，就是它。这一页，从这个字讲到黄河边的兰州，再讲到安特卫普的一条老街。',
      en: '禾 (hé) is grain standing in the field. Grain becomes flour, and flour becomes noodles. 禾 is the first character of our name. This page goes from that character to Lanzhou on the Yellow River, and on to an old street in Antwerp.',
      nl: '禾 (hé) is graan dat nog op het veld staat. Van graan komt bloem, van bloem komen noedels. Het is het eerste teken van onze naam. Deze pagina gaat van dat teken naar Lanzhou aan de Gele Rivier, en zo naar een oude straat in Antwerpen.',
      fr: '禾 (hé), c’est la céréale encore sur pied. Du grain vient la farine, de la farine viennent les nouilles. C’est le premier caractère de notre nom. Cette page part de ce caractère, passe par Lanzhou, au bord du fleuve Jaune, et arrive dans une vieille rue d’Anvers.'
    },
    nums: [
      { n: '4000', t: { zh: '年前，\n已知最早的面条', en: 'years old: the oldest known noodles', nl: 'jaar: de oudste bekende noedels', fr: 'ans : les plus anciennes nouilles connues' } },
      { n: '100+', t: { zh: '年，\n兰州牛肉面', en: 'years of Lanzhou beef noodles', nl: 'jaar Lanzhou-rundvlees\u00ADnoedels', fr: 'ans de nouilles au bœuf de Lanzhou' } },
      { n: '6', t: { zh: '小时，\n熬一锅汤', en: 'hours for the broth', nl: 'uur voor de bouillon', fr: 'heures pour le bouillon' } }
    ],
    indexLabel: { zh: '七章', en: 'The seven chapters', nl: 'De zeven hoofdstukken', fr: 'Les sept chapitres' },
    toMenu: { zh: '看菜单', en: 'See the menu', nl: 'Bekijk de kaart', fr: 'Voir la carte' },
    sourcesTitle: { zh: '出处', en: 'Sources', nl: 'Bronnen', fr: 'Sources' },
    sourcesNote: {
      zh: '我们自己的做法（饧面多久、汤熬多久、用什么料、做哪四种面型）是我们自己说的。古文的白话和各种语言的译文，是我们自己译的。以上资料查阅于 2026 年 12 月。',
      en: 'Our own way of working (how long the dough rests, how long the broth simmers and what goes into it, our four shapes) is our own account. The translations of the old texts are ours. Sources consulted in December 2026.',
      nl: 'Onze eigen werkwijze (hoe lang het deeg rust, hoe lang de bouillon trekt en wat erin gaat, onze vier vormen) beschrijven we zelf. De vertalingen van de oude teksten zijn van ons. Bronnen geraadpleegd in december 2026.',
      fr: 'Notre propre façon de travailler (le temps de repos de la pâte, le temps de cuisson et la composition du bouillon, nos quatre formes), c’est nous qui la racontons. Les traductions des textes anciens sont les nôtres. Sources consultées en décembre 2026.'
    },
    // the pictures of this page are AI-made: say so. Take this line out (picNote: null) once real photographs replace them all.
    picNote: {
      zh: '本页图片是 AI 生成的示意图，不是店里的实拍。',
      en: 'The images on this page are AI-generated illustrations, not photographs of our restaurant.',
      nl: 'De beelden op deze pagina zijn illustraties, gemaakt met AI. Het zijn geen foto’s van onze zaak.',
      fr: 'Les images de cette page sont des illustrations générées par IA, et non des photos de notre restaurant.'
    },
    // before the opening day
    soonEyebrow: { zh: '2027 年五月份开业', en: 'Opening in May 2027', nl: 'Opening in mei 2027', fr: 'Ouverture en mai 2027' },
    soonTitle: { zh: '麦子还在长。\n我们也是。', en: 'The wheat is still growing.\nSo are we.', nl: 'De tarwe groeit nog.\nWij ook.', fr: 'Le blé pousse encore.\nNous aussi.' },
    // once the shop is open
    openEyebrow: { zh: '来吃面', en: 'Come and eat', nl: 'Kom eten', fr: 'Venez manger' },
    openTitle: { zh: '面好了。', en: 'Your noodles are ready.', nl: 'Je noedels staan klaar.', fr: 'Vos nouilles sont prêtes.' }
  },

  chapters: [
    {
      id: 'name', sign: '禾', pic: 'img/story/wheat-linen.jpg', light: true,
      no: { zh: '一 · 名字', en: '01 · The name', nl: '01 · De naam', fr: '01 · Le nom' },
      alt: { zh: '亚麻布上的几支麦穗', en: 'Ears of wheat on a linen cloth', nl: 'Korenaren op een linnen doek', fr: 'Des épis de blé sur une toile de lin' },
      title: { zh: '禾，嘉谷也。', en: '禾, “the good grain”.', nl: '禾, ‘het goede graan’.', fr: '禾, « le bon grain ».' },
      body: [
        { p: {
          zh: '我们店名的第一个字是「禾」。将近两千年前，东汉的许慎在《说文解字》里这样解释它：',
          en: 'The first character of our name is 禾. Almost two thousand years ago, under the Eastern Han dynasty, the scholar Xu Shen explained it in his dictionary, the Shuowen Jiezi:',
          nl: 'Het eerste teken van onze naam is 禾. Bijna tweeduizend jaar geleden, onder de Oostelijke Han-dynastie, legde de geleerde Xu Shen het uit in zijn woordenboek, de Shuowen Jiezi:',
          fr: 'Le premier caractère de notre nom est 禾. Il y a près de deux mille ans, sous les Han orientaux, le lettré Xu Shen l’expliquait dans son dictionnaire, le Shuowen Jiezi :'
        } },
        { quote: {
          text: '禾，嘉穀也。二月始生，八月而孰，得時之中，故謂之禾。',
          gloss: {
            zh: '禾，是好谷子。二月发芽，八月成熟，正得了四时的中和，所以叫「禾」。',
            en: '禾 is the good grain. It sprouts in the second month and ripens in the eighth. It receives the balance of the seasons, and so it is called 禾.',
            nl: '禾 is het goede graan. Het ontkiemt in de tweede maand en rijpt in de achtste. Het krijgt het evenwicht van de seizoenen mee, en daarom heet het 禾.',
            fr: '禾 est le bon grain. Il germe au deuxième mois et mûrit au huitième. Il reçoit l’équilibre des saisons, et c’est pourquoi on l’appelle 禾.'
          },
          src: {
            zh: '《说文解字》卷七 · 禾部 · 东汉 许慎',
            en: 'Shuowen Jiezi, book 7, section 禾 · Xu Shen, Eastern Han dynasty',
            nl: 'Shuowen Jiezi, boek 7, afdeling 禾 · Xu Shen, Oostelijke Han-dynastie',
            fr: 'Shuowen Jiezi, livre 7, section 禾 · Xu Shen, dynastie des Han orientaux'
          }
        } },
        { p: {
          zh: '许慎说的「禾」，是谷子，脱了壳就是小米。可是这个字，很早就不只指谷子了。《诗经》比许慎还早好几百年，里面有一首讲一年农事的诗，写到秋收：',
          en: 'The 禾 that Xu Shen describes is foxtail millet. But the word had long meant more than that one grain. The Book of Songs is several centuries older than his dictionary; one of its poems follows the farming year, and this is its harvest:',
          nl: 'De 禾 die Xu Shen beschrijft, is trosgierst. Maar het woord betekende al lang meer dan dat ene graan. Het Boek der Liederen is enkele eeuwen ouder dan zijn woordenboek; een van de gedichten volgt het boerenjaar, en dit is de oogst:',
          fr: 'Le 禾 que décrit Xu Shen, c’est le millet des oiseaux. Mais le mot désignait depuis longtemps bien plus que cette seule céréale. Le Livre des Odes est de plusieurs siècles l’aîné de son dictionnaire ; l’un de ses poèmes suit l’année des paysans, et voici la moisson :'
        } },
        { quote: {
          text: '九月築場圃，十月納禾稼。\n黍稷重穋，禾麻菽麥。',
          gloss: {
            zh: '九月，把菜圃夯成打谷场；十月，把庄稼收进来：黍和稷，晚熟的和早熟的，禾、麻、豆、麦。',
            en: 'In the ninth month we pound the garden into a threshing floor; in the tenth we bring the harvest in: the two millets, the late grain and the early, 禾, hemp, beans and wheat.',
            nl: 'In de negende maand stampen we de moestuin aan tot dorsvloer; in de tiende halen we de oogst binnen: de twee gierstsoorten, het late graan en het vroege, 禾, hennep, bonen en tarwe.',
            fr: 'Au neuvième mois, on dame le potager pour en faire une aire de battage ; au dixième, on rentre la récolte : les deux millets, le grain tardif et le hâtif, 禾, le chanvre, les haricots et le blé.'
          },
          src: {
            zh: '《诗经》国风 · 豳风 · 七月',
            en: 'Book of Songs (Shijing), Airs of Bin, “The Seventh Month”',
            nl: 'Boek der Liederen (Shijing), Liederen van Bin, ‘De zevende maand’',
            fr: 'Livre des Odes (Shijing), Airs de Bin, « Le septième mois »'
          }
        } },
        { p: {
          zh: '「禾稼」，是从地里收回来的庄稼。南宋的朱熹给这句诗作注，说「禾」是谷物连着秸秆的总名。可是接着往下数，「禾」和「麥」是分开数的。唐代的孔颖达注到这里，写得明白：麻、豆、麦，「無禾稱」，不算禾。',
          en: 'In the first line, 禾稼 is the crop brought in from the fields. Zhu Xi, the Song-dynasty scholar, glossed 禾 here as the general name for grain together with its straw. Yet in the list that follows, 禾 and 麥 (wheat) are counted separately, and the Tang commentator Kong Yingda says it plainly: hemp, beans and wheat “are not called 禾”.',
          nl: 'In de eerste regel is 禾稼 de oogst die van het veld wordt binnengehaald. Zhu Xi, geleerde uit de Song-dynastie, legde 禾 hier uit als de algemene naam voor graan mét zijn stro. Maar in de opsomming die volgt, worden 禾 en 麥 (tarwe) apart geteld, en de Tang-commentator Kong Yingda zegt het met zoveel woorden: hennep, bonen en tarwe ‘heten geen 禾’.',
          fr: 'Au premier vers, 禾稼, c’est la récolte que l’on rentre des champs. Zhu Xi, lettré des Song, y voit le nom général des céréales avec leur paille. Mais dans l’énumération qui suit, 禾 et 麥 (le blé) sont comptés à part, et le commentateur Kong Yingda, sous les Tang, le dit sans détour : le chanvre, les haricots et le blé « ne portent pas le nom de 禾 ».'
        } },
        { p: {
          zh: '到了今天的植物学，谷子、水稻、小麦归进了同一科，这一科就叫「禾本科」。我们的面，用的是小麦。这个网站首页上的那一株，画的就是麦穗。',
          en: 'Only modern botany puts foxtail millet, rice and wheat into one family, the grasses, which Chinese calls the 禾 family (禾本科). Our noodles are made from wheat. That is why the drawing on our home page shows an ear of wheat.',
          nl: 'Pas de moderne plantkunde zet trosgierst, rijst en tarwe in één familie, de grassen; in het Chinees heet die de 禾-familie (禾本科). Onze noedels zijn van tarwe. Daarom is de plant op de startpagina van deze site een tarweaar.',
          fr: 'Il faut attendre la botanique moderne pour que le millet des oiseaux, le riz et le blé soient rangés dans une même famille, les graminées, que le chinois appelle la famille du 禾 (禾本科). Nos nouilles sont faites de blé. Voilà pourquoi la plante dessinée sur notre page d’accueil est un épi de blé.'
        } },
        { p: {
          zh: '再看这个字的样子。在古老的甲骨文里，它画的是一整株庄稼：上面是穗和叶，下面是茎和根，穗是垂着的。清代的段玉裁给许慎的这一条作注，引了一句更早的话：',
          en: 'Now the shape of the character. In the ancient oracle-bone script it is a drawing of one whole plant: ear and leaves above, stalk and root below, with the ear hanging down. Under the Qing dynasty, the scholar Duan Yucai wrote a commentary on Xu Shen’s entry, and quoted a much older line:',
          nl: 'Nu de vorm van het teken. In het oeroude orakelbotschrift is het een tekening van één hele plant: aar en bladeren boven, halm en wortel onder, en de aar hangt naar beneden. Onder de Qing-dynastie schreef de geleerde Duan Yucai een commentaar bij het lemma van Xu Shen, en haalde daarin een veel oudere zin aan:',
          fr: 'Voyons maintenant la forme du caractère. Dans la très ancienne écriture des os oraculaires, c’est le dessin d’une plante entière : l’épi et les feuilles en haut, la tige et la racine en bas, l’épi retombant. Sous les Qing, le lettré Duan Yucai a commenté l’entrée de Xu Shen, en citant une phrase bien plus ancienne :'
        } },
        { quote: {
          text: '禾穗垂而向根。君子不忘本也。',
          gloss: {
            zh: '禾的穗垂下来，朝着自己的根。君子不忘本。',
            en: 'The ear of grain hangs down, towards its root. A person of character does not forget where they come from.',
            nl: 'De aar van het graan hangt naar beneden, naar haar wortel toe. Een mens van karakter vergeet niet waar hij vandaan komt.',
            fr: 'L’épi retombe, tourné vers sa racine. L’homme de bien n’oublie pas d’où il vient.'
          },
          src: {
            zh: '东汉 高诱注《淮南子》 · 见 清 段玉裁《说文解字注》「禾」条',
            en: 'Gao You’s note on the Huainanzi (Eastern Han), as quoted by Duan Yucai, Shuowen Jiezi Zhu (Qing), entry 禾',
            nl: 'Noot van Gao You bij de Huainanzi (Oostelijke Han), aangehaald door Duan Yucai, Shuowen Jiezi Zhu (Qing), lemma 禾',
            fr: 'Note de Gao You sur le Huainanzi (Han orientaux), citée par Duan Yucai, Shuowen Jiezi Zhu (Qing), entrée 禾'
          }
        } },
        { facts: [
          { b: '禾', i: 'hé', t: { zh: '田里的庄稼', en: 'grain in the field', nl: 'graan op het veld', fr: 'la céréale sur pied' } },
          { b: '临', i: 'lín', t: { zh: '来到，靠近', en: 'to arrive, to be near', nl: 'aankomen, dichtbij zijn', fr: 'arriver, être tout près' } },
          { b: '阁', i: 'gé', t: { zh: '有楼的小屋', en: 'a small house with an upper floor', nl: 'een klein huis met een verdieping', fr: 'une petite maison à étage' } }
        ] },
        { p: {
          zh: '「禾」和「何」同音，「临」和「林」同音。何、林，是我们两个人的姓。「阁」，就是这家店。',
          en: '禾 sounds exactly like 何 (Hé), and 临 like 林 (Lín): our two family names, He and Lin. 阁, the house, is this shop.',
          nl: '禾 klinkt precies als 何 (Hé), en 临 als 林 (Lín). He en Lin zijn onze twee familienamen. 阁, het huis, is deze zaak.',
          fr: '禾 se prononce exactement comme 何 (Hé), et 临 comme 林 (Lín). He et Lin sont nos deux noms de famille. 阁, la maison, c’est ce restaurant.'
        } }
      ]
    },
    {
      id: 'lanzhou', sign: '兰', pic: 'img/story/bowl.jpg',
      no: { zh: '二 · 来处', en: '02 · Where it comes from', nl: '02 · Waar het vandaan komt', fr: '02 · L’origine' },
      alt: { zh: '木桌上一碗冒着热气的牛肉面', en: 'A steaming bowl of beef noodles on a wooden table', nl: 'Een dampende kom rundvleesnoedels op een houten tafel', fr: 'Un bol fumant de nouilles au bœuf sur une table en bois' },
      title: { zh: '这碗面，\n来自黄河边的兰州。', en: 'This bowl comes from Lanzhou, on the Yellow River.', nl: 'Deze noedels komen uit Lanzhou, aan de Gele Rivier.', fr: 'Ce bol vient de Lanzhou, au bord du fleuve Jaune.' },
      body: [
        { p: {
          zh: '先说一只碗。2002 年，在青海民和的喇家遗址，考古学家在一间房子的地面上，发现一只倒扣着的红陶碗。揭开来，碗里是一团面条，卷曲着缠在一起。距今约四千年：这是目前所知最早的面条。',
          en: 'First, one bowl. In 2002, at the Lajia site in Minhe, Qinghai, archaeologists found a red pottery bowl lying upside down on the floor of a house. When they lifted it, there was a coil of noodles inside. They are about four thousand years old: the oldest noodles known so far.',
          nl: 'Eerst één kom. In 2002 vonden archeologen op de site van Lajia, in Minhe (Qinghai), een rode aardewerken kom die omgekeerd op de vloer van een huis lag. Toen ze hem optilden, zat er een kluwen noedels in. Ze zijn ongeveer vierduizend jaar oud: de oudste noedels die we tot nu toe kennen.',
          fr: 'D’abord, un bol. En 2002, sur le site de Lajia, à Minhe (Qinghai), des archéologues ont trouvé un bol de terre cuite rouge retourné sur le sol d’une maison. En le soulevant, ils ont découvert à l’intérieur un écheveau de nouilles. Il a environ quatre mille ans : ce sont les plus anciennes nouilles connues à ce jour.'
        } },
        { p: {
          zh: '做面的不是小麦，是粟和黍。粟，就是许慎说的「禾」。至于它是怎么做成一根根面的，学者到今天还在讨论。',
          en: 'They were not made from wheat but from two millets, foxtail and broomcorn. Foxtail millet is Xu Shen’s 禾. How that dough was turned into strands is something scholars still debate.',
          nl: 'Ze waren niet van tarwe gemaakt, maar van twee soorten gierst: trosgierst en pluimgierst. Trosgierst is de 禾 van Xu Shen. Hoe van dat deeg slierten werden gemaakt, daarover discussiëren de geleerden nog altijd.',
          fr: 'Elles n’étaient pas faites de blé, mais de deux millets : le millet des oiseaux et le millet commun. Le millet des oiseaux, c’est le 禾 de Xu Shen. Comment cette pâte a été façonnée en brins, les chercheurs en discutent encore aujourd’hui.'
        } },
        { p: {
          zh: '那碗面和今天这碗面之间，隔着四千年，粮食也换了：那时是粟和黍，现在是小麦。连着它们的，是一条河。喇家在黄河上游的岸边；同一条河往下流，从兰州城中间穿过。兰州牛肉面的手艺，列在中国国家级非物质文化遗产名录里；名录的条目，这样写这座城：',
          en: 'Four thousand years lie between that bowl and the one we serve, and the grain has changed: millet then, wheat now. What joins them is a river. Lajia lies on the bank of the upper Yellow River; the same river flows on, straight through the city of Lanzhou. The craft of Lanzhou beef noodles is on China’s national list of intangible cultural heritage, and this is how the entry on that list describes the city:',
          nl: 'Tussen die kom en de kom van vandaag liggen vierduizend jaar, en het graan is veranderd: toen gierst, nu tarwe. Wat ze verbindt, is een rivier. Lajia ligt aan de oever van de bovenloop van de Gele Rivier; dezelfde rivier stroomt verder, dwars door de stad Lanzhou. Het ambacht van de Lanzhou-rundvleesnoedels staat op de Chinese nationale lijst van immaterieel cultureel erfgoed, en zo beschrijft de fiche op die lijst de stad:',
          fr: 'Quatre mille ans séparent ce bol de celui d’aujourd’hui, et la céréale a changé : du millet alors, du blé maintenant. Ce qui les relie, c’est un fleuve. Lajia se trouve sur la rive du cours supérieur du fleuve Jaune ; le même fleuve continue sa route et traverse la ville de Lanzhou. Le savoir-faire des nouilles au bœuf de Lanzhou figure sur la liste nationale chinoise du patrimoine culturel immatériel, et voici comment la notice de cette liste décrit la ville :'
        } },
        { quote: {
          text: '兰州是黄河唯一穿城而过的省会城市，南岸是农耕文化，北岸是游牧文化。',
          gloss: {
            en: 'Lanzhou is the only provincial capital that the Yellow River runs straight through. On the south bank is the culture of farming, on the north bank the culture of herding.',
            nl: 'Lanzhou is de enige provinciehoofdstad waar de Gele Rivier dwars doorheen stroomt. Op de zuidoever ligt de cultuur van de akkerbouwers, op de noordoever die van de veehoeders.',
            fr: 'Lanzhou est la seule capitale provinciale que le fleuve Jaune traverse de part en part. Sur la rive sud, la civilisation des cultivateurs ; sur la rive nord, celle des éleveurs.'
          },
          src: {
            zh: '中国非物质文化遗产网 · 兰州牛肉面制作技艺',
            en: 'China Intangible Cultural Heritage Network · entry on the craft of Lanzhou beef noodles',
            nl: 'China Intangible Cultural Heritage Network · fiche over het ambacht van de Lanzhou-rundvleesnoedels',
            fr: 'China Intangible Cultural Heritage Network · notice sur le savoir-faire des nouilles au bœuf de Lanzhou'
          }
        } },
        { p: {
          zh: '同一个条目里说，黄土高原的小麦，和甘南、青海的牛肉，是这碗面最好的原料。种地的和放牧的，在这里进了同一只碗。',
          en: 'The same entry names the best ingredients for this bowl: wheat from the Loess Plateau, and beef from Gannan and Qinghai. Farmers and herders meet here in one bowl.',
          nl: 'Dezelfde fiche noemt de beste ingrediënten voor deze noedels: tarwe van het Lössplateau, en rundvlees uit Gannan en Qinghai. Boeren en herders komen hier samen in één kom.',
          fr: 'La même notice cite les meilleurs produits pour ce bol : le blé du plateau de Lœss, et le bœuf du Gannan et du Qinghai. Cultivateurs et éleveurs se retrouvent ici dans un même bol.'
        } },
        { p: {
          zh: '这门手艺有一百多年了。条目里又写：据近代地方志的记载，它由回族师傅马保子始创。1915 年，他挑着担子，沿街卖现煮的「热锅子面」；1919 年，他在兰州的东城壕开了第一家面馆。',
          en: 'The craft is more than a hundred years old. The entry adds that, according to local chronicles of the modern era, it was started by Ma Baozi, a Hui cook. In 1915 he walked the streets with a carrying pole, selling noodles “hot from the pot”, boiled on the spot. In 1919 he opened his first noodle shop, at Dongchenghao in Lanzhou.',
          nl: 'Het ambacht is meer dan honderd jaar oud. De fiche zegt, op gezag van plaatselijke kronieken uit de moderne tijd, dat het begonnen is bij Ma Baozi, een kok van het Hui-volk. In 1915 trok hij met een draagstok door de straten en verkocht hij ‘hete-potnoedels’, ter plekke gekookt. In 1919 opende hij zijn eerste noedelzaak, aan de Dongchenghao in Lanzhou.',
          fr: 'Ce savoir-faire a plus de cent ans. La notice ajoute que, d’après les chroniques locales de l’époque moderne, il a été créé par Ma Baozi, un cuisinier hui. En 1915, il parcourait les rues, une palanche sur l’épaule, et vendait des « nouilles de la marmite chaude », cuites sur place. En 1919, il a ouvert sa première échoppe, à Dongchenghao, à Lanzhou.'
        } },
        { p: {
          zh: '1925 年，他的儿子马杰三接手。马杰三在一个「清」字上下功夫：汤要清。他把手艺一点点改好，换来了一句夸奖：',
          en: 'In 1925 his son Ma Jiesan took over. He put his effort into one word, “clear”: the broth had to be clear. He kept improving the craft, until it earned this praise:',
          nl: 'In 1925 nam zijn zoon Ma Jiesan de zaak over. Hij legde zich toe op één woord, ‘helder’: de bouillon moest helder zijn. Hij bleef het ambacht verbeteren, tot het deze lof kreeg:',
          fr: 'En 1925, son fils Ma Jiesan a pris la suite. Il s’est attaché à un seul mot, « clair » : le bouillon devait être clair. Il n’a cessé de perfectionner ce savoir-faire, qui a fini par recevoir cet éloge :'
        } },
        { quote: {
          text: '闻香下马，知味停车。',
          gloss: {
            zh: '闻到香味，骑马的下马；知道这个味道，赶车的停车。',
            en: 'At the smell of it, riders get down from their horses. Those who know the taste stop their carts.',
            nl: 'Wie het ruikt, stijgt van zijn paard. Wie de smaak kent, houdt halt met zijn wagen.',
            fr: 'À son parfum, on descend de cheval. Qui en connaît le goût arrête sa voiture.'
          },
          src: {
            zh: '中国非物质文化遗产网 · 兰州牛肉面制作技艺（条目所记的美誉）',
            en: 'China Intangible Cultural Heritage Network · entry on the craft of Lanzhou beef noodles, which records this praise',
            nl: 'China Intangible Cultural Heritage Network · fiche over het ambacht van de Lanzhou-rundvleesnoedels, die deze lof optekent',
            fr: 'China Intangible Cultural Heritage Network · notice sur le savoir-faire des nouilles au bœuf de Lanzhou, qui rapporte cet éloge'
          }
        } },
        { p: {
          zh: '到今天，这门手艺传了六代。2021 年，它列入国家级非物质文化遗产名录。光兰州一座城，就有一千三百多家牛肉面馆。',
          en: 'Today the craft is in its sixth generation. It was added to the national heritage list in 2021. Lanzhou alone has more than 1,300 beef noodle shops.',
          nl: 'Vandaag is het ambacht aan zijn zesde generatie toe. In 2021 kwam het op de nationale erfgoedlijst. Lanzhou alleen al telt meer dan 1300 zaken met rundvleesnoedels.',
          fr: 'Aujourd’hui, ce savoir-faire en est à sa sixième génération. Il a été inscrit sur la liste nationale du patrimoine en 2021. Lanzhou compte à elle seule plus de 1 300 échoppes de nouilles au bœuf.'
        } }
      ]
    },
    {
      id: 'five', sign: '色', pic: 'img/story/five-dishes.jpg',
      no: { zh: '三 · 规矩', en: '03 · The rule', nl: '03 · De regel', fr: '03 · La règle' },
      alt: { zh: '木桌上五个小碟：清汤、白萝卜片、辣椒油、香菜和面条', en: 'Five small dishes on a wooden table: clear broth, slices of white radish, chilli oil, chopped herbs and noodles', nl: 'Vijf schaaltjes op een houten tafel: heldere bouillon, plakjes witte rammenas, chili-olie, gehakte kruiden en noedels', fr: 'Cinq coupelles sur une table en bois : bouillon clair, tranches de radis blanc, huile pimentée, herbes ciselées et nouilles' },
      title: { zh: '一碗面，\n要有五种颜色。', en: 'A proper bowl has five colours.', nl: 'Een echte kom noedels heeft vijf kleuren.', fr: 'Un vrai bol a cinq couleurs.' },
      // the five words stand beside the five dishes of the picture: y = the middle of each dish, in percent of the picture's height
      labels: [
        { y: 13.7, t: { zh: '汤', en: 'the broth', nl: 'de bouillon', fr: 'le bouillon' } },
        { y: 31.9, t: { zh: '萝卜', en: 'the radish', nl: 'de rammenas', fr: 'le radis' } },
        { y: 50, t: { zh: '辣椒油', en: 'the chilli oil', nl: 'de chili-olie', fr: 'l’huile pimentée' } },
        { y: 68.1, t: { zh: '香菜、蒜苗', en: 'the herbs', nl: 'de kruiden', fr: 'les herbes' } },
        { y: 86.3, t: { zh: '面', en: 'the noodles', nl: 'de noedels', fr: 'les nouilles' } }
      ],
      body: [
        { p: {
          zh: '汤要清，萝卜要白，辣椒油要红，香菜蒜苗要绿，面要黄亮。一清、二白、三红、四绿、五黄：非遗名录的条目，把这十个字写作这碗面的「汤面特点」。',
          en: 'Clear broth, white radish, red chilli oil, green coriander and garlic shoots, golden noodles. One clear, two white, three red, four green, five yellow: the heritage entry gives these as the hallmarks of the bowl.',
          nl: 'Heldere bouillon, witte rammenas, rode chili-olie, groene koriander en knoflookscheuten, goudgele noedels. Eén helder, twee wit, drie rood, vier groen, vijf geel: zo somt de erfgoedfiche de kenmerken van het gerecht op.',
          fr: 'Bouillon clair, radis blanc, huile pimentée rouge, coriandre et pousses d’ail vertes, nouilles dorées. Un clair, deux blanc, trois rouge, quatre vert, cinq jaune : c’est ainsi que la notice du patrimoine résume ce qui distingue ce bol.'
        } },
        { p: {
          zh: '同一段里还有一句话，说的是做这碗面的要领：',
          en: 'The same passage has one more line, on what matters most in making it:',
          nl: 'In dezelfde passage staat nog één zin, over waar het bij het maken op aankomt:',
          fr: 'Le même passage contient encore une phrase, sur ce qui compte le plus dans sa préparation :'
        } },
        { quote: {
          text: '汤清者亮，肉烂者香，面细者长。',
          gloss: {
            zh: '汤清，才亮；肉烂，才香；面细，才长。',
            en: 'Broth that is clear shines. Meat that is tender is fragrant. Noodles that are fine run long.',
            nl: 'Heldere bouillon glanst. Mals vlees geurt. Fijne noedels zijn lang.',
            fr: 'Un bouillon clair brille. Une viande fondante embaume. Une nouille fine est longue.'
          },
          src: {
            zh: '中国非物质文化遗产网 · 兰州牛肉面制作技艺',
            en: 'China Intangible Cultural Heritage Network · entry on the craft of Lanzhou beef noodles',
            nl: 'China Intangible Cultural Heritage Network · fiche over het ambacht van de Lanzhou-rundvleesnoedels',
            fr: 'China Intangible Cultural Heritage Network · notice sur le savoir-faire des nouilles au bœuf de Lanzhou'
          }
        } },
        { p: {
          zh: '所以一碗面端上来，看的就是这五种颜色。',
          en: 'So when a bowl arrives, these five colours are what you look for.',
          nl: 'Staat er een kom voor je, dan kijk je dus naar deze vijf kleuren.',
          fr: 'Quand un bol arrive, ce sont donc ces cinq couleurs que l’on regarde.'
        } }
      ]
    },
    {
      id: 'noodle', sign: '面', pic: 'img/story/dough.jpg',
      no: { zh: '四 · 面', en: '04 · The noodles', nl: '04 · De noedels', fr: '04 · Les nouilles' },
      alt: { zh: '木桌上一团盖着布的面团', en: 'A ball of dough resting under a cloth on a wooden table', nl: 'Een bol deeg die onder een doek rust op een houten tafel', fr: 'Une boule de pâte qui repose sous un linge sur une table en bois' },
      title: { zh: '一团面，\n拉成一碗面。', en: 'One piece of dough, pulled into one bowl.', nl: 'Eén stuk deeg, getrokken tot één kom noedels.', fr: 'Un pâton, étiré pour un seul bol.' },
      body: [
        { p: {
          zh: '非遗名录的条目里写，面的制作分五步：选料、和面、饧面、溜条、拉面。',
          en: 'The heritage entry describes the making of the noodles in five steps.',
          nl: 'De erfgoedfiche beschrijft het maken van de noedels in vijf stappen.',
          fr: 'La notice du patrimoine décrit la fabrication des nouilles en cinq étapes.'
        } },
        { steps: [
          { b: '选料', t: { zh: '挑面粉。', en: 'Xuanliao: choosing the flour.', nl: 'Xuanliao: de bloem kiezen.', fr: 'Xuanliao : choisir la farine.' } },
          { b: '和面', t: { zh: '面粉加水，揉成面团。', en: 'Huomian: flour and water, kneaded into dough.', nl: 'Huomian: bloem en water, gekneed tot deeg.', fr: 'Huomian : farine et eau, pétries en une pâte.' } },
          { b: '饧面', t: { zh: '盖上布，让面团歇着。我们饧半个小时左右。', en: 'Xingmian: the dough rests under a cloth. Ours rests for about half an hour.', nl: 'Xingmian: het deeg rust onder een doek. Het onze rust ongeveer een half uur.', fr: 'Xingmian : la pâte repose sous un linge. La nôtre repose environ une demi-heure.' } },
          { b: '溜条', t: { zh: '握住面的两头，在案板上摔打、拉长、对折，反复多次，把面里的筋理顺。然后搓成长条，分成一个个面剂。', en: 'Liutiao: holding both ends, the cook slaps the dough on the board, stretches it and folds it, again and again, until its fibres all run one way. Then it is rolled into a rope and divided into portions.', nl: 'Liutiao: de kok neemt het deeg aan beide uiteinden vast, slaat het op de werktafel, rekt het uit en vouwt het dubbel, keer op keer, tot alle draden in één richting lopen. Daarna wordt het tot een streng gerold en in porties verdeeld.', fr: 'Liutiao : on tient la pâte par les deux bouts, on la bat sur le plan de travail, on l’étire et on la replie, encore et encore, jusqu’à ce que ses fibres aillent toutes dans le même sens. Puis on la roule en boudin et on la divise en pâtons.' } },
          { b: '拉面', t: { zh: '一个面剂，拉出来就是一碗面。', en: 'Lamian: one portion, pulled by hand, is one bowl of noodles.', nl: 'Lamian: één portie, met de hand getrokken, is één kom noedels.', fr: 'Lamian : un pâton, étiré à la main, donne un bol de nouilles.' } }
        ] },
        { strip: [
          { src: 'img/story/flour-400.jpg', t: { zh: '面粉', en: 'Flour', nl: 'Bloem', fr: 'Farine' } },
          { src: 'img/story/dough-pieces-400.jpg', t: { zh: '面剂', en: 'Portions', nl: 'Porties', fr: 'Pâtons' } },
          { src: 'img/story/one-strand-400.jpg', pos: '50% 50%', t: { zh: '一根面', en: 'One strand', nl: 'Eén sliert', fr: 'Une nouille' } },
          { src: 'img/story/raw-noodles-400.jpg', pos: '50% 50%', t: { zh: '一碗的量', en: 'One bowl’s worth', nl: 'Genoeg voor één kom', fr: 'De quoi faire un bol' } }
        ] },
        { p: {
          zh: '我们现点现拉：你点了，我们才拉。面型，条目里一共列了八种；我们做其中四种，点的时候告诉我们你要哪一种。',
          en: 'We pull to order: your noodles are pulled only once you have ordered. The entry lists eight shapes; we make four of them. Tell us which one you would like.',
          nl: 'Wij trekken de noedels op bestelling: ze worden pas getrokken als je besteld hebt. De fiche telt acht vormen; wij maken er vier. Zeg ons welke je wilt.',
          fr: 'Nous étirons à la commande : vos nouilles ne sont étirées qu’une fois la commande passée. La notice compte huit formes ; nous en faisons quatre. Dites-nous laquelle vous préférez.'
        } },
        { facts: [
          { b: '二细', i: 'èrxì', t: { zh: '圆的，粗一点', en: 'round, thicker', nl: 'rond, dikker', fr: 'rondes, plus épaisses' } },
          { b: '三细', i: 'sānxì', t: { zh: '圆的，细一点', en: 'round, thinner', nl: 'rond, dunner', fr: 'rondes, plus fines' } },
          { b: '韭叶', i: 'jiǔyè', t: { zh: '扁的，窄', en: 'flat, narrow', nl: 'plat, smal', fr: 'plates, étroites' } },
          { b: '宽', i: 'kuān', t: { zh: '扁的，宽', en: 'flat, wide', nl: 'plat, breed', fr: 'plates, larges' } }
        ] },
        { p: {
          zh: '「韭叶」，是说面像韭菜叶那样又扁又窄。这个比法很老：一千四百多年前，北魏的贾思勰在《齐民要术》里写一种叫「水引」的面，用的就是这个比法。',
          en: 'Jiuye means “chive leaf”: a noodle as flat and narrow as a leaf of Chinese chives. The comparison is very old. More than 1,400 years ago, under the Northern Wei dynasty, Jia Sixie described a noodle called shuiyin in his book Qimin Yaoshu, and used the same image.',
          nl: 'Jiuye betekent ‘bieslookblad’: een noedel zo plat en smal als een blad van Chinese bieslook. Die vergelijking is heel oud. Meer dan 1400 jaar geleden, onder de Noordelijke Wei-dynastie, beschreef Jia Sixie in zijn boek Qimin Yaoshu een noedel die shuiyin heette, met hetzelfde beeld.',
          fr: 'Jiuye veut dire « feuille de ciboulette » : une nouille aussi plate et étroite qu’une feuille de ciboulette chinoise. La comparaison est très ancienne. Il y a plus de 1 400 ans, sous les Wei du Nord, Jia Sixie décrivait dans son livre, le Qimin Yaoshu, une nouille appelée shuiyin, avec la même image.'
        } },
        { quote: {
          text: '水引：挼如箸大，一尺一斷，盤中盛水浸，宜以手臨鐺上，挼令薄如韭葉，逐沸煮。',
          gloss: {
            zh: '水引：搓到筷子那么粗，一尺一段，放在盘里用水浸着；站到锅边，用手捋到像韭菜叶一样薄，趁水滚着下锅煮。',
            en: 'Shuiyin: roll the dough to the thickness of a chopstick and cut it into lengths of one foot. Soak them in a dish of water. Then, by hand, over the pot, work each one until it is as thin as a chive leaf, and cook it in the boiling water.',
            nl: 'Shuiyin: rol het deeg zo dik als een eetstokje en snijd het in stukken van één voet. Laat ze weken in een schaal water. Bewerk ze dan met de hand, boven de pot, tot ze zo dun zijn als een bieslookblad, en kook ze in het borrelende water.',
            fr: 'Shuiyin : rouler la pâte à la grosseur des baguettes avec lesquelles on mange et la couper en tronçons d’un pied. Les faire tremper dans un plat d’eau. Puis, à la main, au-dessus de la marmite, les travailler jusqu’à ce qu’ils soient aussi fins qu’une feuille de ciboulette, et les cuire dans l’eau bouillante.'
          },
          src: {
            zh: '《齐民要术》卷九 · 饼法 · 北魏 贾思勰',
            en: 'Qimin Yaoshu, book 9, “Doughs” · Jia Sixie, Northern Wei dynasty',
            nl: 'Qimin Yaoshu, boek 9, ‘Deegwaren’ · Jia Sixie, Noordelijke Wei-dynastie',
            fr: 'Qimin Yaoshu, livre 9, « Pâtes » · Jia Sixie, dynastie des Wei du Nord'
          }
        } },
        { p: {
          zh: '那时候的面，是浸在水里、用手捋薄的。到了明代，宋诩在一本讲饮食的书里，记下了用两只手扯出来的面。原文写作「撦麫」，就是「扯面」：',
          en: 'Those noodles were soaked in water and worked thin by hand. Under the Ming dynasty, Song Xu described, in a book on food, a noodle pulled out with both hands. The text calls it 撦麫, chemian: “pulled noodles”.',
          nl: 'Die noedels werden in water geweekt en met de hand dun gemaakt. Onder de Ming-dynastie beschreef Song Xu, in een boek over eten, een noedel die met twee handen wordt uitgetrokken. In de tekst staat 撦麫, chemian: ‘getrokken noedels’.',
          fr: 'Ces nouilles-là étaient trempées dans l’eau et amincies à la main. Sous les Ming, Song Xu a décrit, dans un livre sur la cuisine, une nouille que l’on étire à deux mains. Le texte dit 撦麫, chemian : « nouilles étirées ».'
        } },
        { quote: {
          text: '漸以兩手撦長，纒絡於直指、将指、無名指間，為細條。先作沸湯，隨撦隨煑。',
          gloss: {
            zh: '两只手把面一点点扯长，绕在三根手指之间，成了细条。水先烧开，一边扯，一边下锅煮。',
            en: 'Pull it longer little by little with both hands, looping it between three fingers, until it becomes fine strands. Have the water boiling first: boil as you pull.',
            nl: 'Trek het deeg met beide handen stukje bij beetje langer en wind het tussen drie vingers, tot het fijne slierten worden. Zorg dat het water al kookt: kook terwijl je trekt.',
            fr: 'Étirer la pâte peu à peu des deux mains, en l’enroulant entre trois doigts, jusqu’à obtenir des brins fins. Avoir d’abord de l’eau bouillante : cuire à mesure que l’on étire.'
          },
          src: {
            zh: '《竹屿山房杂部》卷二 · 养生部 · 面食制 · 明 宋诩（原文没有标点，标点是我们加的）',
            en: 'Zhuyu Shanfang Zabu, book 2, “Nourishing life: doughs” · Song Xu, Ming dynasty (the original has no punctuation; the punctuation is ours)',
            nl: 'Zhuyu Shanfang Zabu, boek 2, ‘Het leven voeden: deegwaren’ · Song Xu, Ming-dynastie (het origineel heeft geen leestekens; de leestekens zijn van ons)',
            fr: 'Zhuyu Shanfang Zabu, livre 2, « Nourrir la vie : pâtes » · Song Xu, dynastie des Ming (l’original est sans ponctuation ; la ponctuation est de nous)'
          }
        } },
        { p: {
          zh: '「随扯随煮」。几百年后，我们管这个叫「现点现拉」。从那时候到现在，都是一双手，一团面。',
          en: '“Boil as you pull.” A few hundred years later, we call it pulling to order. Then as now: two hands and a piece of dough.',
          nl: '‘Kook terwijl je trekt.’ Een paar honderd jaar later noemen wij dat: trekken op bestelling. Toen en nu: twee handen en een stuk deeg.',
          fr: '« Cuire à mesure que l’on étire. » Quelques siècles plus tard, nous appelons cela étirer à la commande. Hier comme aujourd’hui : deux mains et un morceau de pâte.'
        } }
      ]
    },
    {
      id: 'broth', sign: '汤', pic: 'img/story/clear-broth.jpg',
      no: { zh: '五 · 汤', en: '05 · The broth', nl: '05 · De bouillon', fr: '05 · Le bouillon' },
      alt: { zh: '木桌上一碗冒着热气的清汤', en: 'A steaming bowl of clear broth on a wooden table', nl: 'Een dampende kom heldere bouillon op een houten tafel', fr: 'Un bol fumant de bouillon clair sur une table en bois' },
      title: { zh: '先喝一口汤。', en: 'First, a sip of the broth.', nl: 'Eerst een slok bouillon.', fr: 'D’abord, une gorgée de bouillon.' },
      body: [
        { p: {
          zh: '五色里排第一的，是「清」。马杰三当年下功夫的，也是这个字。条目里，汤是这样熬的：',
          en: 'The first of the five colours is “clear”. It is the same word Ma Jiesan worked on. This is how the entry describes the making of the broth:',
          nl: 'De eerste van de vijf kleuren is ‘helder’. Het is hetzelfde woord waar Ma Jiesan zich op toelegde. Zo beschrijft de fiche hoe de bouillon wordt getrokken:',
          fr: 'La première des cinq couleurs est « clair ». C’est le mot même auquel Ma Jiesan s’est attaché. Voici comment la notice décrit la préparation du bouillon :'
        } },
        { quote: {
          text: '熬煮时放入草果、姜片、花椒、肉豆蔻、丁香、胡椒、白芷等十几种调料，小火炖5—7小时，使牛肉、牛骨的鲜味溶于汤中。',
          gloss: {
            en: 'Into the pot go black cardamom (tsaoko), ginger, Sichuan pepper, nutmeg, cloves, pepper, angelica root and more: over ten seasonings in all. Everything simmers over a low heat for five to seven hours, until the flavour of the beef and the bones has passed into the broth.',
            nl: 'In de pot gaan zwarte kardemom (tsaoko), gember, sichuanpeper, nootmuskaat, kruidnagel, peper, engelwortel en nog meer: ruim tien specerijen in totaal. Vijf tot zeven uur trekt alles op een laag vuur, tot de smaak van het vlees en de beenderen in de bouillon zit.',
            fr: 'On met dans la marmite de la cardamome noire (tsao-ko), du gingembre, du poivre du Sichuan, de la muscade, du clou de girofle, du poivre, de la racine d’angélique et d’autres encore : plus de dix épices en tout. L’ensemble mijote à feu doux pendant cinq à sept heures, jusqu’à ce que la saveur du bœuf et des os soit passée dans le bouillon.'
          },
          src: {
            zh: '中国非物质文化遗产网 · 兰州牛肉面制作技艺',
            en: 'China Intangible Cultural Heritage Network · entry on the craft of Lanzhou beef noodles',
            nl: 'China Intangible Cultural Heritage Network · fiche over het ambacht van de Lanzhou-rundvleesnoedels',
            fr: 'China Intangible Cultural Heritage Network · notice sur le savoir-faire des nouilles au bœuf de Lanzhou'
          }
        } },
        { p: {
          zh: '我们的汤，用牛肉、牛骨和十几种香料，每天慢慢熬六个小时左右。',
          en: 'Our own broth is made with beef, beef bones and more than ten spices, and simmers slowly for about six hours every day.',
          nl: 'Onze eigen bouillon maken we met rundvlees, runderbeenderen en meer dan tien specerijen. Elke dag laten we hem zo’n zes uur zachtjes trekken.',
          fr: 'Notre bouillon à nous est préparé avec du bœuf, des os de bœuf et plus de dix épices, et mijote doucement environ six heures chaque jour.'
        } },
        { p: {
          zh: '据说，马保子的店里有过一个规矩，叫「进店一碗汤」：客人一进门，伙计先端上一碗热牛肉汤，不要钱。客人觉得汤好，才坐下来吃面。',
          en: 'Ma Baozi’s shop is said to have had a rule: “a bowl of broth at the door”. As soon as guests came in, they were handed a bowl of hot beef broth, free of charge. Only if the broth was good did they sit down to eat.',
          nl: 'In de zaak van Ma Baozi gold naar verluidt een regel: ‘een kom bouillon bij de deur’. Wie binnenkwam, kreeg eerst een kom hete runderbouillon, gratis. Alleen als de bouillon goed was, ging de gast zitten om te eten.',
          fr: 'On raconte que l’échoppe de Ma Baozi avait une règle : « un bol de bouillon à l’entrée ». À peine entré, le client recevait un bol de bouillon de bœuf bien chaud, offert. Ce n’est que si le bouillon était bon qu’il s’asseyait pour manger.'
        } },
        { p: {
          zh: '所以面端上来，先别急着把辣油拌开。先喝一口汤。',
          en: 'So when your bowl arrives, do not stir the chilli oil in straight away. Take a sip of the broth first.',
          nl: 'Staat je kom op tafel, roer de chili-olie er dan niet meteen door. Neem eerst een slok bouillon.',
          fr: 'Quand votre bol arrive, ne mélangez donc pas tout de suite l’huile pimentée. Prenez d’abord une gorgée de bouillon.'
        } }
      ]
    },
    {
      id: 'people', sign: '手', pic: 'img/story/chopsticks.jpg', light: true,
      no: { zh: '六 · 手艺', en: '06 · The craft', nl: '06 · Het ambacht', fr: '06 · Le métier' },
      alt: { zh: '亚麻布上的一双筷子', en: 'A pair of chopsticks on linen', nl: 'Een paar eetstokjes op linnen', fr: 'Une paire de baguettes sur du lin' },
      title: { zh: '手艺，\n是用年来算的。', en: 'A craft\nis measured in years.', nl: 'Een ambacht\ntel je in jaren.', fr: 'Un métier\nse compte en années.' },
      body: [
        { p: {
          zh: '两千多年前的《庄子》里，有一个厨子，叫庖丁。他为文惠君解一头牛，下刀的声音，合着舞乐的节拍。文惠君赞叹：手艺竟能到这个地步！庖丁放下刀，回答说：',
          en: 'More than two thousand years ago, the book of Zhuangzi told of a cook called Ding. He was cutting up an ox for Lord Wenhui, and the sound of his knife kept time like the music of a dance. “To think that skill can reach such heights!” said the lord. The cook put down his knife and answered:',
          nl: 'Meer dan tweeduizend jaar geleden vertelde het boek Zhuangzi over een kok die Ding heette. Hij versneed een os voor heer Wenhui, en het geluid van zijn mes hield de maat als de muziek bij een dans. ‘Dat vakmanschap zo ver kan reiken!’ zei heer Wenhui. De kok legde zijn mes neer en antwoordde:',
          fr: 'Il y a plus de deux mille ans, le livre de Zhuangzi racontait l’histoire d’un cuisinier nommé Ding. Il dépeçait un bœuf pour le prince Wenhui, et le bruit de son couteau tombait en mesure, comme la musique d’une danse. « Que la technique puisse aller si loin ! » dit le prince. Le cuisinier posa son couteau et répondit :'
        } },
        { quote: {
          text: '臣之所好者，道也，\n進乎技矣。',
          gloss: {
            zh: '我喜欢的是道，它比手艺更进了一层。',
            en: 'What your servant loves is the Way. It goes further than skill.',
            nl: 'Wat uw dienaar liefheeft, is de Weg. Die gaat verder dan vakmanschap.',
            fr: 'Ce que votre serviteur aime, c’est la Voie. Elle va plus loin que la technique.'
          },
          src: {
            zh: '《庄子》内篇 · 养生主 · 战国',
            en: 'Zhuangzi, chapter 3, “Yangsheng zhu” · Warring States period',
            nl: 'Zhuangzi, hoofdstuk 3, ‘Yangsheng zhu’ · periode van de Strijdende Staten',
            fr: 'Zhuangzi, chapitre 3, « Yangsheng zhu » · époque des Royaumes combattants'
          }
        } },
        { p: {
          zh: '他说，刚学的时候，眼里看见的是一整头牛；三年以后，就不再看见整头的牛了。好厨子一年换一把刀。他这一把用了十九年，解过几千头牛，刀刃还像新磨的一样。',
          en: 'When he began, he said, all he saw was the whole ox; after three years he no longer saw a whole ox. A good cook changes his knife once a year. His own had served nineteen years and cut up several thousand oxen, and its edge was as if fresh from the whetstone.',
          nl: 'In het begin, zei hij, zag hij alleen de hele os; na drie jaar zag hij geen hele os meer. Een goede kok neemt elk jaar een nieuw mes. Het zijne was negentien jaar oud en had duizenden ossen versneden, en het lemmet was nog zo scherp als pas geslepen.',
          fr: 'Au début, dit-il, il ne voyait que le bœuf entier ; après trois ans, il ne voyait plus de bœuf entier. Un bon cuisinier change de couteau chaque année. Le sien servait depuis dix-neuf ans, avait dépecé des milliers de bœufs, et son tranchant semblait tout juste sorti de la meule.'
        } },
        { p: {
          zh: '拉面也是这样的手艺。同一团面，到了熟手的手里，十秒钟左右就是一碗：粗细均匀，一根不断。这是练出来的。',
          en: 'Pulling noodles is a craft of the same kind. In practised hands, one piece of dough becomes a bowl of noodles in about ten seconds: every strand even, not one broken. That only comes with practice.',
          nl: 'Noedels trekken is zo’n ambacht. In geoefende handen wordt één stuk deeg in een tiental seconden een kom noedels: elke sliert even dik, geen enkele gebroken. Dat lukt alleen door te oefenen.',
          fr: 'Étirer des nouilles est un métier de cette sorte. Dans des mains exercées, un pâton devient un bol de nouilles en une dizaine de secondes : des brins réguliers, pas un seul de cassé. Cela ne vient qu’avec la pratique.'
        } },
        { p: {
          zh: '筷子要两根，才成一双。这家店也是两个人：何伟亮，林仁枭。',
          en: 'It takes two chopsticks to make a pair. This shop, too, is two people: Stefano He and Renxiao Lin.',
          nl: 'Voor een paar eetstokjes heb je er twee nodig. Deze zaak is ook van twee mensen: Stefano He en Renxiao Lin.',
          fr: 'Il faut deux baguettes pour faire une paire. Cette maison aussi, ce sont deux personnes : Stefano He et Renxiao Lin.'
        } },
        { p: {
          zh: '这碗面，我们自己爱吃，吃过一次就没有忘掉。在安特卫普找不到，我们就想自己来做，当一门手艺来做。它的根在兰州，所以我们去了兰州，在兴陇学校学：从一团面，学到一锅汤。',
          en: 'We love this bowl ourselves; we ate it once and never forgot it. We could not find it in Antwerp, so we decided to make it, and to treat it as a craft. Its roots are in Lanzhou, so to Lanzhou we went, and learned to make it at the Xinglong school: from a piece of dough to a pot of broth.',
          nl: 'We eten deze noedels zelf graag; we proefden ze één keer en vergaten ze niet meer. In Antwerpen vonden we ze niet, dus besloten we ze zelf te maken, als een ambacht. De wortels liggen in Lanzhou, dus gingen we naar Lanzhou en leerden het vak aan de Xinglong-school: van een stuk deeg tot een pot bouillon.',
          fr: 'Ce bol, nous l’aimons nous-mêmes ; nous y avons goûté une fois et ne l’avons plus oublié. Nous ne le trouvions pas à Anvers, alors nous avons décidé de le faire, comme un métier. Ses racines sont à Lanzhou : nous y sommes donc allés apprendre le métier, à l’école Xinglong, du pâton à la marmite de bouillon.'
        } },
        { p: {
          zh: '庖丁的那把刀，用了十九年。我们这两双手，才刚开头。',
          en: 'The cook’s knife had nineteen years behind it. Our two pairs of hands have only just begun.',
          nl: 'Het mes van de kok had er negentien jaar op zitten. Onze twee paar handen zijn nog maar net begonnen.',
          fr: 'Le couteau du cuisinier avait dix-neuf ans de service. Nos deux paires de mains ne font que commencer.'
        } }
      ]
    },
    {
      id: 'shop', sign: '阁', pic: 'img/story/window-light.jpg', light: true,
      no: { zh: '七 · 阁', en: '07 · The house', nl: '07 · Het huis', fr: '07 · La maison' },
      alt: { zh: '墙上的一格窗光', en: 'Window light on a plaster wall', nl: 'Het licht van een raam op een gepleisterde muur', fr: 'La lumière d’une fenêtre sur un mur enduit' },
      title: { zh: '这条街，\n原是一条河。', en: 'This street\nwas once water.', nl: 'Deze straat\nwas ooit water.', fr: 'Cette rue\nétait jadis de l’eau.' },
      body: [
        { p: {
          zh: '兰州在黄河边上。安特卫普也在一条河边上：斯海尔德河。Suikerrui 这条街，一头是大广场（Grote Markt），一头就是河岸。',
          en: 'Lanzhou lies on the Yellow River. Antwerp lies on a river too: the Scheldt. The Suikerrui runs from the Grote Markt, the main square, straight down to the river.',
          nl: 'Lanzhou ligt aan de Gele Rivier. Antwerpen ligt ook aan een rivier: de Schelde. De Suikerrui loopt van de Grote Markt recht naar de oever.',
          fr: 'Lanzhou est au bord du fleuve Jaune. Anvers est aussi au bord d’un fleuve : l’Escaut. La Suikerrui va de la Grand-Place (Grote Markt) tout droit jusqu’au fleuve.'
        } },
        { p: {
          zh: '「rui」是老城里的水道。这一条，原是安特卫普第一道城墙南边的护城河：水从斯海尔德河进来，流过今天街面的正中，一直到老市政厅的后面。河上有过三座桥。',
          en: 'A “rui” is one of the old town’s waterways. This one was the southern moat of Antwerp’s first city wall: the water came in from the Scheldt, ran down the middle of what is now the street, and on to the back of the old town hall. Three bridges crossed it.',
          nl: 'Een rui is een waterloop in de oude stad. Deze was de zuidelijke vestinggracht van de eerste Antwerpse stadsomwalling: het water kwam van de Schelde, liep door het midden van wat nu de straat is en verder tot achter het oude stadhuis. Er lagen drie bruggen over.',
          fr: '« Rui » désigne un cours d’eau de la vieille ville. Celui-ci était le fossé sud de la première enceinte d’Anvers : l’eau venait de l’Escaut, passait au milieu de ce qui est aujourd’hui la rue et continuait jusque derrière l’ancien hôtel de ville. Trois ponts l’enjambaient.'
        } },
        { quote: {
          lang: 'nl',
          text: 'In 1661 werd de Suikerrui-Zoutrui overwelfd, in 1832 de Boterrui.',
          gloss: {
            zh: '1661 年，Suikerrui 和 Zoutrui 这一段盖上了拱顶；1832 年，Boterrui 那一段也盖上了。',
            en: 'In 1661 the Suikerrui-Zoutrui was vaulted over; in 1832, the Boterrui.',
            fr: 'En 1661, la Suikerrui-Zoutrui fut voûtée ; en 1832, la Boterrui.'
          },
          src: {
            zh: '佛兰德不动产遗产名录 · Suikerrui',
            en: 'Flemish heritage inventory (Inventaris Onroerend Erfgoed) · “Suikerrui”',
            nl: 'Inventaris Onroerend Erfgoed · ‘Suikerrui’',
            fr: 'Inventaire flamand du patrimoine immobilier (Inventaris Onroerend Erfgoed) · « Suikerrui »'
          }
        } },
        { p: {
          zh: '水盖在了底下，名字留在了上面。糖（suiker）、盐（zout）、黄油（boter）：这条街原来分三段，三个名字，都是吃的。「Suikerrui」这个名字，在 1530 到 1543 年之间第一次出现；1893 年起，整条街都用这个名字。',
          en: 'The water went under; the names stayed on top. Suiker, zout, boter (sugar, salt, butter): the street once had three stretches and three names, each one something to eat. The name “Suikerrui” first appears between 1530 and 1543; since 1893 the whole street has carried it.',
          nl: 'Het water ging onder de grond; de namen bleven boven. Suiker, zout, boter: de straat had ooit drie stukken en drie namen, alle drie iets om te eten. De naam ‘Suikerrui’ duikt voor het eerst op tussen 1530 en 1543; sinds 1893 heet de hele straat zo.',
          fr: 'L’eau est passée dessous ; les noms sont restés dessus. Suiker, zout, boter (sucre, sel, beurre) : la rue avait jadis trois tronçons et trois noms, ceux de trois choses qui se mangent. Le nom « Suikerrui » apparaît pour la première fois entre 1530 et 1543 ; depuis 1893, toute la rue le porte.'
        } },
        { p: {
          zh: '盖住的水道今天还在。它的入口「Ruihuis」在 21 号。',
          en: 'The covered waterway is still there. Its entrance, the Ruihuis, is at number 21.',
          nl: 'De overwelfde rui is er nog altijd. De ingang, het Ruihuis, ligt op nummer 21.',
          fr: 'Le cours d’eau voûté est toujours là. Son entrée, le Ruihuis, est au numéro 21.'
        } },
        { p: {
          zh: '我们在 30 号，就在街对面。这栋房子在佛兰德的遗产名录里有自己的一页：1847 年，承包商兼建筑师 Jean Baptiste Winders 为 Smets 先生设计了它，把两栋十六世纪下半叶或十七世纪上半叶的老山墙房子，改成一栋新古典式的住宅。那两栋老房子盖起来的时候，门前的水还没有盖上。',
          en: 'We are at number 30, across the street. The house has a page of its own in the Flemish heritage inventory: in 1847 the contractor and architect Jean Baptiste Winders designed it for a Mr Smets, turning two old gabled houses from the second half of the 16th or the first half of the 17th century into one neoclassical town house. When those two houses were built, the water at their door was still open to the sky.',
          nl: 'Wij zitten op nummer 30, aan de overkant. Het huis heeft een eigen pagina in de Inventaris Onroerend Erfgoed: in 1847 ontwierp aannemer-architect Jean Baptiste Winders het voor de heer Smets, door twee oude diephuizen met topgevel uit de tweede helft van de 16de of de eerste helft van de 17de eeuw om te bouwen tot één neoclassicistisch burgerhuis. Toen die twee huizen gebouwd werden, lag het water voor hun deur nog open.',
          fr: 'Nous sommes au numéro 30, en face. La maison a sa propre page dans l’inventaire flamand du patrimoine : en 1847, l’entrepreneur-architecte Jean Baptiste Winders l’a dessinée pour un M. Smets, en réunissant deux vieilles maisons à pignon de la seconde moitié du XVIe ou de la première moitié du XVIIe siècle en une seule maison bourgeoise néoclassique. Quand ces deux maisons ont été bâties, l’eau devant leur porte était encore à ciel ouvert.'
        } },
        { p: {
          zh: '店名的后两个字：临，是靠近；阁，是有楼的小屋。唐代的王勃写江边的滕王阁，有一句，正好有这两个字：',
          en: 'The last two characters of our name: 临 (lín), to be near; 阁 (gé), a small house with an upper floor. In the Tang dynasty, Wang Bo wrote about the Pavilion of Prince Teng, which stands beside a river. One of his lines happens to hold both characters:',
          nl: 'De laatste twee tekens van onze naam: 临 (lín), dichtbij zijn; 阁 (gé), een klein huis met een verdieping. Onder de Tang-dynastie schreef Wang Bo over het Paviljoen van Prins Teng, dat aan een rivier staat. In een van zijn regels staan toevallig beide tekens:',
          fr: 'Les deux derniers caractères de notre nom : 临 (lín), être tout près ; 阁 (gé), une petite maison à étage. Sous les Tang, Wang Bo a écrit sur le pavillon du prince Teng, qui se dresse au bord d’un fleuve. L’un de ses vers contient justement ces deux caractères :'
        } },
        { quote: {
          text: '飛閣流丹，下臨無地。',
          gloss: {
            zh: '凌空的阁，丹漆鲜亮；往下看，看不到地。',
            en: 'The soaring pavilion glows red; from it one looks down and sees no ground.',
            nl: 'Het hoge paviljoen gloeit rood; wie naar beneden kijkt, ziet geen grond.',
            fr: 'Le pavillon élancé rougeoie ; d’en haut, le regard plonge et ne trouve pas de sol.'
          },
          src: {
            zh: '《滕王阁序》 · 唐 王勃',
            en: 'Preface to the Pavilion of Prince Teng (Tengwang ge xu) · Wang Bo, Tang dynasty',
            nl: 'Voorwoord bij het Paviljoen van Prins Teng (Tengwang ge xu) · Wang Bo, Tang-dynastie',
            fr: 'Préface au pavillon du prince Teng (Tengwang ge xu) · Wang Bo, dynastie des Tang'
          }
        } },
        { p: {
          zh: '我们这一间，没有那么高。它临的，是一条盖起来的河。',
          en: 'Ours is not that tall. What it stands beside is a river with a roof over it.',
          nl: 'Het onze is niet zo hoog. Het staat aan een rivier met een dak erover.',
          fr: 'Le nôtre n’est pas si haut. Ce qu’il borde, c’est une rivière recouverte.'
        } },
        { p: {
          zh: '禾，临，阁。一株庄稼，来到水边，有了一间屋。',
          en: '禾, 临, 阁. A stalk of grain came to the water’s edge and found a house.',
          nl: '禾, 临, 阁. Een halm graan kwam aan het water en vond een huis.',
          fr: '禾, 临, 阁. Un épi est arrivé au bord de l’eau et y a trouvé une maison.'
        } }
      ]
    }
  ],

  // Where every fact comes from. The page lists them under the last chapter.
  sources: [
    { url: 'https://zh.wikisource.org/wiki/說文解字/07', site: 'zh.wikisource.org',
      t: { zh: '许慎《说文解字》卷七，禾部（东汉）。', en: 'Xu Shen, Shuowen Jiezi, book 7, section 禾 (Eastern Han dynasty).', nl: 'Xu Shen, Shuowen Jiezi, boek 7, afdeling 禾 (Oostelijke Han-dynastie).', fr: 'Xu Shen, Shuowen Jiezi, livre 7, section 禾 (dynastie des Han orientaux).' } },
    { url: 'https://www.zdic.net/hans/禾', site: 'zdic.net',
      t: { zh: '段玉裁《说文解字注》「禾」条（清），其中引高诱注《淮南子》。', en: 'Duan Yucai, Shuowen Jiezi Zhu, entry 禾 (Qing dynasty), which quotes Gao You’s note on the Huainanzi.', nl: 'Duan Yucai, Shuowen Jiezi Zhu, lemma 禾 (Qing-dynastie), met de noot van Gao You bij de Huainanzi.', fr: 'Duan Yucai, Shuowen Jiezi Zhu, entrée 禾 (dynastie des Qing), qui cite la note de Gao You sur le Huainanzi.' } },
    { url: 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=禾', site: 'humanum.arts.cuhk.edu.hk',
      t: { zh: '香港中文大学《汉语多功能字库》：「禾」的字形和本义。', en: 'Chinese University of Hong Kong, Multi-function Chinese Character Database: the form and first meaning of 禾.', nl: 'Chinese University of Hong Kong, Multi-function Chinese Character Database: vorm en eerste betekenis van 禾.', fr: 'Université chinoise de Hong Kong, Multi-function Chinese Character Database : forme et sens premier de 禾.' } },
    { url: 'https://zh.wikisource.org/wiki/詩經/七月', site: 'zh.wikisource.org',
      t: { zh: '《诗经》国风 · 豳风《七月》。', en: 'Book of Songs (Shijing), Airs of Bin, “The Seventh Month” (Qiyue); in Chinese.', nl: 'Boek der Liederen (Shijing), Liederen van Bin, ‘De zevende maand’ (Qiyue); in het Chinees.', fr: 'Livre des Odes (Shijing), Airs de Bin, « Le septième mois » (Qiyue) ; en chinois.' } },
    { url: 'https://zh.wikisource.org/wiki/詩經集傳_(維基文庫點校本)/卷之三', site: 'zh.wikisource.org',
      t: { zh: '朱熹《诗集传》卷三，《七月》注（南宋）。', en: 'Zhu Xi, Shi Jizhuan (commentary on the Book of Songs), book 3, on “The Seventh Month” (Southern Song dynasty); in Chinese.', nl: 'Zhu Xi, Shi Jizhuan (commentaar bij het Boek der Liederen), boek 3, bij ‘De zevende maand’ (Zuidelijke Song-dynastie); in het Chinees.', fr: 'Zhu Xi, Shi Jizhuan (commentaire du Livre des Odes), livre 3, sur « Le septième mois » (dynastie des Song du Sud) ; en chinois.' } },
    { url: 'https://zh.wikisource.org/wiki/毛詩正義/卷八', site: 'zh.wikisource.org',
      t: { zh: '孔颖达《毛诗正义》卷八，《七月》疏（唐）。', en: 'Kong Yingda, Maoshi Zhengyi, book 8, sub-commentary on “The Seventh Month” (Tang dynasty); in Chinese.', nl: 'Kong Yingda, Maoshi Zhengyi, boek 8, subcommentaar bij ‘De zevende maand’ (Tang-dynastie); in het Chinees.', fr: 'Kong Yingda, Maoshi Zhengyi, livre 8, sous-commentaire du « Septième mois » (dynastie des Tang) ; en chinois.' } },
    { url: 'https://www.iplant.cn/info/Triticum%20aestivum?t=z', site: 'iplant.cn',
      t: { zh: 'iPlant 植物智 · 植物物种信息系统：小麦、稻、粱（谷子）同属禾本科。', en: 'iPlant, a plant species information system: wheat, rice and foxtail millet all in the family Poaceae (禾本科); in Chinese.', nl: 'iPlant, een informatiesysteem over plantensoorten: tarwe, rijst en trosgierst alle drie in de familie Poaceae (禾本科); in het Chinees.', fr: 'iPlant, système d’information sur les espèces végétales : le blé, le riz et le millet des oiseaux, tous dans la famille des Poacées (禾本科) ; en chinois.' } },
    { url: 'https://doi.org/10.1038/437967a', site: 'nature.com',
      t: { zh: 'Lu H. 等：Millet noodles in Late Neolithic China，《自然》（Nature）第 437 卷，967–968 页，2005 年。', en: 'Lu H. et al., “Millet noodles in Late Neolithic China”, Nature 437, 967–968 (2005).', nl: 'Lu H. e.a., ‘Millet noodles in Late Neolithic China’, Nature 437, 967–968 (2005).', fr: 'Lu H. et al., « Millet noodles in Late Neolithic China », Nature 437, 967–968 (2005).' } },
    { url: 'http://web.archive.org/web/20211126004150/http://kaogu.cssn.cn/zwb/xsdt/xsdt_3347/xsdt_3348/200512/t20051229_3908562.shtml', site: 'kaogu.cssn.cn',
      t: { zh: '叶茂林、吕厚远、杨晓燕：《喇家遗址四千年前的面条及其意义》，中国社会科学院考古研究所 · 中国考古网，2005 年 12 月 29 日（存档页）。', en: 'Ye Maolin, Lü Houyuan and Yang Xiaoyan, “The 4,000-year-old noodles of the Lajia site and their meaning”, Institute of Archaeology, Chinese Academy of Social Sciences, 29 December 2005 (archived page, in Chinese).', nl: 'Ye Maolin, Lü Houyuan en Yang Xiaoyan, ‘De 4000 jaar oude noedels van de site van Lajia en hun betekenis’, Instituut voor Archeologie, Chinese Academie voor Sociale Wetenschappen, 29 december 2005 (gearchiveerde pagina, in het Chinees).', fr: 'Ye Maolin, Lü Houyuan et Yang Xiaoyan, « Les nouilles de 4 000 ans du site de Lajia et leur signification », Institut d’archéologie, Académie chinoise des sciences sociales, 29 décembre 2005 (page archivée, en chinois).' } },
    { url: 'http://www.qinghai.gov.cn/dmqh/system/2024/06/17/030046562.shtml', site: 'qinghai.gov.cn',
      t: { zh: '《喇家遗址：一碗面述说四千年文明华彩》，青海日报，2024 年 6 月 17 日（青海省人民政府网）。', en: 'Qinghai Daily, report on the Lajia site, 17 June 2024 (website of the Qinghai provincial government, in Chinese).', nl: 'Qinghai Daily, reportage over de site van Lajia, 17 juni 2024 (website van de provincieregering van Qinghai, in het Chinees).', fr: 'Qinghai Daily, reportage sur le site de Lajia, 17 juin 2024 (site du gouvernement provincial du Qinghai, en chinois).' } },
    { url: 'https://zh.wikisource.org/wiki/齊民要術/卷第九', site: 'zh.wikisource.org',
      t: { zh: '贾思勰《齐民要术》卷九，饼法「水引、馎饦法」（北魏）。', en: 'Jia Sixie, Qimin Yaoshu, book 9, “Doughs”, recipe for shuiyin and botuo (Northern Wei dynasty).', nl: 'Jia Sixie, Qimin Yaoshu, boek 9, ‘Deegwaren’, recept voor shuiyin en botuo (Noordelijke Wei-dynastie).', fr: 'Jia Sixie, Qimin Yaoshu, livre 9, « Pâtes », recette du shuiyin et du botuo (dynastie des Wei du Nord).' } },
    { url: 'https://zh.wikisource.org/wiki/竹嶼山房雜部_(四庫全書本)/卷02', site: 'zh.wikisource.org',
      t: { zh: '宋诩《竹屿山房杂部》卷二，养生部二，面食制「撦麫」条（明；四库全书本）。', en: 'Song Xu, Zhuyu Shanfang Zabu, book 2, “Nourishing life: doughs”, entry 撦麫 (Ming dynasty; Siku Quanshu edition).', nl: 'Song Xu, Zhuyu Shanfang Zabu, boek 2, ‘Het leven voeden: deegwaren’, lemma 撦麫 (Ming-dynastie; Siku Quanshu-editie).', fr: 'Song Xu, Zhuyu Shanfang Zabu, livre 2, « Nourrir la vie : pâtes », entrée 撦麫 (dynastie des Ming ; édition du Siku Quanshu).' } },
    { url: 'https://www.ihchina.cn/project_details/23794', site: 'ihchina.cn',
      t: { zh: '中国非物质文化遗产网：传统面食制作技艺（兰州牛肉面制作技艺），国家级项目 Ⅷ-160，2021 年第五批。', en: 'China Intangible Cultural Heritage Network: traditional noodle-making crafts (the craft of Lanzhou beef noodles), national item Ⅷ-160, fifth batch, 2021.', nl: 'China Intangible Cultural Heritage Network: traditionele noedelambachten (het ambacht van de Lanzhou-rundvleesnoedels), nationaal item Ⅷ-160, vijfde reeks, 2021.', fr: 'China Intangible Cultural Heritage Network : savoir-faire traditionnels des pâtes (les nouilles au bœuf de Lanzhou), élément national Ⅷ-160, cinquième série, 2021.' } },
    { url: 'https://web.archive.org/web/20260210221548/https://www.lanzhou.gov.cn/col/col15/index.html', site: 'lanzhou.gov.cn',
      t: { zh: '兰州市人民政府网：《兰州三大名片之一碗面》（存档页；五色各指什么，溜条的做法，拉面的手上功夫）。', en: 'Website of the Lanzhou city government, “A bowl of noodles” (archived page; for what the five colours stand for, the step liutiao and the skill of pulling; in Chinese).', nl: 'Website van het stadsbestuur van Lanzhou, ‘Een kom noedels’ (gearchiveerde pagina; voor de vijf kleuren, de stap liutiao en de kunst van het trekken; in het Chinees).', fr: 'Site de la municipalité de Lanzhou, « Un bol de nouilles » (page archivée ; pour les cinq couleurs, l’étape liutiao et l’art d’étirer ; en chinois).' } },
    { url: 'https://www.news.cn/20261211/a6465d41263d43c78a5fe5d5b5141fc3/c.html', site: 'news.cn',
      t: { zh: '新华社：《兰州牛肉面：“一碗面”到“一条链”的跃迁》，2026 年 12 月 11 日（1915 年）。', en: 'Xinhua News Agency, report on Lanzhou beef noodles, 11 December 2026 (for the year 1915; in Chinese).', nl: 'Persbureau Xinhua, reportage over Lanzhou-rundvleesnoedels, 11 december 2026 (voor het jaar 1915; in het Chinees).', fr: 'Agence Xinhua, reportage sur les nouilles au bœuf de Lanzhou, 11 décembre 2026 (pour l’année 1915 ; en chinois).' } },
    { url: 'https://news.gmw.cn/2022-07/13/content_35879394.htm', site: 'gmw.cn',
      t: { zh: '《光明日报》2022 年 7 月 13 日第 07 版：《下足功夫 面香四溢》（1919 年，东城壕）。', en: 'Guangming Daily, 13 July 2022, page 7 (for 1919 and Dongchenghao; in Chinese).', nl: 'Guangming Daily, 13 juli 2022, blz. 7 (voor 1919 en Dongchenghao; in het Chinees).', fr: 'Guangming Daily, 13 juillet 2022, page 7 (pour 1919 et Dongchenghao ; en chinois).' } },
    { url: 'https://m.thepaper.cn/baijiahao_5134813', site: 'thepaper.cn',
      t: { zh: '杜擂升：《兰州牛肉面入店经营 100 周年啦！》，兰州日报，2019 年 12 月 2 日（1919 年、1925 年）。', en: 'Du Leisheng, article in Lanzhou Daily on a hundred years of the noodle shop, 2 December 2019 (for 1919 and 1925; in Chinese).', nl: 'Du Leisheng, artikel in Lanzhou Daily over honderd jaar noedelzaak, 2 december 2019 (voor 1919 en 1925; in het Chinees).', fr: 'Du Leisheng, article du Lanzhou Daily sur les cent ans de l’échoppe, 2 décembre 2019 (pour 1919 et 1925 ; en chinois).' } },
    { url: 'http://paper.people.com.cn/rmrbhwb/pc/content/202412/05/content_30033070.html', site: 'paper.people.com.cn',
      t: { zh: '《人民日报海外版》2024 年 12 月 5 日第 10 版：《兰州牛肉拉面：“原汁原味”走海外》（「进店一碗汤」）。', en: 'People’s Daily Overseas Edition, 5 December 2024, page 10 (for “a bowl of broth at the door”; in Chinese).', nl: 'People’s Daily Overseas Edition, 5 december 2024, blz. 10 (voor ‘een kom bouillon bij de deur’; in het Chinees).', fr: 'People’s Daily Overseas Edition, 5 décembre 2024, page 10 (pour « un bol de bouillon à l’entrée » ; en chinois).' } },
    { url: 'https://zh.wikisource.org/wiki/莊子/養生主', site: 'zh.wikisource.org',
      t: { zh: '《庄子》内篇《养生主》（战国）：庖丁解牛。', en: 'Zhuangzi, chapter 3, “Yangsheng zhu” (Warring States period): the cook and the ox; in Chinese.', nl: 'Zhuangzi, hoofdstuk 3, ‘Yangsheng zhu’ (periode van de Strijdende Staten): de kok en de os; in het Chinees.', fr: 'Zhuangzi, chapitre 3, « Yangsheng zhu » (époque des Royaumes combattants) : le cuisinier et le bœuf ; en chinois.' } },
    { url: 'http://www.lzlmpx.com/', site: 'lzlmpx.com',
      t: { zh: '甘肃兴陇兰州牛肉拉面职业培训学校：学校介绍。', en: 'Gansu Xinglong Lanzhou Beef Noodle Vocational Training School: about the school.', nl: 'Gansu Xinglong Lanzhou Beef Noodle Vocational Training School: over de school.', fr: 'Gansu Xinglong Lanzhou Beef Noodle Vocational Training School : présentation de l’école.' } },
    { url: 'https://inventaris.onroerenderfgoed.be/themas/998', site: 'inventaris.onroerenderfgoed.be',
      t: { zh: '佛兰德不动产遗产名录（Inventaris Onroerend Erfgoed）：「Suikerrui」。', en: 'Flemish heritage inventory (Inventaris Onroerend Erfgoed): “Suikerrui”.', nl: 'Inventaris Onroerend Erfgoed: ‘Suikerrui’.', fr: 'Inventaire flamand du patrimoine immobilier (Inventaris Onroerend Erfgoed) : « Suikerrui ».' } },
    { url: 'https://inventaris.onroerenderfgoed.be/erfgoedobjecten/4634', site: 'inventaris.onroerenderfgoed.be',
      t: { zh: '同上：Suikerrui 30，「Neoclassicistisch burgerhuis」（新古典式住宅）。', en: 'The same inventory: Suikerrui 30, “Neoclassicistisch burgerhuis” (neoclassical town house).', nl: 'Dezelfde inventaris: Suikerrui 30, ‘Neoclassicistisch burgerhuis’.', fr: 'Le même inventaire : Suikerrui 30, « Neoclassicistisch burgerhuis » (maison bourgeoise néoclassique).' } },
    { url: 'https://www.ruien.be/', site: 'ruien.be',
      t: { zh: 'De Ruien，安特卫普地下水道的官方网站。', en: 'De Ruien, the official site of Antwerp’s underground waterways.', nl: 'De Ruien, de officiële site van de Antwerpse ruien.', fr: 'De Ruien, le site officiel des canaux souterrains d’Anvers.' } },
    { url: 'https://zh.wikisource.org/wiki/滕王閣序', site: 'zh.wikisource.org',
      t: { zh: '王勃《滕王阁序》（唐；原题《秋日登洪府滕王阁饯别序》）。', en: 'Wang Bo, Preface to the Pavilion of Prince Teng (Tang dynasty); in Chinese.', nl: 'Wang Bo, Voorwoord bij het Paviljoen van Prins Teng (Tang-dynastie); in het Chinees.', fr: 'Wang Bo, Préface au pavillon du prince Teng (dynastie des Tang) ; en chinois.' } }
  ]
};
