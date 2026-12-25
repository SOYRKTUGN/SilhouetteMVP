const $=s=>document.querySelector(s);
const questions=[
['Как соотносятся ширина плеч и бёдер?','Оцени пропорции без учёта размера одежды.',['Плечи заметно шире','Бёдра заметно шире','Примерно одинаковые','Не уверена']],
['Насколько выражена талия?','Посмотри на естественную линию талии.',['Хорошо выражена','Умеренно выражена','Почти не выражена']],
['Где визуально сосредоточен основной объём?','Выбери наиболее близкий вариант.',['В верхней части тела','В области бёдер','В области живота','Распределён равномерно']],
['Как обычно сидит одежда?','Ориентируйся на привычные примерки.',['Тесно в плечах','Тесно в бёдрах','Свободно в талии','Тесно в области талии','Обычно равномерно']],
['Какой подтон кожи тебе кажется ближе?','При естественном освещении.',['Тёплый, золотистый или персиковый','Холодный, розоватый или голубоватый','Нейтральный / не уверена']],
['Какой оттенок у твоих натуральных волос?','Не учитывай окрашивание.',['Светлый золотистый или рыжеватый','Светлый пепельный','Каштановый тёплый или медный','Тёмный холодный или чёрный','Другой / не уверена']],
['Какого цвета твои глаза?','Выбери ближайшее описание.',['Светлые голубые или серые','Зелёные или ореховые','Тёплые карие','Тёмные карие или яркие контрастные']],
['Какие украшения тебе больше нравятся у лица?','Это дополнительная подсказка, не точный критерий.',['Золото','Серебро','Оба варианта']],
['Насколько контрастны волосы, кожа и глаза?','Например, тёмные волосы и светлая кожа — высокий контраст.',['Низкий, мягкие переходы','Средний','Высокий, заметная разница','Не уверена']],
['Для каких ситуаций подбираем одежду?','Это поможет выбрать примеры вещей.',['Учёба и повседневность','Работа и офис','Прогулки и встречи','Универсальный гардероб']]];
let answers=Array(10).fill(null),index=0,last=null;const quiz=$('#quiz'),result=$('#result'),modal=$('#modal');
function reveal(el){el.classList.remove('hidden');el.scrollIntoView({behavior:'smooth'});el.focus({preventScroll:true})}
function start(){answers.fill(null);index=0;result.classList.add('hidden');render();reveal(quiz)}
function render(){const [q,h,opts]=questions[index];$('#step').textContent=`ВОПРОС ${index+1} ИЗ 10`;$('#progress').style.width=`${(index+1)*10}%`;$('#question').textContent=q;$('#hint').textContent=h;$('#options').replaceChildren();$('#options').className=[0,1,2,4,5,6,7,8,9].includes(index)?'visual-options':'';opts.forEach((o,i)=>{const b=document.createElement('button');b.className='option'+(answers[index]===i?' selected':'');b.innerHTML=visual(index,i)+`<span>${o}</span>`;b.setAttribute('aria-pressed',answers[index]===i);b.onclick=()=>{answers[index]=i;render();$('#options').children[i].focus({preventScroll:true})};$('#options').append(b)});$('#back').disabled=index===0;$('#next').disabled=answers[index]===null;$('#next').textContent=index===9?'Получить результат →':'Далее →'}
const shapes={pear:['Треугольник','Если хочется сбалансировать пропорции, попробуй акцент на плечах и прямые брюки.',['Жакет с выраженными плечами','Прямые брюки','Топ с квадратным вырезом']],inverse:['Перевёрнутый треугольник','Попробуй мягкие линии плеч и свободные фасоны в нижней части.',['Брюки палаццо','Юбка А-силуэта','Блуза с V-вырезом']],hour:['Песочные часы','Если хочется подчеркнуть талию, попробуй приталенные и поясные модели.',['Платье с запахом','Приталенный жакет','Брюки с высокой посадкой']],rect:['Прямоугольник','Попробуй многослойность, пояс или свободные прямые линии.',['Жакет с поясом','Юбка А-силуэта','Прямые джинсы']],oval:['Овал','Попробуй мягкие ткани, свободную посадку и вертикальные линии.',['Удлинённый жакет','Блуза с V-вырезом','Прямые брюки']]};
const seasons={spring:['Весна','Тёплые светлые оттенки',[['Персик','#e9ad91'],['Кремовый','#f4e3bf'],['Коралл','#d87c65'],['Шалфей','#a5b88a'],['Карамель','#b68b58']]],summer:['Лето','Мягкие прохладные оттенки',[['Пыльная роза','#c69ca9'],['Лаванда','#a9a4c7'],['Серо-голубой','#8fa9bd'],['Жемчужный','#e2dedb'],['Сливовый','#89748c']]],autumn:['Осень','Тёплые глубокие оттенки',[['Терракота','#b66b4d'],['Олива','#777b4c'],['Горчица','#c4a052'],['Шоколад','#715040'],['Песочный','#d2b58e']]],winter:['Зима','Холодные контрастные оттенки',[['Бордовый','#852f4c'],['Изумруд','#26705e'],['Сапфир','#354e8c'],['Белый','#fafafa'],['Графит','#41444d']]]};
function calculate(a){let s={pear:0,inverse:0,hour:0,rect:0,oval:0};if(a[0]===0)s.inverse+=4;if(a[0]===1)s.pear+=4;if(a[0]===2){s.hour+=2;s.rect+=2}if(a[1]===0)s.hour+=3;if(a[1]===2){s.rect+=3;s.oval++}s[['inverse','pear','oval','rect'][a[2]]]+=3;if(a[3]<4)s[['inverse','pear','hour','oval'][a[3]]]+=2;let shape=Object.keys(s).sort((x,y)=>s[y]-s[x])[0];let warm=(a[4]===0?3:a[4]===1?-3:0)+([0,2].includes(a[5])?2:[1,3].includes(a[5])?-2:0)+(a[6]===0?-1:[1,2].includes(a[6])?1:0)+(a[7]===0?2:a[7]===1?-2:0);let deep=(a[8]===2?3:a[8]===0?-2:0)+([2,3].includes(a[5])?2:[0,1].includes(a[5])?-1:0)+(a[6]===3?1:0);return {shape,season:warm>0?(deep>1?'autumn':'spring'):(deep>1?'winter':'summer'),goal:a[9],uncertain:Math.abs(warm)<2||a[0]===3||Object.values(s).filter(v=>v===s[shape]).length>1}}
function garment(i){let paths=['M40 20L65 12L80 35L95 12L120 20L145 70L125 80L116 55L120 120H40L44 55L35 80L15 70Z','M45 15H115L125 120H85L80 48L75 120H35Z','M55 15H105L120 45L105 60L135 120H25L55 60L40 45Z'];return `<svg class="garment" viewBox="0 0 160 135" aria-hidden="true"><path d="${paths[i%3]}" fill="#b49a7e" stroke="#806a54" stroke-width="1.5"/></svg>`}
function show(r){last=r;const [name,advice,items]=shapes[r.shape], [season,desc,colors]=seasons[r.season];let extra=['Кардиган','Рубашка свободного кроя','Тренч'][r.goal%3];let list=[...items.slice(0,2),extra];result.innerHTML=`<p class="eyebrow">ТВОЙ ПЕРСОНАЛЬНЫЙ РЕЗУЛЬТАТ</p><h2>Твой стиль, твои правила.</h2><div class="resultgrid"><article class="resultbox"><p class="eyebrow">ТИП ФИГУРЫ</p><h3>${name}</h3><p>${advice}</p></article><article class="resultbox"><p class="eyebrow">ЦВЕТОТИП</p><h3>${season}</h3><p>${desc}</p><div class="palette">${colors.map(([n,c])=>`<div class="swatch"><i style="background:${c}"></i>${n}</div>`).join('')}</div></article></div><p class="small">${r.uncertain?'Некоторые ответы неоднозначны. ':''}Результат ориентировочный, основан на простых правилах, а не профессиональной диагностике. Носи то, что нравится тебе.</p>${capsule(r,colors)}<div class="actions"><button class="outline" id="again">Пройти заново</button><button class="primary" id="save">Сохранить результат (демо)</button></div>`;$('#again').onclick=start;$('#expandCapsule').onclick=()=>{ $('#extraLooks').classList.remove('hidden');$('#expandCapsule').classList.add('hidden');};$('#save').onclick=()=>{try{localStorage.setItem(
    'silhouette-profile',
    JSON.stringify({
        ...r,
        savedAt: new Date().toISOString(),
        shapeAdvice: shapes[r.shape][1],
        seasonDescription: seasons[r.season][1],
        palette: seasons[r.season][2],
        looks: selectProducts(r)
    })
);popup('<h3>Результат сохранён</h3><p>Он доступен в этом браузере через «Мой профиль». Это демонстрация функции Plus.</p>')}catch{popup('<h3>Не удалось сохранить</h3><p>Браузер ограничил локальное хранилище.</p>')}};quiz.classList.add('hidden');reveal(result)}
function popup(html){$('#modalbody').innerHTML=html;modal.showModal()}
$('#next').onclick=()=>{if(answers[index]===null)return;if(index===9)show(calculate(answers));else{index++;render();quiz.scrollIntoView({block:'start', behavior:'instant'})}};$('#back').onclick=()=>{if(index>0){index--;render()}};document.querySelectorAll('.start').forEach(b=>b.onclick=start);$('.close').onclick=()=>modal.close();$('#profile').onclick=()=>{let r;try{r=JSON.parse(localStorage.getItem('silhouette-profile'))}catch{}if(r&&shapes[r.shape]&&seasons[r.season]&&Number.isInteger(r.goal)&&r.goal>=0&&r.goal<4){show(r)}else popup('<h3>Мой профиль</h3><p>Сохранённого результата пока нет. Пройди тест и сохрани результат.</p>')};$('#plus').onclick=()=>{popup('<h3>Silhouette Plus · демо</h3><p>990 ₽ в год. Реальная оплата не подключена.</p><p>Пример капсулы: жакет, базовый топ, прямые брюки, лоферы и сумка. Весной добавь лёгкий тренч, осенью — кардиган.</p><p>Сохранение профиля можно попробовать после теста. Полный каталог и сезонные обновления запланированы.</p>')};
function art(body, label=''){return `<svg viewBox="0 0 160 145" class="visual-art" role="img" aria-label="${label}"><rect width="160" height="145" rx="8" fill="#eee3d5"/><ellipse cx="80" cy="72" rx="57" ry="65" fill="#f7f0e7"/>${body}</svg>`}
function visual(q,i){
 if([0,1,2].includes(q)){if(q===0&&i===3)return art('<text x="80" y="91" text-anchor="middle" font-size="55" fill="#9a795d">?</text>');let dims=q===0?[[34,20,23],[23,19,35],[29,20,29]][i]:q===1?[[30,13,30],[30,22,30],[30,29,30]][i]:[[35,22,23],[23,20,35],[26,33,26],[28,24,28]][i];let [a,b,c]=dims;return art(`<circle cx="80" cy="19" r="10" fill="#c9ab91"/><path d="M72 30 Q80 35 88 30 L${80+a} 40 Q${80+a} 55 ${80+b} 72 Q${80+c} 92 ${80+c} 111 L92 133 H82 L80 111 L78 133 H68 L${80-c} 111 Q${80-c} 92 ${80-b} 72 Q${80-a} 55 ${80-a} 40Z" fill="#b49a7e" stroke="#806a54"/><path d="M${80-b} 72H${80+b}" stroke="#f9f2e9" stroke-dasharray="3 3"/>`)}
 if(q===4||q===5||q===8){let skin=q===4?['#d5a07c','#d9a5a8','#c5aa94'][i]:q===8?['#c5a68d','#e1b99c','#f0cbb5','#c5aa94'][i]:'#dfb69b';let hair=q===5?['#c79a54','#a79c8c','#825037','#302b2d','#8b7867'][i]:q===8?['#b59a83','#795b46','#292329','#8b7867'][i]:'#765840';return art(`<path d="M39 76V51Q39 12 80 12Q121 12 121 51V110H39Z" fill="${hair}"/><ellipse cx="80" cy="64" rx="30" ry="39" fill="${skin}"/><path d="M50 46Q75 46 95 25Q113 37 112 57Q115 16 80 16Q45 16 50 46" fill="${hair}"/><path d="M63 63h7m20 0h7M75 83q5 3 10 0" stroke="#71554a" stroke-width="2" fill="none"/><path d="M65 98L62 110L35 125V145H125V125L98 110L95 98" fill="${skin}"/>`)}
 if(q===6){let c=['#8aa5b7','#7b8751','#9a663b','#49352d'][i];return art(`<path d="M18 72Q80 13 142 72Q80 131 18 72" fill="#fffaf4" stroke="#846a53" stroke-width="3"/><circle cx="80" cy="72" r="25" fill="${c}"/><circle cx="80" cy="72" r="12" fill="#302820"/><circle cx="73" cy="64" r="5" fill="white"/>`)}
 if(q===7)return art(`<circle cx="65" cy="68" r="27" fill="none" stroke="${i===1?'#a5a8ae':'#b99751'}" stroke-width="9"/><circle cx="98" cy="80" r="27" fill="none" stroke="${i===0?'#b99751':'#a5a8ae'}" stroke-width="9"/>`);
 if(q===9)return clothing(['Прямые джинсы','Жакет','Платье с запахом','Тренч'][i],['#8c9ca4','#9a795d','#b98c83','#c4aa8d'][i]);return '';
}
function clothing(n,c){
const t=n.toLowerCase(); let d='',detail='',extra='';
const line=(d,w=1)=>`<path d="${d}" fill="none" stroke="#49372b" stroke-opacity=".36" stroke-width="${w}" stroke-linecap="round"/>`;
const light=d=>`<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.3"/>`;
if(/брюк|джинс/.test(t)){d='M48 18 Q80 22 112 18 L116 46 126 130 88 130 80 58 72 130 34 130 44 46Z';detail=line('M48 28Q80 32 112 28 M80 29V51L76 56 M50 32Q53 45 64 48 M110 32Q107 45 96 48 M43 124H72 M88 124H120 M57 53L52 122 M103 53L108 122')+light('M62 57L59 119 M98 57L101 119')+'<circle cx="80" cy="25" r="2" fill="#bca58b"/>';}
else if(/юбк/.test(t)){d='M55 22Q80 25 105 22L132 125Q80 134 28 125Z';detail=line('M55 30Q80 34 105 30 M62 35L48 122 M98 35L112 122 M80 35V127')+light('M70 39L65 122');}
else if(/плать/.test(t)){d='M56 16L68 12 80 34 92 12 104 16 127 48 111 60 100 43 96 65 130 130Q80 139 30 130L64 65 60 43 49 60 33 48Z';detail=line('M68 13L96 65 63 72 M92 13L65 65 M64 65Q80 70 96 65 M66 76L51 128 M94 76L109 128 M79 76L76 132')+light('M71 80L64 125')+'<path d="M94 66q17 -8 12 3q-6 7 -12 -3l10 19" fill="none" stroke="#574333" stroke-opacity=".6" stroke-width="2"/>';}
else if(/сумк/.test(t)){d='M38 57Q80 50 122 57L129 112Q129 124 117 125H43Q31 124 31 112Z';extra='<path d="M53 59V42Q53 16 80 16Q107 16 107 42V59" fill="none" stroke="#6e5441" stroke-width="7"/><path d="M53 59V42Q53 16 80 16Q107 16 107 42V59" fill="none" stroke="'+c+'" stroke-width="4"/>';detail=line('M38 65Q80 60 122 65 M39 70L36 111Q36 119 45 119H115Q124 119 124 111L121 70')+'<rect x="72" y="61" width="16" height="12" rx="2" fill="#bca16c"/><rect x="77" y="64" width="6" height="5" rx="1" fill="#695440"/>';}
else if(/лофер|кед|балет|ботин/.test(t)){let sneaker=/кед/.test(t);d='M13 90Q17 79 31 76L44 57Q50 52 57 59L67 79 75 96Q78 106 66 109H20Q9 108 13 90Z M85 90Q89 79 103 76L116 57Q122 52 129 59L139 79 147 96Q150 106 138 109H92Q81 108 85 90Z';detail='<path d="M13 99Q43 104 75 99L74 108H16Z M85 99Q115 104 147 99L146 108H88Z" fill="#eee5d7" stroke="#9b8876" stroke-width=".7"/>'+line('M20 88Q37 91 45 78 M92 88Q109 91 117 78')+(sneaker?'<path d="M42 67L58 70 M39 72L61 75 M36 77L64 80 M114 67L130 70 M111 72L133 75 M108 77L136 80" stroke="#f8f3eb" stroke-width="2.5" stroke-linecap="round"/>':line('M36 76L62 82 M108 76L134 82',4));}
else if(/топ/.test(t)){d='M48 22L65 15L65 38Q80 42 95 38V15L112 22Q105 43 114 60L119 122Q80 128 41 122L46 60Q55 43 48 22Z';detail=line('M65 19V41Q80 45 95 41V19 M47 117Q80 123 113 117 M53 61Q60 82 54 115 M107 61Q100 82 106 115')+light('M68 52L64 113 M92 52L96 113');}
else {let coat=/тренч/.test(t),shirt=/рубашк|блуз/.test(t),hem=coat?137:119;d=`M48 22L66 13 80 30 94 13 112 22 143 72 126 82 112 55 119 ${hem}Q80 ${hem+3} 41 ${hem}L48 55 34 82 17 72Z`;detail=`<path d="M66 13L54 29 65 51 80 30 95 51 106 29 94 13 80 30Z" fill="#fff" fill-opacity=".14" stroke="#49372b" stroke-opacity=".35"/>`+line(`M80 30V${hem} M48 55L53 110 M112 55L107 110 M22 68L38 77 M122 77L138 68 M45 ${hem-5}H115`)+light('M45 32L29 67 M115 32L131 67')+(!shirt?line('M48 84L70 81V88L48 91 M90 81L112 84V91L90 88'):line('M92 54H108V70H92Z'))+[58,72,86,100].map(y=>`<circle cx="82" cy="${y}" r="2" fill="#6b5441" stroke="#d5bda2" stroke-width=".5"/>`).join('')+(coat?'<path d="M44 76L116 76V84H44Z" fill="#66513d" fill-opacity=".35"/><rect x="72" y="75" width="16" height="10" rx="1" fill="none" stroke="#bda57c" stroke-width="2"/>':'');}
return `<svg class="visual-art fashion-art" viewBox="0 0 160 150" role="img" aria-label="${n}"><defs><linearGradient id="g${c.replace('#','')}${t.length}" x1="0" x2="1" y1="0" y2=".4"><stop stop-color="#fff" stop-opacity=".27"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#30231a" stop-opacity=".12"/><stop offset="1" stop-color="#30231a" stop-opacity=".24"/></linearGradient></defs><rect width="160" height="150" rx="8" fill="#f2ebe1"/><ellipse cx="80" cy="137" rx="53" ry="5" fill="#6c5039" opacity=".09"/>${extra}<path d="${d}" fill="${c}" stroke="#594534" stroke-opacity=".45" stroke-width=".8"/><path d="${d}" fill="url(#g${c.replace('#','')}${t.length})"/>${detail}</svg>`;
}
function selectProducts(r) {

    const allowed = ["top", "bottom", "jacket", "dress"];

    const products = PRODUCTS.filter(p =>
        allowed.includes(p.category) &&
        !/пальто|пуховик|тренч|куртк|плащ/i.test(p.name)
    );

    const key = p => p.url || [p.name, p.brand, p.color].join("|");

    // Правила составления разных образов
    const plans = {
        office: {
            title: "В офис",
            goal: 1,
            slots: [
                ["top", /рубашк|блуз/i],
                ["bottom", /брюк|юбк/i],
                ["jacket", /жакет|жилет/i]
            ]
        },

        walk: {
            title: "На прогулку",
            goal: 2,
            slots: [
                ["top", /футболк|топ|джемпер|свитер/i],
                ["bottom", /джинс/i],
                ["top", /кардиган/i, true]
            ]
        },

        meeting: {
            title: "На встречу",
            goal: 2,
            slots: [
                ["dress", /платье/i],
                ["jacket", /жакет|жилет/i]
            ]
        },

        study: {
            title: "На учёбу",
            goal: 0,
            slots: [
                ["top", /рубашк|футболк|джемпер/i],
                ["bottom", /брюк|джинс/i],
                ["jacket", /жакет|жилет/i]
            ]
        },

        daily: {
            title: "На каждый день",
            goal: 3,
            slots: [
                ["top", /футболк|топ|джемпер/i],
                ["bottom", /брюк|джинс/i],
                ["top", /кардиган/i, true]
            ]
        }
    };

    // Первый образ зависит от ответа пользователя
    const primary =
        ["study", "office", "walk", "daily"][r.goal] || "daily";

    const order = [
        primary,
        primary === "walk" || primary === "daily" ? "office" : "walk",
        "meeting"
    ];

    const looks = [];

    for (const id of order) {

        const plan = plans[id];
        const chosen = [];

        function pick(category, preferred, optional = false) {

            let candidates = products.filter(p => {

                if (p.category !== category) return false;

                // Исключаем повторы внутри одного образа
                if (chosen.some(x => key(x) === key(p))) {
                    return false;
                }

                // Не более одной одинаковой вещи
                // между любыми двумя образами
                return looks.every(look => {

                    const already = chosen.filter(x =>
                        look.items.some(y => key(x) === key(y))
                    ).length;

                    return !look.items.some(y => key(p) === key(y))
                        || already === 0;
                });
            });

            // Учитываем назначение образа
            const matching = candidates.filter(p =>
                preferred.test(p.name)
            );

            if (matching.length) {
                candidates = matching;
            } else if (optional) {
                return;
            }

            // Учитываем цветотип, фигуру и ситуацию
            const score = p =>
                (p.seasons.includes(r.season) ? 10 : 0) +
                (p.shapes.includes(r.shape) ? 4 : 0) +
                (p.goals.includes(plan.goal) ? 3 : 0) -
                (looks.some(look =>
                    look.items.some(x => key(x) === key(p))
                ) ? 7 : 0);

            candidates.sort((a, b) =>
                score(b) - score(a) || a.price - b.price
            );

            if (candidates.length) {
                chosen.push(candidates[0]);
            }
        }

        for (const [category, preferred, optional] of plan.slots) {
            pick(category, preferred, optional);
        }

        // Если подходящего платья нет,
        // составляем образ из блузы и юбки
        if (
            id === "meeting" &&
            !chosen.some(p => p.category === "dress")
        ) {
            pick("top", /блуз|топ/i);
            pick("bottom", /юбк|брюк/i);
        }

        looks.push({
            title: plan.title,
            items: chosen
        });
    }

    return looks;
}


