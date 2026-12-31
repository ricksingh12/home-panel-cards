/* home-room-card — room-by-room phone dashboard in the home panel's design.
   One card, two modes:
   - home:  config has `rooms` (list of floors) → chips, greeting, shortcuts, people, room tiles
   - room:  config has `room` → chips with back, temperature/humidity graphs, every device in the room */
const HRC_CSS = `:host{display:block}.rc .rcw>*{flex:0 0 auto}.rc .wgd{align-content:start;grid-auto-rows:auto;height:auto}.rc .wgd>.ww{height:auto;max-height:none}@media (max-width:600px){.prhs{grid-template-columns:repeat(2,minmax(0,1fr))}.prhs b{font-size:16px}.prhr>i small{display:none}.prhr small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}.rc .web{height:5px;border-radius:3px;background:rgba(127,127,127,.18);margin:5px 0 4px;overflow:hidden}.rc .web i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#22a06b,#eab308 55%,#e5484d);transition:width .6s}.rc .wt .wlg{width:18px;height:18px;border-radius:4px;object-fit:contain;margin:-2px 0 -2px auto}.rc .wcl{width:16px;height:16px;object-fit:contain;vertical-align:-3px;margin-right:6px;border-radius:3px}:host(.dark) .rc .wcl.inv,:host(.dark) .rc .wlg.inv{filter:invert(1)}.rc .wdev{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.rc .wdev.two{grid-template-columns:repeat(2,minmax(0,1fr))}.rc .wdev>.card{min-width:0;margin:0}.rc .wdev.two>.card>:not(.vic):not(.vx):not(.vlogo){display:none}.rc .wdev.two .vlogo{width:26px;height:26px;border-radius:7px;margin:0 0 0 auto;align-self:center}.rc .wdev .vx{min-width:0}.rc .wdev .vn,.rc .wdev .vs{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .wpf{display:flex!important;flex-wrap:wrap;gap:4px;margin-top:3px;font-size:11px;font-weight:600;white-space:normal!important;overflow:visible!important}.rc .wpf em{font-style:normal;display:inline-flex;align-items:center;gap:2px;white-space:nowrap;background:var(--card2,rgba(127,127,127,.12));border-radius:999px;padding:1px 6px 1px 4px;color:var(--text)}.rc .wpf ha-icon{--mdc-icon-size:12px;opacity:.7}.rc .wring{position:relative;width:42px;height:42px;flex:0 0 auto;display:flex;align-items:center;justify-content:center}.rc .wring svg{position:absolute;inset:0;width:100%;height:100%}.rc .wring .wrt{fill:none;stroke:rgba(127,127,127,.22);stroke-width:3.5}.rc .wring .wrv{fill:none;stroke-width:3.5;stroke-linecap:round}.rc .wring .wav{width:30px;height:30px;font-size:12px}.rc .wpx b small{font-size:12px;color:var(--sub);font-weight:500}.rc .dlv{flex:0 0 auto;min-height:0}
.rc.wl{padding-bottom:calc(96px + env(safe-area-inset-bottom))}.rc.wl .rcw{gap:12px}
.rc .wh{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:4px 4px 0}.rc .whx{min-width:0}.rc .wgr{font-size:19px;font-weight:800;letter-spacing:-.02em;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .wdt{font-size:12px;color:var(--sub);font-weight:500;margin-top:1px}
.rc .wwx{display:flex;gap:6px;cursor:pointer;flex:0 0 auto}.rc .wxc{display:inline-flex;align-items:center;gap:4px;height:30px;padding:0 11px;border-radius:999px;background:var(--card,rgba(127,127,127,.12));font-size:14px;font-weight:600;color:var(--text);white-space:nowrap}.rc .wxc.s{color:var(--sub);font-weight:500;font-size:13px}.rc .wxc ha-icon{--mdc-icon-size:17px}.rc .wwx b{display:block;font-size:32px;font-weight:300;letter-spacing:-.04em;color:var(--text);line-height:1.1}
.rc .chips.wch{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));overflow:visible;margin:0;padding:2px 0 4px;gap:6px}.rc .chips.wch>.chip{height:32px;padding:0 8px 0 7px;font-size:12px;gap:4px;min-width:0;justify-content:flex-start}.rc .wch>.chip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.rc .wch>.chip ha-icon{flex:0 0 auto}.rc .wch>.chip ha-icon{--mdc-icon-size:16px}
.rc .wgd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.rc .ww{border-radius:22px;padding:12px 14px;min-height:140px;display:flex;flex-direction:column;cursor:pointer;min-width:0;box-sizing:border-box}
.rc .wt{display:flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;color:var(--sub);letter-spacing:.05em;text-transform:uppercase}.rc .wt ha-icon{--mdc-icon-size:15px}
.rc .wp{display:flex;align-items:center;gap:9px;margin-top:10px;min-width:0}.rc .wav{position:relative;width:34px;height:34px;border-radius:50%;flex:0 0 auto;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:14px}.rc .wav img{width:100%;height:100%;border-radius:50%;object-fit:cover}
.rc .wav i{position:absolute;right:-2px;bottom:-2px;width:11px;height:11px;border-radius:50%;border:2px solid var(--card-solid,#fff)}:host(.dark) .rc .wav i{border-color:#1c1c1e}
.rc .wpx{min-width:0}.rc .wpx b{display:block;font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .wpx span{display:block;font-size:12px;color:var(--sub);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rc .wtm{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 10px;margin-top:10px}.rc .wtm>div{min-width:0}.rc .wtm span{display:block;font-size:12px;color:var(--sub);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .wtm b{display:block;font-size:20px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.rc .wtm b.hot{color:#f06a3c}
.rc .wcr{margin-top:9px}.rc .wcr>div:first-child{display:flex;justify-content:space-between;gap:6px;font-size:13px}.rc .wcr b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .wcr span{color:var(--sub);font-weight:500;white-space:nowrap}
.rc .wbar{height:6px;border-radius:3px;background:var(--card2);margin-top:5px;overflow:hidden}.rc .wbar i{display:block;height:100%;border-radius:3px}
.rc .wfoot{margin-top:auto;padding-top:8px;font-size:11.5px;color:var(--sub);font-weight:600;display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .wfoot img{width:14px;height:14px;border-radius:4px;flex:0 0 auto}.rc .wfoot span{overflow:hidden;text-overflow:ellipsis}.rc .wfoot.chg{color:#22a06b}
.rc .wln{font-size:13px;color:var(--sub);font-weight:500;margin-top:8px}.rc .wln b{font-weight:700}.rc .wln+.wbig{margin-top:auto}
.rc .wbig{font-size:32px;font-weight:700;letter-spacing:-.03em;line-height:1.05;margin-top:auto;font-variant-numeric:tabular-nums}.rc .wbig small{font-size:14px;color:var(--sub);font-weight:600;margin-left:2px}.rc .wbig+.wln{margin-top:3px}
.rc .wsec{font-size:19px;font-weight:700;letter-spacing:-.02em;margin:8px 4px -2px}
.rc .wrm{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;margin:0 -12px;padding:2px 12px 4px;scroll-padding:0 12px;scroll-snap-type:x proximity}.rc .wrm::-webkit-scrollbar{display:none}
.rc .wr{flex:0 0 112px;height:100px;border-radius:18px;padding:11px 12px;display:flex;flex-direction:column;cursor:pointer;box-sizing:border-box;scroll-snap-align:start;min-width:0}.rc .wr b{font-size:14px;font-weight:600;margin-top:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .wr>span:last-child{font-size:12px;color:var(--sub);font-weight:500;white-space:nowrap}
.rc .wri{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--card2);color:var(--sub)}.rc .wri ha-icon{--mdc-icon-size:18px}.rc .wr.on{background:rgba(255,246,236,.85)}:host(.dark) .rc .wr.on{background:rgba(80,62,40,.75)}.rc .wr.on .wri{background:var(--accent);color:#fff}
.rc .wtab{position:fixed;left:10px;right:10px;bottom:calc(6px + env(safe-area-inset-bottom));z-index:5;display:flex;justify-content:space-around;padding:6px 6px;border-radius:26px;box-shadow:0 6px 24px rgba(0,0,0,.14);background:var(--card);backdrop-filter:blur(24px) saturate(1.6);-webkit-backdrop-filter:blur(24px) saturate(1.6);border:1px solid var(--line)}
.rc .wtab button{flex:1;min-width:0;max-width:96px;white-space:nowrap;border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:2px;font:inherit;font-size:10.5px;font-weight:600;color:var(--sub);cursor:pointer;padding:3px 0}.rc .wtab button ha-icon{--mdc-icon-size:25px}.rc .wtab button.on{color:var(--accent,#f08a24)}
@media (min-width:601px){.rc .wgd{grid-template-columns:repeat(4,minmax(0,1fr))}.rc .wtab{left:50%;right:auto;transform:translateX(-50%);width:min(560px,92vw);bottom:max(8px,env(safe-area-inset-bottom));border-radius:24px;border:1px solid var(--line);padding:5px 6px}}
.rc .hh{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:6px 4px 0}.rc .hhx{min-width:0}
.rc .hwel{font-size:34px;font-weight:800;letter-spacing:-.03em;line-height:1.05}.rc .hdt{font-size:15px;font-weight:500;color:var(--sub);margin-top:6px}
.rc .havs{display:flex;gap:8px;flex:0 0 auto}.rc .hav{position:relative;width:54px;height:54px;border-radius:50%;border:0;padding:0;background:var(--card);box-shadow:var(--shadow);cursor:pointer;color:var(--text)}
.rc .hav img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}.rc .hav .ph{display:flex;width:100%;height:100%;align-items:center;justify-content:center;font-size:21px;font-weight:700}
.rc .hav .bdg{position:absolute;left:-2px;bottom:-2px;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;border:2px solid var(--bg,#111)}.rc .hav .bdg ha-icon{--mdc-icon-size:12px}
.rc .hbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 2px}.rc .hnav{display:flex;gap:8px;flex-wrap:wrap}
.rc .hnb{width:46px;height:46px;border-radius:14px;border:1px solid var(--line);background:var(--card);box-shadow:var(--shadow);color:rgb(var(--rgb));display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.rc .hnb ha-icon{--mdc-icon-size:22px}.rc .hnb:active{transform:scale(.94)}
.rc .htmp{display:flex;flex-direction:column;gap:4px;flex:0 0 auto;font-size:14px}.rc .htmp>div{display:flex;align-items:center;gap:5px;justify-content:flex-end}.rc .htmp ha-icon{--mdc-icon-size:18px;color:var(--sub)}.rc .htmp b{font-weight:700;font-variant-numeric:tabular-nums}.rc .htmp span{color:var(--sub);font-size:12px}
.rc .hdiv{height:1px;background:var(--line);margin:2px 2px}
.rc .hg{display:grid;grid-template-columns:minmax(0,1fr) 104px;gap:8px}.rc .hg2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.rc .hg2[hidden]{display:none}
.rc .hc{padding:7px 12px;cursor:pointer;min-width:0}.rc .hcn{font-size:14.5px;line-height:1.25;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .hcs{font-size:12px;line-height:1.3;color:var(--sub);margin-top:1px;display:flex;align-items:center;gap:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .hcs ha-icon{--mdc-icon-size:14px;flex:0 0 auto}
.rc .hc{text-align:left}.rc .hwx{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:10px}.rc .hwt{flex:1;min-width:0}.rc .hwv{text-align:right}.rc .hwv .hcs{justify-content:flex-end}.rc .hwn{font-size:19px;line-height:1.15;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.rc .hwn small{font-size:12px;color:var(--sub);font-weight:500;margin-left:2px;vertical-align:top}
.rc .hsm{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:6px 8px;gap:0}.rc .hsm .hsi{--mdc-icon-size:20px;margin-bottom:1px}.rc .hsm.trig{background:rgba(229,72,77,.2);border-color:rgba(229,72,77,.6)}
.rc .hsm2{display:flex;flex-direction:row;justify-content:flex-start;align-items:center;gap:10px;padding:7px 12px}.rc .hsm2>div{min-width:0}.rc .hsm2 .hsi{--mdc-icon-size:20px;flex:0 0 auto}.rc .hln{width:16px;height:16px;border-radius:50%;flex:0 0 auto;margin:0 5px}
.rc .hev{display:flex;flex-direction:row;justify-content:flex-start;align-items:center;gap:10px;padding:0 12px}.rc .hevd{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:40px;padding-right:10px;border-right:3px solid;font-size:11px;color:var(--sub);line-height:1.2}.rc .hevd b{font-size:18px;color:var(--text);font-weight:600;line-height:1.1}.rc .hevx{min-width:0;flex:1;display:flex;flex-direction:column;justify-content:center;gap:2px}
.rc .hwx,.rc .hsm,.rc .hev,.rc .rcw>.card.hev{min-height:0;height:48px;flex:0 0 48px;box-sizing:border-box}.rc .hevb{flex:0 0 auto;width:32px;height:32px;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;color:var(--c);background:color-mix(in srgb,var(--c) 16%,transparent)}.rc .hevb i{font-style:normal;font-size:9px;font-weight:700;letter-spacing:.02em}.rc .hevb b{font-size:14px;font-weight:700}.rc .hev .hevx{gap:1px}.rc .hev .hcn{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .hev .hcs{font-size:11px;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .hevm{flex:0 0 auto;font-size:11px;font-weight:600;color:var(--sub)}.rc .hwx,.rc .hsm{height:72px}
@media (min-width:601px){.rc .hg{grid-template-columns:minmax(0,1fr) 140px}.rc .hwel{font-size:40px}}.rc .ov.frmov{align-items:center;padding:8px;box-sizing:border-box}.rc .frmpop{width:auto;min-width:min(92vw,300px);max-width:min(96vw,440px);max-height:calc(100dvh - 16px);overflow-y:auto;display:flex;flex-direction:column;align-items:stretch;border-radius:26px}.rc .frmw{display:flex;justify-content:center;padding:4px 0 8px}.rc .frmw ha-card{background:none;box-shadow:none;border:0}.rc .rheat .ht2{height:150px;box-sizing:border-box}
.root.rc{height:auto;min-height:calc(100vh - var(--header-height,56px));overflow:visible;padding:12px 12px calc(28px + env(safe-area-inset-bottom));gap:0}
.rc .rcw{display:flex;flex-direction:column;gap:10px;max-width:640px;margin:0 auto;width:100%}
.rc .chips{display:flex;gap:4px;justify-content:safe center;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -12px;padding:2px 8px 4px}.rc .chips::-webkit-scrollbar{display:none}
.rc .chips>.chip{flex:0 0 auto;display:inline-flex;align-items:center;gap:4px;height:36px;padding:0 10px 0 7px;border-radius:18px;border:1px solid var(--line);background:var(--card);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:var(--shadow);color:var(--text);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap}
.rc .chips>.chip ha-icon{--mdc-icon-size:18px}.rc .chips>.chip.ic{padding:0;width:36px;justify-content:center}
.rc .hello{padding:16px 18px;font-size:20px;font-weight:700;letter-spacing:-.01em}.rc .hello small{display:block;font-size:13px;font-weight:500;color:var(--sub);margin-top:3px}
.rc .rtitle{padding:4px 6px 0}.rc .rtitle h1{margin:0;font-size:28px;font-weight:700;letter-spacing:-.02em;line-height:1.15}.rc .rtitle div{font-size:13px;color:var(--sub);font-weight:500;margin-top:3px}
.rc .sec{font-size:17px;font-weight:700;letter-spacing:-.01em;margin:14px 6px 0}
.rc .g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.rc .g4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.rc .g2>*,.rc .g4>*{min-width:0}
.rc .mc2{padding:12px;display:flex;flex-direction:column;gap:10px;cursor:pointer;min-width:0;position:relative;overflow:hidden}
.rc .mrow{display:flex;align-items:center;gap:12px;min-width:0}
.rc .msh{width:42px;height:42px;border-radius:50%;flex:0 0 auto;display:flex;align-items:center;justify-content:center;background:rgba(var(--rgb,138,143,152),.2);color:rgb(var(--rgb,138,143,152))}.rc .msh ha-icon{--mdc-icon-size:22px}
.rc .mx{min-width:0;flex:1}.rc .mp{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rc .ms{font-size:12px;color:var(--sub);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rc .mctl{display:flex;align-items:center;gap:8px}.rc .mctl button{flex:1;height:40px;border:0;border-radius:12px;background:var(--card2);color:var(--text);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font:inherit;font-weight:600}.rc .mctl button ha-icon{--mdc-icon-size:20px}.rc .mctl .tv{flex:1.2;text-align:center;font-size:18px;font-weight:700}
.rc .mbr{position:absolute;left:0;bottom:0;height:4px;background:rgb(var(--rgb));opacity:.75;border-radius:0 2px 2px 0}
.rc .na{opacity:.5}
.rc .vt{align-items:center;text-align:center;padding:14px 8px 12px;gap:8px}.rc .lt4{gap:8px}.rc .lt4 .vt{padding:13px 6px 11px;gap:7px}.rc .lt4 .mp{font-size:12px;font-weight:700;line-height:1.2;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;min-height:2.4em;max-width:100%}.rc .lt4 .ms{font-size:11px;margin-top:-4px}.rc .lt4 .mbr{height:3px}.rc .vt .msh{width:46px;height:46px}.rc .vt .mp{font-size:13px}
.rc .pc{align-items:center;text-align:center;padding:16px 10px 14px;gap:8px}.rc .pc .av{position:relative;width:60px;height:60px}.rc .pc .av img,.rc .pc .av span.ph{width:60px;height:60px;border-radius:50%;object-fit:cover;background:var(--card2);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;color:var(--sub)}
.rc .pc .bdg{position:absolute;right:-2px;top:-2px;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;border:2px solid var(--card)}.rc .pc .bdg ha-icon{--mdc-icon-size:13px}.rc .pc .mp{font-size:15px}
.rc .rt.lit .msh{background:rgba(240,138,36,.22);color:#f08a24}
.rc .gc{padding:12px 14px 0;gap:2px;overflow:hidden}.rc .gc .gh{display:flex;justify-content:space-between;align-items:flex-start;gap:6px}.rc .gc .gh .mp{color:var(--sub);font-weight:600;font-size:13px}.rc .gc .gh ha-icon{--mdc-icon-size:20px;color:var(--sub)}
.rc .gc .gv{font-size:30px;font-weight:600;letter-spacing:-.02em}.rc .gc .gv small{font-size:14px;color:var(--sub);font-weight:500;margin-left:3px}.rc .gc svg{display:block;width:calc(100% + 28px);margin:6px -14px 0;height:58px}
.rc .mh.heating{background:rgba(255,234,222,.9)}:host(.dark) .rc .mh.heating{background:rgba(92,52,36,.75)}.rc .mh .mctl .pw{flex:0 0 40px;border-radius:50%;color:var(--sub)}.rc .mh.on .mctl .pw{background:#f06a3c;color:#fff}.rc .mh.off .mctl button:not(.pw),.rc .mh.off .mctl .tv{opacity:.4;pointer-events:none}
.rc .sn.on{background:rgba(229,72,77,.12)}.rc .sn.on.mo{background:rgba(240,164,58,.14)}
.rc .md{gap:12px}.rc .md .art{width:48px;height:48px;border-radius:12px;object-fit:cover;flex:0 0 auto;background:var(--card2);display:flex;align-items:center;justify-content:center;color:var(--sub)}.rc .md .art ha-icon{--mdc-icon-size:24px}
.rc .md .mctl button{flex:0 0 40px;border-radius:50%}.rc .md .mctl .pp{background:var(--text);color:#fff}:host(.dark) .rc .md .mctl .pp{color:#111}.rc .md .mctl input{flex:1;min-width:0;accent-color:var(--accent)}.rc .md .mctl ha-icon.vi{--mdc-icon-size:20px;color:var(--sub);flex:0 0 auto}
.rc .md.art2{color:#fff;border-color:transparent;background:#222}.rc .md.art2 .bg{position:absolute;inset:0;background-size:cover;background-position:center;filter:blur(18px) saturate(1.2);transform:scale(1.3);opacity:.7}.rc .md.art2::before{content:"";position:absolute;inset:0;background:rgba(0,0,0,.45)}.rc .md.art2>*:not(.bg){position:relative}.rc .md.art2 .ms{color:rgba(255,255,255,.75)}.rc .md.art2 .mctl button{background:rgba(255,255,255,.2);color:#fff}.rc .md.art2 .mctl .pp{background:#fff;color:#111}.rc .md.art2 .mctl input{accent-color:#fff}.rc .md.art2 .mctl ha-icon.vi{color:rgba(255,255,255,.8)}
.rc .md.off .mctl{opacity:.4;pointer-events:none}
.rc .cams{flex:0 0 auto;padding:0;background:none;border:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}.rc .cams .head{display:none}
.rc .camgrid{display:grid;grid-template-columns:1fr;grid-template-rows:none;grid-auto-rows:210px;gap:10px;flex:0 0 auto;min-height:0 !important}.rc .camgrid .cam,.rc .camgrid .cam.big{grid-column:auto;grid-row:auto;min-height:0}
.rc .vac,.rc .prn,.rc .carc{flex:0 0 auto}.rc .prn{display:flex;align-items:center;gap:10px;padding:10px 12px 12px;cursor:pointer;min-width:0}.rc .carc.multi{padding:12px 14px;gap:10px}
@media (min-width:600px){.rc .camgrid{grid-template-columns:1fr 1fr}}
.rc .rcols,.rc .rcl,.rc .rcr{display:flex;flex-direction:column;gap:10px;min-width:0}.rc .rcols.solo>.rcl{display:none}
@media (min-width:601px){.rc .rcw{max-width:980px}.rc .ov{position:fixed}.rc #floors .g2{grid-template-columns:repeat(3,minmax(0,1fr))}
.rc .rcols:not(.solo){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:start}
.rc .rcl .camgrid{grid-template-columns:1fr;grid-auto-rows:auto}.rc .rcl .camgrid .cam{aspect-ratio:16/9}.rc .rcl #graphs{order:3}.rc .rcols:not(.solo) .rcl>.sec,.rc .rcols:not(.solo) .rcr>.sec:first-child{margin-top:4px}
.rc .rcols.solo .lt4{grid-template-columns:repeat(6,minmax(0,1fr))}.rc .rcols.solo .g2{grid-template-columns:repeat(3,minmax(0,1fr))}}`;
customElements.whenDefined('home-panel-card').then(() => {
  if (customElements.get('home-room-card')) return;
  const Base = customElements.get('home-panel-card');
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const RGB = { yellow: '245,166,35', orange: '240,106,60', green: '34,160,107', red: '229,72,77', blue: '59,130,246', amber: '217,119,6', grey: '138,143,152', purple: '168,85,247' };
  const WXI = { 'clear-night': 'mdi:weather-night', cloudy: 'mdi:weather-cloudy', fog: 'mdi:weather-fog', partlycloudy: 'mdi:weather-partly-cloudy', pouring: 'mdi:weather-pouring', rainy: 'mdi:weather-rainy', snowy: 'mdi:weather-snowy', 'snowy-rainy': 'mdi:weather-snowy-rainy', sunny: 'mdi:weather-sunny', windy: 'mdi:weather-windy', 'windy-variant': 'mdi:weather-windy-variant', lightning: 'mdi:weather-lightning', 'lightning-rainy': 'mdi:weather-lightning-rainy', hail: 'mdi:weather-hail', exceptional: 'mdi:alert-circle-outline' };
  const WXL = { 'clear-night': 'Clear', cloudy: 'Cloudy', fog: 'Fog', partlycloudy: 'Partly cloudy', pouring: 'Heavy rain', rainy: 'Rain', snowy: 'Snow', 'snowy-rainy': 'Sleet', sunny: 'Sunny', windy: 'Windy', 'windy-variant': 'Windy', lightning: 'Thunder', 'lightning-rainy': 'Thunderstorms', hail: 'Hail', exceptional: 'Warning' };
  const AGO = t => { const s = (Date.now() - new Date(t)) / 1000; if (!isFinite(s)) return ''; if (s < 60) return 'now'; if (s < 3600) return Math.floor(s / 60) + 'm ago'; if (s < 86400) return Math.floor(s / 3600) + 'h ago'; return Math.floor(s / 86400) + 'd ago'; };
  const NUM = x => x != null && x !== '' && !isNaN(parseFloat(x)) ? parseFloat(x) : null;
  const ids = list => (list || []).map(x => typeof x === 'string' ? { entity: x } : x);
  class HomeRoomCard extends Base {
    setConfig(c) {
      if (!c || (!c.rooms && !c.room)) throw new Error('home-room-card: "rooms" (home view) or "room" (room view) is required');
      const r = c.room || {};
      super.setConfig(Object.assign({}, c, {
        weather: c.weather || 'weather.none',
        cameras: c.room ? ids(r.cameras) : [],
        media_players: c.room ? (r.media || []).map(m => typeof m === 'string' ? m : m.entity) : (c.media_players || []),
        cars: c.room ? r.cars || [] : c.cars || [], vacuum: c.room ? r.vacuum || null : (c.vacuum || null), printer: c.room ? r.printer || null : (c.printer || null), doorbell: c.room ? r.doorbell || null : null,
        heating: c.room ? (r.climate ? [{ entity: r.climate, name: r.climate_name || c.room.name }] : []) : (c.heating || []), lights: [], calendars: c.calendars || [], tfl_lines: c.tfl_lines || [], energy: c.room ? null : c.energy || null, world_clocks: c.world_clocks || []
      }));
      this._mode = c.rooms ? 'home' : 'room'; this._wl = this._mode === 'home' && c.layout === 'widgets'; this._hist = {}; this._histAt = 0;
    }
    getCardSize() { return 20; }
    _build() {
      this._built = true;
      const c = this._c, s = this.attachShadow({ mode: 'open' }), r = c.room || {}; if (this._c && this._c.icons === 'ios' && window.__hpcIosIcons) window.__hpcIosIcons(this, s);
      const body = this._wl ? `
        <div class="wh"><div class="whx"><div class="wgr" id="wgr"></div><div class="wdt" id="wdt"></div></div><div class="wwx" id="wwx" data-act="wx"></div></div>
        <div class="chips wch" id="wch"></div>
        ${(c.calendars || []).length ? '<div class="card hc hev" id="hev" data-act="cal"></div>' : ''}
        <div class="wgd"><div class="card ww" id="wppl"></div><div class="card ww" id="wclim"></div>${this._cars.length ? '<div class="card ww" id="wcar" data-act="car" data-i="0"></div>' : ''}${c.energy ? '<div class="card ww" id="wen" data-act="en"></div>' : ''}</div>
        ${this._dlvCfg() ? '<div class="card dlv" id="dlv" data-act="dlv"></div>' : ''}
        ${c.vacuum || c.printer ? `<div class="wdev${c.vacuum && c.printer ? ' two' : ''}">${c.vacuum ? '<div class="card vac" id="vac" data-act="vac"></div>' : ''}${c.printer ? '<div class="card prn" id="prn" data-act="prn"></div>' : ''}</div>` : ''}
        <div id="wfl"></div><nav class="wtab" id="wtab"></nav>` : this._mode === 'home' ? `
        <div class="hh"><div class="hhx"><div class="hwel" id="hwel"></div><div class="hdt" id="hdt"></div></div><div class="havs" id="havs"></div></div>
        <div class="hbar"><div class="hnav" id="nav"></div><div class="htmp" id="htmp"></div></div>
        <div class="hdiv"></div>
        <div class="hg"><div class="card hc hwx" id="hwx" data-act="wx"></div>${c.alarm ? '<div class="card hc hsm" id="hal" data-act="alarm"></div>' : ''}</div>
        <div class="hg2" id="hg2"></div>
        ${(c.calendars || []).length ? '<div class="card hc hev" id="hev" data-act="cal"></div>' : ''}
        <div id="floors"></div>` : `
        <div class="chips" id="chips"></div>
        <div class="rtitle"><h1>${E(r.name || 'Room')}</h1><div id="rsub"></div></div>
        <div class="rcols${r.temperature || r.humidity || c.cameras.length ? '' : ' solo'}"><div class="rcl">
        ${r.temperature || r.humidity ? '<div class="g2" id="graphs"></div>' : ''}
        ${c.cameras.length ? '<div class="sec">Cameras</div><div class="card cams"><div class="camgrid" id="camgrid"></div></div>' : ''}
        </div><div class="rcr">
        <div class="sec" id="devh">Devices</div>
        ${r.climate ? '<div class="heat rheat" id="heat"></div>' : ''}
        ${(r.lights || []).length ? '<div class="g4 lt4" id="lts"></div>' : ''}
        ${(r.remotes || []).length ? '<div class="g2" id="rems"></div>' : ''}
        ${(r.switches || []).length ? '<div class="g2" id="sws"></div>' : ''}
        ${(r.sensors || []).length ? '<div class="g2" id="sns"></div>' : ''}
        ${(r.values || []).length ? '<div class="g2" id="vals"></div>' : ''}
        ${c.vacuum ? '<div class="card vac" id="vac" data-act="vac"></div>' : ''}
        ${c.printer ? '<div class="card prn" id="prn" data-act="prn"></div>' : ''}
        ${this._cars.length ? `<div class="card carc${this._cars.length > 1 ? ' multi' : ''}" id="car"${this._cars.length > 1 ? '' : ' data-act="car" data-i="0"'}></div>` : ''}
        ${c.media_players.length ? '<div id="mds" style="display:flex;flex-direction:column;gap:10px"></div>' : ''}</div></div>`;
      if (!this.__rot) { this.__rot = () => setTimeout(() => { const g = this.shadowRoot && this.shadowRoot.querySelector('.wgd'); if (!g) return; g.style.display = 'none'; void g.offsetHeight; g.style.display = ''; }, 350); window.addEventListener('orientationchange', this.__rot); window.addEventListener('resize', this.__rot); }
      s.innerHTML = `<style>${window.__HPC_CSS || ''}</style><style>${window.__HPC_CSS2 || ''}</style><style>${HRC_CSS}</style><div class="root rc${this._wl ? ' wl' : ''}"><div class="rcw">${body}</div>
        <div class="ov" id="wxov" data-act="closebg"><div class="pop" id="wxpop"></div></div>
        <div class="ov npov" id="npov"></div>
        <div class="ov" id="calov"><div class="pop" id="calpop"></div></div><div class="ov" id="clkov"><div class="pop" id="clkpop"></div></div><div class="ov" id="tflov" data-act="closebg"><div class="pop" id="tflpop"></div></div><div class="ov" id="enov"><div class="pop" id="enpop"></div></div>
        <div class="ov" id="carov" data-act="closebg"><div class="pop" id="carpop"></div></div>
        <div class="ov" id="alov" data-act="closebg"><div class="pop apop" id="alpop"></div></div>
        <div class="ov" id="vacov" data-act="closebg"><div class="pop" id="vacpop"></div></div>
        <div class="ov" id="prnov" data-act="closebg"><div class="pop" id="prnpop"></div></div>
        ${this._mode === 'home' && this._dlvCfg() ? '<div class="ov" id="dlvov" data-act="closebg"><div class="pop" id="dlvpop" style="width:min(92%,600px)"></div></div>' : ''}
        <div class="ov frmov" id="frmov" data-act="closefrm"><div class="pop frmpop" id="frmpop" data-act="noop"></div></div>
        <div class="ov camov" id="camov" data-act="closebg"><div class="pop" id="campop"></div></div>
        <div class="ov" id="pplov" data-act="closebg"><div class="pop" id="pplpop"></div></div>
        ${c.internet && this._mode === 'home' ? '<div class="ov" id="netov" data-act="closebg"><div class="pop" id="netpop" style="width:min(94%,940px)"></div></div>' : ''}
        <div class="ov" id="pinov" data-act="closebg"><div class="pop" id="pinpop"></div></div>
        <div class="ov dbov" id="dbov"></div></div>`;
      this._$ = id => s.getElementById(id);
      if (c.cameras.length) this._buildCams();
      s.addEventListener('click', e => this._click(e));
      s.addEventListener('input', e => { const v = e.composedPath()[0]; if (v && v.dataset && v.dataset.search) { clearTimeout(this._sT); const q = v.value; this._sT = setTimeout(() => { if (q.trim().length >= 2 || !q.trim()) this._search(q); }, 600); } });
      s.addEventListener('change', e => this._chg(e.composedPath()[0]));
      s.addEventListener('pointerdown', e => this._down(e));
      s.addEventListener('pointerup', e => this._up(e));
      s.addEventListener('pointerleave', () => clearTimeout(this._holdT));
      s.addEventListener('pointercancel', () => clearTimeout(this._holdT));
    }
    _buildCams() {
      const g = this._$('camgrid');
      g.innerHTML = this._c.cameras.map((c, i) => `<div class="cam" data-act="${this._c.doorbell && this._c.doorbell.camera === c.entity ? 'door' : 'cam'}" data-id="${E(c.entity)}" data-i="${i}">
        <img id="ci${i}" alt=""><div class="off" id="co${i}" hidden>Unavailable</div><span class="ago" id="ca${i}" hidden></span><span class="nm">${E(c.name || c.entity)}</span><span class="play"><ha-icon icon="mdi:play"></ha-icon></span></div>`).join('');
    }
    _updateCams() {
      this._c.cameras.forEach((c, i) => {
        const e = this._st(c.entity), mo = c.motion && this._st(c.motion), a = this._$('ca' + i); if (!a) return;
        this._$('co' + i).hidden = !!(e && e.state !== 'unavailable');
        if (mo && mo.state !== 'unavailable') { a.hidden = false; a.textContent = mo.state === 'on' ? 'Motion now' : AGO(mo.last_changed); } else a.hidden = true;
      });
      if (!this._camInit) { this._camInit = true; this._refreshCams(); }
      if (this._camOn) this._camMotion();
    }
    _refreshCams() {
      if (!this._built || !this._hass) return;
      this._c.cameras.forEach((c, i) => {
        const e = this._st(c.entity); if (!e || !e.attributes.entity_picture || e.state === 'unavailable') return;
        const url = e.attributes.entity_picture + (e.attributes.entity_picture.includes('?') ? '&' : '?') + '_=' + Date.now();
        const im = new Image(); im.onload = () => { const t = this._$('ci' + i); if (t) t.src = url; }; im.src = url;
      });
    }
    _tick() {
      if (!this._built) return;
      if (this._npOpen) this._renderNp();
      if (this._clkOpen) this._tickWorld();
      const sec = new Date().getSeconds();
      if (sec === 0) { this._update(true); if (!this._pop || Date.now() - this._pop.at > 1800000) this._fetchPop(); }
      if (sec % 5 === 0) this._mdProg();
    }
    _wpFit(i, x) {
      const t = this._pTrain ? this._pTrain(i) : null, w = this._pWear ? this._pWear(i) : null, out = [];
      if (t) out.push(`<em style="${t.count >= t.goal ? 'color:#22a06b' : ''}" title="Training this week"><ha-icon icon="mdi:dumbbell"></ha-icon>${t.count}/${t.goal}</em>`);
      if (w) out.push(`<em style="color:${w.lvl < 20 ? '#e5484d' : w.lvl < 50 ? '#f0a43a' : '#22a06b'}" title="${E(w.name)} battery"><ha-icon icon="mdi:watch-variant"></ha-icon>${w.lvl}%</em>`);
      if (x && x.lvl != null && x.lvl < 20) out.push(`<em style="${x.lvl < 20 ? 'color:#e5484d' : ''}" title="Phone battery"><ha-icon icon="mdi:cellphone"></ha-icon>${x.lvl}%</em>`);
      return out.length ? `<span class="wpf">${out.join('')}</span>` : '';
    }
    _wlg(u, inv) { return u ? `<img class="wlg${inv ? ' inv' : ''}" src="${E(u)}" alt="" onerror="this.remove()">` : ''; }
    /* ---------- data ---------- */
    _watch() {
      const c = this._c, r = c.room || {}, out = [c.sun, c.weather, c.alarm && c.alarm.entity];
      if (this._mode === 'home') { (c.people || []).forEach(p => out.push(p.tracker, p.person, p.geocoded, p.battery, p.wearable_battery, p.health && p.health + 'steps', p.health && p.health + 'active_zone_minutes', p.health && p.health + 'vigorous_activity')); (c.heating || []).forEach(h => out.push(h.entity)); if (c.alarm) (c.alarm.doors || []).forEach(d => out.push(d.entity || d)); if (c.energy) out.push(c.energy.live_power, c.energy.live_rate, c.energy.today_electricity_cost); this._cars.forEach(k => out.push(k.battery, k.charging, k.power)); (c.rooms || []).forEach(f => (f.rooms || []).forEach(x => out.push(x.temperature, ...ids(x.lights).map(l => l.entity)))); }
      else { out.push(r.temperature, r.humidity, r.climate, ...ids(r.lights).map(l => l.entity), ...ids(r.switches).map(l => l.entity), ...(r.remotes || []).map(l => l.entity), ...ids(r.sensors).map(l => l.entity), ...ids(r.values).map(l => l.entity), ...c.media_players, ...c.cameras.flatMap(x => [x.entity, x.motion])); }
      return out.filter(Boolean);
    }
    _update(force) {
      if (!this._built || !this._hass) return;
      if (this._frm) this._frm.hass = this._hass;
      if (force) this._sig = {};
      const sg = JSON.stringify(this._watch().map(id => { const e = this._st(id); if (!e) return 0; const a = e.attributes; return [e.state, e.last_changed, a.brightness, a.rgb_color, a.temperature, a.current_temperature, a.hvac_action, a.media_title, a.entity_picture, a.volume_level, a.latitude]; })) + JSON.stringify(this._pend || {});
      if (sg !== this._sig.main) { this._sig.main = sg; this._render(); }
      if (this._wxOpen) { const w = this._st(this._c.weather), ps = JSON.stringify([w && w.state, w && w.attributes, (this._daily || []).map(d => d.datetime), (this._hourly || []).length]); if (ps !== this._sig.wxp) { this._sig.wxp = ps; this._renderWxPop(); } }
      if (this._alOpen) { const a = this._st(this._c.alarm.entity), as = JSON.stringify(a && [a.state, a.attributes]) + this._alConf; if (as !== this._sig.alp) { this._sig.alp = as; this._renderAlarmPop(); } }
      if (this._pplOpen != null && sg !== this._sig.pplp) { this._sig.pplp = sg; this._renderPeoplePop(); }
      if (this._cars.length) { const vs = JSON.stringify([window.__HPC_HVSIG(this), this._cars.map(k => Object.keys(k).map(x => { const e = typeof k[x] === 'string' && this._st(k[x]); return e && [e.state, e.last_updated]; }))]); if (vs !== this._sig.car) { this._sig.car = vs; this._renderCar(); if (this._carOpen) this._renderCarPop(); } }
      if (this._c.vacuum) { const V = this._c.vacuum, vs = JSON.stringify([V.entity, V.mode, V.state, V.error].map(id => { const e = id && this._st(id); return e && [e.state, e.attributes.fan_speed]; })); if (vs !== this._sig.vac) { this._sig.vac = vs; this._renderVac(); if (this._vacOpen) this._renderVacPop(); } }
      this._prnUpd();
      if (this._mode === 'home' && this._dlvCfg()) { const ds = new Date().toDateString(); if (ds !== this._sig.dlvd) { this._sig.dlvd = ds; this._renderDlv(); if (this._dlvOpen) this._renderDlvPop(); } }
      if (this._c.cameras.length) { const cs = JSON.stringify(this._c.cameras.map(c => { const e = this._st(c.entity), mo = c.motion && this._st(c.motion); return [e && e.state, mo && mo.state, mo && mo.last_changed]; })); if (cs !== this._sig.cams) { this._sig.cams = cs; this._updateCams(); } }
      if (this._npOpen) this._renderNp();
      if (this._mode === 'room' && Date.now() - this._histAt > 600000) this._fetchHist();
    }
    _fetchHist() {
      const r = this._c.room || {}, want = [r.temperature, r.humidity].filter(Boolean); if (!want.length || !this._hass.callWS) return;
      this._histAt = Date.now();
      this._hass.callWS({ type: 'history/history_during_period', start_time: new Date(Date.now() - 86400000).toISOString(), end_time: new Date().toISOString(), entity_ids: want, minimal_response: true, no_attributes: true, significant_changes_only: false })
        .then(res => { want.forEach(id => { this._hist[id] = ((res && res[id]) || []).map(x => [((x.lu || x.lc) * 1000) || Date.parse(x.last_updated || x.last_changed), NUM(x.s ?? x.state)]).filter(x => x[1] != null); }); this._renderGraphs(); })
        .catch(() => { this._histAt = Date.now() - 540000; });
    }
    /* ---------- shared pieces ---------- */
    _chips(back) {
      const c = this._c, out = [];
      if (back) out.push('<button class="chip ic" data-act="rback" title="Back"><ha-icon icon="mdi:arrow-left"></ha-icon></button>');
      if (c.alarm) { const i = this._alInfo(); if (i) { const col = i.cls === 'disarmed' ? RGB.green : i.cls === 'home' || i.cls === 'wait' ? RGB.amber : RGB.red; out.push(`<button class="chip" data-act="alarm"><ha-icon icon="${i.icon}" style="color:rgb(${col})"></ha-icon><span>${E(({ disarmed: 'Off', armed_home: 'Home', armed_away: 'Away', armed_night: 'Night', arming: 'Arming', pending: 'Entry', triggered: 'ALARM', unavailable: '—' })[i.s] || i.label)}</span></button>`); } }
      (c.tfl_lines || []).forEach(id => {
        const l = this._tfl && (this._tfl.lines || []).find(x => x.id === id), t = this._tflInfo(id, l), col = { ok: RGB.green, minor: RGB.amber, bad: RGB.red, idle: RGB.grey }[t.cls] || RGB.grey;
        const lc = { bakerloo: '#B36305', central: '#E32017', circle: '#FFD300', district: '#00782A', 'hammersmith-city': '#F3A9BB', jubilee: '#A0A5A9', metropolitan: '#9B0056', northern: '#000000', piccadilly: '#003688', victoria: '#0098D4', 'waterloo-city': '#95CDBA', elizabeth: '#6950A1' }[id] || '#8a8f98';
        const word = !this._tfl ? (this._tflErr ? 'No status' : '…') : t.w ? ({ 'Good Service': 'Good', 'Minor Delays': 'Delays', 'Severe Delays': 'Severe', 'Part Suspended': 'Part susp.', 'Part Closure': 'Part closed', 'Planned Closure': 'Closed', 'Reduced Service': 'Reduced' }[t.w.statusSeverityDescription] || t.w.statusSeverityDescription) : '—';
        out.push(`<button class="chip" data-act="tfl"><span style="width:14px;height:14px;border-radius:50%;background:${lc};box-shadow:0 0 0 3px rgba(${col},.35);flex:0 0 auto"></span><span style="color:rgb(${col})">${E(word)}</span></button>`);
      });
      if (this._mode === 'home' && this._cars.length) {
        const cs = this._cars.map((_, i) => this._carInfo(i)), soc = cs.map(x => x.soc).filter(v => v != null), lo = soc.length ? Math.min(...soc) : null, chg = cs.some(x => x.charging);
        const col = lo == null ? RGB.grey : lo < 20 ? RGB.red : lo < 50 ? RGB.amber : RGB.green;
        out.push(`<button class="chip" data-act="car" data-i="0"><ha-icon icon="${chg ? 'mdi:car-electric' : 'mdi:car'}" style="color:rgb(${col})"></ha-icon><span>${cs.map(x => `<span${x.charging ? ' style="color:rgb(' + RGB.green + ')"' : ''}>${x.soc != null ? Math.round(x.soc) + '%' : '—'}</span>`).join(' · ')}</span></button>`);
      }
      if (this._mode === 'home' && c.internet) {
        const N = c.internet, bl = this._netBlocked() === true, d = this._netVal(N.download), u = this._netVal(N.upload), le = N.latency && this._st(N.latency), lat = le ? parseFloat(le.state) : NaN, off = bl || (d == null && u == null);
        const col = bl ? RGB.amber : off ? RGB.red : RGB.green;
        out.push(`<button class="chip" data-act="net" title="Internet"><ha-icon icon="${off ? 'mdi:web-off' : 'mdi:web'}" style="color:rgb(${col})"></ha-icon><span>${bl ? 'Paused' : off ? 'Offline' : !isNaN(lat) ? Math.round(lat) + ' ms' : 'Online'}</span></button>`);
      }
      if ((c.calendars || []).length) {
        const now = new Date(), eod = new Date(now); eod.setHours(24, 0, 0, 0); const n = this._events ? this._events.filter(e => e.f > now && e.s < eod).length : null;
        out.push(`<button class="chip" data-act="cal"><ha-icon icon="mdi:calendar-today" style="color:rgb(${n ? RGB.purple : RGB.grey})"></ha-icon><span>${n == null ? '…' : n}</span></button>`);
      }
      const w = this._st(c.weather); if (w) out.push(`<button class="chip" data-act="wx"><ha-icon icon="${WXI[w.state] || 'mdi:weather-cloudy'}" style="color:rgb(${RGB.blue})"></ha-icon><span>${Math.round(w.attributes.temperature)}°</span></button>`);
      return out.join('');
    }
    _renderCal() { this._renderTfl(); if (this._calOpen) this._renderCalPop(); }
    // Home view top: date, shortcut icons, temperatures, weather, alarm, cars, TfL and the next event
    _renderHomeTop() {
      const c = this._c, $ = this._$; if (!$ || !$('hdt')) return;
      const now = new Date();
      $('hdt').textContent = now.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short' }).replace(',', '') + ' ' + now.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(' ', ' ');
      const nav = c.shortcuts || [{ name: 'Energy', icon: 'mdi:lightning-bolt', color: 'orange', path: 'energy' }, { name: 'Lights', icon: 'mdi:lightbulb', color: 'yellow', path: 'lights' }, { name: 'Security', icon: 'mdi:shield-home', color: 'red', path: 'security' }, { name: 'Sound', icon: 'mdi:speaker', color: 'green', path: 'music' }];
      let nv = nav.map(x => `<button class="hnb" data-act="rnav" data-p="${E(x.path)}" title="${E(x.name)}" style="--rgb:${RGB[x.color] || x.color || RGB.grey}"><ha-icon icon="${E(x.icon)}"></ha-icon></button>`).join('');
      if (c.internet) { const N = c.internet, bl = this._netBlocked() === true, off = bl || (this._netVal(N.download) == null && this._netVal(N.upload) == null);
        nv += `<button class="hnb" data-act="net" title="Internet" style="--rgb:${bl ? RGB.amber : off ? RGB.red : RGB.blue}"><ha-icon icon="${off ? 'mdi:web-off' : 'mdi:web'}"></ha-icon></button>`; }
      $('nav').innerHTML = nv;
      const ins = (c.inside_temperatures || (c.rooms || []).flatMap(f => (f.rooms || []).map(r => r.temperature))).filter((id, i, a) => id && a.indexOf(id) === i).map(id => parseFloat(this._val(id, 1))).filter(v => !isNaN(v));
      const inT = ins.length ? (ins.reduce((a, b) => a + b, 0) / ins.length).toFixed(1) : null, w = this._st(c.weather), outT = w && w.attributes.temperature != null ? Number(w.attributes.temperature).toFixed(1) : null;
      $('htmp').innerHTML = `<div><ha-icon icon="mdi:home-thermometer-outline"></ha-icon><b>${inT != null ? inT : '—'}</b><span>°C</span></div><div><ha-icon icon="mdi:sun-thermometer-outline"></ha-icon><b>${outT != null ? outT : '—'}</b><span>°C</span></div>`;
      const cond = s => ({ 'clear-night': 'Clear', cloudy: 'Cloudy', exceptional: 'Unusual', fog: 'Fog', hail: 'Hail', lightning: 'Thunder', 'lightning-rainy': 'Storms', partlycloudy: 'Partly cloudy', pouring: 'Heavy rain', rainy: 'Rain', snowy: 'Snow', 'snowy-rainy': 'Sleet', sunny: 'Sunny', windy: 'Windy', 'windy-variant': 'Windy' }[s] || (s || '').replace(/_/g, ' '));
      $('hwx').innerHTML = w ? `${this._icon(w.state, 32)}<div class="hwt"><div class="hcn">${E(cond(w.state))}</div><div class="hcs">Weather</div></div><div class="hwv"><div class="hwn">${w.attributes.temperature != null ? Number(w.attributes.temperature).toFixed(1) : '—'}<small>°C</small></div>${w.attributes.humidity != null ? `<div class="hcs"><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(w.attributes.humidity)}%</div>` : ''}</div>` : '<div class="hcs">No weather</div>';
      if ($('hal')) { const i = this._alInfo(); const col = !i ? RGB.grey : i.cls === 'disarmed' ? RGB.green : i.cls === 'home' || i.cls === 'wait' ? RGB.amber : RGB.red;
        $('hal').innerHTML = `<ha-icon class="hsi" icon="${i ? i.icon : 'mdi:shield'}" style="color:rgb(${col})"></ha-icon><div class="hcn">Alarm</div><div class="hcs" style="color:rgb(${col})">${E(i ? ({ disarmed: 'Off', home: 'Home', away: 'Away', wait: 'Arming', trig: 'TRIGGERED' }[i.cls] || i.label) : '—')}</div>`;
        $('hal').classList.toggle('trig', !!(i && i.cls === 'trig')); }
      const sm = [];
      if (this._cars.length) { const cs = this._cars.map((_, i) => this._carInfo(i)), soc = cs.map(x => x.soc).filter(v => v != null), lo = soc.length ? Math.min(...soc) : null, chg = cs.some(x => x.charging), col = lo == null ? RGB.grey : lo < 20 ? RGB.red : lo < 50 ? RGB.amber : RGB.green;
        sm.push(`<div class="card hc hsm2" data-act="car" data-i="0"><ha-icon class="hsi" icon="${chg ? 'mdi:car-electric' : 'mdi:car'}" style="color:rgb(${col})"></ha-icon><div><div class="hcn">${this._cars.length > 1 ? 'Cars' : E(this._cars[0].name || 'Car')}</div><div class="hcs">${cs.map(x => `<span${x.charging ? ' style="color:rgb(' + RGB.green + ')"' : ''}>${x.soc != null ? Math.round(x.soc) + '%' : '—'}</span>`).join(' · ')}${chg ? ' · charging' : ''}</div></div></div>`); }
      (c.tfl_lines || []).slice(0, this._cars.length ? 1 : 2).forEach(id => {
        const l = this._tfl && [].concat(this._tfl.lines || []).find(x => x.id === id), t = this._tflInfo(id, l), col = { ok: RGB.green, minor: RGB.amber, bad: RGB.red, idle: RGB.grey }[t.cls] || RGB.grey;
        const lc = { bakerloo: '#B36305', central: '#E32017', circle: '#FFD300', district: '#00782A', 'hammersmith-city': '#F3A9BB', jubilee: '#A0A5A9', metropolitan: '#9B0056', northern: '#000000', piccadilly: '#003688', victoria: '#0098D4', 'waterloo-city': '#95CDBA', elizabeth: '#6950A1' }[id] || '#888';
        const word = !this._tfl ? (this._tflErr ? 'No status' : '…') : t.w ? ({ 'Good Service': 'Good service', 'Minor Delays': 'Minor delays', 'Severe Delays': 'Severe delays' }[t.w.statusSeverityDescription] || t.w.statusSeverityDescription) : 'No status';
        sm.push(`<div class="card hc hsm2" data-act="tfl"><span class="hln" style="background:${lc};box-shadow:0 0 0 4px rgba(${col},.3)"></span><div><div class="hcn">${E((l && l.name) || id.replace(/-/g, ' ').replace(/^./, x => x.toUpperCase()))}</div><div class="hcs" style="color:rgb(${col})">${E(word)}</div></div></div>`);
      });
      const nCt = sm.length; // cars + TfL cards go after energy + internet
      if (c.energy) { const L = this._enLive();
        sm.push(`<div class="card hc hsm2" data-act="en"><ha-icon class="hsi" icon="mdi:lightning-bolt" style="color:${L ? L.col : 'var(--sub)'}"></ha-icon><div><div class="hcn">Energy</div><div class="hcs">${L ? `<span style="color:${L.col}">${L.pw.replace(/<\/?small>/g, ' ').trim()}</span>${L.cost != null ? ' · £' + L.cost.toFixed(2) + ' today' : ''}` : '—'}</div></div></div>`); }
      if (c.internet) { const N = c.internet, d = this._netVal(N.download), u = this._netVal(N.upload), bl = this._netBlocked() === true, off = bl || (d == null && u == null);
        sm.push(`<div class="card hc hsm2" data-act="net"><ha-icon class="hsi" icon="${off ? 'mdi:web-off' : 'mdi:web'}" style="color:rgb(${bl ? RGB.amber : off ? RGB.red : RGB.blue})"></ha-icon><div><div class="hcn">Internet</div><div class="hcs">${bl ? 'Paused' : off ? 'Offline' : `<ha-icon icon="mdi:arrow-down"></ha-icon>${this._netFmt(d)} <ha-icon icon="mdi:arrow-up"></ha-icon>${this._netFmt(u)}`}</div></div></div>`); }
      $('hg2').innerHTML = sm.slice(nCt).concat(sm.slice(0, nCt)).join(''); $('hg2').hidden = !sm.length;
      this._renderEv(now);
    }
    _renderEv(now) {
      const c = this._c, $ = this._$;
      if ($('hev')) {
        const evs = this._events, ev = evs && evs.find(e => e.f > now), cal = ev && (c.calendars || [])[ev.ci], col = ev ? this._calColor(ev.ci) : 'var(--line)';
        const tm = d => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        const more = ev ? evs.filter(e => e.f > now && e !== ev).length : 0, bd = d => `<span class="hevb" style="--c:${col}"><i>${E(d.toLocaleDateString('en-GB', { weekday: 'short' }).toUpperCase())}</i><b>${d.getDate()}</b></span>`;
        $('hev').innerHTML = !evs ? '<div class="hcs">Loading calendar…</div>' : !ev ? bd(now).replace('--c:' + col, '--c:var(--sub)') + '<div class="hevx"><div class="hcn">Nothing coming up</div><div class="hcs">Next two weeks are clear</div></div>'
          : `${bd(ev.s)}<div class="hevx"><div class="hcn">${E(ev.title)}</div><div class="hcs">${ev.allDay ? 'All day' : ev.s <= now ? 'Now · until ' + tm(ev.f) : tm(ev.s)}${cal ? ` · ${E(cal.name || '')}` : ''}${ev.loc ? ' · ' + E(ev.loc.split('\n')[0]) : ''}</div></div>${more ? `<span class="hevm">+${more}</span>` : ''}`;
      }
    }
    _renderTfl() { if (!this._built || !this._hass) return; if (this._wl) this._renderW(); else if (this._mode === 'home') this._renderHomeTop(); else if (this._$('chips')) this._$('chips').innerHTML = this._chips(true); }
    _renderNet() { this._renderTfl(); }
    _renderEnergy() { this._renderTfl(); }
    _val(id, digits) { const e = id && this._st(id), v = e && NUM(e.state); return v == null ? null : (digits != null ? v.toFixed(digits) : Math.round(v)); }
    _render() { if (this._mode === 'home') this._renderHome(); else this._renderRoom(); }
    /* ---------- home view ---------- */
    _renderHome() {
      const c = this._c, $ = this._$; if (this._wl) return this._renderW();
      const n = c.name || (this._hass.user && this._hass.user.name ? this._hass.user.name.split(' ')[0] : '');
      $('hwel').textContent = 'Welcome' + (n ? ' ' + n : '');
      $('havs').innerHTML = (c.people || []).map((_, i) => { const x = this._pInfo(i), t = x.p.tracker && this._st(x.p.tracker), home = t && t.state === 'home', unk = !t || /unknown|unavailable/.test(t.state);
        return `<button class="hav" data-act="ppl" data-i="${i}" title="${E(x.name + ' · ' + x.where)}">${x.pic ? `<img src="${E(x.pic)}" alt="">` : `<span class="ph">${E((x.name || '?').charAt(0))}</span>`}<span class="bdg" style="background:${home ? '#22a06b' : unk ? '#8a8f98' : '#3b82f6'}"><ha-icon icon="${home ? 'mdi:home' : unk ? 'mdi:help' : 'mdi:map-marker'}"></ha-icon></span></button>`; }).join('');
      this._renderHomeTop();
      $('floors').innerHTML = (c.rooms || []).map(f => `<div class="sec">${E(f.name)}</div><div class="g2" style="margin-top:10px">${(f.rooms || []).map(r => {
        const on = ids(r.lights).filter(l => (this._st(l.entity) || {}).state === 'on').length, t = this._val(r.temperature, 1);
        const sub = [t != null ? t + '°' : '', on ? on + ' on' : ''].filter(Boolean).join(' · ') || (ids(r.lights).length ? 'Lights off' : '');
        return `<div class="card mc2 rt${on ? ' lit' : ''}" data-act="rnav" data-p="${E(r.path)}"><div class="mrow"><span class="msh"><ha-icon icon="${E(r.icon || 'mdi:door')}"></ha-icon></span><div class="mx"><div class="mp">${E(r.name)}</div>${sub ? `<div class="ms">${E(sub)}</div>` : ''}</div></div></div>`; }).join('')}</div>`).join('');
    }
    /* ---------- home view: widgets layout (layout: widgets) ---------- */
    _renderW() {
      const c = this._c, $ = this._$, now = new Date(); if (!$ || !$('wgr')) return;
      const n = c.name || (this._hass.user && this._hass.user.name ? this._hass.user.name.split(' ')[0] : ''), h = now.getHours();
      $('wgr').innerHTML = `${h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'}${n ? ', ' + E(n) : ''}`;
      $('wdt').textContent = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
      const w = this._st(c.weather), wa = w ? w.attributes : {}, sun = this._st(c.sun), up = sun && sun.state === 'above_horizon', sev = sun && new Date(sun.attributes[up ? 'next_setting' : 'next_rising']);
      const fl = window.__HPC_FEELS ? window.__HPC_FEELS(wa) : (wa.apparent_temperature != null ? wa.apparent_temperature : null);
      const wxt = w ? [WXL[w.state] || w.state, fl != null ? 'feels ' + Math.round(fl) + '°' : ''].filter(Boolean).join(' · ') : '';
      $('wwx').title = wxt;
      $('wwx').innerHTML = w ? `<span class="wxc"><ha-icon icon="${WXI[w.state] || 'mdi:weather-partly-cloudy'}"></ha-icon>${wa.temperature != null ? Math.round(wa.temperature) + '°' : '—'}</span>${sev && !isNaN(sev) ? `<span class="wxc s"><ha-icon icon="mdi:weather-${up ? 'sunset-down' : 'sunset-up'}"></ha-icon>${sev.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span>` : ''}` : '';
      // status chips
      const ch = [], chip = (act, ic, col, txt, extra) => `<button class="chip wc" data-act="${act}"${extra || ''}><ha-icon icon="${ic}" style="color:rgb(${col})"></ha-icon><span${col !== RGB.grey ? ` style="color:rgb(${col})"` : ''}>${txt}</span></button>`;
      if (c.alarm) { const i = this._alInfo(); if (i) { const col = i.cls === 'disarmed' ? RGB.amber : i.cls === 'trig' ? RGB.red : RGB.green; ch.push(chip('alarm', i.icon, col, 'Alarm ' + E(({ disarmed: 'off', home: 'home', away: 'away', wait: 'arming', trig: 'TRIGGERED' }[i.cls] || i.label).toLowerCase ? ({ disarmed: 'off', home: 'home', away: 'away', wait: 'arming', trig: 'TRIGGERED' }[i.cls] || i.label) : ''))); }
        const ds = (c.alarm.doors || []).map(d => typeof d === 'string' ? { entity: d } : d), op = ds.filter(d => (this._st(d.entity) || {}).state === 'on');
        if (ds.length) ch.push(chip('alarm', op.length ? 'mdi:door-open' : 'mdi:door-closed', op.length ? RGB.red : RGB.green, op.length ? E(op.length === 1 ? (op[0].name || 'Door') + ' open' : op.length + ' doors open') : 'Doors shut')); }
      const lts = (c.rooms || []).flatMap(f => (f.rooms || []).flatMap(r => ids(r.lights).map(l => l.entity))).filter((x, i, a) => a.indexOf(x) === i), lon = lts.filter(id => (this._st(id) || {}).state === 'on').length;
      if (lts.length) ch.push(chip('rnav', lon ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline', lon ? RGB.yellow : RGB.grey, lon ? lon + (lon === 1 ? ' light on' : ' lights on') : 'Lights off', ` data-p="${E((c.shortcuts || []).some(x => x.path === 'lights') ? 'lights' : '')}"`));
      const hz = (c.heating || []).filter(x => { const e = this._st(x.entity); return e && e.attributes.hvac_action === 'heating'; });
      if ((c.heating || []).length) ch.push(chip(hz.length ? 'more' : 'more', 'mdi:fire', hz.length ? RGB.orange : RGB.grey, hz.length ? E(hz.length > 2 ? hz.length + ' zones heating' : hz.map(x => x.name).join(' & ')) : 'Heating idle', ` data-id="${E((hz[0] || c.heating[0]).entity)}"`));
      (c.tfl_lines || []).forEach(id => { const l = this._tfl && (this._tfl.lines || []).find(x => x.id === id), t = this._tflInfo(id, l), col = { ok: RGB.green, minor: RGB.amber, bad: RGB.red, idle: RGB.grey }[t.cls] || RGB.grey;
        const word = !this._tfl ? '…' : t.w ? ({ 'Good Service': 'Good service', 'Minor Delays': 'Minor delays', 'Severe Delays': 'Severe delays' }[t.w.statusSeverityDescription] || t.w.statusSeverityDescription) : 'No status';
        ch.push(chip('tfl', 'mdi:subway-variant', col, E(((l && l.name) || id.replace(/^./, x => x.toUpperCase())) + (word === 'Good service' ? '' : ' · ' + word.toLowerCase())))); });
      if (c.internet) { const N = c.internet, bl = this._netBlocked() === true, off = bl || (this._netVal(N.download) == null && this._netVal(N.upload) == null), le = N.latency && this._st(N.latency), lat = le ? parseFloat(le.state) : NaN;
        ch.push(chip('net', off ? 'mdi:web-off' : 'mdi:web', bl ? RGB.amber : off ? RGB.red : RGB.green, bl ? 'Internet paused' : off ? 'Offline' : !isNaN(lat) ? Math.round(lat) + ' ms' : 'Online')); }
      $('wch').innerHTML = ch.join('');
      // people
      $('wppl').innerHTML = `<div class="wt"><ha-icon icon="mdi:account-outline"></ha-icon>Home</div>` + (c.people || []).map((_, i) => { const x = this._pInfo(i), t = x.p.tracker && this._st(x.p.tracker), home = t && t.state === 'home', unk = !t || /unknown|unavailable/.test(t.state);
        const cols = ['#3b82f6', '#a855f7', '#e5484d', '#eab308', '#22a06b'];
        const h = this._pHl ? this._pHl(i) : null, stp = h && h.steps != null ? Math.max(0, Math.min(1, h.steps / h.goal)) : 0, R = 21, C = 2 * Math.PI * R;
        return `<div class="wp" data-act="ppl" data-i="${i}"><span class="wring"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="${R}" class="wrt"/>${h && h.steps != null ? `<circle cx="24" cy="24" r="${R}" class="wrv" style="stroke:${stp >= 1 ? '#22a06b' : '#3b82f6'}" stroke-dasharray="${(stp * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 24 24)"/>` : ''}</svg><span class="wav" style="background:${cols[i % 5]}">${x.pic ? `<img src="${E(x.pic)}" alt="">` : E((x.name || '?').charAt(0))}<i style="background:${home ? '#22a06b' : unk ? '#8a8f98' : '#3b82f6'}"></i></span></span><div class="wpx"><b>${E(x.name)} <small>· ${E(x.where)}</small></b>${this._wpFit(i, x)}</div></div>`; }).join('');
      // climate
      const cl = (c.heating || []).length ? c.heating.slice(0, 4).map(x => { const e = this._st(x.entity), a = e ? e.attributes : {}; return { id: x.entity, n: x.name || a.friendly_name, v: a.current_temperature, hot: a.hvac_action === 'heating' }; })
        : (c.rooms || []).flatMap(f => f.rooms || []).filter(r => r.temperature).filter((r, i, a) => a.findIndex(y => y.temperature === r.temperature) === i).slice(0, 4).map(r => ({ id: r.temperature, n: r.name, v: this._val(r.temperature, 1), hot: false }));
      $('wclim').innerHTML = `<div class="wt"><ha-icon icon="mdi:thermometer"></ha-icon>Climate${(c.heating || []).length ? this._wlg(c.heating_logo === undefined ? window.__HPC_GLOGO : c.heating_logo) : ''}</div><div class="wtm">${cl.map(x => `<div data-act="more" data-id="${E(x.id)}"><span>${E(x.n)}</span><b${x.hot ? ' class="hot"' : ''}>${x.v != null && !isNaN(x.v) ? Number(x.v).toFixed(1) + '°' : '—'}</b></div>`).join('')}</div>`;
      // cars + home charger
      if ($('wcar')) { const cs = this._cars.map((_, i) => this._carInfo(i)), hv = cs.find(x => x.hv);
        const ch2 = c.charger, hs = ch2 && this._st(ch2.start), hst = hs && /^\d\d:\d\d/.test(hs.state) ? hs.state.slice(0, 5) : null;
        const hvl = hv ? (hv.charging ? `${E(hv.name)} · ${hv.pw ? (Math.round(hv.pw * 10) / 10) + ' kW' : 'charging'}` : `${E(hv.name)}${hv.hv.sched && hst ? ' · from ' + hst : ' · plugged in'}`) : ch2 ? (hst ? 'Ready · from ' + hst : 'Ready') : '';
        $('wcar').innerHTML = `<div class="wt"><ha-icon icon="mdi:car-outline"></ha-icon>Cars</div>${cs.map((x, i) => { const col = x.soc == null ? '#8a8f98' : x.charging ? '#22a06b' : x.soc < 20 ? '#e5484d' : x.soc < 50 ? '#f0a43a' : '#22a06b';
          return `<div class="wcr" data-act="car" data-i="${i}"><div><b>${x.crest ? `<img class="wcl${x.inv ? ' inv' : ''}" src="${E(x.crest)}" alt="" onerror="this.remove()">` : ''}${E(x.name)}</b><span>${x.range != null ? Math.round(x.range) + ' ' + x.unit : x.soc != null ? Math.round(x.soc) + '%' : '—'}</span></div><div class="wbar"><i style="width:${x.soc || 0}%;background:${col}"></i></div></div>`; }).join('')}
          ${hvl ? `<div class="wfoot${hv && hv.charging ? ' chg' : ''}">${ch2 && ch2.logo ? `<img src="${E(ch2.logo)}" alt="" onerror="this.remove()">` : `<ha-icon icon="mdi:ev-station" style="--mdc-icon-size:14px"></ha-icon>`}<span>${hvl}</span></div>` : ''}`; }
      // energy
      if ($('wen')) { const L = this._enLive(), r = L && L.rate, rl = r == null ? '' : (r < 1 ? (Math.round(r * 1000) / 10).toString().replace(/\.0$/, '') + 'p/kWh' : '£' + r.toFixed(2) + '/kWh'), tag = r == null ? '' : r <= .15 ? '<b style="color:#22a06b">off-peak</b>' : r >= .3 ? '<b style="color:#e5484d">peak</b>' : '';
        $('wen').innerHTML = `<div class="wt"><ha-icon icon="mdi:lightning-bolt-outline"></ha-icon>Energy${this._wlg(c.energy.logo === undefined ? 'https://raw.githubusercontent.com/home-assistant/brands/master/custom_integrations/octopus_energy/icon.png' : c.energy.logo)}</div>${rl ? `<div class="wln">${rl}${tag ? ' · ' + tag : ''}</div>` : ''}<div class="wbig" style="color:${L ? L.col : 'inherit'}">${L ? L.pw : '—'}</div>${L && L.p != null ? (() => { const pct = Math.min(100, L.p / 1000 / (Number(c.energy.max_power) || 10) * 100); return `<div class="web"><i style="width:${pct.toFixed(1)}%;background-size:${pct > 0 ? (10000 / pct).toFixed(0) : 100}% 100%"></i></div>`; })() : ''}<div class="wln">${L && L.cost != null ? 'Today £' + L.cost.toFixed(2) : ''}${L && L.e != null ? ' · ' + Math.round(L.e) + ' kWh' : ''}</div>`; }
      this._renderEv(now);
      // rooms, one swipeable strip per floor
      $('wfl').innerHTML = (c.rooms || []).map(f => `<div class="wsec">${E(f.name)}</div><div class="wrm">${(f.rooms || []).map(r => {
        const on = ids(r.lights).filter(l => (this._st(l.entity) || {}).state === 'on').length, t = this._val(r.temperature, 0);
        const sub = [t != null ? t + '°' : '', ids(r.lights).length ? (on ? on + ' on' : 'off') : ''].filter(Boolean).join(' · ');
        return `<div class="card wr${on ? ' on' : ''}" data-act="rnav" data-p="${E(r.path)}"><span class="wri"><ha-icon icon="${E(r.icon || 'mdi:door')}"></ha-icon></span><b>${E(r.name)}</b><span>${E(sub || ' ')}</span></div>`; }).join('')}</div>`).join('');
      // bottom tab bar
      const nav = c.shortcuts || [];
      $('wtab').innerHTML = `<button class="on" data-act="noop"><ha-icon icon="mdi:home"></ha-icon><span>Home</span></button>` + nav.slice(0, 6).map(x => `<button data-act="rnav" data-p="${E(x.path)}"><ha-icon icon="${E(x.icon)}"></ha-icon><span>${E(x.name)}</span></button>`).join('');
    }
    /* ---------- room view ---------- */
    _renderRoom() {
      const c = this._c, r = c.room, $ = this._$;
      $('chips').innerHTML = this._chips(true);
      const lts = ids(r.lights), on = lts.filter(l => (this._st(l.entity) || {}).state === 'on').length, t = this._val(r.temperature, 1);
      $('rsub').textContent = [t != null ? t + '°' : '', lts.length ? (on ? on + ' of ' + lts.length + ' lights on' : 'Lights off') : ''].filter(Boolean).join(' · ');
      this._renderGraphs();
      this._renderHeat();
      if ($('lts')) $('lts').innerHTML = lts.map(l => this._lightCard(l)).join('');
      if ($('rems')) $('rems').innerHTML = (r.remotes || []).map((x, i) => this._remoteCard(x, i)).join('');
      if ($('sws')) $('sws').innerHTML = ids(r.switches).map(x => this._switchCard(x)).join('');
      if ($('sns')) $('sns').innerHTML = ids(r.sensors).map(x => this._sensorCard(x)).join('');
      if ($('vals')) $('vals').innerHTML = ids(r.values).map(x => this._valueCard(x)).join('');
      if ($('mds')) $('mds').innerHTML = (r.media || []).map(m => this._mediaCard(typeof m === 'string' ? { entity: m } : m)).join('');
      if ($('devh')) $('devh').hidden = !(r.climate || lts.length || (r.switches || []).length || (r.remotes || []).length || (r.sensors || []).length || (r.values || []).length || c.vacuum || c.printer || this._cars.length || c.media_players.length);
    }
    _renderGraphs() {
      const el = this._$ && this._$('graphs'), r = this._c.room || {}; if (!el) return;
      const g = (id, name, icon, unit, col) => { if (!id) return ''; const e = this._st(id), v = e && NUM(e.state), pts = (this._hist[id] || []).concat(v != null ? [[Date.now(), v]] : []);
        let path = ''; if (pts.length > 1) { const t0 = Date.now() - 86400000, vs = pts.map(p => p[1]), lo = Math.min(...vs), hi = Math.max(...vs), sp = (hi - lo) || 1;
          path = pts.map((p, i) => `${i ? 'L' : 'M'}${((Math.max(t0, p[0]) - t0) / 86400000 * 300).toFixed(1)} ${(54 - (p[1] - lo) / sp * 44).toFixed(1)}`).join(''); }
        return `<div class="card mc2 gc" data-act="more" data-id="${E(id)}"><div class="gh"><div class="mp">${E(name)}</div><ha-icon icon="${icon}"></ha-icon></div><div class="gv">${v != null ? (unit === '%' ? Math.round(v) : v.toFixed(1)) : '—'}<small>${unit}</small></div>
          <svg viewBox="0 0 300 58" preserveAspectRatio="none">${path ? `<path d="${path}L300 58L0 58Z" fill="${col}" opacity=".14"/><path d="${path}" fill="none" stroke="${col}" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>` : ''}</svg></div>`; };
      el.innerHTML = g(r.temperature, 'Temperature', 'mdi:thermometer', '°C', '#f06a3c') + g(r.humidity, 'Humidity', 'mdi:water-percent', '%', '#3b82f6');
    }
    _climCard(id, name) {
      const e = this._st(id), p = this._pend || {};
      if (!e) return `<div class="card mc2 mh off"><div class="mrow"><span class="msh"><ha-icon icon="mdi:thermostat"></ha-icon></span><div class="mx"><div class="mp">${E(name || id)}</div><div class="ms">Not found</div></div></div></div>`;
      const a = e.attributes, on = e.state !== 'off' && e.state !== 'unavailable', heating = on && a.hvac_action === 'heating', tgt = on ? (p[id] ?? a.temperature) : null;
      const cur = a.current_temperature != null ? Number(a.current_temperature).toFixed(1) + '°' : '—', st = e.state === 'unavailable' ? 'Unavailable' : !on ? 'Off' : heating ? 'Heating' : 'Idle';
      return `<div class="card mc2 mh ${on ? 'on' : 'off'}${heating ? ' heating' : ''}" data-act="more" data-id="${E(id)}" style="--rgb:${heating ? RGB.orange : on ? RGB.amber : RGB.grey}">
        <div class="mrow"><span class="msh"><ha-icon icon="${heating ? 'mdi:fire' : on ? 'mdi:thermostat' : 'mdi:thermostat-off'}"></ha-icon></span><div class="mx"><div class="mp">${E(name || a.friendly_name || id)}</div><div class="ms">${E(st)} · ${cur} now${a.current_humidity != null ? ' · ' + Math.round(a.current_humidity) + '%' : ''}</div></div></div>
        <div class="mctl"><button class="pw" data-act="hpw" data-id="${E(id)}"><ha-icon icon="mdi:power"></ha-icon></button><button data-act="hdn" data-id="${E(id)}"><ha-icon icon="mdi:minus"></ha-icon></button><span class="tv">${tgt != null ? tgt + '°' : '—'}</span><button data-act="hup" data-id="${E(id)}"><ha-icon icon="mdi:plus"></ha-icon></button></div></div>`;
    }
    _lightCard(l) {
      const e = this._st(l.entity), on = e && e.state === 'on', b = e && e.attributes.brightness, na = !e || e.state === 'unavailable', pct = on && b ? Math.max(1, Math.round(b / 2.55)) : on ? 100 : 0;
      const st = !e ? 'Missing' : na ? 'Unavailable' : on ? (b ? pct + '%' : 'On') : 'Off', rgb = on && e.attributes.rgb_color ? e.attributes.rgb_color.join(',') : RGB.yellow;
      return `<div class="card mc2 vt ml${na ? ' na' : ''}" data-light="${E(l.entity)}" style="--rgb:${on ? rgb : RGB.grey}"><span class="msh"><ha-icon icon="${E(l.icon || (on ? 'mdi:lightbulb' : 'mdi:lightbulb-outline'))}"></ha-icon></span><div class="mp">${E(l.name || (e && e.attributes.friendly_name) || l.entity)}</div><div class="ms">${st}</div>${on ? `<i class="mbr" style="width:${pct}%"></i>` : ''}</div>`;
    }
    _remoteCard(x, i) {
      const e = this._st(x.entity), na = !e || e.state === 'unavailable', on = e && !/^(off|unavailable|unknown|standby)$/.test(e.state), a = (e && e.attributes) || {};
      const sub = na ? 'Unavailable' : !on ? 'Off' : a.app_name || a.source || (e.state === 'playing' ? 'Playing' : e.state === 'paused' ? 'Paused' : 'On');
      return `<div class="card mc2${na ? ' na' : ''}" data-act="frm" data-i="${i}" style="--rgb:${on ? RGB[x.color] || RGB.orange : RGB.grey}"><div class="mrow"><span class="msh"><ha-icon icon="${E(x.icon || 'mdi:remote-tv')}"></ha-icon></span><div class="mx"><div class="mp">${E(x.name || (e && e.attributes.friendly_name) || x.entity)}</div><div class="ms">${E(String(sub))}</div></div></div></div>`;
    }
    _openRemote(i) {
      const x = ((this._c.room || {}).remotes || [])[+i], pop = this._$('frmpop'); if (!x || !pop) return;
      const cfg = Object.assign({ type: 'custom:firemote-card' }, x); delete cfg.name; delete cfg.icon; delete cfg.color;
      pop.innerHTML = this._ph('closefrm', '', 'Remote', E(x.name || 'TV remote')) + '<div class="frmw" id="frmw"></div>';
      const w = this._$('frmw');
      if (!customElements.get('firemote-card')) w.innerHTML = '<div class="ms" style="padding:20px;text-align:center">Firemote card isn\'t loaded. Refresh the page.</div>';
      else { const el = document.createElement('firemote-card'); try { el.setConfig(cfg); el.hass = this._hass; w.appendChild(el); this._frm = el; } catch (err) { w.innerHTML = `<div class="ms" style="padding:20px">${E(err.message || String(err))}</div>`; } }
      this._$('frmov').classList.add('open');
    }
    _closeRemote() { const o = this._$('frmov'); if (o) o.classList.remove('open'); this._frm = null; const p = this._$('frmpop'); if (p) p.innerHTML = ''; }
    _switchCard(x) {
      const e = this._st(x.entity), on = e && e.state === 'on', na = !e || e.state === 'unavailable', pw = x.power && this._val(x.power, 1);
      return `<div class="card mc2${na ? ' na' : ''}" data-act="rsw" data-id="${E(x.entity)}" style="--rgb:${on ? RGB[x.color] || RGB.green : RGB.grey}"><div class="mrow"><span class="msh"><ha-icon icon="${E(x.icon || (on ? 'mdi:power-plug' : 'mdi:power-plug-off'))}"></ha-icon></span><div class="mx"><div class="mp">${E(x.name || (e && e.attributes.friendly_name) || x.entity)}</div><div class="ms">${!e ? 'Missing' : na ? 'Unavailable' : on ? 'On' + (pw != null ? ' · ' + pw + ' ' + (this._st(x.power).attributes.unit_of_measurement || '') : '') : 'Off'}</div></div></div></div>`;
    }
    _sensorCard(x) {
      const e = this._st(x.entity), on = e && e.state === 'on', na = !e || e.state === 'unavailable', dc = (e && e.attributes.device_class) || x.device_class || '';
      const mo = /motion|occupancy|presence|sound|vibration/.test(dc) || x.kind === 'motion', door = /door|window|opening|garage/.test(dc), alarmish = /smoke|gas|carbon_monoxide|moisture|safety|problem/.test(dc) || x.kind === 'alert';
      const word = na ? 'Unavailable' : mo ? (on ? 'Motion' : 'Clear') : door ? (on ? 'Open' : 'Closed') : alarmish ? (on ? 'Detected' : 'Clear') : (on ? 'On' : 'Off');
      const icon = x.icon || (mo ? (on ? 'mdi:motion-sensor' : 'mdi:motion-sensor-off') : door ? (on ? 'mdi:door-open' : 'mdi:door-closed') : alarmish ? 'mdi:alert-circle-outline' : 'mdi:checkbox-blank-circle-outline');
      return `<div class="card mc2 sn${on ? ' on' : ''}${mo ? ' mo' : ''}${na ? ' na' : ''}" data-act="more" data-id="${E(x.entity)}" style="--rgb:${on ? (mo ? RGB.amber : RGB.red) : RGB.grey}"><div class="mrow"><span class="msh"><ha-icon icon="${E(icon)}"></ha-icon></span><div class="mx"><div class="mp">${E(x.name || (e && e.attributes.friendly_name) || x.entity)}</div><div class="ms">${E(word)}${e && !na && e.last_changed ? ' · ' + AGO(e.last_changed) : ''}</div></div></div></div>`;
    }
    _valueCard(x) {
      const e = this._st(x.entity), v = e ? e.state : null, n = NUM(v), u = e && e.attributes.unit_of_measurement || '';
      const low = x.low != null && n != null && n <= x.low;
      const txt = !e ? 'Missing' : n != null ? (Math.abs(n) < 100 && n % 1 ? n.toFixed(1) : Math.round(n)) + (u ? (u === '%' ? '%' : ' ' + u) : '') : String(v).replace(/_/g, ' ').replace(/^./, s => s.toUpperCase());
      return `<div class="card mc2" data-act="more" data-id="${E(x.entity)}" style="--rgb:${low ? RGB.red : RGB[x.color] || RGB.blue}"><div class="mrow"><span class="msh"><ha-icon icon="${E(x.icon || 'mdi:information-outline')}"></ha-icon></span><div class="mx"><div class="mp">${E(x.name || (e && e.attributes.friendly_name) || x.entity)}</div><div class="ms"${low ? ' style="color:#e5484d;font-weight:600"' : ''}>${E(txt)}</div></div></div></div>`;
    }
    _mediaCard(m) {
      const e = this._st(m.entity), name = m.name || (e && e.attributes.friendly_name) || m.entity;
      if (!e) return `<div class="card mc2 md off"><div class="mrow"><span class="art"><ha-icon icon="mdi:speaker-off"></ha-icon></span><div class="mx"><div class="mp">${E(name)}</div><div class="ms">Not found</div></div></div></div>`;
      const a = e.attributes, live = e.state === 'playing' || e.state === 'paused', playing = e.state === 'playing', na = /unavailable|off/.test(e.state), ctl = live ? (this._ctl(e) || e) : e;
      const sub = na ? (e.state === 'off' ? 'Off' : 'Unavailable') : live ? [a.media_title, a.media_artist].filter(Boolean).join(' · ') || (playing ? 'Playing' : 'Paused') : 'Idle';
      const vol = Math.round(((ctl.attributes.volume_level) || 0) * 100), art = live && a.entity_picture;
      return `<div class="card mc2 md${art ? ' art2' : ''}${na ? ' off' : ''}" data-act="rmd" data-id="${E(m.entity)}">${art ? `<div class="bg" style="background-image:url('${E(a.entity_picture)}')"></div>` : ''}
        <div class="mrow">${art ? `<img class="art" src="${E(a.entity_picture)}" alt="">` : `<span class="art"><ha-icon icon="${E(m.icon || (a.device_class === 'tv' ? 'mdi:television' : 'mdi:speaker'))}"></ha-icon></span>`}<div class="mx"><div class="mp">${E(name)}</div><div class="ms">${E(sub)}</div></div></div>
        <div class="mctl" data-act="noop"><ha-icon class="vi" icon="mdi:volume-${vol < 1 ? 'off' : vol < 50 ? 'medium' : 'high'}"></ha-icon><input type="range" min="0" max="100" value="${vol}" data-vol="${E(ctl.entity_id)}">
          <button data-act="rmc" data-svc="media_previous_track" data-id="${E(ctl.entity_id)}"><ha-icon icon="mdi:skip-previous"></ha-icon></button><button class="pp" data-act="rmc" data-svc="media_play_pause" data-id="${E(ctl.entity_id)}"><ha-icon icon="${playing ? 'mdi:pause' : 'mdi:play'}"></ha-icon></button><button data-act="rmc" data-svc="media_next_track" data-id="${E(ctl.entity_id)}"><ha-icon icon="mdi:skip-next"></ha-icon></button></div></div>`;
    }
    _mdProg() {}
    _click(e) {
      const path = e.composedPath(), t = path.find(n => n.dataset && n.dataset.act), act = t && t.dataset.act;
      if (act === 'rback') { if (history.length > 1) history.back(); else this._nav(''); return; }
      if (act === 'rnav') { this._nav(t.dataset.p); return; }
      if (act === 'rsw') { this._hass.callService('homeassistant', 'toggle', { entity_id: t.dataset.id }); return; }
      if (act === 'rmc') { this._hass.callService('media_player', t.dataset.svc, { entity_id: t.dataset.id }); return; }
      if (act === 'rmd') { this._npPref = t.dataset.id; this._npEntity = t.dataset.id; this._npOpenUp(); return; }
      if (act === 'frm') { this._openRemote(t.dataset.i); return; }
      if (act === 'closefrm') { if (t.id === 'frmov' && path[0] !== t) return; this._closeRemote(); return; }
      if (act === 'noop') return;
      super._click(e);
    }
    _nav(p) {
      const base = '/' + location.pathname.split('/').filter(Boolean)[0];
      const to = !p ? base : p.startsWith('/') ? p : base + '/' + p;
      history.pushState(null, '', to); window.dispatchEvent(new CustomEvent('location-changed'));
    }
  }
  customElements.define('home-room-card', HomeRoomCard);
});
window.customCards = window.customCards || [];
window.customCards.push({ type: 'home-room-card', name: 'Home Room Card', description: 'Room-by-room phone dashboard (home view and room views)' });
