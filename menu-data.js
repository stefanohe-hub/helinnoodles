/* 禾临阁 HELIN NOODLES — menu data for the website.
   One place to edit dishes, prices and translations.
   Each text has four languages: zh (中文), en (English), nl (Nederlands), fr (Français).
   photo: null  = no photo yet (a "photo coming" slot is shown)
   photo: 'photos/xxx.jpg' = show this photo
   photoLarge: 'photos/large/xxx.jpg' = bigger copy for the tap-to-enlarge view (optional)
   Both are written by ~/Documents/Helin/_tools/add_dish_photo.py <dish-id> <photo file>
   photo: false = this row never shows a photo slot
   price: null  = price not decided yet
   info: { zh, en, nl, fr } = a sentence or two about the dish. A dish with info (or al) can be tapped: a sheet opens
         with the photo, the names, the price, this text and the allergens.
   al: ['gluten', 'soy'] = the allergens of the dish, by the keys of `allergens` below. Write them ONLY when the kitchen
         has confirmed them from the real recipe and the labels. al: [] = confirmed: none of the 14.
         No al = not confirmed yet: the sheet then says "being prepared, please ask our staff". */
window.HELIN = {
  draft: true,
  // trial: a text here marks this copy as a trial that is not published; it is shown as the last line of the page.
  //        The published site has no such line (trial: null).
  trial: null,
  // open: false = before the opening day: the first screen and the visit block say when the shop opens.
  // open: true  = the shop is open: they show the opening hours only. Change it on the opening day: this one switch also turns
  //               the last block of the story page (and see the two notes in index.html and story.html about the hours).
  open: false,
  // emptyPhotoPlaces: false = a dish shows its photo once it has one. A group shows the photo column as soon as one of its dishes has a photo.
  // emptyPhotoPlaces: true  = every dish without a photo shows an empty place with the 禾 mark (the look until 2026-12-22).
  emptyPhotoPlaces: false,

  ui: {
    draft: { zh: '草稿预览：照片还没放。', en: 'Draft preview: photos to come.', nl: 'Voorlopige versie: foto’s volgen.', fr: 'Version provisoire : photos à venir.' },
    tagline: { zh: '兰州牛肉面', en: 'Lanzhou beef noodles', nl: 'Lanzhou-rundvleesnoedels', fr: 'Nouilles au bœuf de Lanzhou' },
    daily: { zh: '每天 11:00–\u206015:00\u00A0·\u00A017:00–\u206022:00', en: 'Open daily 11:00–\u206015:00\u00A0·\u00A017:00–\u206022:00', nl: 'Elke dag open 11:00–\u206015:00\u00A0·\u00A017:00–\u206022:00', fr: 'Ouvert tous les jours 11:00–\u206015:00\u00A0·\u00A017:00–\u206022:00' },
    // before the opening day the hours are the planned ones: the visit block and the end of the story page say "once open"
    dailySoon: { zh: '开业后每天 11:00–\u206015:00\u00A0·\u00A017:00–\u206022:00', en: 'Once we open: daily 11:00–\u206015:00\u00A0·\u00A017:00–\u206022:00', nl: 'Vanaf de opening: elke dag 11:00–\u206015:00\u00A0·\u00A017:00–\u206022:00', fr: 'Dès l’ouverture : tous les jours 11:00–\u206015:00\u00A0·\u00A017:00–\u206022:00' },
    // before the opening day (same words as on the story page)
    soon: { zh: '2027 年五月份开业', en: 'Opening in May 2027', nl: 'Opening in mei 2027', fr: 'Ouverture en mai 2027' },
    pulled: { zh: '现点现拉', en: 'Pulled to order', nl: 'Pas getrokken als je bestelt', fr: 'Étirées à la commande' },
    route: { zh: '导航到店', en: 'Directions', nl: 'Route', fr: 'Itinéraire' },
    menuGo: { zh: '看菜单', en: 'See the menu', nl: 'Bekijk de kaart', fr: 'Voir la carte' },
    storyEyebrow: { zh: '我们的故事', en: 'Our story', nl: 'Ons verhaal', fr: 'Notre histoire' },
    storyTitle: { zh: '一碗面，\n从一株禾开始。', en: 'A bowl of noodles begins with a stalk of grain.', nl: 'Een kom noedels begint bij een halm graan.', fr: 'Un bol de nouilles commence par un épi.' },
    storyLead: { zh: '从《说文解字》里的一个字，到黄河边的兰州，\n再到安特卫普的一条老街。', en: 'From one character in a two-thousand-year-old dictionary, to Lanzhou on the Yellow River, to an old street in Antwerp.', nl: 'Van één teken uit een tweeduizend jaar oud woordenboek, via Lanzhou aan de Gele Rivier, naar een oude straat in Antwerpen.', fr: 'D’un caractère tiré d’un dictionnaire vieux de deux mille ans jusqu’à Lanzhou, au bord du fleuve Jaune, puis jusqu’à une vieille rue d’Anvers.' },
    // the photograph of the story block (and those of the story page) are AI-made: say so. Set to null once real photographs replace them.
    // (the ear of wheat on the opening screen is a drawing of our own in solid gold, made in code: 做法/wheat5.py, style foil)
    picNote: {
      zh: '首页和故事页的图片是 AI 生成的示意图，不是店里的实拍。',
      en: 'The images on this page and the story page are AI-generated illustrations, not photographs of our restaurant.',
      nl: 'De beelden op deze pagina en op de verhaalpagina zijn illustraties, gemaakt met AI. Het zijn geen foto’s van onze zaak.',
      fr: 'Les images de cette page et de la page « Histoire » sont des illustrations générées par IA, et non des photos de notre restaurant.'
    },
    storyGo: { zh: '读我们的故事', en: 'Read our story', nl: 'Lees ons verhaal', fr: 'Lire notre histoire' },
    call: { zh: '打电话', en: 'Call us', nl: 'Bel ons', fr: 'Appeler' },
    skip: { zh: '跳到菜单', en: 'Skip to the menu', nl: 'Naar de kaart', fr: 'Aller à la carte' },
    jump: { zh: '菜单分类', en: 'Menu sections', nl: 'Onderdelen van de kaart', fr: 'Rubriques de la carte' },
    photoSoon: { zh: '照片待放', en: 'Photo to come', nl: 'Foto volgt', fr: 'Photo à venir' },
    priceSoon: { zh: '价格待定', en: 'Price to be confirmed', nl: 'Prijzen volgen', fr: 'Prix à venir' },
    pending: { zh: '待确认', en: 'to be confirmed', nl: 'nog te bevestigen', fr: 'à confirmer' },
    pcs: { zh: '个', en: 'pcs', nl: 'stuks', fr: 'pièces' },
    more: { zh: '介绍和过敏原', en: 'Details & allergens', nl: 'Details & allergenen', fr: 'Détails & allergènes' },
    allergens: { zh: '过敏原', en: 'Allergens', nl: 'Allergenen', fr: 'Allergènes' },
    allergensSoon: {
      zh: '这道菜的过敏原信息正在整理。有过敏请先告诉店员。',
      en: 'The allergen list for this dish is being prepared. If you have an allergy, please tell our staff before you order.',
      nl: 'De allergenenlijst van dit gerecht volgt nog. Heb je een allergie? Zeg het ons voor je bestelt.',
      fr: 'La liste des allergènes de ce plat est en préparation. En cas d’allergie, prévenez notre équipe avant de commander.'
    },
    allergensNone: {
      zh: '不含 14 种法定过敏原。',
      en: 'Contains none of the 14 allergens listed in EU law.',
      nl: 'Bevat geen van de 14 wettelijke allergenen.',
      fr: 'Ne contient aucun des 14 allergènes réglementaires.'
    },
    allergensNote: {
      zh: '厨房里同时处理多种食材，不能保证完全不含其他过敏原。有过敏请告诉我们。',
      en: 'Our kitchen works with many ingredients, so traces of other allergens cannot be ruled out. Please tell us about any allergy.',
      nl: 'In onze keuken worden veel ingrediënten verwerkt; sporen van andere allergenen zijn niet uit te sluiten. Meld ons elke allergie.',
      fr: 'Notre cuisine travaille de nombreux ingrédients ; des traces d’autres allergènes ne peuvent être exclues. Signalez-nous toute allergie.'
    },
    close: { zh: '关闭', en: 'Close', nl: 'Sluiten', fr: 'Fermer' },
    chooseNoodle: { zh: '现点现拉 · 面型任选', en: 'Pulled to order · choose your shape', nl: 'Pas getrokken als je bestelt · kies je vorm', fr: 'Étirées à la commande · choisissez la forme' },
    fiveColours: {
      zh: '一碗地道兰州牛肉面的五色：汤清、萝卜白、辣油红、香菜蒜苗绿、面条黄。',
      en: 'The five colours of a true Lanzhou bowl: clear broth, white radish, red chilli oil, green herbs and golden noodles.',
      nl: 'De vijf kleuren van een echte kom Lanzhou-noedels: heldere bouillon, witte rammenas, rode chili-olie, groene kruiden en goudgele noedels.',
      fr: 'Les cinq couleurs d’un vrai bol de Lanzhou : bouillon clair, radis blanc, huile pimentée rouge, herbes vertes et nouilles dorées.'
    },
    legendVegan: { zh: '纯素', en: 'Vegan', nl: 'Veganistisch', fr: 'Végane' },
    legendVeg: { zh: '素食，含蛋', en: 'Vegetarian, contains egg', nl: 'Vegetarisch, bevat ei', fr: 'Végétarien, contient de l’œuf' },
    legendHot: { zh: '辣', en: 'Spicy', nl: 'Pikant', fr: 'Épicé' },
    visit: { zh: '店铺信息', en: 'Visit us', nl: 'Bezoek ons', fr: 'Nous trouver' },
    address: { zh: '地址', en: 'Address', nl: 'Adres', fr: 'Adresse' },
    hours: { zh: '营业时间', en: 'Opening hours', nl: 'Openingsuren', fr: 'Horaires' },
    phone: { zh: '电话', en: 'Phone', nl: 'Telefoon', fr: 'Téléphone' },
    foot: {
      zh: '价格单位为欧元，含增值税。有过敏请告诉我们。',
      en: 'Prices in € incl. VAT. Allergies? Please tell us.',
      nl: 'Prijzen in € incl. btw. Allergieën? Laat het ons weten.',
      fr: 'Prix en euros, TVA comprise. Des allergies ? Dites-le-nous.'
    }
  },

  shop: {
    street: 'Suikerrui 30',
    city: '2000 Antwerpen',
    phoneText: '+32 485 49 57 60',
    phoneLink: 'tel:+32485495760',
    mapLink: 'https://www.google.com/maps/dir/?api=1&destination=Suikerrui+30%2C+2000+Antwerpen'
  },

  // The 14 allergens that must be declared in the EU (Regulation 1169/2011, annex II). Dishes name them by key in `al`.
  allergens: {
    gluten: { zh: '麸质（小麦）', en: 'Gluten (wheat)', nl: 'Gluten (tarwe)', fr: 'Gluten (blé)' },
    crustaceans: { zh: '甲壳类（虾）', en: 'Crustaceans', nl: 'Schaaldieren', fr: 'Crustacés' },
    egg: { zh: '鸡蛋', en: 'Eggs', nl: 'Ei', fr: 'Œuf' },
    fish: { zh: '鱼', en: 'Fish', nl: 'Vis', fr: 'Poisson' },
    peanut: { zh: '花生', en: 'Peanuts', nl: 'Pinda', fr: 'Arachide' },
    soy: { zh: '大豆', en: 'Soya', nl: 'Soja', fr: 'Soja' },
    milk: { zh: '牛奶', en: 'Milk', nl: 'Melk', fr: 'Lait' },
    nuts: { zh: '坚果', en: 'Tree nuts', nl: 'Noten', fr: 'Fruits à coque' },
    celery: { zh: '芹菜', en: 'Celery', nl: 'Selderij', fr: 'Céleri' },
    mustard: { zh: '芥末', en: 'Mustard', nl: 'Mosterd', fr: 'Moutarde' },
    sesame: { zh: '芝麻', en: 'Sesame', nl: 'Sesam', fr: 'Sésame' },
    sulphites: { zh: '亚硫酸盐', en: 'Sulphites', nl: 'Sulfieten', fr: 'Sulfites' },
    lupin: { zh: '羽扇豆', en: 'Lupin', nl: 'Lupine', fr: 'Lupin' },
    molluscs: { zh: '软体动物（贝类）', en: 'Molluscs', nl: 'Weekdieren', fr: 'Mollusques' }
  },

  // note = a few words for guests who do not know the four shapes (the same words as on the story page, chapter 四)
  noodleTypes: [
    { zh: '二细', pinyin: 'Erxi', note: { zh: '圆 · 粗', en: 'round, thicker', nl: 'rond, dikker', fr: 'rondes, plus épaisses' } },
    { zh: '三细', pinyin: 'Sanxi', note: { zh: '圆 · 细', en: 'round, thinner', nl: 'rond, dunner', fr: 'rondes, plus fines' } },
    { zh: '韭叶', pinyin: 'Jiuye', note: { zh: '扁 · 窄', en: 'flat, narrow', nl: 'plat, smal', fr: 'plates, étroites' } },
    { zh: '宽', pinyin: 'Kuan', note: { zh: '扁 · 宽', en: 'flat, wide', nl: 'plat, breed', fr: 'plates, larges' } }
  ],

  fiveColours: [
    { zh: '一清', en: 'Clear', nl: 'Helder', fr: 'Clair', colour: '#E3ECEC' },
    { zh: '二白', en: 'White', nl: 'Wit', fr: 'Blanc', colour: '#FFFFFF' },
    { zh: '三红', en: 'Red', nl: 'Rood', fr: 'Rouge', colour: '#A63A26' },
    { zh: '四绿', en: 'Green', nl: 'Groen', fr: 'Vert', colour: '#5E7A3A' },
    { zh: '五黄', en: 'Yellow', nl: 'Geel', fr: 'Jaune', colour: '#D9B35A' }
  ],

  sections: [
    {
      id: 'noodles',
      title: { zh: '面', en: 'Noodles', nl: 'Noedels', fr: 'Nouilles' },
      showNoodleTypes: true,
      // one quiet line under the last group: where the extras are (the group with id 'extras', under the snacks)
      more: { to: 'extras', text: { zh: '加面、加牛肉、加茶叶蛋：见「加料」', en: 'Extra noodles, extra beef or a tea egg: see Extras', nl: 'Extra noedels, extra rundvlees of een thee-ei: zie Extra’s', fr: 'Un supplément de nouilles, de bœuf ou un œuf au thé : voir « Suppléments »' } },
      groups: [
        {
          title: { zh: '汤面', en: 'Noodle soups', nl: 'Noedelsoepen', fr: 'Soupes de nouilles' },
          items: [
            { id: 'classic-beef', price: '16,80', photo: null,
              name: { zh: '经典牛肉面', en: 'Classic Lanzhou Beef Noodle Soup', nl: 'Klassieke Lanzhou-noedelsoep met rundvlees', fr: 'Soupe de nouilles au bœuf de Lanzhou, classique' },
              info: {
                zh: '清汤、白萝卜、辣油（可以少放或不放）、香菜，配现拉的面和牛肉片。兰州牛肉面最传统的一碗：一清二白三红四绿五黄，说的就是它。',
                en: 'Clear beef broth, white radish, chilli oil (less or none on request) and fresh coriander, with hand-pulled noodles and sliced beef. The traditional Lanzhou bowl: the one the five colours describe.',
                nl: 'Heldere runderbouillon, witte rammenas, chili-olie (minder of zonder op verzoek) en verse koriander, met handgetrokken noedels en plakjes rundvlees. De traditionele kom noedels uit Lanzhou: over deze kom gaan de vijf kleuren.',
                fr: 'Bouillon de bœuf clair, radis blanc, huile pimentée (moins ou sans, sur demande) et coriandre fraîche, avec des nouilles étirées à la main et du bœuf émincé. Le bol traditionnel de Lanzhou : celui que décrivent les cinq couleurs.'
              } },
            { id: 'braised-beef', price: '17,80', photo: null,
              name: { zh: '红烧牛肉面', en: 'Braised Beef Noodle Soup', nl: 'Noedelsoep met gestoofd rundvlees', fr: 'Soupe de nouilles au bœuf braisé' },
              info: {
                zh: '大块红烧牛肉，炖得软烂，汤头更浓。',
                en: 'Chunks of beef braised until tender, in a deeper, richer broth.',
                nl: 'Stukken rundvlees, mals gestoofd, in een vollere, rijkere bouillon.',
                fr: 'Morceaux de bœuf braisés jusqu’à être fondants, dans un bouillon plus corsé.'
              } },
            { id: 'pickled-beef', price: '17,80', photo: null,
              name: { zh: '酸菜牛肉面', en: 'Pickled Greens & Beef Noodle Soup', nl: 'Noedelsoep met rundvlees en ingemaakte groenten', fr: 'Soupe de nouilles au bœuf et aux légumes fermentés' },
              info: {
                zh: '牛肉汤面加酸菜，微酸开胃。',
                en: 'Beef noodle soup with pickled greens, for a gentle sour note.',
                nl: 'De ingemaakte groenten maken de bouillon licht zuur.',
                fr: 'Soupe de nouilles au bœuf avec des légumes fermentés, légèrement acidulée.'
              } },
            { id: 'short-rib', price: '21,80', photo: null,
              name: { zh: '牛肋条面', en: 'Beef Short Rib Noodle Soup', nl: 'Noedelsoep met gestoofde runderrib', fr: 'Soupe de nouilles au plat de côtes de bœuf' },
              info: {
                zh: '慢炖的牛肋条，肉软，分量足，盖在一碗汤面上。',
                en: 'Slow-cooked beef short rib, tender and generous, on noodles in broth.',
                nl: 'Langzaam gegaarde runderrib, mals en royaal, op noedels in bouillon.',
                fr: 'Plat de côtes de bœuf mijoté, fondant et généreux, sur des nouilles au bouillon.'
              } },
            { id: 'tomato-egg', price: '15,80', photo: null, tags: ['veg'],
              name: { zh: '西红柿鸡蛋面', en: 'Tomato & Egg Noodle Soup', nl: 'Noedelsoep met tomaat en ei', fr: 'Soupe de nouilles à la tomate et aux œufs' },
              info: {
                zh: '西红柿和鸡蛋做的汤面，酸甜清爽。不含肉。',
                en: 'Tomato and egg in a light, slightly sweet-and-sour soup. No meat.',
                nl: 'Tomaat en ei in een lichte, zacht zoetzure soep. Zonder vlees.',
                fr: 'Tomate et œuf dans une soupe légère, un peu aigre-douce. Sans viande.'
              } }
          ]
        },
        {
          title: { zh: '油泼面', en: 'Hot oil noodles', nl: 'Noedels met hete olie', fr: 'Nouilles à l’huile chaude' },
          tags: ['hot'],
          items: [
            { id: 'short-rib-hot-oil', price: '21,80', photo: null,
              name: { zh: '牛肋条油泼面', en: 'Beef Short Rib Hot Oil Noodles', nl: 'Noedels met hete olie en gestoofde runderrib', fr: 'Nouilles à l’huile chaude, plat de côtes de bœuf' },
              info: {
                zh: '滚油泼在辣椒、蒜和葱上，拌匀了吃，不带汤。配慢炖牛肋条。',
                en: 'Sizzling oil poured over chilli, garlic and spring onion, then tossed with the noodles. No broth. Served with slow-cooked short rib.',
                nl: 'Gloeiend hete olie over chili, knoflook en lente-ui, door de noedels gemengd. Zonder bouillon. Met langzaam gegaarde runderrib.',
                fr: 'Huile brûlante versée sur le piment, l’ail et la ciboule, puis mélangée aux nouilles. Sans bouillon. Avec du plat de côtes mijoté.'
              } },
            { id: 'braised-beef-hot-oil', price: '17,80', photo: null,
              name: { zh: '红烧牛肉油泼面', en: 'Braised Beef Hot Oil Noodles', nl: 'Noedels met hete olie en gestoofd rundvlees', fr: 'Nouilles à l’huile chaude, bœuf braisé' },
              info: {
                zh: '滚油泼在辣椒、蒜和葱上，拌匀了吃，不带汤。配红烧牛肉。',
                en: 'Sizzling oil poured over chilli, garlic and spring onion, then tossed with the noodles. No broth. Served with braised beef.',
                nl: 'Gloeiend hete olie over chili, knoflook en lente-ui, door de noedels gemengd. Zonder bouillon. Met gestoofd rundvlees.',
                fr: 'Huile brûlante versée sur le piment, l’ail et la ciboule, puis mélangée aux nouilles. Sans bouillon. Avec du bœuf braisé.'
              } },
            { id: 'plain-hot-oil', price: '14,80', photo: null, tags: ['vegan'],
              name: { zh: '素油泼面', en: 'Plain Hot Oil Noodles', nl: 'Noedels met hete olie, natuur', fr: 'Nouilles à l’huile chaude, nature' },
              info: {
                zh: '只有面、辣椒、蒜、葱和一勺滚油。不带汤，纯素。',
                en: 'Just noodles, chilli, garlic, spring onion and a ladle of sizzling oil. No broth. Vegan.',
                nl: 'Alleen noedels, chili, knoflook, lente-ui en een lepel gloeiend hete olie. Zonder bouillon. Veganistisch.',
                fr: 'Rien que des nouilles, du piment, de l’ail, de la ciboule et une louche d’huile brûlante. Sans bouillon. Végane.'
              } }
          ]
        },
        {
          title: { zh: '拌面', en: 'Dry-tossed noodles', nl: 'Noedels zonder bouillon', fr: 'Nouilles sèches, sans bouillon' },
          items: [
            { id: 'zhajiang', price: '16,80', photo: null,
              name: { zh: '炸酱面', en: 'Zhajiang Noodles', nl: 'Zhajiang-noedels', fr: 'Nouilles zhajiang' },
              desc: { zh: '牛肉炸酱', en: 'Savoury bean sauce with beef', nl: 'Hartige bonensaus met rundvlees', fr: 'Sauce aux haricots fermentés et au bœuf' },
              info: {
                zh: '面拌上牛肉炸酱，酱香浓。不带汤。',
                en: 'Noodles tossed in a savoury fermented-bean sauce with beef. No broth.',
                nl: 'Noedels in een hartige saus van gefermenteerde bonen met rundvlees. Zonder bouillon.',
                fr: 'Nouilles mélangées à une sauce aux haricots fermentés et au bœuf. Sans bouillon.'
              } },
            { id: 'dry-beef', price: '16,80', photo: null,
              name: { zh: '干拌牛肉面', en: 'Dry-Tossed Beef Noodles', nl: 'Noedels met rundvlees, zonder bouillon', fr: 'Nouilles sèches au bœuf' },
              info: {
                zh: '不带汤的牛肉面：面拌上调料，配牛肉片。',
                en: 'The beef noodle bowl without the broth: noodles tossed in seasoning, with sliced beef.',
                nl: 'De rundvleesnoedels zonder bouillon: noedels op smaak gebracht en gemengd, met plakjes rundvlees.',
                fr: 'Les nouilles au bœuf sans le bouillon : nouilles assaisonnées et bien mélangées, avec du bœuf émincé.'
              } },
            { id: 'scallion-oil', price: '13,80', photo: null, tags: ['vegan'],
              name: { zh: '葱油拌面', en: 'Spring Onion Oil Noodles', nl: 'Noedels met lente-uiolie', fr: 'Nouilles à l’huile de ciboule' },
              info: {
                zh: '面拌上葱油，简单，葱香足。不带汤。',
                en: 'Noodles tossed in spring onion oil: simple and fragrant. No broth.',
                nl: 'Noedels in lente-uiolie: eenvoudig en geurig. Zonder bouillon.',
                fr: 'Nouilles mélangées à une huile de ciboule : simple et parfumé. Sans bouillon.'
              } },
            { id: 'peanut', price: '12,80', photo: null, tags: ['vegan'],
              name: { zh: '花生酱拌面', en: 'Peanut Sauce Noodles', nl: 'Noedels met pindasaus', fr: 'Nouilles à la sauce cacahuète' },
              info: {
                zh: '面拌上花生酱，香浓顺滑。不带汤，纯素。',
                en: 'Noodles in a smooth, rich peanut sauce. No broth. Vegan.',
                nl: 'Noedels in een zachte, volle pindasaus. Zonder bouillon. Veganistisch.',
                fr: 'Nouilles dans une sauce cacahuète onctueuse. Sans bouillon. Végane.'
              } }
          ]
        }
      ]
    },
    {
      id: 'snacks',
      title: { zh: '小吃', en: 'Snacks & sides', nl: 'Snacks & bijgerechten', fr: 'Snacks & accompagnements' },
      groups: [
        {
          title: { zh: '手工小吃', en: 'Handmade snacks', nl: 'Huisgemaakte snacks', fr: 'Snacks faits maison' },
          items: [
            { id: 'rou-jia-mo', price: '7,80', photo: null,
              name: { zh: '招牌牛肉夹馍', en: 'Signature Beef Rou Jia Mo', nl: 'Rou Jia Mo van het huis, met rundvlees', fr: 'Rou Jia Mo au bœuf, spécialité maison' },
              desc: { en: 'Braised beef in flatbread', nl: 'Gestoofd rundvlees in een plat broodje', fr: 'Bœuf braisé dans un petit pain plat' } },
            { id: 'fried-wontons', photo: null,
              variants: [
                { label: { zh: '鸡', en: 'chicken', nl: 'kip', fr: 'poulet' }, price: '6,80' },
                { label: { zh: '虾', en: 'prawn', nl: 'garnaal', fr: 'crevette' }, price: '7,80' }
              ],
              name: { zh: '炸云吞', en: 'Crispy Fried Wontons', nl: 'Gefrituurde wontons', fr: 'Wontons frits' } },
            { id: 'tempura-prawns', price: '7,80', photo: null,
              name: { zh: '天妇罗虾', en: 'Tempura Prawns', nl: 'Tempuragarnalen', fr: 'Crevettes tempura' } },
            { id: 'veg-dumplings', price: '6,80', photo: null, tags: ['vegan'],
              name: { zh: '素饺子', en: 'Vegetable Dumplings', nl: 'Groentedumplings', fr: 'Raviolis aux légumes' } },
            { id: 'spring-rolls', price: '6,80', photo: null,
              name: { zh: '鸡肉春卷', en: 'Chicken Spring Rolls', nl: 'Loempia’s met kip', fr: 'Loempias au poulet' } }
          ]
        },
        {
          title: { zh: '冷菜', en: 'Cold dishes', nl: 'Koude gerechten', fr: 'Plats froids' },
          items: [
            { id: 'cucumber', price: '6,80', photo: null, tags: ['vegan'],
              name: { zh: '凉拌黄瓜', en: 'Cucumber Salad', nl: 'Komkommersalade', fr: 'Salade de concombre' } },
            { id: 'wood-ear', price: '6,80', photo: null, tags: ['vegan'],
              name: { zh: '凉拌木耳', en: 'Wood Ear Mushroom Salad', nl: 'Salade van zwarte paddenstoelen (mu-err)', fr: 'Salade de champignons noirs' } },
            { id: 'potato', price: '6,80', photo: null, tags: ['vegan'],
              name: { zh: '凉拌土豆丝', en: 'Shredded Potato Salad', nl: 'Salade van fijngesneden aardappel', fr: 'Salade de pommes de terre en julienne' } },
            { id: 'seaweed', price: '6,80', photo: null, tags: ['vegan'],
              name: { zh: '海草沙拉', en: 'Seaweed Salad', nl: 'Zeewiersalade', fr: 'Salade d’algues' } },
            { id: 'edamame', price: '6,80', photo: null, tags: ['vegan'],
              name: { zh: '咸水毛豆', en: 'Salted Edamame', nl: 'Gezouten edamame', fr: 'Edamame salés' } },
            { id: 'koushui-chicken', price: '8,80', photo: null, tags: ['hot'],
              name: { zh: '口水鸡', en: 'Mouth-Watering Chicken', nl: 'Koude kip in pikante saus', fr: 'Poulet froid à la sauce pimentée' } },
            { id: 'cold-beef', price: '9,80', photo: null, tags: ['hot'],
              name: { zh: '凉拌牛肉', en: 'Cold Spiced Beef', nl: 'Koud gekruid rundvlees', fr: 'Bœuf froid aux épices' } }
          ]
        },
        {
          id: 'extras',
          title: { zh: '加料', en: 'Extras', nl: 'Extra’s', fr: 'Suppléments' },
          items: [
            { id: 'tea-egg', price: '2,50', photo: false,
              name: { zh: '茶叶蛋', en: 'Tea Egg', nl: 'Thee-ei', fr: 'Œuf au thé' } },
            { id: 'extra-noodles', price: '3,50', photo: false,
              name: { zh: '加面', en: 'Extra Noodles', nl: 'Extra noedels', fr: 'Supplément nouilles' } },
            { id: 'extra-beef', price: '5,00', photo: false,
              name: { zh: '加牛肉', en: 'Extra Beef', nl: 'Extra rundvlees', fr: 'Supplément bœuf' } },
            { id: 'extra-braised-beef', price: '6,80', photo: false,
              name: { zh: '加红烧牛肉', en: 'Extra Braised Beef', nl: 'Extra gestoofd rundvlees', fr: 'Supplément bœuf braisé' } },
            { id: 'extra-short-rib', price: '9,80', photo: false,
              name: { zh: '加牛肋条', en: 'Extra Short Rib', nl: 'Extra runderrib', fr: 'Supplément plat de côtes' } }
          ]
        }
      ]
    },
    {
      id: 'drinks',
      title: { zh: '饮品', en: 'Drinks', nl: 'Dranken', fr: 'Boissons' },
      groups: [
        {
          title: { zh: '冷饮', en: 'Cold drinks', nl: 'Koude dranken', fr: 'Boissons fraîches' },
          items: [
            // one row per drink (user 2026-12-15: not all in one box). Same price for all until the owner says otherwise.
            // Prices of 2026-12-15 (the owner accepted Claude's advice): soft drinks 3,50, beer 4,80.
            { id: 'spa-blauw', price: '3,50', photo: false,
              name: { zh: 'Spa 矿泉水 · 无气', en: 'Spa Blauw · still water', nl: 'Spa Blauw · plat water', fr: 'Spa Blauw · eau plate' } },
            { id: 'spa-rood', price: '3,50', photo: false,
              name: { zh: 'Spa 矿泉水 · 有气', en: 'Spa Rood · sparkling water', nl: 'Spa Rood · bruiswater', fr: 'Spa Rood · eau pétillante' } },
            { id: 'cola', price: '3,50', photo: false,
              name: { zh: '可乐', en: 'Cola', nl: 'Cola', fr: 'Cola' } },
            { id: 'cola-zero', price: '3,50', photo: false,
              name: { zh: '零度可乐', en: 'Cola Zero', nl: 'Cola Zero', fr: 'Cola Zero' } },
            { id: 'fanta', price: '3,50', photo: false,
              name: { zh: '芬达', en: 'Fanta', nl: 'Fanta', fr: 'Fanta' } },
            { id: 'lipton-ice-tea', price: '3,50', photo: false,
              name: { zh: '立顿冰茶', en: 'Lipton Ice Tea', nl: 'Lipton Ice Tea', fr: 'Lipton Ice Tea' } },
            { id: 'schweppes-tonic', price: '3,50', photo: false,
              name: { zh: 'Schweppes 汤力水', en: 'Schweppes Tonic', nl: 'Schweppes Tonic', fr: 'Schweppes Tonic' } },
            { id: 'wong-lo-kat', price: '3,50', photo: false,
              name: { zh: '王老吉', en: 'Wong Lo Kat', nl: 'Wong Lo Kat', fr: 'Wong Lo Kat' },
              desc: { en: 'Chinese herbal tea', nl: 'Chinese kruidenthee', fr: 'Tisane chinoise' } },
            { id: 'tsingtao', price: '4,80', photo: false,
              name: { zh: '青岛啤酒', en: 'Tsingtao Beer', nl: 'Tsingtao-bier', fr: 'Bière Tsingtao' } },
            { id: 'asahi', price: '4,80', photo: false,
              name: { zh: '朝日啤酒', en: 'Asahi Beer', nl: 'Asahi-bier', fr: 'Bière Asahi' } }
          ]
        },
        {
          title: { zh: '茶 · 咖啡', en: 'Tea & coffee', nl: 'Thee & koffie', fr: 'Thé & café' },
          items: [
            // 2026-12-15 (owner): 清茶 replaced by 龙井 and 普洱, same price; the four teas at 5,00 are sold by the pot. Taste words are Claude's, general for the tea type.
            { id: 'longjing-tea', price: '5,00', photo: false,
              name: { zh: '龙井茶', en: 'Longjing Green Tea', nl: 'Groene thee Longjing', fr: 'Thé vert Longjing' },
              desc: { zh: '一壶', en: 'Pot · fresh, nutty', nl: 'Pot · fris, nootachtig', fr: 'Théière · frais, notes de noisette' } },
            { id: 'puer-tea', price: '5,00', photo: false,
              name: { zh: '普洱茶', en: 'Pu-erh Tea', nl: 'Pu-erh-thee', fr: 'Thé pu-erh' },
              desc: { zh: '一壶', en: 'Pot · dark, earthy', nl: 'Pot · donker, aards', fr: 'Théière · corsé, notes terreuses' } },
            { id: 'jasmine-tea', price: '5,00', photo: false,
              name: { zh: '茉莉花茶', en: 'Jasmine Tea', nl: 'Jasmijnthee', fr: 'Thé au jasmin' },
              desc: { zh: '一壶', en: 'Pot · fragrant, floral', nl: 'Pot · geurig, bloemig', fr: 'Théière · parfumé, floral' } },
            { id: 'chrysanthemum-tea', price: '5,00', photo: false,
              name: { zh: '菊花茶', en: 'Chrysanthemum Tea', nl: 'Chrysantenthee', fr: 'Thé au chrysanthème' },
              desc: { zh: '一壶', en: 'Pot · light, mild', nl: 'Pot · licht, zacht', fr: 'Théière · léger, doux' } },
            { id: 'red-date-tea', price: '4,50', photo: false,
              name: { zh: '枣茶', en: 'Red Date Tea', nl: 'Thee van rode dadels (jujube)', fr: 'Thé aux dattes rouges (jujube)' } },
            { id: 'coffee', price: '4,00', photo: false,
              name: { zh: '咖啡', en: 'Coffee', nl: 'Koffie', fr: 'Café' } }
          ]
        },
        {
          title: { zh: '手工饮品', en: 'House-made drinks', nl: 'Huisgemaakte dranken', fr: 'Boissons maison' },
          items: [
            { id: 'lemon-tea', price: '5,50', photo: null,
              name: { zh: '手打柠檬茶', en: 'Hand-Pounded Lemon Tea', nl: 'Handgestampte citroenthee', fr: 'Thé au citron pilé à la main' } },
            { id: 'yakult-fruit', price: '5,50', photo: null,
              name: { zh: '养乐多果饮', en: 'Yakult Fruit Drink', nl: 'Yakult-fruitdrank', fr: 'Boisson fruitée au Yakult' },
              desc: { zh: '草莓 / 芒果 / 百香果', en: 'Strawberry / mango / passion fruit', nl: 'Aardbei / mango / passievrucht', fr: 'Fraise / mangue / fruit de la passion' } },
            { id: 'blue-citrus', price: '4,90', photo: null,
              name: { zh: '蓝柑气泡水', en: 'Blue Citrus Sparkling Water', nl: 'Bruiswater met blauwe citrus', fr: 'Eau pétillante bleue aux agrumes' } },
            { id: 'green-grape-jasmine', price: '4,90', photo: null,
              name: { zh: '青提茉莉花茶', en: 'Green Grape Jasmine Tea', nl: 'Jasmijnthee met groene druif', fr: 'Thé au jasmin et au raisin vert' } },
            { id: 'sakura-lemon', price: '4,90', photo: null,
              name: { zh: '樱花柠檬', en: 'Cherry Blossom Lemon Soda', nl: 'Bruisende limonade met kersenbloesem en citroen', fr: 'Limonade pétillante fleur de cerisier et citron' } },
            { id: 'lychee-rose', price: '5,50', photo: null,
              name: { zh: '荔枝玫瑰冰茶', en: 'Lychee Rose Iced Tea', nl: 'IJsthee met lychee en roos', fr: 'Thé glacé litchi-rose' } },
            { id: 'mango-pomelo-sago', price: '6,90', photo: null,
              name: { zh: '杨枝甘露', en: 'Mango Pomelo Sago', nl: 'Mango-pomelo-sago', fr: 'Sagou mangue-pomelo' } },
            { id: 'three-colour-ice', price: '6,90', photo: null,
              name: { zh: '三色冰', en: 'Three-Colour Ice Drink', nl: 'Driekleuren-ijsdrank', fr: 'Boisson glacée trois couleurs' },
              // what it is: the owner, 2026-12-24. Which three things are in it is not known yet: not written.
              desc: { zh: '三层不同颜色的料，加碎冰', en: 'Three coloured layers over crushed ice', nl: 'Drie gekleurde lagen op gemalen ijs', fr: 'Trois couches de couleur sur glace pilée' } }
          ]
        }
      ]
    },
    {
      id: 'desserts',
      title: { zh: '甜品', en: 'Desserts', nl: 'Desserts', fr: 'Desserts' },
      groups: [
        {
          items: [
            { id: 'tiramisu', price: '6,90', photo: null,
              name: { zh: '提拉米苏', en: 'Tiramisu', nl: 'Tiramisu', fr: 'Tiramisu' } },
            { id: 'coconut-mountain', price: '6,90', photo: null,
              name: { zh: '椰子山', en: 'Coconut Pudding', nl: 'Kokospudding', fr: 'Pudding à la noix de coco' },
              // what it is: the owner, 2026-12-24 (the other languages say it in the name). Recipe not known: no allergens, no vegan mark.
              desc: { zh: '椰奶做的布丁', en: 'Made with coconut milk', nl: 'Van kokosmelk', fr: 'Au lait de coco' } },
            // third dessert, chosen by the owner on 2026-12-15. Price = Claude's suggestion (about 5,50); foreign names are Claude's. Recipe not known yet: no allergens, no vegan mark.
            { id: 'brown-sugar-jelly', price: '5,50', photo: null,
              name: { zh: '红糖冰粉', en: 'Brown Sugar Ice Jelly', nl: 'Frisse gelei met bruine suiker', fr: 'Gelée fraîche au sucre brun' } }
          ]
        }
      ]
    }
  ]
};
