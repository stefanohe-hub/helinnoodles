/* 禾临阁 HELIN NOODLES — menu data for the website.
   One place to edit dishes, prices and translations.
   Each text has four languages: zh (中文), en (English), nl (Nederlands), fr (Français).
   photo: null  = no photo yet (a "photo coming" slot is shown)
   photo: 'photos/xxx.jpg' = show this photo
   photoLarge: 'photos/large/xxx.jpg' = bigger copy for the tap-to-enlarge view (optional)
   Both are written by ~/Documents/Helin/_tools/add_dish_photo.py <dish-id> <photo file>
   photo: false = this row never shows a photo slot
   price: null  = price not decided yet */
window.HELIN = {
  draft: true,

  ui: {
    draft: { zh: '草稿预览：照片还没放，甜品价格待定。', en: 'Draft preview: photos to come; dessert prices not yet set.', nl: 'Voorlopige versie: foto’s volgen; de dessertprijzen zijn nog niet bepaald.', fr: 'Version provisoire : photos à venir ; prix des desserts à confirmer.' },
    tagline: { zh: '兰州牛肉面', en: 'Lanzhou beef noodles', nl: 'Lanzhou-rundvleesnoedels', fr: 'Nouilles au bœuf de Lanzhou' },
    daily: { zh: '每天 10:00\u00A0–\u00A022:00', en: 'Open daily 10:00\u00A0–\u00A022:00', nl: 'Elke dag open 10:00\u00A0–\u00A022:00', fr: 'Ouvert tous les jours 10:00\u00A0–\u00A022:00' },
    route: { zh: '导航到店', en: 'Directions', nl: 'Route', fr: 'Itinéraire' },
    call: { zh: '打电话', en: 'Call us', nl: 'Bel ons', fr: 'Appeler' },
    skip: { zh: '跳到菜单', en: 'Skip to the menu', nl: 'Naar de kaart', fr: 'Aller à la carte' },
    jump: { zh: '菜单分类', en: 'Menu sections', nl: 'Onderdelen van de kaart', fr: 'Rubriques de la carte' },
    photoSoon: { zh: '照片待放', en: 'Photo coming', nl: 'Foto volgt', fr: 'Photo à venir' },
    priceSoon: { zh: '价格待定', en: 'Prices to be announced', nl: 'Prijzen volgen', fr: 'Prix à venir' },
    pending: { zh: '待确认', en: 'to be confirmed', nl: 'nog te bevestigen', fr: 'à confirmer' },
    pcs: { zh: '个', en: 'pcs', nl: 'stuks', fr: 'pièces' },
    chooseNoodle: { zh: '面型任选', en: 'Choose your noodle', nl: 'Kies je noedel', fr: 'Choisissez vos nouilles' },
    fiveColours: {
      zh: '一碗地道兰州牛肉面的五色：汤清、萝卜白、辣油红、香菜绿、面条黄。',
      en: 'The five colours of a true Lanzhou bowl: clear broth, white radish, red chilli oil, green herbs and golden noodles.',
      nl: 'De vijf kleuren van een echte Lanzhou-kom: heldere bouillon, witte rammenas, rode chili-olie, groene kruiden en goudgele noedels.',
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
      en: 'Prices in € incl. VAT. Allergies? Please ask us.',
      nl: 'Prijzen in € incl. btw. Allergieën? Vraag het ons.',
      fr: 'Prix en € TVA comprise. Des allergies ? Demandez-nous.'
    }
  },

  shop: {
    street: 'Suikerrui 30',
    city: '2000 Antwerpen',
    phoneText: '+32 485 49 57 60',
    phoneLink: 'tel:+32485495760',
    mapLink: 'https://www.google.com/maps/dir/?api=1&destination=Suikerrui+30%2C+2000+Antwerpen'
  },

  // note = a few words for guests who do not know the four shapes (not shown in Chinese)
  noodleTypes: [
    { zh: '二细', pinyin: 'Er xi', note: { en: 'round, thicker', nl: 'rond, dikker', fr: 'rondes, plus épaisses' } },
    { zh: '三细', pinyin: 'San xi', note: { en: 'round, thin', nl: 'rond, dun', fr: 'rondes, fines' } },
    { zh: '韭叶', pinyin: 'Jiu ye', note: { en: 'flat, narrow', nl: 'plat, smal', fr: 'plates, étroites' } },
    { zh: '宽', pinyin: 'Kuan', note: { en: 'flat, wide', nl: 'plat, breed', fr: 'plates, larges' } }
  ],

  fiveColours: [
    { zh: '一清', en: 'Clear', nl: 'Helder', fr: 'Clair', colour: '#E3ECEC' },
    { zh: '二白', en: 'White', nl: 'Wit', fr: 'Blanc', colour: '#FFFFFF' },
    { zh: '三红', en: 'Red', nl: 'Rood', fr: 'Rouge', colour: '#A63A26' },
    { zh: '四绿', en: 'Green', nl: 'Groen', fr: 'Vert', colour: '#5E7A3A' },
    { zh: '五黄', en: 'Golden', nl: 'Goudgeel', fr: 'Doré', colour: '#D9B35A' }
  ],

  sections: [
    {
      id: 'noodles',
      title: { zh: '面', en: 'Noodles', nl: 'Noedels', fr: 'Nouilles' },
      showNoodleTypes: true,
      groups: [
        {
          title: { zh: '牛肉汤面', en: 'Beef noodle soup', nl: 'Noedelsoep met rundvlees', fr: 'Soupes de nouilles au bœuf' },
          items: [
            { id: 'classic-beef', price: '16,80', photo: null,
              name: { zh: '经典牛肉面', en: 'Classic Lanzhou Beef Noodle Soup', nl: 'Klassieke Lanzhou-noedelsoep met rundvlees', fr: 'Soupe de nouilles au bœuf de Lanzhou, classique' } },
            { id: 'braised-beef', price: '17,80', photo: null,
              name: { zh: '红烧牛肉面', en: 'Braised Beef Noodle Soup', nl: 'Noedelsoep met gestoofd rundvlees', fr: 'Soupe de nouilles au bœuf braisé' } },
            { id: 'pickled-beef', price: '17,80', photo: null,
              name: { zh: '酸菜牛肉面', en: 'Pickled Greens & Beef Noodle Soup', nl: 'Noedelsoep met rundvlees en ingemaakte groenten', fr: 'Soupe de nouilles au bœuf et légumes fermentés' } },
            { id: 'short-rib', price: '21,80', photo: null,
              name: { zh: '牛肋条面', en: 'Beef Short Rib Noodle Soup', nl: 'Noedelsoep met gestoofde runderrib', fr: 'Soupe de nouilles au plat de côtes de bœuf' } },
            { id: 'tomato-egg', price: '15,80', photo: null, tags: ['veg'],
              name: { zh: '西红柿鸡蛋面', en: 'Tomato & Egg Noodle Soup', nl: 'Noedelsoep met tomaat en ei', fr: 'Soupe de nouilles à la tomate et aux œufs' } }
          ]
        },
        {
          title: { zh: '油泼面', en: 'Hot oil noodles', nl: 'Noedels met hete olie', fr: 'Nouilles à l’huile chaude' },
          tags: ['hot'],
          items: [
            { id: 'short-rib-hot-oil', price: '21,80', photo: null,
              name: { zh: '牛肋条油泼面', en: 'Beef Short Rib Hot Oil Noodles', nl: 'Hete-olienoedels met gestoofde runderrib', fr: 'Nouilles à l’huile chaude, plat de côtes de bœuf' } },
            { id: 'braised-beef-hot-oil', price: '17,80', photo: null,
              name: { zh: '红烧牛肉油泼面', en: 'Braised Beef Hot Oil Noodles', nl: 'Hete-olienoedels met gestoofd rundvlees', fr: 'Nouilles à l’huile chaude, bœuf braisé' } },
            { id: 'plain-hot-oil', price: '14,80', photo: null, tags: ['vegan'],
              name: { zh: '素油泼面', en: 'Plain Hot Oil Noodles', nl: 'Hete-olienoedels natuur', fr: 'Nouilles à l’huile chaude, nature' } }
          ]
        },
        {
          title: { zh: '拌面', en: 'Dry tossed noodles', nl: 'Droge noedels, zonder bouillon', fr: 'Nouilles sèches, sans bouillon' },
          items: [
            { id: 'zhajiang', price: '16,80', photo: null,
              name: { zh: '炸酱面', en: 'Zhajiang Noodles', nl: 'Zhajiang-noedels', fr: 'Nouilles zhajiang' },
              desc: { zh: '牛肉炸酱', en: 'Savoury bean sauce with beef', nl: 'Hartige bonensaus met rundvlees', fr: 'Sauce salée aux haricots fermentés, au bœuf' } },
            { id: 'dry-beef', price: '16,80', photo: null,
              name: { zh: '干拌牛肉面', en: 'Dry-Tossed Beef Noodles', nl: 'Droge noedels met rundvlees', fr: 'Nouilles sèches au bœuf' } },
            { id: 'scallion-oil', price: '13,80', photo: null,
              name: { zh: '葱油拌面', en: 'Scallion Oil Noodles', nl: 'Noedels met lente-uiolie', fr: 'Nouilles à l’huile de ciboule' } },
            { id: 'peanut', price: '12,80', photo: null, tags: ['vegan'],
              name: { zh: '花生酱拌面', en: 'Peanut Sauce Noodles', nl: 'Noedels met pindasaus', fr: 'Nouilles à la sauce cacahuète' } }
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
            { id: 'rou-jia-mo', price: '8,80', photo: null,
              name: { zh: '招牌牛肉夹馍', en: 'Signature Beef Rou Jia Mo', nl: 'Rou Jia Mo met rundvlees, van het huis', fr: 'Rou Jia Mo au bœuf, spécialité maison' },
              desc: { en: 'Braised beef in flatbread', nl: 'Gestoofd rundvlees in een plat broodje', fr: 'Bœuf braisé dans un petit pain plat' } },
            { id: 'wonton-soup', price: '8,80', photo: null, pcs: 5,
              name: { zh: '鸡肉馄饨汤', en: 'Chicken Wonton Soup', nl: 'Wontonsoep met kip', fr: 'Soupe de wontons au poulet' } },
            { id: 'fried-wontons', photo: null, pcs: 5,
              variants: [
                { label: { zh: '鸡', en: 'chicken', nl: 'kip', fr: 'poulet' }, price: '8,80' },
                { label: { zh: '虾', en: 'shrimp', nl: 'garnaal', fr: 'crevette' }, price: '9,80' }
              ],
              name: { zh: '炸云吞', en: 'Crispy Fried Wontons', nl: 'Gefrituurde wontons', fr: 'Wontons frits' } },
            { id: 'chilli-oil-wontons', price: '8,80', photo: null, pcs: 5, tags: ['hot'],
              name: { zh: '红油抄手', en: 'Chicken Wontons in Chilli Oil', nl: 'Kipwontons in chili-olie', fr: 'Wontons au poulet à l’huile pimentée' } },
            { id: 'shrimp-chaoshou', price: '9,80', photo: null, pcs: 5,
              name: { zh: '虾滑抄手', en: 'Shrimp Chaoshou Wontons', nl: 'Chaoshou-wontons met garnaal', fr: 'Wontons chaoshou aux crevettes' } },
            { id: 'shrimp-wontons', price: '9,80', photo: null, pcs: 5,
              name: { zh: '虾滑馄饨', en: 'Shrimp Wontons', nl: 'Garnalenwontons', fr: 'Wontons aux crevettes' } },
            { id: 'tempura-prawns', price: '8,80', photo: null, pcs: 4,
              name: { zh: '天妇罗虾', en: 'Tempura Prawns', nl: 'Tempuragarnalen', fr: 'Crevettes tempura' } },
            { id: 'veg-dumplings', price: '7,80', photo: null, pcs: 6,
              name: { zh: '素饺子', en: 'Vegetable Dumplings', nl: 'Groentedumplings', fr: 'Raviolis aux légumes' } },
            { id: 'spring-rolls', price: '7,80', photo: null, pcs: 2,
              name: { zh: '鸡肉春卷', en: 'Chicken Spring Rolls', nl: 'Loempia’s met kip', fr: 'Rouleaux de printemps au poulet' } }
          ]
        },
        {
          title: { zh: '冷菜', en: 'Cold dishes', nl: 'Koude gerechten', fr: 'Plats froids' },
          items: [
            { id: 'cucumber', price: '6,80', photo: null,
              name: { zh: '凉拌黄瓜', en: 'Cucumber Salad', nl: 'Komkommersalade', fr: 'Salade de concombre' } },
            { id: 'wood-ear', price: '6,80', photo: null,
              name: { zh: '凉拌木耳', en: 'Wood Ear Mushroom Salad', nl: 'Salade van zwarte paddenstoelen (mu-err)', fr: 'Salade de champignons noirs' } },
            { id: 'potato', price: '6,80', photo: null,
              name: { zh: '凉拌土豆丝', en: 'Shredded Potato Salad', nl: 'Salade van fijngesneden aardappel', fr: 'Salade de pommes de terre émincées' } },
            { id: 'seaweed', price: '6,80', photo: null,
              name: { zh: '海草沙拉', en: 'Seaweed Salad', nl: 'Zeewiersalade', fr: 'Salade d’algues' } },
            { id: 'edamame', price: '6,80', photo: null,
              name: { zh: '咸水毛豆', en: 'Salted Edamame', nl: 'Gezouten edamame', fr: 'Edamame salés' } },
            { id: 'koushui-chicken', price: '8,80', photo: null, tags: ['hot'],
              name: { zh: '口水鸡', en: 'Mouth-Watering Chicken', nl: 'Koude kip in pikante saus', fr: 'Poulet froid à la sauce pimentée' } },
            { id: 'cold-beef', price: '9,80', photo: null,
              name: { zh: '凉拌牛肉', en: 'Cold Spiced Beef', nl: 'Koud gekruid rundvlees', fr: 'Bœuf froid aux épices' } }
          ]
        },
        {
          title: { zh: '加料', en: 'Extras', nl: 'Extra’s', fr: 'Suppléments' },
          items: [
            { id: 'tea-egg', price: '2,50', photo: false,
              name: { zh: '茶叶蛋', en: 'Tea Egg', nl: 'Thee-ei', fr: 'Œuf au thé' } },
            { id: 'extra-noodles', price: '3,50', photo: false,
              name: { zh: '加面', en: 'Extra Noodles', nl: 'Extra noedels', fr: 'Supplément nouilles' } },
            { id: 'extra-beef', price: '5,80', photo: false,
              name: { zh: '加牛肉', en: 'Extra Beef', nl: 'Extra rundvlees', fr: 'Supplément bœuf' } },
            { id: 'extra-braised-beef', price: '6,80', photo: false,
              name: { zh: '加红烧牛肉', en: 'Extra Braised Beef', nl: 'Extra gestoofd rundvlees', fr: 'Supplément bœuf braisé' } },
            { id: 'extra-short-rib', price: '9,80', photo: false,
              name: { zh: '加牛肋条', en: 'Extra Short Rib', nl: 'Extra runderrib', fr: 'Supplément plat de côtes' } },
            { id: 'beef-250', price: null, photo: false,
              name: { zh: '牛肉 250 g', en: 'Beef, 250 g', nl: 'Rundvlees, 250 g', fr: 'Bœuf, 250 g' } }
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
            { id: 'soft-drinks', price: '2,50', photo: false,
              name: { zh: '汽水 · 矿泉水', en: 'Soft drinks & water', nl: 'Frisdrank & water', fr: 'Sodas & eaux' },
              // \u00A0 is a space that does not break: each brand name stays on one line
              desc: {
                zh: 'Spa\u00A0Blauw\u00A0/\u00A0Rood · Cola\u00A0/\u00A0Cola\u00A0Zero · Fanta · Lipton\u00A0Ice\u00A0Tea · Schweppes\u00A0Tonic · 王老吉',
                en: 'Spa\u00A0Blauw\u00A0/\u00A0Rood · Cola\u00A0/\u00A0Cola\u00A0Zero · Fanta · Lipton\u00A0Ice\u00A0Tea · Schweppes\u00A0Tonic · Wong\u00A0Lo\u00A0Kat',
                nl: 'Spa\u00A0Blauw\u00A0/\u00A0Rood · Cola\u00A0/\u00A0Cola\u00A0Zero · Fanta · Lipton\u00A0Ice\u00A0Tea · Schweppes\u00A0Tonic · Wong\u00A0Lo\u00A0Kat',
                fr: 'Spa\u00A0Blauw\u00A0/\u00A0Rood · Cola\u00A0/\u00A0Cola\u00A0Zero · Fanta · Lipton\u00A0Ice\u00A0Tea · Schweppes\u00A0Tonic · Wong\u00A0Lo\u00A0Kat'
              } },
            { id: 'tsingtao', price: '3,00', photo: false,
              name: { zh: '青岛啤酒', en: 'Tsingtao Beer', nl: 'Tsingtao-bier', fr: 'Bière Tsingtao' } },
            { id: 'asahi', price: '3,00', photo: false,
              name: { zh: '朝日啤酒', en: 'Asahi Beer', nl: 'Asahi-bier', fr: 'Bière Asahi' } }
          ]
        },
        {
          title: { zh: '热饮', en: 'Hot drinks', nl: 'Warme dranken', fr: 'Boissons chaudes' },
          items: [
            { id: 'coffee', price: '4,00', photo: false,
              name: { zh: '咖啡', en: 'Coffee', nl: 'Koffie', fr: 'Café' } },
            { id: 'plain-tea', price: '5,00', photo: false,
              name: { zh: '清茶', en: 'Plain Tea', nl: 'Thee natuur', fr: 'Thé nature' } },
            { id: 'jasmine-tea', price: '5,00', photo: false,
              name: { zh: '茉莉花茶', en: 'Jasmine Tea', nl: 'Jasmijnthee', fr: 'Thé au jasmin' } },
            { id: 'chrysanthemum-tea', price: '5,00', photo: false,
              name: { zh: '菊花茶', en: 'Chrysanthemum Tea', nl: 'Chrysantenthee', fr: 'Thé au chrysanthème' } },
            { id: 'ginger-tea', price: '4,00', photo: false,
              name: { zh: '姜茶', en: 'Fresh Ginger Tea', nl: 'Verse gemberthee', fr: 'Thé au gingembre frais' } }
          ]
        },
        {
          title: { zh: '手工饮品', en: 'House-made drinks', nl: 'Huisgemaakte dranken', fr: 'Boissons maison' },
          items: [
            { id: 'lemon-tea', price: '6,00', photo: null,
              name: { zh: '手打柠檬茶', en: 'Hand-Pounded Lemon Tea', nl: 'Handgestampte citroenthee', fr: 'Thé au citron pilé à la main' } },
            { id: 'yakult-fruit', price: '6,00', photo: null,
              name: { zh: '养乐多果饮', en: 'Yakult Fruit Drink', nl: 'Yakult-fruitdrank', fr: 'Boisson fruitée au Yakult' },
              desc: { zh: '草莓 / 芒果 / 百香果', en: 'Strawberry / mango / passion fruit', nl: 'Aardbei / mango / passievrucht', fr: 'Fraise / mangue / fruit de la passion' } },
            { id: 'blue-citrus', price: '6,00', photo: null,
              name: { zh: '蓝柑气泡水', en: 'Blue Citrus Sparkling Water', nl: 'Bruiswater met blauwe citrus', fr: 'Eau pétillante aux agrumes bleus' } },
            { id: 'lychee-rose', price: '7,00', photo: null,
              name: { zh: '荔枝玫瑰冰茶', en: 'Lychee Rose Iced Tea', nl: 'IJsthee met lychee en roos', fr: 'Thé glacé litchi-rose' } },
            { id: 'mango-pomelo-sago', price: '7,00', photo: null,
              name: { zh: '杨枝甘露', en: 'Mango Pomelo Sago', nl: 'Mango-pomelo-sago', fr: 'Sagou mangue-pomelo' } },
            { id: 'three-colour-ice', price: '7,00', photo: null,
              name: { zh: '三色冰', en: 'Three-Colour Ice Drink', nl: 'Driekleuren-ijsdrank', fr: 'Boisson glacée trois couleurs' } }
          ]
        }
      ]
    },
    {
      id: 'desserts',
      title: { zh: '甜品', en: 'Desserts', nl: 'Desserts', fr: 'Desserts' },
      pricesPending: true,
      groups: [
        {
          items: [
            { id: 'tiramisu', price: null, photo: null,
              name: { zh: '提拉米苏', en: 'Tiramisu', nl: 'Tiramisu', fr: 'Tiramisu' } },
            { id: 'coconut-mountain', price: null, photo: null,
              name: { zh: '椰子山', en: 'Coconut Pudding', nl: 'Kokospudding', fr: 'Pudding à la noix de coco' } },
            { id: 'duanduan', price: null, photo: null, pendingName: true,
              name: { zh: 'duanduan' },
              desc: { zh: '布丁', en: 'Pudding', nl: 'Pudding', fr: 'Pudding' } }
          ]
        }
      ]
    }
  ]
};
