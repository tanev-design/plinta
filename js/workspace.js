/* Plinta's local workspace. Only registered components can be composed. */
document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const $ = (sel, scope=document) => scope.querySelector(sel);
  const all = (sel, scope=document) => [...scope.querySelectorAll(sel)];
  const root = document.documentElement;
  const base = root.dataset.base || "";
  const bg = () => (root.dataset.articleLang || root.lang)==="bg";
  const t = (en,bul) => bg() ? bul : en;
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text!==undefined) node.textContent = text;
    return node;
  };
  function button(label, fn, cls="pw-option") {
    const node = el("button",cls,label);
    node.type="button";
    node.addEventListener("click",fn);
    return node;
  }
  function link(label, url) {
    const a=el("a","pw-link",label);
    a.href=url;
    return a;
  }
  const main=$("main");
  const home=!!$("#labs");
  const tools=!!$("#os-home-view");
  const page=home ? "home" : tools ? "tools" : $(".art-prose") ? "reader" : $(".art-grid") ? "articles" :
    $("#roadmap-list") ? "roadmap" : $("#history-timeline") ? "history" : $(".gm-chapters") ? "guide" : $("#prompts-grid") ? "prompts" : "error";
  main.dataset.page=page;
  if(page==="error") $(".skip-link").href=location.pathname+location.search+"#main-content";
  const stage=$(".hero-inner, .os-home-head, .art-index-head, .error-stage .container-narrow");
  const title=$("h1",stage);
  const copy=$(".pw-copy",stage) || el("div","pw-copy");
  const panel=$(".pw-panel",stage) || el("div","pw-panel");
  const controls=el("div","pw-controls");
  const sectionName=el("div","pw-label");
  const surface=el("div","pw-surface");
  const form=el("form","pw-form");
  const input=el("input");
  input.type="text";
  input.autocomplete="off";
  input.maxLength=1200;
  input.required=true;
  const starters=el("div","pw-starters");
  const output=el("div","pw-output");
  output.hidden=true;
  const icon = path => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const icons={
    spark:'<path d="M10 3c1 6 2 8 8 9-6 1-7 3-8 9-1-6-2-8-8-9 6-1 7-3 8-9Z"/><path d="M19 2v6m-3-3h6"/>',
    palette:'<path d="M12 3a9 9 0 1 0 0 18c4 0-1-6 4-6 7 0 6-12-4-12Z"/><circle cx="7" cy="12" r="1"/><circle cx="10" cy="8" r="1"/><circle cx="15" cy="8" r="1"/>',
    type:'<path d="M4 8V5h16v3m-8-3v14m-4 0h8"/>',
    chart:'<path d="M4 20V4m0 16h16M9 15v-4m5 4V5m5 10V8"/>',
    plan:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15"/>',
    tools:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
    next:'<path d="m9 6 6 6-6 6"/>', prev:'<path d="m15 6-6 6 6 6"/>',
    send:'<path d="M12 20V4M5 11l7-7 7 7"/>',
    drag:'<path d="M3 12h18m-3-3 3 3-3 3M6 9l-3 3 3 3M12 3v18m-3-3 3 3 3-3M9 6l3-3 3 3"/>'
  };
  const submit=el("button","pw-send");
  submit.innerHTML=icon(icons.send);
  form.innerHTML=icon(icons.spark);
  form.append(input,submit);
  controls.append(form,starters);
  surface.append(controls,output);
  const initial={home:0,tools:1,history:2,guide:3,prompts:4,articles:3,reader:location.pathname.includes("01-")?2:1,roadmap:1,error:4}[page];
  const art=$(".pw-art",stage) || el("figure","pw-art");
  art.removeAttribute("aria-hidden");
  if (!home) art.innerHTML='<canvas width="640" height="640"></canvas><figcaption></figcaption>';
  art.insertAdjacentHTML("afterbegin",'<div class="pw-orbit" aria-hidden="true"><i></i><i></i><i></i><i></i></div>');
  $("figcaption",art).innerHTML=`<span class="pw-drag">${icon(icons.drag)}<span></span></span>
    <button type="button">${icon(icons.prev)}</button><span class="pw-number"></span><button type="button">${icon(icons.next)}</button>`;
  const canvas=$("canvas",art);
  canvas.tabIndex=0;
  canvas.setAttribute("role","img");
  canvas.style.backgroundImage="url("+base+"assets/plinta/forms/"+initial+".webp)";
  const inset=home?el("canvas","shape-inset"):null;
  const sculpture=window.PlintaSculpture.mount(canvas,initial,i=>{
    $(".pw-number",art).textContent="0"+(i+1)+" / 05";
    all(".pw-shapes button").forEach((b,index)=>b.setAttribute("aria-pressed",String(index===i)));
  },inset);
  const [prev,next]=all("button",art);
  prev.onclick=()=>sculpture.step(-1);
  next.onclick=()=>sculpture.step(1);

  stage.classList.add("pw-stage");
  const lead=$(".hero-lead,.art-lead,.os-home-sub,[data-i18n=errDesc]",stage);
  const kicker=$(".art-kicker-row,.hero-pill,.error-code",stage);
  const extras=$(".hero-actions",stage);
  if(!home) {
    copy.append(kicker || sectionName,title,lead);
    if($(".art-meta-row",stage)) copy.insertBefore($(".art-meta-row",stage), title);
    if($(".art-tag-row",stage)) copy.append($(".art-tag-row",stage));
    panel.append(copy,art);
    stage.prepend(panel);
    copy.append(surface);
    if(extras) copy.append(extras);
  }
  if(tools) {
    panel.classList.add("pw-stage");
    stage.remove();
    $(".os-topbar").after(panel);
    const heading=el("div","pw-tool-heading");
    heading.append(title,lead);
    copy.insertBefore(heading,surface);
    const syncTool=()=>{
      const active=$("#os-home-view").hidden;
      panel.classList.toggle("pw-in-tool",active);
      heading.hidden=active;
      if(active) {
        if(!output.hidden) $(".pw-result-head button",output)?.click();
        const id=location.hash.slice(1).split("?")[0];
        const idx=window.PlintaCatalog.tools.findIndex(row=>row[0]===id);
        sculpture.set((idx+1)%5);
      } else sculpture.set(initial);
    };
    new MutationObserver(syncTool).observe($("#os-breadcrumb"),{childList:true});
    syncTool();
  }

  const navLabels=[];
  function prepareHome() {
    const entry=$('[aria-label="Plinta Core Workspaces"]');
    const intro=$(".landing-intro",copy);
    const [guide,browse]=all(".landing-actions a",copy);

    const studio=el("section","landing-studio container");
    studio.id="create";
    const about=el("div");
    const heading=el("h2");
    about.append(heading,lead);
    studio.append(about,surface);
    entry.after(studio);
    navLabels.push(()=>{
      intro.textContent=t("Learn web design through interactive lessons and build with 47 tools that run in your browser.","Учи уеб дизайн с интерактивни уроци и създавай с 47 инструмента в браузъра си.");
      guide.textContent=t("Start the guide","Към уроците")+" ↗";
      browse.textContent=t("Explore tools","Инструменти")+" ↗";
      heading.textContent=t("Create with Plinta","Създай с Plinta");
    });

    const directory=$(".container",entry);
    const overview=$(".cells-grid",entry);
    const summaries=all(".ledger-desc",overview);
    const original=summaries.map(p=>p.textContent);
    const translated=[
      "47 локални инструмента за изображения, код, цветове, звук и работа с AI модели.",
      "13 епохи от Античността до пространствения дизайн. Упражнения по перспектива и светлосенки.",
      "10 интерактивни урока по уеб разработка и 12 ръководства за работа с AI.",
      "30 промпта с инструкции стъпка по стъпка за Next.js, GSAP, Three.js, SEO и сигурност."
    ];
    navLabels.push(()=>summaries.forEach((p,i)=>p.textContent=t(original[i],translated[i])));
    const tabs=$(".directory-tabs",directory);
    tabs.replaceChildren();
    tabs.setAttribute("role","tablist");
    const groups=[
      ["Explore","Начало",[]],
      ["Learn","Учи",[
        ["godmode.html","Interactive guide","Интерактивен наръчник","Follow ten lessons from the browser to the server.","Десет урока от браузъра до сървъра."],
        ["roadmap.html","Roadmap","Учебен план","Track your progress one task at a time.","Следи напредъка си задача по задача."],
        ["history.html","Design history","История на дизайна","Explore thirteen eras through art and sketching.","Разгледай тринадесет епохи с картини и скици."],
        ["articles.html","Articles","Статии","Read engineering articles in English and Bulgarian.","Чети технически статии на английски и български."]]],
      ["Build","Създай",[
        ["#create","Workspace","Работен плот","Describe a design task and adjust the result.","Опиши задача и редактирай резултата."],
        ["#labs","Visual labs","Лаборатории","Experiment with type, color and motion.","Изпробвай шрифтове, цветове и движение."],
        ["#workbench","Workbench","Работна среда","Try the design auditor and token builder.","Провери дизайн и създай цветови променливи."],
        ["#launch-gate","Launch checks","Преди публикуване","Review your site before it goes live.","Прегледай сайта си преди пускане."]]],
      ["Reference","Справки",[
        ["#encyclopedia","Glossary","Речник","Look up design and architecture terms.","Потърси термини от дизайна и архитектурата."],
        ["#reference","Quick reference","Справочник","Keep essential design values handy.","Виж основни стойности за дизайн."],
        ["#search-matrix","Search matrix","Търсачки","Compare approaches to search visibility.","Сравни подходи за видимост при търсене."],
        ["#resources","Resources","Ресурси","Open documentation, design systems and MCP resources.","Отвори документация, дизайн системи и MCP ресурси."]]]
    ];
    const symbols=[
      '<path d="M0 0h15v15H0zm19 0h15v15H19zM0 19h15v15H0zm19 0h15v15H19z"/>',
      '<circle cx="17" cy="17" r="13" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="17" cy="17" r="5"/>',
      '<path d="M0 33 12 1h9L9 33zm14 0L26 1h9L23 33Z"/>',
      '<path d="m0 9 17-9 17 9-17 9zm0 8 5-2.7 12 6.4 12-6.4 5 2.7-17 9zm0 8 5-2.7 12 6.4 12-6.4 5 2.7-17 9Z"/>'
    ];
    const panels=[];
    function select(index){
      panels.forEach((pane,i)=>{
        pane.hidden=i!==index;
        tabs.children[i].tabIndex=i===index?0:-1;
        tabs.children[i].setAttribute("aria-selected",String(i===index));
      });
    }
    groups.forEach(([en,bul,items],i)=>{
      const tab=button("",()=>select(i),"directory-tab");
      tab.id="category-"+i;
      tab.setAttribute("role","tab");
      const pane=i?el("div","cells-grid"):overview;
      pane.id="destinations-"+i;
      pane.setAttribute("role","tabpanel");
      pane.setAttribute("aria-labelledby",tab.id);
      tab.setAttribute("aria-controls",pane.id);
      tabs.append(tab);
      panels.push(pane);
      navLabels.push(()=>tab.textContent=t(en,bul));
      for(const [url,name,bgName,desc,bgDesc] of items){
        const a=link("",url);
        a.className="cell-card";
        const label=el("h2","ledger-title");
        const summary=el("p","ledger-desc");
        navLabels.push(()=>{label.textContent=t(name,bgName);summary.textContent=t(desc,bgDesc);});
        a.append(label,summary);
        pane.append(a);
      }
      directory.append(pane);
      all(".cell-card",pane).forEach((a,j)=>{
        const sigil=el("span","directory-symbol");
        sigil.setAttribute("aria-hidden","true");
        sigil.innerHTML='<svg viewBox="0 0 36 36" fill="currentColor">'+symbols[j]+'</svg>';
        a.prepend(sigil);
        const arrow=el("span","directory-arrow","↗");
        arrow.setAttribute("aria-hidden","true");
        a.append(arrow);
      });
    });
    select(0);
    navLabels.push(()=>tabs.setAttribute("aria-label",t("Explore Plinta","Разгледай Plinta")));
    tabs.onkeydown=e=>{
      const i=[...tabs.children].indexOf(e.target);
      const n=groups.length;
      const next={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key];
      if(!Number.isInteger(next)) return;
      e.preventDefault();
      select(next);
      tabs.children[next].focus();
    };
    const faq=el("section","container landing-faq");
    faq.id="questions";
    const faqTitle=el("h2");
    faq.append(faqTitle);
    navLabels.push(()=>faqTitle.textContent=$('a[href="#questions"]').textContent);
    for(const [question,answer,url] of [
      [["Where should I start?","Откъде да започна?"],["Open the interactive guide and choose your level.","Отвори интерактивния наръчник и избери ниво."],"godmode.html"],
      [["How do I find a tool?","Как да намеря инструмент?"],["Browse the tools by category or search by name.","Избери категория или потърси инструмент по име."],"tools.html"],
      [["Can I combine design tools?","Мога ли да комбинирам инструменти?"],["Choose Style kit to edit colors and typography together.","Избери комплект стилове за цветове и типография."],"#create"]]){
      const item=el("details");
      const summary=el("summary");
      const a=link("",url);
      navLabels.push(()=>{summary.textContent=t(...question);a.textContent=t(...answer)+" ↗";});
      item.append(summary,a);
      faq.append(item);
    }
    main.append(faq);

    const deck=el("section","section-block");
    deck.id="workbench";
    const inside=el("div","container");
    inside.append($(".hero-kicker"),extras,$(".plinta-wb-wrap"));
    deck.append(inside);
    studio.after(deck);
    const numbers=$('[aria-label="5 Numbers Every Designer Memorizes"]');
    numbers.id="reference";
    deck.after(numbers);
    const views=[["workbench","Workbench","Работен плот"],["labs","Visual labs","Лаборатории"],["launch-gate","Launch gate","Преди пускане"],["search-matrix","Search matrix","Търсачки"],["encyclopedia","Glossary","Речник"],["reference","Quick reference","Справочник"],["mcp","MCP","MCP"],["resources","Resources","Ресурси"]];
    const nav=el("nav","pw-views container");
    navLabels.push(()=>nav.setAttribute("aria-label",t("Detailed sections","Подробни раздели")));
    deck.before(nav);
    const show=id=>{
      if(id==="encyclopedia") window.CRAFT_LOAD_TERMS();
      views.forEach(([key],i)=>{
        document.getElementById(key).hidden=key!==id;
        nav.children[i].setAttribute("aria-pressed",String(key===id));
      });
    };
    views.forEach(([key,en,bul])=>{
      const btn=button("",()=>{
        show(key);
        if(location.hash!=="#"+key) history.pushState(null,"","#"+key);
        nav.scrollIntoView({block:"start"});
      });
      btn.setAttribute("aria-controls",key);
      navLabels.push(()=>btn.textContent=t(en,bul));
      nav.append(btn);
    });
    function sync(hash) {
      const target=document.getElementById(hash.slice(1));
      const match=views.find(([key])=>document.getElementById(key).contains(target));
      if(match) show(match[0]);
      else show("");
    }
    show("");
    sync(location.hash);
    function reveal(){
      sync(location.hash);
      const target=document.getElementById(location.hash.slice(1));
      if(target && views.some(([key])=>document.getElementById(key).contains(target))) {
        requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));
      }
    }
    window.addEventListener("hashchange",reveal);
    if(location.hash) reveal();
    document.addEventListener("click",e=>{
      const a=e.target.closest("a");
      if(a && a.hash && a.pathname===location.pathname) sync(a.hash);
    });
    $("#glossary-search").addEventListener("input",()=>show("encyclopedia"));
  }
  if(home) prepareHome();

  // Keep the original fragment targets, progress controls and lesson engines alive.
  function preparePath() {
    const container=$("#roadmap-list,.gm-chapters,.studios-stack");
    const selector=page==="guide"?".gm-chapter":page==="history"?".studio-card":".roadmap-phase";
    const nav=el("nav","pw-path");
    let active="";
    function show(key) {
      active=key;
      all(selector).forEach(n=>n.classList.toggle("pw-inactive",key!==""&&n.id!==key));
      all("button",nav).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===key)));
      all(".studio-jump-link").forEach(a=>a.setAttribute("aria-current",String(a.hash==="#"+key)));
    }
    function refresh(){
      const nodes=all(selector);
      nav.replaceChildren();
      const label=t("View all","Покажи всички");
      const full=button(label,()=>show(""));
      full.dataset.view="";
      nav.append(full);
      nav.setAttribute("aria-label",t("Choose a section","Избери раздел"));
      nodes.forEach((node,i)=>{
        if(!node.id) node.id="lesson-"+(i+1);
        const name=$("h2,h3",node)?.textContent.trim()||node.id;
        const btn=button(String(i+1).padStart(2,"0"),()=>show(node.id));
        btn.title=name;
        btn.dataset.view=node.id;
        btn.setAttribute("aria-label",btn.textContent+" "+name);
        btn.setAttribute("aria-controls",node.id);
        nav.append(btn);
      });
      const hash=nodes.find(n=>location.hash==="#"+n.id || n.contains(document.getElementById(location.hash.slice(1))));
      const pending=nodes.find(n=>$(".phase-task input:not(:checked),[data-gm-done][aria-pressed=false]",n));
      show(hash?.id || active || pending?.id || nodes[0]?.id || "");
    }
    if(page!=="history") container.before(nav);
    refresh();
    if(page==="roadmap") document.addEventListener("craft:langchange",refresh);
    function reveal(hash) {
      const section=document.getElementById(hash.slice(1))?.closest(selector);
      if(section) show(section.id);
    }
    document.addEventListener("click",e=>{
      const a=e.target.closest("a");
      if(a?.hash && a.pathname===location.pathname) reveal(a.hash);
      const level=e.target.closest("[data-gm-level]")?.dataset.gmLevel;
      if(level) show(level==="all"?"":all(selector).find(n=>n.dataset.level===level)?.id||"");
    },true);
    window.addEventListener("hashchange",()=>reveal(location.hash));
    main.addEventListener("pw-reveal",e=>show(e.detail));
  }
  if(["guide","roadmap","history"].includes(page)) preparePath();

  const suggestions={
    home:["palette","kit","shape","plan"], tools:["images","gradient","json"], history:["compare","palette","perspective"],
    reader:["outline","chart","tools"],articles:["reading","vram","audit"],guide:["next","git","plan"],
    roadmap:["next","progress","type"],prompts:["brief","motion","seo"],error:["tools","reading","plan"]
  };
  const examples={
    kit:["type","Style kit","Стил"],shape:["spark","3D studio","3D студио"],
    palette:["palette","Build a palette","Създай палитра"],type:["type","Type scale","Типографска скала"],
    chart:["chart","Plot data","Начертай графика"],plan:["plan","Learning path","Учебен план"],
    images:["spark","Resize an image","Преоразмери снимка"],gradient:["palette","CSS gradient","CSS градиент"],
    json:["tools","Format JSON","Форматирай JSON"],compare:["chart","Compare eras","Сравни епохи"],
    perspective:["plan","Perspective","Перспектива"],outline:["plan","Reading guide","По раздели"],
    reading:["plan","Compare articles","Сравни статиите"],vram:["chart","LLM VRAM","LLM VRAM"],
    audit:["tools","UI verification","Проверки на UI"],next:["plan","Next step","Следваща стъпка"],
    progress:["chart","My progress","Напредък"],git:["tools","Learn Git","Научи Git"],
    brief:["plan","Project brief","Задание"],motion:["spark","Motion prompts","Промптове за анимация"],
    seo:["tools","SEO prompts","SEO промптове"],tools:["tools","Find tools","Намери инструменти"]
  };
  const names={home:["Local workspace","Локално пространство"],history:["Design history","История на дизайна"],prompts:["Prompt studio","Студио за промптове"],tools:["Local tools","Локални инструменти"],roadmap:["Learning path","Учебен план"]};
  function localize() {
    if(home) {
      const text=title.textContent;
      const cut=text.indexOf(". ");
      if(cut>0) title.replaceChildren(text.slice(0,cut+1)+" ",el("span","",text.slice(cut+2)));
    }
    if(names[page]) sectionName.textContent=t(...names[page]);
    canvas.setAttribute("aria-label",t("3D sculpture. Drag or use arrow keys to rotate.","3D фигура. Завърти с плъзгане или със стрелките."));
    $(".pw-drag span",art).textContent=t("Drag to rotate","Завърти с плъзгане");
    prev.setAttribute("aria-label",t("Previous shape","Предишна форма"));
    next.setAttribute("aria-label",t("Next shape","Следваща форма"));
    input.placeholder=home?t("What do you want to create?","Какво да създадем?"):t("Ask Plinta…","Попитай Plinta…");
    input.setAttribute("aria-label",input.placeholder);
    submit.setAttribute("aria-label",t("Generate workspace","Създай работно пространство"));
    starters.replaceChildren();
    for(const id of suggestions[page]){
      const [symbol,en,bul]=examples[id];
      const b=button(t(en,bul),()=>generate(t(en,bul),id));
      b.insertAdjacentHTML("afterbegin",icon(icons[symbol]));
      starters.append(b);
    }
    navLabels.forEach(fn=>fn());
  }
  localize();
  new MutationObserver(localize).observe(root,{attributes:true,attributeFilter:["data-lang","data-article-lang"]});


  function field(parent,label,type,value,attrs={}) {
    const wrap=el("label","pw-field",label);
    const control=el("input");
    Object.assign(control,{type},attrs,{value});
    wrap.append(control);
    parent.append(wrap);
    return control;
  }
  function card(label) {
    const block=el("section","pw-block");
    block.append(el("h3","",label));
    return block;
  }
  const route=path=>base+path;
  const toolLink=id=>link(window.PlintaCatalog.tools.find(item=>item[0]===id)[1],route("tools.html#"+id));
  function copyButton(get) {
    const label=t("Copy","Копирай");
    const btn=button(label,async()=>{
      try { await navigator.clipboard.writeText(get()); btn.textContent=t("Copied","Копирано"); }
      catch { btn.textContent=t("Select text to copy","Маркирай текста"); }
      setTimeout(()=>btn.textContent=label,1500);
    });
    return btn;
  }
  function jump(node) {
    if(!node) return;
    if(node.matches(".roadmap-phase,.gm-chapter,.studio-card")) main.dispatchEvent(new CustomEvent("pw-reveal",{detail:node.id}));
    if(node.id) location.hash=node.id;
    node.setAttribute("tabindex","-1");
    node.focus({preventScroll:true});
    node.scrollIntoView({block:"start"});
  }
  function searchField(selector,value) {
    const field=$(selector);
    if(!field) return;
    field.value=value;
    field.dispatchEvent(new Event("input",{bubbles:true}));
  }
  const words=q=>q.toLowerCase().split(/[^\p{L}\d]+/u).filter(w=>w.length>1&&!/^(to|an|in|me|and|my|the|of|for|or|how|create|make|show|build|want|да|ми|за|на|от|искам|създай|покажи)$/.test(w));
  function ranked(items,q,describe) {
    const keys=words(q);
    return items.map(item=>{
      const text=describe(item).toLowerCase();
      const score=keys.reduce((s,key)=>s+(text.includes(key)?key.length:0),0);
      return {item,score};
    }).filter(row=>row.score).sort((a,b)=>b.score-a.score).map(row=>row.item);
  }
  const hexPattern=/#(?:[\da-f]{6}|[\da-f]{3})\b/ig;
  function colorize(hex) {
    const v=hex.length===4?hex.slice(1).split("").map(c=>c+c).join(""):hex.slice(1);
    return v.match(/../g).map(x=>parseInt(x,16));
  }
  const asHex=rgb=>"#"+rgb.map(v=>Math.round(v).toString(16).padStart(2,"0")).join("");
  function chroma(q) {
    const match=q.match(hexPattern);
    if (match) return match.map(c=>asHex(colorize(c)));
    const choices=[[/red|червен/i,"#e32c45"],[/orange|оранж/i,"#fa7024"],[/teal|тюркоаз/i,"#008d92"],[/green|зелен/i,"#16955e"],[/purple|violet|лилав/i,"#7f44e8"],[/pink|розов/i,"#ec4899"],[/blue|син/i,"#2155ff"],[/black|черен/i,"#101426"],[/white|бял/i,"#ffffff"]];
    return choices.filter(([re])=>re.test(q)).map(([,hex])=>hex);
  }
  function shapeStudio(q) {
    const box=card(t("3D form","3D форма"));
    const shapes=el("div","pw-shapes");
    const index=[/knot|възел/i,/loop|ring|торус/i,/column|колона/i,/twist|спирал/i,/sphere|orb|сфер/i].findIndex(re=>re.test(q));
    const selected=index<0?initial:index;
    const row=el("div","pw-row");
    const shade=field(row,t("Color","Цвят"),"color",chroma(q)[0]||workspace.color);
    shade.dataset.binding="/color";
    shade.oninput=()=>workspace.setColor(shade.value);
    const tilt=field(row,t("Tilt","Наклон"),"range",0,{min:-180,max:180});
    const turn=field(row,t("Turn","Завъртане"),"range",0,{min:-180,max:180});
    tilt.oninput=()=>sculpture.rotate(0,+tilt.value);
    turn.oninput=()=>sculpture.rotate(1,+turn.value);
    for(let i=0;i<5;i++){
      const b=button("0"+(i+1),()=>{
        sculpture.set(i,colorize(shade.value).map(c=>c/255));
        tilt.value=turn.value=0;
      });
      b.setAttribute("aria-pressed",String(i===selected));
      shapes.append(b);
    }
    if(inset) {
      inset.tabIndex=0;
      inset.setAttribute("role","img");
      inset.setAttribute("aria-label",canvas.getAttribute("aria-label"));
      box.append(inset);
    }
    box.append(shapes,row);
    sculpture.set(selected);
    workspace.setColor(shade.value);
    return box;
  }
  function palette(q,gradient=false) {
    const colors=chroma(q);
    const box=card(gradient?t("Gradient","Градиент"):t("Color palette","Цветова палитра"));
    const row=el("div","pw-row");
    const first=field(row,t("Base","Основа"),"color",colors[0]||workspace.color);
    first.dataset.binding="/color";
    const second=gradient?field(row,t("End","Край"),"color",colors[1]||"#ffb04e"):null;
    const steps=field(row,gradient?t("Angle","Ъгъл"):t("Shades","Нюанси"),"range",gradient?120:Math.min(9,Math.max(3,Number(q.match(/\b[3-9]\b/)?.[0]||5))),{min:gradient?0:3,max:gradient?360:9});
    const sample=el("div","pw-sample");
    const code=el("code","pw-code");
    function refresh(){
      const rgb=colorize(first.value);
      const n=+steps.value;
      if(gradient){
        const css="linear-gradient("+n+"deg, "+first.value+", "+second.value+")";
        sample.style.background=css;
        code.textContent="background: "+css+";";
      } else {
        const list=Array.from({length:n},(_,i)=>{
          const w=i/(n-1)*2-1;
          return asHex(rgb.map(v=>w<0?v-(255-v)*w*.88:v*(1-w*.68)));
        });
        sample.replaceChildren(...list.map(c=>{
          const swatch=button("",()=>workspace.setColor(c),"pw-swatch");
          swatch.title=c;
          swatch.setAttribute("aria-label",c);
          swatch.style.background=c;
          return swatch;
        }));
        code.textContent=list.map((c,i)=>"--color-"+(i+1)+": "+c+";").join(" ");
      }
    }
    row.oninput=e=>{
      if(e.target===first) workspace.setColor(first.value);
      refresh();
    };
    first.addEventListener("sync",refresh);
    workspace.setColor(first.value);
    box.append(sample,row,code,copyButton(()=>code.textContent),toolLink(gradient?"css-gradient":"css-color"));
    refresh();
    return box;
  }
  function typography(q) {
    const box=card(t("Type scale","Типографска скала"));
    const row=el("div","pw-row");
    const px=Number(q.match(/\b(\d{2})\s*px/i)?.[1])||16;
    const size=field(row,t("Base","Основа"),"range",px,{min:12,max:28});
    const ratio=field(row,t("Ratio","Пропорция"),"range",1.25,{min:1.05,max:1.5,step:.01});
    const sample=el("div","pw-type");
    const code=el("code","pw-code");
    function refresh(){
      const scale=[3,2,1,0].map(i=>Math.round(size.value*ratio.value**i*10)/10);
      workspace.type=scale;
      workspace.syncPreview();
      sample.replaceChildren(...scale.map(v=>{
        const line=el("div","",v+"px  Plinta");
        line.style.fontSize=v+"px";
        return line;
      }));
      code.textContent=scale.map((v,i)=>"--step-"+(3-i)+": "+v+"px;").join(" ");
    }
    row.oninput=refresh;
    box.append(row,sample,code,copyButton(()=>code.textContent),toolLink("css-font"));
    refresh();
    return box;
  }
  function designPreview(q) {
    const box=card(t("Live style preview","Преглед на стила"));
    const value=q.match(/["“„](.+?)["”]/)?.[1]||"Plinta";
    const name=field(box,t("Sample text","Примерен текст"),"text",value,{maxLength:90});
    const demo=el("div","pw-demo");
    const heading=el("strong","",name.value);
    const specimen=el("span","","Aa  Бб  0123456789");
    const copy=el("code","pw-code");
    const update=()=>{
      const {color,type}=workspace;
      heading.textContent=name.value;
      heading.style.fontSize=type[0]+"px";
      specimen.style.fontSize=type[3]+"px";
      const light=colorize(color).map(x=>x/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
      const ink=light[0]*.2126+light[1]*.7152+light[2]*.0722>.179?"#000000":"#ffffff";
      demo.style.backgroundColor=color;
      demo.style.color=ink;
      copy.textContent=":root { --brand: "+color+"; --on-brand: "+ink+"; --heading: "+type[0]+"px; --body: "+type[3]+"px; }";
    };
    demo.addEventListener("sync",update);
    name.oninput=update;
    demo.append(heading,specimen);
    box.append(demo,copy,copyButton(()=>copy.textContent));
    update();
    return box;
  }
  function chart(q) {
    const box=card(t("Data comparison","Сравнение на данни"));
    const values=q.replace(hexPattern,"").replace(/\d+px/ig,"").match(/-?\d+(?:\.\d+)?/g)?.slice(0,12)||[];
    const src=field(box,t("Values, separated by commas","Стойности, разделени със запетая"),"text",values.join(", "),{placeholder:"20, 32, 18, 45"});
    const plot=el("div","pw-bars");
    const refresh=()=>{
      const nums=src.value.trim().split(/[,;\s]+/).filter(Boolean).map(Number).slice(0,12);
      if(!nums.length||!nums.every(Number.isFinite)){
        plot.textContent=t("Enter up to 12 numbers.","Въведи до 12 числа.");
        return;
      }
      const top=Math.max(...nums.map(Math.abs))||1;
      plot.replaceChildren(...nums.map(n=>{
        const bar=el("div","",String(n));
        bar.style.setProperty("--amount",Math.abs(n)/top*100+"%");
        if(n<0) bar.classList.add("negative");
        return bar;
      }));
    };
    src.oninput=refresh;
    box.append(plot);
    refresh();
    return box;
  }
  function findTools(q) {
    const box=card(t("Local tools","Локални инструменти"));
    const src=field(box,t("Filter","Филтър"),"search",q);
    const results=el("div","pw-links");
    const refresh=()=>{
      const raw=src.value.replace(/снимк|изображени/ig," image ").replace(/преоразмер/ig," resize ").replace(/компрес/ig," compress ").replace(/шрифт/ig," font ").replace(/текст/ig," text ");
      const items=window.PlintaCatalog.tools;
      const matches=raw?ranked(items,raw,item=>item.slice(0,3).join(" ")):items;
      results.replaceChildren(...matches.slice(0,5).map(([id])=>toolLink(id)));
      if(!matches.length) results.append(t("No matching tool. Try a different keyword.","Няма такъв инструмент. Опитай друга дума."));
      results.append(link(t("All tools","Всички инструменти"),route("tools.html")));
    };
    src.oninput=refresh;
    box.append(results);
    refresh();
    return box;
  }
  function guide(q,progress=false) {
    const box=card(progress?t("Your progress","Напредък"):t("Learning path","Учебен план"));
    const phases=all(".roadmap-phase,.gm-chapter");
    if(!phases.length) {
      const row=el("div","pw-links");
      const next=el("div","pw-links");
      for(const [name,url] of [[t("Design","Дизайн"),"history.html#fine-art-studio"],[t("Code","Код"),"godmode.html"],[t("Web","Уеб"),"index.html#labs"]]){
        row.append(button(name,()=>{
          all("button",row).forEach(b=>b.setAttribute("aria-pressed",String(b.textContent===name)));
          next.replaceChildren(link("01 · "+name,url),link("02 · "+t("Practice","Упражнения"),route("tools.html")),link("03 · "+t("Track progress","Проследи напредъка"),route("roadmap.html")));
          next.firstChild.href=route(url);
        }));
      }
      box.append(row,next);
      row.children[/code|git|код/i.test(q)?1:/web|уеб/i.test(q)?2:0].click();
      return box;
    }
    const list=el("div","pw-links");
    const remaining=phases.filter(node=>$(".phase-task input:not(:checked),[data-gm-done][aria-pressed=false]",node));
    const matches=ranked(phases,q,p=>$("h2",p).textContent);
    const focus=progress ? phases : matches.length ? matches : remaining.slice(0,1);
    if(!focus.length) list.append(t("All steps complete.","Всички стъпки са готови."));
    for(const node of focus){
      const tasks=all("input[data-task-id],[data-gm-done]",node);
      const go=button("",()=>jump(document.getElementById(node.id)),"pw-link");
      const update=()=>{
        const done=tasks.filter(b=>b.checked||b.getAttribute("aria-pressed")==="true").length;
        go.textContent=done+"/"+tasks.length+" · "+$("h2",node).textContent.trim();
        go.style.setProperty("--amount",100*done/tasks.length+"%");
      };
      update();
      tasks.forEach(task=>task.addEventListener("click",()=>queueMicrotask(update),{signal:workspace.bindings.signal}));
      list.append(go);
      if(!progress && tasks.length>1) {
        tasks.forEach(task=>{
          const label=el("label","pw-check");
          const check=el("input");
          check.type="checkbox";
          check.checked=task.checked;
          check.onchange=()=>{
            if(task.checked!==check.checked) task.click();
            update();
          };
          task.addEventListener("change",()=>{check.checked=task.checked;},{signal:workspace.bindings.signal});
          label.append(check,task.labels[0].textContent.trim());
          list.append(label);
        });
      }
    }
    box.append(list);
    return box;
  }
  function compare(q) {
    const box=card(t("Movement comparison","Сравнение на течения"));
    const eras=window.CRAFT_DESIGN_HISTORY||[];
    const row=el("div","pw-pair");
    const matches=ranked(eras,q,e=>e.name);
    for(let i=0;i<2;i++){
      const side=el("div");
      const select=el("select");
      select.setAttribute("aria-label",t("Movement ","Течение ")+(i+1));
      eras.forEach(e=>select.add(new Option(e.name,e.id)));
      select.value=(matches[i]||eras[i&&matches[0]!==eras[7]?7:0]).id;
      const image=el("img");
      image.alt="";
      const info=el("p");
      const jumpTo=link("","");
      const sample=el("div","pw-sample");
      function refresh(){
        const era=eras[select.selectedIndex];
        image.src=era.image;
        info.textContent=era.origin+" · "+era.era;
        sample.replaceChildren(...era.visualDna.palette.map(hex=>{
          const sw=button("",()=>generate(hex,"palette"),"pw-swatch");
          sw.title=hex;
          sw.setAttribute("aria-label",hex);
          sw.style.background=hex;
          return sw;
        }));
        jumpTo.href="#"+era.id;
        jumpTo.textContent=era.name;
        jumpTo.onclick=()=>{
          $('[data-era-domain=all]')?.click();
          searchField("#history-search","");
        };
      }
      select.onchange=refresh;
      refresh();
      side.append(select,image,sample,info,jumpTo);
      row.append(side);
    }
    box.append(row);
    return box;
  }
  function reading(q) {
    const box=card(t("Reading guide","По раздели"));
    const list=el("div","pw-links");
    if(page==="reader"){
      const chapters=all(".art-prose h2").filter(n=>n.getClientRects().length);
      const matches=ranked(chapters,q,n=>n.textContent);
      (matches.length?matches:chapters).forEach(n=>{
        const a=link(n.textContent,"#"+n.id);
        list.append(a);
      });
    } else {
      window.PlintaCatalog.pages.filter(p=>p.cat==="Article").forEach(article=>{
        const item=all(".art-card").find(n=>n.href.endsWith(article.url));
        const name=item?$(".art-card-title",item).innerText:article.title;
        list.append(link(name,article.url));
        if(item) list.append(el("small","",$(".art-meta-row",item).innerText.replace(/\s+/g," ")));
      });
    }
    box.append(list);
    return box;
  }
  function promptPicker(q) {
    const box=card(t("Prompt builder","Шаблони за промптове"));
    const items=window.CRAFT_PROMPTS;
    const select=el("select");
    select.setAttribute("aria-label",t("Prompt","Промпт"));
    const matches=ranked(items,q,p=>[p.titleEn,p.titleBg,p.cat,p.catLabelEn].join(" "));
    for(const p of matches.length?matches:items) select.add(new Option(t(p.titleEn,p.titleBg),p.id));
    const result=el("pre","pw-code");
    const values={};
    const refresh=()=>{
      const template=items.find(p=>p.id===select.value).prompt;
      result.textContent=template.replace(/\[(PROJECT|NICHE|AUDIENCE|MOOD)\]/g,(raw,key)=>values[key].value.trim()||raw);
    };
    const grid=el("div","pw-pair");
    for(const key of ["project","niche","audience","mood"]){
      const source=$("#var-"+key);
      values[key.toUpperCase()]=field(grid,source.labels?.[0]?.innerText||key,"text",source.value,{maxLength:150});
    }
    grid.oninput=select.onchange=refresh;
    box.append(select,grid,result,copyButton(()=>result.textContent),button(t("Apply to all prompts","Приложи навсякъде"),()=>{
      Object.entries(values).forEach(([key,control])=>searchField("#var-"+key.toLowerCase(),control.value));
      jump($("#prompts-grid"));
    }));
    refresh();
    return box;
  }


  function table(q,data) {
    const box=card(data?.title||t("Comparison table","Таблица за сравнение"));
    const grid=el("table");
    const headers=data?.headers || t("Item,Value","Име,Стойност").split(",");
    const rows=data?.rows || q.split(/[;\n]/).map(s=>s.split(/[:,]/));
    if(!Array.isArray(headers)||!Array.isArray(rows)) return;
    const head=grid.createTHead().insertRow();
    headers.slice(0,5).forEach(label=>head.append(el("th","",String(label))));
    const body=grid.createTBody();
    for(const row of rows.slice(0,12)){
      if(!Array.isArray(row)) continue;
      const tr=body.insertRow();
      row.slice(0,5).forEach(s=>tr.insertCell().textContent=String(s));
    }
    box.append(grid,copyButton(()=>grid.innerText));
    return box;
  }
  function checklist(data){
    if(!Array.isArray(data.items)) return;
    const box=card(String(data.title||t("Checklist","Задачи")));
    for(const item of data.items.slice(0,12)){
      const label=el("label","pw-check");
      const check=el("input");
      check.type="checkbox";
      label.append(check,String(item));
      box.append(label);
    }
    return box;
  }
  function reference(q){
    const box=card(t("Reference","Справочник"));
    const terms=window.CRAFT_GET_TERMS();
    const matches=ranked(terms,q,n=>n.en+" "+n.bg);
    matches.slice(0,3).forEach(term=>{
      const line=el("details");
      line.append(el("summary","",bg()&&term.bg?term.bg:term.en),el("p","",bg()&&term.defBg?term.defBg:term.defEn));
      box.append(line);
    });
    if(!matches.length) return findTools(q);
    box.append(link(t("Glossary","Речник"),route("index.html#encyclopedia")));
    return box;
  }
  const builders={
    palette:q=>palette(q),gradient:q=>palette(q,true),type:typography,chart,table,tools:findTools,shape:shapeStudio,
    plan:q=>guide(q),progress:q=>guide(q,true),reading,checklist:(_,node)=>checklist(node),preview:designPreview,
    ...(home?{reference}:{}),
    ...(page==="prompts"?{brief:promptPicker}:{}),
    ...(page==="history"?{compare,perspective:()=>{
      const box=card(t("Drawing studio","Ателие"));
      box.append(link(t("Perspective","Перспектива"),"#studio-perspective"),link(t("Light and shadow","Светлосенки"),"#studio-chiaroscuro"),link(t("Composition","Композиция"),"#studio-composition"));
      return box;
    }}:{})
  };
  function localPlan(q,id) {
    const intent={images:["tools","resize"],json:["tools","JSON"],vram:["tools","VRAM"],audit:["reading",""],outline:["reading",""],next:["plan",""],git:["plan","Git"],motion:["brief","motion"],seo:["brief","SEO"],tools:["tools",""]};
    if(id && id!=="kit") return [intent[id]||[id,q]];
    const choices=[];
    if(id==="kit"||/brand kit|style kit|website|landing page|design system|бранд|уебсайт|сайт|дизайн система/i.test(q)){
      return [["preview",q],["palette",q],["type",q],["gradient",q]];
    }
    if(/preview|преглед/i.test(q)) choices.push(["preview",q]);
    if(/3d|sculpture|shape|sphere|торус|фигура|сфер/i.test(q)) choices.push(["shape",q]);
    if(/checklist|to-do|списък|задачи/i.test(q)) {
      const items=q.replace(/^.*?(checklist|to-do|списък|задачи)\s*:?/i,"").split(/[,;]+/).map(x=>x.trim()).filter(Boolean);
      if(items.length) choices.push(["checklist",q,{items}]);
    }
    if(/gradient|градиент/i.test(q)) choices.push(["gradient",q]);
    if(/palett|палитр|shades|нюанс/i.test(q)||(!choices.length&&/colou?r|цвят|цвет|#[a-f0-9]{3}/i.test(q))) choices.push(["palette",q]);
    if(/type scale|typograph|font|шрифт|типогра|(?:\d+)px/i.test(q)) choices.push(["type",q]);
    if(/chart|graph\b|график|диаграм|plot/i.test(q)) choices.push(["chart",q]);
    if(/table\b|таблиц/i.test(q)&&q.includes(":")) choices.push(["table",q.replace(/^.*?(?:table|таблица)\s*:?/i,"")]);
    if(/progress|напредък/i.test(q)) choices.push(["progress",q]);
    else if(/roadmap|plan\b|learn|план|учи|курс|следващ/i.test(q)) choices.push(["plan",q]);
    if(page==="history" && /era|compare|art|bauhaus|епох|изкуств|стил/i.test(q)) choices.push(["compare",q]);
    if(page==="prompts"&&/промпт|prompt|brief|задание/i.test(q)) choices.push(["brief",q]);
    if(/article|reading|статии|статия/i.test(q)) choices.push(["reading",q]);
    if(/json|resize|image|compress|снимк|изображени|преоразмер|tool|инструмент/i.test(q)) choices.push(["tools",q]);
    if(!choices.length){
      const fallback={guide:"plan",roadmap:"plan",history:"compare",prompts:"brief",reader:"reading",articles:"reading",tools:"tools",error:"tools"};
      const found=ranked(window.PlintaCatalog.tools,q,item=>item[1]);
      choices.push([fallback[page]||(found.length?"tools":"reference"),q]);
    }
    return choices;
  }

  // Local subset of A2UI 1.0. Plinta owns one flat surface, its catalog and actions.
  // Existing nodes survive incremental updates so drafts and focus are preserved.
  const workspace={
    color:"#d53705",
    serial:0,
    reset() {
      this.bindings?.abort();
      this.bindings=new AbortController();
      this.color="#d53705";
      this.type=[31.3,25,20,16];
      this.serial=0;
      this.list=el("div","pw-results");
    },
    syncPreview(){
      all(".pw-demo",this.list).forEach(n=>n.dispatchEvent(new Event("sync")));
    },
    setColor(value) {
      this.receive({version:"1.0",updateDataModel:{surfaceId:"workspace",path:"/color",value}});
    },
    receive(message) {
      if(message?.version!=="1.0") return;
      const {updateComponents,updateDataModel}=message;
      if(updateDataModel?.surfaceId==="workspace"&&updateDataModel.path==="/color"){
        const hex=updateDataModel.value;
        if(typeof hex!=="string"||!/^#[0-9a-f]{6}$/i.test(hex)) return;
        this.color=hex;
        this.syncPreview();
        sculpture.tint(colorize(hex).map(x=>x/255));
        all('[data-binding="/color"]',this.list).forEach(field=>{
          field.value=hex;
          field.dispatchEvent(new Event("sync"));
        });
        return;
      }
      if(updateComponents?.surfaceId!=="workspace"||!Array.isArray(updateComponents.components)) return;
      for(const node of updateComponents.components.slice(0,5)) {
        const kind=node?.component;
        if(typeof kind!=="string"||!Object.hasOwn(builders,kind)) continue;
        if(typeof node.id!=="string"||!/^\w{1,40}$/.test(node.id)) continue;
        const old=all(".pw-block",this.list).find(b=>b.dataset.key===node.id);
        if(!old && this.list.children.length>=5) continue;
        if(!this.list.children.length) sculpture.set(({type:2,chart:3,brief:4,plan:1,compare:2,reading:3,gradient:1})[kind]??initial);
        const block=builders[kind](typeof node.query==="string"?node.query:"",node);
        if(!block) continue;
        block.dataset.key=node.id;
        block.dataset.component=kind;
        const remove=button("×",()=>{
          block.remove();
          if(!this.list.children.length) $(".pw-result-head button",output).click();
          else input.focus();
        },"pw-remove");
        remove.setAttribute("aria-label",t("Remove ","Премахни ")+$("h3",block).textContent);
        block.prepend(remove);
        if(old) old.replaceWith(block);
        else this.list.append(block);
      }
    }
  };
  function offerModelDownload(state) {
    if(!["downloadable","downloading"].includes(state)||$(".pw-enable")) return;
    const label=t("Download browser AI model","Изтегли AI модел за браузъра");
    const enable=button(label,async()=>{
      enable.disabled=true;
      try {
        const session=await window.LanguageModel.create({monitor(m){
          m.addEventListener("downloadprogress",e=>{
            enable.textContent=t("Downloading","Изтегляне")+" "+Math.round(e.loaded*100)+"%";
          });
        }});
        session.destroy();
        enable.textContent=t("Local AI ready","Локалният AI е готов");
      } catch {
        enable.disabled=false;
        enable.textContent=t("Download failed. Retry","Неуспешно изтегляне. Опитай пак");
      }
    },"pw-link pw-enable");
    controls.append(enable);
  }
  // Parse only complete lines. Model output never supplies HTML, destinations or actions.
  let run;
  async function generate(raw,id) {
    const q=raw.trim();
    if(!q) return;
    const append=!output.hidden && /^(?:add\b|also\b|include\b|добави|включи|плюс|\+)/i.test(q);
    if(!append) workspace.reset();
    const list=workspace.list;
    const startCount=list.children.length;
    run?.abort();
    const controller=new AbortController();
    run=controller;
    const {signal}=controller;
    output.hidden=false;
    const status=el("span","pw-status");
    status.setAttribute("role","status");
    const row=el("div","pw-result-head");
    const clear=button(t("Clear","Изчисти")+" ×",()=>{
      controller.abort();
      workspace.reset();
      output.replaceChildren();
      output.hidden=true;
      input.value="";
      sculpture.set(initial);
      input.focus();
    });
    clear.setAttribute("aria-label",t("Clear workspace","Изчисти"));
    row.append(status,clear);
    output.replaceChildren(row);
    input.value=q;
    output.append(list);
    const prior=surface.getBoundingClientRect().top;
    if(prior>innerHeight*.54 || prior<65) surface.scrollIntoView({block:"start"});
    function add(kind,arg,data) {
      if(signal.aborted||list.children.length>=5||!Object.hasOwn(builders,kind)) return;
      const node={...data,id:"block"+(++workspace.serial),component:kind,query:arg};
      workspace.receive({version:"1.0",updateComponents:{surfaceId:"workspace",components:[node]}});
    }
    let model;
    if(!id && window.LanguageModel){
      status.textContent=t("Checking local model…","Проверка за локален модел…");
      try {
        const available=await window.LanguageModel.availability();
        if(signal.aborted) return;
        offerModelDownload(available);
        if(available==="available") {
          status.textContent=t("Composing on device…","Генериране на устройството…");
          const context=all(".art-prose h2,.gm-chapter h2,.phase-body h2,.os-ws-title").filter(h=>h.getClientRects().length).map(h=>h.textContent.trim()).join(" | ").slice(0,900);
          model=await window.LanguageModel.create({signal,initialPrompts:[{role:"system",content:
            "Compose 1 to 5 interactive UI blocks for Plinta's "+page+" page. Visible topics: "+context+
            ". Output only newline-separated JSON objects, one per line. Allowed kind values: "+Object.keys(builders).join(", ")+
            '. Example: {"kind":"palette","query":"#d53705"}. Use {kind,query} for most blocks. Include hex colors in palette and gradient queries. Type uses px. For brand kits include preview, palette, type and gradient. Shape controls a 3D form. Tools takes a short English tool keyword. Chart query is a comma-separated numeric series. Table uses {kind,title,headers:[strings],rows:[[strings]]}. Checklist uses {kind,title,items:[strings]}. Only compare data from the request. Never fabricate data. Match the user language.'}]});
          const stream=model.promptStreaming(append?"Current base color "+workspace.color+". "+q:q,{signal});
          let pending="";
          const parse=async line=>{
            try {
              const data=JSON.parse(line);
              if(home && data?.kind==="reference") await window.CRAFT_LOAD_TERMS();
              if(!signal.aborted && data?.version==="1.0") workspace.receive(data);
              if(typeof data?.kind==="string") add(data.kind,typeof data.query==="string"?data.query:q,data);
            } catch { /* Skip malformed lines. */ }
          };
          for await(const chunk of stream) {
            if(signal.aborted||list.children.length>=5) break;
            pending+=chunk;
            if(pending.length>16000) break;
            const lines=pending.split("\n");
            pending=lines.pop();
            for(const line of lines) await parse(line);
          }
          await parse(pending);
        }
      } catch { /* The local planner handles unavailable sessions and model errors. */ }
      finally { model?.destroy(); }
    }
    if(signal.aborted) return;
    if(list.children.length===startCount) {
      status.textContent=t("Local workspace","Локално пространство");
      for(const [kind,arg,data] of localPlan(q,id)){
        if(kind==="reference") await window.CRAFT_LOAD_TERMS();
        add(kind,arg,data);
        await new Promise(resolve=>requestAnimationFrame(resolve));
      }
    } else status.textContent=t("On-device AI","Локален AI");
    if(!signal.aborted && list.children.length){
      const actions=el("div","pw-row");
      if(startCount>=5) status.textContent=t("Remove a component to add another","Премахни компонент, за да добавиш друг");
      else if(append) list.lastChild.scrollIntoView({block:"nearest"});
      for(const key of ["preview","palette","gradient","type","chart"]) {
        if($('[data-component="'+key+'"]',list)) continue;
        const [,en,bul]=examples[key]||["","Preview","Преглед"];
        const extra=button("+ "+t(en,bul),()=>{
          add(key,"");
          extra.remove();
          list.lastChild?.scrollIntoView({block:"nearest"});
          if(list.children.length>=5) actions.remove();
        });
        actions.append(extra);
      }
      if(list.children.length<5) output.append(actions);
    }
  }
  form.onsubmit=e=>{ e.preventDefault(); generate(input.value); };
});
