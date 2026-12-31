(function(){
  "use strict";

  var root=document.documentElement;

  document.getElementById("year").textContent=new Date().getFullYear();

  var I18N={
    en:{
      featKicker:"Featured work",featTitle:"Featured <em>work</em>",featSide:"Three of five documented projects. Full list, drawings and files on the Work page.",whatTitle:"What I <em>do</em>",whatSide:"Documented work first. Everything else is marked as studying.",do1t:"CAD & technical drawing",do1p:"Parts and assemblies modelled in CATIA, issued as dimensioned drawings.",do2t:"Numerical modelling",do2p:"Motion modelled and solved numerically — Euler, Heun and RK4 in Wolfram Mathematica.",do3t:"Mathematics tutoring",do3p:"Tutoring alongside my degree, in Bratislava and online.",homeExpTitle:"Experience <em>snapshot</em>",homeExpSide:"Study, work and teaching — the full story is on the About page.",exp1w:"2025 — 2028",exp1t:"B.Sc. Automation & Process Engineering",exp1p:"AIPS programme, Bratislava. In progress.",exp2w:"Alongside the degree",exp2t:"Part-time work & mathematics tutoring",exp2p:"Customer-facing work alongside studies; tutoring mathematics.",exp3w:"Next",exp3t:"Internship / student role",exp3p:"Looking for a first step into automation or industrial software.",homeExpGo:"More about me ↗",
      feat1t:"Numerical solution of vertical drone flight dynamics",feat1p:"Euler, Heun and RK4 in Wolfram Mathematica. RK4 max height error 0.004 m.",
      feat2t:"CATIA assembly drawing",feat2p:"Shaft, key and pulley together, with bill of materials. Revised & issued.",
      feat3t:"CATIA shaft design",feat3p:"Mechanical shaft modelled in CATIA, issued as a dimensioned drawing.",
      featGo:"View work ↗",learnTitle:"Now <em>learning</em>",learnSide:"In progress — not documented work yet.",learnTag:"Studying",learn1p:"Industrial control basics — logic, HMI and process visualisation.",learn2p:"Numerical work and simulation for engineering problems.",learn3p:"Scripting and automation for study and small tools.",learn4t:"German",learn4p:"Learning German alongside Arabic, English and Slovak.",shareLabel:"Share this page",shareCopied:"Copied",igTitle:"Latest on <em>Instagram</em>",ctaBandTitle:"Open to internships & <em>student roles.</em>",ctaBandBtn:"Get in touch",
      titleWork:"Work — Ahd Azzam",descWork:"Selected work by Ahd Azzam: numerical drone flight dynamics and four CATIA designs, with drawings and files.",
      titleAbout:"About — Ahd Azzam",descAbout:"About Ahd Azzam, automation engineering student in Bratislava: experience, toolkit and languages.",
      titleContact:"Contact — Ahd Azzam",descContact:"Contact Ahd Azzam — internships, student roles and mathematics tutoring in Bratislava.",
            docTitle:"Ahd Azzam — Automation Engineering Student",
      metaDesc:"Ahd Azzam, automation engineering student in Bratislava. CATIA design and numerical modelling in Wolfram Mathematica.",
      brandAria:"Ahd Azzam, home",brandSub:"Automation · Bratislava",navAria:"Sections",
      navHome:"Home",navAbout:"About",navSkills:"Skills",navProjects:"Work",navPath:"Path",navContact:"Contact",
      ctaHead:"Get in touch",
      heroEyebrow:"Automation engineering student",
      lede:"I’m <b>Ahd Azzam</b> — automation engineering student in Bratislava. I design in <b>CATIA</b>, model numerically in <b>Wolfram Mathematica</b>, and teach mathematics.",loop1:"Sense",loop2:"Model",loop3:"Decide",loop4:"Move",
      btnProjects:'View my work <span aria-hidden="true">→</span>',btnAbout:"About me",btnCV:'Download CV <span aria-hidden="true">↓</span>',
      status:'<span class="dot"></span> Open to internships & student roles',
      portraitAlt:"Portrait of Ahd Azzam",
      plateField:"Field",plateFieldV:"Automation & process engineering",
      plateBased:"Based in",plateBasedV:"Bratislava, Slovakia",
      plateFocus:"Focus",plateFocusV:"CATIA · Numerical modelling",
      plateAlso:"Also",plateAlsoV:"Mathematics tutor",
      scanCycle:"Scan cycle →",stripAria:"Tools I work with",
      stripNumerical:"Numerical methods<i>▪</i>",
      aboutTitle:"About <em>me</em>",
      aboutSide:"Automation student in Bratislava. Still studying — already modelling, computing, documenting.",
      aboutP1:"I study automation and process engineering in Bratislava: how machines sense, decide and move. What I build, I document — dimensioned drawings, numerical models, checked results.",
      aboutP2:"Alongside my studies I work part-time and <b>teach mathematics</b>. My documented work so far is CATIA design and numerical modelling; control, embedded and programming topics are in progress and marked as studying below.",
      aboutP3:"",
      pr1t:"Systems, not parts",pr1p:"Logic, sensing and software, designed as one system.",
      pr2t:"Measure before deciding",pr2p:"Dashboards that surface the signal that matters.",
      pr3t:"Built for people",pr3p:"Clear for the operator, with less downtime.",
      bey1h:"Studying",bey1p:"<b>Applied physics, elasticity, production processes, fluid mechanics.</b>",
      bey2h:"Teaching",bey2p:"<b>Mathematics tutoring</b> alongside my degree — €20/hour.",
      bey3h:"Languages",bey3p:"<b>Arabic, English and Slovak</b>; German in progress.",
      skillsTitle:"Toolkit",
      skillsSide:"Documented = used in project work on this site. Studying = coursework in progress.",
      sk1t:"Industrial & control",sk1p:"Modelling processes, programming controllers.",
      sk1l1:"MATLAB / Simulink <span>Studying</span>",sk1l2:"Siemens TIA Portal <span>Studying</span>",
      sk1l3:"SCADA / HMI systems <span>Studying</span>",sk1l4:"CATIA & technical drawing <span>Documented</span>",
      sk2t:"Mathematics & computation",sk2p:"Modelling motion, solving it numerically.",
      sk2l1:"Wolfram Mathematica <span>Research project</span>",sk2l2:"Numerical methods <span>Project work</span>",
      sk2l3:"Python",sk2l4:"C / C++",
      sk3t:"Embedded & hardware",sk3p:"Devices that sense the physical world.",
      sk3l1:"Arduino / ESP32 <span>Studying</span>",sk3l2:"Sensors & actuators <span>Studying</span>",
      sk3l3:"MQTT / IIoT <span>Studying</span>",sk3l4:"Telemetry dashboards <span>Studying</span>",
      projTitle:"<em>Projects</em>",
      projSide:"Five documented projects: one numerical study and four CATIA designs. Open a project for details, specs and files.",
      filterAria:"Filter projects",chipAll:"All",chipNum:"Numerical methods",chipCad:"CAD & drawing",
      projShowing:"{a} of {b}",outcome:"Outcome",viewPdf:"Drawing (PDF) ↗",
      pathTitle:"Experience & <em>education</em>",
      pathSide:"What I have done so far, and the next step.",
      tl1when:"2025 — 2028 · In progress",tl1t:"B.Sc. Automation & Process / Machine Information Engineering",
      tl1p:"AIPS programme in Bratislava; expected graduation 2028.",
      tl2when:"Alongside the degree",tl2t:"Work & teaching",
      tl2p:"Part-time customer-facing work alongside studies, and mathematics tutoring (€20/hour).",
      tl3when:"Next",tl3t:"First step into industry",
      tl3p:"An internship or student role in automation or industrial software.",
      stat1:"Documented projects",stat2:"CATIA drawings issued",stat3:"Expected graduation",
      contactTitle:"Contact",contactSide:"Based in Bratislava. Open to internships, student roles and tutoring.",
      contactBig:"Get in <em>touch.</em>",
      contactIntro:"For an internship, a student role, a project or mathematics tutoring — email is fastest. I reply personally.",availK:"Availability",availV:"Open to internships & student roles",
      chEmail:"Email",copy:"Copy",copied:"Copied ✓",chBased:"Based in",chBasedV:"Bratislava, Slovakia",
      formTitle:"Write to me",formDesc:"Opens your mail app with the message ready.",
      fNameLabel:"Your name",fNamePh:"Your name",fTopicLabel:"Topic",
      opt1:"Internship / student role",opt2:"Project collaboration",opt3:"Mathematics tutoring",opt4:"Something else",
      fMsgLabel:"Message",fMsgPh:"Your message…",
      compose:'Compose email <span aria-hidden="true">↗</span>',
      accentAria:"Accent colour",paletteBtn:"Menu",palettePh:"Jump to a section, switch language…",
      scrollCue:"Scroll",
      maniKicker:"Working principle",
      maniQuote:"Discipline is a control loop: <em>measure, adjust, repeat.</em>",
      maniP:"Never open-loop, never guessing when I can measure.",
      toTop:"Back to top",skip:"Skip to content",paletteAria:"Command palette",palEmpty:"No matches — try “projects” or “contact”.",formOpening:"Opening your mail app with the message ready…",copyFail:"Copy failed — long-press the address",
      palGo:"Go to",palAction:"Action",palCopyEmail:"Copy my email",palLang:"Switch language / Jazyk",
      palAccent:"Cycle accent colour",
      droneCap:"Numerical model — vertical flight",droneHint:"Drag to rotate",
      droneAria:"Interactive 3D model of a quadcopter drone from the numerical mathematics project",
      footRole:"Automation & process engineering student · Bratislava",footBuilt:"Designed and built by me",footNav:"Navigate",footConnect:"Connect"
    },
    sk:{
      featKicker:"Vybrané práce",featTitle:"Vybrané <em>práce</em>",featSide:"Tri z piatich zdokumentovaných projektov. Celý zoznam, výkresy a súbory sú na stránke Práce.",whatTitle:"Čomu sa <em>venujem</em>",whatSide:"Najprv zdokumentovaná práca. Ostatné je označené ako štúdium.",do1t:"CAD a technické kreslenie",do1p:"Súčiastky a zostavy vymodelované v CATIA, vydané ako kótované výkresy.",do2t:"Numerické modelovanie",do2p:"Pohyb modelovaný a riešený numericky — Euler, Heun a RK4 vo Wolfram Mathematica.",do3t:"Doučovanie matematiky",do3p:"Doučovanie popri štúdiu, v Bratislave aj online.",homeExpTitle:"Skúsenosti v <em>skratke</em>",homeExpSide:"Štúdium, práca a učenie — celý príbeh je na stránke O mne.",exp1w:"2025 — 2028",exp1t:"Bc. Automatizácia a procesné inžinierstvo",exp1p:"Program AIPS, Bratislava. Prebieha.",exp2w:"Popri štúdiu",exp2t:"Práca na čiastočný úväzok a doučovanie",exp2p:"Práca so zákazníkmi popri štúdiu; doučovanie matematiky.",exp3w:"Ďalej",exp3t:"Stáž / študentská pozícia",exp3p:"Hľadám prvý krok do automatizácie alebo priemyselného softvéru.",homeExpGo:"Viac o mne ↗",
      feat1t:"Numerické riešenie dynamiky letu drona",feat1p:"Euler, Heun a RK4 vo Wolfram Mathematica. Max. chyba výšky RK4 0,004 m.",
      feat2t:"Zostavný výkres v CATIA",feat2p:"Hriadeľ, pero a remenica spolu s kusovníkom. Revidované a vydané.",
      feat3t:"Návrh hriadeľa v CATIA",feat3p:"Mechanický hriadeľ vymodelovaný v CATIA, vydaný ako kótovaný výkres.",
      featGo:"Zobraziť práce ↗",learnTitle:"Práve sa <em>učím</em>",learnSide:"Prebieha — zatiaľ nie zdokumentovaná práca.",learnTag:"Študujem",learn1p:"Základy priemyselného riadenia — logika, HMI a vizualizácia procesov.",learn2p:"Numerická práca a simulácie pre inžinierske úlohy.",learn3p:"Skriptovanie a automatizácia pre štúdium a malé nástroje.",learn4t:"Nemčina",learn4p:"Učím sa nemčinu popri arabčine, angličtine a slovenčine.",shareLabel:"Zdieľať túto stránku",shareCopied:"Skopírované",igTitle:"Najnovšie na <em>Instagrame</em>",ctaBandTitle:"Otvorený stážam a <em>študentským pozíciám.</em>",ctaBandBtn:"Kontaktovať",
      titleWork:"Práce — Ahd Azzam",descWork:"Vybrané práce Ahda Azzama: numerická dynamika letu drona a štyri návrhy v CATIA, s výkresmi a súbormi.",
      titleAbout:"O mne — Ahd Azzam",descAbout:"O Ahdovi Azzamovi, študentovi automatizácie v Bratislave: skúsenosti, nástroje a jazyky.",
      titleContact:"Kontakt — Ahd Azzam",descContact:"Kontaktujte Ahda Azzama — stáže, študentské pozície a doučovanie matematiky v Bratislave.",
            docTitle:"Ahd Azzam — študent automatizačného inžinierstva",
      metaDesc:"Ahd Azzam, študent automatizácie v Bratislave. Návrhy v CATIA a numerické modelovanie vo Wolfram Mathematica.",
      brandAria:"Ahd Azzam, domov",brandSub:"Automatizácia · Bratislava",navAria:"Sekcie",
      navHome:"Domov",navAbout:"O mne",navSkills:"Zručnosti",navProjects:"Práce",navPath:"Cesta",navContact:"Kontakt",
      ctaHead:"Napíšte mi",
      heroEyebrow:"Študent automatizácie a informatizácie",
      lede:"Som <b>Ahd Azzam</b> — študent automatizácie v Bratislave. Navrhujem v <b>CATIA</b>, numericky modelujem vo <b>Wolfram Mathematica</b> a doučujem matematiku.",loop1:"Vnímať",loop2:"Modelovať",loop3:"Rozhodnúť",loop4:"Pohyb",
      btnProjects:'Moje projekty <span aria-hidden="true">↓</span>',btnAbout:"O mne",btnCV:'Stiahnuť životopis <span aria-hidden="true">↓</span>',
      status:'<span class="dot"></span> Hľadám stáž / študentskú pozíciu',
      portraitAlt:"Portrét Ahda Azzama",
      plateField:"Oblasť",plateFieldV:"Automatizácia a procesné inžinierstvo",
      plateBased:"Pôsobím v",plateBasedV:"Bratislava, Slovensko",
      plateFocus:"Zameranie",plateFocusV:"CATIA · Numerické modelovanie",
      plateAlso:"Okrem toho",plateAlsoV:"Doučujem matematiku",
      scanCycle:"Skenovací cyklus →",stripAria:"Nástroje, s ktorými pracujem",
      stripNumerical:"Numerické metódy<i>▪</i>",
      aboutTitle:"O <em>mne</em>",
      aboutSide:"Študent automatizácie v Bratislave. Stále študujem — už modelujem, počítam a dokumentujem.",
      aboutP1:"Študujem automatizáciu a procesné inžinierstvo v Bratislave: ako stroje snímajú, rozhodujú a pohybujú sa. Čo vytvorím, to dokumentujem — kótované výkresy, numerické modely, overené výsledky.",
      aboutP2:"Popri štúdiu pracujem na čiastočný úväzok a <b>doučujem matematiku</b>. Moja zdokumentovaná práca je zatiaľ návrh v CATIA a numerické modelovanie; riadenie, vstavané systémy a programovanie prebiehajú a nižšie sú označené ako štúdium.",
      aboutP3:"",
      pr1t:"Systémy, nie súčiastky",pr1p:"Logika, snímanie a softvér navrhnuté ako jeden systém.",
      pr2t:"Merať pred rozhodnutím",pr2p:"Panely, ktoré vyzdvihnú dôležitý signál.",
pr3t:"Stavané pre ľudí",pr3p:"Zrozumiteľné pre operátora, s menšími prestojmi.",
      bey1h:"Študujem",bey1p:"<b>Aplikovaná fyzika, pružnosť, výrobné procesy, mechanika tekutín.</b>",
      bey2h:"Učím",bey2p:"<b>Doučovanie matematiky</b> popri štúdiu — 20 €/hod.",
      bey3h:"Jazyky",bey3p:"<b>Arabčina, angličtina a slovenčina</b>; učím sa nemčinu.",
      skillsTitle:"Nástroje",
      skillsSide:"Zdokumentované = použité v projektovej práci na tejto stránke. Študujem = prebiehajúce štúdium.",
      sk1t:"Priemysel a riadenie",sk1p:"Modelovanie procesov, programovanie riadiacich jednotiek.",
      sk1l1:"MATLAB / Simulink <span>Študujem</span>",sk1l2:"Siemens TIA Portal <span>Študujem</span>",
      sk1l3:"Systémy SCADA / HMI <span>Študujem</span>",sk1l4:"CATIA a technické kreslenie <span>Zdokumentované</span>",
      sk2t:"Matematika a výpočty",sk2p:"Modelovanie pohybu, numerické riešenie.",
      sk2l1:"Wolfram Mathematica <span>Výskumný projekt</span>",sk2l2:"Numerické metódy <span>Projektová práca</span>",
      sk2l3:"Python",sk2l4:"C / C++",
      sk3t:"Vstavané systémy a hardvér",sk3p:"Zariadenia, ktoré snímajú fyzický svet.",
      sk3l1:"Arduino / ESP32 <span>Študujem</span>",sk3l2:"Senzory a akčné členy <span>Študujem</span>",
      sk3l3:"MQTT / IIoT <span>Študujem</span>",sk3l4:"Dashboardy telemetrie <span>Študujem</span>",
      projTitle:"<em>Projekty</em>",
      projSide:"Päť zdokumentovaných projektov: jedna numerická štúdia a štyri návrhy v CATIA. Otvorte projekt pre detaily, parametre a súbory.",
      filterAria:"Filtrovať projekty",chipAll:"Všetky",chipNum:"Numerické metódy",chipCad:"CAD a kreslenie",
      projShowing:"{a} z {b}",outcome:"Výsledok",viewPdf:"Výkres (PDF) ↗",
      pathTitle:"Skúsenosti a <em>vzdelanie</em>",
      pathSide:"Čo som doteraz robil a aký je ďalší krok.",
      tl1when:"2025 — 2028 · Prebieha",tl1t:"Bc. Automatizácia a informatizácia strojov a procesov",
      tl1p:"Program AIPS v Bratislave; očakávané ukončenie v roku 2028.",
      tl2when:"Popri štúdiu",tl2t:"Práca a učenie",
      tl2p:"Práca so zákazníkmi na čiastočný úväzok popri štúdiu a doučovanie matematiky (20 €/hod.).",
      tl3when:"Ďalej",tl3t:"Prvý krok do priemyslu",
      tl3p:"Stáž alebo študentská pozícia v automatizácii či priemyselnom softvéri.",
      stat1:"Zdokumentovaných projektov",stat2:"Vydaných výkresov CATIA",stat3:"Očakávané ukončenie štúdia",
      contactTitle:"Kontakt",contactSide:"Pôsobím v Bratislave. Otvorený stážam, študentským pozíciám a doučovaniu.",
      contactBig:"Napíšte <em>mi.</em>",
      contactIntro:"Stáž, študentská pozícia, projekt alebo doučovanie matematiky — najrýchlejšie e-mailom. Odpovedám osobne.",availK:"Dostupnosť",availV:"Otvorený stážam a študentským pozíciám",
      chEmail:"E-mail",copy:"Kopírovať",copied:"Skopírované ✓",chBased:"Pôsobím v",chBasedV:"Bratislava, Slovensko",
      formTitle:"Napíšte mi",formDesc:"Otvorí e-mailovú aplikáciu so správou pripravenou na odoslanie.",
      fNameLabel:"Vaše meno",fNamePh:"Vaše meno",fTopicLabel:"Téma",
      opt1:"Stáž / študentská pozícia",opt2:"Spolupráca na projekte",opt3:"Doučovanie matematiky",opt4:"Niečo iné",
      fMsgLabel:"Správa",fMsgPh:"Vaša správa…",
      compose:'Napísať e-mail <span aria-hidden="true">↗</span>',
      accentAria:"Farba akcentu",paletteBtn:"Menu",palettePh:"Prejsť na sekciu, zmeniť jazyk…",
      scrollCue:"Posúvajte",
      maniKicker:"Pracovný princíp",
      maniQuote:"Disciplína je regulačná slučka: <em>merať, upraviť, opakovať.</em>",
      maniP:"Nikdy v otvorenej slučke, nikdy hádať, keď môžem merať.",
      toTop:"Späť hore",skip:"Preskočiť na obsah",paletteAria:"Paleta príkazov",palEmpty:"Žiadne zhody — skúste „projekty“ alebo „kontakt“.",formOpening:"Otváram vašu e-mailovú aplikáciu so správou…",copyFail:"Kopírovanie zlyhalo — podržte adresu",
      palGo:"Prejsť na",palAction:"Akcia",palCopyEmail:"Kopírovať môj e-mail",palLang:"Switch language / Jazyk",
      palAccent:"Zmeniť farbu akcentu",
      droneCap:"Numerický model — zvislý let",droneHint:"Ťahajte pre otočenie",
      droneAria:"Interaktívny 3D model kvadrokoptéry z projektu numerickej matematiky",
      footRole:"Študent automatizácie a procesného inžinierstva · Bratislava",footBuilt:"Navrhol som a vytvoril sám",footNav:"Navigácia",footConnect:"Kontakty"
    }
  };

  var H1WORDS={
    en:{pre:["Sense.","Model."],em:["Decide.","Move."]},
    sk:{pre:["Vnímať.","Modelovať."],em:["Rozhodnúť.","Hýbať sa."]}
  };
  // Language is determined by the path: English at /, Slovak at /sk/.
  // The switcher links to the counterpart page; old ?lang= links are
  // redirected by the inline head script.
  var lang=/(^|\/)sk(\/|$)/.test(location.pathname)?"sk":"en";
  var currentFilter="all";
  var openNo="01";

  /* Hero headline reveal, React Bits "BlurText" style adapted to vanilla:
     each letter resolves out of a blur, staggered left to right.
     The accent words keep one continuous orange gradient across letters
     via --gp (each letter's slice of the gradient). */
  function buildH1(l){
    var h=H1WORDS[l],d=0.12,emTotal=h.em.join("").replace(/ /g,"").length,emSeen=0;
    function w(word,accent){
      var chars=Array.from(word).map(function(c){
        if(c===" ")return " ";
        var delay=d;d+=0.022;
        var gp=accent?'--gp:'+(emTotal>1?Math.round(emSeen/(emTotal-1)*100):0)+'%;':"";
        if(accent)emSeen++;
        return '<span class="ch" style="--cd:'+delay.toFixed(3)+'s;'+gp+'">'+c+"</span>";
      }).join("");
      d+=0.045;
      return '<span class="w" aria-hidden="true">'+chars+"</span>";
    }
    var pre=h.pre.map(function(word){return w(word,false);}).join(" ");
    var em=h.em.map(function(word){return w(word,true);}).join(" ");
    var ht=document.getElementById("heroTitle");
    if(ht){
      ht.setAttribute("aria-label",h.pre.concat(h.em).join(" "));
      ht.innerHTML=pre+" <em>"+em+"</em>";
    }
  }

  function applyLang(l,animate){
    lang=l;
    root.lang=l;
    var page=document.body.getAttribute("data-page")||"home";
    var titleKey=page==="home"?"docTitle":"title"+page.charAt(0).toUpperCase()+page.slice(1);
    var descKey=page==="home"?"metaDesc":"desc"+page.charAt(0).toUpperCase()+page.slice(1);
    document.title=I18N[l][titleKey]||I18N[l].docTitle;
    var meta=document.querySelector('meta[name="description"]');
    if(meta)meta.setAttribute("content",I18N[l][descKey]||I18N[l].metaDesc);
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var v=I18N[l][el.getAttribute("data-i18n")];if(v!=null)el.textContent=v;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function(el){
      var v=I18N[l][el.getAttribute("data-i18n-html")];if(v!=null)el.innerHTML=v;
    });
    document.querySelectorAll("[data-cv-link]").forEach(function(el){var f=l==="sk"?"Ahd-Azzam-CV-SK.pdf":"Ahd-Azzam-CV.pdf";el.setAttribute("href",el.getAttribute("href").replace(/Ahd-Azzam-CV(-SK)?\.pdf/,f));el.setAttribute("download",f);});
    document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
      var v=I18N[l][el.getAttribute("data-i18n-ph")];if(v!=null)el.setAttribute("placeholder",v);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function(el){
      var v=I18N[l][el.getAttribute("data-i18n-aria")];if(v!=null)el.setAttribute("aria-label",v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function(el){
      var v=I18N[l][el.getAttribute("data-i18n-alt")];if(v!=null)el.setAttribute("alt",v);
    });
    var cb=document.getElementById("copyEmail");
    if(cb)cb.classList.remove("copied");
    document.querySelectorAll(".lang-btn").forEach(function(b){
      var on=b.getAttribute("data-lang")===l;
      b.classList.toggle("on",on);
      if(on)b.setAttribute("aria-current","true");else b.removeAttribute("aria-current");
    });
    buildH1(l);
    render();
    if(animate){
      var main=document.querySelector("main");
      main.classList.remove("lang-anim");
      void main.offsetWidth;
      main.classList.add("lang-anim");
    }
  }

  // Switcher anchors navigate to the counterpart page; just remember
  // the choice, the destination path sets the language.
  document.querySelectorAll(".lang-btn").forEach(function(b){
    b.addEventListener("click",function(){
      try{localStorage.setItem("ahd-lang",b.getAttribute("data-lang"));}catch(e){}
    });
  });


  var PROJECTS=[
    {no:"01",cat:"numerical",
     catLabel:{en:"Numerical mathematics · Wolfram Mathematica",sk:"Numerická matematika · Wolfram Mathematica"},
     title:{en:"Numerical solution of vertical drone flight dynamics",sk:"Numerické riešenie dynamiky letu drona"},
     outcome:{en:"RK4 most accurate",sk:"RK4 najpresnejšia"},
     desc:{en:"Numerical Mathematics project with Abubakrov, supervised by RNDr. Daniela Richtáriková, PhD. We modelled a <b>1.2 kg drone in vertical flight</b> — 18 N thrust for 15 s, then 6 N, with quadratic drag — and implemented <b>Euler, Heun and RK4</b> ourselves in Wolfram Mathematica. Against an <b>NDSolve</b> reference, RK4 was decisively best: maximum height error <b>0.004 m at h = 0.5 s, in 3 ms</b>.",
           sk:"Projekt z numerickej matematiky s Abubakrovom, pod vedením RNDr. Daniely Richtárikovej, PhD. Modelovali sme <b>dron s hmotnosťou 1,2 kg vo zvislom lete</b> — ťah 18 N počas 15 s, potom 6 N, s kvadratickým odporom — a vo Wolfram Mathematica sme sami implementovali <b>Eulerovu, Heunovu a RK4 metódu</b>. Voči referencii <b>NDSolve</b> bola RK4 jednoznačne najlepšia: maximálna chyba výšky <b>0,004 m pri h = 0,5 s, za 3 ms</b>."},
     tags:{en:["Wolfram Mathematica","Euler · Heun · RK4","Error analysis"],sk:["Wolfram Mathematica","Euler · Heun · RK4","Analýza chýb"]},
     spec:{en:[["Authors","Azzam · Abubakrov"],["Methods","Euler · Heun · RK4"],["Model","Vertical flight, 0–30 s"]],
           sk:[["Autori","Azzam · Abubakrov"],["Metódy","Euler · Heun · RK4"],["Model","Zvislý let, 0–30 s"]]},
     links:[
       {href:"https://ahdazzam.github.io/ff/projects/Azzam%20-%20Abubakrov.pdf",label:{en:"Report (PDF) ↗",sk:"Práca (PDF) ↗"}},
       {href:"https://ahdazzam.github.io/ff/projects/k%C3%B3d%20vo%20Wolfram%20Mathematica.pdf",label:{en:"Mathematica code (PDF) ↗",sk:"Kód v Mathematice (PDF) ↗"}},
       {href:"https://github.com/AhdAzzam/ff/blob/main/projects/zdrojov%C3%BD%20k%C3%B3d%20vo%20Wolfram%20Mathematica%20.nb",label:{en:"Notebook (.nb) ↗",sk:"Notebook (.nb) ↗"}}
     ]},
    {no:"02",cat:"cad",
     catLabel:{en:"CAD · CATIA",sk:"CAD · CATIA"},
     title:{en:"CATIA shaft design",sk:"Návrh hriadeľa v CATIA"},
     outcome:{en:"Model → drawing",sk:"Model → výkres"},
     desc:{en:"Mechanical shaft modelled in CATIA, issued as a dimensioned PDF drawing.",
           sk:"Mechanický hriadeľ vymodelovaný v CATIA, vydaný ako kótovaný PDF výkres."},
     tags:{en:[],sk:[]},
     spec:{en:[["Output","Dimensioned PDF"]],
           sk:[["Výstup","Kótovaný PDF"]]},
     pdf:"https://ahdazzam.github.io/ff/projects/VYKRES_HRIADEL_AZZAM.pdf"},
    {no:"03",cat:"cad",
     catLabel:{en:"CAD · CATIA",sk:"CAD · CATIA"},
     title:{en:"CATIA key design",sk:"Návrh pera v CATIA"},
     outcome:{en:"Spec issued",sk:"Špecifikácia vydaná"},
     desc:{en:"Parallel key (pero) modelled in CATIA and issued as a dimensioned drawing: 90 long, 22 wide, R11 ends, Ra 3.2.",
           sk:"Pero vymodelované v CATIA a vydané ako kótovaný výkres: dĺžka 90, šírka 22, konce R11, Ra 3,2."},
     tags:{en:[],sk:[]},
     spec:{en:[["Output","Dimensioned PDF"],["Size","90 × 22"],["Weight","0.206 kg"],["Scale","1:1 · A3"]],
           sk:[["Výstup","Kótovaný PDF"],["Rozmer","90 × 22"],["Hmotnosť","0,206 kg"],["Mierka","1:1 · A3"]]},
     pdf:"https://ahdazzam.github.io/ff/projects/VYKRES_PERO_AZZAM.pdf"},
    {no:"04",cat:"cad",
     catLabel:{en:"CAD · CATIA",sk:"CAD · CATIA"},
     title:{en:"CATIA pulley design",sk:"Návrh remenice v CATIA"},
     outcome:{en:"Checked & issued",sk:"Skontrolované a vydané"},
     desc:{en:"Belt pulley modelled in CATIA: Ø200 outside, Ø81 H8 bore with 22 P9 keyway, 8× Ø12 holes, checked against its drawing before release.",
           sk:"Remenica vymodelovaná v CATIA: vonkajší Ø200, vŕtanie Ø81 H8 s drážkou 22 P9, 8× Ø12, pred vydaním skontrolovaná voči výkresu."},
     tags:{en:[],sk:[]},
     spec:{en:[["Output","Dimensioned PDF"],["Outside","Ø200 H8/h8"],["Bore","Ø81 H8 · 22 P9"],["Weight","9.665 kg"]],
           sk:[["Výstup","Kótovaný PDF"],["Vonkajší","Ø200 H8/h8"],["Vŕtanie","Ø81 H8 · 22 P9"],["Hmotnosť","9,665 kg"]]},
     pdf:"https://ahdazzam.github.io/ff/projects/VYKRES_REMENICE_AZZAM.pdf"},
    {no:"05",cat:"cad",
     catLabel:{en:"CAD · CATIA",sk:"CAD · CATIA"},
     title:{en:"CATIA assembly drawing",sk:"Zostavný výkres v CATIA"},
     outcome:{en:"Revised & issued",sk:"Revidované a vydané"},
     desc:{en:"Assembly drawing bringing the shaft, key and pulley together — front, section B–B, front and isometric views with a bill of materials (material 11500).",
           sk:"Zostavný výkres hriadeľa, pera a remenice — čelný pohľad, rez B–B, čelný a izometrický pohľad s kusovníkom (materiál 11500)."},
     tags:{en:[],sk:[]},
     spec:{en:[["Output","Revised PDF"],["Parts","Shaft · key · pulley"],["Material","11500"],["Weight","21.35 kg"]],
           sk:[["Výstup","Revidovaný PDF"],["Diely","Hriadeľ · pero · remenica"],["Materiál","11500"],["Hmotnosť","21,35 kg"]]},
     pdf:"https://ahdazzam.github.io/ff/projects/VYKRES_ZOS_AZZAM_OPRAV_2.pdf"}
  ];

  var VISUALS={
    "01":'<svg viewBox="0 0 260 150" fill="none" stroke="#8d939e" stroke-width="1.4"><path d="M34 132V18M34 132h208" stroke="#3a3f49"/><path d="M34 132C70 128 92 60 128 34c30-22 62-24 114-20" stroke="var(--accent)" stroke-width="2.4"/><path d="M34 132C80 130 120 92 160 66c26-17 52-24 82-26" stroke-dasharray="4 5"/><g stroke="var(--accent)"><path d="M118 22l20 12M138 22l-20 12"/><circle cx="118" cy="20" r="6"/><circle cx="138" cy="20" r="6"/><circle cx="118" cy="36" r="6"/><circle cx="138" cy="36" r="6"/></g><path d="M128 40v34M122 66l6 9 6-9" stroke="var(--accent)"/><text x="196" y="52" fill="#8d939e" font-family="monospace" font-size="10">RK4</text><text x="196" y="76" fill="#8d939e" font-family="monospace" font-size="10">Euler</text><text x="40" y="146" fill="#8d939e" font-family="monospace" font-size="10">t → 30 s</text><text x="8" y="24" fill="#8d939e" font-family="monospace" font-size="10">h(t)</text></svg>',
    "02":'<svg viewBox="0 0 260 150" fill="none" stroke="#8d939e" stroke-width="1.4"><path d="M14 75h232" stroke-dasharray="10 4 2 4" stroke="#3a3f49"/><rect x="30" y="62" width="52" height="26"/><rect x="82" y="52" width="66" height="46" stroke="var(--accent)" stroke-width="2"/><rect x="148" y="58" width="44" height="34"/><rect x="192" y="66" width="38" height="18"/><path d="M82 40v-12M148 40v-12M82 34h66" /><path d="M88 30l-6 4 6 4M142 30l6 4-6 4" fill="#8d939e"/><path d="M30 112v10M230 112v10M30 118h200"/><text x="104" y="26" fill="#8d939e" font-family="monospace" font-size="10">Ø d</text><text x="112" y="140" fill="#8d939e" font-family="monospace" font-size="10">L</text></svg>',
    "03":'<svg viewBox="0 0 260 150" fill="none" stroke="#8d939e" stroke-width="1.4"><path d="M16 75h228" stroke-dasharray="10 4 2 4" stroke="#3a3f49"/><path d="M34 75l14-30 16 60 16-60 16 60 16-60 16 60 16-60 16 60 16-60 16 60 14-30" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round"/><path d="M34 118v10M206 118v10M34 124h172"/><text x="104" y="142" fill="#8d939e" font-family="monospace" font-size="10">L0</text><path d="M222 45h14M222 105h14M229 45v60"/><text x="210" y="34" fill="#8d939e" font-family="monospace" font-size="10">De</text></svg>',
    "04":'<svg viewBox="0 0 260 150" fill="none" stroke="#8d939e" stroke-width="1.4"><circle cx="92" cy="75" r="52" stroke="var(--accent)" stroke-width="2"/><circle cx="92" cy="75" r="40"/><circle cx="92" cy="75" r="13"/><path d="M92 23v104M40 75h104" stroke-dasharray="10 4 2 4" stroke="#3a3f49"/><circle cx="208" cy="75" r="26"/><circle cx="208" cy="75" r="8"/><path d="M100 26l104 24M100 124l104-24"/><text x="74" y="146" fill="#8d939e" font-family="monospace" font-size="10">Ø D1</text><text x="196" y="146" fill="#8d939e" font-family="monospace" font-size="10">Ø D2</text></svg>',
    "05":'<svg viewBox="0 0 260 150" fill="none" stroke="#8d939e" stroke-width="1.4"><circle cx="130" cy="75" r="46" stroke="var(--accent)" stroke-width="2"/><circle cx="130" cy="75" r="30"/><circle cx="130" cy="75" r="11"/><g><circle cx="130" cy="38" r="5"/><circle cx="162" cy="57" r="5"/><circle cx="162" cy="93" r="5"/><circle cx="130" cy="112" r="5"/><circle cx="98" cy="93" r="5"/><circle cx="98" cy="57" r="5"/></g><path d="M130 14v122M54 75h152" stroke-dasharray="10 4 2 4" stroke="#3a3f49"/><path d="M186 34l-24 18M186 34h-16M186 34v16" stroke="var(--accent)"/><text x="192" y="30" fill="#8d939e" font-family="monospace" font-size="10">R2</text></svg>'
  };
  var VISUAL_CAP={en:"Schematic — not to scale",sk:"Schéma — nie v mierke"};

  var ledger=document.getElementById("ledger");
  var shaftImgEl=document.querySelector(".case-img");
  var shaftSrc=shaftImgEl?shaftImgEl.getAttribute("src"):"";
  var DRAW={};
  document.querySelectorAll("img[data-draw]").forEach(function(im){DRAW[im.getAttribute("data-draw")]=im.getAttribute("src");});
  var DRAWFIG={
    "03":{key:"pero",w:900,h:637,alt:{en:"CATIA key drawing — front and side views, dimensioned",sk:"Výkres pera v CATIA — čelný a bočný pohľad"},cap:{en:"Front + side view · 90 × 22 · R11 · Ra 3.2 · 0.206 kg · scale 1:1 · sheet A3",sk:"Čelný + bočný pohľad · 90 × 22 · R11 · Ra 3,2 · 0,206 kg · mierka 1:1 · formát A3"}},
    "04":{key:"remenice",w:900,h:562,alt:{en:"CATIA pulley drawing — front view and section A-A, dimensioned",sk:"Výkres remenice v CATIA — čelný pohľad a rez A-A"},cap:{en:"Front view + section A–A · Ø200 H8/h8 · Ø81 H8 bore · 8× Ø12 · width 78.94 · 9.665 kg · scale 1:1 · sheet A2",sk:"Čelný pohľad + rez A–A · Ø200 H8/h8 · vŕtanie Ø81 H8 · 8× Ø12 · šírka 78,94 · 9,665 kg · mierka 1:1 · formát A2"}},
    "05":{key:"zos",w:900,h:617,alt:{en:"CATIA assembly drawing — shaft, key and pulley with bill of materials",sk:"Zostavný výkres v CATIA — hriadeľ, pero a remenica s kusovníkom"},cap:{en:"Shaft + key + pulley · Ø60 shaft ends · pulley width 78.94 · total 21.35 kg · scale 1:1 · sheet A0",sk:"Hriadeľ + pero + remenica · konce hriadeľa Ø60 · šírka remenice 78,94 · spolu 21,35 kg · mierka 1:1 · formát A0"}}
  };
  var count=document.getElementById("projCount");
  var droneStageEl=null; /* the live 3D stage, re-mounted on every render */

  function render(){
    if(!ledger||!count)return;
    var list=PROJECTS.filter(function(p){return currentFilter==="all"||p.cat===currentFilter;});
    count.textContent=I18N[lang].projShowing.replace("{a}",list.length).replace("{b}",PROJECTS.length);
    var openExists=list.some(function(p){return p.no===openNo;});
    ledger.innerHTML=list.map(function(p,i){
      var isOpen=openExists?p.no===openNo:i===0;
      var spec=p.spec[lang].map(function(row){return "<div><dt>"+row[0]+"</dt><dd>"+row[1]+"</dd></div>";}).join("");
      var pdf=p.pdf?'<a href="'+p.pdf+'" target="_blank" rel="noopener">'+I18N[lang].viewPdf+"</a>":"";
      if(p.links)pdf=p.links.map(function(l){return '<a href="'+l.href+'" target="_blank" rel="noopener">'+l.label[lang]+"</a>";}).join("");
      var tags=p.tags[lang].map(function(t){return '<span class="tag">'+t+"</span>";}).join("");
      var extra="";
      if(p.no==="01")extra='<div class="case-metrics"><div><b>0.004 m</b><span>'+(lang==="sk"?"Max. chyba výšky RK4 · h = 0,5 s":"RK4 max height error · h = 0.5 s")+'</span></div><div><b>3 ms</b><span>'+(lang==="sk"?"Čas výpočtu RK4":"RK4 compute time")+'</span></div><div><b>1.2 kg</b><span>'+(lang==="sk"?"Hmotnosť drona · ťah 18 N → 6 N":"Drone mass · 18 N → 6 N thrust")+'</span></div><div><b>3 '+(lang==="sk"?"metódy":"methods")+'</b><span>Euler · Heun · RK4 vs NDSolve</span></div></div>';
      var df=DRAWFIG[p.no];
      if(df&&DRAW[df.key])extra='<figure class="case-fig"><img class="case-img" src="'+DRAW[df.key]+'" alt="'+df.alt[lang]+'" width="'+df.w+'" height="'+df.h+'" loading="lazy" decoding="async"><figcaption>'+df.cap[lang]+'</figcaption></figure>';
      if(p.no==="02"&&shaftSrc)extra='<figure class="case-fig"><img class="case-img" src="'+shaftSrc+'" alt="'+(lang==="sk"?"Výkres hriadeľa v CATIA — čelný pohľad a rez A-A":"CATIA shaft drawing — front view and section A-A, dimensioned")+'" width="1000" height="707" loading="lazy" decoding="async"><figcaption>'+(lang==="sk"?"Čelný pohľad + rez A–A · celková dĺžka 405,5 · Ø96 k6 / Ø81 k5 · mierka 1:1 · formát A2":"Front view + section A–A · overall length 405.5 · Ø96 k6 / Ø81 k5 · scale 1:1 · sheet A2")+'</figcaption></figure>';
      return '<article class="proj'+(isOpen?" open":"")+'" data-no="'+p.no+'" style="animation-delay:'+(i*70)+'ms">'
        +'<button type="button" class="proj-head" aria-expanded="'+isOpen+'" aria-controls="proj-body-'+p.no+'">'
        +'<span class="no">'+p.no+"</span>"
        +"<span><h3>"+p.title[lang]+'</h3><span class="cat">'+p.catLabel[lang]+"</span></span>"
        +'<span class="outcome"><b>'+p.outcome[lang]+"</b></span>"
        +'<span class="plus" aria-hidden="true">+</span>'
        +"</button>"
        +'<div class="proj-body" id="proj-body-'+p.no+'"'+(isOpen?"":" inert")+'><div class="proj-inner">'
        +'<span class="spacer"></span>'
        +'<div><p class="desc">'+p.desc[lang]+"</p>"+extra+(tags?'<div class="tags">'+tags+"</div>":"")+"</div>"
        +'<div><div class="proj-visual" aria-hidden="true">'+(VISUALS[p.no]||"")+"</div>"
        +'<dl class="spec">'+spec+"</dl>"+pdf+"</div>"
        +(p.no==="01"?'<div class="drone-slot" id="droneSlot"></div>':"")
        +"</div></div></article>";
    }).join("");

    /* mount the persistent 3D drone inside its project; the same canvas
       node survives re-renders, so drag state and listeners are kept */
    var droneSlot=document.getElementById("droneSlot");
    if(droneSlot){
      if(!droneStageEl)droneStageEl=document.getElementById("droneStage");
      if(droneStageEl){
        droneSlot.appendChild(droneStageEl);
        droneStageEl.querySelectorAll("[data-i18n]").forEach(function(el){
          var v=I18N[lang][el.getAttribute("data-i18n")];if(v!=null)el.textContent=v;
        });
        var droneCv=droneStageEl.querySelector("canvas");
        if(droneCv)droneCv.setAttribute("aria-label",I18N[lang].droneAria);
      }
    }

    /* accordion height via WAAPI: exact start/end, ease-out-expo,
       settles to height:auto so it stays responsive afterwards */
    function animateBody(body,open,startH){
      if(body._anim)body._anim.cancel();
      if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!body.animate){
        body.style.height=open?"auto":"0px";return;
      }
      body.style.height=startH+"px";
      var endH=open?body.scrollHeight:0;
      body._anim=body.animate(
        [{height:startH+"px"},{height:endH+"px"}],
        {duration:open?560:440,easing:"cubic-bezier(.22,1,.36,1)"});
      body._anim.onfinish=function(){
        body.style.height=open?"auto":"0px";body._anim=null;
      };
    }
    ledger.querySelectorAll(".proj").forEach(function(el){
      var head=el.querySelector(".proj-head");
      var body=el.querySelector(".proj-body");
      function set(open){
        var startH=body.getBoundingClientRect().height;
        el.classList.toggle("open",open);
        head.setAttribute("aria-expanded",open);if(open){body.removeAttribute("inert")}else{body.setAttribute("inert","")}
        animateBody(body,open,startH);
      }
      head.addEventListener("click",function(){
        var willOpen=!el.classList.contains("open");
        /* keep the clicked header pinned while a taller project above
           collapses — otherwise the page jumps out from under the user */
        var anchorTop=head.getBoundingClientRect().top;
        var anchorT0=performance.now(),anchorOff=false;
        function anchorOffFn(){anchorOff=true;}
        window.addEventListener("wheel",anchorOffFn,{passive:true,once:true});
        window.addEventListener("touchmove",anchorOffFn,{passive:true,once:true});
        (function keepAnchor(){
          if(anchorOff||performance.now()-anchorT0>640)return;
          var d=head.getBoundingClientRect().top-anchorTop;
          if(Math.abs(d)>.5)window.scrollBy({top:d,behavior:"instant"});
          requestAnimationFrame(keepAnchor);
        })();
        ledger.querySelectorAll(".proj.open").forEach(function(other){
          if(other!==el){
            var ob=other.querySelector(".proj-body");
            var oh=ob.getBoundingClientRect().height;
            other.classList.remove("open");
            other.querySelector(".proj-head").setAttribute("aria-expanded","false");ob.setAttribute("inert","");
            animateBody(ob,false,oh);
          }
        });
        openNo=willOpen?el.getAttribute("data-no"):null;
        set(willOpen);
      });
    });
  }
  applyLang(lang,false);

  document.querySelectorAll(".chip").forEach(function(chip){
    chip.addEventListener("click",function(){
      document.querySelectorAll(".chip").forEach(function(c){c.classList.remove("on");c.setAttribute("aria-pressed","false");});
      chip.classList.add("on");
      chip.setAttribute("aria-pressed","true");
      currentFilter=chip.getAttribute("data-filter");
      render();
    });
  });

  var copyBtn=document.getElementById("copyEmail");
  if(copyBtn)copyBtn.addEventListener("click",function(){
    var email="al3hed3zzam@outlook.com";
    function done(ok){
      copyBtn.textContent=ok?I18N[lang].copied:I18N[lang].copyFail;
      copyBtn.classList.toggle("copied",!!ok);
      setTimeout(function(){copyBtn.textContent=I18N[lang].copy;copyBtn.classList.remove("copied");},2400);
    }
    function fallback(){
      try{
        var ta=document.createElement("textarea");
        ta.value=email;ta.style.position="fixed";ta.style.opacity="0";
        document.body.appendChild(ta);ta.select();
        var ok=document.execCommand("copy");
        ta.remove();done(ok);
      }catch(e){done(false);}
    }
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(email).then(function(){done(true);}).catch(fallback);
    }else{fallback();}
  });

  var contactForm=document.getElementById("contactForm");
  if(contactForm)contactForm.addEventListener("submit",function(e){
    e.preventDefault();
    var name=document.getElementById("fName").value.trim();
    var topic=document.getElementById("fTopic").value;
    var msg=document.getElementById("fMsg").value.trim();
    var subject=encodeURIComponent(topic+" — from "+name);
    var body=encodeURIComponent(msg+"\n\n— "+name);
    var a=document.createElement("a");
    a.href="mailto:al3hed3zzam@outlook.com?subject="+subject+"&body="+body;
    document.body.appendChild(a);
    a.click();
    a.remove();
    document.getElementById("formStatus").textContent=I18N[lang].formOpening;
  });

  var reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function countUp(el){
    var num=el.querySelector(".num");
    if(!num||num.getAttribute("data-done"))return;
    num.setAttribute("data-done","1");
    var target=+num.getAttribute("data-count");
    var pad=+(num.getAttribute("data-pad")||0);
    var from=target>100?target-28:0;
    function fmt(v){var s=String(Math.round(v));while(s.length<pad)s="0"+s;return s;}
    if(reducedMotion){num.textContent=fmt(target);return;}
    var start=null;
    function step(ts){
      if(!start)start=ts;
      var p=Math.min((ts-start)/1400,1);
      var e=p>=1?1:1-Math.pow(2,-10*p); /* ease-out-expo */
      num.textContent=fmt(from+(target-from)*e);
      if(p<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        en.target.classList.add("in");
        countUp(en.target);
        setTimeout(function(){en.target.classList.add("settled");},1150);
        io.unobserve(en.target);
      }
    });
  },{threshold:.08,rootMargin:"0px 0px 48px 0px"});
  var groups=new Map();
  document.querySelectorAll(".reveal").forEach(function(el){
    var parent=el.parentElement;
    var idx=groups.get(parent)||0;
    groups.set(parent,idx+1);
    el.style.setProperty("--d",(Math.min(idx,5)*0.07)+"s");
    io.observe(el);
  });

  var links={};
  document.querySelectorAll("header nav a").forEach(function(a){links[a.getAttribute("data-nav")]=a;});
  var bottomLinks={};
  document.querySelectorAll(".bottom-nav a").forEach(function(a){bottomLinks[a.getAttribute("data-bottom")]=a;});
  var so=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        Object.keys(links).forEach(function(k){
          var on=k===en.target.id;
          links[k].classList.toggle("active",on);
          if(on)links[k].setAttribute("aria-current","true");else links[k].removeAttribute("aria-current");
        });
        Object.keys(bottomLinks).forEach(function(k){
          var on=k===en.target.id;
          bottomLinks[k].classList.toggle("active",on);
          if(on)bottomLinks[k].setAttribute("aria-current","true");else bottomLinks[k].removeAttribute("aria-current");
        });
      }
    });
  },{rootMargin:"-40% 0px -55% 0px"});
  ["projects","about","contact"].forEach(function(id){
    var el=document.getElementById(id);if(el)so.observe(el);
  });
  var progress=document.getElementById("progress");
  var header=document.querySelector("header");
  var timeline=document.querySelector(".timeline");
  var ticking=false;
  function onScroll(){
    if(ticking)return;
    ticking=true;
    requestAnimationFrame(function(){
      ticking=false;
      var max=document.documentElement.scrollHeight-window.innerHeight;
      var sp=max>0?Math.min(window.scrollY/max,1):0;
      progress.style.transform="scaleX("+sp+")";
      var rail=document.getElementById("signalRail");
      if(rail)rail.style.transform="scaleY("+sp+")";
      header.classList.toggle("scrolled",window.scrollY>24);
      if(timeline){
        var r=timeline.getBoundingClientRect();
        var p=(window.innerHeight*0.78-r.top)/(r.height||1);
        timeline.style.setProperty("--tl",Math.max(0,Math.min(p,1)).toFixed(3));
      }
    });
  }
  window.addEventListener("scroll",onScroll,{passive:true});
  onScroll();

  if(!reducedMotion&&window.matchMedia("(pointer: fine)").matches){
    /* pointer motion is lerped in one rAF loop (frame-rate
       independent damping) instead of CSS transitions retargeting
       on every mousemove — this is what makes it feel buttery */
    var hero=document.querySelector(".hero");
    var heroCopy=document.querySelector(".hero-copy");
    var portraitCol=document.querySelector(".portrait-col");
    var crosshair=document.querySelector(".crosshair");
    var heroRect=null;
    var par={tx:0,ty:0,x:0,y:0};            /* hero parallax target/current */
    var tiltCard=null,tiltBaseY=0;
    var tilt={trx:0,try_:0,ty:0,rx:0,ry:0,y:0};
    var motionRaf=0,motionLast=0;
    function motionStep(t){
      var dt=Math.min(t-motionLast,50)||16.7;motionLast=t;
      var k=1-Math.exp(-dt/90);              /* ~90ms time constant */
      par.x+=(par.tx-par.x)*k;par.y+=(par.ty-par.y)*k;
      if(portraitCol)portraitCol.style.transform="translate3d("+(par.x*16).toFixed(2)+"px,"+(par.y*12).toFixed(2)+"px,0)";
      if(heroCopy)heroCopy.style.transform="translate3d("+(par.x*-8).toFixed(2)+"px,"+(par.y*-6).toFixed(2)+"px,0)";
      var busy=Math.abs(par.tx-par.x)>.0004||Math.abs(par.ty-par.y)>.0004;
      if(tiltCard){
        var kt=1-Math.exp(-dt/70);
        tilt.rx+=(tilt.trx-tilt.rx)*kt;
        tilt.ry+=(tilt.try_-tilt.ry)*kt;
        tilt.y+=(tilt.ty-tilt.y)*kt;
        tiltCard.style.transform="translate3d(0,"+tilt.y.toFixed(2)+"px,0) rotateX("+tilt.rx.toFixed(3)+"deg) rotateY("+tilt.ry.toFixed(3)+"deg)";
        if(Math.abs(tilt.trx-tilt.rx)>.002||Math.abs(tilt.try_-tilt.ry)>.002||Math.abs(tilt.ty-tilt.y)>.02)busy=true;
        else if(!tiltCard.matches(":hover")){
          tiltCard.style.transform=tiltBaseY?"translate3d(0,"+tiltBaseY+"px,0)":"";
          tiltCard=null;
        }
      }
      motionRaf=busy?requestAnimationFrame(motionStep):0;
    }
    function motionWake(){
      if(!motionRaf){motionLast=performance.now();motionRaf=requestAnimationFrame(motionStep);}
    }
    if(hero)hero.addEventListener("mouseenter",function(){heroRect=hero.getBoundingClientRect();});
    window.addEventListener("resize",function(){heroRect=null;},{passive:true});
    if(hero)hero.addEventListener("mousemove",function(e){
      if(!heroRect)heroRect=hero.getBoundingClientRect();
      var r=heroRect;
      var x=e.clientX-r.left,y=e.clientY-r.top;
      par.tx=x/r.width-0.5;par.ty=y/r.height-0.5;
      if(crosshair){crosshair.style.setProperty("--cx",x+"px");crosshair.style.setProperty("--cy",y+"px");}
      motionWake();
    },{passive:true});
    if(hero)hero.addEventListener("mouseleave",function(){
      heroRect=null;par.tx=0;par.ty=0;motionWake();
    });
    document.querySelectorAll(".skill").forEach(function(card,idx){
      card.addEventListener("mousemove",function(e){
        if(!card.classList.contains("settled"))return;
        var r=card.getBoundingClientRect();
        var x=(e.clientX-r.left)/r.width-0.5;
        var y=(e.clientY-r.top)/r.height-0.5;
        if(tiltCard!==card){
          tiltCard=card;
          tiltBaseY=(idx===1&&window.innerWidth>960)?34:0;
          tilt.rx=0;tilt.ry=0;tilt.y=tiltBaseY;
        }
        tilt.trx=-y*5;tilt.try_=x*5;tilt.ty=tiltBaseY-6;
        motionWake();
      },{passive:true});
      card.addEventListener("mouseleave",function(){
        if(tiltCard===card){tilt.trx=0;tilt.try_=0;tilt.ty=tiltBaseY;motionWake();}
      });
    });
  }

  /* ===== side rail ===== */
  var railLinks={};
  document.querySelectorAll(".rail-nav a").forEach(function(a){railLinks[a.getAttribute("data-rail")]=a;});
  var railObs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        Object.keys(railLinks).forEach(function(k){railLinks[k].classList.toggle("active",k===en.target.id);});
      }
    });
  },{rootMargin:"-40% 0px -55% 0px"});
  Object.keys(railLinks).forEach(function(id){
    var el=document.getElementById(id);if(el)railObs.observe(el);
  });

  /* pause continuous CSS motion while its stage is off-screen,
     so scrolling never competes with invisible animation */
  if(!reducedMotion&&"IntersectionObserver" in window){
    var stripEl=document.querySelector(".strip");
    if(stripEl)new IntersectionObserver(function(en){
      stripEl.classList.toggle("paused",!en[0].isIntersecting);
    }).observe(stripEl);
    var heroEl=document.querySelector(".hero");
    if(heroEl)new IntersectionObserver(function(en){
      document.body.classList.toggle("hero-off",!en[0].isIntersecting);
    }).observe(heroEl);
  }

  /* ===== 3D: background network + project drone =====
     Hand-rolled canvas 3D (no library to download): a point/line network
     behind the site and a quadcopter for the numerical-flight project.
     Lazy-init after first paint, paused off-screen / hidden tab, static
     frame under reduced-motion or data-saver. */
  var saveData=!!(navigator.connection&&navigator.connection.saveData);
  var weakDevice=(navigator.hardwareConcurrency||8)<=2||(navigator.deviceMemory||8)<=2;
  var staticOnly=reducedMotion||saveData;
  var accentRGB=[255,90,20];
  function readAccent(){
    var v=getComputedStyle(root).getPropertyValue("--accent-rgb").split(",");
    if(v.length===3)accentRGB=v.map(function(n){return parseInt(n,10)||0;});
  }
  readAccent();

  /* --- background network --- */
  var bgCanvas=document.getElementById("bgNet");
  var bgCtx=bgCanvas.getContext("2d");
  var bgPts=[],bgW=0,bgH=0,bgLast=0,bgMX=0,bgMY=0,bgTX=0,bgTY=0;
  function bgResize(){
    var dpr=Math.min(window.devicePixelRatio||1,1.5);
    bgW=window.innerWidth;bgH=window.innerHeight;
    bgCanvas.width=Math.round(bgW*dpr);bgCanvas.height=Math.round(bgH*dpr);
    bgCtx.setTransform(dpr,0,0,dpr,0,0);
    var n=bgW<900?34:(weakDevice?58:92); /* phones: sparser, calmer network */
    if(bgPts.length!==n){
      bgPts=[];
      for(var i=0;i<n;i++)bgPts.push({
        x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*2-1,
        vx:(Math.random()-.5)*.0004,vy:(Math.random()-.5)*.0004});
    }
    if(staticOnly)bgDraw(9000);
  }
  function bgDraw(t,dtScale){
    bgCtx.clearRect(0,0,bgW,bgH);
    var k=1-Math.pow(.96,dtScale||1); /* frame-rate independent damping */
    bgMX+=(bgTX-bgMX)*k;bgMY+=(bgTY-bgMY)*k;
    var rot=t*0.000011,cosR=Math.cos(rot),sinR=Math.sin(rot);
    var proj=[],i,j,p;
    for(i=0;i<bgPts.length;i++){
      p=bgPts[i];
      if(!staticOnly){
        p.x+=p.vx*(dtScale||1);p.y+=p.vy*(dtScale||1);
        if(p.x>1.15)p.x=-1.15;if(p.x<-1.15)p.x=1.15;
        if(p.y>1.15)p.y=-1.15;if(p.y<-1.15)p.y=1.15;
      }
      var xr=p.x*cosR+p.z*sinR;
      var zr=-p.x*sinR+p.z*cosR;
      var depth=Math.max(0,Math.min(1,(zr+1.3)/2.6));
      var scale=1/(1.6-depth*.8);
      proj.push({
        x:bgW/2+(xr*bgW*.54+bgMX*30*depth)*scale,
        y:bgH/2+(p.y*bgH*.54+bgMY*22*depth)*scale,
        d:depth});
    }
    var maxD=bgW<900?110:165;
    var dim=bgW<900?.55:1; /* toned down behind phone content */
    bgCtx.lineWidth=1;
    for(i=0;i<proj.length;i++)for(j=i+1;j<proj.length;j++){
      var dx=proj[i].x-proj[j].x,dy=proj[i].y-proj[j].y;
      var dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<maxD){
        var a=((1-dist/maxD)*.34*Math.min(proj[i].d,proj[j].d)+.03)*dim;
        bgCtx.strokeStyle="rgba("+accentRGB[0]+","+accentRGB[1]+","+accentRGB[2]+","+a.toFixed(3)+")";
        bgCtx.beginPath();bgCtx.moveTo(proj[i].x,proj[i].y);bgCtx.lineTo(proj[j].x,proj[j].y);bgCtx.stroke();
      }
    }
    for(i=0;i<proj.length;i++){
      var q=proj[i];
      bgCtx.fillStyle=i%7===0
        ?"rgba("+accentRGB[0]+","+accentRGB[1]+","+accentRGB[2]+","+((.35+q.d*.55)*dim).toFixed(3)+")"
        :"rgba(198,205,216,"+((.16+q.d*.45)*dim).toFixed(3)+")";
      bgCtx.beginPath();bgCtx.arc(q.x,q.y,1+q.d*2.2,0,6.2832);bgCtx.fill();
    }
  }
  var bgFrameMs=(weakDevice||window.innerWidth<900)?33:15; /* 60fps desktop, 30fps phones */
  function bgLoop(t){
    requestAnimationFrame(bgLoop);
    if(document.hidden||t-bgLast<bgFrameMs)return;
    var dtScale=Math.min((t-bgLast)/16.667,4);
    bgLast=t;bgDraw(t,dtScale);
  }
  if(window.matchMedia("(pointer: fine)").matches){
    window.addEventListener("mousemove",function(e){
      bgTX=(e.clientX/window.innerWidth-.5)*2;
      bgTY=(e.clientY/window.innerHeight-.5)*2;
    },{passive:true});
  }

  /* --- drone geometry (flat-shaded faces, painter's algorithm) --- */
  var F=[],MOTORS=[];
  function addFace(pts,mat,alpha,absShade,blink){
    F.push({pts:pts,mat:mat,alpha:alpha==null?1:alpha,abs:!!absShade,blink:!!blink});
  }
  function addBox(cx,cy,cz,sx,sy,sz,rotY,mat,blink){
    var hx=sx/2,hy=sy/2,hz=sz/2,cos=Math.cos(rotY||0),sin=Math.sin(rotY||0);
    var raw=[[-hx,-hy,-hz],[hx,-hy,-hz],[hx,hy,-hz],[-hx,hy,-hz],
             [-hx,-hy,hz],[hx,-hy,hz],[hx,hy,hz],[-hx,hy,hz]];
    var c=raw.map(function(p){
      return [cx+p[0]*cos+p[2]*sin,cy+p[1],cz-p[0]*sin+p[2]*cos];
    });
    [[0,1,5,4],[3,7,6,2],[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5]].forEach(function(f){
      addFace(f.map(function(i){return c[i];}),mat,1,false,blink);
    });
  }
  function ringPts(cx,cy,cz,r,seg){
    var pts=[];
    for(var i=0;i<seg;i++){var a=i/seg*6.2832;pts.push([cx+r*Math.cos(a),cy,cz+r*Math.sin(a)]);}
    return pts;
  }
  function addPrism(cx,cy,cz,r,h,seg,mat){
    var bot=ringPts(cx,cy-h/2,cz,r,seg),top=ringPts(cx,cy+h/2,cz,r,seg);
    for(var i=0;i<seg;i++){
      var n=(i+1)%seg;
      addFace([bot[i],top[i],top[n],bot[n]],mat);
    }
    addFace(top.slice().reverse(),mat);
    addFace(bot.slice(),mat);
  }
  function addGuardRing(cx,cy,cz,R,tube,seg,mat){
    var oB=ringPts(cx,cy-tube/2,cz,R,seg),oT=ringPts(cx,cy+tube/2,cz,R,seg);
    var iB=ringPts(cx,cy-tube/2,cz,R-tube,seg),iT=ringPts(cx,cy+tube/2,cz,R-tube,seg);
    for(var i=0;i<seg;i++){
      var n=(i+1)%seg;
      addFace([oB[i],oT[i],oT[n],oB[n]],mat);
      addFace([oT[i],iT[i],iT[n],oT[n]],mat);
      addFace([iB[i],iB[n],iT[n],iT[i]],mat);
    }
  }
  function addSphere(cx,cy,cz,r,mat){
    var lons=9,lats=[-1.05,-.55,0,.55,1.05],rings=[];
    lats.forEach(function(lat){
      rings.push(ringPts(cx,cy+r*Math.sin(lat),cz,r*Math.cos(lat),lons));
    });
    for(var k=0;k<rings.length-1;k++)for(var i=0;i<lons;i++){
      var n=(i+1)%lons;
      addFace([rings[k][i],rings[k+1][i],rings[k+1][n],rings[k][n]],mat,1,true);
    }
    addFace(rings[rings.length-1].slice().reverse(),mat,1,true);
    addFace(rings[0].slice(),mat,1,true);
  }
  function buildDrone(){
    F=[];MOTORS=[];
    /* fuselage */
    addBox(0,-.16,0,.46,.15,.56,0,"dark");            /* battery */
    addBox(0,0,0,.62,.21,.80,0,"body");               /* main shell */
    addBox(0,.17,-.02,.50,.16,.64,0,"body");          /* upper shell */
    addBox(0,.28,-.04,.34,.06,.46,0,"dark");          /* top plate */
    addBox(0,.315,-.04,.10,.02,.40,0,"accent");       /* spine stripe */
    addBox(0,.02,.405,.44,.10,.03,0,"accent");        /* nose band */
    addBox(-.15,.02,.42,.10,.08,.03,0,"dark");        /* sensor eyes */
    addBox(.15,.02,.42,.10,.08,.03,0,"dark");
    addBox(-.15,.02,.44,.04,.04,.02,0,"accent");
    addBox(.15,.02,.44,.04,.04,.02,0,"accent");
    addBox(0,.34,-.30,.03,.14,.03,0,"dark");          /* antenna */
    /* gimbal camera */
    addSphere(0,-.26,.28,.135,"dark");
    addBox(0,-.26,.40,.11,.11,.06,0,"body");
    addBox(0,-.26,.44,.055,.055,.02,0,"accent");
    /* legs + skids */
    [-1,1].forEach(function(sx){
      [-1,1].forEach(function(sz){
        addBox(sx*.24,-.34,sz*.20,.05,.42,.05,0,"dark");
      });
      addBox(sx*.24,-.56,0,.06,.05,.66,0,"dark");
    });
    /* arms, motors, guards, LEDs */
    [-1,1].forEach(function(sx){
      [-1,1].forEach(function(sz){
        var mx=sx*.72,mz=sz*.72;
        addBox(sx*.37,.05,sz*.37,.88,.09,.17,Math.atan2(-sz,sx),"body");
        addBox(sx*.60,.05,sz*.60,.30,.10,.19,Math.atan2(-sz,sx),"accent");
        addPrism(mx,.11,mz,.088,.17,10,"metal");
        addPrism(mx,.215,mz,.05,.05,10,"dark");
        addGuardRing(mx,.20,mz,.385,.045,22,"dark");
        addBox(mx,.02,mz+sz*.30,.07,.05,.07,0,sz>0?"accent":"led",true);
        MOTORS.push({x:mx,y:.26,z:mz,dir:(sx*sz>0)?1:-1});
      });
    });
  }
  buildDrone();

  var stage=document.getElementById("droneStage");
  var dCanvas=document.getElementById("droneCanvas");
  var dCtx=dCanvas?dCanvas.getContext("2d"):null;
  var dW=0,dH=0,dVisible=false,dLast=0;
  var yaw=-.65,pitch=.42,yawAnchor=-.65,yawVel=0,pitchVel=0;
  var dragYaw=-.65,dragPitch=.42; /* drag targets; the loop eases toward them */
  var dragging=false,lastPX=0,lastPY=0,lastInteract=0,spin=0,lastDragT=0;
  var MATS={body:[78,85,98],dark:[40,45,54],metal:[150,158,170],prop:[44,48,57],disc:[185,193,205],led:[64,220,130]};
  function matRGB(mat){return mat==="accent"?accentRGB:MATS[mat];}
  function droneResize(){
    if(!stage||!dCanvas||!dCtx)return;
    var dpr=Math.min(window.devicePixelRatio||1,(weakDevice||stage.clientWidth<700)?1.5:1.75);
    dW=stage.clientWidth;dH=stage.clientHeight;
    dCanvas.width=Math.round(dW*dpr);dCanvas.height=Math.round(dH*dpr);
    dCtx.setTransform(dpr,0,0,dpr,0,0);
    if(staticOnly)droneDraw(1400);
  }
  function propFaces(){
    var out=[];
    MOTORS.forEach(function(m){
      var disc=ringPts(m.x,m.y,m.z,.365,22);
      out.push({pts:disc,mat:"disc",alpha:.06,abs:true});
      for(var k=0;k<2;k++){
        var a=spin*m.dir+k*Math.PI;
        var dx=Math.cos(a),dz=Math.sin(a),px=-dz,pz=dx;
        function bp(r,w,y){return [m.x+dx*r+px*w,m.y+y,m.z+dz*r+pz*w];}
        out.push({pts:[bp(.07,.038,0),bp(.30,.030,.012),bp(.30,-.030,.012),bp(.07,-.038,0)],mat:"prop",alpha:.95,abs:true});
        out.push({pts:[bp(.30,.030,.012),bp(.368,.014,.02),bp(.368,-.014,.02),bp(.30,-.030,.012)],mat:"accent",alpha:.95,abs:true});
      }
    });
    return out;
  }
  function droneDraw(t){
    if(!dW)return;
    dCtx.clearRect(0,0,dW,dH);
    var scale=Math.min(dH*.48,dW*.385);
    var cx=dW*(dW>860?.62:.5); /* wide stage: leave room for the h(t) sketch */
    var bob=staticOnly?0:Math.sin(t*.0016)*.05;
    var cy=dH*.50-bob*scale;
    var cosY=Math.cos(yaw),sinY=Math.sin(yaw);
    var cosP=Math.cos(pitch),sinP=Math.sin(pitch);
    var roll=staticOnly?0:Math.sin(t*.0009)*.045;
    var cosR=Math.cos(roll),sinR=Math.sin(roll);
    function view(p){
      var x1=p[0]*cosY+p[2]*sinY;
      var z1=-p[0]*sinY+p[2]*cosY;
      var y2=p[1]*cosP-z1*sinP;
      var z2=p[1]*sinP+z1*cosP;
      return [x1*cosR-y2*sinR,x1*sinR+y2*cosR,z2];
    }
    function project(v){
      var persp=5.2/(5.2-v[2]);
      return [cx+v[0]*scale*persp,cy-v[1]*scale*persp];
    }
    /* h(t) trajectory sketch, left of the drone */
    if(dW>860){
      var ox=dW*.055,oy=dH*.80,tw=dW*.25,th=dH*.50,s,x,y;
      dCtx.strokeStyle="rgba(141,147,158,.35)";dCtx.lineWidth=1;
      dCtx.beginPath();dCtx.moveTo(ox,oy-th-14);dCtx.lineTo(ox,oy);dCtx.lineTo(ox+tw+16,oy);dCtx.stroke();
      dCtx.setLineDash([3,5]);
      dCtx.strokeStyle="rgba(141,147,158,.45)";
      dCtx.beginPath();
      for(s=0;s<=1.001;s+=.04){
        x=ox+s*tw;y=oy-th*.62*(1-Math.exp(-2.4*s));
        if(s===0)dCtx.moveTo(x,y);else dCtx.lineTo(x,y);
      }
      dCtx.stroke();
      dCtx.strokeStyle="rgba("+accentRGB[0]+","+accentRGB[1]+","+accentRGB[2]+",.75)";
      dCtx.beginPath();
      for(s=0;s<=1.001;s+=.04){
        var f=s<.5?.74*(1-Math.exp(-4.4*s))/(1-Math.exp(-2.2))
                  :.74+.26*(1-Math.exp(-3.2*(s-.5)/.5));
        x=ox+s*tw;y=oy-th*f;
        if(s===0)dCtx.moveTo(x,y);else dCtx.lineTo(x,y);
      }
      dCtx.stroke();
      dCtx.setLineDash([]);
      dCtx.fillStyle="rgba("+accentRGB[0]+","+accentRGB[1]+","+accentRGB[2]+",.9)";
      dCtx.beginPath();dCtx.arc(ox+tw,oy-th,3.2,0,6.2832);dCtx.fill();
      dCtx.fillStyle="rgba(141,147,158,.9)";
      dCtx.font="10px 'IBM Plex Mono',monospace";
      dCtx.fillText("h(t)",ox+4,oy-th-20);
      dCtx.fillText("RK4",ox+tw-30,oy-th-10);
      dCtx.fillText("Euler",ox+tw*.52,oy-th*.60-8);
    }
    /* floor rings + shadow */
    var floorY=cy+.80*cosP*scale;
    var grad=dCtx.createRadialGradient(cx,floorY,4,cx,floorY,scale*1.05);
    grad.addColorStop(0,"rgba(0,0,0,.5)");grad.addColorStop(1,"rgba(0,0,0,0)");
    dCtx.fillStyle=grad;
    dCtx.beginPath();dCtx.ellipse(cx,floorY,scale*1.05,scale*.22,0,0,6.2832);dCtx.fill();
    [.95,1.32].forEach(function(R,ri){
      dCtx.strokeStyle="rgba("+accentRGB[0]+","+accentRGB[1]+","+accentRGB[2]+","+(ri?".10":".20")+")";
      dCtx.setLineDash([4,6]);dCtx.lineWidth=1;
      dCtx.beginPath();
      for(var i=0;i<=44;i++){
        var a=i/44*6.2832;
        var pt=project(view([R*Math.cos(a),-.80,R*Math.sin(a)]));
        if(i===0)dCtx.moveTo(pt[0],pt[1]);else dCtx.lineTo(pt[0],pt[1]);
      }
      dCtx.stroke();dCtx.setLineDash([]);
    });
    /* faces, far to near */
    var faces=F.concat(propFaces()).map(function(f){
      var vs=f.pts.map(view);
      var z=0;vs.forEach(function(v){z+=v[2];});
      return {f:f,vs:vs,z:z/vs.length};
    }).sort(function(a,b){return a.z-b.z;});
    var light=[-.45,.75,.55];
    faces.forEach(function(item){
      var f=item.f,vs=item.vs;
      var a=[vs[1][0]-vs[0][0],vs[1][1]-vs[0][1],vs[1][2]-vs[0][2]];
      var b=[vs[2][0]-vs[1][0],vs[2][1]-vs[1][1],vs[2][2]-vs[1][2]];
      var nx=a[1]*b[2]-a[2]*b[1],ny=a[2]*b[0]-a[0]*b[2],nz=a[0]*b[1]-a[1]*b[0];
      var nl=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
      var dot=(nx*light[0]+ny*light[1]+nz*light[2])/nl;
      if(f.abs)dot=Math.abs(dot);
      var shade=.52+.55*Math.max(0,dot);
      var rgb=matRGB(f.mat);
      var alpha=f.alpha;
      if(f.blink&&!staticOnly)alpha=Math.sin(t*.005)>0?1:.18;
      dCtx.beginPath();
      vs.forEach(function(v,i){
        var pt=project(v);
        if(i===0)dCtx.moveTo(pt[0],pt[1]);else dCtx.lineTo(pt[0],pt[1]);
      });
      dCtx.closePath();
      dCtx.fillStyle="rgba("+Math.round(rgb[0]*shade)+","+Math.round(rgb[1]*shade)+","+Math.round(rgb[2]*shade)+","+alpha+")";
      dCtx.fill();
      if(f.mat!=="disc"){
        dCtx.strokeStyle="rgba(6,7,9,.45)";dCtx.lineWidth=1;dCtx.stroke();
      }
    });
  }
  function droneLoop(t){
    if(!dVisible)return;
    requestAnimationFrame(droneLoop);
    if(document.hidden)return;
    var dt=Math.min(t-dLast,50);dLast=t;
    var f=dt/16.667; /* normalize to 60fps units: same feel at 60/90/120Hz */
    spin+=dt*.030;
    if(dragging){
      var k=1-Math.exp(-dt/45); /* buttery follow, no step per pointer event */
      yaw+=(dragYaw-yaw)*k;
      pitch+=(dragPitch-pitch)*k;
    }else{
      yaw+=yawVel*f;yawVel*=Math.pow(.94,f);
      pitch=Math.max(.08,Math.min(1.05,pitch+pitchVel*f));pitchVel*=Math.pow(.90,f);
      if(t-lastInteract>3500){
        var ki=1-Math.pow(.99,f);
        var target=yawAnchor+Math.sin(t*.00028)*.34;
        yaw+=(target-yaw)*ki;
        pitch+=(.42+Math.sin(t*.00041)*.05-pitch)*ki;
      }
    }
    droneDraw(t);
  }
  var dragStartX=0,dragStartY=0,dragTouch=false,dragLocked=false;
  if(dCanvas)dCanvas.addEventListener("pointerdown",function(e){
    dragging=true;lastPX=e.clientX;lastPY=e.clientY;
    dragStartX=e.clientX;dragStartY=e.clientY;dragTouch=e.pointerType==="touch";dragLocked=false;
    dragYaw=yaw;dragPitch=pitch;
    yawVel=0;pitchVel=0;lastInteract=performance.now();lastDragT=lastInteract;
    try{dCanvas.setPointerCapture(e.pointerId);}catch(err){}
  });
  if(dCanvas)dCanvas.addEventListener("pointermove",function(e){
    if(!dragging)return;
    if(dragTouch&&!dragLocked){
      var tx=e.clientX-dragStartX,ty=e.clientY-dragStartY;
      if(Math.abs(ty)>14&&Math.abs(ty)>Math.abs(tx)){dragging=false;return;}
      if(Math.abs(tx)>10)dragLocked=true;else return;
    }
    var dx=e.clientX-lastPX,dy=e.clientY-lastPY;
    lastPX=e.clientX;lastPY=e.clientY;
    dragYaw+=dx*.008;
    dragPitch=Math.max(.08,Math.min(1.05,dragPitch+dy*.005));
    var now=performance.now();
    var perFrame=16.667/Math.max(now-lastDragT,4);
    lastDragT=now;
    /* smoothed release velocity, in per-60fps-frame units */
    yawVel=yawVel*.55+dx*.008*perFrame*.45;
    pitchVel=pitchVel*.55+dy*.005*perFrame*.45;
    lastInteract=now;
    if(staticOnly){yaw=dragYaw;pitch=dragPitch;droneDraw(1400);}
  });
  function endDrag(){
    if(!dragging)return;
    dragging=false;
    yawAnchor=yaw+yawVel*10; /* where inertia will roughly settle */
    lastInteract=performance.now();
  }
  if(dCanvas)dCanvas.addEventListener("pointerup",endDrag);
  if(dCanvas)dCanvas.addEventListener("pointercancel",endDrag);

  var resizeTimer=null;
  window.addEventListener("resize",function(){
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(function(){bgResize();droneResize();},120);
  },{passive:true});

  function init3D(){
    bgResize();droneResize();
    if(!staticOnly)requestAnimationFrame(bgLoop);
    if(staticOnly){droneDraw(1400);return;}
    var dio=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        var was=dVisible;
        dVisible=en.isIntersecting;
        stage.classList.toggle("off",!dVisible);
        if(dVisible&&!was){dLast=performance.now();requestAnimationFrame(droneLoop);}
      });
    },{threshold:.04});
    if(stage)dio.observe(stage);
  }
  /* after first paint, so the hero text and portrait win the first frame */
  requestAnimationFrame(function(){requestAnimationFrame(init3D);});
})();

