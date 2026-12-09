/* Terpene Compliance Index - Eybna. Globe version, same design as the Compliance Galaxy artifact, dark theme only. Loader for eybna.com. Data files are in the same folder. */
(function(){
var SELF=(document.currentScript&&document.currentScript.src)||'';
var DEFAULT_BASE=SELF?SELF.replace(/[^\/]*$/,''):'https://eybna-ai.github.io/catalog/compliance/';
var LIBS=['https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js','https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js'];
var FONT='https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300..700&display=swap';
var CSS="/* Layout: globe stage left, jurisdiction panel right, timeline strip below. Light theme aligned with eybna.com: white canvas, #F5F5F7 surfaces, near-black ink, Inter throughout. */\n:host{\n  display:block;width:100%;text-align:left;color-scheme:light;\n  --void:#ffffff; --deep:#f5f5f7; --glass:#ffffff; --glass-2:#f5f5f7;\n  --line:#eaeaee; --line-2:#dcdce2; --tint:rgba(5,5,55,.04); --tint-2:rgba(5,5,55,.08);\n  --ink:#050505; --ink-2:rgba(5,5,5,.7); --muted:rgba(5,5,5,.6); --faint:#85838a;\n  --accent:#050505; --accent-2:#489887; --on-accent:#ffffff; --link:#489887;\n  --heat:#1f9d55;--open:#8fe0a8; --cond:#f4b740; --restr:#f08a5d; --closed:#e8688e; --unk:#9a93c2; --na:#2f2a4a;\n  --shadow:0 10px 36px rgba(0,0,0,.08);\n  --surface:#ffffff; --surface-2:#fafafb; --on-ink:#ffffff; --ink-hover:#26252b; --tint-3:rgba(5,5,55,.12); --bad:#c23a62;\n  --bar:rgba(255,255,255,.94); --bar-shadow:rgba(5,5,55,.05); --hint:rgba(255,255,255,.78);\n  --stage:radial-gradient(46% 42% at 16% 10%,rgba(255,55,125,.14) 0%,rgba(255,55,125,0) 70%),radial-gradient(82% 76% at 50% 50%,rgba(1,2,10,0) 50%,rgba(1,2,10,.8) 100%),radial-gradient(44% 42% at 50% 48%,rgba(34,54,150,.24) 0%,rgba(16,24,88,.12) 48%,rgba(8,12,50,0) 78%),radial-gradient(120% 105% at 50% 50%,#060a2c 0%,#04061a 55%,#010106 100%);\n  --chev:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%23050505' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");\n  --display:\"Inter\",Helvetica,Arial,sans-serif;\n  --sans:\"Inter\",\"Helvetica Neue\",Helvetica,Arial,sans-serif;\n  --mono:\"Inter\",\"Helvetica Neue\",Helvetica,Arial,sans-serif;\n}\n/* dark theme: Eybna's dark sections (#17171D \u2192 #09090C), light ink, deep-space stage */\n:host{\n  color-scheme:dark;\n  --void:#09090c; --deep:#17171d; --glass:#141419; --glass-2:#17171d;\n  --line:rgba(255,255,255,.09); --line-2:rgba(255,255,255,.16); --tint:rgba(255,255,255,.06); --tint-2:rgba(255,255,255,.1);\n  --ink:#f5f5f7; --ink-2:rgba(245,245,247,.78); --muted:rgba(245,245,247,.6); --faint:#8f8d96;\n  --accent:#f5f5f7; --accent-2:#5cddc4; --on-accent:#050505; --link:#5cddc4;\n  --shadow:0 10px 36px rgba(0,0,0,.45);\n  --surface:#141419; --surface-2:#1c1c23; --on-ink:#050505; --ink-hover:#ffffff; --tint-3:rgba(255,255,255,.16); --bad:#f07a9c;\n  --bar:rgba(9,9,12,.9); --bar-shadow:rgba(0,0,0,.4); --hint:rgba(255,255,255,.6);\n  --stage:radial-gradient(46% 42% at 16% 10%,rgba(255,55,125,.14) 0%,rgba(255,55,125,0) 70%),radial-gradient(82% 76% at 50% 50%,rgba(1,2,10,0) 50%,rgba(1,2,10,.8) 100%),radial-gradient(44% 42% at 50% 48%,rgba(34,54,150,.24) 0%,rgba(16,24,88,.12) 48%,rgba(8,12,50,0) 78%),radial-gradient(120% 105% at 50% 50%,#060a2c 0%,#04061a 55%,#010106 100%);\n  --chev:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%23f5f5f7' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\");\n}\n*{box-sizing:border-box}\n:host{background:var(--void);color:var(--ink);font:400 15px/1.5 var(--sans);font-optical-sizing:auto;-webkit-font-smoothing:antialiased}\n[hidden]{display:none!important}\nimg{max-width:100%}\n#sky{display:none}\n.app{position:relative;z-index:1;max-width:1440px;margin:0 auto;padding-inline:16px;padding-block:28px 40px;display:flex;flex-direction:column;gap:20px;min-height:100%}\nheader{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:18px 18px;padding-bottom:4px}\n.brand{grid-column:1/-1;min-width:0;padding-right:52px}\nheader .ctrls{grid-column:1;grid-row:2}\nheader .seg{grid-column:2;grid-row:2;justify-self:end}\n.brand .eyebrow{font:500 12px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--ink)}\n.brand h1{font:500 clamp(30px,3.6vw,44px)/1.08 var(--display);margin:10px 0 8px;letter-spacing:-.022em;text-wrap:balance}\n.brand h1 span{color:var(--faint)}\n.brand p{margin:0;font:400 14px/1.4 var(--sans);color:var(--muted)}\n.seg{display:inline-flex;flex-wrap:wrap;gap:6px}\n.seg button{font:500 13px var(--sans);border:0;box-shadow:inset 0 0 0 1px var(--line);background:var(--surface);color:var(--ink);padding:8px 14px;border-radius:8px;cursor:pointer}\n.seg button:hover{background:var(--tint)}\n.seg button[aria-pressed=\"true\"]{background:var(--ink);color:var(--on-ink);box-shadow:none}\n.field{font:400 14px var(--sans);padding:8px 12px;border:0;box-shadow:inset 0 0 0 1px var(--line-2);border-radius:8px;background:var(--surface);color:var(--ink)}\n.field::placeholder{color:var(--faint)}\n#prod{max-width:260px;-webkit-appearance:none;appearance:none;padding-right:38px;background:var(--surface) var(--chev) no-repeat right 13px center;cursor:pointer}\n.combo{position:relative;width:260px;max-width:100%}\n.combo #q{width:100%;padding-right:40px}\n.combo-btn{position:absolute;right:5px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:0;border-radius:6px;background:transparent var(--chev) no-repeat center;cursor:pointer}\n.combo-btn:hover{background-color:var(--tint)}\n.combo[data-open] .combo-btn{transform:translateY(-50%) rotate(180deg)}\n.combo-list{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 6px);max-height:340px;overflow:auto;margin:0;padding:4px;list-style:none;background:var(--surface);border-radius:10px;box-shadow:var(--shadow),inset 0 0 0 1px var(--line)}\n.combo-list li{padding:7px 10px;border-radius:6px;font-size:14px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.combo-list li:hover,.combo-list li.act{background:var(--tint-2)}\n.combo-list li.cur{font-weight:600}\n.combo-list li.none{color:var(--muted);cursor:default;background:none}\nbutton:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}\n.main{display:grid;grid-template-columns:minmax(0,1fr) 420px;gap:16px;flex:1}\n.stage{position:relative;height:clamp(460px,calc(100vh - 290px),780px);border-radius:20px;overflow:hidden;background:var(--stage)}\n#globe{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none}\n#globe:active{cursor:grabbing}\n.hint{position:absolute;left:16px;top:16px;font:500 12px var(--sans);color:var(--hint)}\n.zoom{position:absolute;right:14px;top:14px;display:flex;flex-direction:column;gap:6px}\n.zoom button{width:36px;height:36px;border-radius:8px;border:0;box-shadow:inset 0 0 0 1px var(--line);background:var(--surface);color:var(--ink);font:500 17px var(--sans);cursor:pointer}\n.zoom button:hover{background:var(--surface-2)}\n.legend{position:absolute;left:14px;bottom:14px;z-index:2;pointer-events:none;max-width:calc(100% - 28px);padding:11px 12px 10px;border-radius:12px;background:var(--bar);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:inset 0 0 0 1px var(--line);color:var(--ink)}\n.lg-t{font:500 10.5px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;max-width:250px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.lg-bar,.lg-n{display:grid;grid-auto-flow:column;grid-auto-columns:40px;gap:2px}\n.lg-bar i{display:block;height:10px;border-radius:2px;box-shadow:inset 0 0 0 1px var(--line)}\n.lg-bar i:first-child{border-radius:5px 2px 2px 5px;box-shadow:inset 0 0 0 1px var(--line-2)}\n.lg-bar i:last-child{border-radius:2px 5px 5px 2px}\n.legend i.on{outline:1.5px solid var(--ink);outline-offset:1.5px}\n.lg-n{margin-top:5px;font:500 10.5px var(--sans);font-variant-numeric:tabular-nums;color:var(--ink-2);text-align:center}\n.lg-e{display:flex;justify-content:space-between;gap:12px;margin-top:7px;padding-top:6px;border-top:1px solid var(--line);font:400 10.5px var(--sans);color:var(--muted)}\n.lg-k{display:flex;gap:14px;font:500 12px var(--sans);color:var(--ink)}\n.lg-k span{display:inline-flex;align-items:center;gap:7px}\n.lg-k i{display:block;width:12px;height:12px;border-radius:3px;box-shadow:inset 0 0 0 1px var(--line-2)}\n.chip{display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;font:500 11px var(--sans);padding:5px 10px;border-radius:999px;border:0;box-shadow:inset 0 0 0 1px var(--line);background:var(--surface);color:var(--ink);cursor:pointer}\n.chip i{width:8px;height:8px;border-radius:50%;display:inline-block}\n.chip em{font:400 10.5px var(--sans);font-style:normal;color:var(--muted);font-variant-numeric:tabular-nums}\n.chip[aria-pressed=\"true\"]{box-shadow:inset 0 0 0 1.5px var(--ink)}\n.tip{position:absolute;pointer-events:none;background:var(--surface);box-shadow:var(--shadow),inset 0 0 0 1px var(--line);color:var(--ink);font:500 12px var(--sans);padding:7px 11px;border-radius:8px;white-space:nowrap;transform:translate(14px,-50%)}\n.tip small{font:400 11px var(--sans);color:var(--muted);margin-left:8px}\naside{display:flex;flex-direction:column;gap:14px;min-width:0}\n.card{background:var(--surface);border-radius:20px;padding:24px;box-shadow:var(--shadow),inset 0 0 0 1px var(--line);min-width:0}\n.panel{overflow:auto;height:clamp(460px,calc(100vh - 290px),780px)}\n.crumb{font:500 12px var(--sans);letter-spacing:.06em;color:var(--muted);text-transform:uppercase}\n.crumb button{font:inherit;color:var(--ink);background:none;border:0;padding:0;cursor:pointer;text-transform:uppercase;letter-spacing:inherit;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--line-2)}\n.panel h2{font:500 32px/1.15 var(--display);letter-spacing:-.02em;margin:8px 0 16px;text-wrap:balance}\n.tabs{display:flex;gap:2px;border-bottom:1px solid var(--line);margin:0 0 18px}\n.tabs button{font:500 14px var(--sans);background:none;border:0;border-bottom:2px solid transparent;color:var(--muted);padding:8px 10px;cursor:pointer;margin-bottom:-1px}\n.tabs button[aria-selected=\"true\"]{color:var(--ink);border-bottom-color:var(--ink)}\n.tabs button em{font:400 11px var(--sans);font-style:normal;color:var(--faint);margin-left:5px;background:var(--tint);padding:1px 6px;border-radius:999px}\n.status{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px}\n.st{border-radius:16px;padding:12px 13px;display:flex;flex-direction:column;gap:5px;background:var(--deep);position:relative;overflow:hidden}\n.st::before{content:\"\";position:absolute;inset:0 0 auto 0;height:3px;background:var(--c)}\n.st.on{background:var(--surface);box-shadow:inset 0 0 0 1px var(--line-2)}\n.k,.lbl{font:500 11px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.st .v{font-weight:600;font-size:14px;color:var(--ink);display:flex;align-items:center;gap:7px}\n.st .v::before{content:\"\";width:8px;height:8px;border-radius:50%;background:var(--c);flex:none}\n.st .d{font-size:13px;color:var(--muted);line-height:1.4}\n.lead{font-size:15px;margin:0 0 18px;color:var(--ink)}\ndl{margin:0;display:flex;flex-direction:column;gap:14px}\ndt{font:500 11px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:3px}\ndd{margin:0;font-size:14px;color:var(--ink-2)}\n.watch{background:var(--deep);border-radius:12px;padding:12px 14px}\n.watch dt{color:var(--ink)}\n.codes{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}\n.code{font:500 12px var(--sans);background:var(--tint);border-radius:999px;padding:3px 9px;cursor:help;color:var(--ink)}\n.srcs{margin:0;padding-left:18px;font-size:13px}\na{color:var(--link);text-decoration-thickness:1px;text-underline-offset:2px}\n.empty{color:var(--muted);font-size:14px;background:var(--deep);border-radius:12px;padding:14px}\n.foot{font:400 12px var(--sans);color:var(--faint);margin-top:18px;padding-top:12px;border-top:1px solid var(--line)}\n/* limits table */\n.tools{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;align-items:center}\n.tools input{flex:1 1 140px;min-width:0;font:400 13px var(--sans);padding:7px 10px;border:0;box-shadow:inset 0 0 0 1px var(--line-2);border-radius:8px;background:var(--surface);color:var(--ink)}\n.grp{font:500 12px var(--sans);padding:5px 11px;border-radius:999px;border:0;background:var(--tint);color:var(--ink);cursor:pointer}\n.grp[aria-pressed=\"true\"]{background:var(--ink);color:var(--on-ink)}\n.grp em{font:400 10px var(--sans);font-style:normal;opacity:.65;margin-left:3px}\n.tbl{overflow-x:auto;border-radius:12px;box-shadow:inset 0 0 0 1px var(--line)}\ntable{border-collapse:collapse;width:100%;font-size:13px}\nth{font:500 10.5px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);text-align:left;padding:9px 8px;background:var(--deep);position:sticky;top:0;white-space:nowrap}\nth.n{text-align:right}\ntd{padding:8px;border-top:1px solid var(--line);vertical-align:top;color:var(--ink)}\ntd.n{font:500 12.5px var(--sans);font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap;color:var(--ink)}\ntd small{display:block;color:var(--faint);font-size:11.5px;line-height:1.3}\n.nd{font:600 11px var(--sans);color:var(--bad)}\ntable.sec td.n{white-space:normal;width:38%;min-width:120px}\ntable.sec td.n small{word-break:break-word}\n.meta{font-size:12.5px;color:var(--muted);margin:10px 0 0}\n.meta b{color:var(--ink);font-weight:500}\n/* products */\n.pintro{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:12px}\n.pcount{font:500 44px/1 var(--display);letter-spacing:-.03em;color:var(--ink);font-variant-numeric:tabular-nums}\n.line-g{margin-top:16px}\n.line-g h4{margin:0 0 8px;font:500 11px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);display:flex;justify-content:space-between}\n.pills{display:flex;flex-wrap:wrap;gap:6px}\n.pill{font:500 13px var(--sans);padding:6px 12px;border-radius:999px;background:var(--tint);color:var(--ink)}\n.pill{text-decoration:none;transition:background .15s,color .15s}\na.pill:hover,a.pill:focus-visible{background:var(--tint-2);color:var(--ink);outline:none}\n.pill.hl{background:var(--ink);color:var(--on-ink)}\n.cta-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}\n.cta{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:8px;text-decoration:none;font:500 14px var(--sans)}\n.cta.pri{background:var(--ink);color:var(--on-ink)}\n.cta.pri:hover{background:var(--ink-hover)}\n.cta.sec{background:var(--tint-2);color:var(--ink)}\n.cta.sec:hover{background:var(--tint-3)}\n.note{font-size:13px;color:var(--muted);margin:14px 0 0}\n.why-box{border-radius:16px;padding:16px;background:var(--deep)}\n.why-box .lbl{color:var(--ink)}\n.why-box p{margin:8px 0 0;font-size:14.5px;color:var(--ink-2)}\n.why-rule{display:flex;flex-direction:column;gap:3px;padding-top:10px;border-top:1px solid var(--line-2)}\n.why-rule span:last-child{font-size:13.5px;color:var(--muted)}\n/* timeline: sticky strip pinned to the bottom of the viewport */\n.tlbar{position:sticky;bottom:0;z-index:5;margin-inline:-16px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:var(--bar);backdrop-filter:saturate(1.4) blur(8px);-webkit-backdrop-filter:saturate(1.4) blur(8px);box-shadow:0 -1px 0 var(--line),0 -8px 24px var(--bar-shadow);display:flex;align-items:center;gap:14px}\n.timeline{display:flex;gap:8px;overflow-x:auto;padding:2px;flex:1;min-width:0;scrollbar-width:thin}\n.tl{flex:0 0 auto;display:flex;flex-direction:column;gap:2px;padding:7px 12px;border-radius:12px;border:0;box-shadow:inset 0 0 0 1px var(--line);background:var(--surface);cursor:pointer;color:var(--ink);font:inherit;text-align:left;width:250px;transition:background .15s}\n.tl:hover{background:var(--deep)}\n.tl .row{display:flex;justify-content:space-between;gap:8px;align-items:baseline}\n.tl .dt{font:600 11.5px var(--sans);color:var(--ink)}\n.tl .t{font-size:12.5px;line-height:1.3;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.tl .in{font:500 10.5px var(--sans);color:var(--faint);white-space:nowrap}\n.tl.soon .in{color:var(--on-ink);background:var(--ink);padding:1px 7px;border-radius:999px}\n.tl.past{opacity:.5}\n.tl-h{flex:none;font:500 11px/1.3 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--ink);margin:0;width:84px}\n@media (max-width:1000px){\n  .hint{display:none}\n  .legend{left:10px;bottom:10px;padding:9px 10px 8px}\n  .lg-bar,.lg-n{grid-auto-columns:36px}\n  header{grid-template-columns:1fr}\n  header .ctrls,header .seg{grid-column:1;justify-self:stretch}\n  header .seg{grid-row:2}\n  header .ctrls{grid-row:3}\n  .main{grid-template-columns:1fr}\n  .stage{height:62vh;max-height:620px;min-height:380px}\n  .panel{height:auto;max-height:none;min-height:0}\n  .tl-h{display:none}\n  .tl{width:220px}\n  #prod,.combo{width:100%;max-width:none}\n  .ctrls{flex:1 1 100%;display:flex;flex-wrap:wrap;gap:8px}\n  .ctrls>*{flex:1 1 180px}\n}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n";
var HTML="<canvas id=\"sky\" aria-hidden=\"true\"></canvas>\n<div class=\"app\">\n  <header>\n    <div class=\"brand\">\n      <div class=\"eyebrow\">Eybna \u00b7 Regulatory atlas</div>\n      <h1>Terpene <span>Compliance Index</span></h1>\n      <p id=\"asof\">Terpene and flavor rules for cannabis products, mapped worldwide</p>\n    </div>\n    <div class=\"seg\" role=\"group\" aria-label=\"Product type\">\n      <button data-mode=\"vape\" aria-pressed=\"true\">Vapes &amp; concentrates</button>\n      <button data-mode=\"preroll\" aria-pressed=\"false\">Pre-rolls</button>\n      <button data-mode=\"fnb\" aria-pressed=\"false\">Food &amp; beverage</button>\n      <button data-mode=\"cosm\" aria-pressed=\"false\">Cosmetics</button>\n    </div>\n    <div class=\"ctrls\" style=\"display:flex;gap:8px;flex-wrap:wrap\">\n      <select id=\"prod\" class=\"field\" aria-label=\"Highlight where an Eybna blend fits\"><option value=\"\">Highlight a blend\u2026</option></select>\n      <div class=\"combo\" id=\"qwrap\"><input id=\"q\" class=\"field\" role=\"combobox\" aria-expanded=\"false\" aria-controls=\"qlist\" aria-autocomplete=\"list\" placeholder=\"Find a state or country\" aria-label=\"Find a state or country\" autocomplete=\"off\"><button type=\"button\" class=\"combo-btn\" id=\"qbtn\" tabindex=\"-1\" aria-label=\"Show all states and countries\"></button><ul class=\"combo-list\" id=\"qlist\" role=\"listbox\" aria-label=\"States and countries\" hidden></ul></div>\n    </div>\n  </header>\n\n  <div class=\"main\">\n    <section class=\"stage\" aria-label=\"Globe\">\n      <canvas id=\"globe\" aria-label=\"Interactive globe. Drag to rotate, scroll to zoom, click a state or country.\"></canvas>\n      <div class=\"hint\">Drag to orbit \u00b7 scroll to zoom \u00b7 click a region</div>\n      <div class=\"zoom\">\n        <button id=\"zin\" aria-label=\"Zoom in\">+</button>\n        <button id=\"zout\" aria-label=\"Zoom out\">&minus;</button>\n        <button id=\"zreset\" aria-label=\"Reset view\" style=\"font-size:13px\">&#8634;</button>\n      </div>\n      <div class=\"legend\" id=\"legend\" role=\"img\"></div>\n      <div class=\"tip\" id=\"tip\" hidden></div>\n    </section>\n    <aside>\n      <article class=\"card panel\" id=\"panel\" aria-live=\"polite\"></article>\n    </aside>\n  </div>\n\n  <section class=\"tlbar\" aria-labelledby=\"tlh\">\n    <h3 class=\"tl-h\" id=\"tlh\">Regulatory timeline</h3>\n    <div class=\"timeline\" id=\"timeline\"></div>\n  </section>\n</div>\n";
function lib(u){return new Promise(function(ok,no){var s=document.querySelector('script[data-eci="'+u+'"]');if(s){if(s.dataset.done)return ok();s.addEventListener('load',ok);s.addEventListener('error',no);return;}s=document.createElement('script');s.src=u;s.dataset.eci=u;s.onload=function(){s.dataset.done='1';ok();};s.onerror=no;document.head.appendChild(s);});}
async function run(root,BASE){
const STATUS={open:"Open",cond:"Conditional",restr:"Restricted",closed:"Closed",unk:"Unclear",na:"No market"};
const STATUS_DESC={open:"Natural botanical blends allowed with standard documentation",cond:"Allowed with approval, flavor limits or grade requirements",restr:"Cannabis-derived only, or cannabis flavor only",closed:"A rule specifically bars added terpenes or additives",unk:"Rules not found or not verified",na:"Product type not permitted or no legal market"};
const GROUPS={pesticide:"Pesticides",residual_solvent:"Solvents",heavy_metal:"Metals",mycotoxin:"Mycotoxins",other:"Other"};
const CATALOG='https://eybna-ai.github.io/catalog/';
const C={};['heat','open','cond','restr','closed','unk','na','accent','accent-2'].forEach(k=>C[k]=getComputedStyle(root.host).getPropertyValue('--'+k).trim());
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

const get=u=>fetch(BASE+u).then(r=>{if(!r.ok)throw new Error(u);return r.json();});
const [world,us,canada,D,L,FIT,PRODS,LINKS,CDOL,SEC]=await Promise.all(['countries-lite.json','states.json','canada-lite.json','data.json','limits.json','fit.json','products.json','links.json','why.json','limits-sector.json'].map(get));const FNBL0=await get('fnb.json').catch(()=>null);const CX0=await get('cosm-excl.json').catch(()=>null);const COSMX=CX0?{z:new Set(CX0.zones),c:new Set(CX0.codes),l:null}:null;const CDO=new Set(CDOL);const ECIG=new Set(['c:410','c:442','c:470','c:710','c:724','c:688']);const FNB=new Set(['c:688','c:578','c:528','c:764','c:724','c:276','c:356','us:15','c:710','c:410','c:442','c:470']);
const J=D.j,EU=new Set(D.euMembers),LZ=L.zones;
const PBY=new Map(PRODS.map(p=>[p.code,p]));
root.getElementById('asof').textContent='Rules as of '+fmtDate(D.asOf)+' \u00b7 action limits as of '+fmtDate(L.asOf);

// the lite world file lost Antarctica's mainland ring; swap in the full outline when available
const ANT=await get('antarctica.json').catch(()=>null);
const countries=topojson.feature(world,world.objects.countries).features.map(f=>({f:ANT&&f.id==='010'?ANT:f,key:'c:'+f.id,name:f.properties.name}));
const states=topojson.feature(us,us.objects.states).features.map(f=>({f,key:'us:'+f.id,name:f.properties.name}));
const provs=canada.features.map(f=>({f,key:'ca:'+f.id,name:f.properties.name.replace('Qu\u00e9bec','Quebec')}));
const subs=[...states,...provs],all=[...subs,...countries];
const byKey=new Map(all.map(x=>[x.key,x]));
const countryBorders=topojson.mesh(world,world.objects.countries,(a,b)=>a!==b);
const coast=topojson.mesh(world,world.objects.countries,(a,b)=>a===b&&!(ANT&&a.id==='010'));
const stateBorders=topojson.mesh(us,us.objects.states,(a,b)=>a!==b);
all.forEach(x=>{x.b=d3.geoBounds(x.f);});
const centroid=k=>{if(k==='eu')return [10,50];if(k==='c:840')return [-98,39];if(k==='c:124')return [-100,56];if(k==='us:02')return [-152,63];if(k==='c:250')return [2.5,46.6];if(k==='c:528')return [5.3,52.2];if(k==='c:554')return [172,-41.5];const x=byKey.get(k);return x?d3.geoCentroid(x.f):null;};

// ---- data helpers
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
function parentOf(z){const d=LZ[z];if(d&&d.status==='inherits'&&d.inherits_from)return d.inherits_from;if(!d&&z.startsWith('ca:'))return 'c:124';if(!d&&z.startsWith('c:')&&EU.has(z.slice(2)))return 'eu';return null;}
function limitsZone(z){const d=LZ[z];if(d&&d.status!=='inherits')return z;const p=parentOf(z);return p&&LZ[p]?p:null;}
function resolve(key){
  const x=byKey.get(key);
  if(J[key])return {...J[key],key};
  if(key.startsWith('us:'))return {key,name:x?x.name:(LZ[key]||{}).name||key,parent:'United States',vape:['unk','Not yet mapped'],preroll:['unk','Not yet mapped'],summary:'Ingredient rules for this state are not mapped yet. See the action limits tab for its lab-testing limits.',up:'c:840'};
  if(key.startsWith('ca:')){const f=J['c:124'];return {...f,key,name:x?x.name:key,parent:'Canada',summary:'No provincial overlay found; federal Cannabis Regulations apply. '+f.summary,inherit:'c:124',watch:null};}
  if(key.startsWith('c:')&&EU.has(key.slice(2))){const e=J.eu;return {...e,key,name:x?x.name:key,parent:'European Union',summary:'No national review yet; EU baseline shown. '+e.summary,inherit:'eu'};}
  if(key==='eu')return {...J.eu,key};
  return {key,name:x?x.name:key,vape:['na','Not mapped'],preroll:['na','Not mapped'],summary:'Not covered in this map yet.',none:true};
}
const NONCAN={fnb:'food & beverage',cosm:'cosmetics'};let ALLC=null,FNBL=FNBL0;
function ruleStatus(key){if(NONCAN[st.mode])return null;if(J[key])return J[key][st.mode][0];if(key.startsWith('ca:'))return J['c:124'][st.mode][0];if(key.startsWith('c:')&&EU.has(key.slice(2)))return J.eu[st.mode][0];return null;}
const fitList=k=>{if(st.mode==='fnb'&&FNBL)return FNBL;if(st.mode==='cosm'&&COSMX&&COSMX.z.has(k)){ALLC=ALLC||[...PRODS].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>p.code);return COSMX.l||(COSMX.l=ALLC.filter(c=>!COSMX.c.has(c)));}if(NONCAN[st.mode])return ALLC||(ALLC=[...PRODS].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>p.code));const f=FIT[k]||(parentOf(k)&&FIT[parentOf(k)]);return f?f[st.mode]||[]:null;};
// map colour: one green; opacity = share of the Eybna catalog available there (blend picked: full green where it's listed)
const TOTAL=PRODS.length;
function catShare(key){const l=fitList(key);return l==null?null:l.length/TOTAL;}