function capsule(r, colors) {

    const looks = selectProducts(r);

    // Общая капсула без повторяющихся товаров
    const items = [
        ...new Map(
            looks.flatMap(look => look.items)
                .map(p => [p.url, p])
        ).values()
    ];

    const money = n => n.toLocaleString("ru-RU") + " ₽";

    const tile = p => `
        <article class="real-product">

            <div class="product-photo">
                <img
                    src="${p.image}"
                    alt="${p.name} ${p.brand}"
                    loading="lazy"
                    onerror="this.hidden=true;this.nextElementSibling.hidden=false"
                >
                <span hidden>
                    Фото доступно на сайте магазина
                </span>
            </div>

            <div class="product-info">
                <h3>${p.name}</h3>
                <p>${p.brand} · ${p.store}</p>
                <p>${p.color}</p>
                <strong>${money(p.price)}</strong>

                <a class="product-link"
                   href="${p.url}"
                   target="_blank"
                   rel="noopener noreferrer">
                    К товару ↗
                </a>
            </div>

        </article>
    `;

    const look = outfit => `
        <div class="look">
            <h3>${outfit.title}</h3>

            <div class="real-grid">
                ${outfit.items.map(tile).join("")}
            </div>
        </div>
    `;

    return `
        <section class="resultbox capsule">

            <p class="eyebrow">
                SILHOUETTE / SHOP THE EDIT
            </p>

            <h2>Твоя персональная капсула</h2>

            <p>
                Подборка одежды с учётом твоего цветотипа,
                типа фигуры и образа жизни.
                Все вещи можно сочетать между собой.
            </p>

            <div class="real-grid">
                ${items.map(tile).join("")}
            </div>

            <p>
                <strong>
                    Стоимость подборки:
                    ${money(items.reduce((a, p) => a + p.price, 0))}
                </strong>
            </p>

            <p class="small">
                Цены и наличие товаров могут изменяться.
                Ссылки ведут на страницы товаров Lamoda.
            </p>

            ${look(looks[0])}

            <button id="expandCapsule" class="primary">
                Открыть ещё 2 образа · демо Plus
            </button>

            <div id="extraLooks" class="hidden">

                ${looks.slice(1).map(look).join("")}

                <p class="small">
                    Демо подписки 990 ₽/год.
                </p>

            </div>

        </section>
    `;
}
function visual(q, i) {
    if (q === 3) return "";

    return `
        <img
            class="visual-art quiz-photo"
            src="images/quiz/q${q + 1}-${i + 1}.jpg"
            alt="${questions[q][2][i]}"
        >
    `;
}
// Переход в личный кабинет
$('#profile').onclick = () => {
    window.location.href = 'profile.html';
};

