/* 禾临阁 HELIN NOODLES — the story page: every text in four languages (zh, en, nl, fr).
   trial: true  = a trial that is not published: the top line says so and the dashed boxes (todo) are shown.
   trial: false = the published page: the todo boxes are left out.
   open: false  = before the opening day: the last block says the wheat is still growing.
   open: true   = the shop is open: the last block says the noodles are ready.

   Where the facts come from (checked 2026-12-21):
   - Lanzhou: craft over 100 years old, credited to Ma Baozi; national intangible cultural heritage list, 5th batch, 2021
     (ihchina.cn/project_details/23794, read by Claude on 2026-12-21 22:14: 2021 第五批, 扩展项目, 甘肃省兰州市, 100余年, 马保子,
     1300 多家 shops in Lanzhou); "around 1915" is the commonly told date and is NOT on that page; breakfast food; over a thousand shops in the city
     (People's Daily Overseas Edition 2024-12-05, Xinhua 2026-12-11).
   - The five colours 一清二白三红四绿五黄: wording and meaning as in the heritage entry.
   - Broth: our own, as the owner answered on 2026-12-21: beef, beef bones, more than ten spices, about six hours a day.
     (Not for the site: where the seasoning comes from.)
   - Dough rests about half an hour; noodles are pulled to order (owner, 2026-12-21).
   - The name: 禾 = 何 (He) and 临 = 林 (Lin), the two family names (owner, 2026-12-21).
   - The people: names and background may be public (owner, 2026-12-21): 何伟亮 / Stefano He, born in Italy, about ten years in the
     family's restaurants in Belgium; 林仁枭 / Renxiao Lin, from Fujian; both learned at the 兴陇 (Xinglong) school in Lanzhou.
     How long they trained is NOT written, by the owner's choice. Why Lanzhou beef noodles (owner, 2026-12-21, four reasons ticked):
     they love it themselves, once eaten never forgotten, Antwerp did not have it, they wanted to work at a craft.
   - The house at number 30 was built in 1883: the owner says a document states it (2026-12-21); not seen by Claude.
   - The four noodle shapes and "二细 is thicker than 三细": confirmed by the owner (2026-12-07, 2026-12-11).
   - Suikerrui: between Ernest Van Dijckkaai (the Scheldt quay) and the Grote Markt; vaulted in 1661 and 1832
     (inventaris.onroerenderfgoed.be/themas/998). */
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
      fr: 'Un bol de nouilles commence par un épi de blé.'
    },
    lead: {
      zh: '禾，是长在田里的庄稼。有了它才有面粉，有了面粉才有面。我们店名的第一个字，就是它。',
      en: '禾 (hé) is grain standing in the field. Grain becomes flour, and flour becomes noodles. It is the first character of our name.',
      nl: '禾 (hé) is graan dat nog op het veld staat. Van graan komt bloem, van bloem komen noedels. Het is het eerste teken van onze naam.',
      fr: '禾 (hé), c’est la céréale encore sur pied. Du grain vient la farine, de la farine viennent les nouilles. C’est le premier caractère de notre nom.'
    },
    nums: [
      { n: '100+', t: { zh: '年的手艺', en: 'years of craft', nl: 'jaar ambacht', fr: 'ans de savoir-faire' } },
      { n: '4', t: { zh: '种面型，现点现拉', en: 'shapes, pulled to order', nl: 'vormen, vers getrokken', fr: 'formes, étirées à la commande' } },
      { n: '6', t: { zh: '小时，熬一锅汤', en: 'hours for the broth', nl: 'uur voor de bouillon', fr: 'heures pour le bouillon' } }
    ],
    toMenu: { zh: '看菜单', en: 'See the menu', nl: 'Bekijk de kaart', fr: 'Voir la carte' },
    // the pictures of this page are AI-made: say so. Take this line out (picNote: null) once real photographs replace them all.
    picNote: {
      zh: '本页图片是 AI 生成的示意图，不是店里的实拍。',
      en: 'The images on this page are AI-generated illustrations, not photographs of our shop.',
      nl: 'De beelden op deze pagina zijn illustraties, gemaakt met AI. Het zijn geen foto’s van onze zaak.',
      fr: 'Les images de cette page sont des illustrations générées par IA, et non des photos de notre restaurant.'
    },
    // before the opening day
    soonEyebrow: { zh: '2027 年五月份开业', en: 'Opening in May 2027', nl: 'Opening in mei 2027', fr: 'Ouverture en mai 2027' },
    soonTitle: { zh: '麦子还在长。\n我们也是。', en: 'The wheat is still growing.\nSo are we.', nl: 'Het graan groeit nog.\nWij ook.', fr: 'Le blé pousse encore.\nNous aussi.' },
    // once the shop is open
    openEyebrow: { zh: '来吃面', en: 'Come and eat', nl: 'Kom eten', fr: 'Venez manger' },
    openTitle: { zh: '面好了。', en: 'Your noodles are ready.', nl: 'Je noedels staan klaar.', fr: 'Vos nouilles sont prêtes.' }
  },

  chapters: [
    {
      id: 'name', sign: '禾', pic: 'img/story/wheat-linen.jpg', light: true,
      no: { zh: '一 · 名字', en: '01 · The name', nl: '01 · De naam', fr: '01 · Le nom' },
      alt: { zh: '亚麻布上的几支麦穗', en: 'Ears of wheat on a linen cloth', nl: 'Korenaren op een linnen doek', fr: 'Des épis de blé sur une toile de lin' },
      title: { zh: '三个字，一个店名。', en: 'Three characters, one name.', nl: 'Drie tekens, één naam.', fr: 'Trois caractères, un nom.' },
      body: [
        { facts: [
          { b: '禾', i: 'hé', t: { zh: '田里的庄稼', en: 'grain in the field', nl: 'graan op het veld', fr: 'la céréale sur pied' } },
          { b: '临', i: 'lín', t: { zh: '来到，靠近', en: 'to arrive, to be near', nl: 'aankomen, dichtbij zijn', fr: 'arriver, être tout près' } },
          { b: '阁', i: 'gé', t: { zh: '有楼的小屋', en: 'a small house with an upper floor', nl: 'een klein huis met een verdieping', fr: 'une petite maison à étage' } }
        ] },
        { p: {
          zh: '「禾」和「何」同音，「临」和「林」同音。何、林，是我们两个人的姓。「阁」，就是这家店。',
          en: '禾 sounds exactly like 何 (Hé), and 临 like 林 (Lín). He and Lin are our two family names. 阁, the house, is this shop.',
          nl: '禾 klinkt precies als 何 (Hé), en 临 als 林 (Lín). He en Lin zijn onze twee familienamen. 阁, het huis, is deze zaak.',
          fr: '禾 se prononce exactement comme 何 (Hé), et 临 comme 林 (Lín). He et Lin sont nos deux noms de famille. 阁, la maison, c’est ce restaurant.'
        } }
      ]
    },
    {
      id: 'lanzhou', sign: '兰', pic: 'img/story/bowl.jpg',
      no: { zh: '二 · 来处', en: '02 · Where it comes from', nl: '02 · Waar het vandaan komt', fr: '02 · D’où il vient' },
      alt: { zh: '木桌上一碗冒着热气的牛肉面', en: 'A steaming bowl of beef noodles on a wooden table', nl: 'Een dampende kom rundvleesnoedels op een houten tafel', fr: 'Un bol fumant de nouilles au bœuf sur une table en bois' },
      title: { zh: '这碗面，\n来自黄河边的兰州。', en: 'This bowl comes from Lanzhou, on the Yellow River.', nl: 'Deze kom komt uit Lanzhou, aan de Gele Rivier.', fr: 'Ce bol vient de Lanzhou, au bord du fleuve Jaune.' },
      body: [
        { p: {
          zh: '在兰州，人们就叫它「牛肉面」，早上就吃。城里有一千多家面馆。',
          en: 'In Lanzhou people simply call it beef noodles, and they eat it for breakfast. The city has more than a thousand noodle shops.',
          nl: 'In Lanzhou heet het gewoon rundvleesnoedels, en je eet het als ontbijt. De stad telt meer dan duizend noedelzaken.',
          fr: 'À Lanzhou, on dit simplement « nouilles au bœuf », et on en mange dès le matin. La ville compte plus de mille échoppes de nouilles.'
        } },
        { p: {
          zh: '这门手艺有一百多年了。按当地的说法，是回族师傅马保子在 1915 年前后挑着担子卖起来的。2021 年，它列入了中国国家级非物质文化遗产名录。',
          en: 'The craft is more than a hundred years old. Local accounts credit Ma Baozi, a Hui cook who is said to have started selling his noodles from a carrying pole around 1915. Since 2021 it has been on China’s national list of intangible cultural heritage.',
          nl: 'Het ambacht is meer dan honderd jaar oud. Volgens de plaatselijke overlevering begon Ma Baozi, een Hui-kok, rond 1915 zijn noedels te verkopen vanaf een draagstok. Sinds 2021 staat het op de Chinese nationale lijst van immaterieel cultureel erfgoed.',
          fr: 'Ce savoir-faire a plus de cent ans. Selon la tradition locale, Ma Baozi, un cuisinier hui, aurait commencé vers 1915 à vendre ses nouilles à la palanche. Depuis 2021, il figure sur la liste nationale chinoise du patrimoine culturel immatériel.'
        } }
      ]
    },
    {
      id: 'five', sign: '色', pic: 'img/story/five-dishes.jpg', plain: true,
      no: { zh: '三 · 规矩', en: '03 · The rule', nl: '03 · De regel', fr: '03 · La règle' },
      alt: { zh: '木桌上五个小碟：清汤、白萝卜片、辣椒油、香菜和面条', en: 'Five small dishes on a wooden table: clear broth, slices of white radish, chilli oil, chopped herbs and noodles', nl: 'Vijf schaaltjes op een houten tafel: heldere bouillon, plakjes witte rammenas, chili-olie, gehakte kruiden en noedels', fr: 'Cinq coupelles sur une table en bois : bouillon clair, tranches de radis blanc, huile pimentée, herbes ciselées et nouilles' },
      title: { zh: '一碗面，要有五种颜色。', en: 'A proper bowl has five colours.', nl: 'Een echte kom heeft vijf kleuren.', fr: 'Un vrai bol a cinq couleurs.' },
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
          zh: '汤要清，萝卜要白，辣椒油要红，香菜蒜苗要绿，面要黄亮。一碗兰州牛肉面端上来，先看这五样。',
          en: 'Clear broth, white radish, red chilli oil, green coriander and garlic sprouts, golden noodles. When a bowl of Lanzhou beef noodles arrives, these five are what you look for first.',
          nl: 'Heldere bouillon, witte rammenas, rode chili-olie, groene koriander en knoflookscheuten, goudgele noedels. Komt er een kom Lanzhou-rundvleesnoedels op tafel, dan kijk je eerst naar deze vijf.',
          fr: 'Bouillon clair, radis blanc, huile pimentée rouge, coriandre et pousses d’ail vertes, nouilles dorées. Quand un bol de nouilles au bœuf de Lanzhou arrive, ce sont ces cinq choses que l’on regarde d’abord.'
        } }
      ]
    },
    {
      id: 'noodle', sign: '面', pic: 'img/story/dough.jpg',
      no: { zh: '四 · 面', en: '04 · The noodles', nl: '04 · De noedels', fr: '04 · Les nouilles' },
      alt: { zh: '木桌上一团盖着布的面团', en: 'A ball of dough resting under a cloth on a wooden table', nl: 'Een bol deeg die onder een doek rust op een houten tafel', fr: 'Une boule de pâte qui repose sous un linge sur une table en bois' },
      title: { zh: '一团面，拉成一碗面。', en: 'One piece of dough, pulled into one bowl.', nl: 'Eén stuk deeg, getrokken tot één kom.', fr: 'Un pâton, étiré pour un seul bol.' },
      body: [
        { p: {
          zh: '面粉加水，揉成面团，盖上布醒半个小时左右。再搓成条，分成一个个面剂。一个面剂，拉出来就是一碗面。',
          en: 'Flour and water are kneaded into dough and left to rest under a cloth for about half an hour. The dough is then rolled and cut into portions. One portion, pulled by hand, is one bowl of noodles.',
          nl: 'Bloem en water worden tot deeg gekneed, dat ongeveer een half uur onder een doek rust. Daarna wordt het gerold en in porties verdeeld. Eén portie, met de hand getrokken, is één kom noedels.',
          fr: 'Farine et eau sont pétries en une pâte qui repose environ une demi-heure sous un linge. Elle est ensuite roulée et divisée en pâtons. Un pâton, étiré à la main, donne un bol de nouilles.'
        } },
        { strip: [
          { src: 'img/story/flour.jpg', t: { zh: '面粉', en: 'Flour', nl: 'Bloem', fr: 'Farine' } },
          { src: 'img/story/dough-pieces.jpg', t: { zh: '面剂', en: 'Portions', nl: 'Porties', fr: 'Pâtons' } },
          { src: 'img/story/one-strand.jpg', pos: '50% 50%', t: { zh: '一根面', en: 'One strand', nl: 'Eén sliert', fr: 'Un brin' } },
          { src: 'img/story/raw-noodles.jpg', pos: '50% 50%', t: { zh: '一碗的量', en: 'One bowl’s worth', nl: 'Genoeg voor één kom', fr: 'De quoi faire un bol' } }
        ] },
        { p: {
          zh: '我们现点现拉：你点了，我们才拉。面有四种，点的时候告诉我们你要哪一种。',
          en: 'We pull to order: your noodles are pulled only once you have ordered. There are four shapes. Tell us which one you would like.',
          nl: 'Wij trekken op bestelling: je noedels worden pas getrokken als je besteld hebt. Er zijn vier vormen. Zeg ons welke je wilt.',
          fr: 'Nous étirons à la commande : vos nouilles ne sont étirées qu’une fois la commande passée. Il y a quatre formes. Dites-nous laquelle vous préférez.'
        } },
        { facts: [
          { b: '二细', i: 'èr xì', t: { zh: '圆的，粗一点', en: 'round, thicker', nl: 'rond, dikker', fr: 'rondes, plus épaisses' } },
          { b: '三细', i: 'sān xì', t: { zh: '圆的，细一点', en: 'round, thin', nl: 'rond, dun', fr: 'rondes, fines' } },
          { b: '韭叶', i: 'jiǔ yè', t: { zh: '扁的，窄', en: 'flat, narrow', nl: 'plat, smal', fr: 'plates, étroites' } },
          { b: '宽', i: 'kuān', t: { zh: '扁的，宽', en: 'flat, wide', nl: 'plat, breed', fr: 'plates, larges' } }
        ] }
      ]
    },
    {
      id: 'broth', sign: '汤', pic: 'img/story/clear-broth.jpg',
      no: { zh: '五 · 汤', en: '05 · The broth', nl: '05 · De bouillon', fr: '05 · Le bouillon' },
      alt: { zh: '木桌上一碗冒着热气的清汤', en: 'A steaming bowl of clear broth on a wooden table', nl: 'Een dampende kom heldere bouillon op een houten tafel', fr: 'Un bol fumant de bouillon clair sur une table en bois' },
      title: { zh: '先喝一口汤。', en: 'First, a sip of the broth.', nl: 'Eerst een slok bouillon.', fr: 'D’abord, une gorgée de bouillon.' },
      body: [
        { p: {
          zh: '兰州牛肉面的第一条规矩，是汤清。我们的汤用牛肉、牛骨和十几种香料，每天慢慢熬六个小时左右。',
          en: 'The first rule of Lanzhou beef noodles is a clear broth. Ours is made with beef, beef bones and more than ten spices, and simmers slowly for about six hours every day.',
          nl: 'De eerste regel van Lanzhou-rundvleesnoedels is een heldere bouillon. De onze maken we met rundvlees, runderbotten en meer dan tien kruiden. Hij trekt elke dag zo’n zes uur zachtjes.',
          fr: 'La première règle des nouilles au bœuf de Lanzhou, c’est un bouillon clair. Le nôtre est préparé avec du bœuf, des os de bœuf et plus de dix épices, et mijote doucement environ six heures chaque jour.'
        } }
      ]
    },
    {
      id: 'people', sign: '人', pic: 'img/story/apron.jpg',
      no: { zh: '六 · 人', en: '06 · The people', nl: '06 · De mensen', fr: '06 · Les gens' },
      alt: { zh: '泥墙上挂着一条亚麻围裙', en: 'A linen apron hanging on a clay wall', nl: 'Een linnen schort aan een lemen muur', fr: 'Un tablier de lin accroché à un mur d’argile' },
      title: { zh: '两个人，\n一家店。', en: 'Two people,\none shop.', nl: 'Twee mensen,\néén zaak.', fr: 'Deux personnes,\nune maison.' },
      body: [
        { p: {
          zh: '我们是何伟亮和林仁枭。伟亮在意大利出生，在比利时家里的餐馆里做了十来年。仁枭来自福建。',
          en: 'We are Stefano He and Renxiao Lin. Stefano was born in Italy and spent some ten years working in his family’s restaurants in Belgium. Renxiao comes from Fujian, in the south-east of China.',
          nl: 'Wij zijn Stefano He en Renxiao Lin. Stefano is geboren in Italië en werkte zo’n tien jaar in de restaurants van zijn familie in België. Renxiao komt uit Fujian, in het zuidoosten van China.',
          fr: 'Nous sommes Stefano He et Renxiao Lin. Stefano est né en Italie et a travaillé une dizaine d’années dans les restaurants de sa famille en Belgique. Renxiao vient du Fujian, dans le sud-est de la Chine.'
        } },
        { p: {
          zh: '这碗面，我们自己就爱吃，吃过一次就忘不了。可在安特卫普，我们找不到记忆里的那一碗。我们也想做一门要靠手艺的事，不只是开一家餐馆。',
          en: 'We love this bowl of noodles ourselves. Once you have had it, you do not forget it. In Antwerp we could not find the bowl we remembered. And we wanted to work at a craft, not just run a restaurant.',
          nl: 'Wij zijn zelf dol op deze kom noedels. Wie ze één keer gegeten heeft, vergeet ze niet meer. In Antwerpen vonden we de kom uit onze herinnering niet terug. En we wilden een ambacht uitoefenen, niet zomaar een restaurant openen.',
          fr: 'Ce bol de nouilles, nous l’adorons nous-mêmes. Quand on y a goûté une fois, on ne l’oublie plus. À Anvers, nous ne retrouvions pas le bol de nos souvenirs. Et nous voulions exercer un vrai métier de la main, pas seulement tenir un restaurant.'
        } },
        { p: {
          zh: '拉面，我们两个人都是在兰州学的，在兴陇学校。',
          en: 'We both learned to pull noodles in Lanzhou, at the Xinglong school.',
          nl: 'We hebben allebei noedels leren trekken in Lanzhou, aan de Xinglong-school.',
          fr: 'Nous avons tous les deux appris à étirer les nouilles à Lanzhou, à l’école Xinglong.'
        } }
      ]
    },
    {
      id: 'shop', sign: '店', pic: 'img/story/key.jpg',
      no: { zh: '七 · 店', en: '07 · The shop', nl: '07 · De zaak', fr: '07 · La maison' },
      alt: { zh: '木桌上一把旧钥匙', en: 'An old key on a wooden table', nl: 'Een oude sleutel op een houten tafel', fr: 'Une vieille clé sur une table en bois' },
      title: { zh: 'Suikerrui 30，\n安特卫普。', en: 'Suikerrui 30,\nAntwerp.', nl: 'Suikerrui 30,\nAntwerpen.', fr: 'Suikerrui 30,\nAnvers.' },
      body: [
        { p: {
          zh: 'Suikerrui 这条街，一头是大广场（Grote Markt），一头是斯海尔德河。rui 是老城里的运河：这一条在 1661 年和 1832 年分两次盖了起来。',
          en: 'Suikerrui runs from the Grote Markt to the river Scheldt. A rui is an old city canal: this one was vaulted over in two stages, in 1661 and in 1832.',
          nl: 'De Suikerrui loopt van de Grote Markt naar de Schelde. Een rui is een oude stadsgracht: deze werd in twee keer overwelfd, in 1661 en in 1832.',
          fr: 'La Suikerrui va de la Grote Markt à l’Escaut. Un « rui » est un ancien canal de la ville : celui-ci a été voûté en deux temps, en 1661 et en 1832.'
        } },
        { p: {
          zh: '我们在 30 号，一栋 1883 年建的房子里。',
          en: 'We are at number 30, in a house built in 1883.',
          nl: 'Wij zitten op nummer 30, in een huis uit 1883.',
          fr: 'Nous sommes au numéro 30, dans une maison de 1883.'
        } }
      ]
    }
  ]
};