// ---- state
const st={mode:'vape',sel:'us:06',hover:null,filter:null,k:1,rot:[100,-30,0],tab:'rules',prod:'',lgroup:'all',lq:'',pq:'',idle:0};

const SPR={};function sprite(col){if(SPR[col])return SPR[col];const m=col.match(/\d+(\.\d+)?/g).slice(0,3).join(',');const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,`rgba(${m},1)`);g.addColorStop(.22,`rgba(${m},.6)`);g.addColorStop(.55,`rgba(${m},.15)`);g.addColorStop(1,`rgba(${m},0)`);x.fillStyle=g;x.fillRect(0,0,32,32);return SPR[col]=c;}
const rgbOf=hex=>{const n=parseInt(hex.replace('#',''),16);return `rgb(${n>>16&255},${n>>8&255},${n&255})`;};
// ---- background: plain light page (sky canvas kept hidden for structure)
function buildSky(){}
function drawSky(){}

// ---- globe
const canvas=root.getElementById('globe'),ctx=canvas.getContext('2d');const tip=root.getElementById('tip'),panel=root.getElementById('panel');
const proj=d3.geoOrthographic().clipAngle(90).precision(0.6);const path=d3.geoPath(proj,ctx);const grat=d3.geoGraticule10(),grat30=d3.geoGraticule().step([30,30])();
let W=0,H=0,R=0,dpr=1;
function size(){const r=canvas.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;canvas.width=W*dpr;canvas.height=H*dpr;R=Math.min(W,H)/2*0.8;}
function alpha(hex,a){const h=hex.replace('#','');const n=parseInt(h.length===3?h.split('').map(c=>c+c).join(''):h,16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;}
const THEMES={
  light:{land:'#ffffff',ocean:['#f6f6fa','#dfe1ea','#b9bccb'],atmo:['rgba(190,205,255,.6)','rgba(170,190,255,.22)','rgba(170,190,255,0)'],shade:'rgba(40,45,90,.22)',limb:['rgba(40,45,90,.1)','rgba(40,45,90,.22)','rgba(255,255,255,.7)','rgba(255,255,255,.9)'],spec:'rgba(255,255,255,.85)',gl:['rgba(5,5,40,.1)','rgba(5,5,40,.06)','rgba(5,5,40,.02)'],state:'rgba(5,5,5,.22)',country:'rgba(5,5,5,.4)',coast:'rgba(5,5,5,.7)',hover:'rgba(5,5,5,.75)',halo:'rgba(5,5,5,.14)',sel:'#050505',shadow:'rgba(80,110,255,.42)',
    ramp:[[1,'#0b6b3a'],[.95,'#1f9d55'],[.85,'#5cc285'],[.6,'#a3dfb6'],[.0001,'#d8f2e0']]},
  dark:{land:'#24242c',ocean:['#1a2a63','#0c1538','#04060f'],atmo:['rgba(96,150,255,.55)','rgba(80,120,255,.22)','rgba(80,120,255,0)'],shade:'rgba(0,0,8,.55)',limb:['rgba(2,4,18,.35)','rgba(2,4,18,.6)','rgba(120,170,255,.5)','rgba(160,200,255,.75)'],spec:'rgba(150,185,255,.22)',gl:['rgba(150,190,255,.26)','rgba(130,160,255,.1)','rgba(130,160,255,.02)'],state:'rgba(255,255,255,.16)',country:'rgba(255,255,255,.28)',coast:'rgba(255,255,255,.5)',hover:'rgba(255,255,255,.85)',halo:'rgba(255,255,255,.18)',sel:'#ffffff',shadow:'rgba(80,110,255,.34)',
    ramp:[[1,'#3ddc84'],[.95,'#25a862'],[.85,'#1d7c4a'],[.6,'#175536'],[.0001,'#123826']]}};
let TH=THEMES.dark;let LAND=TH.land;let cache=new Map();function recolor(){cache=new Map();renderLegend();}
// stepped green ramp so small gaps near the top (100% vs 93%) read clearly
function shade(a){if(!(a>0))return LAND;a=Math.round(a*1000)/1000;for(const [min,c] of TH.ramp)if(a>=min)return c;return LAND;}
function fillFor(key){let a=cache.get(key);
  if(a===undefined){if(st.prod){const l=fitList(key);a=l&&l.includes(st.prod)?1:0;}else a=catShare(key)||0;cache.set(key,a);}
  return shade(a);}
// 3D point for lifted arcs
const rad=Math.PI/180;
function p3(lonlat,h){const rot=d3.geoRotation(proj.rotate())(lonlat);const l=rot[0]*rad,p=rot[1]*rad;const s=(1+h);return [s*Math.cos(p)*Math.sin(l),s*Math.sin(p),s*Math.cos(p)*Math.cos(l)];}
const LINKC=LINKS.map(l=>({...l,ca:centroid(l.a),cb:centroid(l.b)})).filter(l=>l.ca&&l.cb);
LINKC.forEach(l=>{l.interp=d3.geoInterpolate(l.ca,l.cb);l.dist=d3.geoDistance(l.ca,l.cb);l.ph=Math.random();});
// starfield behind the globe: fixed seeded field, drifts with longitude for a sense of orbit
let STARS=[],starsFor='',starsWant='',starsAt=0,NEB=null,FAR=null,MID=null,GRAIN=null;
const SCOL=[[255,255,255],[255,255,255],[214,228,255],[178,204,255],[255,241,220],[255,216,176],[255,190,150]];
// deep-space backdrop, built once per stage size. Three depths: a fixed nebula from seeded fractal noise (emission clouds, filaments, dark dust) with far stars, galaxies and a cluster; a baked mid star layer that drifts slowly; near stars that drift fastest
function buildNebula(){const rnd=d3.randomLcg(11),G=64,g=new Float32Array(G*G);for(let i=0;i<G*G;i++)g[i]=rnd();
  const sm=t=>t*t*(3-2*t),vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=sm(x-xi),fy=sm(y-yi),a=(i,j)=>g[((j%G+G)%G)*G+((i%G+G)%G)];
    return a(xi,yi)*(1-fx)*(1-fy)+a(xi+1,yi)*fx*(1-fy)+a(xi,yi+1)*(1-fx)*fy+a(xi+1,yi+1)*fx*fy;};
  const fbm=(x,y,oc)=>{let s=0,am=.5,f=1,t=0;for(let o=0;o<oc;o++){s+=am*vn(x*f+o*17.3,y*f+o*9.1);t+=am;f*=2.07;am*=.5;const xr=x*.8-y*.6;y=x*.6+y*.8;x=xr;}return s/t;};
  const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  const nw=Math.max(200,Math.min(620,Math.round(W*.6))),nh=Math.max(120,Math.round(nw*H/W)),asp=nh/nw;
  const c=document.createElement('canvas');c.width=nw;c.height=nh;const x=c.getContext('2d'),im=x.createImageData(nw,nh),d=im.data,dust=new Float32Array(nw*nh);
  for(let j=0;j<nh;j++)for(let i=0;i<nw;i++){const u=i/nw,v=j/nh,px=u*2.6,py=v*2.6*asp;
    const w1=fbm(px+3.1,py+7.7,4),w2=fbm(px+11.5,py+2.3,4),n=fbm(px+w1*2.2,py+w2*2.2,6);
    const bd=v-(.86-.66*u)+(w1-.5)*.16,band=Math.exp(-bd*bd/.04);
    const fil=Math.pow(1-Math.abs(2*fbm(px*2.4+w2*2.6+40,py*2.4+w1*2.6+13,5)-1),2.2);
    const lane=ss(.46,.68,fbm(px*1.9+w2*1.6+20,py*1.9+w1*1.6+9,5))*Math.min(1,band*1.25);
    const wm=Math.max(0,1-Math.hypot(u-.16,(v-.1)*asp)/.52),wc=Math.max(0,1-Math.hypot(u-.9,(v-.84)*asp)/.42);
    const glob=ss(.6,.76,fbm(px*1.15+80,py*1.15+50,5));
    let den=ss(.36,.8,n)*(.22+.78*Math.max(band,wm*.8,wc*.55))*(.4+1.25*fil);den=Math.min(1,den);
    const wh=ss(.5,.72,w1)*(.35+.65*band),wt=ss(.42,.78,w2),wa=ss(.55,.8,fbm(px*1.3+60,py*1.3+31,3))*band;
    let r=64+(48-64)*wt,gg=104+(196-104)*wt,b=255+(226-255)*wt;
    r+=(255-r)*wh*.5;gg+=(78-gg)*wh*.5;b+=(118-b)*wh*.5;
    r+=(236-r)*wa*.6;gg+=(160-gg)*wa*.6;b+=(98-b)*wa*.6;
    r+=(40-r)*wc*.8;gg+=(206-gg)*wc*.8;b+=(214-b)*wc*.8;
    r+=(255-r)*wm;gg+=(55-gg)*wm;b+=(125-b)*wm;
    const core=ss(.62,1,den)*.55;r+=(255-r)*core;gg+=(244-gg)*core;b+=(248-b)*core;
    let al=Math.pow(den,1.45)*.92;
    // unresolved starlight along the band
    const glow=band*band*.16;r=(r*al+255*glow)/(al+glow+1e-6);gg=(gg*al+232*glow)/(al+glow+1e-6);b=(b*al+208*glow)/(al+glow+1e-6);al=al+glow*(1-al);
    // dust lanes absorb
    const dk=Math.max(lane*.85,glob*.6);dust[j*nw+i]=dk;al*=1-dk*.9;const da=Math.max(lane*.42*band,glob*.34);r=(r*al+6*da)/(al+da+1e-6);gg=(gg*al+4*da)/(al+da+1e-6);b=(b*al+10*da)/(al+da+1e-6);al=al+da*(1-al);
    const k=(j*nw+i)*4;d[k]=r;d[k+1]=gg;d[k+2]=b;d[k+3]=Math.max(0,Math.min(255,al*255+(rnd()-.5)*3));}
  x.putImageData(im,0,0);NEB=c;
  // far stars: thousands of faint points, dense along the band, thinned behind dust
  const f=document.createElement('canvas');f.width=Math.round(W*dpr);f.height=Math.round(H*dpr);const fx=f.getContext('2d');fx.scale(dpr,dpr);
  const sr=d3.randomLcg(23),N=Math.round(W*H/170);
  for(let q=0;q<N;q++){let sx=sr()*W,sy=sr()*H;if(sr()<.62)sy=H*(.86-.66*sx/W)+(sr()+sr()+sr()+sr()-2)*H*.17;if(sy<0||sy>=H)continue;
    const dv=dust[Math.min(nh-1,Math.floor(sy/H*nh))*nw+Math.min(nw-1,Math.floor(sx/W*nw))];if(sr()<dv*.9)continue;
    const m=Math.pow(sr(),5),col=SCOL[Math.floor(sr()*SCOL.length)];fx.fillStyle=`rgba(${col},${.16+.84*m})`;const rr=.28+m*.85;fx.beginPath();fx.arc(sx,sy,rr,0,6.283);fx.fill();}
  // a few distant galaxies: small tilted ellipses with a bright core
  for(let q=0;q<9;q++){const gx=sr()*W,gy=sr()*H,gs=5+sr()*11,col=sr()<.5?'255,228,196':'196,214,255',gr=fx.createRadialGradient(0,0,0,0,0,gs);
    gr.addColorStop(0,`rgba(${col},.6)`);gr.addColorStop(.18,`rgba(${col},.26)`);gr.addColorStop(.5,`rgba(${col},.08)`);gr.addColorStop(1,`rgba(${col},0)`);
    fx.save();fx.translate(gx,gy);fx.rotate(sr()*3.14);fx.scale(1,.22+sr()*.4);fx.fillStyle=gr;fx.beginPath();fx.arc(0,0,gs,0,6.283);fx.fill();fx.restore();
    fx.fillStyle=`rgba(${col},.75)`;fx.beginPath();fx.arc(gx,gy,.6,0,6.283);fx.fill();}
  // one young blue cluster with its reflection haze
  {const cx=W*.79,cy=H*.2,hz=fx.createRadialGradient(cx,cy,0,cx,cy,70);hz.addColorStop(0,'rgba(120,160,255,.16)');hz.addColorStop(.5,'rgba(100,140,255,.06)');hz.addColorStop(1,'rgba(100,140,255,0)');fx.fillStyle=hz;fx.beginPath();fx.arc(cx,cy,70,0,6.283);fx.fill();
    for(let q=0;q<46;q++){const an=sr()*6.283,rd=Math.pow(sr(),1.6)*42,m=Math.pow(sr(),2.5);fx.fillStyle=`rgba(${m>.5?'235,242,255':'186,210,255'},${.35+.65*m})`;fx.beginPath();fx.arc(cx+Math.cos(an)*rd,cy+Math.sin(an)*rd*.8,.35+m*.9,0,6.283);fx.fill();}}
  FAR=f;
  // mid stars: a wider baked strip that wraps and drifts slowly
  const mw=Math.round(W*1.5),mc=document.createElement('canvas');mc.width=Math.round(mw*dpr);mc.height=f.height;const mx=mc.getContext('2d');mx.scale(dpr,dpr);
  for(let q=0,M=Math.round(mw*H/900);q<M;q++){const m=Math.pow(sr(),3.6),col=SCOL[Math.floor(sr()*SCOL.length)];mx.fillStyle=`rgba(${col},${.3+.7*m})`;mx.beginPath();mx.arc(sr()*mw,sr()*H,.35+m*.95,0,6.283);mx.fill();}
  MID=mc;MID.w=mw;
  // fine sensor grain so the gradients do not look computer-smooth
  if(!GRAIN){const gc=document.createElement('canvas');gc.width=gc.height=128;const gx=gc.getContext('2d'),gi=gx.createImageData(128,128);for(let k=0;k<gi.data.length;k+=4){const v=sr()*255;gi.data[k]=gi.data[k+1]=gi.data[k+2]=v;gi.data[k+3]=13;}gx.putImageData(gi,0,0);GRAIN=ctx.createPattern(gc,'repeat');}}