// Повторное прохождение теста из личного кабинета
if (new URLSearchParams(window.location.search).has('start')) {
    start();
}
const originalSelect = selectProducts;
const originalShow = show;

let currentCapsule = null;
let currentResult = null;
let currentBudget = Infinity;
let expandedLooks = false;
let budgetMessage = "";

// ИЗБРАННОЕ

function getFavorites() {
    try {
        return JSON.parse(
            localStorage.getItem("silhouette-favorites")
        ) || [];
    } catch {
        return [];
    }
}

function toggleFavorite(product) {
    let favorites = getFavorites();

    if (favorites.some(p => p.url === product.url)) {
        favorites = favorites.filter(
            p => p.url !== product.url
        );
    } else {
        favorites.push(product);
    }

    localStorage.setItem(
        "silhouette-favorites",
        JSON.stringify(favorites)
    );
}

function isFavorite(product) {
    return getFavorites().some(
        p => p.url === product.url
    );
}

// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ

function escapeHTML(value) {
    return String(value ?? "").replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]
    );
}

function capsuleItems() {
    return [
        ...new Map(
            currentCapsule
                .flatMap(look => look.items)
                .map(p => [p.url, p])
        ).values()
    ];
}

function capsulePrice() {
    return capsuleItems().reduce(
        (sum, p) => sum + Number(p.price), 0
    );
}