/* per-page effects helpers (2026-12-29) */
(function(){
  "use strict";
  var page=document.body&&document.body.getAttribute("data-page");
  if(page==="contact"){
    var big=document.querySelector(".contact .big");
    if(big&&!big.querySelector(".fx-rings")){
      var r=document.createElement("span");r.className="fx-rings";r.setAttribute("aria-hidden","true");
      r.innerHTML="<i></i><i></i><i></i>";big.appendChild(r);
    }
  }
  if(page==="about"){
    document.querySelectorAll(".skill").forEach(function(card){
      card.querySelectorAll("li").forEach(function(li,i){li.style.setProperty("--i",i);});
    });
    if("IntersectionObserver" in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(en){
        if(en.isIntersecting){en.target.classList.add("fx-in");io.unobserve(en.target);}
      });},{threshold:.25});
      document.querySelectorAll(".skill").forEach(function(c){io.observe(c);});
    }else{
      document.querySelectorAll(".skill").forEach(function(c){c.classList.add("fx-in");});
    }
  }
  if(page==="work"){
    var ledger=document.getElementById("ledger");
    document.querySelectorAll(".chip").forEach(function(chip){
      chip.addEventListener("click",function(){
        if(!ledger)return;
        ledger.classList.remove("fx-scan");void ledger.offsetWidth;ledger.classList.add("fx-scan");
      });
    });
  }
})();

document.querySelectorAll("[data-share]").forEach(function(b){b.addEventListener("click",async function(){var d={title:document.title,text:"Ahd Azzam — Automation Engineering",url:location.href};try{if(navigator.share){await navigator.share(d);return}throw 0}catch(e){if(e&&e.name==="AbortError")return;try{await navigator.clipboard.writeText(location.href);var c=b.querySelector(".share-copied");if(c){c.hidden=false;setTimeout(function(){c.hidden=true},1800)}}catch(_){}}})});