function buildStars(){const rnd=d3.randomLcg(7),n=Math.round(W*H/3200),SW=W*1.6;
  STARS=d3.range(n).map(()=>{const m=Math.pow(rnd(),3.2),big=m>.55,col=SCOL[Math.floor(rnd()*SCOL.length)];
    return {x:rnd()*SW,y:rnd()*H,m,r:.45+m*1.5,a:.5+.5*m,tw:rnd()*6.28,big,c:col.join(','),g:sprite(`rgb(${col})`)};});
  starsFor=W+'x'+H;buildNebula();}
function drawStars(t){const key=W+'x'+H;
  // rebuild only after the stage size has settled, so a window resize stays smooth
  if(starsFor!==key){if(!starsFor||(starsWant===key&&t-starsAt>220))buildStars();else if(starsWant!==key){starsWant=key;starsAt=t;}}
  const SW=W*1.6,off=((st.rot[0]*1.2)%SW+SW)%SW;
  if(NEB){ctx.imageSmoothingQuality='high';ctx.drawImage(NEB,0,0,W,H);}if(FAR)ctx.drawImage(FAR,0,0,W,H);
  if(MID){const mo=((st.rot[0]*.4)%MID.w+MID.w)%MID.w;ctx.drawImage(MID,-mo,0,MID.w,H);if(mo>MID.w-W)ctx.drawImage(MID,MID.w-mo,0,MID.w,H);}
  if(GRAIN){ctx.fillStyle=GRAIN;ctx.fillRect(0,0,W,H);}
  for(const s of STARS){let x=s.x-off;if(x<0)x+=SW;if(x>W+20)continue;const a=reduce?s.a:s.a*(.72+.28*Math.sin(t*.0012+s.tw));
    const R=s.r*(s.big?7:4);ctx.globalAlpha=a*(s.big?.85:.45);ctx.drawImage(s.g,x-R,s.y-R,R*2,R*2);ctx.globalAlpha=1;
    ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.beginPath();ctx.arc(x,s.y,s.r*.62,0,6.283);ctx.fill();
    if(s.m>.72){const L=s.r*9;for(let q=0;q<3;q++){const an=q*1.0472+.5236,k=q===1?1:.72,dx=Math.cos(an)*L*k,dy=Math.sin(an)*L*k,gr=ctx.createLinearGradient(x-dx,s.y-dy,x+dx,s.y+dy);
        gr.addColorStop(0,`rgba(${s.c},0)`);gr.addColorStop(.5,`rgba(${s.c},${a*.75})`);gr.addColorStop(1,`rgba(${s.c},0)`);ctx.strokeStyle=gr;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x-dx,s.y-dy);ctx.lineTo(x+dx,s.y+dy);ctx.stroke();}}}}