function formatPrice(price) {
    return price.toLocaleString("ru-RU") + " ₽";
}

// ПОИСК АЛЬТЕРНАТИВНОЙ ОДЕЖДЫ

function alternatives(product) {
    const used = capsuleItems().map(p => p.url);

    const types = [
        /джинс/i,
        /брюк/i,
        /юбк/i,
        /рубашк|блуз/i,
        /футболк|топ/i,
        /свитер|джемпер|пуловер/i,
        /кардиган/i,
        /жакет|блейзер/i,
        /жилет/i,
        /платье/i
    ];

    const type = types.find(
        pattern => pattern.test(product.name)
    );

    return PRODUCTS.filter(p =>
        p.category === product.category &&
        !used.includes(p.url) &&
        p.seasons.includes(currentResult.season) &&
        p.shapes.includes(currentResult.shape) &&
        (!type || type.test(p.name)) &&
        !/пальто|пуховик|куртк|тренч|плащ/i.test(p.name)
    );
}

// ЗАМЕНА ВЕЩИ

function replaceEverywhere(oldProduct, newProduct) {
    currentCapsule = currentCapsule.map(look => ({
        ...look,

        items: look.items.map(p =>
            p.url === oldProduct.url ? newProduct : p
        )
    }));
}

function replaceProduct(url) {
    const product = capsuleItems().find(
        p => p.url === url
    );

    if (!product) return;

    const available = alternatives(product)
        .filter(p =>
            capsulePrice() - product.price + p.price
                <= currentBudget
        );

    if (!available.length) {
        alert(
            "Пока нет другой подходящей вещи " +
            "с учётом твоего типажа и бюджета."
        );
        return;
    }

    const score = p =>
        p.goals.includes(currentResult.goal) ? 1 : 0;

    const bestScore = Math.max(
        ...available.map(score)
    );

    const suitable = available.filter(
        p => score(p) === bestScore
    );

    const replacement = suitable[
        Math.floor(Math.random() * suitable.length)
    ];

    replaceEverywhere(product, replacement);

    refreshNewCapsule();
}

