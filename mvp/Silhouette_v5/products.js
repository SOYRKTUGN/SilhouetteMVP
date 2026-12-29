const PRODUCTS = [
    {
        "category": "bottom",
        "name": "Брюки палаццо",
        "brand": "Calliope",
        "color": "Коричневый",
        "price": 3299,
        "url": "https://www.lamoda.ru/p/mp002xw1oq9u/clothes-calliope-bryuki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1OQ9U_38448995_1_v2_2x.jpg",
        "seasons": [
            "autumn",
            "winter"
        ],
        "shapes": [
            "pear",
            "inverse"
        ],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "coat",
        "name": "Тренч",
        "brand": "All We Need",
        "color": "Бежевый",
        "price": 14450,
        "url": "https://www.lamoda.ru/p/mp002xw1oexs/clothes-allweneed-trench/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1OEXS_37923752_1_v2_2x.jpg",
        "seasons": [
            "spring",
            "autumn"
        ],
        "shapes": [
            "oval",
            "rect"
        ],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "dress",
        "name": "Платье миди",
        "brand": "SELA",
        "color": "Голубой",
        "price": 1999,
        "url": "https://www.lamoda.ru/p/mp002xw1lype/clothes-sela-plate/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1LYPE_33807176_1_v2_2x.jpg",
        "seasons": [
            "summer",
            "winter",
            "spring"
        ],
        "shapes": [
            "rect",
            "pear"
        ],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "jacket",
        "name": "Жакет в клетку",
        "brand": "Icemoda",
        "color": "Коричневый",
        "price": 16792,
        "url": "https://www.lamoda.ru/p/mp002xw1qpcb/clothes-icemoda-zhaket/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1QPCB_40368948_1_v2_2x.jpg",
        "seasons": [
            "autumn"
        ],
        "shapes": [
            "rect",
            "inverse"
        ],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "jacket",
        "name": "Удлинённый жакет",
        "brand": "Lana Collection",
        "color": "Бежевый",
        "price": 14990,
        "url": "https://www.lamoda.ru/p/mp002xw1ktwa/clothes-lanacollection-zhaket/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1KTWA_33009185_1_v3_2x.jpg",
        "seasons": [
            "summer",
            "winter"
        ],
        "shapes": [
            "rect",
            "inverse"
        ],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Блуза с V-вырезом",
        "brand": "Calliope",
        "color": "Молочный",
        "price": 3299,
        "url": "https://www.lamoda.ru/p/mp002xw1o290/clothes-calliope-bluza/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1O290_38015652_1_v3_2x.jpg",
        "seasons": [
            "spring",
            "autumn"
        ],
        "shapes": [
            "pear",
            "inverse",
            "oval"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Блуза XENPHANT",
        "brand": "Mango",
        "color": "Бордовый",
        "price": 2450,
        "url": "https://www.lamoda.ru/p/rtlaft334101/clothes-mango-bluza/",
        "image": "https://a.lmcdn.ru/img600x866/R/T/RTLAFT334101_39811130_1_v1_2x.jpg",
        "seasons": [
            "winter",
            "autumn"
        ],
        "shapes": [
            "hour",
            "rect"
        ],
        "goals": [
            2,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Рубашка укороченная",
        "brand": "Befree",
        "color": "Голубой",
        "price": 879,
        "url": "https://www.lamoda.ru/p/mp002xw1nj4j/clothes-befree-rubashka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1NJ4J_37663522_1_v1_2x.jpg",
        "seasons": [
            "summer",
            "spring"
        ],
        "shapes": [
            "hour",
            "rect",
            "pear"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Рубашка прямая",
        "brand": "Lime",
        "color": "Голубой",
        "price": 2999,
        "url": "https://www.lamoda.ru/p/mp002xw1cibi/clothes-lime-rubashka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1CIBI_20805865_1_v6_2x.jpg",
        "seasons": [
            "summer",
            "winter"
        ],
        "shapes": [
            "oval",
            "inverse"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Брюки вельветовые",
        "brand": "Face Code",
        "color": "Серый",
        "price": 4599,
        "url": "https://www.lamoda.ru/p/mp002xw0uhbk/clothes-facecode-bryuki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW0UHBK_29698242_1_v1_2x.jpg",
        "seasons": [
            "summer",
            "winter"
        ],
        "shapes": [
            "rect",
            "hour"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Брюки прямые",
        "brand": "Lalis",
        "color": "Чёрный",
        "price": 7498,
        "url": "https://www.lamoda.ru/p/mp002xw0weck/clothes-lalis-bryuki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW0WECK_30548000_1_v2_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "pear",
            "oval"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Брюки широкие",
        "brand": "Zarina",
        "color": "Бежевый",
        "price": 2399,
        "url": "https://www.lamoda.ru/p/mp002xw1niv8/clothes-zarina-bryuki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1NIV8_37584906_1_v2_2x.jpg",
        "seasons": [
            "spring",
            "autumn"
        ],
        "shapes": [
            "inverse",
            "hour"
        ],
        "goals": [
            0,
            1
        ],
        "store": "Lamoda"
    },
    {
        "category": "jacket",
        "name": "Жакет приталенный",
        "brand": "Veshalka",
        "color": "Бежевый",
        "price": 7143,
        "url": "https://www.lamoda.ru/p/mp002xw1fa7o/clothes-veshalka-zhaket/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1FA7O_26270391_1_v5_2x.jpg",
        "seasons": [
            "spring",
            "autumn"
        ],
        "shapes": [
            "hour",
            "rect",
            "pear"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "jacket",
        "name": "Жакет классический",
        "brand": "Zarina",
        "color": "Чёрный",
        "price": 2299,
        "url": "https://www.lamoda.ru/p/mp002xw1mhc2/clothes-zarina-zhaket/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1MHC2_34230923_1_v4_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "oval",
            "inverse"
        ],
        "goals": [
            1,
            0
        ],
        "store": "Lamoda"
    },
    {
        "category": "jacket",
        "name": "Жакет с баской",
        "brand": "Zarina",
        "color": "Чёрный",
        "price": 5199,
        "url": "https://www.lamoda.ru/p/mp002xw1pdpo/clothes-zarina-zhaket/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1PDPO_39352535_1_v1_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "hour",
            "rect",
            "pear"
        ],
        "goals": [
            2,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "dress",
        "name": "Платье с принтом",
        "brand": "O'STIN",
        "color": "Мультиколор",
        "price": 2361,
        "url": "https://www.lamoda.ru/p/mp002xw1muos/clothes-ostin-plate/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1MUOS_34833921_1_v2_2x.jpg",
        "seasons": [
            "autumn",
            "summer"
        ],
        "shapes": [
            "hour",
            "rect"
        ],
        "goals": [
            2,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "dress",
        "name": "Платье миди",
        "brand": "Lime",
        "color": "Коричневый",
        "price": 4999,
        "url": "https://www.lamoda.ru/p/mp002xw1orhg/clothes-lime-plate/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1ORHG_38253989_1_v2_2x.jpg",
        "seasons": [
            "autumn",
            "winter"
        ],
        "shapes": [
            "hour",
            "pear"
        ],
        "goals": [
            1,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "dress",
        "name": "Платье на пуговицах",
        "brand": "Lime",
        "color": "Коричневый",
        "price": 2999,
        "url": "https://www.lamoda.ru/p/mp002xw1owra/clothes-lime-plate/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1OWRA_38449848_1_v2_2x.jpg",
        "seasons": [
            "autumn",
            "spring"
        ],
        "shapes": [
            "inverse",
            "oval"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Балетки",
        "brand": "Saivvila",
        "color": "Голубой",
        "price": 607,
        "url": "https://www.lamoda.ru/p/mp002xw1kbur/shoes-saivvila-baletki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1KBUR_33535848_1_v1_2x.jpg",
        "seasons": [
            "summer",
            "spring"
        ],
        "shapes": [],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Балетки Mary Jane",
        "brand": "May Vian",
        "color": "Чёрный",
        "price": 1899,
        "url": "https://www.lamoda.ru/p/mp002xw1j8ap/shoes-mayvian-baletki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1J8AP_28265542_1_v1_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Балетки",
        "brand": "Ekonika",
        "color": "Коричневый",
        "price": 10990,
        "url": "https://www.lamoda.ru/p/mp002xw1mee6/shoes-ekonika-baletki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1MEE6_34767878_1_v1_2x.jpg",
        "seasons": [
            "autumn",
            "spring"
        ],
        "shapes": [],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bag",
        "name": "Сумка DENIZT",
        "brand": "Mango",
        "color": "Бежевый",
        "price": 6999,
        "url": "https://www.lamoda.ru/p/rtlafk977301/bags-mango-sumka-i-brelok/",
        "image": "https://a.lmcdn.ru/img600x866/R/T/RTLAFK977301_35355863_1_v1_2x.jpg",
        "seasons": [
            "spring",
            "autumn"
        ],
        "shapes": [],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bag",
        "name": "Сумка с ручкой",
        "brand": "Salamander",
        "color": "Коричневый",
        "price": 2051,
        "url": "https://www.lamoda.ru/p/mp002xw0ulr7/bags-salamander-sumka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW0ULR7_29636023_1_v1_2x.jpg",
        "seasons": [
            "autumn",
            "spring"
        ],
        "shapes": [],
        "goals": [
            1,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "bag",
        "name": "Сумка на плечо",
        "brand": "David Jones",
        "color": "Чёрный",
        "price": 2833,
        "url": "https://www.lamoda.ru/p/mp002xw1o21c/bags-davidjones-sumka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1O21C_37908439_1_v3_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Прямые брюки",
        "brand": "O'STIN",
        "color": "Бордовый",
        "price": 2644,
        "url": "https://www.lamoda.ru/p/mp002xw1njx8/clothes-ostin-bryuki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1NJX8_37910702_1_v2.jpg",
        "seasons": [
            "winter",
            "autumn"
        ],
        "shapes": [
            "oval",
            "pear"
        ],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Джинсы",
        "brand": "Zarina",
        "color": "Синий",
        "price": 1799,
        "url": "https://www.lamoda.ru/p/mp002xw1mk9h/clothes-zarina-dzhinsy/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1MK9H_34661948_1_v1_2x.jpg",
        "seasons": [
            "summer",
            "winter"
        ],
        "shapes": [
            "hour",
            "inverse"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Футболка",
        "brand": "O'STIN",
        "color": "Белый",
        "price": 849,
        "url": "https://www.lamoda.ru/p/mp002xw1p1yb/clothes-ostin-futbolka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1P1YB_39069230_1_v3.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "oval",
            "rect"
        ],
        "goals": [
            0,
            2,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Полусапоги",
        "brand": "Camille",
        "color": "Чёрный",
        "price": 7199,
        "url": "https://www.lamoda.ru/p/mp002xw0vxts/shoes-camille-polusapogi/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW0VXTS_30342853_1_v2_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "bag",
        "name": "Сумка",
        "brand": "DBR",
        "color": "Чёрный",
        "price": 22330,
        "url": "https://www.lamoda.ru/p/mp002xw1j0jq/bags-dbr-sumka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1J0JQ_28105412_1_v2_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Сапоги",
        "brand": "Saivvila",
        "color": "Коричневый",
        "price": 14799,
        "url": "https://www.lamoda.ru/p/mp002xw0wcvt/shoes-saivvila-sapogi/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW0WCVT_30721052_1_v1_2x.jpg",
        "seasons": [
            "autumn",
            "spring"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Джемпер",
        "brand": "O'STIN",
        "color": "Белый",
        "price": 1888,
        "url": "https://www.lamoda.ru/p/mp002xw1nlj9/clothes-ostin-dzhemper/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1NLJ9_37860999_1_v1_2x.jpg",
        "seasons": [
            "summer",
            "winter"
        ],
        "shapes": [
            "pear",
            "inverse"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Джинсы BLANCA",
        "brand": "Mango",
        "color": "Синий",
        "price": 5999,
        "url": "https://www.lamoda.ru/p/rtlafo040501/clothes-mango-dzhinsy/",
        "image": "https://a.lmcdn.ru/img600x866/R/T/RTLAFO040501_37953220_1_v1_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "pear",
            "oval"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Ботильоны",
        "brand": "Wysh",
        "color": "Чёрный",
        "price": 14990,
        "url": "https://www.lamoda.ru/p/mp002xw0u95r/shoes-wysh-botilony/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW0U95R_29264574_1_v2_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            1,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Футболка",
        "brand": "Zarina",
        "color": "Коричневый",
        "price": 679,
        "url": "https://www.lamoda.ru/p/mp002xw1mvfy/clothes-zarina-futbolka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1MVFY_34823774_1_v2_2x.jpg",
        "seasons": [
            "spring",
            "autumn",
            "summer"
        ],
        "shapes": [
            "hour",
            "rect"
        ],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Юбка",
        "brand": "Govorili",
        "color": "Чёрный",
        "price": 4490,
        "url": "https://www.lamoda.ru/p/mp002xw1ouux/clothes-govorili-yubka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1OUUX_38482008_1_v3_2x.jpg",
        "seasons": [
            "winter"
        ],
        "shapes": [
            "inverse",
            "hour"
        ],
        "goals": [
            2,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Кроссовки",
        "brand": "Iceberg",
        "color": "Бежевый",
        "price": 31500,
        "url": "https://www.lamoda.ru/p/rtlafp851301/shoes-iceberg-krossovki/",
        "image": "https://a.lmcdn.ru/img600x866/R/T/RTLAFP851301_39342871_1_v1_2x.jpg",
        "seasons": [
            "spring",
            "autumn"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "jacket",
        "name": "Приталенный жилет",
        "brand": "Lime",
        "color": "Чёрный",
        "price": 5599,
        "url": "https://www.lamoda.ru/p/mp002xw1pvms/clothes-lime-zhilet/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1PVMS_39588086_1_v4_2x.jpg",
        "seasons": [
            "winter"
        ],
        "shapes": [
            "hour",
            "rect"
        ],
        "goals": [
            1,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Туфли",
        "brand": "Wysh",
        "color": "Красный",
        "price": 9990,
        "url": "https://www.lamoda.ru/p/mp002xw1o12s/shoes-wysh-tufli/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1O12S_37722120_1_v2_2x.jpg",
        "seasons": [
            "winter",
            "spring"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            1,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "jacket",
        "name": "Жакет ICONIC",
        "brand": "Zarina",
        "color": "Серый",
        "price": 2799,
        "url": "https://www.lamoda.ru/p/mp002xw1npwe/clothes-zarina-zhaket/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1NPWE_37660514_1_v2_2x.jpg",
        "seasons": [
            "summer",
            "winter"
        ],
        "shapes": [
            "pear",
            "hour"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "dress",
        "name": "Платье Nuar",
        "brand": "O'STIN",
        "color": "Чёрный",
        "price": 8399,
        "url": "https://www.lamoda.ru/p/mp002xw1pxv9/clothes-ostin-plate/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1PXV9_40167379_1_v2.jpg",
        "seasons": [
            "winter"
        ],
        "shapes": [
            "inverse",
            "hour"
        ],
        "goals": [
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Ботильоны",
        "brand": "Francesco Donni",
        "color": "Чёрный",
        "price": 8183,
        "url": "https://www.lamoda.ru/p/mp002xw1pudr/shoes-francescodonni-botilony/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1PUDR_39693046_1_v2_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bag",
        "name": "Комплект сумок и кошельков",
        "brand": "Guess",
        "color": "Чёрный",
        "price": 13129,
        "url": "https://www.lamoda.ru/p/rtlafs449201/bags-guess-sumki-sht-i-koshelki-sht/",
        "image": "https://a.lmcdn.ru/img600x866/R/T/RTLAFS449201_39833374_1_v1_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Свитер",
        "brand": "Zarina",
        "color": "Коричневый",
        "price": 2199,
        "url": "https://www.lamoda.ru/p/mp002xw1nvrc/clothes-zarina-sviter/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1NVRC_37834425_1_v2_2x.jpg",
        "seasons": [
            "autumn",
            "spring"
        ],
        "shapes": [
            "pear",
            "rect"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Джемпер",
        "brand": "O'STIN",
        "color": "Коричневый",
        "price": 1574,
        "url": "https://www.lamoda.ru/p/mp002xw1nlh2/clothes-ostin-dzhemper/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1NLH2_37862680_1_v1_2x.jpg",
        "seasons": [
            "autumn",
            "winter"
        ],
        "shapes": [
            "oval",
            "inverse"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "coat",
        "name": "Однобортное пальто",
        "brand": "Love Republic",
        "color": "Бежевый",
        "price": 22999,
        "url": "https://www.lamoda.ru/p/mp002xw1oigr/clothes-loverepublic-palto-odnobortnoe/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1OIGR_38113734_1_v2.jpg",
        "seasons": [
            "autumn",
            "spring"
        ],
        "shapes": [
            "oval",
            "pear"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Джемпер",
        "brand": "O'STIN",
        "color": "Коричневый",
        "price": 1888,
        "url": "https://www.lamoda.ru/p/mp002xw1nljf/clothes-ostin-dzhemper/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1NLJF_37862692_1_v1_2x.jpg",
        "seasons": [
            "autumn",
            "spring"
        ],
        "shapes": [
            "hour",
            "inverse"
        ],
        "goals": [
            0,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "top",
        "name": "Джемпер",
        "brand": "Zarina",
        "color": "Розовый",
        "price": 1959,
        "url": "https://www.lamoda.ru/p/mp002xw1ovt5/clothes-zarina-dzhemper/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1OVT5_38374770_1_v2_2x.jpg",
        "seasons": [
            "summer",
            "spring"
        ],
        "shapes": [
            "rect",
            "pear"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Сапоги",
        "brand": "Abricot",
        "color": "Чёрный",
        "price": 8590,
        "url": "https://www.lamoda.ru/p/mp002xw0vcla/shoes-abricot-sapogi/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW0VCLA_30065659_1_v1_2x.jpg",
        "seasons": [
            "winter",
            "summer"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Брюки",
        "brand": "Alisia Fiori",
        "color": "Серый",
        "price": 14755,
        "url": "https://www.lamoda.ru/p/mp002xw1pth2/clothes-alisiafiori-bryuki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1PTH2_39467087_1_v2_2x.jpg",
        "seasons": [
            "summer",
            "winter"
        ],
        "shapes": [
            "inverse",
            "rect"
        ],
        "goals": [
            1,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Юбка",
        "brand": "O'STIN",
        "color": "Чёрный",
        "price": 3378,
        "url": "https://www.lamoda.ru/p/mp002xw1mz2r/clothes-ostin-yubka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1MZ2R_35121408_1_v2_2x.jpg",
        "seasons": [
            "winter"
        ],
        "shapes": [
            "hour",
            "oval"
        ],
        "goals": [
            2,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Юбка",
        "brand": "Wonderclo",
        "color": "Серый",
        "price": 5550,
        "url": "https://www.lamoda.ru/p/mp002xw1p5nv/clothes-wonderclo-yubka/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1P5NV_38788865_1_v2_2x.jpg",
        "seasons": [
            "summer",
            "winter"
        ],
        "shapes": [
            "pear",
            "oval"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "coat",
        "name": "Двубортное пальто",
        "brand": "O'STIN",
        "color": "Бежевый",
        "price": 16799,
        "url": "https://www.lamoda.ru/p/mp002xw1nhta/clothes-ostin-palto-dvubortnoe/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1NHTA_38362293_1_v2.jpg",
        "seasons": [
            "spring",
            "summer"
        ],
        "shapes": [
            "rect",
            "inverse"
        ],
        "goals": [
            1,
            3
        ],
        "store": "Lamoda"
    },
    {
        "category": "bottom",
        "name": "Джинсы",
        "brand": "Lime",
        "color": "Синий",
        "price": 3999,
        "url": "https://www.lamoda.ru/p/mp002xw1pvrd/clothes-lime-dzhinsy/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1PVRD_39578196_1_v3_2x.jpg",
        "seasons": [
            "summer",
            "spring"
        ],
        "shapes": [
            "oval",
            "hour"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "dress",
        "name": "Платье",
        "brand": "Incanto",
        "color": "Чёрный",
        "price": 16999,
        "url": "https://www.lamoda.ru/p/mp002xw1ontj/clothes-incanto-plate/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1ONTJ_38752621_1_v2_2x.jpg",
        "seasons": [
            "winter"
        ],
        "shapes": [
            "hour",
            "rect"
        ],
        "goals": [
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "coat",
        "name": "Пуховик",
        "brand": "Marmalato",
        "color": "Коричневый",
        "price": 19990,
        "url": "https://www.lamoda.ru/p/mp002xw1oez5/clothes-marmalato-pukhovik/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW1OEZ5_38761144_1_v3.jpg",
        "seasons": [
            "autumn",
            "winter"
        ],
        "shapes": [
            "pear",
            "rect"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    },
    {
        "category": "shoes",
        "name": "Ботинки",
        "brand": "Ecco",
        "color": "Коричневый",
        "price": 11120,
        "url": "https://www.lamoda.ru/p/mp002xw0gbv4/shoes-ecco-botinki/",
        "image": "https://a.lmcdn.ru/img600x866/M/P/MP002XW0GBV4_29155682_1_v1_2x.jpg",
        "seasons": [
            "autumn",
            "spring"
        ],
        "shapes": [
            "hour",
            "pear",
            "rect",
            "oval",
            "inverse"
        ],
        "goals": [
            0,
            2
        ],
        "store": "Lamoda"
    }
];
// Удаляем верхнюю одежду, сумки и обувь

for (let i = PRODUCTS.length - 1; i >= 0; i--) {
    if (["coat", "shoes", "bag", "outerwear", "accessory"].includes(PRODUCTS[i].category)) {
        PRODUCTS.splice(i, 1);
    }
}

// Добавляем новые позиции одежды

{
    const newClothes = [
        // ЮБКИ

        ["bottom", "Трикотажная юбка миди", "Lime", "Молочный", 1599,
            "mp002xw0ukii/clothes-lime-yubka",
            "MP002XW0UKII_29634463_1_v2_2x.jpg",
            ["spring", "autumn"], ["hour", "rect", "inverse"], [0, 1, 3]],

        ["bottom", "Юбка миди с рюшей", "Lime", "Бежевый", 1599,
            "mp002xw1k97a/clothes-lime-yubka",
            "MP002XW1K97A_32695104_1_v2_2x.jpg",
            ["spring", "autumn"], ["hour", "rect", "inverse"], [0, 2, 3]],

        ["bottom", "Юбка New Retro Glam", "Befree", "Коричневый", 1169,
            "mp002xw1d9u2/clothes-befree-yubka",
            "MP002XW1D9U2_31674818_1_v1_2x.jpg",
            ["autumn", "spring"], ["hour", "inverse", "pear"], [0, 2, 3]],

        // ДЖИНСЫ

        ["bottom", "Широкие джинсы Wide Leg", "Befree", "Голубой", 2529,
            "mp002xw1kl3p/clothes-befree-dzhinsy",
            "MP002XW1KL3P_33099758_1_v2.jpg",
            ["summer", "spring"], ["pear", "hour", "rect"], [0, 1, 3]],

        ["bottom", "Джинсы", "Zarina", "Синий", 1699,
            "mp002xw1o37y/clothes-zarina-dzhinsy",
            "MP002XW1O37Y_38357901_1_v1_2x.jpg",
            ["summer", "winter"], ["pear", "hour", "rect", "oval"], [0, 1]],

        ["bottom", "Джинсы", "Zarina", "Бирюзовый", 3999,
            "mp002xw1r593/clothes-zarina-dzhinsy",
            "MP002XW1R593_42505721_1_v1_2x.jpg",
            ["spring", "summer"], ["rect", "inverse", "hour"], [0, 2]],

        ["bottom", "Коричневые джинсы", "Zarina", "Коричневый", 3599,
            "mp002xw1qw3w/clothes-zarina-dzhinsy",
            "MP002XW1QW3W_42087226_1_v1_2x.jpg",
            ["autumn", "spring"], ["pear", "rect", "hour"], [0, 1]],

        // БРЮКИ

        ["bottom", "Классические брюки", "Zarina", "Серый", 2099,
            "mp002xw1pt2u/clothes-zarina-bryuki",
            "MP002XW1PT2U_39637776_1_v2_2x.jpg",
            ["summer", "winter"], ["pear", "oval", "hour"], [0, 3]],

        ["bottom", "Чёрные брюки", "Zarina", "Чёрный", 2199,
            "mp002xw1pt2v/clothes-zarina-bryuki",
            "MP002XW1PT2V_39637780_1_v2_2x.jpg",
            ["winter", "autumn"], ["hour", "pear", "oval", "rect"], [0, 3]],

        ["bottom", "Коричневые брюки", "Zarina", "Коричневый", 2199,
            "mp002xw1pt2r/clothes-zarina-bryuki",
            "MP002XW1PT2R_39628715_1_v2_2x.jpg",
            ["autumn", "spring"], ["pear", "hour", "rect"], [0, 3]],

        // ПЛАТЬЯ

        ["dress", "Вязаное платье мини", "O'STIN", "Серый", 3936,
            "mp002xw1nlui/clothes-ostin-plate",
            "MP002XW1NLUI_42488634_1_v2_2x.jpg",
            ["winter", "summer"], ["rect", "oval", "hour"], [0, 1, 2]],

        ["dress", "Платье-трапеция", "Befree", "Розовый", 1169,
            "mp002xw1ln5d/clothes-befree-plate",
            "MP002XW1LN5D_33744985_1_v20_2x.jpg",
            ["spring", "summer"], ["pear", "rect", "inverse"], [0, 2]],

        ["dress", "Фиолетовое платье", "Befree", "Фиолетовый", 1319,
            "mp002xw1l5r6/clothes-befree-plate",
            "MP002XW1L5R6_33642399_1_v1_2x.jpg",
            ["summer", "winter"], ["hour", "rect", "pear"], [0, 2]],

        // РУБАШКИ

        ["top", "Голубая рубашка", "Zarina", "Голубой", 2199,
            "mp002xw1qbpl/clothes-zarina-rubashka",
            "MP002XW1QBPL_40227497_1_v1_2x.jpg",
            ["summer", "spring"], ["pear", "rect", "oval"], [0, 1, 3]],

        ["top", "Рубашка", "Zarina", "Голубой", 3999,
            "mp002xw1r87t/clothes-zarina-rubashka",
            "MP002XW1R87T_42483080_1_v1_2x.jpg",
            ["summer", "winter"], ["pear", "hour", "rect"], [0, 3]],

        ["top", "Белая базовая рубашка", "Zarina", "Белый", 999,
            "mp002xw1law7/clothes-zarina-rubashka",
            "MP002XW1LAW7_33521283_1_v2_2x.jpg",
            ["winter", "summer", "spring", "autumn"],
            ["hour", "pear", "rect", "oval", "inverse"], [0, 1, 3]],

        // БЛУЗЫ

        ["top", "Белая блуза", "Zarina", "Белый", 2999,
            "mp002xw1r86q/clothes-zarina-bluza",
            "MP002XW1R86Q_42476084_1_v1_2x.jpg",
            ["winter", "summer"], ["hour", "pear", "rect"], [0, 2, 3]],

        ["top", "Коричневая блуза", "Zarina", "Коричневый", 1299,
            "mp002xw1pqov/clothes-zarina-bluza",
            "MP002XW1PQOV_39407743_1_v2_2x.jpg",
            ["autumn", "spring"], ["hour", "pear", "rect"], [0, 2, 3]],

        ["top", "Молочная блуза", "Zarina", "Молочный", 1799,
            "mp002xw1n0wy/clothes-zarina-bluza",
            "MP002XW1N0WY_35765438_1_v1_2x.jpg",
            ["spring", "autumn"], ["pear", "hour", "inverse"], [0, 2, 3]],

        // ТОПЫ

        ["top", "Трикотажный топ", "Lime", "Чёрный", 2599,
            "mp002xw1pvq2/clothes-lime-top",
            "MP002XW1PVQ2_39577992_1_v2_2x.jpg",
            ["winter", "autumn"], ["hour", "rect", "pear"], [0, 2, 3]],

        ["top", "Топ Bali Vibes", "Befree", "Зелёный", 899,
            "mp002xw1l5kc/clothes-befree-top",
            "MP002XW1L5KC_33619547_1_v2.jpg",
            ["spring", "autumn"], ["hour", "pear", "rect"], [0, 1, 2]],

        ["top", "Летний топ Bali Vibes", "Befree", "Жёлтый", 899,
            "mp002xw1l5ke/clothes-befree-top",
            "MP002XW1L5KE_33616964_1_v2.jpg",
            ["spring", "autumn"], ["pear", "hour", "rect"], [0, 1, 2]],

        ["top", "Белый топ Thailand", "Befree", "Белый", 599,
            "mp002xw1laer/clothes-befree-top",
            "MP002XW1LAER_33567353_1_v1_2x.jpg",
            ["spring", "summer", "winter"], ["hour", "rect", "pear"], [0, 1, 2]],

        // ФУТБОЛКИ

        ["top", "Белая футболка Commandos", "Befree", "Белый", 1169,
            "mp002xw1pc2w/clothes-befree-futbolka",
            "MP002XW1PC2W_38973947_1_v3.jpg",
            ["spring", "summer", "autumn", "winter"],
            ["hour", "pear", "rect", "oval", "inverse"], [0, 1]],

        ["top", "Бежевая футболка Commandos", "Befree", "Бежевый", 1234,
            "mp002xw1pc2x/clothes-befree-futbolka",
            "MP002XW1PC2X_38973953_1_v2.jpg",
            ["spring", "autumn"], ["hour", "pear", "rect", "oval"], [0, 1]],

        ["top", "Розовая футболка", "Befree", "Розовый", 599,
            "mp002xw1l5m9/clothes-befree-futbolka",
            "MP002XW1L5M9_33567047_1_v1_2x.jpg",
            ["spring", "summer"], ["hour", "pear", "rect", "inverse"], [0, 1]],

        ["top", "Футболка New Power Dressing", "Befree", "Жёлтый", 599,
            "mp002xw1mxwb/clothes-befree-futbolka",
            "MP002XW1MXWB_35036669_1_v2.jpg",
            ["spring", "autumn"], ["pear", "rect", "hour"], [0, 1]],

        // ДЖЕМПЕРЫ И СВИТЕРЫ

        ["top", "Шерстяной джемпер", "Lime", "Молочный", 6999,
            "mp002xw1pbwj/clothes-lime-dzhemper",
            "MP002XW1PBWJ_39257144_1_v1_2x.jpg",
            ["spring", "autumn"], ["pear", "rect", "oval"], [0, 1, 3]],

        ["top", "Зелёный джемпер", "Zarina", "Зелёный", 3599,
            "mp002xw1qqwh/clothes-zarina-dzhemper",
            "MP002XW1QQWH_41879901_1_v3_2x.jpg",
            ["autumn", "spring"], ["pear", "hour", "rect", "oval"], [0, 1, 3]],

        // КАРДИГАНЫ

        ["top", "Молочный кардиган", "Zarina", "Молочный", 2599,
            "mp002xw1qy26/clothes-zarina-kardigan",
            "MP002XW1QY26_42482919_1_v1_2x.jpg",
            ["spring", "autumn"], ["pear", "rect", "hour"], [0, 1, 3]],

        ["top", "Серый кардиган", "Zarina", "Серый", 2399,
            "mp002xw1pw9q/clothes-zarina-kardigan",
            "MP002XW1PW9Q_40232356_1_v2_2x.jpg",
            ["summer", "winter"], ["oval", "pear", "rect", "hour"], [0, 1, 3]],

        ["top", "Розовый кардиган", "Zarina", "Розовый", 2599,
            "mp002xw1qy28/clothes-zarina-kardigan",
            "MP002XW1QY28_42286936_1_v1_2x.jpg",
            ["summer", "spring"], ["hour", "pear", "rect"], [0, 1, 2]]
    ];

    newClothes.forEach(item => {
        const [
            category, name, brand, color, price,
            link, photo, seasons, shapes, goals
        ] = item;

        const product = {
            category: category,
            name: name,
            brand: brand,
            color: color,
            price: price,
            url: `https://www.lamoda.ru/p/${link}/`,
            image: `https://a.lmcdn.ru/img600x866/M/P/${photo}`,
            seasons: seasons,
            shapes: shapes,
            goals: goals,
            store: "Lamoda"
        };

        // Не добавляем повторяющиеся товары
        if (!PRODUCTS.some(p => p.url === product.url)) {
            PRODUCTS.push(product);
        }
    });
}
// ДОПОЛНИТЕЛЬНЫЙ КАТАЛОГ SILHOUETTE

{
    const newClothes = [

        // РУБАШКИ И БЛУЗЫ

        ["top", "Блуза с V-вырезом", "Katy Pretty", "Голубой", 4933,
        "mp002xw1n6wb/clothes-katypretty-bluza/",
        "MP002XW1N6WB_35158744_1_v2_2x.jpg", "ps", "phr", "012"],

        ["top", "Рубашка в полоску", "Annen", "Голубой", 4599,
        "mp002xw1l6cw/clothes-annen-rubashka/",
        "MP002XW1L6CW_33260011_1_v2_2x.jpg", "ps", "iro", "023"],

        ["top", "Бежевая рубашка", "Снежная Королева", "Бежевый", 2540,
        "mp002xw1elgb/clothes-snezhnayakoroleva-rubashka/",
        "MP002XW1ELGB_32776141_1_v1_2x.jpg", "pa", "pr", "013"],

        ["top", "Рубашка оверсайз в клетку", "Trendy Truth", "Бежевый", 4690,
        "mp002xw1nzqp/clothes-trendytruth-rubashka/",
        "MP002XW1NZQP_38206487_1_v3_2x.jpg", "pa", "pro", "023"],

        ["top", "Хлопковая рубашка", "SELA", "Бежевый", 2599,
        "mp002xw1emee/clothes-sela-rubashka/",
        "MP002XW1EMEE_32088041_1_v2_2x.jpg", "pa", "iro", "0123"],

        ["top", "Свободная белая блуза", "Lime", "Белый", 3999,
        "mp002xw1iz03/clothes-lime-bluza/",
        "MP002XW1IZ03_27955285_1_v2_2x.jpg", "sw", "pro", "023"],

        ["top", "Блуза в полоску", "IDOL", "Белый", 8990,
        "mp002xw1oiw9/clothes-idol-bluza/",
        "MP002XW1OIW9_38247366_1_v2_2x.jpg", "sw", "pro", "013"],


        // КАРДИГАНЫ И ДЖЕМПЕРЫ

        ["top", "Ажурный кардиган", "Top Top", "Светло-розовый", 6990,
        "mp002xw1drsg/clothes-toptop-kardigan/",
        "MP002XW1DRSG_31705629_1_v2_2x.jpg", "ps", "phr", "023"],

        ["top", "Укороченный кардиган", "Magliera", "Розовый", 9900,
        "mp002xw1nnce/clothes-magliera-kardigan/",
        "MP002XW1NNCE_38093938_1_v2_2x.jpg", "ps", "phr", "023"],

        ["top", "Джемпер с объёмными рукавами", "Calliope", "Бежевый", 2799,
        "mp002xw1q7cj/clothes-calliope-dzhemper/",
        "MP002XW1Q7CJ_40232954_1_v2_2x.jpg", "pa", "phr", "023"],

        ["top", "Бежевый джемпер", "Suara Femme", "Бежевый", 7000,
        "mp002xw1p6gy/clothes-suarafemme-dzhemper/",
        "MP002XW1P6GY_38802789_1_v2_2x.jpg", "pa", "pr", "023"],

        ["top", "Удлинённый джемпер с кружевом", "Katy Pretty", "Бежевый", 6650,
        "mp002xw1qoyf/clothes-katypretty-dzhemper/",
        "MP002XW1QOYF_42193577_1_v2_2x.jpg", "pa", "iro", "023"],

        ["top", "Джемпер с V-вырезом", "Calliope", "Голубой", 3999,
        "mp002xw1q7c3/clothes-calliope-dzhemper/",
        "MP002XW1Q7C3_40233036_1_v2_2x.jpg", "ps", "ihro", "0123"],

        ["top", "Джемпер с цветочным декором", "AS&TA", "Голубой", 7390,
        "mp002xw1p4ck/clothes-asta-dzhemper/",
        "MP002XW1P4CK_39481979_1_v2_2x.jpg", "ps", "phr", "023"],


        // БРЮКИ, ДЖИНСЫ И ЮБКИ

        ["bottom", "Широкие прямые брюки", "Леди Каприз", "Бежевый", 7900,
        "mp002xw1qtp7/clothes-ledikapriz-bryuki/",
        "MP002XW1QTP7_40808972_1_v5_2x.jpg", "pa", "pihro", "0123"],

        ["bottom", "Джинсы с высокой посадкой", "Sandrine", "Голубой", 2659,
        "mp002xw1dqrc/clothes-sandrine-dzhinsy/",
        "MP002XW1DQRC_31583729_1_v3_2x.jpg", "ps", "phr", "023"],

        ["bottom", "Юбка миди А-силуэта", "Top Top", "Коричневый", 7990,
        "mp002xw1epio/clothes-toptop-yubka/",
        "MP002XW1EPIO_32305153_1_v2_2x.jpg", "a", "pihr", "0123"],

        ["bottom", "Чёрные прямые брюки", "Снежная Королева", "Чёрный", 3950,
        "mp002xw1mu3w/clothes-snezhnayakoroleva-bryuki/",
        "MP002XW1MU3W_36682790_1_v1_2x.jpg", "w", "pihro", "0123"],

        ["bottom", "Костюмные широкие брюки", "Muted", "Серый", 5778,
        "mp002xw0vqc2/clothes-muted-bryuki/",
        "MP002XW0VQC2_30114478_1_v3_2x.jpg", "sw", "ihr", "013"],

        ["bottom", "Широкие чёрные брюки", "Muted", "Чёрный", 7590,
        "mp002xw0vqc5/clothes-muted-bryuki/",
        "MP002XW0VQC5_30114497_1_v3_2x.jpg", "w", "ihr", "013"],

        ["bottom", "Прямые бежевые джинсы", "Brusnika", "Бежевый", 8000,
        "xd001xw0675f/clothes-brusnika-dzhinsy/",
        "XD001XW0675F_38191257_1_v2_2x.jpg", "pa", "pihro", "023"],

        ["bottom", "Прямые джинсы с высокой посадкой", "Emka", "Тёмно-синий", 13990,
        "mp002xw0g5xx/clothes-emka-dzhinsy/",
        "MP002XW0G5XX_28711444_1_v2_2x.jpg", "sw", "pihro", "023"],


        // ЖАКЕТЫ И ЖИЛЕТЫ

        ["jacket", "Двубортный жакет", "ПодругаДруга", "Пыльная роза", 9990,
        "mp002xw1nqsi/clothes-podrugadruga-zhaket/",
        "MP002XW1NQSI_37858570_1_v2_2x.jpg", "s", "pr", "013"],

        ["jacket", "Свободный однобортный жакет", "Rozhkova", "Серый", 23500,
        "mp002xw1nqn6/clothes-rozhkova-zhaket/",
        "MP002XW1NQN6_37674514_1_v2.jpg", "sw", "pro", "013"],

        ["jacket", "Удлинённый жилет с поясом", "Junberg", "Бежевый", 6340,
        "mp002xw1qadv/clothes-junberg-zhilet/",
        "MP002XW1QADV_39925998_1_v2_2x.jpg", "pa", "ihro", "013"],

        ["jacket", "Коричневый жакет", "Re Reserved", "Коричневый", 2399,
        "mp002xw0u214/clothes-rereserved-zhaket/",
        "MP002XW0U214_29369437_1_v1_2x.jpg", "a", "pr", "013"],

        ["jacket", "Приталенный двубортный жакет", "Леди Каприз", "Коричневый", 11900,
        "mp002xw1qrk6/clothes-ledikapriz-zhaket/",
        "MP002XW1QRK6_40427332_1_v4_2x.jpg", "a", "phr", "013"],

        ["jacket", "Жакет Amelie", "Mi55 i5", "Коричневый", 22900,
        "mp002xw1pn1g/clothes-mi55i5-zhaket/",
        "MP002XW1PN1G_39577266_1_v2_2x.jpg", "a", "pr", "013"],


        // ПЛАТЬЯ

        ["dress", "Вельветовое платье миди", "MissCora", "Зелёный", 5500,
        "mp002xw0vll9/clothes-misscora-plate/",
        "MP002XW0VLL9_30027088_1_v9_2x.jpg", "a", "ihro", "123"],

        ["dress", "Платье с драпировкой", "Savage", "Зелёный", 1599,
        "mp002xw1cwsn/clothes-savage-plate/",
        "MP002XW1CWSN_31067980_1_v2_2x.jpg", "aw", "phr", "12"],

        ["dress", "Атласное платье миди", "Pompa", "Тёмно-зелёный", 17885,
        "xd001xw04s8l/clothes-pompa-plate/",
        "XD001XW04S8L_33598067_1_v2_2x.jpg", "aw", "pihr", "12"],

        ["dress", "Платье-футляр", "M.Reason", "Бежевый", 25990,
        "mp002xw0g6w8/clothes-mreason-plate/",
        "MP002XW0G6W8_28721749_1_v3.jpg", "pa", "hr", "12"],

        ["dress", "Платье миди с драпировкой", "Savage", "Бежевый", 1899,
        "mp002xw1cwso/clothes-savage-plate/",
        "MP002XW1CWSO_31067988_1_v2_2x.jpg", "pa", "phr", "12"]
    ];


    // РАСШИФРОВКА ЦВЕТОТИПОВ

    const seasonCodes = {
        p: "spring",
        s: "summer",
        a: "autumn",
        w: "winter"
    };


    // РАСШИФРОВКА ТИПОВ ФИГУРЫ

    const shapeCodes = {
        p: "pear",
        i: "inverse",
        h: "hour",
        r: "rect",
        o: "oval"
    };


    // ДОБАВЛЕНИЕ ТОВАРОВ

    newClothes.forEach(item => {

        const [
            category,
            name,
            brand,
            color,
            price,
            path,
            imageFile,
            season,
            shape,
            goals
        ] = item;

        const product = {
            category,
            name,
            brand,
            color,
            price,

            url: "https://www.lamoda.ru/p/" + path,

            image:
                "https://a.lmcdn.ru/img600x866/" +
                imageFile[0] + "/" +
                imageFile[1] + "/" +
                imageFile,

            seasons: [...season].map(
                code => seasonCodes[code]
            ),

            shapes: [...shape].map(
                code => shapeCodes[code]
            ),

            goals: [...goals].map(Number),

            store: "Lamoda"
        };

        // Не добавляем одинаковые товары повторно

        if (!PRODUCTS.some(p => p.url === product.url)) {
            PRODUCTS.push(product);
        }

    });
}
// ДОПОЛНИТЕЛЬНАЯ КОЛЛЕКЦИЯ SILHOUETTE

{
    const newCollection = [

        // РУБАШКИ И БЛУЗЫ

        ["top", "Кружевная блуза-корсет", "Immodest", "Бордовый", 9600,
            "mp002xw1rc4d/clothes-immodest-bluza/",
            "MP002XW1RC4D_42354128_1_v5_2x.jpg",
            ["winter"], ["hour", "rect"], [2, 3]],

        ["top", "Блуза с драпировкой", "Lookbalance", "Бордовый", 6883,
            "mp002xw1qvze/clothes-lookbalance-bluza/",
            "MP002XW1QVZE_41309058_1_v3_2x.jpg",
            ["winter", "autumn"], ["pear", "hour", "rect"], [1, 2]],

        ["top", "Блуза с объёмными рукавами", "Calliope", "Бордовый", 2599,
            "mp002xw1qmun/clothes-calliope-bluza/",
            "MP002XW1QMUN_40299380_1_v2_2x.jpg",
            ["winter", "autumn"], ["pear", "rect"], [0, 1, 2]],

        ["top", "Приталенная блуза с драпировкой", "Charuel", "Коралловый", 16990,
            "mp002xw1fp4s/clothes-charuel-bluza/",
            "MP002XW1FP4S_26469443_1_v2_2x.jpg",
            ["spring"], ["hour", "pear", "rect"], [1, 2]],

        ["top", "Хлопковая рубашка оверсайз", "Top Collection", "Жёлтый", 4874,
            "mp002xw1ldi6/clothes-topcollection-rubashka/",
            "MP002XW1LDI6_33528374_1_v7_2x.jpg",
            ["spring"], ["pear", "rect", "oval"], [0, 2, 3]],

        ["top", "Рубашка прямого силуэта", "Annen", "Жёлтый", 4299,
            "mp002xw1e0gm/clothes-annen-rubashka/",
            "MP002XW1E0GM_33093382_1_v4_2x.jpg",
            ["spring"], ["rect", "oval", "pear"], [0, 1, 3]],


        // ТОПЫ И ФУТБОЛКИ

        ["top", "Хлопковая футболка оверсайз", "Lalis", "Белый", 4999,
            "mp002xw1nsdl/clothes-lalis-futbolka/",
            "MP002XW1NSDL_37601444_1_v3_2x.jpg",
            ["summer", "winter"], ["pear", "rect", "oval"], [0, 2, 3]],

        ["top", "Футболка свободного кроя", "Befree", "Белый", 1234,
            "mp002xw1pc2w/clothes-befree-futbolka/",
            "MP002XW1PC2W_38973947_1_v3.jpg",
            ["summer", "winter"], ["pear", "rect", "oval"], [0, 2, 3]],

        ["top", "Базовый трикотажный топ", "Elis", "Бежевый", 2665,
            "mp002xw1k0it/clothes-elis-top/",
            "MP002XW1K0IT_28650490_1_v2_2x.jpg",
            ["spring", "autumn"], ["pear", "hour", "rect"], [0, 1, 3]],

        ["top", "Облегающий топ BASE", "Line by Line", "Бежевый", 8500,
            "xd001xw01jbk/clothes-linebyline-top/",
            "XD001XW01JBK_26815281_1_v5_2x.jpg",
            ["spring", "autumn"], ["hour", "rect"], [0, 2, 3]],


        // СВИТЕРЫ

        ["top", "Объёмный мягкий свитер", "BRMSK", "Бордовый", 6990,
            "mp002xw1okcf/clothes-brmsk-sviter/",
            "MP002XW1OKCF_38060966_1_v2.jpg",
            ["winter", "autumn"], ["pear", "rect", "oval"], [0, 2, 3]],

        ["top", "Вязаный свитер с молнией", "Kivi Clothing", "Бордовый", 6900,
            "mp002xw0ip9s/clothes-kiviclothing-sviter/",
            "MP002XW0IP9S_25424805_1_v1.jpeg",
            ["winter", "autumn"], ["pear", "rect", "oval"], [0, 2, 3]],


        // БРЮКИ

        ["bottom", "Классические прямые брюки", "Talia", "Коричневый", 7690,
            "mp002xw1qqht/clothes-talia-bryuki/",
            "MP002XW1QQHT_41932642_1_v3_2x.jpg",
            ["autumn"], ["pear", "inverse", "hour", "rect", "oval"], [0, 1, 3]],

        ["bottom", "Широкие костюмные брюки", "Леди Каприз", "Коричневый", 7900,
            "mp002xw1qrhw/clothes-ledikapriz-bryuki/",
            "MP002XW1QRHW_40423918_1_v5_2x.jpg",
            ["autumn"], ["pear", "inverse", "hour", "rect", "oval"], [0, 1, 3]],

        ["bottom", "Прямые брюки со стрелками", "Charuel", "Коричневый", 19990,
            "mp002xw0imgy/clothes-charuel-bryuki/",
            "MP002XW0IMGY_25363582_1_v1_2x.jpeg",
            ["autumn"], ["pear", "hour", "rect", "oval", "inverse"], [0, 1, 3]],


        // ДЖИНСЫ

        ["bottom", "Прямые джинсы-трубы", "Jeandia", "Серо-графитовый", 7900,
            "mp002xw1pfql/clothes-jeandia-dzhinsy/",
            "MP002XW1PFQL_41949419_1_v1_2x.jpg",
            ["summer", "winter"], ["pear", "inverse", "hour", "rect", "oval"], [0, 2, 3]],

        ["bottom", "Широкие серые джинсы", "Sandrine", "Серый", 7499,
            "mp002xw1onab/clothes-sandrine-dzhinsy/",
            "MP002XW1ONAB_38122430_1_v5_2x.jpg",
            ["summer", "winter"], ["pear", "inverse", "hour", "rect"], [0, 2, 3]],


        // ЮБКИ

        ["bottom", "Юбка миди со складками", "Top Top", "Серый", 3203,
            "mp002xw1767e/clothes-toptop-yubka/",
            "MP002XW1767E_23980698_1_v2_2x.jpeg",
            ["summer", "winter"], ["inverse", "hour", "rect", "pear"], [0, 1, 2, 3]],

        ["bottom", "Длинная юбка А-силуэта", "VILATTE", "Серый", 6599,
            "mp002xw1qjvx/clothes-vilatte-yubka/",
            "MP002XW1QJVX_40501910_1_v1_2x.jpg",
            ["summer", "winter"], ["inverse", "pear", "hour", "rect"], [0, 1, 2, 3]],

        ["bottom", "Атласная юбка макси", "Ihomelux", "Бежевый", 4160,
            "mp002xw17d8w/clothes-ihomelux-yubka/",
            "MP002XW17D8W_24202797_1_v7_2x.jpg",
            ["spring", "autumn"], ["inverse", "hour", "rect"], [1, 2, 3]],

        ["bottom", "Юбка макси А-силуэта", "Elis", "Бежевый", 6469,
            "mp002xw1eojj/clothes-elis-yubka/",
            "MP002XW1EOJJ_32112641_1_v2_2x.jpg",
            ["spring", "autumn"], ["inverse", "pear", "hour", "rect"], [1, 2, 3]],


        // ЖАКЕТЫ

        ["jacket", "Жакет с поясом", "Calliope", "Синий", 4999,
            "mp002xw1nocw/clothes-calliope-zhaket/",
            "MP002XW1NOCW_37549182_1_v2.jpg",
            ["summer", "winter"], ["hour", "rect"], [0, 1, 2]],

        ["jacket", "Двубортный блейзер", "Calliope", "Синий", 5999,
            "mp002xw1ns04/clothes-calliope-zhaket/",
            "MP002XW1NS04_38236059_1_v2_2x.jpg",
            ["summer", "winter"], ["pear", "rect"], [0, 1, 3]],

        ["jacket", "Укороченный приталенный жакет", "Lime", "Бежевый", 5999,
            "mp002xw1r1wv/clothes-lime-zhaket/",
            "MP002XW1R1WV_42145039_1_v1_2x.jpg",
            ["spring", "autumn"], ["pear", "hour", "rect"], [1, 2]],

        ["jacket", "Приталенный льняной жакет", "Mankato", "Светло-бежевый", 14094,
            "xd001xw02n5f/clothes-mankato-zhaket/",
            "XD001XW02N5F_28270227_1_v2_2x.jpg",
            ["spring", "autumn"], ["pear", "hour", "rect"], [0, 1, 3]],


        // ПЛАТЬЯ

        ["dress", "Трикотажное платье с V-вырезом", "Govorili", "Голубой", 1490,
            "mp002xw1kqvl/clothes-govorili-plate/",
            "MP002XW1KQVL_33096809_1_v2_2x.jpg",
            ["summer", "spring"], ["hour", "rect"], [2, 3]],

        ["dress", "Приталенное платье миди", "Emka", "Голубой", 17990,
            "mp002xw12xxq/clothes-emka-plate/",
            "MP002XW12XXQ_26281102_1_v3_2x.jpg",
            ["summer", "spring"], ["hour", "pear", "rect"], [1, 2, 3]],

        ["dress", "Приталенное платье Лавиния", "Mooggi", "Розовый", 10000,
            "mp002xw1e1yc/clothes-mooggi-plate/",
            "MP002XW1E1YC_31776782_1_v4_2x.jpg",
            ["summer"], ["hour", "pear", "rect"], [2]]

    ];


    // ДОБАВЛЕНИЕ НОВЫХ ПОЗИЦИЙ В КАТАЛОГ

    newCollection.forEach(item => {

        const [
            category,
            name,
            brand,
            color,
            price,
            link,
            photo,
            seasons,
            shapes,
            goals
        ] = item;

        const product = {
            category: category,
            name: name,
            brand: brand,
            color: color,
            price: price,

            url: "https://www.lamoda.ru/p/" + link,

            image:
                "https://a.lmcdn.ru/img600x866/" +
                photo[0] + "/" +
                photo[1] + "/" +
                photo,

            seasons: seasons,
            shapes: shapes,
            goals: goals,
            store: "Lamoda"
        };

        // Проверка на дубликаты

        if (!PRODUCTS.some(p =>
            p.url.replace(/\/+$/, "").toLowerCase() ===
            product.url.replace(/\/+$/, "").toLowerCase()
        )) {
            PRODUCTS.push(product);
        }

    });

}