function render(t){
  if(!W)return;proj.translate([W/2,H/2]).scale(R*st.k).rotate(st.rot);const k=R*st.k,cx=W/2,cy=H/2;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  drawStars(t);
  // soft drop shadow under the sphere
  ctx.save();ctx.shadowColor=TH.shadow;ctx.shadowBlur=44;ctx.shadowOffsetY=12;ctx.beginPath();path({type:'Sphere'});ctx.fillStyle=TH.ocean[2];ctx.fill();ctx.restore();
  // atmosphere: a thin glow outside the limb
  let g=ctx.createRadialGradient(cx,cy,k*.96,cx,cy,k*1.16);g.addColorStop(0,TH.atmo[0]);g.addColorStop(.25,TH.atmo[1]);g.addColorStop(1,TH.atmo[2]);ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,k*1.16,0,6.283);ctx.fill();
  ctx.beginPath();path({type:'Sphere'});ctx.fillStyle=TH.ocean[2];ctx.fill();
  // ocean, shaded as a sphere: lit from the upper left, darker toward the lower right and the limb, with a bright rim and a soft highlight. Land is drawn after this and is not shaded
  const sph=f=>{ctx.fillStyle=f;ctx.beginPath();path({type:'Sphere'});ctx.fill();};
  g=ctx.createRadialGradient(cx-k*.38,cy-k*.42,k*.05,cx-k*.1,cy-k*.1,k*1.12);g.addColorStop(0,TH.ocean[0]);g.addColorStop(.5,TH.ocean[1]);g.addColorStop(1,TH.ocean[2]);sph(g);
  g=ctx.createLinearGradient(cx-k*.7,cy-k*.7,cx+k*.8,cy+k*.8);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,TH.shade);sph(g);
  g=ctx.createRadialGradient(cx,cy,k*.6,cx,cy,k);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.78,TH.limb[0]);g.addColorStop(.95,TH.limb[1]);g.addColorStop(.985,TH.limb[2]);g.addColorStop(1,TH.limb[3]);sph(g);
  g=ctx.createRadialGradient(cx-k*.42,cy-k*.46,0,cx-k*.42,cy-k*.46,k*.6);g.addColorStop(0,TH.spec);g.addColorStop(1,'rgba(255,255,255,0)');sph(g);
  // graticule: brightest on the lit side, fading to the limb; heavier every 30 degrees
  g=ctx.createRadialGradient(cx-k*.25,cy-k*.3,0,cx,cy,k);g.addColorStop(0,TH.gl[0]);g.addColorStop(.75,TH.gl[1]);g.addColorStop(1,TH.gl[2]);ctx.strokeStyle=g;
  ctx.beginPath();path(grat);ctx.lineWidth=.5;ctx.stroke();ctx.beginPath();path(grat30);ctx.lineWidth=.9;ctx.stroke();
  // land
  for(const c of countries){ctx.beginPath();path(c.f);ctx.fillStyle=(c.key==='c:840'||c.key==='c:124')?LAND:fillFor(c.key);ctx.fill();}
  for(const s of subs){ctx.beginPath();path(s.f);ctx.fillStyle=fillFor(s.key);ctx.fill();}
  // borders
  ctx.beginPath();path(stateBorders);for(const p of provs)path(p.f);ctx.strokeStyle=TH.state;ctx.lineWidth=.5;ctx.stroke();
  ctx.beginPath();path(countryBorders);ctx.strokeStyle=TH.country;ctx.lineWidth=.6;ctx.stroke();
  ctx.beginPath();path(coast);if(ANT)path(ANT);ctx.strokeStyle=TH.coast;ctx.lineWidth=.7;ctx.stroke();
  // hover/selection
  if(st.hover&&st.hover!==st.sel){const h=byKey.get(st.hover);if(h){ctx.beginPath();path(h.f);ctx.strokeStyle=TH.hover;ctx.lineWidth=1.2;ctx.stroke();}}
  const s=byKey.get(st.sel);if(s){ctx.beginPath();path(s.f);ctx.strokeStyle=TH.halo;ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle=TH.sel;ctx.lineWidth=1.8;ctx.stroke();}
}
function inBounds(b,[lon,lat]){if(lat<b[0][1]-0.01||lat>b[1][1]+0.01)return false;return b[0][0]<=b[1][0]?(lon>=b[0][0]-0.01&&lon<=b[1][0]+0.01):(lon>=b[0][0]||lon<=b[1][0]);}
function pick(px,py){const ll=proj.invert([px,py]);if(!ll||isNaN(ll[0]))return null;const r=proj.rotate();if(d3.geoDistance(ll,[-r[0],-r[1]])>Math.PI/2)return null;
  for(const s of subs)if(inBounds(s.b,ll)&&d3.geoContains(s.f,ll))return s.key;for(const c of countries)if(inBounds(c.b,ll)&&d3.geoContains(c.f,ll))return c.key;return null;}
