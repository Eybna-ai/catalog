/* Terpene Compliance Index - Eybna. Loader for eybna.com. Data files are in the same folder. */
(function(){
var SELF=(document.currentScript&&document.currentScript.src)||'';
var DEFAULT_BASE=SELF?SELF.replace(/[^\/]*$/,''):'https://eybna-ai.github.io/catalog/compliance/';
var LIBS=['https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js','https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js'];
var FONT='https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300..700&display=swap';
var CSS="/* Layout: globe stage left, jurisdiction panel right, timeline strip below. Light theme aligned with eybna.com: white canvas, #F5F5F7 surfaces, near-black ink, Inter throughout. */\n:host{\n  display:block;width:100%;color-scheme:light;text-align:left;\n  --void:#ffffff; --deep:#f5f5f7; --glass:#ffffff; --glass-2:#f5f5f7;\n  --line:#eaeaee; --line-2:#dcdce2; --tint:rgba(5,5,55,.04); --tint-2:rgba(5,5,55,.08);\n  --ink:#050505; --ink-2:rgba(5,5,5,.7); --muted:rgba(5,5,5,.6); --faint:#85838a;\n  --accent:#050505; --accent-2:#489887; --on-accent:#ffffff; --link:#489887;\n  --open:#8fe0a8; --cond:#f4b740; --restr:#f08a5d; --closed:#e8688e; --unk:#9a93c2; --na:#2f2a4a;\n  --shadow:0 10px 36px rgba(0,0,0,.08);\n  --display:\"Inter\",Helvetica,Arial,sans-serif;\n  --sans:\"Inter\",\"Helvetica Neue\",Helvetica,Arial,sans-serif;\n  --mono:\"Inter\",\"Helvetica Neue\",Helvetica,Arial,sans-serif;\n}\n*{box-sizing:border-box}\n#sky{display:none}\n.app{position:relative;z-index:1;max-width:1440px;margin:0 auto;padding-inline:16px;padding-block:28px 40px;display:flex;flex-direction:column;gap:20px;min-height:100%}\nheader{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:18px 18px;padding-bottom:4px}\n.brand{grid-column:1/-1;min-width:0}\nheader .ctrls{grid-column:1;grid-row:2}\nheader .seg{grid-column:2;grid-row:2;justify-self:end}\n.brand .eyebrow{font:500 12px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--ink)}\n.brand h1{font:500 clamp(30px,3.6vw,44px)/1.08 var(--display);margin:10px 0 8px;letter-spacing:-.022em;text-wrap:balance}\n.brand h1 span{color:var(--faint)}\n.brand p{margin:0;font:400 14px/1.4 var(--sans);color:var(--muted)}\n.seg{display:inline-flex;flex-wrap:wrap;gap:6px}\n.seg button{font:500 13px var(--sans);border:0;box-shadow:inset 0 0 0 1px var(--line);background:#fff;color:var(--ink);padding:8px 14px;border-radius:8px;cursor:pointer}\n.seg button:hover{background:var(--tint)}\n.seg button[aria-pressed=\"true\"]{background:var(--ink);color:#fff;box-shadow:none}\n.field{font:400 14px var(--sans);padding:8px 12px;border:0;box-shadow:inset 0 0 0 1px var(--line-2);border-radius:8px;background:#fff;color:var(--ink)}\n.field::placeholder{color:var(--faint)}\n#prod{max-width:260px;-webkit-appearance:none;appearance:none;padding-right:38px;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%23050505' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") no-repeat right 13px center;cursor:pointer}\n.combo{position:relative;width:260px;max-width:100%}\n.combo #q{width:100%;padding-right:40px}\n.combo-btn{position:absolute;right:5px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:0;border-radius:6px;background:transparent url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%23050505' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") no-repeat center;cursor:pointer}\n.combo-btn:hover{background-color:var(--tint)}\n.combo[data-open] .combo-btn{transform:translateY(-50%) rotate(180deg)}\n.combo-list{position:absolute;z-index:30;left:0;right:0;top:calc(100% + 6px);max-height:340px;overflow:auto;margin:0;padding:4px;list-style:none;background:#fff;border-radius:10px;box-shadow:var(--shadow),inset 0 0 0 1px var(--line)}\n.combo-list li{padding:7px 10px;border-radius:6px;font-size:14px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.combo-list li:hover,.combo-list li.act{background:var(--tint-2)}\n.combo-list li.cur{font-weight:600}\n.combo-list li.none{color:var(--muted);cursor:default;background:none}\nbutton:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid var(--ink);outline-offset:2px}\n.main{display:grid;grid-template-columns:minmax(0,1fr) 420px;gap:16px;flex:1}\n.stage{position:relative;height:clamp(460px,calc(100vh - 290px),780px);border-radius:20px;overflow:hidden;background:radial-gradient(90% 80% at 50% 45%,#8e8e9c 0%,#777786 55%,#5f5f6e 100%)}\n#globe{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none}\n#globe:active{cursor:grabbing}\n.hint{position:absolute;left:16px;top:16px;font:500 12px var(--sans);color:rgba(255,255,255,.78)}\n.zoom{position:absolute;right:14px;top:14px;display:flex;flex-direction:column;gap:6px}\n.zoom button{width:36px;height:36px;border-radius:8px;border:0;box-shadow:inset 0 0 0 1px var(--line);background:#fff;color:var(--ink);font:500 17px var(--sans);cursor:pointer}\n.zoom button:hover{background:#fafafb}\n.legend{position:absolute;left:14px;right:14px;bottom:14px;display:flex;flex-wrap:nowrap;gap:5px;align-items:center}\n.chip{display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;font:500 11px var(--sans);padding:5px 10px;border-radius:999px;border:0;box-shadow:inset 0 0 0 1px var(--line);background:#fff;color:var(--ink);cursor:pointer}\n.chip i{width:8px;height:8px;border-radius:50%;display:inline-block}\n.chip em{font:400 10.5px var(--sans);font-style:normal;color:var(--muted);font-variant-numeric:tabular-nums}\n.chip[aria-pressed=\"true\"]{box-shadow:inset 0 0 0 1.5px var(--ink)}\n.links-key{display:inline-flex;flex:none;white-space:nowrap;gap:12px;align-items:center;font:500 11px var(--sans);color:var(--muted);margin-left:auto;padding:5px 11px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px var(--line)}\n.links-key b{display:inline-block;width:18px;height:2px;border-radius:2px;vertical-align:middle;margin-right:6px}\n.tip{position:absolute;pointer-events:none;background:#fff;box-shadow:var(--shadow),inset 0 0 0 1px var(--line);color:var(--ink);font:500 12px var(--sans);padding:7px 11px;border-radius:8px;white-space:nowrap;transform:translate(14px,-50%)}\n.tip small{font:400 11px var(--sans);color:var(--muted);margin-left:8px}\naside{display:flex;flex-direction:column;gap:14px;min-width:0}\n.card{background:#fff;border-radius:20px;padding:24px;box-shadow:var(--shadow),inset 0 0 0 1px var(--line);min-width:0}\n.panel{overflow:auto;height:clamp(460px,calc(100vh - 290px),780px)}\n.crumb{font:500 12px var(--sans);letter-spacing:.06em;color:var(--muted);text-transform:uppercase}\n.crumb button{font:inherit;color:var(--ink);background:none;border:0;padding:0;cursor:pointer;text-transform:uppercase;letter-spacing:inherit;text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--line-2)}\n.panel h2{font:500 32px/1.15 var(--display);letter-spacing:-.02em;margin:8px 0 16px;text-wrap:balance}\n.tabs{display:flex;gap:2px;border-bottom:1px solid var(--line);margin:0 0 18px}\n.tabs button{font:500 14px var(--sans);background:none;border:0;border-bottom:2px solid transparent;color:var(--muted);padding:8px 10px;cursor:pointer;margin-bottom:-1px}\n.tabs button[aria-selected=\"true\"]{color:var(--ink);border-bottom-color:var(--ink)}\n.tabs button em{font:400 11px var(--sans);font-style:normal;color:var(--faint);margin-left:5px;background:var(--tint);padding:1px 6px;border-radius:999px}\n.status{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px}\n.st{border-radius:16px;padding:12px 13px;display:flex;flex-direction:column;gap:5px;background:var(--deep);position:relative;overflow:hidden}\n.st::before{content:\"\";position:absolute;inset:0 0 auto 0;height:3px;background:var(--c)}\n.st.on{background:#fff;box-shadow:inset 0 0 0 1px var(--line-2)}\n.k,.lbl{font:500 11px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}\n.st .v{font-weight:600;font-size:14px;color:var(--ink);display:flex;align-items:center;gap:7px}\n.st .v::before{content:\"\";width:8px;height:8px;border-radius:50%;background:var(--c);flex:none}\n.st .d{font-size:13px;color:var(--muted);line-height:1.4}\n.lead{font-size:15px;margin:0 0 18px;color:var(--ink)}\ndl{margin:0;display:flex;flex-direction:column;gap:14px}\ndt{font:500 11px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:3px}\ndd{margin:0;font-size:14px;color:var(--ink-2)}\n.watch{background:var(--deep);border-radius:12px;padding:12px 14px}\n.watch dt{color:var(--ink)}\n.codes{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}\n.code{font:500 12px var(--sans);background:var(--tint);border-radius:999px;padding:3px 9px;cursor:help;color:var(--ink)}\n.srcs{margin:0;padding-left:18px;font-size:13px}\na{color:var(--link);text-decoration-thickness:1px;text-underline-offset:2px}\n.empty{color:var(--muted);font-size:14px;background:var(--deep);border-radius:12px;padding:14px}\n.foot{font:400 12px var(--sans);color:var(--faint);margin-top:18px;padding-top:12px;border-top:1px solid var(--line)}\n/* limits table */\n.tools{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;align-items:center}\n.tools input{flex:1 1 140px;min-width:0;font:400 13px var(--sans);padding:7px 10px;border:0;box-shadow:inset 0 0 0 1px var(--line-2);border-radius:8px;background:#fff;color:var(--ink)}\n.grp{font:500 12px var(--sans);padding:5px 11px;border-radius:999px;border:0;background:var(--tint);color:var(--ink);cursor:pointer}\n.grp[aria-pressed=\"true\"]{background:var(--ink);color:#fff}\n.grp em{font:400 10px var(--sans);font-style:normal;opacity:.65;margin-left:3px}\n.tbl{overflow-x:auto;border-radius:12px;box-shadow:inset 0 0 0 1px var(--line)}\ntable{border-collapse:collapse;width:100%;font-size:13px}\nth{font:500 10.5px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);text-align:left;padding:9px 8px;background:var(--deep);position:sticky;top:0;white-space:nowrap}\nth.n{text-align:right}\ntd{padding:8px;border-top:1px solid var(--line);vertical-align:top;color:var(--ink)}\ntd.n{font:500 12.5px var(--sans);font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap;color:var(--ink)}\ntd small{display:block;color:var(--faint);font-size:11.5px;line-height:1.3}\n.nd{font:600 11px var(--sans);color:#c23a62}\ntable.sec td.n{white-space:normal;width:38%;min-width:120px}\ntable.sec td.n small{word-break:break-word}\n.meta{font-size:12.5px;color:var(--muted);margin:10px 0 0}\n.meta b{color:var(--ink);font-weight:500}\n/* products */\n.pintro{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:12px}\n.pcount{font:500 44px/1 var(--display);letter-spacing:-.03em;color:var(--ink);font-variant-numeric:tabular-nums}\n.line-g{margin-top:16px}\n.line-g h4{margin:0 0 8px;font:500 11px var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);display:flex;justify-content:space-between}\n.pills{display:flex;flex-wrap:wrap;gap:6px}\n.pill{font:500 13px var(--sans);padding:6px 12px;border-radius:999px;background:var(--tint);color:var(--ink)}\n.pill{text-decoration:none;transition:background .15s,color .15s}\na.pill:hover,a.pill:focus-visible{background:var(--tint-2);color:var(--ink);outline:none}\n.pill.hl{background:var(--ink);color:#fff}\n.cta-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}\n.cta{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:8px;text-decoration:none;font:500 14px var(--sans)}\n.cta.pri{background:var(--ink);color:#fff}\n.cta.pri:hover{background:#26252b}\n.cta.sec{background:var(--tint-2);color:var(--ink)}\n.cta.sec:hover{background:rgba(5,5,55,.12)}\n.note{font-size:13px;color:var(--muted);margin:14px 0 0}\n.why-box{border-radius:16px;padding:16px;background:var(--deep)}\n.why-box .lbl{color:var(--ink)}\n.why-box p{margin:8px 0 0;font-size:14.5px;color:var(--ink-2)}\n.why-rule{display:flex;flex-direction:column;gap:3px;padding-top:10px;border-top:1px solid var(--line-2)}\n.why-rule span:last-child{font-size:13.5px;color:var(--muted)}\n/* timeline: sticky strip pinned to the bottom of the viewport */\n.tlbar{position:sticky;bottom:0;z-index:5;margin-inline:-16px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(255,255,255,.94);backdrop-filter:saturate(1.4) blur(8px);-webkit-backdrop-filter:saturate(1.4) blur(8px);box-shadow:0 -1px 0 var(--line),0 -8px 24px rgba(5,5,55,.05);display:flex;align-items:center;gap:14px}\n.timeline{display:flex;gap:8px;overflow-x:auto;padding:2px;flex:1;min-width:0;scrollbar-width:thin}\n.tl{flex:0 0 auto;display:flex;flex-direction:column;gap:2px;padding:7px 12px;border-radius:12px;border:0;box-shadow:inset 0 0 0 1px var(--line);background:#fff;cursor:pointer;color:var(--ink);font:inherit;text-align:left;width:250px;transition:background .15s}\n.tl:hover{background:var(--deep)}\n.tl .row{display:flex;justify-content:space-between;gap:8px;align-items:baseline}\n.tl .dt{font:600 11.5px var(--sans);color:var(--ink)}\n.tl .t{font-size:12.5px;line-height:1.3;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.tl .in{font:500 10.5px var(--sans);color:var(--faint);white-space:nowrap}\n.tl.soon .in{color:#fff;background:var(--ink);padding:1px 7px;border-radius:999px}\n.tl.past{opacity:.5}\n.tl-h{flex:none;font:500 11px/1.3 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--ink);margin:0;width:84px}\n@container (max-width:1320px){.legend{flex-wrap:wrap}.links-key{margin-left:0}}\n@container (max-width:1000px){\n  .hint{display:none}\n  header{grid-template-columns:1fr}\n  header .ctrls,header .seg{grid-column:1;justify-self:stretch}\n  header .seg{grid-row:2}\n  header .ctrls{grid-row:3}\n  .main{grid-template-columns:1fr}\n  .stage{height:62vh;max-height:620px;min-height:380px}\n  .panel{height:auto;max-height:none;min-height:0}\n  .tl-h{display:none}\n  .tl{width:220px}\n  #prod,.combo{width:100%;max-width:none}\n  .ctrls{flex:1 1 100%;display:flex;flex-wrap:wrap;gap:8px}\n  .ctrls>*{flex:1 1 180px}\n  .links-key{display:none}\n}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n/* ---- Eybna concept 2. One night scene, as in the Eybna hero images: a globe of light points floats in violet light; the controls and the market panel are dark glass. Tokens from eybna.com. ---- */\n:host{\n  color-scheme:dark;\n  --void:#09090c;--deep:rgba(255,255,255,.06);--line:rgba(255,255,255,.1);--line-2:rgba(255,255,255,.18);--tint:rgba(255,255,255,.07);--tint-2:rgba(255,255,255,.12);\n  --ink:#ffffff;--ink-2:rgba(255,255,255,.8);--muted:rgba(255,255,255,.62);--faint:rgba(255,255,255,.42);\n  --paper:#ffffff;--on-paper:#050505;--night-2:#17171d;--night-3:#1c1a2b;--teal:#489887;--mint:#5cddc4;\n  --accent:#c58bff;--accent-2:#5cddc4;--link:#5cddc4;\n  --open:#5cddc4;--cond:#f5a35c;--restr:#f0625f;--closed:#e052c8;--unk:#8f8ba6;--na:#4a4660;\n  --glass:rgba(255,255,255,.07);--glass-2:rgba(16,14,28,.58);\n  --ease:cubic-bezier(.44,0,.56,1);--spring:cubic-bezier(.3,1.25,.4,1);\n  --display:\"Inter Display\",\"Inter\",Helvetica,Arial,sans-serif;\n}\n:host{background:radial-gradient(70% 46% at 50% -6%,rgba(86,44,214,.38),rgba(86,44,214,0) 70%),var(--void);color:var(--ink)}\n.app{padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:20px 56px;gap:26px}\nheader{grid-template-columns:minmax(0,1fr);justify-items:center;text-align:center;gap:22px;padding-block:44px 4px}\nheader .seg{grid-column:1;grid-row:2;justify-self:center;justify-content:center}\nheader .ctrls{grid-column:1;grid-row:3;justify-content:center}\n.brand .eyebrow{color:var(--muted)}\n.brand h1{font:500 clamp(40px,6.2vw,84px)/1.02 var(--display);letter-spacing:-.03em;margin:16px 0 16px}\n.brand h1 span{color:inherit}\n.brand h1 .w{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.08em}\n.brand h1 .w>span{display:inline-block;animation:word 1s var(--ease) both}\n.brand h1 .w:nth-child(2)>span{animation-delay:.09s}.brand h1 .w:nth-child(3)>span{animation-delay:.18s}\n.brand p{font-size:16px;color:var(--muted)}\n.seg{position:relative;padding:4px;gap:2px;border-radius:12px;background:var(--glass);box-shadow:inset 0 0 0 1px var(--line);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}\n.seg .thumb{position:absolute;left:0;top:0;border-radius:8px;background:var(--paper);transition:transform .5s var(--spring),width .5s var(--spring),height .3s var(--ease)}\n.seg button{position:relative;background:none;box-shadow:none;color:var(--muted);padding:9px 16px;font-size:14px;transition:color .3s var(--ease)}\n.seg button:hover{background:none;color:var(--ink)}\n.seg button[aria-pressed=\"true\"]{background:none;color:var(--on-paper)}\n.field{background:var(--glass);box-shadow:inset 0 0 0 1px var(--line);padding:10px 14px;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);transition:box-shadow .3s var(--ease)}\n.field:hover,.field:focus{box-shadow:inset 0 0 0 1px var(--line-2)}\n#prod{background:var(--glass) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") no-repeat right 13px center}\n.combo-btn{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%23ffffff' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")}\n.combo-list{background:var(--night-2);box-shadow:0 24px 60px rgba(0,0,0,.6),inset 0 0 0 1px var(--line)}\n.stage{background:none;border-radius:0;overflow:visible}\n.aurora{position:absolute;inset:-14% -10%;pointer-events:none;filter:blur(90px);opacity:.8}\n.aurora i{position:absolute;border-radius:50%;aspect-ratio:1}\n.aurora i:nth-child(1){width:48%;left:6%;top:4%;background:#4a22c9;animation:drift-a 24s ease-in-out infinite alternate}\n.aurora i:nth-child(2){width:36%;right:4%;top:30%;background:#a8268c;opacity:.7;animation:drift-b 30s ease-in-out infinite alternate}\n.aurora i:nth-child(3){width:38%;left:34%;bottom:-6%;background:#147a72;opacity:.55;animation:drift-c 27s ease-in-out infinite alternate}\n#globe{-webkit-mask-image:linear-gradient(to bottom,transparent,#000 8%,#000 92%,transparent),linear-gradient(to right,transparent,#000 6%,#000 94%,transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(to bottom,transparent,#000 8%,#000 92%,transparent),linear-gradient(to right,transparent,#000 6%,#000 94%,transparent);mask-composite:intersect;animation:globe-in 1.6s var(--ease) both}\n.hint{color:var(--faint)}\n.zoom button,.legend .chip,.links-key{background:var(--glass);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);transition:background .3s var(--ease),box-shadow .3s var(--ease)}\n.zoom button:hover,.legend .chip:hover{background:var(--tint-2)}\n.legend .chip em,.links-key{color:var(--muted)}\n.legend .chip i{box-shadow:0 0 10px currentColor}\n.legend .chip[aria-pressed=\"true\"]{box-shadow:inset 0 0 0 1.5px var(--ink)}\n.tip{background:rgba(16,14,28,.86);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line-2),0 12px 30px rgba(0,0,0,.5);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}\n.tip small{color:var(--muted)}\n.card{background:var(--glass-2);box-shadow:inset 0 0 0 1px var(--line),0 30px 80px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(30px) saturate(1.3);backdrop-filter:blur(30px) saturate(1.3)}\n.panel{scrollbar-width:thin;scrollbar-color:var(--line-2) transparent}\n.panel h2{font-size:38px;letter-spacing:-.025em}\n.panel .chip{background:var(--tint);color:var(--ink);box-shadow:none;transition:background .3s var(--ease)}\n.panel .chip:hover{background:var(--tint-2)}\n.tabs button{transition:color .3s var(--ease),border-color .3s var(--ease)}\n.st{border-radius:12px;padding:14px}\n.st::before{display:none}\n.st.on{background:var(--tint-2);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5)}\n.st .v::before{box-shadow:0 0 10px var(--c)}\n.tools input{background:var(--glass);color:var(--ink)}\n.grp[aria-pressed=\"true\"]{background:var(--paper);color:var(--on-paper)}\nth{background:var(--night-3)}\n.nd{color:var(--restr)}\n.pill{transition:background .3s var(--ease),color .3s var(--ease)}\n.pill.hl{background:var(--paper);color:var(--on-paper)}\n.cta{transition:background .3s var(--ease),transform .3s var(--ease)}\n.cta:hover{transform:translateY(-1px)}\n.cta.pri{background:var(--paper);color:var(--on-paper)}\n.cta.pri:hover{background:#e8e8ec}\n.cta.sec:hover{background:rgba(255,255,255,.18)}\n.tlbar{position:static;margin-inline:0;padding:0;background:none;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}\n.timeline{scrollbar-width:none}\n.tl{background:var(--glass);box-shadow:inset 0 0 0 1px var(--line);padding:11px 14px;transition:background .3s var(--ease),transform .3s var(--ease),box-shadow .3s var(--ease)}\n.tl:hover{background:var(--tint-2);box-shadow:inset 0 0 0 1px var(--line-2);transform:translateY(-3px)}\n.tl.soon .in{background:var(--mint);color:var(--on-paper)}\n.tl-h{color:var(--muted)}\n@keyframes rise{from{opacity:0;transform:translateY(16px)}}\n@keyframes word{from{transform:translateY(110%)}}\n@keyframes globe-in{from{opacity:0;transform:scale(.86)}}\n@keyframes drift-a{to{transform:translate(14%,10%) scale(1.15)}}\n@keyframes drift-b{to{transform:translate(-18%,-12%) scale(.85)}}\n@keyframes drift-c{to{transform:translate(-12%,-16%) scale(1.2)}}\n.brand .eyebrow,.brand p,header .seg,header .ctrls{animation:rise .8s var(--ease) both}\n.brand p{animation-delay:.3s}header .seg{animation-delay:.4s}header .ctrls{animation-delay:.48s}\naside{animation:rise .9s var(--ease) .6s both}\n.legend,.zoom,.hint{animation:rise .8s var(--ease) .9s both}\n.panel>*{animation:rise .45s var(--ease) both}\n.panel>*:nth-child(2){animation-delay:.04s}.panel>*:nth-child(3){animation-delay:.08s}.panel>*:nth-child(4){animation-delay:.12s}.panel>*:nth-child(5){animation-delay:.16s}.panel>*:nth-child(n+6){animation-delay:.2s}\n.panel dl>div,.line-g{animation:rise .45s var(--ease) both}\n.panel dl>div:nth-child(1),.line-g:nth-child(1){animation-delay:.2s}.panel dl>div:nth-child(2),.line-g:nth-child(2){animation-delay:.25s}.panel dl>div:nth-child(3),.line-g:nth-child(3){animation-delay:.3s}.panel dl>div:nth-child(n+4),.line-g:nth-child(n+4){animation-delay:.35s}\n.tl{animation:rise .6s var(--ease) both}\n.tl:nth-child(1){animation-delay:.8s}.tl:nth-child(2){animation-delay:.86s}.tl:nth-child(3){animation-delay:.92s}.tl:nth-child(4){animation-delay:.98s}.tl:nth-child(5){animation-delay:1.04s}.tl:nth-child(n+6){animation-delay:1.1s}\n@container (min-width:1001px){.stage,.panel{height:clamp(480px,calc(100vh - 380px),800px)}}\n@container (max-width:1000px){header{justify-items:stretch;padding-block:22px 0}header .seg{justify-self:center}.aurora{filter:blur(60px);inset:-8% 0}.stage{overflow:hidden}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n\n/* ---- v3: precision pass. Eybna type scale (Inter Display), 8px rhythm, hairlines, one moving part at a time. ---- */\n:host{--spring:cubic-bezier(.3,1.2,.4,1);--out:cubic-bezier(.16,1,.3,1);--panel:rgba(14,12,24,.8)}\n:host{font:400 16px/1.5 var(--sans);letter-spacing:-.003em;container-type:inline-size}\n.app{gap:32px;padding-block:24px 72px}\nheader{gap:24px;padding-block:56px 8px}\n.brand .eyebrow{font:500 12px/1.4 var(--sans);letter-spacing:.06em}\n.brand h1{font:400 clamp(40px,6vw,80px)/1 var(--display);letter-spacing:-.01em;margin:20px 0 20px}\n.brand p{font:400 14px/1.5 var(--sans);color:var(--muted);font-variant-numeric:tabular-nums}\n.seg,.field{-webkit-backdrop-filter:none;backdrop-filter:none}\n.seg{padding:4px;border-radius:12px}\n.seg button{font:500 14px/1 var(--sans);padding:10px 16px;border-radius:8px}\n.seg button:active,.cta:active,.zoom button:active,.tl:active,.legend .chip:active{transform:scale(.97)}\n.field{font:400 14px/1.2 var(--sans);height:40px;padding:0 14px;border-radius:8px}\n#prod{padding-right:38px}\nbutton:focus-visible,input:focus-visible,select:focus-visible,a:focus-visible{outline:2px solid var(--mint);outline-offset:2px}\nheader{position:relative;z-index:20}\n.combo-list{z-index:40;text-align:left;background:#17171d;border-radius:12px;padding:6px;box-shadow:0 24px 60px rgba(0,0,0,.7),inset 0 0 0 1px var(--line-2);scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.24) transparent}\n.combo-list li{font:400 14px/1.3 var(--sans);padding:9px 10px;border-radius:8px;color:var(--ink-2);transition:background .2s var(--ease),color .2s var(--ease)}\n.combo-list li:hover,.combo-list li.act{background:rgba(255,255,255,.1);color:var(--ink)}\n.combo-list li.cur{color:var(--ink);font-weight:500}\n.main{gap:24px;grid-template-columns:minmax(0,1fr) 440px}\n.aurora{filter:none;opacity:1;inset:-18% -12%}\n.aurora i{will-change:transform}\n.aurora i:nth-child(1){width:74%;left:-6%;top:-10%;background:radial-gradient(closest-side,rgba(78,38,214,.62),rgba(78,38,214,0));opacity:1}\n.aurora i:nth-child(2){width:58%;right:-8%;top:18%;background:radial-gradient(closest-side,rgba(176,40,146,.42),rgba(176,40,146,0));opacity:1}\n.aurora i:nth-child(3){width:60%;left:26%;bottom:-22%;background:radial-gradient(closest-side,rgba(22,134,126,.4),rgba(22,134,126,0));opacity:1}\n.hint{left:50%;top:auto;bottom:64px;transform:translateX(-50%);padding:7px 12px;border-radius:999px;background:var(--glass);box-shadow:inset 0 0 0 1px var(--line);color:var(--muted);white-space:nowrap;transition:opacity .6s var(--ease)}\n.hint.gone{opacity:0}\n.zoom{gap:0;border-radius:12px;overflow:hidden;background:var(--glass);box-shadow:inset 0 0 0 1px var(--line);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}\n.zoom button{width:40px;height:40px;border-radius:0;background:none;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;transition:background .3s var(--ease),transform .2s var(--ease)}\n.zoom button+button{box-shadow:inset 0 1px 0 var(--line)}\n.legend{gap:6px}\n.legend .chip,.links-key{font:500 12px/1 var(--sans);padding:7px 11px;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:background .3s var(--ease),box-shadow .3s var(--ease),transform .2s var(--ease)}\n.legend .chip em{font-size:11px;font-variant-numeric:tabular-nums}\n.tip{font:500 12px/1 var(--sans);padding:9px 12px;border-radius:10px;transition:left .1s linear,top .1s linear}\n.callout{position:absolute;left:0;top:0;pointer-events:none;will-change:transform,opacity}\n.callout>span{position:absolute;left:18px;bottom:18px;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;font:500 12px/1 var(--sans);padding:8px 11px;border-radius:10px;color:var(--ink);background:rgba(16,14,28,.78);box-shadow:inset 0 0 0 1px var(--line-2),0 10px 30px rgba(0,0,0,.45);animation:pop .5s var(--spring) both}\n.callout>span::before{content:\"\";position:absolute;left:-15px;bottom:-15px;width:20px;height:1px;background:var(--line-2);transform:rotate(-45deg);transform-origin:left center}\n.callout i{width:7px;height:7px;border-radius:50%;box-shadow:0 0 10px currentColor;background:currentColor}\n.callout small{font:400 11px/1 var(--sans);color:var(--muted)}\naside{position:relative}\naside::after{content:\"\";position:absolute;inset:0;border-radius:20px;pointer-events:none;background:radial-gradient(460px circle at var(--mx,50%) var(--my,-30%),rgba(255,255,255,.075),rgba(255,255,255,0) 62%);opacity:0;transition:opacity .5s var(--ease)}\naside:hover::after{opacity:1}\n.card{background:var(--panel);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 0 0 1px var(--line),0 40px 100px rgba(0,0,0,.5)}\n.panel{padding:24px}\n.phead{position:sticky;top:-24px;z-index:3;margin:-24px -24px 20px;padding:24px 24px 0;background:linear-gradient(rgba(14,12,24,.96) 82%,rgba(14,12,24,0))}\n.crumb{font:500 12px/1.4 var(--sans)}\n.panel h2{font:500 40px/1.15 var(--display);letter-spacing:-.02em;margin:10px 0 18px}\n.tabs{position:relative;margin:0;gap:4px}\n.tabs button{font:500 14px/1.2 var(--sans);padding:10px 10px 12px;border-bottom-color:transparent!important}\n.tabs .ink{position:absolute;left:0;bottom:-1px;height:2px;width:0;border-radius:2px;background:var(--ink);transition:transform .5s var(--spring),width .5s var(--spring)}\n.status{gap:8px;margin-bottom:20px}\n.k,.lbl,dt{font:500 12px/1.4 var(--sans);letter-spacing:.06em}\n.st .v{font:500 16px/1.25 var(--sans)}\n.st .d{font:400 14px/1.5 var(--sans)}\n.lead{font:400 16px/1.5 var(--sans);margin-bottom:20px}\ndl{gap:18px}\ndd{font:400 14px/1.5 var(--sans)}\n.pcount{font:500 56px/1 var(--display);letter-spacing:-.03em}\n.pill{font:500 13px/1 var(--sans);padding:8px 12px}\na.pill:hover{transform:translateY(-1px)}\n.cta{height:40px;padding:0 16px;font:500 14px/1 var(--sans)}\n.foot{font:400 12px/1.5 var(--sans);margin-top:24px;padding-top:16px}\n.tlbar{gap:20px;align-items:flex-start}\n.tl-h{font:500 12px/1.4 var(--sans);letter-spacing:.06em;padding-top:26px;width:92px}\n.timeline{gap:8px;padding:16px 2px 6px;-webkit-mask-image:linear-gradient(to right,#000 92%,transparent);mask-image:linear-gradient(to right,#000 92%,transparent)}\n.tl{position:relative;width:264px;padding:12px 14px;gap:4px;border-radius:12px;background-color:var(--glass);background-image:radial-gradient(180px circle at var(--mx,-200px) var(--my,-200px),rgba(255,255,255,.1),rgba(255,255,255,0) 70%)}\n.tl::before{content:\"\";position:absolute;left:-8px;right:0;top:-10px;height:1px;background:var(--line)}\n.tl::after{content:\"\";position:absolute;left:14px;top:-13px;width:7px;height:7px;border-radius:50%;background:var(--ink);box-shadow:0 0 0 3px var(--void)}\n.tl.past::after{background:var(--faint)}\n.tl.soon::after{background:var(--mint);box-shadow:0 0 0 3px var(--void),0 0 12px var(--mint)}\n.tl .dt{font:500 12px/1.3 var(--sans);font-variant-numeric:tabular-nums}\n.tl .t{font:400 13px/1.4 var(--sans)}\n.tl .in{font:500 11px/1.3 var(--sans);font-variant-numeric:tabular-nums}\n.tl.soon .in{padding:2px 7px}\n@keyframes pop{from{opacity:0;transform:translateY(6px) scale(.92)}}\n.combo #prod{width:100%;max-width:none;background:var(--glass);padding-right:40px}\n#plist{min-width:320px;max-width:calc(100cqi - 32px)}\n.combo-list li{display:flex;justify-content:space-between;align-items:baseline;gap:16px}\n.combo-list li small{flex:none;font:400 12px/1.3 var(--sans);color:var(--faint)}\n.brand h1{font-size:clamp(40px,6cqi,80px)}\n@container (min-width:1001px){.stage,.panel{height:clamp(500px,calc(100vh - 400px),820px)}}\n@container (max-width:1000px){#globe{touch-action:pan-y}.main{grid-template-columns:minmax(0,1fr)}.hint{display:none}.aurora{inset:-8% 0}.tl-h{display:none}.panel h2{font-size:32px}header{padding-block:28px 0}.stage{height:auto;min-height:0;max-height:none;aspect-ratio:1/1;overflow:hidden}.panel{height:auto}#plist{min-width:0}}\n@container (max-width:700px){.app{gap:20px;padding-block:8px 48px}header{gap:18px}.brand h1{font-size:clamp(38px,12cqi,56px);margin:14px 0 14px}.seg{display:grid;grid-template-columns:1fr 1fr;width:100%}.seg button{padding:11px 8px}.ctrls{gap:8px}.ctrls>*{flex:1 1 100%}.combo{width:100%}.stage{aspect-ratio:1/1.24}#globe{height:calc(100% - 84px)}.legend{flex-wrap:wrap;justify-content:center;gap:6px;left:0;right:0;bottom:6px}.zoom{right:4px;top:4px}.panel{padding:20px}.phead{top:-20px;margin:-20px -20px 18px;padding:20px 20px 0}.panel h2{font-size:30px}.status{grid-template-columns:1fr}.timeline{-webkit-mask-image:none;mask-image:none}.tl{width:240px}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n.aurora{display:none}\n";
var HTML="<canvas id=\"sky\" aria-hidden=\"true\"></canvas>\n<div class=\"app\">\n  <header>\n    <div class=\"brand\">\n      <div class=\"eyebrow\">Eybna \u00b7 Regulatory atlas</div>\n      <h1><span class=\"w\"><span>Terpene</span></span> <span class=\"w\"><span>Compliance</span></span> <span class=\"w\"><span>Index</span></span></h1>\n      <p id=\"asof\">Terpene and flavor rules for cannabis products, mapped worldwide</p>\n    </div>\n    <div class=\"seg\" role=\"group\" aria-label=\"Product type\">\n      <button data-mode=\"vape\" aria-pressed=\"true\">Vapes &amp; concentrates</button>\n      <button data-mode=\"preroll\" aria-pressed=\"false\">Pre-rolls</button>\n      <button data-mode=\"fnb\" aria-pressed=\"false\">Food &amp; beverage</button>\n      <button data-mode=\"cosm\" aria-pressed=\"false\">Cosmetics</button>\n    </div>\n    <div class=\"ctrls\" style=\"display:flex;gap:8px;flex-wrap:wrap\">\n      <div class=\"combo\" id=\"pwrap\"><input id=\"prod\" class=\"field\" role=\"combobox\" aria-expanded=\"false\" aria-controls=\"plist\" aria-autocomplete=\"list\" placeholder=\"Highlight a blend\u2026\" aria-label=\"Highlight where an Eybna blend fits\" autocomplete=\"off\"><button type=\"button\" class=\"combo-btn\" id=\"pbtn\" tabindex=\"-1\" aria-label=\"Show all blends\"></button><ul class=\"combo-list\" id=\"plist\" role=\"listbox\" aria-label=\"Eybna blends\" hidden></ul></div>\n      <div class=\"combo\" id=\"qwrap\"><input id=\"q\" class=\"field\" role=\"combobox\" aria-expanded=\"false\" aria-controls=\"qlist\" aria-autocomplete=\"list\" placeholder=\"Find a state or country\" aria-label=\"Find a state or country\" autocomplete=\"off\"><button type=\"button\" class=\"combo-btn\" id=\"qbtn\" tabindex=\"-1\" aria-label=\"Show all states and countries\"></button><ul class=\"combo-list\" id=\"qlist\" role=\"listbox\" aria-label=\"States and countries\" hidden></ul></div>\n    </div>\n  </header>\n\n  <div class=\"main\">\n    <section class=\"stage\" aria-label=\"Globe\">\n      <div class=\"aurora\" aria-hidden=\"true\"><i></i><i></i><i></i></div>\n      <canvas id=\"globe\" aria-label=\"Interactive globe. Drag to rotate, pinch to zoom, click a state or country.\"></canvas>\n      <div class=\"hint\">Drag to turn \u00b7 pinch to zoom \u00b7 click a market</div>\n      <div class=\"zoom\">\n        <button id=\"zin\" aria-label=\"Zoom in\">+</button>\n        <button id=\"zout\" aria-label=\"Zoom out\">&minus;</button>\n        <button id=\"zreset\" aria-label=\"Reset view\" style=\"font-size:13px\">&#8634;</button>\n      </div>\n      <div class=\"legend\" id=\"legend\" aria-label=\"Legend\"></div>\n      <div class=\"callout\" id=\"callout\" hidden></div>\n      <div class=\"tip\" id=\"tip\" hidden></div>\n    </section>\n    <aside>\n      <article class=\"card panel\" id=\"panel\" aria-live=\"polite\"></article>\n    </aside>\n  </div>\n\n  <section class=\"tlbar\" aria-labelledby=\"tlh\">\n    <h3 class=\"tl-h\" id=\"tlh\">Regulatory timeline</h3>\n    <div class=\"timeline\" id=\"timeline\"></div>\n  </section>\n</div>";
function lib(u){return new Promise(function(ok,no){var s=document.querySelector('script[data-eci="'+u+'"]');if(s){if(s.dataset.done)return ok();s.addEventListener('load',ok);s.addEventListener('error',no);return;}s=document.createElement('script');s.src=u;s.dataset.eci=u;s.onload=function(){s.dataset.done='1';ok();};s.onerror=no;document.head.appendChild(s);});}
function siteHasInter(){try{var has=false;document.fonts.forEach(function(f){if(/^["']?Inter/.test(f.family))has=true;});return has;}catch(e){return false;}}
async function run(root,BASE){
const STATUS={open:"Open",cond:"Conditional",restr:"Restricted",closed:"Closed",unk:"Unclear",na:"No market"};
const STATUS_DESC={open:"Natural botanical blends allowed with standard documentation",cond:"Allowed with approval, flavor limits or grade requirements",restr:"Cannabis-derived only, or cannabis flavor only",closed:"A rule specifically bars added terpenes or additives",unk:"Rules not found or not verified",na:"Product type not permitted or no legal market"};
const GROUPS={pesticide:"Pesticides",residual_solvent:"Solvents",heavy_metal:"Metals",mycotoxin:"Mycotoxins",other:"Other"};
const CATALOG='https://eybna-ai.github.io/catalog/';
const C={};['open','cond','restr','closed','unk','na','accent','accent-2'].forEach(k=>C[k]=getComputedStyle(root.host).getPropertyValue('--'+k).trim());
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

const get=u=>fetch(BASE+u).then(r=>{if(!r.ok)throw new Error(u);return r.json();});
const [world,us,canada,D,L,FIT,PRODS,LINKS,CDOL,SEC]=await Promise.all(['countries-lite.json','states.json','canada-lite.json','data.json','limits.json','fit.json','products.json','links.json','why.json','limits-sector.json'].map(get));const FNBL0=await get('fnb.json').catch(()=>null);const CX0=await get('cosm-excl.json').catch(()=>null);const COSMX=CX0?{z:new Set(CX0.zones),c:new Set(CX0.codes),l:null}:null;const CDO=new Set(CDOL);const ECIG=new Set(['c:410','c:442','c:470','c:710','c:724','c:688']);const FNB=new Set(['c:688','c:578','c:528','c:764','c:724','c:276','c:356','us:15','c:710','c:410','c:442','c:470']);
const J=D.j,EU=new Set(D.euMembers),LZ=L.zones;
const PBY=new Map(PRODS.map(p=>[p.code,p]));
root.getElementById('asof').textContent='Rules as of '+fmtDate(D.asOf)+' · action limits as of '+fmtDate(L.asOf);

// the lite world file lost Antarctica's mainland ring; swap in the full outline when available
const ANT=await get('antarctica.json').catch(()=>null);
const countries=topojson.feature(world,world.objects.countries).features.map(f=>({f:ANT&&f.id==='010'?ANT:f,key:'c:'+f.id,name:f.properties.name}));
const states=topojson.feature(us,us.objects.states).features.map(f=>({f,key:'us:'+f.id,name:f.properties.name}));
const provs=canada.features.map(f=>({f,key:'ca:'+f.id,name:f.properties.name.replace('Québec','Quebec')}));
const subs=[...states,...provs],all=[...subs,...countries];
const byKey=new Map(all.map(x=>[x.key,x]));
const countryBorders=topojson.mesh(world,world.objects.countries,(a,b)=>a!==b);
const coast=topojson.mesh(world,world.objects.countries,(a,b)=>a===b&&!(ANT&&a.id==='010'));
const stateBorders=topojson.mesh(us,us.objects.states,(a,b)=>a!==b);
all.forEach(x=>{x.b=d3.geoBounds(x.f);x.c0=d3.geoCentroid(x.f);});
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
function colorKey(key){
  if(NONCAN[st.mode])return st.prod&&!fitList(key).includes(st.prod)?'na':'open';
  if(st.prod){const l=fitList(key);if(l==null)return ruleStatus(key)?'unk':null;return l.includes(st.prod)?'open':'na';}
  return ruleStatus(key);
}

// ---- state
const st={mode:'vape',sel:'us:06',hover:null,filter:null,k:1,rot:[100,-30,0],tab:'rules',prod:'',lgroup:'all',lq:'',pq:'',idle:0};
try{const m=localStorage.getItem('ecg-mode');if(['vape','preroll','fnb','cosm'].includes(m))st.mode=m;}catch(e){}

const SPR={};function sprite(col){const m=col.match(/\d+(\.\d+)?/g).slice(0,3).map(v=>Math.round(v/16)*16).join(',');col=m;if(SPR[col])return SPR[col];const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,`rgba(${m},1)`);g.addColorStop(.22,`rgba(${m},.6)`);g.addColorStop(.55,`rgba(${m},.15)`);g.addColorStop(1,`rgba(${m},0)`);x.fillStyle=g;x.fillRect(0,0,32,32);return SPR[col]=c;}
const rgbOf=hex=>{const n=parseInt(hex.replace('#',''),16);return `rgb(${n>>16&255},${n>>8&255},${n&255})`;};
// ---- background: plain light page (sky canvas kept hidden for structure)
function buildSky(){}
function drawSky(){}

// ---- globe
const canvas=root.getElementById('globe'),ctx=canvas.getContext('2d');const hintEl=root.querySelector('.hint'),callout=root.getElementById('callout');let onScreen=true;if('IntersectionObserver' in window)new IntersectionObserver(es=>{onScreen=es[0].isIntersecting;}).observe(canvas);const tip=root.getElementById('tip'),panel=root.getElementById('panel');
const proj=d3.geoOrthographic().clipAngle(90).precision(0.6);const path=d3.geoPath(proj,ctx);const grat=d3.geoGraticule10(),grat30=d3.geoGraticule().step([30,30])();
let W=0,H=0,R=0,dpr=1;
function size(){const r=canvas.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;canvas.width=W*dpr;canvas.height=H*dpr;R=Math.min(W,H)/2*0.8;}
function alpha(hex,a){const h=hex.replace('#','');const n=parseInt(h.length===3?h.split('').map(c=>c+c).join(''):h,16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;}
const DIM=[104,99,134],OFF=[66,62,86];let cache=new Map(),NOW=0;
const hexRgb=h=>{const n=parseInt(h.replace('#',''),16);return [n>>16&255,n>>8&255,n&255];};
const CR={};Object.keys(C).forEach(k=>{if(/^#[0-9a-f]{6}$/i.test(C[k]))CR[k]=hexRgb(C[k]);});
const isBig=k=>k==='c:840'||k==='c:124';
// each market fades to its new color; the change travels outward from the selected market
let shown=new Map(),prev=new Map(),fadeAt=-1e9;
function statusOf(key){let s=cache.get(key);if(s===undefined){s=isBig(key)?null:(colorKey(key)||null);cache.set(key,s);}return s;}
function target(key){const s=statusOf(key);if(!s)return DIM;if(s==='na')return OFF;const c=CR[s];if(st.filter&&st.filter!==s)return [DIM[0]+(c[0]-DIM[0])*.12,DIM[1]+(c[1]-DIM[1])*.12,DIM[2]+(c[2]-DIM[2])*.12];return c;}
function recolor(){prev=new Map(shown);cache=new Map();fadeAt=performance.now();const sc=centroid(st.sel)||[0,0];all.forEach(x=>{x.wd=d3.geoDistance(x.c0,sc)/Math.PI;});}
function colNow(key){const tg=target(key);let c=tg;
  if(!reduce&&NOW-fadeAt<2000){const p=prev.get(key)||DIM;const x=byKey.get(key);const u=Math.max(0,Math.min(1,(NOW-fadeAt-(x&&x.wd?x.wd*1100:0))/560));const e=u*u*(3-2*u);c=[p[0]+(tg[0]-p[0])*e,p[1]+(tg[1]-p[1])*e,p[2]+(tg[2]-p[2])*e];}
  shown.set(key,c);return c;}
const lit=key=>{const s=statusOf(key);return !!s&&s!=='na'&&!(st.filter&&st.filter!==s);};
// 3D point for lifted arcs
const rad=Math.PI/180;
function p3(lonlat,h){const rot=d3.geoRotation(proj.rotate())(lonlat);const l=rot[0]*rad,p=rot[1]*rad;const s=(1+h);return [s*Math.cos(p)*Math.sin(l),s*Math.sin(p),s*Math.cos(p)*Math.cos(l)];}
const LINKC=LINKS.map(l=>({...l,ca:centroid(l.a),cb:centroid(l.b)})).filter(l=>l.ca&&l.cb);
LINKC.forEach(l=>{l.interp=d3.geoInterpolate(l.ca,l.cb);l.dist=d3.geoDistance(l.ca,l.cb);l.ph=Math.random();});
const NODES=[...new Set([...Object.keys(J),...Object.keys(LZ)])].filter(k=>k!=='c:840'&&k!=='c:124'||true).map(k=>({k,c:centroid(k)})).filter(n=>n.c);
function drawArc(l,t,hot){
  const k=R*st.k,cx=W/2,cy=H/2,N=56,h=Math.min(.26,.07+l.dist*.15);const pts=[];
  for(let i=0;i<=N;i++){const u=i/N;const q=p3(l.interp(u),h*Math.sin(Math.PI*u));pts.push([cx+k*q[0],cy-k*q[1],q[2]>0]);}
  const col=l.kind==='inherits'?'92,221,196':'197,139,255';const base=hot?.95:.42;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  ctx.beginPath();let pen=false;for(const [x,y,v] of pts){if(v){pen?ctx.lineTo(x,y):ctx.moveTo(x,y);pen=true;}else pen=false;}
  ctx.lineWidth=hot?7:5;ctx.strokeStyle=`rgba(${col},${base*.14})`;ctx.stroke();
  ctx.lineWidth=hot?1.5:1;ctx.strokeStyle=`rgba(${col},${base})`;ctx.stroke();
  if(!reduce){const sp=sprite(`rgb(${col})`);const u=((t*.00017/(.3+l.dist))+l.ph)%1;
    for(let j=0;j<7;j++){const pp=pts[Math.floor(((u-j*.012+1)%1)*N)];if(pp&&pp[2]){const s=(hot?24:17)*(1-j*.11);ctx.globalAlpha=1-j*.13;ctx.drawImage(sp,pp[0]-s/2,pp[1]-s/2,s,s);}}}
  ctx.restore();
}
// dot field: an even grid of points on the sphere; each land point belongs to one market
const DOTS=new Map();let born=1e15;
(function(){const N=26000,ga=Math.PI*(3-Math.sqrt(5));let i=0;
  function step(){const end=Math.min(N,i+2600);
    for(;i<end;i++){const z=1-2*(i+.5)/N,lat=Math.asin(z)/rad,lon=((i*ga/rad)%360+540)%360-180,ll=[lon,lat];let key=null;
      for(const s of subs)if(inBounds(s.b,ll)&&d3.geoContains(s.f,ll)){key=s.key;break;}
      if(!key)for(const c of countries)if(inBounds(c.b,ll)&&d3.geoContains(c.f,ll)){key=c.key;break;}
      if(!key)continue;const la=lat*rad,lo=lon*rad;let a=DOTS.get(key);if(!a){a=[];DOTS.set(key,a);}a.push(Math.cos(la)*Math.cos(lo),Math.cos(la)*Math.sin(lo),Math.sin(la));}
    if(i<N){setTimeout(step,0);return;}
    for(const n of NODES){if(!DOTS.has(n.k)&&byKey.has(n.k)){const la=n.c[1]*rad,lo=n.c[0]*rad;DOTS.set(n.k,[Math.cos(la)*Math.cos(lo),Math.cos(la)*Math.sin(lo),Math.sin(la)]);}}
    born=performance.now();}
  step();})();
function drawDots(k,cx,cy){
  const r=d3.geoRotation(proj.rotate());const f=ll=>{const q=r(ll),l=q[0]*rad,p=q[1]*rad;return [Math.cos(p)*Math.sin(l),Math.sin(p),Math.cos(p)*Math.cos(l)];};
  const A=f([0,0]),B=f([90,0]),D=f([0,90]);const zk=Math.min(2.8,Math.pow(st.k,.6));
  for(const [key,arr] of DOTS){const x=byKey.get(key);let rv=1;
    if(!reduce){rv=Math.max(0,Math.min(1,(NOW-born-(x&&x.wd?x.wd*1500:0))/800));if(rv<=0)continue;}
    const on=lit(key),c=colNow(key),rr0=(on?1.7:1.05)*zk*(.6+.4*rv);
    ctx.fillStyle=`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;ctx.globalAlpha=rv*(on?1:.6);ctx.beginPath();
    for(let j=0;j<arr.length;j+=3){const a=arr[j],b=arr[j+1],d=arr[j+2];const z=a*A[2]+b*B[2]+d*D[2];if(z<=.02)continue;
      const px=cx+k*(a*A[0]+b*B[0]+d*D[0]),py=cy-k*(a*A[1]+b*B[1]+d*D[1]);if(px<-4||px>W+4||py<-4||py>H+4)continue;
      const rr=rr0*(.5+.5*z);ctx.moveTo(px+rr,py);ctx.arc(px,py,rr,0,6.283);}
    ctx.fill();}
  ctx.globalAlpha=1;
}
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
  {const bs=fx.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W,H)*.62);bs.addColorStop(0,'rgba(12,20,84,.5)');bs.addColorStop(.55,'rgba(7,11,48,.34)');bs.addColorStop(1,'rgba(2,3,12,0)');fx.fillStyle=bs;fx.fillRect(0,0,W,H);}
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
  if(!W)return;NOW=performance.now();proj.translate([W/2,H/2]).scale(R*st.k).rotate(st.rot);const k=R*st.k,cx=W/2,cy=H/2;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  drawStars(t);
  // atmosphere: blue light around the limb
  let g=ctx.createRadialGradient(cx,cy,k*.9,cx,cy,k*1.3);g.addColorStop(0,'rgba(96,150,255,.6)');g.addColorStop(.2,'rgba(80,120,255,.24)');g.addColorStop(.55,'rgba(80,130,255,.07)');g.addColorStop(1,'rgba(80,130,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,k*1.34,0,6.283);ctx.fill();
  // ocean, shaded as a sphere: lit from the upper left, darker toward the lower right and the limb, with a bright rim and a soft highlight
  const sph=f=>{ctx.fillStyle=f;ctx.beginPath();path({type:'Sphere'});ctx.fill();};
  g=ctx.createRadialGradient(cx-k*.38,cy-k*.42,k*.05,cx-k*.1,cy-k*.1,k*1.12);g.addColorStop(0,'#1a2a63');g.addColorStop(.5,'#0c1538');g.addColorStop(1,'#04060f');sph(g);
  g=ctx.createLinearGradient(cx-k*.7,cy-k*.7,cx+k*.8,cy+k*.8);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,8,.55)');sph(g);
  g=ctx.createRadialGradient(cx,cy,k*.6,cx,cy,k);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.78,'rgba(2,4,18,.35)');g.addColorStop(.95,'rgba(2,4,18,.6)');g.addColorStop(.985,'rgba(120,170,255,.5)');g.addColorStop(1,'rgba(160,200,255,.75)');sph(g);
  g=ctx.createRadialGradient(cx-k*.42,cy-k*.46,0,cx-k*.42,cy-k*.46,k*.6);g.addColorStop(0,'rgba(150,185,255,.22)');g.addColorStop(1,'rgba(255,255,255,0)');sph(g);
  // graticule: brightest on the lit side, fading to the limb; heavier every 30 degrees
  g=ctx.createRadialGradient(cx-k*.25,cy-k*.3,0,cx,cy,k);g.addColorStop(0,'rgba(150,190,255,.26)');g.addColorStop(.75,'rgba(130,160,255,.1)');g.addColorStop(1,'rgba(130,160,255,.02)');ctx.strokeStyle=g;
  ctx.beginPath();path(grat);ctx.lineWidth=.5;ctx.stroke();ctx.beginPath();path(grat30);ctx.lineWidth=.9;ctx.stroke();
  // land silhouette
  ctx.beginPath();for(const c of countries)path(c.f);ctx.fillStyle='rgba(255,255,255,.035)';ctx.fill();
  // mapped markets: soft fill and a line of light in the status color
  for(const x of all){if(isBig(x.key)||!lit(x.key))continue;const c=colNow(x.key);const cs=`${c[0]|0},${c[1]|0},${c[2]|0}`;ctx.beginPath();path(x.f);ctx.fillStyle=`rgba(${cs},.15)`;ctx.fill();ctx.strokeStyle=`rgba(${cs},.5)`;ctx.lineWidth=.7;ctx.stroke();}
  ctx.beginPath();path(coast);if(ANT)path(ANT);ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=.6;ctx.stroke();
  drawDots(k,cx,cy);
  // depth: the far side falls into shadow, the rim catches light
  g=ctx.createRadialGradient(cx-k*.42,cy-k*.46,k*.25,cx,cy,k*1.02);g.addColorStop(0,'rgba(9,9,12,0)');g.addColorStop(.62,'rgba(9,9,12,0)');g.addColorStop(1,'rgba(9,9,12,.62)');ctx.fillStyle=g;ctx.beginPath();path({type:'Sphere'});ctx.fill();
  ctx.beginPath();path({type:'Sphere'});ctx.strokeStyle='rgba(160,200,255,.7)';ctx.lineWidth=1;ctx.stroke();
  // hover/selection
  if(st.hover&&st.hover!==st.sel){const h=byKey.get(st.hover);if(h){ctx.beginPath();path(h.f);ctx.fillStyle='rgba(255,255,255,.08)';ctx.fill();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1.1;ctx.stroke();}}
  const s=byKey.get(st.sel);if(s){ctx.save();ctx.beginPath();path(s.f);ctx.fillStyle='rgba(255,255,255,.1)';ctx.fill();ctx.shadowColor='rgba(92,221,196,.95)';ctx.shadowBlur=18;ctx.strokeStyle='#ffffff';ctx.lineWidth=1.6;ctx.stroke();ctx.restore();}
  // ripple from a new selection
  if(!reduce&&st.rip){const u=(NOW-st.rip)/1500;if(u<1){const c=centroid(st.sel);const q=c&&p3(c,0);if(q&&q[2]>0){for(const o of [0,.22,.44]){const v=u-o;if(v>0&&v<1){ctx.beginPath();ctx.arc(cx+k*q[0],cy-k*q[1],6+v*84,0,6.283);ctx.strokeStyle=`rgba(92,221,196,${(1-v)*(1-v)*.8})`;ctx.lineWidth=1.3;ctx.stroke();}}}}else st.rip=0;}
  // market lights
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const n of NODES){const q=p3(n.c,0);if(q[2]<=0.05)continue;if(!byKey.has(n.k)||!lit(n.k))continue;const c=colNow(n.k);
    const pulse=reduce?1:.8+.2*Math.sin(t*.0026+n.c[0]);const sz=(n.k===st.sel?34:19)*pulse;ctx.globalAlpha=Math.min(1,q[2]*2.2);ctx.drawImage(sprite(`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`),cx+k*q[0]-sz/2,cy-k*q[1]-sz/2,sz,sz);}
  ctx.restore();
  {const cc=st.picked&&centroid(st.sel),cq=cc&&p3(cc,0);if(cq&&cq[2]>.18){callout.hidden=false;callout.style.transform=`translate(${(cx+k*cq[0]).toFixed(1)}px,${(cy-k*cq[1]).toFixed(1)}px)`;callout.style.opacity=Math.min(1,(cq[2]-.18)*5).toFixed(2);}else callout.hidden=true;}
  // light paths: always for the selected market, brighter on hover
  if(!st.prod){for(const l of LINKC){const hot=st.hover&&(l.a===st.hover||l.b===st.hover);if(hot||l.a===st.sel||l.b===st.sel)drawArc(l,t,hot);}}
}
function inBounds(b,[lon,lat]){if(lat<b[0][1]-0.01||lat>b[1][1]+0.01)return false;return b[0][0]<=b[1][0]?(lon>=b[0][0]-0.01&&lon<=b[1][0]+0.01):(lon>=b[0][0]||lon<=b[1][0]);}
function pick(px,py){const ll=proj.invert([px,py]);if(!ll||isNaN(ll[0]))return null;const r=proj.rotate();if(d3.geoDistance(ll,[-r[0],-r[1]])>Math.PI/2)return null;
  for(const s of subs)if(inBounds(s.b,ll)&&d3.geoContains(s.f,ll))return s.key;for(const c of countries)if(inBounds(c.b,ll)&&d3.geoContains(c.f,ll))return c.key;return null;}
let lastT=d3.zoomIdentity,prog=false;const touch=()=>{st.idle=performance.now();};
const zoom=d3.zoom().scaleExtent([1,14]).filter(e=>(e.type!=='wheel'||e.ctrlKey||e.metaKey)&&!e.button).on('zoom',e=>{const t=e.transform;if(!prog){touch();if(t.k!==lastT.k)st.k=t.k;else{const f=180/Math.PI/(R*st.k),dx=(t.x-lastT.x)*f,dy=-(t.y-lastT.y)*f,now=performance.now(),dtm=Math.max(8,now-(st.mv||now-16));st.rot[0]+=dx;st.rot[1]=Math.max(-89,Math.min(89,st.rot[1]+dy));st.vel=[dx/dtm,dy/dtm];st.mv=now;}st.spin=null;hintEl.classList.add('gone');}lastT=t;tip.hidden=true;}).on('end',()=>{if(prog||reduce||!st.vel)return;if(performance.now()-st.mv<90&&Math.hypot(st.vel[0],st.vel[1])>.01)st.spin=st.vel.slice();st.vel=null;});
const sel=d3.select(canvas).call(zoom).on('dblclick.zoom',null);
function setK(k){prog=true;st.k=k;sel.call(zoom.transform,d3.zoomIdentity.scale(k));prog=false;}
let anim=null;
function animateTo(rot,k){touch();if(anim)anim.stop();const r0=st.rot.slice(),k0=st.k;const ir=d3.interpolate(r0,[r0[0]+(((rot[0]-r0[0])%360+540)%360-180),rot[1],0]);const ik=d3.interpolate(k0,k);
  if(reduce){st.rot=ir(1);setK(k);return;}anim=d3.timer(el=>{const t=Math.min(1,el/1500),e=d3.easeCubicInOut(t);st.rot=ir(e);prog=true;st.k=ik(e);sel.call(zoom.transform,d3.zoomIdentity.scale(st.k));prog=false;touch();if(t>=1){anim.stop();anim=null;}});}
function flyTo(key){if(key==='eu'){animateTo([-12,-50,0],3);return;}const x=byKey.get(key);if(!x)return;const c=centroid(key);const a=Math.sqrt(d3.geoArea(x.f));const big=key==='c:840'?0.29:key==='c:124'?0.3:a;animateTo([-c[0],-c[1],0],Math.max(1.2,Math.min(10,0.42/Math.max(big,0.004))));}
root.getElementById('zin').onclick=()=>animateTo(st.rot,Math.min(14,st.k*1.6));
root.getElementById('zout').onclick=()=>animateTo(st.rot,Math.max(1,st.k/1.6));
root.getElementById('zreset').onclick=()=>animateTo([-10,-25,0],1);
canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect();const k=pick(e.clientX-r.left,e.clientY-r.top);if(k)select(k,false);});
canvas.addEventListener('pointermove',e=>{if(e.buttons)return;const r=canvas.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;const k=pick(x,y);st.hover=k;
  if(k){const d=resolve(k);tip.innerHTML='';tip.append(d.name);const sm=document.createElement('small');
    if(NONCAN[st.mode]){sm.textContent=st.prod?(fitList(k).includes(st.prod)?'Available':'Not listed'):'Available · '+fitList(k).length+' blends';}else if(st.prod){const l=fitList(k);sm.textContent=l&&l.includes(st.prod)?'Available':'Not listed';}else{const s=ruleStatus(k);const l=fitList(k);sm.textContent=(s?STATUS[s]:'Limits mapped')+(l&&l.length?` · ${l.length} blends`:'');}
    tip.append(sm);tip.style.left=x+'px';tip.style.top=y+'px';tip.hidden=false;canvas.style.cursor='pointer';}else{tip.hidden=true;canvas.style.cursor='';}});
canvas.addEventListener('pointerleave',()=>{tip.hidden=true;st.hover=null;});

let lastF=0;function frame(t){requestAnimationFrame(frame);
  if(!onScreen||document.hidden||t-lastF<14)return;const dt=Math.min(100,t-lastF);lastF=t;
  if(st.spin&&!anim){st.rot[0]+=st.spin[0]*dt;st.rot[1]=Math.max(-89,Math.min(89,st.rot[1]+st.spin[1]*dt));const d=Math.pow(.93,dt/16);st.spin[0]*=d;st.spin[1]*=d;touch();if(Math.hypot(st.spin[0],st.spin[1])<.0015)st.spin=null;}
  if(!reduce&&!anim&&performance.now()-st.idle>6000){st.rot[0]+=0.0035*dt;}
  drawSky(t);render(t);}

// ---- panel
function countUp(){if(reduce)return;panel.querySelectorAll('.pcount').forEach(n=>{const to=+n.textContent;if(!to)return;const t0=performance.now();(function f(){const u=Math.min(1,(performance.now()-t0)/800);n.textContent=String(Math.round(to*(1-Math.pow(1-u,3))));if(u<1)requestAnimationFrame(f);})();});}
function fmtDate(s){const d=new Date(s+'T12:00:00Z');return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});}
function el(t,cls,txt){const e=document.createElement(t);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function select(key,fly=true){st.sel=key;st.picked=true;st.rip=performance.now();renderPanel();if(typeof syncQ==='function')syncQ();if(fly)flyTo(key);try{history.replaceState(null,'','#'+key.replace(':','.'));}catch(e){}}
function renderPanel(){
  const d=resolve(st.sel);panel.innerHTML='';
  const crumb=el('div','crumb');
  if(d.parent){const up=d.parent==='United States'?'c:840':d.parent==='Canada'?'c:124':d.parent==='European Union'?'eu':null;if(up){const b=el('button',null,d.parent);b.onclick=()=>select(up);crumb.append(b,' ›');}else crumb.append(d.parent);}
  else crumb.textContent=st.sel.startsWith('c:')||st.sel==='eu'?'National / regional':'';
  const head=el('div','phead');head.append(crumb,el('h2',null,d.name));panel.append(head);
  const lzk=limitsZone(st.sel),lz=lzk?LZ[lzk]:null;const fl=fitList(st.sel);
  const tabs=el('div','tabs');tabs.setAttribute('role','tablist');
  [['rules','Regulations'],['limits','Action limits',NONCAN[st.mode]?(secFrames(st.sel).reduce((n,f)=>n+SEC[st.mode].frameworks[f].analytes.length,0)||null):lz?lz.analytes.length:null],['products','Eybna blends',fl?fl.length:null]].forEach(([k,l,n])=>{
    const b=el('button',null,l);b.setAttribute('role','tab');b.setAttribute('aria-selected',st.tab===k);if(n!=null)b.append(el('em',null,String(n)));
    b.onclick=()=>{st.tab=k;try{localStorage.setItem('ecg-tab',k);}catch(e){}renderPanel();};tabs.append(b);});
  head.append(tabs);const ink=el('span','ink');tabs.append(ink);{const sb=tabs.querySelector('[aria-selected="true"]');const x=sb.offsetLeft,w=sb.offsetWidth;if(st.inkX!=null&&!reduce){ink.style.transition='none';ink.style.transform=`translateX(${st.inkX}px)`;ink.style.width=st.inkW+'px';void ink.offsetWidth;ink.style.transition='';}ink.style.transform=`translateX(${x}px)`;ink.style.width=w+'px';st.inkX=x;st.inkW=w;}
  {callout.textContent='';const sp=el('span');const rs=ruleStatus(st.sel);if(rs){const i=el('i');i.style.color=C[rs];sp.append(i);}sp.append(d.name);if(rs)sp.append(el('small',null,STATUS[rs]));callout.append(sp);}
  if(st.tab==='rules')renderRules(d);else if(st.tab==='limits')renderLimits(d,lz,lzk);else renderProducts(d,fl);
  const f=el('div','foot');f.textContent='Research, not legal advice · confirm requirements with your compliance team before launch';panel.append(f);countUp();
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
      const tr=el('tr');const td=el('td',null,a.analyte);const sub=[a.cas,a.applies_to,multi?S.frameworks[a.fw].name:null].filter(Boolean).join(' · ');if(sub)td.append(el('small',null,sub));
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
      const tr=el('tr');const td=el('td',null,a.analyte);const sub=[a.cas,GROUPS[a.group]].filter(Boolean).join(' · ');if(sub)td.append(el('small',null,sub));
      const v=x=>{const c=el('td','n');if(a.basis==='non_detect'){c.append(el('span','nd','ND'));if(x!=null)c.append(el('small',null,'LOQ '+x+' '+a.unit));}else c.textContent=x==null?'–':x+' '+(a.unit==='%'?'%':'µg/g');return c;};
      tr.append(td,v(a.inhalable_limit),v(a.other_limit));tb.append(tr);});
    if(!tb.children.length){const tr=el('tr');const td=el('td',null,'No analytes match this filter.');td.colSpan=3;tr.append(td);tb.append(tr);}};
  inp.oninput=()=>{st.lq=inp.value;fill();};fill();
  const m=el('p','meta');m.append(el('b',null,'Rule version: '),lz.rules_effective||'–');panel.append(m);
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
function ctas(has){const r=el('div','cta-row');const a=el('a','cta pri',has?'Request samples →':'Talk to our team →');a.href=D.ctaUrl||CATALOG;a.target='_blank';a.rel='noopener';const b=el('a','cta sec','Browse the catalog');b.href=CATALOG;b.target='_blank';b.rel='noopener';r.append(a);if(has){const c=el('a','cta sec','Request a custom formulation');c.href='https://eybna.com/custom-solutions';c.target='_blank';c.rel='noopener';r.append(c);}r.append(b);return r;}
function renderLegend(){
  const lg=root.getElementById('legend');lg.innerHTML='';
  const nc=!!NONCAN[st.mode];const keys=nc?(st.prod&&!fitList(st.sel).includes(st.prod)?['na']:['open']):st.prod?['open','na']:['open','cond','restr','closed','unk','na'];
  const label=s=>nc?'Available everywhere':st.prod?({open:'Available',na:'Not listed'})[s]:STATUS[s];
  const counts={};const zs=new Set([...Object.keys(J),...Object.keys(LZ)]);zs.forEach(k=>{const s=colorKey(k);if(s)counts[s]=(counts[s]||0)+1;});
  keys.forEach(s=>{const b=el('button','chip');b.setAttribute('aria-pressed',st.filter===s);b.title=st.prod?'':STATUS_DESC[s];const i=el('i');i.style.background=C[s];i.style.color=C[s];b.append(i,label(s));if(!nc)b.append(el('em',null,String(counts[s]||0)));b.onclick=()=>{st.filter=st.filter===s?null:s;recolor();renderLegend();};lg.append(b);});
  if(!st.prod){const k=el('span','links-key');const a=el('span');const ab=el('b');ab.style.background=C.accent;ab.style.boxShadow='0 0 8px '+C.accent;a.append(ab,'Shared limit tables');const b=el('span');const bb=el('b');bb.style.background=C['accent-2'];bb.style.boxShadow='0 0 8px '+C['accent-2'];b.append(bb,'Follows parent rules');k.append(a,b);lg.append(k);}
}
function renderTimeline(){const box=root.getElementById('timeline');box.innerHTML='';const today=new Date();today.setUTCHours(12,0,0,0);
  D.dates.forEach(([d,t,k])=>{const days=Math.round((new Date(d+'T12:00:00Z')-today)/864e5);const b=el('button','tl'+(days<0?' past':days<=30?' soon':''));b.title=t;const r=el('span','row');r.append(el('span','dt',fmtDate(d)),el('span','in',days<0?'passed':days===0?'today':'in '+days+' days'));b.append(r,el('span','t',t));b.onclick=()=>select(k);box.append(b);});
  // open on the next upcoming date rather than the oldest past one
  requestAnimationFrame(()=>{const nx=box.querySelector('.tl:not(.past)');if(nx)box.scrollLeft=Math.max(0,nx.offsetLeft-box.offsetLeft-60);});}
function setMode(m){st.mode=m;try{localStorage.setItem('ecg-mode',m);}catch(e){}root.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));recolor();renderLegend();renderPanel();moveThumb();}
root.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
const seg=root.querySelector('.seg'),thumb=el('span','thumb');seg.prepend(thumb);
function moveThumb(){const b=seg.querySelector('button[aria-pressed="true"]');if(!b)return;thumb.style.width=b.offsetWidth+'px';thumb.style.height=b.offsetHeight+'px';thumb.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`;}
addEventListener('resize',moveThumb);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(moveThumb);
const ps=root.getElementById('prod'),plist=root.getElementById('plist'),pbtn=root.getElementById('pbtn'),pwrap=root.getElementById('pwrap');
const PALL=[...PRODS].sort((a,b)=>a.name.localeCompare(b.name));let pitems=[],pact=-1;
const plabel=p=>p.name+' · '+p.line;
function pSync(){ps.value=st.prod&&PBY.get(st.prod)?plabel(PBY.get(st.prod)):'';}
function setProd(code){st.prod=code||'';st.filter=null;if(st.prod)st.tab='products';pSync();recolor();renderLegend();renderPanel();}
function pOpen(filtered){const f=filtered?norm(ps.value):'';pitems=f?PALL.filter(p=>norm(plabel(p)).includes(f)):PALL.slice();plist.innerHTML='';
  if(!f){const all=el('li',st.prod?null:'cur','All blends');all.setAttribute('role','option');all.onmousedown=e=>{e.preventDefault();pPick(null);};plist.append(all);}
  if(!pitems.length)plist.append(el('li','none','No matches'));
  pitems.forEach((p,i)=>{const li=el('li',p.code===st.prod?'cur':null);li.append(el('span',null,p.name),el('small',null,p.line));li.id='po'+i;li.setAttribute('role','option');li.onmousedown=e=>{e.preventDefault();pPick(p);};plist.append(li);});
  plist.hidden=false;pwrap.dataset.open='';ps.setAttribute('aria-expanded','true');
  pSet(filtered?(pitems.length?0:-1):pitems.findIndex(p=>p.code===st.prod),!filtered);}
function pClose(){plist.hidden=true;delete pwrap.dataset.open;ps.setAttribute('aria-expanded','false');ps.removeAttribute('aria-activedescendant');pact=-1;}
function pSet(i,center){const old=plist.querySelector('.act');if(old)old.classList.remove('act');pact=i;if(i<0){ps.removeAttribute('aria-activedescendant');return;}
  const li=root.getElementById('po'+i);if(!li)return;li.classList.add('act');ps.setAttribute('aria-activedescendant',li.id);
  const top=li.offsetTop,bot=top+li.offsetHeight;if(center)plist.scrollTop=top-plist.clientHeight/2+li.offsetHeight/2;else if(top<plist.scrollTop)plist.scrollTop=top-6;else if(bot>plist.scrollTop+plist.clientHeight)plist.scrollTop=bot-plist.clientHeight+6;}
function pPick(p){pClose();setProd(p?p.code:'');ps.blur();}
pbtn.onmousedown=e=>e.preventDefault();
pbtn.onclick=()=>{if(!plist.hidden){pClose();return;}ps.focus();ps.select();pOpen(false);};
ps.addEventListener('focus',()=>{ps.select();if(plist.hidden)pOpen(false);});
ps.addEventListener('input',()=>pOpen(true));
ps.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(plist.hidden){pOpen(false);return;}const d=e.key==='ArrowDown'?1:-1;pSet(Math.max(0,Math.min(pitems.length-1,pact+d)));}
  else if(e.key==='Enter'){e.preventDefault();const p=pitems[pact>=0?pact:0];if(p)pPick(p);}
  else if(e.key==='Escape'){pClose();pSync();ps.select();}});
ps.addEventListener('blur',()=>{pClose();pSync();});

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
const h=location.hash.slice(1).replace('.',':');if(h&&(J[h]||LZ[h]||byKey.has(h)))st.sel=h;
buildSky();size();addEventListener('resize',()=>{buildSky();size();});new ResizeObserver(size).observe(canvas);
setMode(st.mode);renderTimeline();
if(st.sel==='us:06'){if(reduce){st.rot=[105,-33,0];setK(1.15);}else{st.rot=[196,-6,0];setK(.84);animateTo([105,-33,0],1.15);}}else flyTo(st.sel);
{const as=root.querySelector('aside');as.addEventListener('pointermove',e=>{const r=as.getBoundingClientRect();as.style.setProperty('--mx',(e.clientX-r.left)+'px');as.style.setProperty('--my',(e.clientY-r.top)+'px');});
const tlb=root.getElementById('timeline');tlb.addEventListener('pointermove',e=>{const c=e.target.closest('.tl');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');});}
requestAnimationFrame(frame);
}
function mount(host,opts){
  opts=opts||{};if(host.__eci)return host.__eci;
  var base=opts.base||DEFAULT_BASE;var libs=opts.libs||LIBS;
  // the page uses the fonts of eybna.com; the web font loads only where the site fonts are not present
  if(!siteHasInter()&&!document.querySelector('link[data-eci-font]')){var l=document.createElement('link');l.rel='stylesheet';l.href=FONT;l.setAttribute('data-eci-font','');document.head.appendChild(l);}
  var root=host.shadowRoot||host.attachShadow({mode:'open'});
  root.innerHTML='<style>'+CSS+'</style>'+HTML;
  host.__eci=libs.reduce(function(p,u){return p.then(function(){return lib(u);});},Promise.resolve()).then(function(){return run(root,base);}).catch(function(err){var p=root.getElementById('panel');if(p)p.textContent='The map data did not load. Reload the page to try again.';console.error(err);});
  return host.__eci;
}
window.EybnaComplianceIndex={mount:mount};
})();
