/* ============================================================
 * 智慧仓库运营大屏 —— 数据文件 dashboard-data.js
 * ------------------------------------------------------------
 * 这是你日常【唯一需要修改】的文件。
 * 更新流程：改本文件并保存 -> 重新上传/部署到线上 -> 别人刷新网页即读到最新数据。
 * 别人在网页上只能查看，改不了这里的任何数据。
 * 改完记得同步更新下面的 dataDate（数据日期）和 genTime（生成时间）。
 * ============================================================ */
window.INVENTORY_DATA = {
  "dataDate": "2026-11-27",
  "genTime": "2026-11-27 12:53",
  "sourceFiles": [
    "RC2026112700079169_CNH_ON-HAND_INVENTORY_MAP_0_3.xlsx",
    "RC2026112700079169_CNH_ON-HAND_INVENTORY_MAP_1_3.xlsx",
    "RC2026112700079169_CNH_ON-HAND_INVENTORY_MAP_2_3.xlsx",
    "RC2026112700079169_CNH_ON-HAND_INVENTORY_MAP_3_3.xlsx",
    "RC2026112700079169_CNH_ON-HAND_INVENTORY_MAP_4_3.xlsx",
    "RC2026112700079169_CNH_ON-HAND_INVENTORY_MAP_5_3.xlsx"
  ],
  "total": {
    "qty": 2840120,
    "avail": 2358474,
    "lock": 27392,
    "sku": 155556,
    "bins": 147465,
    "zones": 12
  },
  "zones": [
    {
      "k": "YC",
      "floor": "f1",
      "name": "A3",
      "sku": 18750,
      "bins": 14407,
      "qty": 876183,
      "avail": 803630,
      "lock": 8831,
      "aisles": 50,
      "topCat": "Beauty"
    },
    {
      "k": "YD",
      "floor": "f1",
      "name": "A3",
      "sku": 15309,
      "bins": 11735,
      "qty": 650251,
      "avail": 583998,
      "lock": 7402,
      "aisles": 49,
      "topCat": "Beauty"
    },
    {
      "k": "YB",
      "floor": "f1",
      "name": "A4",
      "sku": 31229,
      "bins": 20073,
      "qty": 360643,
      "avail": 299520,
      "lock": 4532,
      "aisles": 50,
      "topCat": "Beauty"
    },
    {
      "k": "YF",
      "floor": "f1",
      "name": "A1",
      "sku": 34295,
      "bins": 21252,
      "qty": 276743,
      "avail": 215954,
      "lock": 3020,
      "aisles": 54,
      "topCat": "Beauty"
    },
    {
      "k": "YA",
      "floor": "f1",
      "name": "A4",
      "sku": 18081,
      "bins": 11709,
      "qty": 200232,
      "avail": 167382,
      "lock": 1503,
      "aisles": 50,
      "topCat": "Beauty"
    },
    {
      "k": "YE",
      "floor": "f1",
      "name": "A1",
      "sku": 29496,
      "bins": 18170,
      "qty": 164920,
      "avail": 136158,
      "lock": 1785,
      "aisles": 54,
      "topCat": "Beauty"
    },
    {
      "k": "YJ",
      "floor": "f2",
      "name": "A7",
      "sku": 18652,
      "bins": 12565,
      "qty": 79636,
      "avail": 39645,
      "lock": 0,
      "aisles": 41,
      "topCat": "Beauty"
    },
    {
      "k": "YK",
      "floor": "f2",
      "name": "A6",
      "sku": 18785,
      "bins": 12954,
      "qty": 79201,
      "avail": 38193,
      "lock": 85,
      "aisles": 46,
      "topCat": "Beauty"
    },
    {
      "k": "YL",
      "floor": "f2",
      "name": "A6",
      "sku": 18327,
      "bins": 13087,
      "qty": 79016,
      "avail": 37845,
      "lock": 22,
      "aisles": 46,
      "topCat": "Beauty"
    },
    {
      "k": "YI",
      "floor": "f2",
      "name": "A7",
      "sku": 15551,
      "bins": 10675,
      "qty": 66110,
      "avail": 30992,
      "lock": 4,
      "aisles": 41,
      "topCat": "Beauty"
    },
    {
      "k": "YM",
      "floor": "f1",
      "name": "A1",
      "sku": 931,
      "bins": 828,
      "qty": 4536,
      "avail": 4530,
      "lock": 0,
      "aisles": 5,
      "topCat": "Hobbies & Collections"
    },
    {
      "k": "YZ",
      "floor": "f2",
      "name": "差异/异常区",
      "sku": 438,
      "bins": 10,
      "qty": 2649,
      "avail": 627,
      "lock": 208,
      "aisles": 1,
      "topCat": "Mom & Baby"
    }
  ],
  "categories": [
    {
      "name": "Beauty",
      "qty": 667304,
      "sku": 29580
    },
    {
      "name": "Fashion Accessories",
      "qty": 500441,
      "sku": 20471
    },
    {
      "name": "Home & Living",
      "qty": 333585,
      "sku": 18063
    },
    {
      "name": "Audio",
      "qty": 127968,
      "sku": 8736
    },
    {
      "name": "Watches",
      "qty": 120738,
      "sku": 5575
    },
    {
      "name": "Mobile & Gadgets",
      "qty": 114491,
      "sku": 7133
    },
    {
      "name": "Mom & Baby",
      "qty": 108644,
      "sku": 4859
    },
    {
      "name": "Sports & Outdoors",
      "qty": 101849,
      "sku": 7845
    },
    {
      "name": "Women Clothes",
      "qty": 86584,
      "sku": 4428
    },
    {
      "name": "Spare Parts and Accessories for Vehicles",
      "qty": 76497,
      "sku": 4084
    },
    {
      "name": "Stationery",
      "qty": 73138,
      "sku": 5340
    },
    {
      "name": "Home Appliances",
      "qty": 68671,
      "sku": 4793
    },
    {
      "name": "Health",
      "qty": 68521,
      "sku": 3889
    },
    {
      "name": "Baby & Kids Fashion",
      "qty": 65711,
      "sku": 3782
    },
    {
      "name": "Hobbies & Collections",
      "qty": 58226,
      "sku": 5704
    }
  ],
  "topSkus": [
    {
      "name": "Super Wet Soft Slow Rebound Butter Bar, Squishy Toy for Mood Relief, S",
      "qty": 21293
    },
    {
      "name": "Precision Fit Facial Lymph Brush, Ergonomic Massager for Fatigue Relie",
      "qty": 8196
    },
    {
      "name": "Day & Night Driving Glasses | UV Protection Anti-Glare HD Vision for O",
      "qty": 6277
    },
    {
      "name": "Wood Handle Fruit Vegetable Peeler, Stainless Steel Kitchen Peeling Kn",
      "qty": 5911
    },
    {
      "name": "20g Freckle Cream for Face,  Melasma Dark Spots Wrinkles Blemishes (fr",
      "qty": 5414
    },
    {
      "name": "One Box 60Pcs Balloon Tape, Transparent Removable Double Sided Adhesiv",
      "qty": 5384
    },
    {
      "name": "Universal Strong Shoe Glue - Waterproof Adhesive for Quick Shoe Repair",
      "qty": 4685
    },
    {
      "name": "Three-Color Concealer Palette Long-Lasting Waterproof Makeup for Face ",
      "qty": 4654
    },
    {
      "name": "Zircon Earrings Korean Style Geometric Ear Clips Minimalist Niche Desi",
      "qty": 4636
    },
    {
      "name": "Alloy Eight Point Star Earrings for Women Zircon Luxury Fashion Jewelr",
      "qty": 4622
    },
    {
      "name": "4 Points Eyebrow Pencil 4 Tip Liquid Brow Tattoo Pen Makeup Pen Waterp",
      "qty": 4553
    },
    {
      "name": "DIY Lash Eyelash Comic Style Reusable Single D-Shaped Curled False Eye",
      "qty": 4233
    },
    {
      "name": "Carbon Fiber RFID Wallet - Auto Pop-Up Card Holder With Anti-Theft Pro",
      "qty": 3712
    },
    {
      "name": "Y2K Star Hairpins - 28PCS Cute Side Bang Clips Kids Hair Barrettes For",
      "qty": 3700
    },
    {
      "name": "GECOMO Tip Slant Tweezer – Stainless Steel Precision Tweezers For Eyeb",
      "qty": 3687
    }
  ]
};