let lastT=d3.zoomIdentity,prog=false;const touch=()=>{st.idle=performance.now();};
const zoom=d3.zoom().scaleExtent([1,14]).on('zoom',e=>{const t=e.transform;if(!prog){touch();if(t.k!==lastT.k)st.k=t.k;else{const f=180/Math.PI/(R*st.k);st.rot[0]+=(t.x-lastT.x)*f;st.rot[1]=Math.max(-89,Math.min(89,st.rot[1]-(t.y-lastT.y)*f));}}lastT=t;tip.hidden=true;});
const sel=d3.select(canvas).call(zoom).on('dblclick.zoom',null);
function setK(k){prog=true;st.k=k;sel.call(zoom.transform,d3.zoomIdentity.scale(k));prog=false;}
let anim=null;
function animateTo(rot,k){touch();if(anim)anim.stop();const r0=st.rot.slice(),k0=st.k;const ir=d3.interpolate(r0,[r0[0]+(((rot[0]-r0[0])%360+540)%360-180),rot[1],0]);const ik=d3.interpolate(k0,k);
  if(reduce){st.rot=ir(1);setK(k);return;}anim=d3.timer(el=>{const t=Math.min(1,el/1100),e=d3.easeCubicInOut(t);st.rot=ir(e);prog=true;st.k=ik(e);sel.call(zoom.transform,d3.zoomIdentity.scale(st.k));prog=false;touch();if(t>=1){anim.stop();anim=null;}});}
function flyTo(key){if(key==='eu'){animateTo([-12,-50,0],3);return;}const x=byKey.get(key);if(!x)return;const c=centroid(key);const a=Math.sqrt(d3.geoArea(x.f));const big=key==='c:840'?0.29:key==='c:124'?0.3:a;animateTo([-c[0],-c[1],0],Math.max(1.2,Math.min(10,0.42/Math.max(big,0.004))));}
root.getElementById('zin').onclick=()=>animateTo(st.rot,Math.min(14,st.k*1.6));
root.getElementById('zout').onclick=()=>animateTo(st.rot,Math.max(1,st.k/1.6));
root.getElementById('zreset').onclick=()=>animateTo([-10,-25,0],1);
canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect();const k=pick(e.clientX-r.left,e.clientY-r.top);if(k)select(k,false);});
canvas.addEventListener('pointermove',e=>{if(e.buttons)return;const r=canvas.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;const k=pick(x,y);st.hover=k;legendMark(k);
  if(k){const d=resolve(k);tip.innerHTML='';tip.append(d.name);const sm=document.createElement('small');
    {const l=fitList(k);sm.textContent=st.prod?(l&&l.includes(st.prod)?'Available':'Not listed'):(l?Math.round(l.length/TOTAL*100)+'% of catalog \u00b7 '+l.length+' blends':'No catalog data');}
    tip.append(sm);tip.style.left=x+'px';tip.style.top=y+'px';tip.hidden=false;canvas.style.cursor='pointer';}else{tip.hidden=true;canvas.style.cursor='';}});
