/* Local, three-step drawings. Only the diagrams below supply SVG markup. */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const root=document.documentElement;
  const bg=()=> (root.dataset.articleLang || root.lang)==="bg";
  const tr=(en,bul)=>bg()?bul:en;
  const $=(s,node=document)=>node.querySelector(s);
  const all=(s,node=document)=>Array.from(node.querySelectorAll(s));
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const el=(name,cls,text)=>{
    const node=document.createElement(name);
    node.className=cls;
    if(text) node.textContent=text;
    return node;
  };
  // The drawing area is 360 by 164. Layers accumulate as each idea is introduced.
  const path=(d,c="")=>'<path class="'+c+'" pathLength="1" d="'+d+'"/>';
  const rect=(x,y,w,h,c="")=>path("M"+x+" "+y+"h"+w+"v"+h+"h-"+w+"Z",c);
  const circle=(x,y,r,c="")=>path("M"+(x-r)+" "+y+"a"+r+" "+r+" 0 1 0 "+2*r+" 0a"+r+" "+r+" 0 1 0 -"+2*r+" 0",c);
  const text=(x,y,t,size=14)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'">'+t+'</text>';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const card=rect(46,24,268,116)+path("M46 44H314")+circle(58,34,2)+circle(67,34,2);
  const check=path("M249 85l13 13 29-34","bold");
  const arrow=path("M129 82Q176 77 219 82m-10-9 10 9-11 8","mark");
  const lines=path("M72 85h122M72 97h95M72 109h113");
  const roof=path("M78 60 180 19 282 60Z","tone");
  const grid=path("M122 22v120m116-120v120M20 61h320M20 103h320","guide");
  const pen=path("M69 115Q102 55 145 88T233 68T290 81","bold");
  const sketch={
    study:[path("M22 39Q68 24 113 39V119Q68 104 22 119ZM68 34V111")+path("M32 60h25M32 71h23M79 60h22M79 71h21"),
      path("M117 76h22m-7-6 7 6-7 6","mark")+circle(180,74,28,"tone")+path("M170 100v11h20v-11M174 118h12M180 98V79l-9-9m9 9 9-9M180 32V20M145 42l-8-9M215 42l8-9"),
      path("M220 76h22m-7-6 7 6-7 6","mark")+rect(253,35,80,89)+path("M268 55h48M268 66h37M273 94l11 11 25-26","mark")],
    vector:[path("M30 120Q32 37 132 32","bold")+circle(30,120,5,"tone")+circle(132,32,5,"tone"),
      path("M224 120V95H238V75H254V56H274V42H298V32H332","bold"),
      circle(78,66,45)+path("M109 98l31 33","mark")+circle(266,66,45)+path("M297 98l31 33","mark")],
    kern:[text(100,109,"A",63)+text(241,109,"V",63),
      path("M128 81H161l-9-8m9 8-9 8M213 81H180l9-8m-9 8 9 8","mark"),
      text(151,109,"A",63)+text(190,109,"V",63)+path("M133 120h77","mark")],
    bleed:[rect(42,14,276,136,"tone"),rect(56,28,248,108,"paper"),rect(74,44,212,76,"guide")+text(180,90,"Aa",37)],
    twoPoint:[path("M12 72H348","guide")+circle(20,72,4,"solid")+circle(340,72,4,"solid")+text(28,57,"VP")+text(332,57,"VP"),
      path("M180 18 20 72 180 146 340 72 180 18","mark")+path("M180 18V146"),
      path("M90 48.4 180 18V146L90 104.4Z","tone")+path("M180 18 270 48.4V104.4L180 146Z","paper")+path("M204 135V80l33-1.6v41Z","solid")],
    perspective:[path("M18 62H342","guide")+circle(76,62,4,"solid")+text(76,46,"VP"),
      path("M76 62 214 26M76 62 214 137","mark")+path("M151 43v60l63 34V26Z","tone"),
      rect(214,26,92,111,"paper")+rect(241,76,34,61,"tone")+path("M151 43 214 26M151 103 214 137","mark")],
    light:[circle(168,85,46)+path("M45 132H320","guide"),circle(62,30,12,"solid")+path("M82 34l40 23m-12 0 12 0-5-10M74 51l37 25","mark"),
      path("M147 126Q224 124 301 135Q232 151 158 131Z","tone")+path("M190 45A46 46 0 0 1 137 119Q205 122 190 45Z","solid")],
    thirds:[rect(20,19,320,124),grid,circle(238,61,23,"solid")+path("M20 120 96 77 163 115 207 89 302 143","mark")],
    type:[path("M32 113H328M32 49H328","guide")+text(102,110,"Aa",74),text(225,110,"Aa",39)+text(295,110,"Aa",21),path("M45 130h111m43 0h54m29 0h26","bold")],
    layout:[rect(24,22,312,120),rect(40,38,280,88,"tone")+path("M24 12h16M320 12h16","mark"),rect(56,54,118,56,"paper")+rect(186,54,118,56,"paper")+path("M175 82h10","bold")],
    color:[rect(30,33,180,98,"paper")+text(120,90,"60%",20),rect(210,33,90,98,"tone")+text(255,90,"30%",18),rect(300,33,30,98,"solid")+text(308,24,"10%")],
    contrast:[rect(26,32,144,100,"paper")+text(98,97,"Aa",44),rect(190,32,144,100,"tone")+text(262,97,"Aa",44),path("M54 115h84M218 115h84","bold")],
    ux:[card+rect(126,68,108,38,"tone")+text(180,92,"OK",18),path("M205 132 193 91 231 111 215 115 228 132 218 138 206 120Z","paper"),check],
    search:[rect(32,26,138,112)+path("M49 73h95M49 87h78M49 101h86"),text(101,58,"H1",23)+path("M53 63h96","mark"),circle(254,70,34,"tone")+path("M279 95l29 29","bold")+text(254,76,"H1",18)],
    grid:[repeat(3,i=>rect(32+i*103,29,88,37,"tone")),path("M24 80H335M127 14V148M230 14V148","guide"),repeat(3,i=>rect(32+i*103,95,88,37,i===1?"solid":""))],
    motion:[path("M34 22v115h294","guide")+circle(34,137,5,"solid"),path("M34 137 306 31","guide"),path("M34 137C80 32 199 31 306 31","mark")+[86,168,240,306].map((x,i)=>circle(x,[72,40,33,31][i],4,"solid")).join("")],
    hierarchy:[card+path("M70 62h105","bold"),lines,rect(211,82,80,28,"solid")],
    palette:[circle(65,82,33,"tone"),circle(180,82,33,"solid")+path("M108 82h28","guide"),circle(295,82,33,"deep")+path("M224 82h28","guide")],
    web:[rect(24,40,90,80)+path("M24 57H114")+text(69,92,"/"),rect(244,35,90,90)+path("M244 65h90M244 95h90")+path("M127 62H229l-10-9m10 9-10 9","mark"),path("M231 106H129l10-9m-10 9 10 9","mark")+rect(37,71,64,33,"tone")+text(69,92,"HTML")],
    layers:[card+text(100,94,"HTML"),rect(144,64,75,47,"tone")+text(181,93,"CSS"),text(261,92,"JS")+path("M231 108q31 23 55 0l-10-1m10 1-3 9","mark")],
    git:[path("M25 92H135")+circle(65,92,11,"paper")+circle(135,92,11,"paper"),path("M135 82Q135 40 191 40H240","mark")+circle(213,40,11,"solid"),path("M146 92H330M240 40Q279 40 279 92")+circle(279,92,11,"tone")+text(279,130,"✓",25)],
    system:[rect(38,57,51,51,"solid"),path("M98 82H161m-10-8 10 8-10 8","mark")+rect(183,22,144,120),rect(202,40,49,40,"solid")+rect(202,98,105,24,"solid")],
    cache:[rect(20,56,75,55)+text(58,90,"A",21),path("M95 68H303V47m-8 8 8-8 8 8","guide")+rect(270,20,66,26)+text(303,38,"DB"),rect(140,46,80,55,"tone")+text(180,80,"A",21)+path("M181 101v28H58v-18m-6 7 6-7 6 7","mark")],
    access:[circle(64,54,16)+path("M34 111Q35 76 64 76T94 111Z"),rect(149,66,62,52,"tone")+path("M160 66V51a20 20 0 0 1 40 0v15M180 87v12","mark"),rect(247,33,91,97)+check],
    debug:[card+lines,path("M238 63l37 40m0-40-37 40","mark"),circle(254,83,34)+path("M279 108l26 24","bold")],
    release:[rect(27,48,75,64)+text(64,86,"&lt;/&gt;"),path("M102 80h42M216 80h42","guide")+circle(180,80,34,"tone")+path("M163 81l12 12 22-26","mark"),rect(258,48,75,64)+path("M258 64h75M272 80h42M272 92h29")],
    focus:[card+path("M68 67h104M68 84h104M68 101h104M68 118h104"),rect(61,74,119,19,"tone"),path("M185 84H227l-8-7m8 7-8 7","mark")+rect(238,60,55,50,"tone")+text(265,91,"2")],
    route:[rect(24,62,80,40,"tone")+text(64,87,"? ",21),path("M104 82H162V36H240M162 82H240M162 82V128H240")+repeat(3,i=>rect(240,22+46*i,80,28)),path("M105 82H240","bold")+rect(240,68,80,28,"solid")],
    memory:[rect(22,31,86,102)+repeat(4,i=>rect(32,40+23*i,66,14,"tone")),arrow,rect(240,36,90,91)+text(285,66,"GPU")+rect(252,82,66,14,"solid")+rect(252,104,66,14,"tone")],
    verify:[rect(22,25,115,114)+path("M36 51H113M36 66H100M36 81H118M36 96H82"),rect(164,25,84,114,"tone")+rect(175,46,62,24,"paper")+path("M175 88H235M175 99H219"),path("M264 83l18 17 42-49","bold")],
    prompt:[rect(20,36,97,96)+text(68,93,"?",31),path("M133 58H232M133 82H232M133 106H232","mark")+text(180,43,"+"),rect(251,36,88,96,"tone")+path("M263 58h61M263 73h48M263 88h58M263 103h37")],
    column:[path("M76 134H284M84 124H276M95 124V63M265 124V63"),repeat(4,i=>rect(111+40*i,63,18,61,"tone")),roof],
    space:[rect(33,22,294,120),circle(91,94,23,"solid"),path("M144 82H302m-9-8 9 8-9 8M144 82l9-8m-9 8 9 8","guide")],
    pattern:[circle(60,82,22,"tone")+path("M38 82 60 60 82 82 60 104Z"),repeat(3,i=>circle(140+i*80,82,22,"tone")),repeat(3,i=>path("M"+(118+i*80)+" 82l22-22 22 22-22 22Z","mark"))],
    curve:[path("M50 133C164 156 96 12 228 34S309 129 267 97","mark"),path("M131 80Q68 73 79 27Q138 40 131 80Z","tone"),path("M144 65Q228 62 204 130Q149 105 144 65Z","tone")],
    planes:[rect(84,17,192,130)+path("M155 17v130M84 97h192","bold"),rect(158,20,115,74,"solid"),rect(87,100,65,44,"deep")],
    forms:[circle(75,84,37,"solid"),path("M133 121 175 47 217 121Z","tone"),rect(247,48,73,73)],
    deco:[path("M104 137V84h26V57h27V31h46v26h27v27h26v53Z","tone"),path("M180 33V137M162 62v75M198 62v75","mark"),path("M87 72 56 34M99 53 89 20M273 72l31-38M261 53l10-33")],
    mass:[rect(78,66,204,72,"tone"),rect(51,32,258,41,"deep"),rect(158,90,44,48,"solid")+path("M52 139H310")],
    object:[rect(77,28,206,108)+circle(230,82,31),repeat(6,i=>path("M100 "+(55+11*i)+"h61")),circle(230,82,22,"tone")+path("M230 82l14-15","mark")],
    play:[circle(92,69,34,"tone")+rect(238,72,48,48,"solid"),path("M129 121l20-60 49 53Z"),pen],
    depth:[rect(119,24,166,90,"tone"),rect(95,40,166,90,"paper"),rect(71,56,166,90,"paper")+path("M87 75h62M87 92h118M87 109h88","mark")]
  };
  // Each pair gives a title and three captions in English and Bulgarian.
  const lessons={
    study:[],
    vector:["Vector and raster|A vector defines a curve with points and a mathematical rule.|A raster records samples on a pixel grid.|Zoom in. The curve stays smooth while individual pixels become visible.","Вектор и растер|Векторът описва крива чрез точки и математическо правило.|Растерът записва стойности в мрежа от пиксели.|При увеличение кривата остава гладка, а пикселите се виждат."],
    kern:["Spacing a letter pair|Look at the gap between A and V.|Bring the pair closer together.|The two central letters show how diagonal edges fit together.","Разстояние между две букви|Виж празнината между A и V.|Приближи буквите една към друга.|Двете централни букви показват как диагоналите си пасват."],
    bleed:["Preparing a print|Extend the artwork beyond the final page size.|The inner solid line marks the cut.|Keep essential text inside the dashed safe area.","Подготовка за печат|Продължи изображението отвъд крайния размер.|Вътрешната плътна линия е мястото на рязане.|Остави важния текст в пунктираната безопасна зона."],
    twoPoint:["Two vanishing points|Mark two points on the horizon, one on each side.|Trace the top and bottom edges from the nearest corner toward each point.|Keep upright edges vertical. The two walls now face different directions.","Две убежни точки|Отбележи две точки на хоризонта, по една от всяка страна.|Насочи горния и долния ръб от близкия ъгъл към всяка точка.|Запази вертикалните ръбове изправени. Стените вече гледат в различни посоки."],
    perspective:["One vanishing point|The horizon marks your eye level. Pick a point on it.|Draw the edges that go into the distance toward that point.|Add the front wall. Move the horizon in the studio and watch the roof.","Една убежна точка|Хоризонтът е на нивото на очите. Избери точка на него.|Насочи ръбовете в дълбочина към тази точка.|Добави фасадата. Премести хоризонта в студиото и наблюдавай покрива."],
    light:["How a circle gains volume|A bare outline looks flat.|Light arrives from the upper left.|Shade the far side. The shadow falls away from the light.","Как кръгът става сфера|Само с контур кръгът изглежда плосък.|Светлината идва от горния ляв ъгъл.|Затъмни далечната страна. Сянката пада в обратна посока."],
    thirds:["Rule of thirds|Start with an empty frame.|Split its width and height into thirds.|Place the sun at a crossing. Notice the space left for the hills.","Правило на третините|Започни с празна рамка.|Раздели ширината и височината на три равни части.|Постави слънцето на пресечна точка. Виж колко място остава за хълмовете."],
    type:["A type scale|Use the largest size for the main idea.|Give supporting text a smaller size.|Align the letters on a shared baseline.","Размери на текста|Избери най-големия размер за основната идея.|Намали размера на поясненията.|Подравни буквите по обща основна линия."],
    layout:["Padding and gaps|The outer line is the container.|Padding keeps content away from the edge.|The gap separates neighboring elements.","Вътрешни отстояния|Външната рамка е контейнерът.|Остави разстояние между съдържанието и ръба.|Добави празно място между съседните елементи."],
    color:["Balancing color|Try a quiet base on most of the page.|Use a second shade to group content.|Save a small area of strong color for the main action. These proportions are a starting point.","Баланс на цветовете|Започни със спокоен основен фон.|Групирай съдържанието с втори нюанс.|Използвай малко ярък цвят за основното действие. Пропорциите са ориентир."],
    contrast:["Checking contrast|Look at the letter on plain paper.|Change the background behind the same letter.|Check that the fine strokes remain legible on both.","Проверка на контраста|Разгледай буквата на хартия.|Смени фона под същата буква.|Провери дали тънките линии се четат и на двата фона."],
    ux:["Feedback on a click|Show one clear action.|A visitor presses the button.|Confirm what happened so they know the click worked.","Обратна връзка|Покажи едно ясно действие.|Посетителят натиска бутона.|Потвърди резултата, за да разбере, че действието е успешно."],
    search:["What is this page about?|A page contains many lines of content.|Give it a descriptive main heading, called H1 in HTML.|Read just the heading. Can someone predict what they’ll find?","За какво е страницата?|Страницата съдържа много редове текст.|Добави описателно основно заглавие, наречено H1 в HTML.|Прочети само заглавието. Ясно ли е какво ще намериш?"],
    grid:["Rows and columns|Arrange three items on one row.|Draw guides between columns and rows.|Align the second row to the first. A grid controls both directions.","Редове и колони|Подреди три елемента на ред.|Начертай водачи между редовете и колоните.|Подравни втория ред с първия. Мрежата контролира и двете посоки."],
    motion:["Slowing to a stop|Time runs right. Distance increases upward.|A straight line means constant speed.|A steep start and flat finish mean fast movement that slows down.","Плавно спиране|Времето расте надясно, а разстоянието нагоре.|Права линия означава постоянна скорост.|Стръмното начало и плавният край показват бързо движение, което се забавя."],
    hierarchy:["Reading order|A strong title catches the eye.|Small lines explain the idea.|An accent draws attention to the next action.","Ред на четене|Силното заглавие привлича погледа.|По-дребните редове обясняват идеята.|Акцентът насочва към следващото действие."],
    palette:["Shades of one color|Start with a pale tint for backgrounds.|Choose a stronger accent.|Try a dark shade for readable detail.","Нюанси на един цвят|Започни със светъл оттенък за фон.|Избери по-силен акцент.|Пробвай тъмен нюанс за четливи детайли."],
    web:["A page request|Type an address in your browser.|The browser asks a server for that page.|The server sends HTML back. The browser reads it and draws the page.","Заявка за страница|Въведи адрес в браузъра.|Браузърът иска страницата от сървър.|Сървърът връща HTML. Браузърът го прочита и показва страницата."],
    layers:["Three parts of a website|HTML describes what belongs on the page.|CSS sets its appearance and layout.|JavaScript can respond when you click or type.","Трите части на сайта|HTML описва съдържанието.|CSS определя визията и подредбата.|JavaScript може да реагира на клик или писане."],
    git:["A change in Git|Each circle is a saved version of your work.|A branch lets you try an idea separately.|Merge the finished change into the main branch.","Промяна в Git|Всеки кръг е запазена версия.|В отделен клон можеш да изпробваш идея.|Слей готовата промяна с основния клон."],
    system:["One shared color|Give a color a name, such as accent.|Refer to that name in your design.|The icon and button can now change together.","Един общ цвят|Дай име на цвета, например акцент.|Използвай това име в дизайна.|Иконата и бутонът вече могат да се променят заедно."],
    cache:["Why a repeat visit can be faster|A visitor asks for item A.|The first request reads A from a database.|A cache keeps a nearby copy. The next request can use it while it is fresh.","Защо повторното отваряне може да е по-бързо|Посетителят търси елемент A.|Първата заявка чете A от база данни.|Кешът пази близко копие. Следващата заявка може да го използва, докато е актуално."],
    access:["Who can open a file?|A visitor asks to open a private file.|The server checks who they are and their permissions.|It returns the file only if access is allowed.","Кой може да отвори файла?|Посетител иска да отвори личен файл.|Сървърът проверява самоличността и правата му.|Връща файла само при разрешен достъп."],
    debug:["Finding a bug|Start on a page that usually works.|Repeat the exact steps that reveal the problem.|Isolate the smallest failing part. Fix it and repeat the same steps.","Откриване на грешка|Започни от работеща страница.|Повтори точно действията, при които се появява проблемът.|Изолирай най-малката повредена част. Поправи я и повтори стъпките."],
    release:["From code to launch|Start with a saved change.|Run checks on that version.|Publish the checked version and open the live page to verify it.","От код до публикуване|Започни със запазена промяна.|Изпълни проверки на тази версия.|Публикувай проверената версия и отвори страницата, за да видиш резултата."],
    focus:["One step at a time|A long list can be hard to scan.|Pick the step you need now.|Open its details when you are ready.","Стъпка по стъпка|Дългият списък може да е труден за преглед.|Избери нужната в момента стъпка.|Отвори подробностите, когато си готов."],
    route:["Choosing a guide|Describe a single goal.|Match the task to available guides.|Open the relevant guide and follow its instructions.","Избор на ръководство|Опиши една цел.|Сравни задачата с наличните ръководства.|Отвори подходящото ръководство и следвай стъпките му."],
    memory:["Loading a local model|A model stores its numbers in blocks.|A computer can load selected blocks as needed.|Only some blocks fit in graphics memory. Loading more takes time.","Зареждане на локален модел|Моделът съхранява числата си в блокове.|Компютърът може да зарежда нужните блокове поетапно.|Във видеопаметта се побират част от блоковете. Зареждането на още отнема време."],
    verify:["Checking the result|Read what the code is meant to do.|Open the page at a narrow width.|Check the actual result. Can you see and press the whole button?","Проверка на резултата|Прочети какво трябва да прави кодът.|Отвори страницата на тесен екран.|Провери резултата. Виждаш ли целия бутон и можеш ли да го натиснеш?"],
    prompt:["Writing a clear request|Name the result you need.|Add context, a constraint and an example.|Specify what the finished result should contain.","Ясна заявка|Назови желания резултат.|Добави контекст, ограничение и пример.|Уточни какво да съдържа готовият резултат."],
    column:["Repeating a proportion|Mark the base and the height.|Repeat a column at equal intervals.|Center the roof on the row to balance both sides.","Повторение на пропорции|Отбележи основата и височината.|Повтори колоната през равни интервали.|Центрирай покрива над реда за равновесие."],
    space:["Space around a subject|Decide where the frame ends.|Place the subject to one side.|The empty space gives the eye a place to rest.","Пространство около обекта|Определи границата на кадъра.|Постави обекта встрани.|Празното място дава почивка на погледа."],
    pattern:["Making a repeat|Draw one small motif.|Space copies at equal intervals.|Repeat the inner detail to make a continuous pattern.","Повтарящ се мотив|Нарисувай малък мотив.|Подреди копия през равни интервали.|Повтори и вътрешния детайл, за да получиш десен."],
    curve:["A line becomes a plant|Draw one sweeping curve like a stem.|Grow a leaf from the bend.|Echo the curve in a second leaf.","От линия към растение|Начертай крива като стъбло.|Добави листо при извивката.|Повтори извивката с второ листо."],
    planes:["Balancing rectangles|Divide a frame with unequal straight cuts.|Fill one large area with color.|Balance it with a smaller dark area opposite.","Баланс на правоъгълници|Раздели рамката на неравни части с прави линии.|Оцвети едно голямо поле.|Уравновеси го с малко тъмно поле отсреща."],
    forms:["Building with simple forms|Draw a circle for a soft outline.|Compare it to a triangle with sharp corners.|Add a square and compare the weight of all three.","Прости форми|Начертай кръг с мек контур.|Сравни го с острите ъгли на триъгълник.|Добави квадрат и сравни визуалната тежест на трите."],
    deco:["A stepped silhouette|Make the center tallest.|Repeat vertical lines on both sides.|Add rays in mirrored pairs.","Стъпаловиден силует|Направи средата най-висока.|Повтори вертикалите от двете страни.|Добави огледални двойки лъчи."],
    mass:["Weight and opening|Draw a solid base.|Extend the upper slab beyond it.|Cut a doorway to make the mass easier to judge.","Маса и отвор|Начертай плътна основа.|Изнеси плочата извън краищата ѝ.|Добави врата, за да усетиш мащаба."],
    object:["Showing a function|Draw a simple radio with one dial.|Slots show where sound comes out.|A mark on the dial shows the setting.","Формата показва функцията|Нарисувай радио с едно копче.|Процепите показват откъде идва звукът.|Черта на копчето показва настройката."],
    play:["Breaking a regular rhythm|Set two shapes at different heights.|Tilt a triangle between them.|A loose line connects the shapes without a grid.","Нарушаване на ритъма|Разположи две форми на различна височина.|Наклони триъгълник между тях.|Свободна линия свързва фигурите без мрежа."],
    depth:["Depth on a flat screen|Start with a back panel.|Overlap its edges with another panel.|Bring readable content forward on the top layer.","Дълбочина на плосък екран|Започни със заден панел.|Закрий част от ръбовете му с друг панел.|Постави четливия текст на най-предния слой."]
  };
  // Fixed examples for each tool. A sketch never reads a visitor's input.
  const demos={
    "ai-tokens":["Hello world","tokens","≈ 2","Start with two words.|A tokenizer splits text into pieces.|Count the pieces. The total depends on the model.","Започни с две думи.|Моделът разделя текста на части.|Преброй частите. Броят зависи от модела."],
    "ai-mcp-schema":["name","string","✓","Choose a field called name.|Its schema expects text.|Check that the value is text before using it.","Избери поле за име.|Схемата изисква текст.|Провери дали стойността е текст."],
    "img-compress":["photo","WebP","↓ KB","Open a photograph.|Adjust quality and compare the preview.|Check the new size before exporting.","Отвори снимка.|Промени качеството и сравни изгледа.|Провери размера преди запис."],
    "img-resize":["1200×800","÷ 2","600×400","Start with the original dimensions in pixels.|Halve both sides to keep the same proportions.|The new image is half as wide and half as tall.","Виж размера в пиксели.|Намали двете страни наполовина.|Пропорциите се запазват."],
    "img-filters":["photo","gray","B/W","Start with a color photo.|Choose a grayscale filter.|Compare the light and dark areas without color.","Избери цветна снимка.|Приложи сив филтър.|Сравни светлите и тъмните области без цвят."],
    "img-bg":["photo","− white","PNG","Pick a plain background.|Adjust the tolerance until the edges look clean.|Use PNG to keep the transparent area.","Избери едноцветен фон.|Настрой допустимата разлика на цветовете.|Запази като PNG за прозрачен фон."],
    "img-mockup":["UI","frame","PNG","Choose a screenshot.|Fit it into a device frame.|Export the framed preview.","Избери екранна снимка.|Постави я в рамка на устройство.|Запази готовия изглед."],
    "img-favicon":["logo","square","16 · 32","Start with a simple mark.|Fit it inside a square.|Check if it reads clearly at small sizes.","Избери прост знак.|Постави го в квадрат.|Провери дали се разпознава в малък размер."],
    "img-palette":["photo","sample","#E84311","Choose a photo.|Group pixels of similar colors.|Copy a representative color as a hex code.","Избери снимка.|Групирай близките цветове.|Копирай представителен цвят като HEX код."],
    "img-exif":["JPG","EXIF","copy","Open a photo.|Inspect extra data like the camera model.|Export a copy and check which details remain.","Отвори снимка.|Виж данни като модела на камерата.|Провери кои данни остават в копието."],
    "img-watermark":["photo","+ ABC","photo ABC","Pick a photo.|Position a name over it.|Check legibility at the final size.","Избери снимка.|Постави име върху нея.|Провери четливостта при крайния размер."],
    "img-base64":["PNG","Base64","data:…","Choose a small image.|Encode its bytes as printable characters.|The resulting data URL can carry the picture inside a page.","Избери малко изображение.|Преобразувай байтовете му в текст.|Полученият адрес съдържа самото изображение."],
    "css-gradient":["A","A → B","B","Choose the first color.|The gradient mixes it with a second one.|Change the direction and watch where each color ends up.","Избери начален цвят.|Преливането го смесва с втори.|Смени посоката и виж къде попадат цветовете."],
    "css-clamp":["16px","3vw","32px","Choose a minimum text size.|Let the preferred size follow the viewport width.|Set an upper limit so the text stops growing.","Избери минимален размер.|Нека текстът следва ширината на екрана.|Ограничи растежа с максимален размер."],
    "css-svg":["SVG","× 2","PNG","Start with vector outlines.|Choose the output dimensions.|The PNG stores pixels at that size.","Избери векторни контури.|Задай размери.|PNG пази пиксели с избрания размер."],
    "dev-json":["{…}","a : 1","a → 1","Start with a JSON object.|A key names a value.|Tree view shows where that pair belongs.","Започни с JSON обект.|Ключът дава име на стойност.|Дървото показва къде стои двойката."],
    "dev-regex":["A12B","[0-9]+","12","Try a short sample.|The pattern matches one or more digits.|Only the digits are selected.","Въведи кратък пример.|Шаблонът търси една или повече цифри.|Избрани са само цифрите."],
    "dev-jwt":["A.B.C","B","{…}","A typical signed JWT has three parts.|The middle part contains claims.|Reading the claims does not verify their authenticity.","Подписаният JWT обикновено има три части.|Средната носи данни.|Прочитането им не удостоверява произхода."],
    "dev-codeimg":["code","frame","PNG","Choose a small snippet.|Set a readable size and background.|Export a picture of the code.","Избери кратък код.|Подбери четлив размер и фон.|Запази кода като картинка."],
    "dev-diff":["A B C","A D C","B → D","Read the first version.|Compare the second version in the same order.|The middle entry changed.","Прочети първата версия.|Сравни втората в същия ред.|Сменен е средният елемент."],
    "dev-encode":["a b","URL","a%20b","Start with a space between letters.|Encode the text for a URL component.|The space becomes %20.","Започни с интервал.|Кодирай текста за част от адрес.|Интервалът става %20."],
    "dev-cron":["09:00","0 9 * * *","× 7","Choose nine in the morning.|Set minute zero and hour nine.|The stars mean every day in the scheduler’s time zone.","Избери девет сутринта.|Задай минута нула и час девет.|Звездите означават всеки ден по часовника на системата."],
    "dev-ids":["A · B","UUID","ID₁ · ID₂","Take two records.|Assign an identifier to each.|You can now refer to each record separately.","Вземи два записа.|Дай идентификатор на всеки.|Вече можеш да ги различиш."],
    "sec-pass":["16","random","••••••","Choose a length.|Generate a random password locally.|Save it in your password manager.","Избери дължина.|Генерирай случайна парола локално.|Запази я в мениджър на пароли."],
    "sec-aes":["ABC","AES","••••","Start with sample text.|Encryption uses a key to transform it.|The encrypted output requires the right key to read.","Използвай примерен текст.|Шифрирането използва ключ.|За прочит е нужен правилният ключ."],
    "sec-headers":["server","HTTP","browser","A server returns a page.|Response headers describe browser rules.|The browser applies supported rules to that page.","Сървърът връща страница.|HTTP заглавките задават правила.|Браузърът прилага поддържаните правила."],
    "sec-redact":["Name: Jo","Jo","Name: ••","Choose sample text.|Identify a detail to remove.|Review the edited copy before sharing.","Избери примерен текст.|Намери личните данни.|Провери редактираното копие преди споделяне."],
    "sec-privacy":["site","storage","review","A site can save settings locally.|Inspect the stored entries.|Review what each entry does before removing it.","Сайтът може да пази настройки локално.|Разгледай записите.|Провери предназначението им преди изтриване."],
    "txt-md":["# Title","Markdown","H1","Type a heading after a hash and a space.|Markdown recognizes this pattern.|The preview shows a top-level heading.","Напиши заглавие след решетка и интервал.|Markdown разпознава този запис.|Прегледът показва основно заглавие."],
    "txt-stats":["A B C","1 + 1 + 1","3","Enter three separate words.|The counter identifies the words.|Check the total.","Въведи три отделни думи.|Инструментът ги преброява.|Виж общия брой."],
    "txt-case":["Design","ABC","DESIGN","Start with mixed case.|Choose uppercase.|The letters change case and keep their order.","Започни със смесен регистър.|Избери главни букви.|Редът на буквите се запазва."],
    "txt-clean":["A A B","− A","A B","Start with repeated lines.|Keep the first occurrence.|Review the shorter list.","Избери повтарящи се редове.|Запази първата поява.|Прегледай съкратения списък."],
    "txt-qr":["URL","QR","scan","Enter a link.|A QR code stores the text as a pattern.|Scan it and check the destination.","Въведи връзка.|QR кодът записва текста като фигура.|Сканирай и провери адреса."],
    "biz-invoice":["3 × 5","15 + 0","15","Enter quantity and unit price.|Multiply, then account for any taxes or discounts.|Check the total before printing.","Въведи брой и единична цена.|Умножи и отчети данъци или отстъпки.|Провери сумата преди печат."],
    "biz-calc":["1600:900","÷ 100","16:9","Take the width and height.|Divide both by the same number.|The simplified ratio keeps the original proportions.","Вземи ширината и височината.|Раздели ги на едно и също число.|Полученото отношение запазва пропорциите."],
    "med-timer":["25:00","− 1s","24:59","Set a countdown.|Each second reduces the time remaining.|Pause or continue until zero.","Задай обратно броене.|Всяка секунда намалява времето.|Спри временно или продължи до нула."],
    "med-synth":["220 Hz","× 2","440 Hz","Frequency counts cycles per second.|Double the frequency.|The tone moves up an octave.","Честотата брои трептенията за секунда.|Удвои честотата.|Тонът става с октава по-висок."],
    "med-media":["video","00:05","frame","Open a local clip.|Pause at a chosen moment.|Capture one still frame.","Избери локален клип.|Спри в избран момент.|Запази отделен кадър."]
  };
  const toolTopics={"ai-vram":"memory","css-color":"palette","css-surface":"depth","css-shadow":"light","css-font":"type","css-pattern":"pattern","css-social":"thirds","css-cvd":"contrast","dev-play":"layers"};
  for(const [id,[first,action,last,en,bul]] of Object.entries(demos)){
    const label=(x,s)=>text(x,87,s,s.length>7?12:15);
    sketch[id]=[rect(10,48,96,68,"paper")+label(58,first),
      path("M106 82h24l-7-7m7 7-7 7","mark")+rect(132,48,96,68,"tone")+label(180,action),
      path("M228 82h24l-7-7m7 7-7 7","mark")+rect(254,48,96,68,"paper")+label(302,last)+path("M275 105h54","mark")];
    lessons[id]=["A worked example|"+en,"Пример в три стъпки|"+bul];
    toolTopics[id]=id;
  }
  let active;
  const players=new WeakMap();
  function attach(target,key,position="after",study=null){
    if(!target||!lessons[key]||target.dataset.sketch===key) return;
    target.dataset.sketch=key;
    const box=el("details","ps-sketch");
    if(study) box.classList.add("ps-study");
    const trigger=el("summary","ps-trigger");
    const label=el("span","ps-name");
    const hint=el("span","ps-hint");
    trigger.append(hint,label);
    box.append(trigger);
    target[position](box);
    let frame,caption,play,back,next,count,timer,index=0;
    const copy=()=>study?study():lessons[key][bg()?1:0].split("|");
    function refresh(){
      label.textContent=copy()[0];
      hint.textContent=study?tr("Study","Преговор"):tr("Sketch","Скица");
      if(!frame) return;
      caption.textContent=copy()[index+1];
      count.textContent=(index+1)+" / 3";
      play.textContent=timer?tr("Pause","Пауза"):index===2?tr("Replay","Отначало"):tr("Play","Пусни");
      back.disabled=index===0;
      next.disabled=index===2;
      back.setAttribute("aria-label",tr("Previous step","Предишна стъпка"));
      next.setAttribute("aria-label",tr("Next step","Следваща стъпка"));
    }
    function stop(){
      clearTimeout(timer);
      timer=null;
      if(active===stop) active=null;
      refresh();
    }
    function display(i,auto=false){
      stop();
      index=i;
      frame.innerHTML='<svg viewBox="0 0 360 164" aria-hidden="true">'+sketch[key].slice(0,i+1).map((layer,j)=>'<g class="'+(j===i?'ps-ink':'')+'">'+layer+'</g>').join("")+'</svg>';
      if(auto && index<2){
        active?.();
        active=stop;
        timer=setTimeout(()=>{
          if(!box.isConnected||!box.open||!box.getClientRects().length||document.hidden) return stop();
          display(index+1,true);
        },Math.max(3400,copy()[i+1].length*67));
      }
      refresh();
    }
    function init(){
      frame=el("div","ps-drawing");
      caption=el("p","ps-caption");
      caption.setAttribute("aria-live","polite");
      const bar=el("div","ps-bar");
      count=el("span","ps-index");
      function control(value,fn){
        const b=el("button","ps-button",value);
        b.type="button";
        b.onclick=fn;
        return b;
      }
      back=control("←",()=>display(Math.max(0,index-1)));
      next=control("→",()=>display(Math.min(2,index+1)));
      play=control("",()=>timer?stop():display(index===2?0:index,true));
      bar.append(count,back,play,next);
      const sheet=el("div","ps-sheet");
      sheet.append(frame,caption,bar);
      box.append(sheet);
    }
    box.ontoggle=()=>{
      if(!box.open) return stop();
      if(!frame) init();
      display(0,!motion.matches);
    };
    players.set(box,refresh);
    refresh();
  }
  document.addEventListener("visibilitychange",()=>{if(document.hidden) active?.();});
  motion.addEventListener("change",()=>{if(motion.matches) active?.();});
  new MutationObserver(()=>all(".ps-sketch").forEach(box=>players.get(box)?.())).observe(root,{attributes:true,attributeFilter:["lang","data-article-lang"]});

  const group=(selector,keys,position)=>all(selector).forEach((target,i)=>attach(target,keys[i],position));
  group(".gm-chapter h2",["web","layers","git","system","cache","access","debug","release","focus","route"]);
  group(".studio-card-head",["twoPoint","light","thirds"]);
  const mode=$('[data-persp-mode="1pt"]');
  if(mode) new MutationObserver(()=>{
    const head=$("#studio-perspective .studio-card-head");
    const key=mode.getAttribute("aria-pressed")==="true"?"perspective":"twoPoint";
    if(head.dataset.sketch===key) return;
    const previous=head.nextElementSibling;
    const open=previous.open;
    previous.remove();
    attach(head,key);
    head.nextElementSibling.open=open;
  }).observe(mode,{attributes:true,attributeFilter:["aria-pressed"]});
  group(".lab-panel",["type","layout","color","ux","search","grid","motion","hierarchy","palette"],"prepend");
  group(".foundations-subhead",["column","object"]);
  for(const [selector,key] of [
    [".landing-studio h2","prompt"],[".gate-top","release"],["#search-matrix .section-head","search"],
    ["#mcp .section-head","verify"],["#resources .section-head","focus"],["#encyclopedia .section-head","focus"],
    ["#reference .container","type"],["#workbench .hero-actions","route"],["[data-page=articles] .art-index-head .pw-surface","focus"],
    [".error-stage .pw-surface","web"],[".os-home-sub","route"]
  ]) attach($(selector),key,selector==="#reference .container"?"prepend":"after");
  if($(".art-prose")) attach($(".art-prose"),location.pathname.includes("01-")?"memory":"verify","prepend");

  function watch(node,render){
    if(!node) return;
    render();
    new MutationObserver(render).observe(node,{childList:true});
  }
  watch($("#roadmap-list"),()=>group(".phase-summary",["hierarchy","system","ux","layers","search","verify","release"]));
  const eras={"antiquity":"column","renaissance":"perspective","japanese-ma":"space","arts-crafts":"pattern","art-nouveau":"curve","de-stijl":"planes","bauhaus":"forms","art-deco":"deco","swiss-style":"grid","brutalism":"mass","scandi-rams":"object","memphis":"play","digital-spatial":"depth"};
  watch($("#era-timeline"),()=>all(".era-card").forEach(row=>attach($(".era-title",row),eras[row.id])));
  const topics="prompt hierarchy contrast layout grid motion verify ux verify type thirds focus layout contrast hierarchy debug search route search system cache ux verify release layers motion depth access grid release".split(" ");
  watch($("#prompts-grid"),()=>all(".prompt-card").forEach(row=>{
    const id=$("[data-copy-id]",row)?.dataset.copyId;
    attach($(".prompt-why",row),topics[Number(id?.slice(1))-1]||"prompt");
  }));
  const glossary=[
    [/vector vs|svg, png/i,"vector"],[/kerning/i,"kern"],[/bleed, trim/i,"bleed"],[/color harmony/i,"color"],
    [/perspective|vanishing point|horizon line/i,"perspective"],[/chiaroscuro|shading|cast shadow|light source/i,"light"],
    [/rule of thirds|composition/i,"thirds"],[/negative space|white ?space/i,"space"],[/font|typeface|typograph|baseline|type scale|letter.spacing|line.height/i,"type"],
    [/flexbox|grid|column/i,"grid"],[/padding|margin|box model|gutter|spacing/i,"layout"],
    [/contrast|legibility|color blind/i,"contrast"],[/palette|oklch|color|colour|hue|saturation/i,"palette"],
    [/hierarchy|call to action/i,"hierarchy"],[/eas(e|ing)|motion|animation|transition/i,"motion"],[/design token|design system/i,"system"],
    [/version control|git branch|^git$|commit/i,"git"],[/cach(e|ing)/i,"cache"],[/deployment|CI\/CD/i,"release"],
    [/authentication|permission|authorization/i,"access"],[/^HTML|^CSS|^JavaScript|frontend/i,"layers"],[/HTTP|client.server|browser/i,"web"],
    [/debug|bug report/i,"debug"],[/usability|feedback/i,"ux"],[/SEO|heading tag/i,"search"],[/prompt/i,"prompt"],
    [/responsive|viewport|visual regression/i,"verify"],[/pattern|repetition/i,"pattern"],[/Bauhaus/i,"forms"],[/Art Deco/i,"deco"]
  ];
  watch($("#terms-ledger"),()=>all(".term-item").forEach(row=>{
    const match=glossary.find(([re])=>re.test($(".term-en",row)?.textContent||""));
    const definitions=$(".term-defs",row);
    if(match) return attach(definitions,match[1]);
    // Use this entry's own analogy, definition and tip, including localized text.
    attach(definitions,"study","after",()=>{
      const title=$(".term-bg",row)||$(".term-en",row);
      const analogy=$(".term-eli5",row);
      const tip=$(".term-tip div",row);
      const definition=$(".term-def-bg",row)||$(".term-def-en",row);
      const body=n=>n.textContent.slice($("strong",n)?.textContent.length||0).trim();
      return [tr("In three steps","В три стъпки"),
        analogy?body(analogy):title.textContent+" · "+$(".term-cat",row).textContent,
        definition.textContent,body(tip)];
    });
  }));
  const toolHeader=$(".os-ws-header");
  watch($("#os-ws-title"),()=>{
    if(!toolHeader) return;
    const id=location.hash.slice(1).split("?")[0];
    const topic=toolTopics[id];
    if(topic===toolHeader.dataset.sketch) return;
    if(toolHeader.nextElementSibling?.matches(".ps-sketch")) toolHeader.nextElementSibling.remove();
    delete toolHeader.dataset.sketch;
    attach(toolHeader,topic);
  });
  // Match the gallery photograph in image coordinates, including the two shadow edges.
  const plate=$(".history-hero-stage");
  if(plate){
    const photo=$("img",plate);
    const frame=el("div","trace-frame");
    const slider=el("input","trace-slider");
    slider.type="range";
    slider.min=0;
    slider.max=100;
    slider.value=0;
    const bar=el("div","trace-bar");
    const original=el("button","trace-button");
    const outline=el("button","trace-button");
    const caption=el("p","trace-caption");
    const study=el("div","trace-drawing");
    study.setAttribute("aria-hidden","true");
    study.innerHTML='<svg viewBox="0 0 1672 941" preserveAspectRatio="none">'+
      path("M0 629L665 674M960 683L1672 725M597 0L610 941M814 18V914M482 274H1153M478 867H1153","guide")+
      path("M665 275 892 287V864L665 854Z","paper")+
      path("M892 287 957 260 959 827 892 864Z","tone")+
      path("M665 275 751 243 957 260 892 287Z")+
      path("M724 120 849 131 920 105 788 94ZM724 120V269L850 278 920 264V105M849 131V278","tone")+
      path("M959 781 1523 768 1600 778 1450 828 924 848","tone")+
      path("M446 23 747 276 794 368M794 368l-54-35m54 35 6-62M726 400 828 500","mark")+
      path("M621 275H642M631 275V854M621 854H642M700 120h-20v149h20","mark")+
      '</svg>';
    frame.append(photo,study);
    original.type=outline.type="button";
    bar.append(original,slider,outline);
    plate.append(frame,bar,caption);
    function paintTrace(){
      study.style.clipPath="inset(0 "+(100-slider.value)+"% 0 0)";
      original.textContent=tr("Photo","Снимка");
      outline.textContent=tr("Sketch","Скица");
      slider.setAttribute("aria-label",tr("Reveal the construction lines","Разкрий конструктивните линии"));
      caption.textContent=tr("Slide to trace the two blocks. Follow the light from the upper left to the long shadow on the right.","Плъзни, за да видиш очертанията на двата обема. Проследи светлината от горния ляв ъгъл до дългата сянка вдясно.");
    }
    slider.oninput=paintTrace;
    original.onclick=()=>{slider.value=0;paintTrace();};
    outline.onclick=()=>{slider.value=100;paintTrace();};
    new MutationObserver(paintTrace).observe(root,{attributes:true,attributeFilter:["lang"]});
    paintTrace();
  }
  const resultTopics={shape:"light",palette:"palette",type:"type",gradient:"css-gradient",preview:"system",plan:"focus",chart:"hierarchy",table:"grid",brief:"prompt",compare:"forms",tools:"route",checklist:"verify",reading:"focus"};
  const result=$(".pw-output");
  if(result) new MutationObserver(changes=>{
    for(const change of changes) for(const node of change.addedNodes){
      if(node.nodeType!==1) continue;
      const blocks=node.matches(".pw-block")?[node]:all(".pw-block",node);
      for(const block of blocks) attach($("h3",block),resultTopics[block.dataset.component]);
    }
  }).observe(result,{subtree:true,childList:true});
});