// ПОДБОР ПО БЮДЖЕТУ

function applyBudget() {
    budgetMessage = "";

    if (!Number.isFinite(currentBudget)) return;

    while (capsulePrice() > currentBudget) {
        let bestReplacement = null;
        let biggestSaving = 0;

        for (const product of capsuleItems()) {
            const cheaper = alternatives(product)
                .filter(p => p.price < product.price)
                .sort((a, b) => a.price - b.price);

            if (!cheaper.length) continue;

            const saving =
                product.price - cheaper[0].price;

            if (saving > biggestSaving) {
                biggestSaving = saving;

                bestReplacement = {
                    old: product,
                    new: cheaper[0]
                };
            }
        }

        if (!bestReplacement) break;

        replaceEverywhere(
            bestReplacement.old,
            bestReplacement.new
        );
    }

    if (capsulePrice() > currentBudget) {
        budgetMessage =
            "Не удалось уложиться в выбранный бюджет. " +
            "Показана более доступная подборка.";
    } else {
        budgetMessage =
            "Подборка соответствует твоему бюджету.";
    }
}

// КАРТОЧКА ТОВАРА

function newProductCard(p) {
    return `
        <article class="real-product">

            <div class="product-photo">

                <img
                    src="${escapeHTML(p.image)}"
                    alt="${escapeHTML(p.name)}"
                    loading="lazy"
                    onerror="this.hidden=true"
                >

                <button
                    class="favorite-btn
                    ${isFavorite(p) ? "active" : ""}"
                    data-favorite="${escapeHTML(p.url)}"
                    aria-label="Добавить или убрать из избранного"
                    aria-pressed="${isFavorite(p)}"
                    type="button"
                >
                    ${isFavorite(p) ? "♥" : "♡"}
                </button>

            </div>

            <div class="product-info">

                <h3>${escapeHTML(p.name)}</h3>

                <p>
                    ${escapeHTML(p.brand)} ·
                    ${escapeHTML(p.store)}
                </p>

                <p>${escapeHTML(p.color)}</p>

                <strong>
                    ${formatPrice(p.price)}
                </strong>

                <a
                    class="product-link"
                    href="${escapeHTML(p.url)}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    К товару ↗
                </a>

                <button
                    class="replace-btn"
                    data-replace="${escapeHTML(p.url)}"
                    type="button"
                >
                    ↻ Другой вариант
                </button>

            </div>

        </article>
    `;
}