canvas.addEventListener('pointerleave',()=>{tip.hidden=true;st.hover=null;legendMark(null);});

// ---- map legend, bottom-left of the stage: what the land colours mean. Built from the same stepped ramp as the land fill, so it cannot drift from the map
const legend=root.getElementById('legend');let lgKey;
function renderLegend(){legend.innerHTML='';lgKey=undefined;
  if(st.prod){const p=PBY.get(st.prod);legend.append(el('div','lg-t',p?p.name:'Selected blend'));const k=el('div','lg-k');
    [[TH.ramp[0][1],'Available'],[LAND,'Not listed']].forEach(([c,t])=>{const s=el('span'),i=el('i');i.style.background=c;i.dataset.c=c;s.append(i,t);k.append(s);});
    legend.append(k);legend.setAttribute('aria-label','Map legend: green regions list the selected blend, grey regions do not.');return;}
  const steps=[[LAND,'0%'],...TH.ramp.slice().reverse().map(([min,c],i,a)=>[c,min>=1?'100%':i===0?'<'+Math.round(a[1][0]*100)+'%':Math.round(min*100)+'%+'])];
  legend.append(el('div','lg-t','Share of Eybna catalog available'));
  const bar=el('div','lg-bar'),nums=el('div','lg-n');steps.forEach(([c,t])=>{const i=el('i');i.style.background=c;i.dataset.c=c;bar.append(i);nums.append(el('span',null,t));});
  const ends=el('div','lg-e');ends.append(el('span',null,'No catalog products'),el('span',null,'Full catalog'));
  legend.append(bar,nums,ends);legend.setAttribute('aria-label','Map legend: the greener a region, the larger the share of the Eybna catalog available there, from grey (no catalog products) to bright green (full catalog).');}
// outline the legend step that matches the region under the pointer
function legendMark(k){if(k===lgKey)return;lgKey=k;const c=k?fillFor(k):null;legend.querySelectorAll('i').forEach(i=>i.classList.toggle('on',i.dataset.c===c));}
// the timeline bar is sticky to the viewport bottom and can cover the bottom of the stage (short windows, or a site header above the tool): lift the legend so it always sits just above the bar
const stageEl=canvas.parentNode,tlbar=root.querySelector('.tlbar');let lgLift=-1;
function legendDock(){const s=stageEl.getBoundingClientRect(),t=tlbar.getBoundingClientRect();const b=Math.round(Math.max(0,Math.min(s.bottom-t.top,s.height-legend.offsetHeight-28)));if(b!==lgLift){lgLift=b;legend.style.transform=b?'translateY(-'+b+'px)':'';}}

let lastF=0;function frame(t){requestAnimationFrame(frame);legendDock();
  if(t-lastF<30)return;const dt=Math.min(100,t-lastF);lastF=t;
  if(!reduce&&!anim&&performance.now()-st.idle>6000){st.rot[0]+=0.0035*dt;}
  drawSky(t);render(t);}

