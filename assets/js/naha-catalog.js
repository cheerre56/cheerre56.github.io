(function initNahaCatalog(global) {
  const products = {
    "autumn-brew": {
      id: "autumn-brew",
      title: "Autumn Brew",
      chapter: "luminescence",
      image: "assets/media/images/perfume-placeholder.svg",
      variants: [
        { volumeMl: 10, price: 259 },
        { volumeMl: 30, price: 495 },
        { volumeMl: 50, price: 765 },
      ],
    },
    "forest-whispers": {
      id: "forest-whispers",
      title: "Forest Whispers",
      chapter: "luminescence",
      image: "assets/media/images/perfume-placeholder.svg",
      variants: [
        { volumeMl: 10, price: 259 },
        { volumeMl: 30, price: 495 },
        { volumeMl: 50, price: 765 },
      ],
    },
    "golden-nectar": {
      id: "golden-nectar",
      title: "Golden Nectar",
      chapter: "obsidian",
      image: "assets/media/images/perfume-placeholder.svg",
      variants: [
        { volumeMl: 10, price: 259 },
        { volumeMl: 30, price: 495 },
        { volumeMl: 50, price: 765 },
      ],
    },
    "ambre-sultan": {
      id: "ambre-sultan",
      title: "Ambre Sultan",
      chapter: "silhouette",
      image: "assets/media/images/perfume-placeholder.svg",
      variants: [
        { volumeMl: 10, price: 489 },
        { volumeMl: 30, price: 769 },
        { volumeMl: 50, price: 1059 },
      ],
    },
  };

  const collection = [
    {
      id: "orchard-stroll",
      title: "Orchard Stroll",
      chapter: "luminescence",
      zh: "漫步梨園",
      video: "Forest",
      desc: "金黃色的果園與純白花海，寫給初秋的一封情書。\r\n捕捉初秋清晨的第一縷陽光，飽滿多汁的威廉梨拉開序幕，清脆的果香帶著一絲清涼。隨之綻放的是純白無瑕的小蒼蘭，細膩而輕盈的花香溫柔地包裹住梨子的清甜，散發出乾淨且毫無攻擊性的氣質。最終，廣藿香帶來了大地般的沉穩與微木質氣息，留下優雅、不費力的完美餘韻。",
      notes: [
        ["威廉梨", "金黃威廉梨，散發著清脆、鮮活且帶有水潤感的甜美果香，瞬間喚醒感官。"],
        ["小蒼蘭", "細膩空靈的純白小蒼蘭，以其特有的清幽花香，為果香注入了一股優雅而輕盈的透明感。"],
        ["廣藿香", "帶有深邃泥土氣息與微木質香的廣藿香，巧妙地平衡了整體的清甜，留下溫暖且貼膚的悠長尾韻。"],
      ],
      variants: [
        { volumeMl: 10, price: 489 },
        { volumeMl: 30, price: 689 },
        { volumeMl: 50, price: 989 },
      ],
      profile: [3, 3, 2, 1, 0],
      scene: "晨光裡的梨園",
    },
    {
      id: "the-rose-paradox",
      title: "The Rose Paradox",
      chapter: "luminescence",
      zh: "玫瑰悖論",
      video: "flower",
      desc: "解構傳統，以辛香與黑木重新定義的東方玫瑰。\r\n顛覆玫瑰既有的甜美柔弱，以大膽的對比手法描繪東方木質畫卷。開場由極具張力的孜然切入，為鮮活的玫瑰注入一絲辛辣的生命力。核心由雙重玫瑰交織乾燥的雪松與香根草，剔除甜膩，保留鋒芒；基調則迎來沉香與愈創木的幽暗森林，在溫潤麝香包裹下化作華麗絲絨。深沉、內斂、卻又無比強大。",
      notes: [
        ["玫瑰、孜然", "熱浪與破曉的初綻交織，帶來令人驚豔的異國開場。"],
        ["雪松", "乾燥純粹的木質紋理中，盛放著堅韌而優雅的紅玫瑰。"],
        ["麝香、愈創木", "深邃的烏木與微煙燻的皮革感，在麝香的烘托下化作無盡的餘韻。"],
      ],
      variants: [
        { volumeMl: 10, price: 489 },
        { volumeMl: 30, price: 689 },
        { volumeMl: 50, price: 989 },
      ],
      profile: [1, 3, 0, 3, 3],
      scene: "破曉時的玫瑰園",
    },
    {
      id: "after-the-sunbath",
      title: "After the Sunbath",
      chapter: "silhouette",
      zh: "日光浴後",
      video: "Wood",
      desc: "陽光、微風與海鹽，揉合出宛如天生自帶的高級體香。一款毫不費力、渾然天成的中性香水。開場的珍稀黃葵籽散發著極致溫柔的植物麝香，與肌膚溫度完美融合。核心的海鹽香調宛如未乾的純淨海水，晶瑩剔透且清爽；基調的鼠尾草則以略帶粗獷的草本氣息注入一絲率性。宛如在無人海灘漫步一整天後，微風與暖陽留在身上的自然印記。",
      notes: [
        ["黃葵籽", "珍稀的植物性麝香，帶來宛如柔軟純棉衣物與微溫肌膚相貼的純淨感，溫柔而安撫。"],
        ["海鹽", "捕捉了海浪化為水沫瞬間的清透與微鹹，純粹的礦物氣息帶來令人振奮的呼吸感。"],
        ["鼠尾草", "揉合了乾燥草本與漂流木的沉穩底蘊，將海風的輕盈穩穩接住，留下踏實且率性的自然尾韻。"],
      ],
      variants: [
        { volumeMl: 10, price: 489 },
        { volumeMl: 30, price: 689 },
        { volumeMl: 50, price: 889 },
      ],
      profile: [3, 0, 0, 2, 1],
      scene: "海風拂過的木棧道",
    },
    {
      id: "golden-nectar",
      title: "Golden Nectar",
      zh: "Amber Honey Bloom",
      chapter: "obsidian",
      video: "Golden",
      desc: "明亮的黑醋栗穿過金合歡蜜，桃子的暖意緩緩浮現。把一束金色陽光留在瓶裡。",
      notes: [
        ["黑醋栗", "開場的果酸，讓甜味多了一絲清亮。"],
        ["金合歡蜜", "柔和的蜜香在中段緩緩展開。"],
        ["蜜桃", "尾韻帶著成熟桃子的暖意。"],
      ],
      variants: [
        { volumeMl: 10, price: 259 },
        { volumeMl: 30, price: 495 },
        { volumeMl: 50, price: 765 },
      ],
      profile: [1, 1, 3, 0, 0],
      scene: "午後金色的果園",
    },
  ];
  for (const item of collection)
    products[item.id] = { ...item, image: "assets/media/images/" + item.video + ".jpg" };
  const legacyTitleMap = {
    "Autumn Brew": "autumn-brew",
    "Forest Whispers": "forest-whispers",
    "Golden Nectar": "golden-nectar",
    "Ambre Sultan": "ambre-sultan",
  };

  function toNumber(value) {
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
  }

  function getVariantKey(productId, volumeMl) {
    return `${productId}__${volumeMl}ml`;
  }

  function getProduct(productId) {
    return Object.prototype.hasOwnProperty.call(products, productId) ? products[productId] : null;
  }

  function getVariant(productId, volumeMl) {
    const product = getProduct(productId);
    if (!product) {
      return null;
    }

    return product.variants.find((variant) => Number(variant.volumeMl) === Number(volumeMl)) || null;
  }

  function getProductIdByLegacyTitle(title) {
    return legacyTitleMap[title] || null;
  }

  function parseLegacyKey(key) {
    if (typeof key !== "string" || key.length === 0) {
      return null;
    }

    const newPatternMatch = key.match(/^([a-z0-9-]+)__([0-9]+)ml$/i);
    if (newPatternMatch) {
      return {
        productId: newPatternMatch[1],
        volumeMl: Number(newPatternMatch[2]),
        source: "v2",
      };
    }

    const legacyPatternMatch = key.match(/^(.+)_([0-9]+)ml$/i);
    if (!legacyPatternMatch) {
      return null;
    }

    const legacyTitle = legacyPatternMatch[1];
    const volumeMl = Number(legacyPatternMatch[2]);
    const productId = getProductIdByLegacyTitle(legacyTitle);

    if (!productId) {
      return {
        productId: null,
        volumeMl,
        legacyTitle,
        source: "legacy-unknown",
      };
    }

    return {
      productId,
      volumeMl,
      legacyTitle,
      source: "legacy-known",
    };
  }

  const catalogApi = {
    collection,
    products,
    legacyTitleMap,
    toNumber,
    getProduct,
    getVariant,
    getVariantKey,
    getProductIdByLegacyTitle,
    parseLegacyKey,
  };

  global.NahaCatalog = Object.freeze(catalogApi);
})(window);