// ОТОБРАЖЕНИЕ ОБРАЗОВ

function newLook(look) {
    return `
        <div class="look">

            <h3>${escapeHTML(look.title)}</h3>

            <div class="real-grid">
                ${look.items.map(newProductCard).join("")}
            </div>

        </div>
    `;
}

// НОВАЯ КАПСУЛА

function newCapsuleMarkup() {
    return `
        <section class="resultbox capsule">

            <p class="eyebrow">
                SILHOUETTE / SHOP THE EDIT
            </p>

            <h2>Твоя персональная капсула</h2>

            <p>
                Одежда, подобранная с учётом твоего
                цветотипа, фигуры и образа жизни.
            </p>

            <div class="real-grid">
                ${capsuleItems().map(newProductCard).join("")}
            </div>

            <p>
                <strong>
                    Стоимость подборки:
                    ${formatPrice(capsulePrice())}
                </strong>
            </p>

            <p class="small">
                Цены и наличие товаров могут изменяться.
                Ссылки ведут на страницы товаров Lamoda.
            </p>

            ${newLook(currentCapsule[0])}

            <button
                id="expandCapsule"
                class="primary ${expandedLooks ? "hidden" : ""}"
            >
                Открыть ещё 2 образа · демо Plus
            </button>

            <div
                id="extraLooks"
                class="${expandedLooks ? "" : "hidden"}"
            >
                ${currentCapsule.slice(1).map(newLook).join("")}

                <p class="small">
                    Демо подписки 990 ₽/год.
                </p>
            </div>

        </section>
    `;
}