// ---- panel
function fmtDate(s){const d=new Date(s+'T12:00:00Z');return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});}
function el(t,cls,txt){const e=document.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function select(key,fly=true){st.sel=key;st.picked=true;renderPanel();if(typeof syncQ==='function')syncQ();if(fly)flyTo(key);try{history.replaceState(null,'','#'+key.replace(':','.'));}catch(e){}}
function renderPanel(){
  const d=resolve(st.sel);panel.innerHTML='';
  const crumb=el('div','crumb');
  if(d.parent){const up=d.parent==='United States'?'c:840':d.parent==='Canada'?'c:124':d.parent==='European Union'?'eu':null;if(up){const b=el('button',null,d.parent);b.onclick=()=>select(up);crumb.append(b,' \u203a');}else crumb.append(d.parent);}
  else crumb.textContent=st.sel.startsWith('c:')||st.sel==='eu'?'National / regional':'';
  panel.append(crumb,el('h2',null,d.name));
  const lzk=limitsZone(st.sel),lz=lzk?LZ[lzk]:null;const fl=fitList(st.sel);
  const tabs=el('div','tabs');tabs.setAttribute('role','tablist');
  [['rules','Regulations'],['limits','Action limits',NONCAN[st.mode]?(secFrames(st.sel).reduce((n,f)=>n+SEC[st.mode].frameworks[f].analytes.length,0)||null):lz?lz.analytes.length:null],['products','Eybna blends',fl?fl.length:null]].forEach(([k,l,n])=>{
    const b=el('button',null,l);b.setAttribute('role','tab');b.setAttribute('aria-selected',st.tab===k);if(n!=null)b.append(el('em',null,String(n)));
    b.onclick=()=>{st.tab=k;try{localStorage.setItem('ecg-tab',k);}catch(e){}renderPanel();};tabs.append(b);});
  panel.append(tabs);
  if(st.tab==='rules')renderRules(d);else if(st.tab==='limits')renderLimits(d,lz,lzk);else renderProducts(d,fl);
  const f=el('div','foot');f.textContent='Research, not legal advice \u00b7 confirm requirements with your compliance team before launch';panel.append(f);
}
function renderIfra(d){
  const box=el('div','st on');box.style.setProperty('--c',C.open);box.append(el('span','k','Cosmetics standard'),el('span','v','IFRA Standards'),el('span','d','Applied to every market on this map'));
  const grid=el('div','status');grid.style.gridTemplateColumns='1fr';grid.append(box);panel.append(grid);
  panel.append(el('p','lead',`For cosmetics and personal care, our blends follow the IFRA Standards, the global safety code of the International Fragrance Association, in ${d.name} and every other market. The Standards are based on safety assessments by the Research Institute for Fragrance Materials (RIFM) and reviewed by an independent expert panel.`));
  const dl=el('dl');const row=(t,v)=>{const w=el('div');w.append(el('dt',null,t),el('dd',null,v));dl.append(w);};
  row('What the Standards cover','Each IFRA Standard prohibits a material, restricts how much of it can be used, or sets purity specifications it must meet. Members of IFRA commit to applying them worldwide.');
  row('Product categories','Limits are set per IFRA product category, from lip products and leave-on skin care to rinse-off products like shampoo and soap, reflecting how much of the product reaches the skin.');
  row('IFRA statement for every blend','Each blend is supplied with an IFRA conformity statement giving its maximum use level in the finished product for every category, calculated from the full recipe under the current IFRA Amendment.');
  row('Allergen labelling','Where the EU Cosmetics Regulation (EC) No 1223/2009 applies, we supply the fragrance allergen data needed for labelling, including the expanded allergen list added by Regulation (EU) 2023/1545.');
  row('How our blends are matched','All catalog blends can be used in cosmetic and personal-care products within the IFRA limits for each category, and come with full documentation.');
  const w=el('div');w.append(el('dt',null,'Sources'));const ol=el('ol','srcs');[['IFRA: International Fragrance Association','https://ifrafragrance.org/'],['RIFM: Research Institute for Fragrance Materials','https://www.rifm.org/'],['Regulation (EC) No 1223/2009 (cosmetic products)','https://eur-lex.europa.eu/eli/reg/2009/1223/oj'],['Regulation (EU) 2023/1545 (fragrance allergen labelling)','https://eur-lex.europa.eu/eli/reg/2023/1545/oj']].forEach(([t,u])=>{const li=el('li');const a=el('a',null,t);a.href=u;a.target='_blank';a.rel='noopener';li.append(a);ol.append(li);});const dd=el('dd');dd.append(ol);w.append(dd);dl.append(w);
  panel.append(dl);
}
function renderEfsa(d){
  const box=el('div','st on');box.style.setProperty('--c',C.open);box.append(el('span','k','Food & beverage standard'),el('span','v','EU flavouring rules (EFSA)'),el('span','d','Applied to every market on this map'));
  const grid=el('div','status');grid.style.gridTemplateColumns='1fr';grid.append(box);panel.append(grid);
  panel.append(el('p','lead',`For food and beverage, we hold our blends to the European Union's flavouring rules, among the strictest in the world, and apply them in ${d.name} and every other market. Flavourings in the EU are evaluated for safety by the European Food Safety Authority (EFSA), and only substances that pass are authorised.`));
  const dl=el('dl');const row=(t,v)=>{const w=el('div');w.append(el('dt',null,t),el('dd',null,v));dl.append(w);};
  row('Flavouring framework','Regulation (EC) No 1334/2008 sets the rules for flavourings and food ingredients with flavouring properties used in and on foods, including which source materials may be used.');
  row('Authorised substances','Every flavouring substance must appear on the EU Union list (Regulation (EU) No 872/2012, Annex I), built from EFSA safety evaluations.');
  row('Restricted constituents','Annex III of 1334/2008 bars certain substances from being added as such and caps naturally occurring ones, such as pulegone or estragole, in finished foods.');
  row('Food safety & traceability','Regulation (EC) No 178/2002, the General Food Law, sets the food safety, traceability and documentation requirements our supply chain follows.');
  row('How our blends are matched','Each recipe is reviewed substance by substance against these rules for use at up to 0.2% in the finished food or beverage. Blends listed under Eybna blends meet them and come with full food-grade documentation.');
  const w=el('div');w.append(el('dt',null,'Sources'));const ol=el('ol','srcs');[['Regulation (EC) No 1334/2008 (flavourings)','https://eur-lex.europa.eu/eli/reg/2008/1334/oj'],['Regulation (EU) No 872/2012 (Union list)','https://eur-lex.europa.eu/eli/reg_impl/2012/872/oj'],['Regulation (EC) No 178/2002 (General Food Law)','https://eur-lex.europa.eu/eli/reg/2002/178/oj'],['EFSA: Flavourings','https://www.efsa.europa.eu/en/topics/topic/flavourings']].forEach(([t,u])=>{const li=el('li');const a=el('a',null,t);a.href=u;a.target='_blank';a.rel='noopener';li.append(a);ol.append(li);});const dd=el('dd');dd.append(ol);w.append(dd);dl.append(w);
  panel.append(dl);
}
function renderRules(d){
  if(st.mode==='fnb')return renderEfsa(d);
  if(st.mode==='cosm')return renderIfra(d);
  const grid=el('div','status');
  [['vape','Vapes & concentrates'],['preroll','Pre-rolls']].forEach(([m,l])=>{const s=d[m][0];const box=el('div','st'+(st.mode===m?' on':''));box.style.setProperty('--c',C[s]);box.append(el('span','k',l),el('span','v',STATUS[s]),el('span','d',d[m][1]));grid.append(box);});
  panel.append(grid,el('p','lead',d.summary));
  const dl=el('dl');const row=(t,v,cls)=>{if(!v)return;const w=el('div',cls);w.append(el('dt',null,t),el('dd',null,v));dl.append(w);};
  if(d.watch)row('Watch',d.watch,'watch');
  row('E-cigarette & vape liquids',d.ecig);
  row('Terpene source & flavor',d.source);row('Banned additives & caps',d.additives);row('Disclosure & testing',d.disclosure);
  if(d.codes&&d.codes.length){const w=el('div');w.append(el('dt',null,'Restriction types'));const cs=el('dd','codes');d.codes.forEach(c=>{const s=el('span','code',c);s.title=D.codes[c];s.tabIndex=0;cs.append(s);});const leg=el('dd',null,d.codes.map(c=>c+': '+D.codes[c]).join('. ')+'.');leg.style.fontSize='12px';leg.style.color='var(--muted)';w.append(cs,leg);dl.append(w);}
  if(d.inherit){const w=el('div');w.append(el('dt',null,'Follows'));const b=el('button','chip',resolve(d.inherit).name);b.onclick=()=>select(d.inherit);const dd=el('dd');dd.append(b);w.append(dd);dl.append(w);}
  const lk=LINKC.filter(l=>l.kind==='shared'&&(l.a===st.sel||l.b===st.sel));
  if(lk.length){const w=el('div');w.append(el('dt',null,'Shares most of its limit table with'));const dd=el('dd','codes');lk.forEach(l=>{const o=l.a===st.sel?l.b:l.a;const b=el('button','chip',(LZ[o]||{}).name||resolve(o).name);b.onclick=()=>select(o);dd.append(b);});w.append(dd);dl.append(w);}
  if(d.sources&&d.sources.length){const w=el('div');w.append(el('dt',null,'Sources'));const ol=el('ol','srcs');d.sources.forEach(([t,u])=>{const li=el('li');const a=el('a',null,t);a.href=u;a.target='_blank';a.rel='noopener';li.append(a);ol.append(li);});const dd=el('dd');dd.append(ol);w.append(dd);dl.append(w);}
  panel.append(dl);
}
const SGROUPS={other:'Restricted substances',heavy_metal:'Metals',pesticide:'Pesticides',residual_solvent:'Solvents',mycotoxin:'Mycotoxins'};
function secFrames(z){const S=SEC[st.mode];let f=S.zones[z];
  if(!f){if(z.startsWith('us:'))f=['us'];else if(z.startsWith('ca:'))f=['ca'];else if(z.startsWith('c:')&&EU.has(z.slice(2)))f=['eu'];else f=S.frameworks.codex&&S.frameworks.codex.analytes.length?['codex']:[];}
  return f.filter(k=>S.frameworks[k]).sort((a,b)=>(b.includes('_')?1:0)-(a.includes('_')?1:0)||0);}
function fmtLim(a){if(a.basis==='prohibited')return ['Prohibited','nd'];const v=a.limit==null?'Not set':(a.limit+' '+a.unit);if(a.basis==='label_threshold')return ['Label above '+v,''];if(a.basis==='guidance')return [v+' (guidance)',''];return [v,''];}
function renderSectorLimits(d){
  const S=SEC[st.mode];const fr=secFrames(st.sel);const label=st.mode==='fnb'?'food & beverage':'cosmetics';
  if(!fr.length){panel.append(el('div','empty',`No national ${label} limits are mapped for ${d.name}. For fragrance, the IFRA Standards are the common industry reference.`));return;}
  const intro=el('p','meta');intro.style.margin='0 0 12px';intro.append(el('b',null,'Limits for '+label+': '),fr.map(k=>S.frameworks[k].name).join(' + '));panel.append(intro);
  const rows=fr.flatMap(k=>S.frameworks[k].analytes.map(a=>({...a,fw:k})));
  const counts={};rows.forEach(a=>counts[a.group]=(counts[a.group]||0)+1);
  const tools=el('div','tools');
  [['all','All',rows.length],...Object.entries(SGROUPS).filter(([g])=>counts[g]).map(([g,l])=>[g,l,counts[g]])].forEach(([g,l,n])=>{const b=el('button','grp',l);b.append(el('em',null,String(n)));b.setAttribute('aria-pressed',st.lgroup===g);b.onclick=()=>{st.lgroup=g;renderPanel();};tools.append(b);});
  const inp=el('input');inp.id='lq';inp.placeholder='Filter substance or CAS';inp.value=st.lq;inp.setAttribute('aria-label','Filter substances');tools.append(inp);panel.append(tools);
  const wrap=el('div','tbl');const t=el('table','sec');t.innerHTML='<thead><tr><th>Substance</th><th class="n">Limit</th></tr></thead>';const tb=el('tbody');t.append(tb);wrap.append(t);panel.append(wrap);
  const multi=fr.length>1;
  const fill=()=>{tb.innerHTML='';const q=norm(st.lq);
    rows.filter(a=>(st.lgroup==='all'||a.group===st.lgroup)&&(!q||norm(a.analyte).includes(q)||norm(a.cas).includes(q))).forEach(a=>{
      const tr=el('tr');const td=el('td',null,a.analyte);const sub=[a.cas,a.applies_to,multi?S.frameworks[a.fw].name:null].filter(Boolean).join(' \u00b7 ');if(sub)td.append(el('small',null,sub));
      const [v,c]=fmtLim(a);const n=el('td','n');const sp=el('span',c||null,v);n.append(sp);if(a.citation)n.append(el('small',null,a.citation));tr.append(td,n);tb.append(tr);});
    if(!tb.children.length){const tr=el('tr');const td=el('td',null,'No substances match this filter.');td.colSpan=2;tr.append(td);tb.append(tr);}};
  inp.oninput=()=>{st.lq=inp.value;fill();};fill();
  fr.forEach(k=>{const f=S.frameworks[k];if(f.rules_effective){const m=el('p','meta');m.append(el('b',null,f.name+': '),f.rules_effective);panel.append(m);}if(f.pending_changes){const m=el('p','meta');m.append(el('b',null,'Coming up: '),f.pending_changes);panel.append(m);}});
  const src=fr.flatMap(k=>S.frameworks[k].sources||[]);if(src.length){const ol=el('ol','srcs');ol.style.marginTop='10px';src.slice(0,12).forEach(([tt,u])=>{const li=el('li');const a=el('a',null,tt);a.href=u;a.target='_blank';a.rel='noopener';li.append(a);ol.append(li);});panel.append(ol);}
}
function renderLimits(d,lz,lzk){
  if(NONCAN[st.mode])return renderSectorLimits(d);
  if(!lz){panel.append(el('div','empty','Action limits are not mapped for '+d.name+' yet.'));return;}
  if(lzk!==st.sel){const w=el('p','meta');w.style.margin='0 0 10px';const own=LZ[st.sel];w.append(el('b',null,'Follows '+lz.name+' limits.'));panel.append(w);}
  if(lz.status==='no_limits'||!lz.analytes.length){panel.append(el('div','empty','No numeric action limits are published for this market.'));return;}
  const counts={};lz.analytes.forEach(a=>counts[a.group]=(counts[a.group]||0)+1);
  const tools=el('div','tools');
  [['all','All',lz.analytes.length],...Object.entries(GROUPS).filter(([g])=>counts[g]).map(([g,l])=>[g,l,counts[g]])].forEach(([g,l,n])=>{const b=el('button','grp',l);b.append(el('em',null,String(n)));b.setAttribute('aria-pressed',st.lgroup===g);b.onclick=()=>{st.lgroup=g;renderPanel();};tools.append(b);});
  const inp=el('input');inp.id='lq';inp.placeholder='Filter analyte or CAS';inp.value=st.lq;inp.setAttribute('aria-label','Filter analytes');tools.append(inp);panel.append(tools);
  const wrap=el('div','tbl');const t=el('table');t.innerHTML='<thead><tr><th>Analyte</th><th class="n">Inhalable</th><th class="n">Other</th></tr></thead>';const tb=el('tbody');t.append(tb);wrap.append(t);panel.append(wrap);
  const fill=()=>{tb.innerHTML='';const q=norm(st.lq);
    lz.analytes.filter(a=>(st.lgroup==='all'||a.group===st.lgroup)&&(!q||norm(a.analyte).includes(q)||norm(a.cas).includes(q))).forEach(a=>{
      const tr=el('tr');const td=el('td',null,a.analyte);const sub=[a.cas,GROUPS[a.group]].filter(Boolean).join(' \u00b7 ');if(sub)td.append(el('small',null,sub));
      const v=x=>{const c=el('td','n');if(a.basis==='non_detect'){c.append(el('span','nd','ND'));if(x!=null)c.append(el('small',null,'LOQ '+x+' '+a.unit));}else c.textContent=x==null?'\u2013':x+' '+(a.unit==='%'?'%':'\u00b5g/g');return c;};
      tr.append(td,v(a.inhalable_limit),v(a.other_limit));tb.append(tr);});
    if(!tb.children.length){const tr=el('tr');const td=el('td',null,'No analytes match this filter.');td.colSpan=3;tr.append(td);tb.append(tr);}};
  inp.oninput=()=>{st.lq=inp.value;fill();};fill();
  const m=el('p','meta');m.append(el('b',null,'Rule version: '),lz.rules_effective||'\u2013');panel.append(m);
  if(lz.pending_changes){const p=el('p','meta');p.append(el('b',null,'Coming up: '),lz.pending_changes);panel.append(p);}
  if(lz.sources&&lz.sources.length){const ol=el('ol','srcs');ol.style.marginTop='10px';lz.sources.forEach(([tt,u])=>{const li=el('li');const a=el('a',null,tt);a.href=u;a.target='_blank';a.rel='noopener';li.append(a);ol.append(li);});panel.append(ol);}
}
function whyEmpty(d,fl,mode){
  const box=el('div','why-box');const rs=ruleStatus(st.sel);const desc=d[st.mode]&&d[st.mode][1];const cdo=CDO.has(st.sel)||(parentOf(st.sel)&&CDO.has(parentOf(st.sel)));
  let title,body;
  if(fl==null||d.none){title='No regulated market to match';body=`${d.name} doesn't have a regulated cannabis market for ${mode} that we track, so there are no product rules to match our blends against. If you sell hemp, CBD or other legal products here, our team can review the local requirements with you.`;}
  else if(rs==='na'){title='No legal market for this product type';body=`There's no legal channel for ${mode} in ${d.name} right now, so no blends are listed. This list updates as the rules change.`;}
  else if(rs==='closed'){title='Added terpenes aren\'t allowed';body=`${d.name}'s rules don't allow added terpenes or flavors in ${mode}, so no blends are listed.`;}
  else if(cdo){title='Cannabis-derived terpenes only';body=`${d.name} only allows terpenes and flavors that come from cannabis or hemp. Our catalog blends are botanical, so none qualify as they are. Our custom team can build a cannabis-derived formulation for this market.`;}
  else{title='No catalog blend fits yet';body=`None of our catalog blends currently meet ${d.name}'s rules for ${mode}. Our custom team can formulate to these rules.`;}
  box.append(el('div','lbl',title),el('p',null,body));
  if(desc&&!(fl==null||d.none)){const r=el('p','why-rule');r.append(el('span','k','What the rules say'),el('span',null,desc));box.append(r);}
  return box;
}
function renderProducts(d,fl){
  const mode=NONCAN[st.mode]||(st.mode==='vape'?'vapes and concentrates':'pre-rolls');
  if(fl==null||!fl.length){panel.append(whyEmpty(d,fl,mode));panel.append(ctas(false));return;}
  const nc=!!NONCAN[st.mode];const ec=st.mode==='vape'&&ECIG.has(st.sel);const fnb=!nc&&!ec&&FNB.has(st.sel);const head=el('div','pintro');const l=el('div');l.append(el('div','lbl',ec?'Catalog blends for e-liquids':fnb?'Catalog blends for aroma and flavor':'Catalog blends for '+mode),el('div',null,d.name));head.append(l,el('div','pcount',String(fl.length)));panel.append(head);
  const inp=el('input','field');inp.id='pq';inp.placeholder='Search blends';inp.value=st.pq;inp.style.width='100%';inp.setAttribute('aria-label','Search blends');panel.append(inp);
  const box=el('div');panel.append(box);
  const fill=()=>{box.innerHTML='';const q=norm(st.pq);const groups=new Map();
    fl.map(c=>PBY.get(c)).filter(p=>p&&(!q||norm(p.name+p.line).includes(q))).forEach(p=>{if(!groups.has(p.line))groups.set(p.line,[]);groups.get(p.line).push(p);});
    if(!groups.size){box.append(el('p','note','No blends match this search.'));return;}
    [...groups.entries()].sort((a,b)=>b[1].length-a[1].length).forEach(([line,ps])=>{const g=el('div','line-g');const h=el('h4');h.append(el('span',null,line),el('span',null,String(ps.length)));g.append(h);const pl=el('div','pills');ps.sort((a,b)=>a.name.localeCompare(b.name)).forEach(p=>{const a=el('a','pill'+(p.code===st.prod?' hl':''),p.name);a.href=p.url||'https://eybna.com/shop';a.target='_blank';a.rel='noopener';a.title='View '+p.name+' on eybna.com';pl.append(a);});g.append(pl);box.append(g);});};
  inp.oninput=()=>{st.pq=inp.value;fill();};fill();
  if(st.mode==='fnb')panel.append(el('p','note','These blends meet EU flavouring rules (EFSA) at up to 0.2% in the finished food or beverage, made to food-grade standards with full documentation.'));
  else if(st.mode==='cosm')panel.append(el('p','note',COSMX&&COSMX.z.has(st.sel)?'Catalog blends for cosmetic and personal-care applications, supplied with full documentation. Blends containing hemp-derived CBD are not offered here for cosmetics.':'All catalog blends are available for cosmetic and personal-care applications, supplied with full documentation.'));
  else if(ec)panel.append(el('p','note','Supplied as flavourings for e-cigarette and vape liquids under local e-cigarette rules, with full documentation for product notification.'));
  else if(fnb)panel.append(el('p','note','Our blends are supplied here for aroma and flavor uses, made to food-grade standards with full documentation.'));
  else panel.append(el('p','note','Matched at a 10% dose in the finished product, using our batch testing history and formulation review. Some markets need extra documentation; our team will supply it with your order.'));
  panel.append(el('p','note',"Didn't find what you're looking for? Contact our team and we'll offer a compliant solution with a fast turnaround."));
  panel.append(ctas(true));
}
function ctas(has){const r=el('div','cta-row');const a=el('a','cta pri',has?'Request samples \u2192':'Talk to our team \u2192');a.href=D.ctaUrl||CATALOG;a.target='_blank';a.rel='noopener';const b=el('a','cta sec','Browse the catalog');b.href=CATALOG;b.target='_blank';b.rel='noopener';r.append(a);if(has){const c=el('a','cta sec','Request a custom formulation');c.href='https://eybna.com/custom-solutions';c.target='_blank';c.rel='noopener';r.append(c);}r.append(b);return r;}
function renderTimeline(){const box=root.getElementById('timeline');box.innerHTML='';const today=new Date();today.setUTCHours(12,0,0,0);
  D.dates.forEach(([d,t,k])=>{const days=Math.round((new Date(d+'T12:00:00Z')-today)/864e5);const b=el('button','tl'+(days<0?' past':days<=30?' soon':''));b.title=t;const r=el('span','row');r.append(el('span','dt',fmtDate(d)),el('span','in',days<0?'passed':days===0?'today':'in '+days+' days'));b.append(r,el('span','t',t));b.onclick=()=>select(k);box.append(b);});
  // open on the next upcoming date rather than the oldest past one
  requestAnimationFrame(()=>{const nx=box.querySelector('.tl:not(.past)');if(nx)box.scrollLeft=Math.max(0,nx.offsetLeft-box.offsetLeft-60);});}
function setMode(m){st.mode=m;try{localStorage.setItem('ecg-mode',m);}catch(e){}root.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));recolor();renderPanel();}
root.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
const ps=root.getElementById('prod');
[...PRODS].sort((a,b)=>a.name.localeCompare(b.name)).forEach(p=>{const o=el('option',null,p.name+' \u00b7 '+p.line);o.value=p.code;ps.append(o);});
ps.onchange=()=>{st.prod=ps.value;if(st.prod)st.tab='products';recolor();renderPanel();};

// search
const names=new Map();Object.keys(J).forEach(k=>names.set(J[k].name,k));Object.keys(LZ).forEach(k=>{if(![...names.values()].includes(k))names.set(LZ[k].name,k);});
subs.forEach(s=>{if(![...names.values()].includes(s.key))names.set(s.name+(s.key.startsWith('us:')?' (US)':' (Canada)'),s.key);});
countries.forEach(c=>{if(![...names.values()].includes(c.key)&&!names.has(c.name))names.set(c.name,c.key);});
// search combobox: full list from the chevron or on focus, filtered as you type
const q=root.getElementById('q'),qlist=root.getElementById('qlist'),qbtn=root.getElementById('qbtn'),qwrap=root.getElementById('qwrap');
const ALLN=[...names.keys()].sort((a,b)=>a.localeCompare(b));let qitems=[],qact=-1;
function openList(filtered){const f=filtered?norm(q.value):'';
  qitems=f?ALLN.filter(n=>norm(n).includes(f)).sort((a,b)=>(norm(b).startsWith(f)?1:0)-(norm(a).startsWith(f)?1:0)):ALLN.slice();
  qlist.innerHTML='';
  if(!qitems.length){const li=el('li','none','No matches');qlist.append(li);}
  qitems.forEach((n,i)=>{const li=el('li',names.get(n)===st.sel?'cur':null,n);li.id='qo'+i;li.setAttribute('role','option');li.onmousedown=e=>{e.preventDefault();pickQ(n);};qlist.append(li);});
  qlist.hidden=false;qwrap.dataset.open='';q.setAttribute('aria-expanded','true');
  setAct(filtered?(qitems.length?0:-1):qitems.findIndex(n=>names.get(n)===st.sel),!filtered);}
function closeList(){qlist.hidden=true;delete qwrap.dataset.open;q.setAttribute('aria-expanded','false');q.removeAttribute('aria-activedescendant');qact=-1;}
function setAct(i,center){const old=qlist.querySelector('.act');if(old)old.classList.remove('act');qact=i;if(i<0){q.removeAttribute('aria-activedescendant');return;}
  const li=root.getElementById('qo'+i);if(!li)return;li.classList.add('act');q.setAttribute('aria-activedescendant',li.id);
  if(center)qlist.scrollTop=li.offsetTop-qlist.clientHeight/2+li.offsetHeight/2;else li.scrollIntoView({block:'nearest'});}
function pickQ(n){const k=names.get(n);closeList();if(k)select(k);q.blur();}
qbtn.onmousedown=e=>e.preventDefault();
qbtn.onclick=()=>{if(!qlist.hidden){closeList();return;}q.focus();q.select();openList(false);};
q.addEventListener('focus',()=>{q.select();if(qlist.hidden)openList(false);});
q.addEventListener('input',()=>openList(true));
q.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(qlist.hidden){openList(false);return;}const d=e.key==='ArrowDown'?1:-1;setAct(Math.max(0,Math.min(qitems.length-1,qact+d)));}
  else if(e.key==='Enter'){e.preventDefault();const n=qitems[qact>=0?qact:0];if(n)pickQ(n);}
  else if(e.key==='Escape'){closeList();syncQ();q.select();}});
q.addEventListener('blur',()=>{closeList();syncQ();});
// keep the search field showing the current selection (map click, timeline, breadcrumb, search)
function syncQ(){if(!st.picked){q.value='';return;}let n=null;for(const [nm,key] of names)if(key===st.sel){n=nm;break;}q.value=n||resolve(st.sel).name||'';}

try{const t=localStorage.getItem('ecg-tab');if(t==='rules'||t==='limits'||t==='products')st.tab=t;}catch(e){}
buildSky();size();addEventListener('resize',()=>{buildSky();size();});new ResizeObserver(size).observe(canvas);
setMode(st.mode);renderTimeline();
if(st.sel==='us:06'){st.rot=[105,-33,0];setK(1.15);}else flyTo(st.sel);
requestAnimationFrame(frame);
}
function mount(host,opts){
  opts=opts||{};if(host.__eci)return host.__eci;
  var base=opts.base||DEFAULT_BASE;var libs=opts.libs||LIBS;
  if(!document.querySelector('link[data-eci-font]')){var l=document.createElement('link');l.rel='stylesheet';l.href=FONT;l.setAttribute('data-eci-font','');document.head.appendChild(l);}
  var root=host.shadowRoot||host.attachShadow({mode:'open'});
  root.innerHTML='<style>'+CSS+'</style>'+HTML;
  host.__eci=libs.reduce(function(p,u){return p.then(function(){return lib(u);});},Promise.resolve()).then(function(){return run(root,base);}).catch(function(err){var p=root.getElementById('panel');if(p)p.textContent='The map data did not load. Reload the page to try again.';console.error(err);});
  return host.__eci;
}
window.EybnaComplianceIndex={mount:mount};
})();