// ОБНОВЛЕНИЕ КАПСУЛЫ

function bindExpandButton() {
    const button = document.getElementById("expandCapsule");

    if (!button) return;

    button.onclick = () => {
        expandedLooks = true;

        document.getElementById("extraLooks")
            .classList.remove("hidden");

        button.classList.add("hidden");
    };
}

function refreshNewCapsule() {
    const section = document.querySelector(".capsule");

    if (!section) return;

    section.outerHTML = newCapsuleMarkup();

    bindExpandButton();
}

// ПОДКЛЮЧЕНИЕ К РЕЗУЛЬТАТАМ ТЕСТА

capsule = function(r, colors) {
    currentResult = r;

    currentCapsule = originalSelect(r);

    currentBudget = Infinity;
    expandedLooks = false;
    budgetMessage = "";

    return newCapsuleMarkup();
};

show = function(r) {
    originalShow(r);

    bindExpandButton();

    const saveButton = document.getElementById("save");

    saveButton.onclick = () => {
        localStorage.setItem(
            "silhouette-profile",
            JSON.stringify({
                ...r,
                savedAt: new Date().toISOString(),
                shapeAdvice: shapes[r.shape][1],
                seasonDescription: seasons[r.season][1],
                palette: seasons[r.season][2],
                looks: currentCapsule
            })
        );

        popup(`
            <h3>Результат сохранён</h3>

            <p>
                Твой типаж и обновлённая капсула
                доступны в личном кабинете.
            </p>

            <a href="profile.html">
                Перейти в личный кабинет →
            </a>
        `);
    };
};

// ОБРАБОТКА НАЖАТИЙ

document.addEventListener("click", event => {
    const favorite = event.target.closest("[data-favorite]");

    if (favorite && currentCapsule) {
        const product = capsuleItems().find(
            p => p.url === favorite.dataset.favorite
        );

        if (!product) return;

        toggleFavorite(product);

        document.querySelectorAll("[data-favorite]")
            .forEach(button => {
                if (button.dataset.favorite === product.url) {
                    const active = isFavorite(product);

                    button.textContent = active ? "♥" : "♡";

                    button.classList.toggle("active", active);

                    button.setAttribute("aria-pressed", active);
                }
            });
    }

    const replace = event.target.closest("[data-replace]");

    if (replace && currentCapsule) {
        replaceProduct(replace.dataset.replace);
    }
});

document.addEventListener("change", event => {
    if (event.target.id === "capsuleBudget") {
        currentBudget = Number(event.target.value);

        currentCapsule = originalSelect(currentResult);

        applyBudget();

        refreshNewCapsule();
    }
});