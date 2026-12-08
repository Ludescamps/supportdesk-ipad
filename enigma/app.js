/* Enigma — © 2026 Patcher. Code de Enigma.html, placé dans un fichier séparé pour la politique de sécurité de SupportDesk. */
(() => {
  const isChat = new URLSearchParams(window.location.search).get('vue') === 'messagerie';
  const views = {"machine":{"css":"\n:root{color-scheme:dark;--bg:#171c19;--surface:#1f2520;--surface-2:#272d26;--cream:#f0ede3;--muted:#a3a99c;--gold:#d9bd7c;--line:#384034;--paper:#e9e5d8;--ink:#2c342c;--mono:ui-monospace,SFMono-Regular,Consolas,\"Liberation Mono\",monospace;--sans:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;--serif:Georgia,\"Times New Roman\",serif}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nhtml{scroll-behavior:smooth;scroll-padding:24px}\nbody{margin:0;color:var(--cream);font-family:var(--sans);font-size:14px;line-height:1.5;background:radial-gradient(ellipse at 15% 16%,#28302555,transparent 45%),var(--bg);-webkit-font-smoothing:antialiased}\nbutton,input,select,textarea{font:inherit}\nbutton,a,input,select,textarea,summary{-webkit-tap-highlight-color:transparent}\nbutton{border:0;cursor:pointer;background:none;color:inherit}\nbutton:disabled{cursor:default;opacity:.42}\na{color:inherit}\nbutton,select,a,summary{touch-action:manipulation}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible,[tabindex]:focus-visible{outline:2px solid var(--gold);outline-offset:4px}\nbutton:disabled:hover{transform:none}\nsvg{display:block;width:18px;height:18px;flex-shrink:0}\n[data-icon]{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0}\nh1,h2,h3,p{margin:0}\n.page-shell{max-width:1376px;margin:auto;padding:0 40px}\n.site-header{min-height:102px;display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:1px solid var(--line)}\n.brand{display:flex;gap:13px;align-items:center;text-decoration:none}\n.brand-mark{display:flex;align-items:center;justify-content:center;width:43px;height:43px;border:1px solid #7b795c;border-radius:2px;color:var(--gold);font:34px/.9 var(--serif);box-shadow:inset 0 0 0 3px var(--bg),inset 0 0 0 4px #7b795c44}\n.brand strong{display:block;font:600 21px/1.1 var(--serif);letter-spacing:4px}\n.brand small{display:block;margin-top:6px;font:8px/1 var(--mono);letter-spacing:1.65px;color:var(--muted)}\n.site-header nav{display:flex;align-items:center;gap:24px}\n.quiet-button,.text-button,.paper-button,.machine-action{display:inline-flex;align-items:center;justify-content:center;gap:7px;line-height:1.4}\n.quiet-button{padding:10px 0;font-size:12px;color:#c1c6b9}\n.quiet-button:hover,.text-button:hover{color:var(--cream)}\n.quiet-button svg{width:16px;height:16px}\n.quiet-button[aria-pressed=true]{color:var(--gold)}\n.intro{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:43px 0 36px}\n.eyebrow{font:9px/1.5 var(--mono);letter-spacing:1.8px;color:var(--gold);display:flex;align-items:center;gap:11px}\n.tiny-line{display:inline-block;width:23px;height:1px;background:var(--gold)}\nh1{margin-top:13px;font:normal clamp(35px,3.3vw,49px)/1.13 var(--serif);letter-spacing:-1.5px}\nh1 em{color:#d6d2bb;font-weight:normal}\n.intro-copy{margin-top:15px;font-size:12px;color:var(--muted);line-height:1.7}\n.model-stamp{display:flex;align-items:center;gap:9px;white-space:nowrap;border:1px solid #46503e;padding:10px 12px;border-radius:3px;color:#bec6af;font:9px/1 var(--mono);letter-spacing:.7px;align-self:flex-start;margin-top:29px}\n.status-dot{display:inline-block;flex-shrink:0;width:5px;height:5px;border-radius:50%;background:#a2b883;box-shadow:0 0 7px #a2b88333;vertical-align:middle}\n.stamp-divider{width:1px;height:10px;background:#46503e;margin:0 1px}\n.workspace{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:30px;align-items:start}\n.machine-column,.message-column{min-width:0}\n.section-heading{display:flex;justify-content:space-between;gap:12px;align-items:center;min-height:42px;margin-bottom:7px}\n.section-heading h2{font:500 10px/1.5 var(--mono);letter-spacing:1.8px;white-space:nowrap;color:#d3d5c9}\n.section-number{font-size:9px;color:#7e8977;margin-right:10px}\n.text-button{padding:5px 0;color:var(--gold);font-size:11px;text-align:left}\n.text-button svg{width:14px;height:14px}\n.text-button.small{font-size:10px}\n.wood-case{position:relative;padding:16px;border:1px solid #866242;border-radius:13px;background:repeating-linear-gradient(3deg,transparent 0px,#1b0f0925 1px,transparent 2px,transparent 7px),repeating-linear-gradient(179deg,#89644118 0px,#3f291818 3px,#a17b4d18 5px,#51362033 7px),linear-gradient(110deg,#59412d,#78573a 28%,#5b412c 64%,#745235);box-shadow:inset 0 1px 1px #d7ad6e55,inset 0 -3px 4px #1a0b0799,0 16px 35px #0003}\n.machine-body{position:relative;padding:28px 30px 18px;border:1px solid #10130f;border-radius:5px;background:radial-gradient(ellipse at 45% 0,#35382e66,transparent 70%),repeating-linear-gradient(92deg,#ffffff01 0px,#ffffff01 1px,transparent 1px,transparent 4px),#20231e;box-shadow:inset 0 1px 2px #e7e1c729,inset 0 -1px 0 #4e503c55,0 3px 6px #120c0799}\n.screw{position:absolute;width:9px;height:9px;border:1px solid #15170f;border-radius:50%;background:linear-gradient(45deg,#383b30 0%,#777864 43%,#181b15 46%,#181b15 56%,#595d48 60%,#3b4031 100%);box-shadow:0 1px 1px #0008}\n.screw-tl{top:10px;left:10px}.screw-tr{top:10px;right:10px}.screw-bl{bottom:10px;left:10px}.screw-br{bottom:10px;right:10px}\n.machine-top{display:flex;align-items:center;justify-content:space-between;padding-bottom:22px}\n.metal-plaque{display:flex;align-items:center;gap:15px;padding:6px 12px 5px;border:1px solid #8f7f53;border-radius:2px;background:linear-gradient(135deg,#c3ae78,#a28e5c 65%,#c7b984);color:#26291e;font:600 19px/1.1 var(--serif);letter-spacing:3px;box-shadow:0 2px 3px #0005,inset 0 0 0 2px #25251955}\n.metal-plaque small{border-left:1px solid #615c3c77;padding-left:13px;font:12px var(--serif)}\n.serial-label{text-align:right;font:7px/1.9 var(--mono);letter-spacing:1.1px;color:#8d947f}\n.serial-label b{font-weight:400;color:#afb39b}\n.rotor-section{max-width:366px;margin:0 auto 23px}\n.rotor-bank{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:23px;max-width:318px;margin:auto}\n.rotor-card{text-align:center;min-width:0}\n.rotor-name{color:#c6c8af;font:10px/1.3 var(--mono);letter-spacing:1px;margin-bottom:10px}\n.rotor-name small,.rotor-name span{display:block;color:#818b77;font-size:7px;letter-spacing:1.1px;margin-top:3px}\n.rotor-window{position:relative;margin:auto;max-width:68px;height:91px;overflow:hidden;border:3px solid #11150f;border-radius:6px;background:linear-gradient(90deg,#26291e,#6a6c53 15%,#686b50 75%,#292d21);box-shadow:0 0 0 1px #494d38,inset 0 6px 14px #000b,inset 0 -6px 14px #000b,0 2px 3px #0006;display:flex;flex-direction:column;align-items:center;justify-content:center}\n.rotor-window:after{content:\"\";position:absolute;inset:0 0 0 auto;width:8px;border-left:1px solid #1d2118;background:repeating-linear-gradient(0deg,#2a2d23 0px,#2a2d23 3px,#77765b 3px,#77765b 4px);box-shadow:inset -2px 0 3px #0008}\n.rotor-side{height:22px;flex-shrink:0;color:#b6b69a;font:18px/22px var(--mono);opacity:.6;filter:blur(.35px);padding-right:7px}\n.rotor-current{align-self:stretch;flex-shrink:0;margin:0 9px 0 0;height:39px;border-top:1px solid #ece5c377;border-bottom:1px solid #e6dcb844;background:linear-gradient(#efead3,#cfc7a7);color:#23291d;text-shadow:0 1px #fff6;font:500 30px/37px var(--mono);box-shadow:0 0 6px #0007}\n.rotor-ring{margin-top:8px;color:#8c957f;font:8px/1.3 var(--mono);letter-spacing:.5px}\n\n\n\n\n\n.board-label{display:flex;align-items:center;gap:12px;margin:0 7px 14px;color:#8d957d}\n.board-label span{height:1px;flex:1;background:linear-gradient(90deg,transparent,#51583b88)}\n.board-label span:last-child{transform:rotate(180deg)}\n.board-label b{font:7px/1.3 var(--mono);letter-spacing:1.5px}\n.lampboard{display:flex;flex-direction:column;gap:12px;padding:0 4px 21px}\n.lamp-row,.key-row,.socket-row{display:flex;align-items:center;justify-content:center;gap:clamp(9px,1.22vw,18px)}\n.lamp{display:flex;align-items:center;justify-content:center;width:27px;height:27px;flex-shrink:0;border:1px solid #4e544044;border-radius:50%;background:radial-gradient(ellipse at 40% 30%,#33382b,#1c2018);color:#c3c8b0;font:500 14px/1 var(--mono);box-shadow:inset 0 1px 2px #0005,0 1px #42473155;transition:color .1s,background .1s,box-shadow .1s}\n.lamp.is-lit{border-color:#f5cd6999;background:radial-gradient(circle,#fff2ad,#f1ce6a 70%,#c8a34c);color:#4a3911;text-shadow:0 0 4px #fff4b9;box-shadow:0 0 10px #f1cf7999,0 0 25px #e8c56e33,inset 0 0 5px #fff5ba}\n.keyboard-divider{display:flex;justify-content:space-between;margin:0 5px 18px;padding-top:11px;border-top:1px solid #51583b66;color:#8e957e;font:7px/1.4 var(--mono);letter-spacing:1px}\n.keyboard{display:flex;flex-direction:column;gap:13px;padding-bottom:22px}\n.key-row{gap:clamp(6px,.9vw,13px)}\n.key{position:relative;display:flex;align-items:center;justify-content:center;flex:0 0 auto;width:42px;height:42px;border:2px solid #b8b8a4;border-radius:50%;background:radial-gradient(circle at 50% 20%,#2d312a,#1c2019);box-shadow:0 4px 0 #12150e,0 5px 0 1px #656a5266,0 7px 8px #0009,inset 0 0 0 2px #080c0877;color:#ebe9d9;font:500 17px/1 var(--mono);transition:transform .08s,box-shadow .08s,background .12s,border-color .12s;user-select:none}\n.key:hover{background:#414633;border-color:#e2d3a8;color:#fff8dd}\n.key:active,.key.is-pressed{transform:translateY(4px);box-shadow:0 1px 0 #12150e,0 2px 0 1px #656a5266,0 2px 4px #0008,inset 0 0 0 2px #080c0877;background:#474831;border-color:var(--gold);color:#f4dca3}\n.machine-foot{border-top:1px solid #51583b66;padding-top:13px;display:flex;align-items:center;justify-content:space-between;gap:12px;color:#929d80;font:7px/1.4 var(--mono);letter-spacing:.65px}\n.machine-foot\u003espan{display:flex;align-items:center;gap:7px}\n.machine-action{font:9px/1.4 var(--sans);color:#b3bba3;padding:3px 0}\n.machine-action svg{width:14px;height:14px}\n.machine-action:hover{color:var(--gold)}\n\n\n\n\n\n.plug-count{background:#353d2d;color:#b9c39f;border-radius:3px;padding:3px 6px;font:8px var(--mono);margin-left:1px}\n\n\n\n.plug-help{font-size:11px;line-height:1.6;color:var(--muted);margin:12px 0 15px}\n.plugboard{position:relative;padding:8px 0 12px;isolation:isolate;overflow:hidden}\n#plug-wires{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;overflow:visible}\n#plug-wires path{stroke-linecap:round;filter:drop-shadow(0 2px 1px #0009)}\n#plug-sockets{position:relative;z-index:1;display:flex;flex-direction:column;gap:17px}\n.socket-row{gap:clamp(10px,1.4vw,20px)}\n.socket{width:30px;height:40px;flex:0 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;color:#b4bda4;position:relative;padding:0}\n.socket-hole{display:block;width:15px;height:15px;border:2px solid #697058;border-radius:50%;background:#0d110b;box-shadow:0 1px 0 #82906b44,inset 0 1px 3px #000}\n.socket-letter{font:10px/1 var(--mono)}\n.socket:hover .socket-hole{border-color:var(--gold)}\n.socket.is-selected .socket-hole{border-color:var(--gold);background:#b39854;box-shadow:0 0 8px #d9bd7c66}\n.socket.is-selected{color:var(--gold)}\n.socket.is-connected .socket-hole{border-color:var(--wire-color,var(--gold));background:var(--wire-color,var(--gold));box-shadow:0 0 0 3px #151a12,inset 0 0 0 3px #0005}\n.socket.is-connected .socket-letter{color:var(--wire-color,var(--gold))}\n.plug-footer{margin-top:12px;display:flex;gap:15px;align-items:center;justify-content:space-between}\n.plug-pairs{display:flex;flex-wrap:wrap;gap:6px;min-width:0}\n.plug-pair{display:inline-flex;align-items:center;gap:6px;border:1px solid #46503b;background:#272f22;color:var(--wire-color,var(--gold));border-radius:3px;padding:3px 6px;font:10px var(--mono)}\n.plug-pair svg{width:10px;height:10px}\n.plug-footer\u003e.text-button{flex-shrink:0}\n.subtle-note{font-size:10px;line-height:1.6;color:#8d9783}\n\n.under-machine{display:flex;align-items:center;justify-content:center;gap:7px;margin-top:15px;font-size:10px;color:#929d86}\n.under-machine svg{width:13px;height:13px}\n.message-card{position:relative;padding:22px 25px 18px;color:var(--ink);border-radius:5px;background:repeating-linear-gradient(90deg,#524e2f01 0px,#524e2f01 1px,transparent 1px,transparent 3px),linear-gradient(115deg,#f0edde,var(--paper));box-shadow:0 10px 30px #0002,inset 0 1px #fff8}\n.paper-header{display:flex;justify-content:space-between;align-items:center;padding-bottom:17px;border-bottom:1px solid #9e9d833d;margin-bottom:18px}\n.paper-eyebrow{font:9px/1.4 var(--mono);letter-spacing:1.4px;color:#6d7461}\n.paper-symbol{font-size:25px;line-height:1;color:#69735d}\n.message-input-wrap{position:relative}\n.message-input-wrap label,.output-heading h3{font-size:12px;font-weight:600;letter-spacing:-.1px}\n.letter-count{float:right;margin-top:4px;font:8px/1.3 var(--mono);letter-spacing:.5px;color:#828773}\n#message-input{width:100%;display:block;margin-top:10px;padding:11px 0 5px;resize:vertical;min-height:100px;max-height:350px;height:105px;border:0;border-radius:0;background:transparent;color:var(--ink);font:15px/1.8 var(--mono);letter-spacing:1px;caret-color:#5b6c46}\n#message-input::placeholder{color:#919480;font-size:14px;letter-spacing:0}\n#message-input:focus{outline-offset:6px}\n.input-note{font-size:9px;line-height:1.55;color:#7a806b;margin-top:6px;max-width:330px}\n.message-separator{display:flex;align-items:center;gap:10px;margin:20px 0 18px;color:#8a8e79;font:7px/1.5 var(--mono);letter-spacing:.6px}\n.message-separator:after{content:\"\";flex:1;height:1px;background:#a5aa9144}\n.message-separator svg{width:13px;height:13px}\n.output-heading{display:flex;align-items:center;justify-content:space-between}\n.group-toggle{display:flex;align-items:center;gap:6px;color:#758066;font-size:9px;padding:3px 0}\n.toggle-track{display:flex;align-items:center;padding:2px;width:24px;height:13px;border:1px solid #a5ac97;border-radius:10px;background:#d2d7c4}\n.toggle-track span{display:block;width:7px;height:7px;background:#7d8d67;border-radius:50%;transition:transform .15s}\n.group-toggle[aria-pressed=true] .toggle-track span{transform:translateX(10px);background:#52613e}\n.message-output{min-height:110px;max-height:260px;overflow:auto;margin-top:12px;padding:14px;border:1px solid #b9c1a45c;border-radius:3px;background:#d9dfc766;color:#485a35;font:16px/1.9 var(--mono);letter-spacing:2px;overflow-wrap:anywhere;white-space:pre-wrap;scrollbar-color:#9aa486 transparent;scrollbar-width:thin}\n.message-output.empty{font:italic 16px/1.8 var(--serif);letter-spacing:0;color:#7c886b;display:flex;align-items:center}\n.output-footer{display:flex;align-items:center;justify-content:space-between;margin-top:10px;gap:10px}\n.output-footer\u003espan{font:7px/1.4 var(--mono);letter-spacing:.7px;color:#8b907e}\n.paper-button{padding:4px 0;color:#5e6b51;font-size:10px;font-weight:500}\n.paper-button svg{width:13px;height:13px}\n.paper-button:hover:enabled{color:#1c2d18}\n.message-card button:focus-visible,.message-card textarea:focus-visible,.message-card [tabindex]:focus-visible{outline-color:#657a46}\n.decrypt-button{width:100%;display:flex;align-items:center;justify-content:center;gap:10px;margin-top:22px;padding:13px 15px;border-radius:3px;color:#eee8d4;background:#33432c;box-shadow:0 1px 0 #1c2a1c;font-size:11px;transition:background .15s}\n.decrypt-button\u003espan:last-child{margin-left:auto;font-size:16px}\n.decrypt-button\u003espan:nth-child(2){flex:1;text-align:left}\n.decrypt-button svg{width:15px;height:15px}\n.decrypt-button:hover:enabled{background:#485c3a}\n.decrypt-button:disabled{opacity:.5}\n.decrypt-hint{text-align:center;margin-top:9px;font-size:8px;color:#858b74}\n.paper-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px;padding-top:13px;border-top:1px solid #9e9d833d}\n.signal-card{padding:16px 19px;margin-top:16px;border:1px solid var(--line);border-radius:5px;background:#20271f}\n.signal-header{display:flex;align-items:center;justify-content:space-between;gap:12px}\n.signal-header h3{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:500;color:#c8cebd}\n.signal-dot{width:5px;height:5px;border-radius:50%;background:#8d9e70}\n.signal-card.has-signal .signal-dot{background:var(--gold);box-shadow:0 0 9px #d9bd7c66}\n.signal-header .text-button{color:#9eab8b}\n.signal-summary{display:flex;align-items:center;gap:14px;margin-top:12px}\n.signal-summary\u003espan{display:flex;justify-content:center;align-items:center;width:37px;height:38px;border:1px solid #4b573d;border-radius:3px;font:22px/1 var(--mono);color:#b1bda1}\n.signal-summary\u003espan:last-child{color:var(--gold);border-color:#665c3e;background:#4c453122}\n.signal-route{flex:1;display:flex;align-items:center;gap:7px;min-width:0}\n.signal-route i{height:1px;background:#4d5a3d;flex:1;min-width:6px}\n.signal-route i:last-child{position:relative}\n.signal-route i:last-child:after{content:\"\";width:5px;height:5px;border-top:1px solid #798b5e;border-right:1px solid #798b5e;position:absolute;right:0;top:-2px;transform:rotate(45deg)}\n.signal-route span{font:7px/1.4 var(--mono);letter-spacing:.4px;color:#9da88b;text-align:center;white-space:nowrap}\n.trace-details{margin-top:17px;padding-top:13px;border-top:1px solid var(--line)}\n.trace-details ol{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:4px}\n.trace-step{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:5px 7px;border-radius:2px;background:#151c1533;font:10px/1.5 var(--mono);color:#a9b59b}\n.trace-step span:last-child{color:#d5c692;white-space:nowrap}\n.key-summary{display:flex;align-items:flex-start;gap:10px;padding:18px 3px 0;color:#9daa8f}\n.key-summary\u003espan{padding-top:2px}\n.key-summary svg{width:15px;height:15px}\n.key-summary p{font-size:10px;flex:1;line-height:1.6}\n.key-summary strong{font:10px/1.6 var(--mono);color:#c5ceb7;font-weight:400;overflow-wrap:anywhere}\n.key-summary p button{display:block;padding:4px 0 0;color:#82936f;text-decoration:underline;text-underline-offset:3px;font-size:9px}\n.key-summary p button:hover{color:var(--gold)}\n.icon-button{display:flex;align-items:center;justify-content:center;width:30px;height:30px;flex-shrink:0;border:1px solid transparent;border-radius:3px;color:#a8b49a}\n.icon-button:hover{border-color:#4a573e;color:var(--gold);background:#323c2a66}\n.site-footer{display:flex;align-items:center;justify-content:space-between;gap:20px;margin-top:42px;padding:22px 0 30px;border-top:1px solid var(--line);color:#7c8973}\n.site-footer p{font:7px/1.6 var(--mono);letter-spacing:1px}\n.site-footer\u003espan{display:flex;align-items:center;gap:8px;font-size:9px}\n.site-footer .status-dot{width:4px;height:4px;opacity:.6}\n.modal{position:fixed;margin:auto;padding:30px;border:1px solid #5d6549;border-radius:9px;width:min(650px,calc(100% - 30px));max-height:calc(100dvh - 48px);overflow:auto;background:radial-gradient(ellipse at top left,#35402d44,transparent 70%),#20271f;color:var(--cream);box-shadow:0 30px 110px #000a;scrollbar-width:thin;scrollbar-color:#66734e #20271f}\n.modal::backdrop{background:#080d0bc9;backdrop-filter:blur(5px)}\n.modal-header{display:flex;align-items:flex-start;justify-content:space-between;gap:15px}\n.modal-header h2{font:normal 32px/1.15 var(--serif);letter-spacing:-.8px;margin-top:9px;color:#edead9}\n.modal-header .eyebrow{font-size:8px}\n.modal-header .icon-button{margin-top:-4px;margin-right:-5px}\n.modal-intro{color:#aab49b;font-size:12px;line-height:1.8;margin-top:17px;max-width:510px}\n.settings-rotors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin-top:24px}\n.setting-rotor{padding:15px 13px;border:1px solid #45523b;border-radius:5px;background:#17201666;min-width:0}\n.setting-rotor h3{font:9px/1.5 var(--mono);letter-spacing:1px;color:#c8ceaf;margin-bottom:13px;text-transform:uppercase}\n.setting-rotor .field-label+.field-label{margin-top:13px}\n.field-label{display:flex;flex-direction:column;gap:6px;color:#b6c0a4;font-size:10px}\n.field-label small{font-size:9px;line-height:1.55;color:#8c9b7a;font-weight:400}\n.field-label select,.field-label input{width:100%;min-width:0;padding:9px 10px;border:1px solid #546047;border-radius:3px;background:#131c12;color:#ece6cd;font:12px/1.4 var(--mono);accent-color:var(--gold)}\n.field-label select{cursor:pointer}\n.field-label input::placeholder{color:#6f7d63}\n.field-label select:hover,.field-label input:hover{border-color:#7d8967}\n.settings-other{display:grid;grid-template-columns:145px minmax(0,1fr);gap:18px;margin-top:19px}\n.settings-utility{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:24px;padding-top:16px;border-top:1px solid #3e4a34}\n.form-error{color:#f0ab98;font-size:11px;line-height:1.6;margin-top:14px;min-height:0}\n.form-error:empty{display:none}\n.settings-note{font-size:10px;line-height:1.6;color:#8e9c7c;margin-top:17px}\n.modal-actions{display:flex;justify-content:flex-end;align-items:center;gap:12px;margin-top:20px}\n.primary-button,.secondary-button{display:inline-flex;align-items:center;justify-content:center;gap:18px;min-height:41px;border-radius:3px;padding:10px 16px;font-size:11px;font-weight:600}\n.primary-button{background:#d0b477;color:#25311f;border:1px solid #dcc590;box-shadow:0 1px 2px #0003}\n.primary-button:hover{background:#e3c88c}\n.secondary-button{border:1px solid #506043;color:#bbc6ac;background:#26322266}\n.secondary-button:hover{background:#35442e}\n.guide-modal{max-width:590px}\n.guide-steps{display:flex;flex-direction:column;gap:22px;margin-top:28px}\n.guide-steps article{display:flex;gap:16px}\n.guide-steps article\u003espan{width:29px;flex-shrink:0;color:#a18f62;font:11px/1.9 var(--mono)}\n.guide-steps h3{font-size:13px;font-weight:500;color:#e0e4cf;margin-bottom:6px}\n.guide-steps p{font-size:12px;line-height:1.8;color:#abb69b}\n.guide-example{margin-top:25px;padding:20px;border:1px solid #635e3f;border-radius:5px;background:#bdad6922}\n.guide-example .eyebrow{font-size:8px}\n.example-equation{color:#ddcb99;font:22px/1.5 var(--mono);letter-spacing:2px;margin:8px 0}\n.example-equation span{color:#8b9a73;margin:0 5px}\n.guide-example\u003ep:last-of-type{font-size:10px;line-height:1.7;color:#a6b092}\n.guide-example .text-button{margin-top:9px}\n.guide-details{font-size:11px;color:#a9b79a;line-height:1.8;margin-top:20px;padding-top:15px;border-top:1px solid #3b4931}\n.guide-details summary{cursor:pointer;color:#c2cdb4;font-size:11px;font-weight:500}\n.guide-details p{margin-top:12px}\n.guide-sources a{text-underline-offset:3px;color:#d0bd87}\n.guide-start{margin-top:24px;width:100%}\n.toast{position:fixed;left:50%;bottom:27px;transform:translate(-50%,15px);z-index:100;max-width:min(540px,calc(100% - 32px));padding:13px 18px;border:1px solid #7a8960;border-radius:5px;background:#34412c;color:#eee9d3;box-shadow:0 6px 25px #0006;font-size:12px;line-height:1.6;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;text-align:center}\n.toast.visible,.toast.is-visible,.toast.show{opacity:1;transform:translate(-50%,0)}\n@media(min-width:1500px){.page-shell{padding:0 28px}.machine-body{padding-left:36px;padding-right:36px}.lamp-row{gap:19px}.key-row{gap:15px}.key{width:44px;height:44px}}\n@media(max-width:1150px){.page-shell{padding:0 27px}.workspace{gap:22px;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}.intro{padding-top:34px}.model-stamp{display:none}.machine-body{padding:25px 18px 17px}.wood-case{padding:12px}.key{width:36px;height:36px;font-size:15px}.key-row{gap:8px}.lamp-row{gap:13px}.lamp{width:25px;height:25px}.message-card{padding:21px 21px 17px}.paper-eyebrow{font-size:8px}.section-heading h2{font-size:9px;letter-spacing:1.1px}.section-heading .text-button{font-size:10px}.socket-row{gap:12px}.socket{width:27px}.rotor-section{margin-bottom:21px}.keyboard{gap:14px}.signal-route span{font-size:6px}}\n@media(max-width:900px){.page-shell{max-width:760px;padding:0 28px}.site-header{min-height:90px}.intro{padding:32px 0 26px}.intro-copy{font-size:12px}.workspace{grid-template-columns:minmax(0,1fr);gap:27px}.machine-body{padding:30px 38px 21px}.wood-case{padding:17px}.key{width:43px;height:43px;font-size:17px}.key-row{gap:15px}.lamp-row{gap:20px}.lamp{width:27px;height:27px}.rotor-bank{gap:30px}.rotor-section{margin-bottom:25px}.keyboard{gap:15px}.section-heading h2{font-size:10px;letter-spacing:1.6px}.section-heading .text-button{font-size:11px}.message-card{padding:25px 29px 20px}.message-column .section-heading{margin-bottom:9px}.message-input-wrap label,.output-heading h3{font-size:13px}#message-input{height:110px;font-size:16px}.message-output{font-size:18px;min-height:116px}.signal-card{padding:18px 23px}.signal-route span{font-size:8px}.socket-row{gap:20px}.socket{width:31px}.key-summary{padding-top:17px}.site-footer{margin-top:30px}}\n@media(max-width:600px){.page-shell{padding:0 18px}.site-header{min-height:81px;gap:12px}.brand{gap:10px}.brand-mark{width:36px;height:38px;font-size:30px}.brand strong{font-size:19px;letter-spacing:3px}.brand small{font-size:6px;letter-spacing:1px}.site-header nav{gap:15px}.quiet-button{font-size:10px;gap:6px}.quiet-button svg{width:15px;height:15px}.sound-button #sound-label{display:none}.intro{padding:29px 0 23px}.intro .eyebrow{font-size:7px;letter-spacing:1px;gap:8px}.tiny-line{width:16px}h1{font-size:36px;line-height:1.08;letter-spacing:-1.2px;max-width:420px}h1 em{display:block;margin-top:4px}.intro-copy{font-size:11px;line-height:1.8;max-width:350px;margin-top:13px}.section-heading{margin-bottom:5px;min-height:38px;gap:7px}.section-heading h2{font-size:9px;letter-spacing:1.25px}.section-number{font-size:8px;margin-right:7px}.section-heading .text-button{font-size:10px;gap:5px}.wood-case{padding:12px;border-radius:10px}.machine-body{padding:24px 15px 16px}.machine-top{padding-bottom:22px}.metal-plaque{font-size:16px;letter-spacing:2px;padding:6px 10px 5px;gap:11px}.metal-plaque small{font-size:10px;padding-left:10px}.serial-label{font-size:6px;letter-spacing:.6px}.screw{width:7px;height:7px}.screw-tl,.screw-tr{top:8px}.screw-bl,.screw-br{bottom:8px}.screw-tl,.screw-bl{left:8px}.screw-tr,.screw-br{right:8px}.rotor-bank{max-width:253px;gap:24px}.rotor-window{height:81px;width:56px}.rotor-current{font-size:27px;height:35px;line-height:33px}.rotor-side{height:20px;font-size:17px;line-height:20px}.rotor-name{font-size:9px}.rotor-ring{font-size:7px}.rotor-section{margin-bottom:20px}.board-label{margin-bottom:13px;gap:9px}.board-label b{font-size:6px;letter-spacing:1.15px}.lampboard{gap:12px;padding:0 0 18px}.lamp-row{gap:clamp(8px,2.3vw,15px)}.lamp{width:24px;height:24px;font-size:12px}.keyboard-divider{font-size:6px;letter-spacing:.8px;margin-bottom:16px}.key-row{gap:clamp(5px,1.25vw,10px)}.key{width:clamp(29px,7.7vw,40px);height:clamp(29px,7.7vw,40px);border-width:1.5px;font-size:14px;box-shadow:0 3px 0 #12150e,0 4px 0 1px #656a5266,0 5px 6px #0009,inset 0 0 0 1.5px #080c0877}.keyboard{gap:13px;padding-bottom:21px}.machine-foot{font-size:6px;letter-spacing:.5px}.machine-action{font-size:8px;gap:5px}.machine-action svg{width:12px;height:12px}.plug-count{font-size:7px}.plug-help{font-size:10px}.socket-row{gap:clamp(7px,2.3vw,15px)}.socket{width:25px;height:37px}.socket-hole{width:14px;height:14px}.socket-letter{font-size:9px}.under-machine{font-size:9px;line-height:1.6;gap:5px;text-align:center}.under-machine svg{width:12px;height:12px}.message-card{padding:21px 22px 17px}.paper-eyebrow{font-size:8px}.message-output{font-size:16px}.message-separator{font-size:6px}.decrypt-button{font-size:11px}.signal-card{padding:16px 18px}.signal-route span{font-size:7px}.site-footer{flex-direction:column;align-items:flex-start;gap:11px;padding-top:19px;margin-top:29px}.site-footer p{font-size:6px;letter-spacing:.9px}.site-footer\u003espan{font-size:8px}.modal{padding:24px 20px;width:calc(100% - 24px);max-height:calc(100dvh - 28px)}.modal-header h2{font-size:29px}.modal-intro{font-size:11px}.settings-rotors{gap:8px;margin-top:20px}.setting-rotor{padding:12px 9px}.setting-rotor h3{font-size:8px;letter-spacing:.4px}.field-label{font-size:9px;gap:5px}.field-label select,.field-label input{padding:9px 7px;font-size:12px}.field-label input{font-size:16px}.settings-other{grid-template-columns:95px minmax(0,1fr);gap:12px}.settings-utility{gap:11px;align-items:flex-start}.settings-utility .text-button{font-size:10px}.settings-utility svg{width:13px;height:13px}.modal-actions{gap:9px}.primary-button,.secondary-button{font-size:10px;gap:10px;padding:10px 12px}.guide-steps{gap:20px}.guide-steps article{gap:9px}.guide-steps h3{font-size:12px}.guide-steps p{font-size:11px}.guide-example{padding:16px}.example-equation{font-size:21px}.toast{bottom:18px;font-size:11px}}\n@media(max-width:370px){.page-shell{padding:0 12px}.intro .eyebrow{font-size:6px;letter-spacing:.8px}.brand-mark{width:31px;height:34px;font-size:27px}.brand strong{font-size:17px}.brand small{font-size:5.5px}.site-header nav{gap:12px}.quiet-button{font-size:9px}.wood-case{padding:10px}.machine-body{padding-left:12px;padding-right:12px}.key-row{gap:4px}.key{width:28px;height:28px;font-size:13px}.lamp-row{gap:9px}.lamp{width:22px;height:22px}.rotor-bank{max-width:225px;gap:23px}.serial-label{font-size:5px}.socket-row{gap:9px}.socket{width:23px}.message-card{padding:20px 18px 16px}.section-heading h2{letter-spacing:.8px}.section-heading .text-button{font-size:9px}.signal-route span{font-size:6px}.settings-rotors{gap:6px}.setting-rotor{padding:10px 7px}.modal{padding:21px 16px}.field-label select{padding:8px 4px}.settings-utility .text-button{font-size:9px}}\n@media(min-width:601px) and (max-width:900px){.key{width:clamp(34px,5.9vw,43px);height:clamp(34px,5.9vw,43px)}.key-row{gap:clamp(6px,1.45vw,15px)}}\n@media(min-width:371px) and (max-width:600px){.key{width:clamp(26px,7.3vw,40px);height:clamp(26px,7.3vw,40px)}.key-row{gap:clamp(3px,1vw,7px)}.lamp-row{gap:clamp(7px,2.05vw,13px)}}\n@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}\n\n/* Keep fieldset legends compact in the three-column mobile controls. */\n.setting-rotor legend{padding:0 5px;font:9px/1.5 var(--mono);letter-spacing:.5px;text-transform:uppercase;color:#c8ceaf}\n.paper-symbol svg{width:25px;height:25px;stroke-width:1.2}\n@media(max-width:600px){.setting-rotor legend{font-size:8px;letter-spacing:0}.setting-rotor select{font-size:11px;padding-left:5px;padding-right:2px}}\n\n@media(max-width:600px){.site-header{flex-wrap:wrap;justify-content:space-between;padding:15px 0;gap:12px}.site-header nav{gap:12px;flex-wrap:wrap}.site-header nav\u003ea{font-size:10px}}\n\n.site-header { min-height: 78px; }\n.intro { padding-block: 22px 18px; }\n.intro-copy { margin-top: 7px; }\n.machine-top { padding-bottom: 12px; }\n.rotor-section { margin-bottom: 12px; }\n.board-label { margin-bottom: 9px; }\n.lampboard { gap: 8px; padding-bottom: 13px; }\n.keyboard-divider { padding-top: 8px; margin-bottom: 12px; }\n.keyboard { gap: 10px; padding-bottom: 17px; }\n\n.front-panel {\n  position: relative;\n  margin-bottom: 12px;\n  border-top: 1px solid #535746;\n  box-shadow: inset 0 1px #0c110c, inset 0 -1px #55584966;\n  background: linear-gradient(172deg,#2c3027 0%,#171b16 13%,#191c17 88%,#22261e 100%);\n  padding: 11px clamp(8px,2%,15px) 7px;\n  border-radius: 1px 1px 4px 4px;\n}\n.front-panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.front-panel-head h3 {\n  font: 600 10px/1.35 var(--mono);\n  color: #dbd8c1;\n  text-transform: uppercase;\n  letter-spacing: 1.15px;\n}\n.front-panel-counter { display: flex; align-items: baseline; gap: 5px; color: #b3b59e; font: 9px/1.4 var(--mono); white-space: nowrap; }\n.front-panel-counter b { font-weight: 600; color: #e7ce93; }\n.front-panel-help { margin: 3px 0 4px; font: 11px/1.5 var(--sans); color: #bdc2ae; }\n.front-panel .plugboard { padding: 3px 0 8px; }\n.front-panel #plug-sockets { gap: 3px; }\n.front-panel .socket-row { gap: clamp(2px,1.5%,10px); }\n.front-panel .socket {\n  flex: 0 0 auto;\n  width: min(8.8%,36px);\n  height: 37px;\n  flex-direction: column-reverse;\n  gap: 3px;\n  border-radius: 3px;\n}\n.front-panel .socket-letter { font: 600 10px/1.15 var(--mono); color: #d9d8bf; }\n.front-panel .socket-hole {\n  position: relative;\n  width: 12px;\n  height: 12px;\n  margin-bottom: 6px;\n  background: radial-gradient(circle at 55% 63%,#24271f 0 18%,#0d100b 42% 72%,#5b5844 90%);\n  border: 2px solid #726e55;\n  box-shadow: 0 1px #c6b88944, inset 0 2px 3px #050605;\n}\n.front-panel .socket-hole::after {\n  content: \"\";\n  position: absolute;\n  left: 50%;\n  top: calc(100% + 3px);\n  transform: translateX(-50%);\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  border: 1px solid #79745b;\n  background: #090c09;\n}\n.front-panel .socket:is(:hover,:focus-visible) .socket-hole { border-color: #d9bd7c; }\n.front-panel .socket.is-selected .socket-hole { border-color: #ffe1a2; background: #d9bd7c; box-shadow: 0 0 0 2px #977244; }\n.front-panel .socket.is-connected .socket-hole { background: var(--wire-color); border-color: var(--wire-color); box-shadow: 0 0 0 2px #10120d, inset 0 0 0 2px #0005; }\n.front-panel .socket.is-connected .socket-hole::after { background: var(--wire-color); border-color: #14180f; }\n.front-panel .socket.is-connected .socket-letter { color: var(--wire-color); }\n.front-panel .plug-footer { margin-top: 2px; gap: 6px 12px; flex-wrap: wrap; }\n.front-panel .plug-pairs { gap: 4px; flex: 1 1 95px; }\n.front-panel .plug-pair { font-size: 10px; }\n.front-panel .plug-footer .text-button { margin-left: auto; min-height: 26px; }\n.machine-foot { padding-top: 1px; border-top: 0; }\n@media (max-width: 600px) {\n  .site-header { min-height: 64px; padding-block: 10px; }\n  .intro { padding-block: 16px 10px; }\n  .machine-top { padding-bottom: 10px; }\n  .rotor-section { margin-bottom: 10px; }\n  .front-panel { padding: 9px 6px 5px; }\n  .front-panel-head h3 { letter-spacing: .6px; }\n  .front-panel-counter { font-size: 8px; }\n  .front-panel .socket { width: 9.9%; height: 34px; }\n  .front-panel .socket-row { gap: .9%; }\n}\n@media (max-width: 390px) {\n  .key-row { gap: 1%; }\n  .key-row .key { width: min(9.9%,29px); height: auto; aspect-ratio: 1; }\n  .lamp-row { gap: 1.5%; }\n  .lamp-row .lamp { width: min(9.6%,24px); height: auto; aspect-ratio: 1; }\n}\n\n.field-tools { display:flex; align-items:center; flex-wrap:wrap; gap:7px; }\n.field-tool { border:1px solid #485342; background:#212a22; color:#e3e5d4;\n  display:inline-flex; align-items:center; justify-content:center; gap:8px; padding:9px 12px;\n  border-radius:4px; font:600 12px/1.3 var(--sans); min-height:38px; }\n.field-tool svg { width:15px; height:15px; color:#cbb784; }\n.field-tool:hover, .field-tool:focus-visible { background:#303c2e; border-color:#9c9f75; }\n.field-tool[aria-pressed=\"true\"] { color:#f7d89b; border-color:#c9a966; background:#343528; }\n.field-tool[aria-pressed=\"true\"] .mode-dot { background:#f2ce7f; box-shadow:0 0 4px #e9bd70; }\n.mode-dot { width:8px; height:8px; border-radius:50%; background:#89907e; flex:none; }\n.morse-mark {color:#eac88c;font:700 15px/1 var(--mono);letter-spacing:.04em;}\n.front-panel .socket { touch-action:none; user-select:none; -webkit-user-select:none; cursor:grab; }\n.front-panel .cable-origin, .front-panel .socket:active { cursor:grabbing; }\n.front-panel .cable-target .socket-hole { border-color:#eddfa0; box-shadow:0 0 0 3px #ccaf6c77; }\n.front-panel .cable-occupied .socket-hole { outline:1px dashed #df9979; outline-offset:3px; }\n#plug-wires .cable-in-transit { opacity:.18; }\n#drag-layer { position:absolute; inset:0; width:100%; height:100%; z-index:4; pointer-events:none; }\n#drag-wire { fill:none; stroke-width:3; stroke-linecap:round; filter:drop-shadow(0 2px 2px #0009); }\n@media(max-width:1050px) {\n .intro { flex-wrap:wrap; gap:12px 20px; }\n}\n@media(max-width:640px) {\n .field-tools { gap:5px; }\n .field-tool { gap:5px; padding:7px 8px; font-size:11px; min-height:34px; }\n .site-header { flex-wrap:wrap; }\n .site-header nav { flex-wrap:wrap; }\n}\n\n.nixie-clock {display:grid;justify-items:center;gap:5px;}\n.nixie-time {display:flex;align-items:center;gap:2px;}\n.nixie-tube {\n  position:relative;isolation:isolate;display:grid;place-items:center;width:20px;height:30px;\n  border:1px solid #75624e;border-radius:9px 9px 4px 4px;\n  background:linear-gradient(109deg,#59443865,transparent 31%),\n    radial-gradient(ellipse at 50% 64%,#4f2c1b 0%,#221c17 64%,#121513 100%);\n  box-shadow:inset 0 -3px 0 #191a16,inset 1px 1px 2px #ead2ab20,0 2px 2px #080b09;\n  color:#ffc186;font:normal 21px/1 var(--mono);font-variant-numeric:tabular-nums;\n  text-shadow:0 0 1px #ffefe0,0 0 4px #ff7b30b5,0 0 7px #ed5a2470;\n}\n.nixie-tube::before {content:\"\";position:absolute;inset:2px;border-radius:inherit;z-index:-1;\n  background:repeating-linear-gradient(60deg,transparent 0 3px,#ffe1b00b 3px 4px),\n    repeating-linear-gradient(-60deg,transparent 0 3px,#ffe1b00b 3px 4px);}\n.nixie-colon {color:#e69a62;font:16px/1 var(--mono);}\n.nixie-date {color:#b6b29a;font:10px/1.2 var(--mono);letter-spacing:.25px;}\n@media (max-width:640px) {\n  .nixie-clock {gap:4px;}\n  .nixie-tube {width:15px;height:23px;font-size:16px;border-radius:7px 7px 3px 3px;}\n  .nixie-colon {font-size:12px;}\n  .nixie-date {font-size:9px;}\n}\n.settings-utility {justify-content:flex-start;flex-wrap:wrap;gap:8px 18px;}\n.settings-file-status:not(:empty) {margin:12px 0 0;color:var(--cream);font:13px/1.5 var(--sans);}\n.guide-details p strong {color:var(--cream);}\n\n.guide-modal #guide-title {margin-top:0;}\n.guide-modal #guide-title:focus {outline:none;}\n.quick-steps {counter-reset:guide-step;list-style:none;padding:0;margin:22px 0;}\n.quick-steps li {position:relative;padding:13px 0 13px 34px;border-top:1px solid #3e4939;color:#c1c9b4;font:14px/1.55 var(--sans);}\n.quick-steps li::before {counter-increment:guide-step;content:counter(guide-step, decimal-leading-zero);position:absolute;left:0;top:15px;color:#d4b67e;font:12px/1.5 var(--mono);}\n.quick-steps li strong {color:var(--cream);font-weight:600;}\n.guide-quick-actions {display:flex;flex-wrap:wrap;gap:10px;}\n.guide-quick-actions button {min-height:42px;}\n.guide-back {margin-top:12px;min-height:36px;}\n.guide-chapter {margin:22px 0 10px;color:var(--cream);font:normal 22px/1.2 var(--serif);}\n#guide-full .guide-details {margin:0;padding:0;border-top:1px solid #45513f;line-height:1.6;}\n#guide-full .guide-details summary {padding:12px 0;color:#d6deca;font:600 14px/1.4 var(--sans);}\n#guide-full .guide-details[open] summary {color:#f0d7a5;}\n#guide-full .guide-details p {margin:0 0 12px;color:#c0c8b3;font-size:14px;}\n#guide-full .guide-details .guide-sources {font-size:12px;}\n#guide-full .guide-example {margin-bottom:16px;}\n@media(max-width:420px) {\n  .guide-quick-actions {display:grid;grid-template-columns:1fr 1fr;gap:6px;}\n  .guide-quick-actions button {min-width:0;justify-content:center;}\n  .quick-steps {margin:10px 0 16px;}\n}\n\n#guide-trace .gt-commands {display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0 12px}\n#guide-trace .gt-commands label {color:var(--cream);font:13px/1.3 var(--sans)}\n#guide-trace .gt-commands select {width:54px;min-height:40px;background:#212b20;color:var(--cream);border:1px solid #69745d;border-radius:4px;padding:4px;font:16px var(--mono)}\n#guide-trace .gt-instrument {border:1px solid #576048;border-radius:7px;background:#1e251e;padding:12px 14px}\n.gt-windows {display:flex;align-items:center;justify-content:space-between;gap:5px 12px;flex-wrap:wrap;border-bottom:1px solid #49513e;padding-bottom:8px;color:#c7cfbb;font:12px/1.4 var(--sans)}\n.gt-windows b {font:600 14px var(--mono);color:#f1d79b;white-space:nowrap}\n.gt-directions,.gt-circuit {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:18px}\n.gt-directions {color:#e4c889;font:600 11px/1.4 var(--mono);text-align:center;margin:8px 0 4px}\n.gt-circuit {grid-template-areas:\"k lamp\" \"p1 p2\" \"r1 r6\" \"r2 r5\" \"r3 r4\" \"ukw ukw\";row-gap:12px}\n.gt-circuit button {position:relative;display:flex;align-items:center;justify-content:space-between;gap:3px 6px;min-width:0;min-height:40px;border:1px solid #53614f;border-radius:4px;padding:4px 8px;background:#283128;color:#d5ddca;text-align:left;font:12px/1.25 var(--sans)}\n.gt-circuit button b {color:#ebdfba;font:600 13px/1.1 var(--mono);white-space:nowrap}\n.gt-circuit button[aria-current=\"step\"] {border:2px solid #edca7f;background:#4b4230;color:#fff0cd;padding:3px 7px}\n.gt-circuit button[aria-current=\"step\"] b {color:#ffdf9c}\n.gt-circuit button::after {color:#a6ad94;pointer-events:none;position:absolute;font:11px/12px var(--mono);text-align:center}\n.gt-out::after {content:\"↓\";top:calc(100% + 1px);left:0;width:100%}\n.gt-back::after {content:\"↑\";bottom:calc(100% + 1px);left:0;width:100%}\n.gt-turn::after {content:\"↑\";bottom:calc(100% + 1px);left:51%;width:49%}\n.gt-circuit button[aria-current=\"step\"]::after {color:#ffd17a}\n.gt-circuit .gt-turn {justify-content:center;gap:14px;border-radius:4px 4px 12px 12px;background:#30352a}\n.gt-readout {min-height:64px;display:grid;align-content:center;gap:4px;margin-top:8px;color:#d4dcca;font:13px/1.4 var(--sans)}\n.gt-readout strong {color:#f4d99d}\n.gt-playback {display:flex;align-items:center;gap:6px;margin:3px 0 16px}\n.gt-playback .secondary-button {min-width:43px;justify-content:center}\n#guide-trace button:not(:disabled):focus-visible {outline:2px solid #fff2c6;outline-offset:2px}\n@media(max-width:460px){\n  #guide-trace .gt-instrument {padding:9px}\n  .gt-circuit,.gt-directions {column-gap:12px}\n  .gt-circuit button {justify-content:center;flex-direction:column;text-align:center;padding-inline:2px}\n  .gt-circuit .gt-turn {flex-direction:row}\n}\n\n.daily-dialog{width:min(570px,calc(100% - 24px))}\n.daily-dialog .modal-header h2{margin:0}\n.daily-paper{margin:15px 0 13px;padding:15px 19px 17px;background:linear-gradient(118deg,#f2efe4,#e4e0cf);color:var(--ink);border:1px solid #ccc4a6;border-radius:3px;box-shadow:0 3px 12px #0003;color-scheme:light}\n.daily-dates{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border-bottom:1px solid #b9bba7;margin-bottom:14px;padding-bottom:9px;gap:3px}\n#daily-dates[data-period=\"month\"]{grid-template-columns:repeat(7,minmax(0,1fr))}\n#daily-dates[data-period=\"month\"]\u003e:first-child{grid-column-start:var(--first-day-column)}\n.daily-date{color:#46503b;padding:6px 1px;display:grid;gap:3px;place-content:center;border:1px solid transparent;border-radius:3px}\n.daily-date span{font:10px/1.2 var(--mono)}\n.daily-date b{font:600 16px/1.2 var(--mono);font-variant-numeric:tabular-nums}\n.daily-date[aria-pressed=\"true\"]{background:#35432e;color:#f6f0d7}\n.daily-date:hover,.daily-date:focus-visible{border-color:#536542}\n.daily-date:focus-visible{outline:2px solid #536542;outline-offset:2px}\n.daily-paper h3{font:normal 24px/1.2 var(--serif);text-transform:none;letter-spacing:-.3px;color:var(--ink)}\n.daily-paper h3::first-letter{text-transform:uppercase}\n.daily-legend{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 18px;margin-top:15px}\n.daily-legend dt{color:#58624e;font:10px/1.5 var(--sans)}\n.daily-legend dd{margin:2px 0 0;font:600 13px/1.6 var(--mono);color:#2e392a;letter-spacing:.5px}\n.daily-cables{grid-column:1/-1;border-top:1px solid #bec1ac;padding-top:8px}\n.daily-actions,.daily-tools{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.daily-tools{border-bottom:1px solid var(--line);margin:14px 0;padding-bottom:13px;align-items:flex-end;gap:9px 12px}\n.daily-generate-actions{display:flex;flex-wrap:wrap;gap:6px}\n.daily-dialog .daily-select,.daily-dialog input[type=date]{border:1px solid #53604a;border-radius:3px;background:#171e17;color:var(--cream);padding:8px;font:12px/1.5 var(--sans);max-width:100%}\n.daily-select{width:100%;margin-top:4px}\n.daily-dialog input[type=date]{margin:4px 4px 6px 0}\n.daily-status:not(:empty),.daily-request:not([hidden]){color:#e3cca0;font:12px/1.6 var(--sans);margin:12px 0 3px}\n.daily-status:empty{display:none}\n.daily-request{border-left:2px solid var(--gold);padding-left:9px}\n@media(max-width:420px){.daily-paper{padding:10px}.daily-paper h3{font-size:20px}.daily-legend{gap:8px}.daily-actions{gap:6px}.daily-date span{font-size:9px}}\n\n.mission-modal {width:min(650px,calc(100% - 24px))}\n.mission-modal [hidden]{display:none!important}\n.mission-modal .modal-header h2 {margin-top:0}\n.mission-tools,.mission-actions,.mission-body-label{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}\n.mission-tools{margin:18px 0;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:11px}\n.mission-switch{display:inline-flex;gap:3px;padding:3px;border:1px solid #56604d;border-radius:4px}\n.mission-switch button{color:#bcc4b1;font:600 11px var(--sans);padding:7px 13px;border-radius:2px}\n.mission-switch [aria-pressed=true]{background:#3e4837;color:#f1e3ba}\n.mission-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px 16px}\n.mission-modal textarea{width:100%;color:#ece6cd;background:#151d14;border:1px solid #546047;border-radius:3px;resize:vertical;padding:9px 10px;font:13px/1.5 var(--mono)}\n.mission-modal .field-label,.mission-body-label label{font-size:12px;color:#cad0bf}\n.mission-fields+.field-label,.mission-body-label{margin-top:12px}\n.mission-body-label{justify-content:space-between;margin-bottom:6px}\n#mission-body{display:block;padding:9px 12px;border-left:2px solid var(--gold);background:#20271e;color:#efe5c9;font:14px/1.6 var(--mono);letter-spacing:.07em;overflow-wrap:anywhere;max-height:9em;overflow:auto;user-select:all}\n.mission-modal .text-button{min-height:30px}\n.mission-actions{margin-top:10px;gap:8px 14px}\n.mission-delivery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.mission-delivery button{min-width:0;white-space:normal;justify-content:center;text-align:center;line-height:1.35}\n.mission-followup{margin-top:0}\n.mission-followup button:not([hidden]){margin-top:10px}\n.mission-hint,.mission-status{font:12px/1.6 var(--sans);color:#c0c8b1;margin-top:9px;overflow-wrap:anywhere}\n.mission-status:not(:empty){padding:8px 10px;background:#30392c;border-left:2px solid var(--gold)}\n.mission-status.is-error{color:#ffe1c1;border-color:#d79367}\n.mission-empty{display:flex;align-items:center;justify-content:center;gap:14px;min-height:145px;border:1px dashed #758065;border-radius:4px;padding:18px;color:#d0d6c6;line-height:1.7}\n.mission-paper{background:#e9e3d3;color:#33382e;border-radius:2px;padding:19px 22px;box-shadow:0 2px 9px #0004}\n.mission-paper-head{display:flex;justify-content:space-between;gap:10px;color:#555f4f;border-bottom:1px solid #a6a99a;padding-bottom:5px;font:600 10px var(--mono);text-transform:uppercase;letter-spacing:1px}\n.mission-paper h3{font:normal 27px/1.2 var(--serif);margin:12px 0;overflow-wrap:anywhere}\n.mission-route{display:flex;flex-wrap:wrap;gap:8px 23px;margin:0}\n.mission-route div{max-width:100%}\n.mission-route dt,.mission-paper h4{color:#58604f;font:600 10px/1.5 var(--mono);text-transform:uppercase;letter-spacing:.8px}\n.mission-route dd{margin:0;font:13px/1.5 var(--mono);overflow-wrap:anywhere}\n.mission-sheet-line{margin-top:12px;border-top:1px solid #b9bcab;padding-top:10px}\n.mission-sheet-line p,.mission-parent{white-space:pre-wrap;overflow-wrap:anywhere}\n.mission-sheet-line p{font:13px/1.65 var(--sans);margin-top:4px;max-height:175px;overflow:auto}\n.mission-sheet-line .mission-code,.mission-sheet-line .mission-clear{font:15px/1.65 var(--mono);letter-spacing:.8px}\n.mission-parent{font:11px var(--mono);margin-top:9px}\nbody.mission-file-over .wood-case,.mission-modal.mission-file-over{outline:3px dashed var(--gold);outline-offset:3px}\n@media(max-width:430px){.mission-fields{gap:8px}.mission-paper{padding:13px}.mission-actions .primary-button{flex-basis:100%}.mission-tools{gap:7px}.mission-switch button{padding:7px 9px}}\n\n.telegram-sheet {display:none;}\n@page telegramme {size:A5 portrait;margin:13mm 13mm 12mm;}\n@media print {\n  html:has(\u003e body.printing-telegram), body.printing-telegram {\n    margin:0!important;padding:0!important;width:auto!important;height:auto!important;min-height:0!important;\n    overflow:visible!important;background:#fff!important;color:#1e251f!important;\n  }\n  body.printing-telegram {display:block!important;page:telegramme;}\n  body.printing-telegram \u003e :not(#mission-print-paper),\n  body.printing-telegram dialog[open],body.printing-telegram dialog::backdrop {display:none!important;}\n  body.printing-telegram #mission-print-paper {\n    display:block!important;position:static;width:auto;max-width:none;\n    color:#1e251f;background:white;font:11pt/1.45 Georgia,serif;\n  }\n  .telegram-sheet * {box-sizing:border-box;}\n  .telegram-sheet .telegram-heading {display:block;background:none;color:inherit;border:0;border-top:3pt double #354438;padding:3mm 0 2.5mm;}\n  .telegram-sheet .telegram-kicker,.telegram-sheet dt,.telegram-sheet h3,.telegram-signature {\n    font:700 8pt/1.25 Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;\n  }\n  .telegram-sheet .telegram-kicker {margin:0 0 1mm;color:#3c5141;}\n  .telegram-sheet h1 {font:normal 28pt/1.1 Georgia,serif;margin:0;letter-spacing:-.02em;color:inherit;}\n  .telegram-fields {table-layout:fixed;width:100%;border-collapse:collapse;border-top:1pt solid #354438;margin:0 0 4mm;break-inside:avoid;}\n  .telegram-fields td {width:50%;padding:2mm 3mm;border:.55pt solid #777f75;vertical-align:top;}\n  .telegram-fields dl {margin:0;}\n  .telegram-sheet dt {color:#405044;margin:0 0 1mm;}\n  .telegram-sheet dd {color:inherit;font:600 10pt/1.4 monospace;margin:0;overflow-wrap:anywhere;}\n  .telegram-sheet .telegram-subject {font:normal 18pt/1.2 Georgia,serif;color:inherit;margin:0 0 2mm;overflow-wrap:anywhere;break-after:avoid;}\n  .telegram-parent {font:italic 9pt/1.4 Georgia,serif;margin:0 0 3mm;}\n  .telegram-sheet section {margin:3mm 0;padding:0;}\n  .telegram-sheet h3 {display:block;color:#354438;border-top:1pt solid #354438;margin:3mm 0 1.5mm;padding-top:2mm;break-after:avoid;}\n  .telegram-briefing p {margin:0;white-space:pre-wrap;overflow-wrap:anywhere;font:10.5pt/1.45 Georgia,serif;widows:2;orphans:2;}\n  .telegram-body h3 span {float:right;font-weight:400;letter-spacing:.04em;}\n  #tg-cipher {margin:2mm 0 4mm;color:#141a15;font:600 11.5pt/1.75 monospace;letter-spacing:.065em;word-spacing:.22em;white-space:normal;widows:2;orphans:2;}\n  .telegram-sheet .telegram-signature {margin:3mm 0 0;border-top:.55pt solid #777f75;padding:2mm 0 0;color:#49544a;letter-spacing:.08em;font-size:7pt;}\n}\n\n.operator-strip {position:relative;display:flex;align-items:center;justify-content:space-between;gap:8px 14px;flex-wrap:wrap;margin:3px 0 12px;padding:8px 0;border-block:1px solid #4f5543;color:#c9ceba}\n.operator-strip p {flex:1 1 180px;font:11px/1.5 var(--sans);margin:0}\n.operator-finish {flex:none;padding:7px 10px;border:1px solid #9e8c60;border-radius:3px;font:600 10px/1.4 var(--sans);background:#38382c;color:#eddbac}\n.operator-finish:enabled:hover,.operator-finish:focus-visible {background:#514a34;color:#fff3d7}\n.operator-finish:disabled {opacity:.55}\n.operator-voice {position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden;white-space:nowrap}\n#operator-toggle[aria-pressed=\"true\"] {color:#efda9e;border-color:#ac9867}\n\n.morse-workshop {width:min(650px,calc(100vw - 24px));max-width:650px;box-sizing:border-box;}\n.morse-workshop .modal-header {align-items:center;}\n.morse-workshop .modal-header h2 {margin:0;}\n.mr-modes {display:flex;gap:2px;margin:13px 0;padding:3px;border:1px solid #53604c;border-radius:5px;background:#1c231c;}\n.mr-modes button {flex:1;min-width:0;min-height:38px;padding:6px;cursor:pointer;border:1px solid transparent;border-radius:3px;color:#d5dccb;background:transparent;font:600 13px/1.2 var(--sans);}\n.mr-modes [aria-pressed=\"true\"] {background:#e8d3a2;color:#282b21;border-color:#eedba9;}\n.morse-workshop button:focus-visible,.morse-workshop summary:focus-visible {outline:2px solid #f8cc87;outline-offset:2px;}\n.morse-workshop button:disabled {opacity:.5;cursor:default;}\n.mr-key-hint,#morse-status {margin:8px 0;color:#c9cfbe;font:13px/1.5 var(--sans);}\n.mr-settings,.mr-actions,.mr-lesson-head,.mr-tape-title,.mr-status-row {display:flex;align-items:center;flex-wrap:wrap;gap:6px 15px;}\n.mr-settings {padding:6px 0 10px;min-height:40px;}\n.mr-settings label,.mr-indicator {display:inline-flex;align-items:center;gap:7px;color:#c7cebc;font:12px var(--sans);}\n.mr-indicator {margin-right:auto;}\n.mr-indicator i {display:inline-block;width:13px;height:13px;flex:none;border:1px solid #736e53;border-radius:50%;background:#36392f;box-shadow:inset 0 1px 3px #000a;}\n.mr-indicator[data-on=\"true\"] i {background:#ffe299;border-color:#ffe6af;box-shadow:0 0 8px #ffa946aa;}\n.morse-workshop :is(select,input,textarea) {min-width:0;border:1px solid #606b55;border-radius:3px;color:#eeeada;background:#20271f;padding:6px 8px;font:14px/1.4 var(--sans);}\n.morse-workshop select {color-scheme:dark;}\n.mr-tape {background:#ece6d4;color:#29362d;border:1px solid #d0c8b5;border-radius:3px;padding:11px 14px;}\n.mr-tape-title {justify-content:space-between;gap:4px;}\n.mr-tape-title h3,.mr-lesson-head h3 {margin:0;font:600 14px/1.4 var(--sans);}\n.mr-tape-title span,#morse-progress {font:11px/1.4 var(--mono);}\n#morse-symbols,#morse-tx-code {display:block;max-height:7em;overflow:auto;overflow-wrap:anywhere;white-space:pre-wrap;font:600 18px/1.45 var(--mono);letter-spacing:.09em;}\n#morse-symbols {margin-top:5px;}\n#morse-decoded {min-height:1.35em;margin:2px 0 0;font:600 16px/1.45 var(--mono);overflow-wrap:anywhere;max-height:6em;overflow:auto;}\n.mr-actions {margin:7px 0;}\n.mr-lesson-settings {display:grid;grid-template-columns:1fr 1fr;gap:10px;}\n.mr-lesson-settings label,.mr-answer-form label,.mr-tx-label {display:grid;gap:4px;color:#d8dece;font:13px/1.4 var(--sans);}\n.mr-lesson-head {justify-content:space-between;margin:12px 0;color:#f2db9f;}\n#morse-progress {color:#bbc6b1;}\n.mr-answer-form {display:flex;align-items:end;flex-wrap:wrap;gap:8px;}\n.mr-answer-form label {flex:1 1 175px;min-width:0;}\n.mr-answer-form input,.mr-tx-label+textarea {width:100%;box-sizing:border-box;}\n.mr-hint-result {margin:5px 0;color:#f0d6a6;font:14px/1.5 var(--sans);}\n#morse-transmission {margin-top:4px;resize:vertical;}\n#morse-tx-code {color:#ead5a4;font-size:15px;}\n#morse-status {flex:1 1 160px;color:#e8daae;overflow-wrap:anywhere;}\n#morse-status:empty {margin:0;}\n.mr-memo-sheet {margin:12px 0 0;padding:10px 14px 13px;border:1px solid #c6bfa6;border-radius:4px;background:#f0ead9;color:#25362e;}\n.mr-memo-sheet p {margin:5px 0;font:13px/1.4 var(--sans);}\n.mr-memo-guide {display:flex;flex-wrap:wrap;gap:0 14px;align-items:center;justify-content:space-between;}\n.mr-memo-guide h3 {margin:0;color:#243e31;font:600 21px/1.2 var(--serif);}\n.mr-memo-guide a {display:inline-flex;align-items:center;min-height:36px;color:#305746;font:600 13px/1.3 var(--sans);text-decoration:underline;text-underline-offset:3px;}\n.mr-memo-sheet h4 {margin:11px 0 4px;color:#344a3c;font:700 15px/1.25 var(--sans);}\n.mr-code-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:3px;}\n.mr-code-grid button,.mr-memo-example {appearance:none;border:1px solid #b8b59d;border-radius:3px;color:#243a2b;background:#f6f2e8;cursor:pointer;}\n.mr-code-grid button {display:flex;align-items:center;justify-content:space-between;gap:3px;min-width:0;min-height:36px;padding:4px 6px;font:600 14px/1.2 var(--mono);}\n.mr-code-grid button b {color:#294936;}\n.mr-code-grid button span,.mr-memo-example span:last-child {font:600 14px/1.3 var(--mono);white-space:pre;font-variant-ligatures:none;}\n.mr-memo-example {display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:36px;padding:5px 9px;margin-top:12px;font:14px var(--sans);}\n.mr-code-grid button:hover,.mr-memo-example:hover {background:#dfe7d6;border-color:#6b815f;}\n.morse-workshop .mr-memo-sheet :is(button,a):focus-visible {outline:2px solid #255640;outline-offset:0;}\n@media (pointer:coarse) {\n .mr-code-grid button,.mr-memo-example,.mr-memo-guide a {min-height:44px;}\n}\n@media(max-width:480px){\n .morse-workshop {width:100%;max-width:100%;}\n .morse-workshop .mr-modes {margin:5px 0 10px;}\n .mr-settings {gap:5px 8px;padding-bottom:6px;}\n .mr-actions,.mr-answer-form {gap:3px 9px;}\n .morse-workshop :is(input,select,textarea) {font-size:16px;}\n .mr-lesson-settings {grid-template-columns:minmax(0,.9fr) minmax(0,1.2fr);gap:6px;}\n .mr-memo-sheet {padding-inline:10px;}\n}\n\n#morse-key {\n  position:relative; display:block; width:100%; padding:0; margin:0;\n  border:1px solid #75654b; border-radius:9px; overflow:hidden; isolation:isolate;\n  background:#31291f; color:#f4e5c3; box-shadow:0 2px 6px #10130d40;\n  cursor:pointer; touch-action:none; user-select:none; -webkit-user-select:none;\n  -webkit-touch-callout:none; -webkit-tap-highlight-color:transparent;\n}\n#morse-key:focus-visible {outline:3px solid #f2ce80; outline-offset:3px;}\n#morse-key .morse-key-view {display:block; width:100%; height:auto; margin:0; pointer-events:none; -webkit-user-drag:none;}\n#morse-key .morse-key-pressed {position:absolute; inset:0; opacity:0;}\n#morse-key[data-down=\"true\"] .morse-key-pressed,\n#morse-key[aria-pressed=\"true\"] .morse-key-pressed {opacity:1;}\n\n\nfooter .author-credit {font:normal 11px/1.45 system-ui;letter-spacing:.2px;color:inherit;}","markup":"\n  \u003cdiv class=\"page-shell\"\u003e\n    \u003cheader class=\"site-header\"\u003e\n      \u003ca class=\"brand\" href=\"?vue=machine\" aria-label=\"Enigma, accueil\"\u003e\u003cspan class=\"brand-mark\" aria-hidden=\"true\"\u003eE\u003c/span\u003e\u003cspan\u003e\u003cstrong\u003eENIGMA\u003c/strong\u003e\u003csmall\u003eL’ATELIER DE CHIFFREMENT\u003c/small\u003e\u003c/span\u003e\u003c/a\u003e\n      \u003cnav aria-label=\"Outils\"\u003e\u003cbutton type=\"button\" class=\"quiet-button\" id=\"notebook-open\" aria-haspopup=\"dialog\"\u003eCarnet\u003c/button\u003e\u003ca class=\"quiet-button\" href=\"?vue=messagerie\"\u003eMessagerie\u003c/a\u003e\u003cbutton class=\"quiet-button sound-button\" id=\"sound-toggle\" aria-pressed=\"true\" aria-label=\"Couper le son des touches\" title=\"Son des touches · Enregistrement d’une Enigma au National Cryptologic Museum\"\u003e\u003cspan data-icon=\"volume\"\u003e\u003c/span\u003e\u003cspan id=\"sound-label\"\u003eSon activé\u003c/span\u003e\u003c/button\u003e\u003cbutton class=\"quiet-button\" id=\"open-guide\"\u003e\u003cspan data-icon=\"book\"\u003e\u003c/span\u003e\u003cspan\u003eGuide rapide\u003c/span\u003e\u003c/button\u003e\u003c/nav\u003e\n    \u003c/header\u003e\n\n    \u003cmain\u003e\n      \u003csection class=\"intro\" aria-labelledby=\"page-title\"\u003e\n        \u003cdiv\u003e\u003ch1 id=\"page-title\"\u003eLa machine \u003cem\u003eEnigma I\u003c/em\u003e\u003c/h1\u003e\u003cp class=\"intro-copy\"\u003eÉcris un message, puis observe les rotors avancer et les voyants s’allumer.\u003c/p\u003e\u003c/div\u003e\n        \u003cdiv class=\"field-tools\" role=\"group\" aria-label=\"Outils de transmission\"\u003e\n  \u003cbutton type=\"button\" class=\"field-tool\" id=\"daily-open\" aria-haspopup=\"dialog\"\u003e\u003cspan data-icon=\"key\" aria-hidden=\"true\"\u003e\u003c/span\u003eFeuille de clés\u003c/button\u003e\n  \u003cbutton type=\"button\" class=\"field-tool\" id=\"mission-open\" aria-haspopup=\"dialog\"\u003e\u003cspan data-icon=\"book\" aria-hidden=\"true\"\u003e\u003c/span\u003eMissions\u003c/button\u003e\n  \u003cbutton type=\"button\" class=\"field-tool\" id=\"morse-open\" aria-haspopup=\"dialog\"\u003e\u003cspan class=\"morse-mark\" aria-hidden=\"true\"\u003e·−\u003c/span\u003eMorse\u003c/button\u003e\n  \u003cbutton type=\"button\" class=\"field-tool\" id=\"operator-toggle\" aria-pressed=\"false\"\u003e\u003cspan class=\"mode-dot\" aria-hidden=\"true\"\u003e\u003c/span\u003eMode opérateur\u003c/button\u003e\n\u003c/div\u003e\n\n      \u003c/section\u003e\n\n      \u003cdiv class=\"workspace\"\u003e\n        \u003csection class=\"machine-column\" aria-labelledby=\"machine-title\"\u003e\n          \u003cdiv class=\"section-heading\"\u003e\u003ch2 id=\"machine-title\"\u003eLA MACHINE\u003c/h2\u003e\u003cbutton class=\"text-button\" id=\"open-settings\"\u003e\u003cspan data-icon=\"sliders\"\u003e\u003c/span\u003e Régler la machine\u003c/button\u003e\u003c/div\u003e\n\n          \u003cdiv class=\"wood-case\"\u003e\n            \u003cdiv class=\"machine-body\"\u003e\n              \u003ci class=\"screw screw-tl\" aria-hidden=\"true\"\u003e\u003c/i\u003e\u003ci class=\"screw screw-tr\" aria-hidden=\"true\"\u003e\u003c/i\u003e\u003ci class=\"screw screw-bl\" aria-hidden=\"true\"\u003e\u003c/i\u003e\u003ci class=\"screw screw-br\" aria-hidden=\"true\"\u003e\u003c/i\u003e\n              \u003cdiv class=\"machine-top\"\u003e\u003cspan class=\"metal-plaque\"\u003eENIGMA \u003csmall\u003eI\u003c/small\u003e\u003c/span\u003e\u003cdiv class=\"nixie-clock\" aria-label=\"Horloge locale\"\u003e\n  \u003ctime id=\"clock-time\" class=\"nixie-time\" aria-label=\"Heure locale\"\u003e\n    \u003cspan id=\"clock-digit-0\" class=\"nixie-tube\" aria-hidden=\"true\"\u003e0\u003c/span\u003e\u003cspan id=\"clock-digit-1\" class=\"nixie-tube\" aria-hidden=\"true\"\u003e0\u003c/span\u003e\u003cspan class=\"nixie-colon\" aria-hidden=\"true\"\u003e:\u003c/span\u003e\u003cspan id=\"clock-digit-2\" class=\"nixie-tube\" aria-hidden=\"true\"\u003e0\u003c/span\u003e\u003cspan id=\"clock-digit-3\" class=\"nixie-tube\" aria-hidden=\"true\"\u003e0\u003c/span\u003e\u003cspan class=\"nixie-colon\" aria-hidden=\"true\"\u003e:\u003c/span\u003e\u003cspan id=\"clock-digit-4\" class=\"nixie-tube\" aria-hidden=\"true\"\u003e0\u003c/span\u003e\u003cspan id=\"clock-digit-5\" class=\"nixie-tube\" aria-hidden=\"true\"\u003e0\u003c/span\u003e\n  \u003c/time\u003e\n  \u003ctime id=\"clock-date\" class=\"nixie-date\"\u003e\u003c/time\u003e\n\u003c/div\u003e\u003c/div\u003e\n\n              \u003cdiv class=\"rotor-section\"\u003e\n                \u003cdiv class=\"rotor-bank\" id=\"rotor-bank\" aria-label=\"Positions actuelles des rotors\"\u003e\u003c/div\u003e\n              \u003c/div\u003e\n\n              \u003cdiv class=\"board-label\"\u003e\u003cspan\u003e\u003c/span\u003e\u003cb\u003eTABLEAU LUMINEUX\u003c/b\u003e\u003cspan\u003e\u003c/span\u003e\u003c/div\u003e\n              \u003cdiv id=\"lampboard\" class=\"lampboard\" aria-label=\"Lettres de sortie lumineuses\"\u003e\u003c/div\u003e\n              \u003cdiv id=\"operator-strip\" class=\"operator-strip\" hidden\u003e\n  \u003cp id=\"operator-help\"\u003eAppuie sur une touche à la fois et relève le voyant avant de la relâcher.\u003c/p\u003e\n  \u003cbutton type=\"button\" id=\"operator-finish\" class=\"operator-finish\" disabled\u003eTerminer et révéler\u003c/button\u003e\n  \u003cspan id=\"operator-voice\" class=\"operator-voice\" role=\"status\" aria-atomic=\"true\"\u003e\u003c/span\u003e\n\u003c/div\u003e\n\u003cdiv class=\"keyboard-divider\"\u003e\u003cspan\u003eCLAVIER\u003c/span\u003e\u003cspan id=\"reflector-badge\"\u003eRÉFLECTEUR B\u003c/span\u003e\u003c/div\u003e\n              \u003cdiv id=\"keyboard\" class=\"keyboard\" aria-label=\"Clavier Enigma\"\u003e\u003c/div\u003e\n              \u003csection class=\"front-panel\" aria-labelledby=\"plug-title\"\u003e\n                \u003cdiv class=\"front-panel-head\"\u003e\n                  \u003ch3 id=\"plug-title\"\u003eTableau de connexions\u003c/h3\u003e\n                  \u003cspan class=\"front-panel-counter\"\u003eCâbles \u003cb id=\"plug-count\"\u003e0 / 13\u003c/b\u003e\u003c/span\u003e\n                \u003c/div\u003e\n                \u003cp id=\"plug-help\" class=\"front-panel-help\"\u003eRelie deux prises en glissant un câble ou en cliquant sur les deux lettres. Clique sur une prise câblée pour la débrancher.\u003c/p\u003e\n                \u003cdiv class=\"plugboard\" id=\"plugboard\" aria-describedby=\"plug-help\"\u003e\n                  \u003csvg id=\"plug-wires\" aria-hidden=\"true\"\u003e\u003c/svg\u003e\u003csvg id=\"drag-layer\" aria-hidden=\"true\"\u003e\u003cpath id=\"drag-wire\"\u003e\u003c/path\u003e\u003c/svg\u003e\u003cdiv id=\"plug-sockets\"\u003e\u003c/div\u003e\n                \u003c/div\u003e\n                \u003cdiv class=\"plug-footer\"\u003e\n                  \u003cdiv id=\"plug-pairs\" class=\"plug-pairs\" aria-label=\"Câbles branchés\"\u003e\u003c/div\u003e\n                  \u003cbutton id=\"clear-plugs\" type=\"button\" class=\"text-button small\"\u003eTout débrancher\u003c/button\u003e\n                \u003c/div\u003e\n              \u003c/section\u003e\n              \u003cdiv class=\"machine-foot\"\u003e\u003cspan\u003e\u003ci class=\"status-dot\"\u003e\u003c/i\u003e \u003cspan id=\"machine-status\"\u003ePRÊTE À CHIFFRER\u003c/span\u003e\u003c/span\u003e\u003cbutton id=\"backspace\" class=\"machine-action\" aria-label=\"Effacer le dernier caractère\"\u003e\u003cspan data-icon=\"backspace\"\u003e\u003c/span\u003e Effacer\u003c/button\u003e\u003c/div\u003e\n            \u003c/div\u003e\n          \u003c/div\u003e\n\n          \u003cp class=\"under-machine\"\u003e\u003cspan data-icon=\"keyboard\"\u003e\u003c/span\u003e Utilise les touches de la machine ou ton clavier physique.\u003c/p\u003e\n        \u003c/section\u003e\n\n        \u003caside class=\"message-column\" aria-labelledby=\"message-title\"\u003e\n          \u003cdiv class=\"section-heading\"\u003e\u003ch2 id=\"message-title\"\u003eLA TRANSMISSION\u003c/h2\u003e\u003c/div\u003e\n          \u003csection class=\"message-card\"\u003e\n            \u003cdiv class=\"paper-header\"\u003e\u003cspan class=\"paper-eyebrow\"\u003eFEUILLE DE TRANSMISSION\u003c/span\u003e\u003cspan class=\"paper-symbol\" data-icon=\"spark\" aria-hidden=\"true\"\u003e\u003c/span\u003e\u003c/div\u003e\n            \u003cdiv class=\"message-input-wrap\"\u003e\u003clabel for=\"message-input\"\u003eTon message\u003c/label\u003e\u003cspan id=\"input-counter\" class=\"letter-count\"\u003e0 LETTRE\u003c/span\u003e\u003ctextarea id=\"message-input\" maxlength=\"10000\" spellcheck=\"false\" autocapitalize=\"characters\" autocomplete=\"off\" placeholder=\"Écris ton message ici…\"\u003e\u003c/textarea\u003e\u003cp class=\"input-note\"\u003eA–Z uniquement. Accents convertis ; espaces, chiffres et ponctuation ignorés.\u003c/p\u003e\u003c/div\u003e\n            \u003cdiv class=\"message-separator\"\u003e\u003cspan data-icon=\"arrow-down\"\u003e\u003c/span\u003e\u003cspan\u003eLA MÊME CLÉ CHIFFRE ET DÉCHIFFRE\u003c/span\u003e\u003c/div\u003e\n            \u003cdiv class=\"message-output-wrap\"\u003e\u003cdiv class=\"output-heading\"\u003e\u003ch3\u003eLe résultat\u003c/h3\u003e\u003cbutton id=\"group-toggle\" class=\"group-toggle\" aria-pressed=\"true\" title=\"Activer ou désactiver les groupes de cinq lettres\"\u003e\u003cspan class=\"toggle-track\"\u003e\u003cspan\u003e\u003c/span\u003e\u003c/span\u003e Par 5\u003c/button\u003e\u003c/div\u003e\u003cdiv id=\"message-output\" class=\"message-output empty\" aria-label=\"Message chiffré\" tabindex=\"0\"\u003eLes lettres chiffrées\u003cbr\u003eapparaîtront ici.\u003c/div\u003e\u003cdiv class=\"output-footer\"\u003e\u003cspan id=\"output-counter\"\u003eEN ATTENTE D’UN MESSAGE\u003c/span\u003e\u003cbutton id=\"copy-output\" class=\"paper-button\" disabled\u003e\u003cspan data-icon=\"copy\"\u003e\u003c/span\u003e Copier\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e\n            \u003cbutton id=\"decrypt-output\" class=\"decrypt-button\" disabled\u003e\u003cspan data-icon=\"repeat\"\u003e\u003c/span\u003e\u003cspan\u003eDéchiffrer ce résultat\u003c/span\u003e\u003cspan data-icon=\"arrow-up-right\"\u003e\u003c/span\u003e\u003c/button\u003e\n            \u003cp class=\"decrypt-hint\"\u003eLe résultat est relu avec les réglages de départ.\u003c/p\u003e\n            \u003cdiv class=\"paper-bottom\" style=\"flex-wrap:wrap\"\u003e\u003cbutton type=\"button\" id=\"notebook-save\" class=\"paper-button\" aria-haspopup=\"dialog\" disabled\u003e\u003cspan data-icon=\"book\"\u003e\u003c/span\u003e Inscrire au carnet\u003c/button\u003e\u003cbutton id=\"reset-message\" class=\"paper-button\"\u003e\u003cspan data-icon=\"rotate\"\u003e\u003c/span\u003e Nouveau message\u003c/button\u003e\u003cbutton id=\"download-message\" class=\"paper-button\" disabled title=\"Télécharger le résultat et sa fiche de réglages\"\u003e\u003cspan data-icon=\"download\"\u003e\u003c/span\u003e Exporter\u003c/button\u003e\u003c/div\u003e\n          \u003c/section\u003e\n\n          \u003csection class=\"signal-card\" aria-labelledby=\"signal-title\"\u003e\u003cdiv class=\"signal-header\"\u003e\u003ch3 id=\"signal-title\"\u003e\u003cspan class=\"signal-dot\"\u003e\u003c/span\u003e Dans le circuit\u003c/h3\u003e\u003cbutton id=\"trace-toggle\" class=\"text-button small\" aria-expanded=\"false\" aria-controls=\"trace-details\"\u003eVoir le trajet \u003cspan data-icon=\"chevron\"\u003e\u003c/span\u003e\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"signal-summary\"\u003e\u003cspan id=\"signal-input\"\u003e—\u003c/span\u003e\u003cdiv class=\"signal-route\"\u003e\u003ci\u003e\u003c/i\u003e\u003cspan id=\"signal-caption\"\u003eEN ATTENTE D’UNE FRAPPE\u003c/span\u003e\u003ci\u003e\u003c/i\u003e\u003c/div\u003e\u003cspan id=\"signal-output\"\u003e—\u003c/span\u003e\u003c/div\u003e\u003cdiv id=\"trace-details\" class=\"trace-details\" hidden\u003e\u003cp class=\"subtle-note\" id=\"trace-explanation\"\u003eLe courant traverse les rotors dans les deux sens, après leur avancement.\u003c/p\u003e\u003col id=\"trace-steps\"\u003e\u003c/ol\u003e\u003c/div\u003e\u003c/section\u003e\n\n        \u003c/aside\u003e\n      \u003c/div\u003e\n    \u003c/main\u003e\n\n    \u003cfooter class=\"site-footer\"\u003e\u003cp\u003eENIGMA I · VERSION BUREAU\u003c/p\u003e\u003cspan\u003e\u003ci class=\"status-dot\"\u003e\u003c/i\u003e Chiffrement effectué dans ton navigateur\u003c/span\u003e\u003csmall class=\"author-credit\"\u003eCréé par Patcher · © 2026\u003c/small\u003e\u003c/footer\u003e\n  \u003c/div\u003e\n\n  \u003cdialog id=\"daily-dialog\" class=\"modal daily-dialog\" aria-labelledby=\"daily-title\"\u003e\n  \u003cdiv class=\"modal-header\"\u003e\n    \u003ch2 id=\"daily-title\"\u003eFeuille de clés\u003c/h2\u003e\n    \u003cbutton type=\"button\" class=\"close-modal icon-button\" aria-label=\"Fermer la feuille\"\u003e\u003cspan data-icon=\"close\"\u003e\u003c/span\u003e\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cp class=\"modal-intro\"\u003eGénère une clé par jour pour les sept jours à partir de la date choisie ou pour son mois entier. Transmets la feuille à ton correspondant séparément de la mission.\u003c/p\u003e\n  \u003cdiv class=\"daily-tools\"\u003e\n    \u003clabel class=\"field-label\" for=\"daily-start\"\u003eDate de référence\u003cinput id=\"daily-start\" type=\"date\" min=\"1000-01-01\" max=\"9999-12-31\"\u003e\u003c/label\u003e\n    \u003cdiv class=\"daily-generate-actions\"\u003e\n      \u003cbutton type=\"button\" class=\"secondary-button\" id=\"daily-generate\"\u003eGénérer 7 jours\u003c/button\u003e\n      \u003cbutton type=\"button\" class=\"secondary-button\" id=\"daily-generate-month\"\u003eGénérer le mois\u003c/button\u003e\n    \u003c/div\u003e\n    \u003cbutton type=\"button\" class=\"text-button\" id=\"daily-import\"\u003e\u003cspan data-icon=\"upload\"\u003e\u003c/span\u003e Importer une feuille\u003c/button\u003e\n    \u003cinput id=\"daily-file\" type=\"file\" accept=\".enigma-cles,.json,application/json\" hidden\u003e\n  \u003c/div\u003e\n  \u003cp id=\"daily-request\" class=\"daily-request\" hidden\u003e\u003c/p\u003e\n  \u003cdiv id=\"daily-library\" hidden\u003e\n    \u003clabel class=\"field-label\" for=\"daily-sheets\"\u003eFeuilles disponibles\u003c/label\u003e\n    \u003cselect class=\"daily-select\" id=\"daily-sheets\"\u003e\u003c/select\u003e\n    \u003carticle class=\"daily-paper\" aria-labelledby=\"daily-day-title\"\u003e\n      \u003cdiv id=\"daily-dates\" class=\"daily-dates\" role=\"group\" aria-label=\"Choisir le jour\"\u003e\u003c/div\u003e\n      \u003ch3 id=\"daily-day-title\"\u003e\u003c/h3\u003e\n      \u003cdl class=\"daily-legend\"\u003e\n        \u003cdiv\u003e\u003cdt\u003eRotors · gauche à droite\u003c/dt\u003e\u003cdd id=\"daily-rotors\"\u003e\u003c/dd\u003e\u003c/div\u003e\n        \u003cdiv\u003e\u003cdt\u003eBagues\u003c/dt\u003e\u003cdd id=\"daily-rings\"\u003e\u003c/dd\u003e\u003c/div\u003e\n        \u003cdiv\u003e\u003cdt\u003eDépart\u003c/dt\u003e\u003cdd id=\"daily-positions\"\u003e\u003c/dd\u003e\u003c/div\u003e\n        \u003cdiv\u003e\u003cdt\u003eRéflecteur\u003c/dt\u003e\u003cdd id=\"daily-reflector\"\u003e\u003c/dd\u003e\u003c/div\u003e\n        \u003cdiv class=\"daily-cables\"\u003e\u003cdt\u003eTableau de connexions\u003c/dt\u003e\u003cdd id=\"daily-cables\"\u003e\u003c/dd\u003e\u003c/div\u003e\n      \u003c/dl\u003e\n    \u003c/article\u003e\n    \u003cdiv class=\"daily-actions\"\u003e\n      \u003cbutton type=\"button\" class=\"primary-button\" id=\"daily-apply\"\u003eRégler la machine\u003c/button\u003e\n      \u003cbutton type=\"button\" class=\"secondary-button\" id=\"daily-export\"\u003e\u003cspan data-icon=\"download\"\u003e\u003c/span\u003e Exporter la feuille\u003c/button\u003e\n    \u003c/div\u003e\n  \u003c/div\u003e\n  \u003cp id=\"daily-status\" class=\"daily-status\" role=\"status\" aria-live=\"polite\"\u003e\u003c/p\u003e\n\u003c/dialog\u003e\n\n\u003cdialog id=\"mission-dialog\" class=\"modal mission-modal\" aria-labelledby=\"mission-title\"\u003e\n  \u003cdiv class=\"modal-header\"\u003e\u003ch2 id=\"mission-title\"\u003eDossier de mission\u003c/h2\u003e\u003cbutton id=\"mission-close\" type=\"button\" class=\"icon-button\" aria-label=\"Fermer le dossier\"\u003e\u003cspan data-icon=\"close\"\u003e\u003c/span\u003e\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv class=\"mission-tools\"\u003e\n    \u003cdiv class=\"mission-switch\" aria-label=\"Pages du dossier\"\u003e\n      \u003cbutton type=\"button\" id=\"mission-compose-tab\" aria-pressed=\"true\"\u003eRédiger\u003c/button\u003e\n      \u003cbutton type=\"button\" id=\"mission-receive-tab\" aria-pressed=\"false\"\u003eRéception\u003c/button\u003e\n    \u003c/div\u003e\n    \u003cbutton type=\"button\" id=\"mission-import\" class=\"text-button\"\u003e\u003cspan data-icon=\"upload\"\u003e\u003c/span\u003e Ouvrir un fichier\u003c/button\u003e\n    \u003cinput type=\"file\" id=\"mission-file\" accept=\".enigma-mission,.txt\" hidden\u003e\n  \u003c/div\u003e\n  \u003cform id=\"mission-compose\"\u003e\n    \u003cdiv class=\"mission-fields\"\u003e\n      \u003clabel class=\"field-label\" for=\"mission-from\"\u003eDe · indicatif\u003cinput id=\"mission-from\" maxlength=\"40\" required placeholder=\"Ex. Hibou\"\u003e\u003c/label\u003e\n      \u003clabel class=\"field-label\" for=\"mission-to\"\u003eÀ · indicatif\u003cinput id=\"mission-to\" maxlength=\"40\" required placeholder=\"Ex. Alouette\"\u003e\u003c/label\u003e\n      \u003clabel class=\"field-label\" for=\"mission-number\"\u003eN° de mission\u003cinput id=\"mission-number\" maxlength=\"32\" required\u003e\u003c/label\u003e\n      \u003clabel class=\"field-label\" for=\"mission-subject\"\u003eTitre\u003cinput id=\"mission-subject\" maxlength=\"96\" required placeholder=\"Ex. La valise bleue\"\u003e\u003c/label\u003e\n    \u003c/div\u003e\n    \u003clabel class=\"field-label\" for=\"mission-brief\"\u003eBriefing lisible avant déchiffrement · facultatif\u003ctextarea id=\"mission-brief\" maxlength=\"1600\" rows=\"2\" placeholder=\"Contexte et consignes du jeu\"\u003e\u003c/textarea\u003e\u003c/label\u003e\n    \u003cdiv class=\"mission-body-label\"\u003e\u003clabel for=\"mission-body\"\u003eMessage chiffré\u003c/label\u003e\u003cbutton type=\"button\" class=\"text-button\" id=\"mission-use-input\"\u003eReprendre la saisie de la machine\u003c/button\u003e\u003c/div\u003e\n    \u003coutput id=\"mission-body\" aria-live=\"off\" hidden\u003e\u003c/output\u003e\n    \u003cp id=\"mission-key-info\" class=\"mission-hint\"\u003e\u003c/p\u003e\n    \u003cdiv class=\"mission-actions mission-delivery\"\u003e\u003cbutton type=\"submit\" id=\"mission-export\" class=\"primary-button\" disabled\u003e\u003cspan data-icon=\"download\"\u003e\u003c/span\u003e Enregistrer le fichier mission\u003c/button\u003e\u003cbutton type=\"button\" id=\"mission-share\" class=\"secondary-button\" disabled\u003e\u003cspan data-icon=\"upload\"\u003e\u003c/span\u003e Partager le fichier mission\u003c/button\u003e\u003c/div\u003e\n    \u003cdiv class=\"mission-actions mission-followup\"\u003e\u003cbutton id=\"mission-archive-sent\" type=\"button\" class=\"secondary-button\" hidden\u003eClasser le dernier envoi\u003c/button\u003e\u003cbutton id=\"mission-print-sent\" type=\"button\" class=\"secondary-button\" hidden\u003eImprimer le dernier envoi\u003c/button\u003e\u003cbutton type=\"button\" id=\"mission-next\" class=\"text-button\" hidden\u003eNouvelle mission\u003c/button\u003e\u003cbutton type=\"button\" id=\"mission-previous\" class=\"text-button\" hidden\u003eReprendre le brouillon précédent\u003c/button\u003e\u003c/div\u003e\n  \u003c/form\u003e\n  \u003csection id=\"mission-receive\" hidden\u003e\n    \u003cdiv id=\"mission-empty\" class=\"mission-empty\"\u003e\u003cspan data-icon=\"upload\"\u003e\u003c/span\u003e\u003cdiv\u003e\u003cp\u003eDépose ton fichier \u003cstrong\u003e.enigma-mission\u003c/strong\u003e sur la machine ou ouvre-le avec le bouton ci-dessus.\u003c/p\u003e\u003cbutton type=\"button\" class=\"text-button\" id=\"mission-demo-file\"\u003e\u003cspan data-icon=\"download\"\u003e\u003c/span\u003eTélécharger une mission d’essai\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e\n    \u003carticle id=\"mission-paper\" class=\"mission-paper\" hidden\u003e\n      \u003cdiv class=\"mission-paper-head\"\u003e\u003cspan\u003eTélégramme reçu\u003c/span\u003e\u003cspan id=\"mission-read-number\"\u003e\u003c/span\u003e\u003c/div\u003e\n      \u003ch3 id=\"mission-read-title\"\u003e\u003c/h3\u003e\n      \u003cdl class=\"mission-route\"\u003e\u003cdiv\u003e\u003cdt\u003eDe\u003c/dt\u003e\u003cdd id=\"mission-read-from\"\u003e\u003c/dd\u003e\u003c/div\u003e\u003cdiv\u003e\u003cdt\u003eÀ\u003c/dt\u003e\u003cdd id=\"mission-read-to\"\u003e\u003c/dd\u003e\u003c/div\u003e\u003cdiv\u003e\u003cdt\u003eÉmis le\u003c/dt\u003e\u003cdd id=\"mission-read-time\"\u003e\u003c/dd\u003e\u003c/div\u003e\u003c/dl\u003e\n      \u003cp id=\"mission-read-reply\" class=\"mission-parent\" hidden\u003e\u003c/p\u003e\n      \u003cdiv id=\"mission-brief-block\" class=\"mission-sheet-line\"\u003e\u003ch4\u003eBriefing\u003c/h4\u003e\u003cp id=\"mission-read-brief\"\u003e\u003c/p\u003e\u003c/div\u003e\n      \u003cdiv class=\"mission-sheet-line\"\u003e\u003ch4\u003eGroupes chiffrés\u003c/h4\u003e\u003cp id=\"mission-read-cipher\" class=\"mission-code\"\u003e\u003c/p\u003e\u003c/div\u003e\n      \u003cdiv id=\"mission-clear-block\" class=\"mission-sheet-line\" hidden\u003e\u003ch4\u003eMessage déchiffré\u003c/h4\u003e\u003cp id=\"mission-read-clear\" class=\"mission-clear\"\u003e\u003c/p\u003e\u003c/div\u003e\n    \u003c/article\u003e\n    \u003cdiv id=\"mission-read-controls\" hidden\u003e\n      \u003cp id=\"mission-read-key\" class=\"mission-hint\"\u003e\u003c/p\u003e\n      \u003cdiv class=\"mission-actions\"\u003e\u003cbutton type=\"button\" id=\"mission-decode\" class=\"primary-button\"\u003eDéchiffrer le message\u003c/button\u003e\u003cbutton type=\"button\" id=\"mission-config\" class=\"text-button\"\u003eRégler la machine\u003c/button\u003e\u003cbutton type=\"button\" id=\"mission-load\" class=\"text-button\"\u003eCharger sur la machine\u003c/button\u003e\u003c/div\u003e\n      \u003cdiv class=\"mission-actions\"\u003e\u003cbutton type=\"button\" class=\"secondary-button\" id=\"mission-reply\"\u003eRépondre\u003c/button\u003e\u003cbutton type=\"button\" class=\"secondary-button\" id=\"mission-print-received\"\u003eImprimer le télégramme\u003c/button\u003e\u003cbutton type=\"button\" class=\"secondary-button\" id=\"mission-archive-received\" hidden\u003eInscrire la réception au carnet\u003c/button\u003e\u003c/div\u003e\n    \u003c/div\u003e\n  \u003c/section\u003e\n  \u003cp id=\"mission-status\" class=\"mission-status\" role=\"status\" aria-live=\"polite\"\u003e\u003c/p\u003e\n\u003c/dialog\u003e\n\n\u003carticle id=\"mission-print-paper\" class=\"telegram-sheet\" aria-label=\"Télégramme à imprimer\" hidden\u003e\n  \u003cheader class=\"telegram-heading\"\u003e\n    \u003cp class=\"telegram-kicker\"\u003eAtelier Enigma I\u003c/p\u003e\n    \u003ch1\u003eTélégramme\u003c/h1\u003e\n  \u003c/header\u003e\n  \u003ctable class=\"telegram-fields\" aria-label=\"Acheminement du télégramme\"\u003e\n    \u003ctbody\u003e\n      \u003ctr\u003e\u003ctd\u003e\u003cdl\u003e\u003cdt\u003eMission nº\u003c/dt\u003e\u003cdd id=\"tg-number\"\u003e\u003c/dd\u003e\u003c/dl\u003e\u003c/td\u003e\u003ctd\u003e\u003cdl\u003e\u003cdt\u003eÉmission · UTC\u003c/dt\u003e\u003cdd id=\"tg-time\"\u003e\u003c/dd\u003e\u003c/dl\u003e\u003c/td\u003e\u003c/tr\u003e\n      \u003ctr\u003e\u003ctd\u003e\u003cdl\u003e\u003cdt\u003eDe · indicatif\u003c/dt\u003e\u003cdd id=\"tg-from\"\u003e\u003c/dd\u003e\u003c/dl\u003e\u003c/td\u003e\u003ctd\u003e\u003cdl\u003e\u003cdt\u003eÀ · indicatif\u003c/dt\u003e\u003cdd id=\"tg-to\"\u003e\u003c/dd\u003e\u003c/dl\u003e\u003c/td\u003e\u003c/tr\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n  \u003ch2 id=\"tg-subject\" class=\"telegram-subject\"\u003e\u003c/h2\u003e\n  \u003cp id=\"tg-parent\" class=\"telegram-parent\" hidden\u003e\u003c/p\u003e\n  \u003csection id=\"tg-briefing\" class=\"telegram-briefing\" hidden\u003e\u003ch3\u003eBriefing\u003c/h3\u003e\u003cp id=\"tg-brief\"\u003e\u003c/p\u003e\u003c/section\u003e\n  \u003csection class=\"telegram-body\"\u003e\u003ch3\u003eTexte chiffré \u003cspan id=\"tg-count\"\u003e\u003c/span\u003e\u003c/h3\u003e\u003cp id=\"tg-cipher\"\u003e\u003c/p\u003e\u003c/section\u003e\n  \u003cp class=\"telegram-signature\"\u003eAtelier de chiffrement · Patcher\u003c/p\u003e\n\u003c/article\u003e\n\n\u003cdialog id=\"morse-dialog\" class=\"modal morse-workshop\" aria-labelledby=\"morse-title\"\u003e\n  \u003cdiv class=\"modal-header\"\u003e\u003ch2 id=\"morse-title\"\u003eAtelier Morse\u003c/h2\u003e\u003cbutton id=\"morse-close\" type=\"button\" class=\"icon-button\" aria-label=\"Fermer l’atelier Morse\"\u003e\u003cspan data-icon=\"close\"\u003e\u003c/span\u003e\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv class=\"mr-modes\" role=\"group\" aria-label=\"Activité\"\u003e\n    \u003cbutton id=\"morse-mode-free\" type=\"button\" aria-pressed=\"true\"\u003eManipuler\u003c/button\u003e\n    \u003cbutton id=\"morse-mode-learn\" type=\"button\" aria-pressed=\"false\"\u003eApprendre\u003c/button\u003e\n    \u003cbutton id=\"morse-mode-send\" type=\"button\" aria-pressed=\"false\"\u003eTransmettre\u003c/button\u003e\n  \u003c/div\u003e\n  \u003csection id=\"morse-lessons\" hidden aria-label=\"École de morse\"\u003e\n    \u003cdiv class=\"mr-lesson-settings\"\u003e\n      \u003clabel\u003eLeçon\u003cselect id=\"morse-lesson\"\u003e\u003c/select\u003e\u003c/label\u003e\n      \u003clabel\u003eExercice\u003cselect id=\"morse-drill\"\u003e\u003coption value=\"listen\"\u003eReconnaître à l’écoute\u003c/option\u003e\u003coption value=\"key\"\u003eÉmettre au manipulateur\u003c/option\u003e\u003c/select\u003e\u003c/label\u003e\n    \u003c/div\u003e\n    \u003cdiv class=\"mr-lesson-head\"\u003e\u003ch3 id=\"morse-prompt\"\u003e\u003c/h3\u003e\u003cspan id=\"morse-progress\"\u003e\u003c/span\u003e\u003c/div\u003e\n  \u003c/section\u003e\n  \u003cdiv id=\"morse-bench\"\u003e\n    \u003cbutton id=\"morse-key\" type=\"button\" data-down=\"false\" aria-label=\"Manipulateur Morse, maintenir pour émettre\"\u003e\n  \u003cimg class=\"morse-key-view\" width=\"960\" height=\"420\" alt=\"\" draggable=\"false\" src=\"data:image/webp;base64,UklGRurGAABXRUJQVlA4IN7GAADQjQOdASrAA6QBPjkci0QiIaEjJRP6EGAHCWdl1uxWL67DW/B6jv42of6//uuJbI16Fyd8rHjZ2mZCmQNmyIf0FQHZoamSEwF3l/xPfr+df5zxBurn+h9Rv+nflV+QHQoak+wB/OP6h/r/7h+S31pZjs7z0AvlXqC/3P/k8yv1d/3vYn+xv/FyAPwnGuCV7voG8t+VP1fWixuPbP6/mdfDfzvmu/7Pqw/TvsF/rT+xfta/9/sl/pv/n/ID4R/07/c/uj753/W9bH+n9QT+9f7719PVR9Cn+Oekv/8P3V+JP+6f9795/bc///Znc2P6h/6/Mb9D/1fAP8790L+a/d7/FfVv+2Zg/1v87/y+hn9j/RH9P/J+sH/o8N/zL9x/5X+Q/JD5CPyD+Wf5z+5/kf7dX9X/f88nLP3Z9UT2D+2f8D/B/579oviTni/U2oF+1vE30BPJr/0P/16T/sP9vPgN/oP91/8fZX9KUkrV+R3q1dDDJiiR+Bd38Af/CkWx2LUR2+Fkr1UlT9EL0Z6QdPCqoqc2LvfiZ7XB28MRHKZ91tfyqMR6Q+wbt2X0jokyXsnou98IgjO8aqkynPgioMusuJ8opeR9aKYzD5+kTvVJ3FBt59P0N1BCldT7zmbX+tIF8bBVWsSk1R4fA+n75MGZ8ePuibkQ96zB6Tc0+mIoDTlJAvsG1u6e/9IaivlGfwS+kmqLWviFRxeNZF9YRnpT2Igh/eABIuVemgLvZhephnPesMR3UmR2dkZebB9oCcwRQ6NPD3F2Gqjg9D8dxWlengo8AkKdAF8C6/8cykG0A0cEVAkSUphhfngN/Y2wuYtm5LovDbN050lnZyt8KbtLhf25ismn91lMMYJS22xDOL8hx+m1u+HH3n2p7BUcICWYMbngeieoaIAIOWlVWBsROG6ysq0xeT1FY3nKVGXybWDCNIwB4Go3rvBEcickTmviy7xIG04gX5/gTbl5o/ad75dp11HSG5rxvMITJxs8s89NTz2vrGtO3j/rQZNIue7ljkLe02SJH6x0L4f2bXS3VuGn0y3sgExfBgusT/m0+4W4pFXvfLFZP1ghHxGvyDnAfwJf3IMq4PuJy3j82KedHL6fHAI898XGvX7kq73WgN7jNQ6UVnn13FYxHG6rNa0LsYSXCnyaLnGHzURuYuPGT1T6UG8m8f+NcNaKKuV9i/Qjcdn4EbGRCBd93R1FO6lrIgsoVFYXHMRPIG5oP8YPLMEawafJQUcv4h+PWjC8vcUOWprJ9mq1C8MfzJ+f0fpBU3/ySwA22ByE/wZmspm/r/5UdNU5hF0SruaUAoR7fph9KUz7K8emvD8kErgyPCeTziPph4G7geiDOovMjG94G/IgOtRitxjRaUOgn4mvXrX7JSsRF6VFlm3cvvimqaW/OxTHInTnN9eXWI+cEtUUfD274P9nmdDu7h2DJE+CS/yapbRVdheBpTANVl1WhEungjVZHjyTHtavSvIBV+ob3O2iQYJcWfF7JMGNpsDugnPyzyiQnJ4XhZX0GmLcOemOG1ukhG5Xtp6UZed/XitX1iiU2/3EA194s+w75Ai0k0MyfI1L1HZXe/P6T2/xxDP5yXuvCWI994wFl4Ig+BvoxwUUp9jkFm+QvgyAKzp026Sh11fFZ/0Kd17flkI1wCNKK0bWtW//0t+nc1oI2SWPLll6OZvXbhZmHQx3PWXlT9YHPw1fxw0EeRggDmMjWAW5num6rlD9JTeZZljgK+0WobLW/3WCPH2ZiCrgbQTdP1AKhmLUYmqwk5+OZBT/gsBAq307AGPf5Adn8cDlb3iYPf/QFZ7oYyhepmkG7SYOnT8ee9Ls/bFpGE9gGV3hQphHRqMddwFWAZSimRSOERytgwGD74g0+sZ5U+455zpuq8rLWDornH8JKfQQd5Ot+BMO+RQu4APdRhhzP8KlNemX+joh6eqOl9phkh623DjhyZYjjmgqCaPohJJq6FV5SPojXDR7b9f3tVNA0l6ms+A//Dtcsq0DPrSd3hZn3mg2Va51GGTMhd2hnBwa6QOzNZoukiB/bI64kccd/8fU2FWRkOPZgTTHjE7qu76VG+L6aSKkhi5IiGQc1uuF5iyP9mLNnwVXM6ocOR0u+Sbzt93nbc7VJAdTbzuSyKWCxPkdcQpPmxHoGH4tlHD57+C3lNT98SM5WOU1EfKfmaKabxCiDb7YDd3vGzv7XRahjKyjPdpgiNF3eWOPVlVgav9KjS+qRFK5tperTfSJ1krgAe6FM1R9NIKsLwyytt4FPmlcDGBXSsNh7a+k7bFg+eqNoZqk8I7U8F2utFsBgT3CWwChBU0ebtPaZs2Otr4ouR9MtV2ZqCEF3r5Kzdji3EP+vHQmuiv/yTpc/wIqH03jgivuPzwuVzqfthlOYFcnnHLiF33e1bPJJ8Rj/3Lw+DJDL/idMnrgImQhR0bqjq/3Qld8/fhnpAS5cFV5KgG4txp+XbTYLWpovCkXRNDY3h1vYUmDu2/4ezXtIR7bwFd3R4gC138Jut5UpAPBiAH2D5kZOF4z2oPB2aQITJwHbO4SgnHMLM9x+6jFF0Jv8MQWoe7eosSCv7U3pN6SHOu7f+ff0MPK+d8W6EgmW2fL9JzFH/8MfBA0bmILkksyL+yWOa2nY+XzavbuO2jt12CcrjfRaE6yNlUOYh9bxGDQZt0jkZ5YKyMPxz8LmiKzKHk4wYLvNs0IDhJY591Zg/puesUgofV8/2ac9jd/4E7w/jmrnfDh7O8cSWX+iRFVWrNQCL9Slyd86vsP8XiNM/03zBBUqJ1MT7f6J3Z1XYiT8nHwFwAiH/A97b731yRby3MPu+iSV+3sJE/cq6jXGSAuel8UPo/EO9L1SSOHmL+DSuk1Pt+7p0l2a58F6Oev2CYboUeLy1dJ+2X6rMg9tzMn713FlfnTcbbP0aQXt8AfrVujI/KMaXVK91RjQh+ATfHrWphiarU4OItFUWQ6XkzoKgGvU+xHS/C0XAInimoR2SdKLL+2fSrw1076jbgW5AmmD56d0KM9PSuM+abtXlJyq9Y94CHS+SOM8wQJUBAnv0uRKecf2SMdA7f6EFajommwIkSb7TAg9jqbtcLYxR1SlhBjcFpX9E/HtWTzKunQTKvxzEr/BOaGxQVlpC8aYjbSHYYBvw8XGFmCWfa79MgnfyL0he7mpbRcTKJP7ETbU/tN473Nb3MIzupBukm7lFF39aqPw/1Kb95mwFprYn79FTn/e+sCWXWdVMUB/bHu/3JdNKt07HB3xnJoN4UFoQIaA8Vg3sc05mTyPjpqn0CgoalELfKIdY66su+cLF8LBaYf6sZPf5ppNv+U5j7K+1ZTY14vq2fi7hYpJs6N9JEYmg4/3+4qQReoKSot/zxysxhBck/20hVtf2poLyTpHFgTX8S6ACXDhnz/p+jH4ddpPZyUhBYYCOUKARc3h1EqkSfT0FEGdafK5fO7hnxXPcABcH+ySN+72PKjRb4zc32STiUTi4mBi4ryQffnl2eoL3N/45jugbpONmSLJQ7lVm9INdGKxt2EjFquETA9y+d9Etw7usyiBENSEotQ9t00lm/PGgOJ/fIBI8ryHoaR/t6deELn9D75KimItS1GOhRrjKwVFUcHIkUowQQp4MZZpemMCjFZybD2h3tV4hcN1nlbgS8396e+PcB2XnUpmUIItqHKEpBEF/TKGiO5/EonpMflKiixzaRB27mHuDVK3pE81Xk0XW8VXMxkwGo2FWTvylOOfBrCXt3AHLGObEmBuXFIzSZUkvv2WhDIUp2Rr/O3IjFJC8mTUf5HQFiAIp7fDrfjZ/m2ZaST/wtLiJx5iTfwEkLcTiCIwbr5QCA8fBTPpxNwhRu8HQBnASGGqFTNC/Z5OehS8X4GxQpnwUlNYsW1sAXK+MtLWpWwro0S5kGWwSB2cdl9yUR3YeUOe7cQiLCkUzn8eH+6qC+gwEOVuixFZ8vKPc02sYVkcdrHsQSZd1ovvv7oSn2IafMFzXEbHL+TPvB8uiDzXNjFjnjoO1Fku4wqhEjixG/lUr5/EJDMK+vTGsSFPZfD/AhwHCxQsdkdmSgNfs4v/ShxbWfkPFHUG8huthYOsWrit3XHqU4BgRkk/PSu1YE97R02sinMaxclgmeO6+gF1i3embaWHKZpxKH9GrOnzNVn+JQthfqtG6gll5UOdqhxq3DOZ+4Vzj4n5SO/YmfWzczxOm9QImqOYHAZl0b5m3vozmZBaK+HzMWNqErxHFEZD934b6w/nhCCpGIWA80KDFpFXSCix9WAXnXDKMaqHoTiU7A2II1o9RSmV/AnccuHwmas1LOvknRaR4Ay0PvuP/s4JuilsJ4djGOxpVAMr4cnyADMAKkQHF8XpGyM5PLC1mIsX1ZowOQb9hSdNIIrZjPlmNZIJjuT11WkDPKrp6bMCI5U+Yvnxo1hdbV33y3iNJupnHaJtZwtZg3d0DNLu2F+It8z3WZRb01saZLxrTd6QeY6sS+9IBI2ZLw/SlEFec5d7B18SOWH/JIfS4QhBZGY4V7CRzuMOP2qJR6qQN1l4BYPjTtdq1HOrlH4M59Os7+MOrHRw7ECAhwZ0egY3y5lNJ3yeRLjJLCk29OChVS7YpJZxdLySb1JoM/BoBcI+O+b4tFXeiWq1nacVVK0gEljDJo/YmAAccf2mGfl3f0Nky+4obheMXQa/cTd7Yu4fk+bQLhrbkAaP3U/Be3ylLyXjkmL/fd91/S5PoNJpT5NhYvXNQr3Q2aYX7vs9HYM0x4guXPE83MiboaZZwOqNwg+T4+Nd34FPaJN1J2fbmnxN3s6zPmkYKaaguFIG8yNU20HYbg/K1iNyj4R+mVXtpY1sjIgZ2YQEoLLphqrWUneTzKxUUGDA3O6HaNziqTLVme31VzNsrywE/1S/V0Js67jNzAvyeVuHVhT/Zy+diQhi7fH/jsEWifoJ+KtWubkHOqIjX9TrgEEk3HYRZwLJIvfm5UZS9XbRen6MMcGd175cbDf9iRbBlXA1O7T9BG3uH3kik7DvxIpgCBX53nNHG11GH4ybppJ1bYqjeqJSFt/sH2aQbqlXm2SWfsbnXzo3Ajc3/dl11Md5zDsPnPD3QuWM9TCCnVv2HKpiGbFEpra19h6xJ64n7P5Q2eCxxJ1m5J0p5mSOonLQGyulzvcnEEWq95wzEO8BomirPC9/AaXQRocdB+32i8/Jw6262RNpAefakqV1pshr2/cBo62/FBe30EDkfCvIGXwRpc3I/PsdxcPlwLgCjV5AYGJ1Pf/T1UQyevt/puL3fi7q6rRA0+a9O8vi8XnbFm+3gICS6at9MG8vs6DaWMIwz3rveWYMBWGbmugJ1633ar5qulhyOvpm5n2D21/B6ZIdPexwVsS7NCz2nq4ZEwKeRs5C1uR0jhmnTuEki7eE4rP74kjyBCQIKoGV+VFEU/sJuGELZNKnPlvbZ7v9a3+iJrscfGiKXsxVrGtFUh3s2cyNJpOTtvoJoV/Tb2f9TsIsz7ibEw8UqroOR1vWK++R61jAJZFgTNbg43/NcFEptTBdP46fb8MAkosyxKBB49spPzxyCHPiMWxXSpheV5DC3EXkiXOxahtWKAptB+QwvXff7nUx/nQDvpZAyeN+BcX1ml6L9/IsHh9BSb0UyLSGwlconZQTY/t2/gvecL1pPZJIwfomQNlegpGyDGxBqP0jJB99RRxh7PiSiJtwEgvBrvt/c69M/gRF3/o2Ly7u0iEfNVlAgYLb0F1u5KVXoKAsswuLzg4RL67WQoRQNE4Ru8y0wU9tDQOsMvBLowgiNuDo5/JOby0xtBUzv7dO0flVJCW5FVYzYhfUXJ4K7n33cEJB72b8PnOqbg1H/8sp5B4Vbl87Q+iegFFz8XTxVU494VGuVt+nj404Jf50FezkOQGj/d+1pUhNkLuR3zlNOAfj8vtomiRpEGZ+YUoxQJ5vUguyzNVd9sB5k9j2HeFwAsUaRTLq0OYgMA8vvRC6g9eOKF2IrcZMB+ABzXd5SuvKdn9TKUDRi0wh+MzDjzBKg//16+5DvzNh1uPtEaI+PhcZwIveEnNMQdVM9PI6K6Ka5ul276YieSpupCk3lywe22Dpcb+UPtOOjnRbErPGdvirfp3CqmORsaJ8aeyeGG2YBNYZWqKSXLKUJV5Dy2XtTozU38t+mA+nVfLXVnmajecCoZZwgc/ldqFcC9ZRdHjkvuQGHv4nsYatXHmVnF3XuJHijmRqBGLLEazhvHTgkiYv2VyQb1dKa/UuMVeowKudNLRPWG/m7zM8evqJAojsX7zjykeKF3HSUgRh3hpaayCpp/svoiQER9DYLpAR+7CRgwtAEJqwD+8bITv5Mv/C2yOXbB3KuJdHFy7HLUpzO/Y9KRoCgQWKq//tH3FXSVN5GZsDKIagPEAztNKCjFrmxAyRfqnX1zlatZQ6BtZozDRTFOPwad14kbJvivn6XC2xFKdmCvVrj4UXka9rDUfIwAzY6YlNvv6OAoZPRckEUENxaM9yLZWmkF1/UmGV3P7GzgUA6zsyRxx8Dt4ljjWUXy+c6P35tJlldcdhj1/zm+DYrCYZGKLuXRKFk8Uqc7ngM+0yEnLAe51onKYCSmLmOuusUaEcE6e1yKtE/Mso7moF6EOaHzXd+7+l3t6hFum6hVfJj6SB9AKpIFBgncA4pC7WXrfO60SnpZJOoAX4efSIM/jKhEzjXGQlfbdJmjxlUm6OhmJ4iqVPrI/+e2AZ3Pydgv1Wfm0ejE37kVJTbkBZpVpN1879vWBz55/NAPT6ZiZeC/3U1LpD4fz4IVf+ZGG/TzbqJiCRn7qvqXZP5QsfZYS7LX+XfBcOQBSCjhHt7eSHGd8N7yv1g9mW924p17BEHhYg/y1AFV5zvixucSjkuPTtoyPXPiJFliL+Azpb5csBsAbc4qxQtO6jJJZJIUxy3EniU2KXkpp2N6vowJz7XzRz4OKT07AfP1q1PWZqMWFyMs+UiwsKmymSJ8FbP0TMdSWUAGVCX9zBIcDIya26bUFnwyTENMvOtogEwfqnkRewKhFOeN8Ob91yyqRgQllDbohvqZ6CGBJMiDqifIqUMgLXDwZvG+pIqB7mAFQ+LwDCRJlRs+/ktug2/2ZLbWSVfkvtYJrYwMnclVLw5q78qINI7kOxUYQxr12o6b/mAH1zTttMUoOCRXGOZxXK81Bwa1Ij2DZX5cN0YoJmSu8C/zVm7S4Qi+dlE8krq5EnkMTRElYyXAmzjSYLXL8HIVo8G7OztwxBCJXiBkF3zahRanIOQqTfRwRA5/RHSqrJSqCWJ6vKZychvEmroq6Z05Z6WBRl11N2cthD0UVOfR5txgv5BonSCBVsrZ6WzaaDXF1LTL8OTadqphPRKPL74aNRJkBAXmRquL21YfUsifdTpW4EAW3ORRXnFzUHDpySrzo/kvP/08AaPs7+Wwlfnu8pzq9y1xWZ9+9bUBQoy8KSt8/y+abcZn1tJA096mR9/dbgGTgS4bIDJacw2n3oc0IiYnqXeLf+4DHrwxC/SgmfKlfdgo2mscgAMPRwAh2r8I3A/ZdbjMdTbVQquUZYmikXYT/6WoH1yTDztL2Y4/Is+2G679l8MKVHBk9BG6gtoiiRXvocHnh62S7w+A6HCU4huS7aiFqTYSkuuenbUvjs9y5+u0o0Dl0jAeY0B05hcU2jszMtWDZfAUWptuFRQtWzYkysGRs6pw1I5uevHHI/5+/D3TvU74utWX2tsNpJ/HGgTY9qss6evqimtA3UoclkEE+PVu+S2Qj4jUgvOWo0RLC70Tr8jeW7JHkZWJZt4JyAwmXHKywYtNKcWbND5PZCHKYrXO0SVj4qikN/W+cpI8Y+KZZWoHyxo/63ubo/E9pm89M0plixzTEvAbFlQBzcVrpUpbOkXeaFZQrNMUhdON2EYwOJEbWsgpMPgXybPO4wiEHlq6uF40mf8ZPDLwqzPF6zri6dly8p8w/q6/y7EUHLlLHzuXu5FLiFfixNa10y+RZ23d4V13DPsToo7YrZ6Tb9q4WnEQ3X6PBfTiRffT3AX2xsf2R6iKdDHTd2ppYrrhhY1MWoD2SnCD9Av91WWEl4q08WCPZKuT/fZAQL8MinZ/b3lT/Mmn7x2DZnnSRzg0kTCajLJ9g2rWP65/upKe30ahyEy9X/HN60WF1q4lWSLt0gEdNbSKtxfj8eFRxaNJqNw7KTgk/PZKfenlesppc43t5aASoeGjt4G8CteLRMZsnjpTSCrGVH7guR13kYtvmvlrCvcERdYf07Exp+JtCPclMaUIXtkCyo6ArvH/+jPanQ5bUJWbFS7z+0v96P5uYAo3Y04d22+gIss6xF7ykWC/VEgtk1/izi/R57YONeFs4dr+1IvWMynupOO53vPNhj1dAsUl0fxAkjaszdCm8ndhlTTZs8x3cUrPUDqcS2Wb4AJJEZ9m5VaVR4K97dN3ixGKHgcuFfPSqXm/fMsAV1XTd+99zt4FWsEaxCPVQ3w6BdcwgsgOxdhg12LgXY6+j19IOovxBVsfv7tIkC+6131o1S64au3T6lceXL91NMYNWkbU2/f8FTrI/9+Tsnf5VmpJ3CA6ILIr705WXwAh1numLGD423MxCuna9w6orstNTzPqTmH7/EYlrEk4gfXx2KjfOnhxuoja1DNBcCacECLpvYSyyKTKMu6gh0vZxs3+I0y6sOR/JEpBR9d7E7HIFMvli8DC+S+MFMJA48bl9NZ2G8JFi7tDBqnSpaiByG6EYYPCCU67hBDnQQkTKNsgL2y6wXuEPm5NmFpNskj3Qw4d79PUlGM1/ka0V55RfG1yC2Ke6Z/7XR0KI0pL0jd5UFGCHXrS2blH5xaiOAS2FuusCCV87lL+lH0DQznfkf5CYS447KozWF7eujyPoG85Tpfi4exOonTudu5Aue2PBdM/LgBqfOCp5MemPGP1TUe9GVtDMuYxBgZJS7WaymIvwd97yojfAncajlJDuupwcM9l6QcYUCKXOC3pmbDbth0txjn/mnaRQVA1ViL1v4amm1NBuQwck00t2Rl62y0NMN5NQotJJJ+tLfeouApb8WRTtfdIeMz3CKkzDRh4XvQTKNTXGAJpA5dDwLRb2wW8FB1l9sDiD2syut6sJM1pjceZ1t2diW4e8/92bI29SMgDEylioJ+QB73kQ01gdNt9uG7x3jsmtZsTdsjPJ0TN4nEsUsiTXuhSaL1QdNs1JRUeLj1NlyYGeT3rTN93XvMR5r+vQ00PMmyraoL+pEz5P/1qRe+ZTlMSrNKQbJmq3IjyTShEvopWA5JThmD20vNtMTHc45Y1gkNp2RhQ87hDnucT6Rx2AFhBHI54Q9D+PpKcbc6WgVM4O/6ltx3Qqqx3Ded+xwq98mMQpUY/6SrMcBLTSR7dkdacgIWjH/4v1aocfdh2BXdUmnFl9UQ58ECG2eAHZ3b2cvGFSm5Rm1gDUkZxkj89hr9ZGcjh4kgG/KWTuqmEWBvOn0Pt5FpP5QtwVjkDMF+FmS0AwIQx7gUFsxpUv8f/hccu5HzErMeL3xa7611uBmnselwcmlcitTeayzX7nMmqNyZ8ibHLxbEmiPjIDHmcbfOIO/MZnIXJ6mJvfIaZNLTfGWlF3+BhqJzfCMh6/yzJH/BRXJ3ILssJatBj21SydEQslh+z99yDlWnz8U/k5TIfFk7etR9FCcMqVpsHjQqUWb7PH7pOLs+j6PAAA/XxA+5QesE7rJX6SYL0k0/sJGKyp756cXXuT1KDuI5LwHR7n+HE7SGG0gno3/iWI1p9RGChpW+cVXwHTzbu/7Z9SLf3eLSDylF9yAvV5RAWwEDVbE9A1/5ev5YSSVCfvWfRkuf7hPn4BKdXiiuDubD6yvT9E/CRnqS4RnBAW6/E7XW/TlzYQrJ83mCdx7s/zcN6pRaAxsxDS6vJZaBvMkhBdRZkVoVKG0rlc3PQoKh09la5tq+QTDBt7H1/59VMc9zu+guo9Xha07jyoKhEHeGtzHKC0ZJBgWlOib2bRaK2ZnUmQFy4fG0Qk4zB/qSmWdRu/uB9IkJ1D6jAyUkMXDh00ROi3aCINz8ga7lSN+qNVL+VhV0GwI4sCWDepHht956Qe8JkPFeRvpNlj3/twG7uTYs7Q0Y12n2Q5yWunHtmhoOZjULh7wPQ48tFxl+L9pTDztmoVWf4cdp7P6e2NjyFB5ln4eMWYGZuzqqIeZQHWd83+hda5K0bpVWMYqrKBcg8ZV77AwZEm4T60A6Lb6jlW2d3SA4WWrJPwNS2SOt8VdXMpiG/Ytlsr/rh2NahANs5u/DjMTO1U7PtrNSxehVuHGFxq7e/a5RpLLG4QcNa3KK9YpWyR/mSj2Mu/s8eLL0Eu8oTmlj42EM2m5Bov/X5tZokWTYczirER9RWAkHs9GYMa3idUNVFEfMr+eS5hlrH0d80o17ZkW4Y46R9YWQpLAZvpHfQkmasyChI8dXzBW0Ydp2QNJhGtMByimfNEz6vGdeMZrmmRUiDMUCcJlEoUcOUMYBWyZPS3LU+y1Mq+N+ETseHFlAhCf+L4gZPXIMUq1+7XVc5fB2ZI1ShGnIH8NFnHnaZfj0sA70FzsCiyQwDXaf3dJRosjoyrv8c0aBw8E70NuDfV2gmAJJyp+LC0lB6Yh7Ax5CU3pUXQbGrM9TYcKUPjWf6MjmKSUgAgj6rrhYHMeBXanHp+o5dyVjDCR2I+wt0Z9jsmQXnEw7b4W/KIz7eigCJdQK80KnPzbIzOpxOIdMWDoExzwOtrrwmpwX9vt4ShJhWPf6Nn7C16JkETSVnbKpHDTNRW2mF76K2tqQiA4497YHRH9Ur4SEAumVjWzvdGyeGhSoqjYXB693S1uyK7kFLD0CZNnlfMVWfooDsmhbphj3q8pxsS2pR0yQGw5ye8al38HIBRHLD+RHCXv6K3Ka5PyW6Mlnhk5JQmEuTb0UyuT7Ipz0Sxvro/1MBFdcm85mHRyEku3S8z2/zbztoi+pbVYyT3QgckW5kg+c9ItoTlIilJNfVfX2aBPQjV7D1P071RWY69nsDFTwVYiPD2mYMfD40f7qfyWS+4aPl/wlRehgJEyCI0POhaYW40zp2HLMVKSJCZKL/p09F1dbYrB4CNqPyC8XGnPORU3NzaEHjpaBNIwyXXq8P0TwNrx/sDZOm+P77Ahr4DKmjx0JpbpY14HJ3g5n7WWjmPAmR8QUz8VIPWVEmn6SGy/COc0jxVnfY8ZHvgqaWbEI1Q2q46Ooirvu3CN6qDZWfTzKVjWNTMegGkPuakqKCzj03Gz2VxO/QIAZSBXcPxY0zVFvtK51TKcHR06ecnnlwOH3L+f4oqz/1JGmRvRLRbgHBVFgnywem2A10kEATRoPz/GXXFT54ZSzJTvummC6CqLLoFeOIIq9F0ra0xAU8SANcpubvCxSSchC47tAtqE5TqMcs0KkW7ppFAJrzdXxrznG3Nn70yToDu4uIzymUTLQYSZDpF2xOHxKfFsOli3foWj5nzs2xqgHOqFSxIA5nYxxRU0xuvpAFiKV0xSsOwIkp0aEkd5lNpazcVkoYzY9RFwW8LPr+i8MRJKT0ZrqeN7KrVbatvfzGOtZBOJJp6TdZMaIbyR0/J+GC1g4WqeBZbg/vG8WyxrN5newgagoI4RL+Zn8ukOtAy+lKjIZPT9DRJjsI7jfZH6ab/Z9nfKTUz2VuxYMoGu0vTFrocBrvSzff8yXbuOVvJ0fsrqE98if9A2htNd9RIvJVnFZMmqoNWll4fTKB2ecZlTf/CJtPlVEmLRaoyY1RM7SJ6rAynCbvIsj7FUDzGsAgbsCOLl/zHUWCfZOQmsK+aA8Q6UlH8LHCLLxccfpp1hMpjUO1RGg/B3EpYELbAsS4hv9NPbOyupnK9R5eYOwwKpesQkJm7u1SjVKirS31KqE/I3SYX89iUGXXMrRT611oHat432wOoUDMO+PBpH84phxTOjn9UdWXUUpzCCqa5oLfjm18kIvsDr1t9U0yk0tgRC8rS+0yKLsZJSyVkvW82AbLFfxlJj2EFsWpMMjN8alsaP6bnMGEUvdwtaKSFWc4KClZKgXPA6bJJRkVGFR8kr4rIgRdA/BOoJPYgk/U0gV/Rdtw1bDwxOF05qPEhufbd3excohwKraIBA2UUXwzPCBHrkt9h9cqDPaGPT0iXm9Ps7ea+0djKdsGGtlZHsa09plsXpcWdS0zBVLPEFeIjr/WMu58XRszDuSxQXPKH4CPPA1uq0H+QBUw9QAHLCn25qjW2ckrUex0+nzbSihKCN0TiB3Mj+xkJhpmuXPHcZGYrzrbx09tNC0V/hWzbUb20MVav4UA0Me4KEu71u9OLvkhIyJHAllg0JOsKdFknvdH0SJS7fUuSXlOtZo5GAq6QKwCIyDFTIWZ4hfBjkPNMQy0NQCt5wdyav6IC2N/IYugbSL1tQiVcQvgFnNoDdzT0jgkzD0IWsQ/DwtqSUc4zKV6Pj3KTWBqxZFD+YN7HPisxG/fdaAQvLvqx0ct7O29ACpej/3MUnuIp3sNDAIfI/UMqnzTh0JY2cbiNAp/q/L3VMF2/yJOKFzU/7mGcbpul2El4ZMpoEY3D0xtAkPDnCIkii+4SMl3vjCA0gE16OQDRe/3LBFPKi7bM4WZMrfXWMXwF5ri00v2/bU+PgxJY5f1mntQRfwI3aHqa7kI6SV7wZijbA6BDQ4OgnAQm8VNijgap5wtBy+NG9txrf/AXBMnKqhvMT8k1DG056ZT6c6YnVX+VSzyJowyY0+dyCA0NjlrE+E/0aiU99/c7VQBAY2QAPhEkfSVWY8nq/GGQXucwvqIKhv+JLT3P0Fd9KaWJaOtbY/OOOlO6Y4K/RzDZac4rzzxKk4gSdxgtUNog9oMpdonB5533X5uGAkSPTnRM4kQ3fLIpRw0JK/eAQW2il3tONZadejgY7wAVevAD7BqFdEcpvnlwOqxzR8u2p7B7L5XJgo1XSBKPDRUB7HffrrLUisUi0sZ0GGQdjGp+Y/HJlEYLWNerS+pejkyd6YE/GwWcc73x1hXGkAAjP32tFWRnfIHHV0PzdXrXTvlbrCVUnbQDZRYGgpKqm4ZIafIRHt2npNQWsulqGeO5lK1x/jJZ2ZniMNOt3dwWH8keoWj9KMmtbO2FbOQutihNKwVb8Yyza0LczlM/H8VyFPAOcrHAbHETjClbKpZrnBPo4g1nLEZIOmvPeIDmoMFSNGLKCT1OP8bZVCDKZ1aGOtTqomgwhzQWPGqbvmfz+GNNhEYiaiFF//xVmPvUa+RxACA3F3pkHan4M9tj+2tU6qRDGi22sis3/39AcFZD7KHYzKiPrtgkIGhQWW6Bs3ENJsucmfQQuJcegGOu5GoWOBoVBjGOmPrfzrU7kKyBp6k0CAMTIro8AGNN6YsniSoe1kw9cWg6PzTw3qlhgo/2s3D8ZBiqq8Nfo0vTigiLbCaenwftzWecY84/7F3NKoZzLlNH7VkSYnUpYVU0BHBHG0s5MOJxVQwZH1F3CmNd1C9e+u0X2FU/kudGbKPPyWPSjYzmnMSgqnaMS7QqscmCQCjfiZTqb48GHl7dWq93aWmfRYYDLYsVDRGaRn9nX+hkbnuEOM7CsJvB6jCmNRzWpABqaW6mj2tfGSJMfD0bZ4RhzowHQxheGN2TZEGGwsmwopil2fbTEb2gntu5frs3aG1oPi5X7m/R83Z2ZNP9A3boQPF0MG8lE23YLi9Q55/Dab20BqClTdHZBPr4NJpA0tyTJ440eMyV81YLuI+wHQikGeESXU95tv6JWwU3emIudYlxq+sghjT2Wo5Ab2rUL06/TSddRrxrOONr4Rj4gTpePtQGRmNdXxooix5BP5A0U7kttQGRmrysMz30IMWHh41JAxyaAyrk76lKMrObX3u4BEopi2bliHt0yHxmyopK0JhTryBYTgyfeiIRrH61pP3Wk/Ky7BR5yVddltCPJu5ICV2CXfWB+0EbF8sizqxFdOwdUAgYMSCZ5t9AYzM9rtzirKwcl8pbbTpCcZy3BQD4G15Ug1ZTqF1lStlO5u+iuC5kcMsBheM+IIV47bE98DXT7+EjOFf9VZlqK8VcfVYTgXo9htf+xr46lvhXXOIKYOJwbxXVkrfmySZwFiKdKK649ntHN6CeFDan122bZMzcgVIF8NBEqZ7XnMtd2g2Pp6AeuBONUDafVaa9IvKkzemfW4kZhrHOS52ha8bTUS0s26Y3X9GIqWxNc/BndUqcoyH6/IPe8KvvyIhoD5aO5TrxG8x+p07U05gcXMHGh3oHk5YZaoIlGQwt5gUTwmY+YnoCag3mJycavGA9LiStmY0CYia20WQldQJ8RdQbpami5tlNDBTKllYG9jDzxNRN9AGBw/4T8SUeMN01l64ygTRr4zuowZglmOM/ORsO7adPgWT7HIvt+kWJPbXFhdiqPUTxS3+kSlpX2D0VJvdDWV7JdRLzUU6wT4E/rawb0TxAfzy5cfjDFOlqomIWFIDLq1/HIpYOs2D+blj3dNNYgIUNi2mYms5BSmMvpE+UgfAKY3UMl+8LndcGw74syRW+IW0z/vHQK4HFFRbEzwkdZiUn5FlxavcwlFmLEDFDZMz84ckOoy3eTIUnWp6VqeZBmxo2ayx1HVq/Z0hxmqpbCLjcihwJfdqC+vRoeYc2odpoe3b5TKN8Zx8avs6KNH0goOZCRoWWFijAw/k42sKpgnWCijrKOpUGLLsvxx5cU6R+8xZFOxqOpTujEUbUEA2HeurdbGShOlVqJlek0LP//sQ3WdJQT4ZFo2vqXXJrLTXJC2McAGjrqPKn/k1mHbV2A/JRhtnjJe5E9geK9hnr+u97HRpxLyd+N4Tg/NdjApbYNqb9aiAKau+UpjQa9a/q0YkeWAlb4hRLoOwc6wmENtNqHoplRoplrL/VRMsKUbb2NeOy0pyFspt2HGaRp3mk9Q7Q0jCW4TPYXdZfV10I7TD+qBjDqh23pv/KGEQ+Zvgse3V6joRQmDfqMv/JaLRMHuri18gqaJTOyKJHSkzFlXmSY6kzh5RNc7xitdrdbSyeBSztPaiwPG2mus+HL1gLfJuVn0ES0SvdlQAh5OJqTC/RKv49IueeaSjQcHkcReHlfEq5X/aN28/slSPeXrYHWN9RhJUtyiY+h83LRoaW69C1vLBgxfUxujj7+78ps8dUye0WSQRMrSuQMpYHlc3bExjSyoZ4aC+toMVU2U33nr3wAk4W9Mw0T4I/7wweqp9E7VirFI7UAqMdtIgKpsIVnGCNJnDcln9lF52ffjNI5q50vMzvwXxa16pDA8VslAAGobtDVYPpqX55cFi6/dXq8wOFbctahV42KfzYJB9lAg9gQ0J99x2wo4A/Icl8VZ420mpPHtE7Ru2NY7QXLGLfanDYqqyxyOpyyhuV/aoxDvwczTmHl1lR7Iyfx/vm0NjGpk4tOws62lACQmRCb9/H7PO4W810KCp0dK97PQEqsvh36NOngKaCnzS+OzMogZ/o5IZ/NMSdWtWyBw/SKnQBMoIGonOdycKQyZiBfyc5y3/hMoy6S8b5W3SiwpVCaOHlPI/5cTAc0Z491eo0hKVBJMna1j0llCOBE7GOZdKS+ROQTnzetYOoaDCvH0/0EO137kqtmEg3HCl8DOt+8t3sGMwKdzWZIcnO0Kq9yLgTj0Ei2MrwCB0Akga+vuTnmcqJt6sWK460ekVutggyq34c+SbJwRCbjKlkuixydySgZG5fRVNwFH9T0XGn/4oqLe80mGYBq97oZkX8trDPq5LbBzEfPncdAAMTeel1D0+vM2Lv2jyRpnHQsByCEL+cRZYv4qplaxPW/LtU//R7vEYVaMUbffbGZqvf5kEW+xXTa3ynYb50Mxn9iFaWDPkgwf4KNuZdlC1KLNLNAzcA5pnB4Md19uLh8CjEO6H9IMTsTw74WVDS4yKhuSMr8RdFWtgHk0hrGJYjMDSkiSGtDi2vZTRKX6BERXlBSstMOs8QuPle5MQ7QD0qm1zGmbquTjpOM9IJsxYSJfq4RnTXScZAjsqwqsGPJazTkt+Q2i57skgTk/HsOC5C1TEXkoGzSdjtPPhgfyCpIf/vET2PXsOHrhRWazy8qoEYB60cXQM8b6ZKjs9dT8tYWu0EbdHo/iBsISWiuxjG5fBC0mPeFViKTPYCmSddAt/bb+/A3ef1ZI9wTlBnxdJ7r4voEzTKxLaYUeDYBH+aaZTJwAFrlaCd/P2vicekY3GyRVTcVftAXuIWRc89W8vSO5CRL824eawZ/uUG7v+4ox8K7XYrgFycBpm0HvDpoj5RW3wmf4atiB1CSJxjduS9QGy5Jujrlfi2hgm6Rb4Do70nAWPKWf9isuMI/ldVhlkIHMA9rk7oDCI3fDNYUSF9JJG5Xv+Vltt8WnB+q1CuVm3BEVH5PdT43w7Y5jWj5F/KaTOIQm7yRfmADj2rCUuLhPwaTt08A20jRsb3yaEkdFSbiWIjaIkx4M5vKvJLYM0YaIiyJ/wrs3gz1zfDIDrNzN2U8xsacsF6teoPMf5hi19uxe2V1ynVOrjTNj/SwY+8F05EXq6gnUFAE2pUnPrE/BubDMzB5N5Grj121ym+YjFXBiuBqjF35w2t63bLfYJ47tZi/hMqZ6IItHoB0kSfsWG/qZFv4m5eMBIeT1q1OWkROXts4tiZnLFeFj911XP5PJAQiSoXoFPsgnQrbMH9NR9u+Cpv93pLkyUX54eDVnha5DlV4dlrwFifS8cl1IoiaNmLF/Sh3lBtayra86xU4DZd+VFepg0Plw4cQq4iuyPNvGo2VwS42VOg0mXSndx50UAsFSUIgyYf8Sk/g4d7qMFisdooL/3zWRuqkoxVHk7tgRdGqYIZQfXfKreEw4yIQvgb/jCh/JqDSgBA1Lgmlw2nBp1nZbOE/d+u0XjCYFhDwabTee4ZhHc5l+JS4uYbcdqXillc1gXGEYaWBHZijVNHaYgwPXl/KMv4yyqDPMuz3kQuNAotgj5qqiCERM0FPnd2GXXigbXWc0HFuUWz3bNUDfDtklrbtEzqHfdQ/5FVTEmsmDvUTijC7v6sbM1eFUDPD4mDfBBGw+nXomGVH4Pk2Rv8hJ8TfOqabpRd/XmY2qVYcGFUU6RQLB+zm8v25roB8bbAhCn6Gd3EkHR5HAemdVUoTPu84WKGJOvz8BXs+/aiwii3CdHCICP/sQggVQGVXlJfmPLJt97KwzFbIdSLR1nZyP4KVJczML5mowx5w6arqACMjEUH8JEYu6rtm0ZT0HnJxpIKyGMF5MbXAi/oyulpHKz+E4Cl424bul3HgX7Hi5uPHL8rZRka2snr48J9M7ajNwyfY4F7614lP+1SYHM9sO7nrGfdZcUN6VdAm0AHZfbC1ru8X1z2ejg+3tk08zI+uK+32fgLv69Afcxcqqr06YnIWn1ju7VJMW+aV7PbWNbRRETPKLtA7iN5z+S2Y5T4f0SJDxMDZjK2MxxnGULO6e+IY8ZL8p9XDKU5lwrMGB5h/NGWu2GwozIwievDpvD+q9qEt/ZRIxn3dFK4ZeOYI/K5Jj4QDv2kV2XznTnQtNoxJAC/4yqioa8OMa5O6+Mw0pwKq98oYyYzex/vXgUpVFXTrwg4WcW+mKZcAcal3qUf+LZKzWD/TwRRq/E9+il/df9s678OhvQPoL9C2wHbIT6HvhdCdqEY/5UJR4Y3+o2ghzAOpJ0p3ZHEVm1WrLmpDYKDkZQ2SBSKueKgA8VB0H9AbZNS24P3mLk/LW+AUu/1wVLPanXRcyfnVg9/Iv4Z+VWvTFp/7fZ3thw5CdjOwcdlDcpgT8gX+EkapHv8DlAupDkwfvdfweAzXC6nFK3xmB+YIcaSMPlBL/HlnUgpTNla8tIzGW4S194nGzJukwT3me3z+4A3IWMvAE4f0qNN5WpSW4c7uMIhF++Urnkiv69bhA/frOk1SMX2uWyS766scKjvhv6MlPW4xlGYf7ZAP6TS4oieyNH3NHpO4dQ5O0IZUXN6caZvlV0qjKb3RhUqlJxsJ/coqopnehtrY+DFnsp+n5ycXw5oY2n+yYy8bPgr1t8/0d8vXSyF8xaf70gPA5qDJgTQIjExS3GAQGqy9nmy5HLoXlo6dxXJlTSMTVr9w3uAWEdFgtCLcBXpOC5OwA7kRPr9GmZOjqI0/EtGu7mgnutkhCmtENaFECgqDCKToTLhMeSW3hAxyqSyIySrj470mVADRdgH8drVN6u1wdTfaPPToxp3GTkfzwJDD503SvcWafOGksl7HTyICnjiVBZDNCAh0L0rRa6WOIPoTJKOIqNAPjFjL6GTosQVx0cMqOpUBGIdufv4ekD0TVyvjVS0okMZDBnLij3Vsl48UHOkvVDYKvA3q3KvwS7UkDbOUB2ve8MAnmbiPWcmkYVOk1LbB2RJckUlyyFMM/oSrXESxvJqgKOPXQlK5/uxjuQe+iRqyxwpp+yBMgZbqlvo/yVCAMhHWE3X8DUb/auaKb+SbEw/K/Ih1AjylaywV8F+HT0llgU8VwX5TzwgrC4SrWsQPv9YH5O/QEuDlSXJe97lMV90TTcbyskP6FyQBP//fIcRxg/OQKVcdSzFulJJgs99T+RTiOnoWnXuAfKN+NnjlJsypbwd8rNEHSFbr6F13Jd3gQWV1F/BLAHqAOmB/aFanwHwPo4ctHYbqWxc1nha/L09oXikmCL1oD015O3AEIeNOKCwzm6tNtJmAcOvzUo9j9qk68nsT/LGKvd410WUnzDKOCDL7E3nctShH4butS3cUaET7XHfsXfNcTheAQp4qBfVBd2t/CAjY1UVTHyvDgD4zbcJ7rLRtUddcqdZx9Kwk8anTeWSuPb6PJrBOMSETknKzN32Rod670RqXQV+FYA3IuB7EBcSPiGTjQ2fP37YGn+wD5c5Vzx/ldQhXs+dM4oCmUKy/Q0/RYC5abyWeGjEhP6CLrrAK/kxLOd38DIztJ8WI9nwQNHPBronhrHC4YBZ4dgKQ9kE2l8khSGNnCXT1rnkOg9IvTEUzPtM3j+hoe+mDFdb/j2Hs5yyRSrQQltrnwHDUtkrOwQD5kBPrZHeK4nwueC28jPV5w0EdZAFKqCAIFTj1XLiEFHQWAiBaUFhRVuySFKvtNPCqP+bMAB6Lbsy97e0iRp/avLhUzLhQRN4dIqieT3fbODux/n+OKFFlpmVGLk/7KGjAPeCOJARv+nH4i1ZPhL9CwEJoBvZGzYWW18kskpyvTPNtxY0KWSGLHnMBOXvDjglSW3WOviTsHkq/ALebboJ8dq3WiMUih2fmt+7rPIjm8KeJzoT/IFgfY3hKKTysu03d4bJ1aJYqsCcmBiLzKeyBSDc3ylJKGH+X3h7+6NAEWdfXdWBL6Rm5uUR8PZoOi8MGh4oa92DZXGkyGZLHtgBMzqfnRQoaKB7qv25uNXozGudygrJyNdFYd391g3/u4HaxUMYxTNzW/eP2BHgVz1IcJnI5kTWRT9KmmnXV/zV9Hjex0O17vzEmrb7CT189Is/E5fglaf6b5EJ3FStGx5/N7iW1Xzrke+fSPjxflLES/CUrUzOulBVNmPAhansKl7n8Tot/yaxX3K4dsPPwW0HuZ2tR+mKio1b/mOwvzH2Tob3p2ZPn8mZlO86EFBVVw8nJ7V5fdDtVds/cdjd95FVWFTIhP4MjzEc3mrDt3NJTst46lcbfyXBcFtJMECqDKPC5rqbGYLw+OvDvYQWTV0lvDAy3jqtKz9IUOrG3JPzWYWOFyOutj8/RxcwWX4YCY2Beqpa+oeCOJHLwFsi7PKvjuk+kqr3h14nYh8a0xNh7mdesM5XpETgArT16SJqZ8Y/ie4n5LuzvC43k5xq0rnO3W58GpcU8uZOLgIFUotjA8tiExi11nLDwtfDk5rKe3b1PvbSQJsh9YjYQnuNg65PortqFVbsGI9vYveSBzmKyV2ya34PFP8slnv35mzpH2MYfkqRfad1Oky/0vfawVNStVcGaGzCVs91H9JQPNaS0xFugUSti2aVR+C9QkEdB5ezkDpo8o/612nUKuADqnb27plKjY2hiNz4OtHafEElFr9dp3Q7UWxoIQL4tlmIqPs5RaB+/70AtNykNS+7l7N/8CIl9UsW3rTGHr8vsjGa6DmWFhwwXnJWTFTRYir76rNf0g2+xgy3SaIxPxYkMk+aIxOLk7cpm51R0wSZl4vnY+r+JbP9oaffHdNyuRGZ+PtRXSIEO6Hg1hDbzSJubazpg99YjyryYd0zOkNzxqCqLnvHWBoRpMjlapH3KbdBOD+MNtMU9ns5xN53ax0DGEeGOjfVAPd2pM078TMhq2XQISuhyt0vt8Mz1icMaiSPw6aBm7jHByCMliLH8d4hDKsZIAXhwXZcHDFRY0LkRHdN4psxdG5hsbBWOi52FbOfiBEeRZiGNG/vbVHw97xpwa3IfGOsqzjQMknryfWC7RSfUSi1S9DHpF16hrVbtFUB0CjWmt1nFX24Wf0NyjKlH1uHdvyf0uLV+maSFa3wf9s2rExo/1UKMJXlhkrePkEOVxoN5nhoCIrepVn3J/6RVra3ABqFTXJtIyrfBSaX8XeW168Mzw3iC/LYxTzhrh0sY4H622nnnirAjN+JSAIgckgTVbB3Sd8UEKsl3ZfsEbE9mqinwsWQkbu1E4zFCk4QcOtJJ69Qq4jAMz+zq2yGx60czIm94k2P5C0IclwxBNj7eCNiTaoRNf6vlXRq/JzCiUTdoOtLBrnRGQxAC3r1pnsRpH35GycSJl9bdOZ+S+T/kDLFJup5QtwV6E4W2UkMtuXX0fDcAkxOakq4/fOb88DkhDQstirWsS+SRH2QJ4NrvZ5nl7cmD5S0zd8YeX3uj5lOa3t6YDBZNnKs7Ojsvw32GTFLdtWFmYZWYs0VvtOkurEjWhHOTrAlrvwMLT6yBMHaC0LILUrN/Eae4ElV8Qxcg0wutfla6/005v1WLfbQnXeWSQ6eiBpuFhmhpf9rI5ZxCX+t1Y/cEEMc9HgGgLfi9Y0jVrojoP9QzwqO8WbrA+X2JEAzfFxE8yPQna3Jil41l9VPebHy+NaU8ZdraB3N8qV7qvYQWggZ5134Dx9cbkoWUR1LjuhjwLzqBAXCvQkKwZh/JUtFC4C/55AfeQzl9pPAjm7eQBUcIhOIrUerS8ik2VjzYgwebRyiSRh8dSrsqMvbm3hDTsUun5C9PaBg/IkTE0E4CEuHlv3FgqeYx0AOtHvVex9TO9up5ahJjO/Mv5zmlZZFpcTxK3+NCXGhZhhmXj1WK+u4eDy/VMlXtp0cksjS+7SlSUC4Hj5/NnnLMdzG/8SVYdeLlqbNyedJo03j4d+5myECJZQqHoHlDPepM6TEftm89Jy0+x6pek+YM3ADtPvZESeUAteqj/yyvykcbT5JmeTaKlCGpdLf5YiB3ap5tebu0yn7bmGmKjzNzFcbYSvOzHAnbNPgagX/Ezlf/okNuT11HVvzPXBmKMZ0qxHRB4KIbGgpBGkjWtQ1rfKK5pTg57okoqF00T093/xSaoGn9Dl3wvJ89ZU/buBNOfMclBpG7nRyEJPBXdzLnSV6LXzU/JSbCn/ZLZkiTFsuf9orfkwi4SX/LI0R+3t0fO3cWRvbOfrRp1VpYGFCZjD3qHu4hw3/E0WF4xpH/FrhvmwFRPDa6u3bP3JUDyyJprrVLSniK72koqRGvDPwOPG0MFBs1NdBcMRYKxYJZnG3Ov742AjMf4OFLvth6wNEVu5ZP9UUt2GobNKn0MtzhY9Tz7vhz1PLB+9KctQyKxaWZhyAuKWwMn1pfR/T5MA3vbaMUonc/i0o6t9t5TNvciKJ3ko4Go+hu2RjU6I1eywMx/cCBT0IoXgngdjvC+UCPMuv8h97w/MbYGQoOzfmsenQ3wCqvpuwZbdlyXYE8GvZieLlXmyYewb7x6IPJfVD6imUZ/Pbij9JXqF2ursqT/SXD/8IATvvzDF65sfL5CP0kWoJ74EZJVR+BELS5fq14nAkqNTtFT/O5fvC3wIqQAZ/R0p0watKpauor3D9no3v9uf2qIdJMONmNuhxVxJadqRTdWih/6B85iKMcOrovE9geax8Xle5wQHiQTTC7bGw7O0wchOjvUL+ZESffp6v0DYYr/XOP68Rv4bL0vaBEA5RzfRm8uXHHnLnmZT3zwMZs8MecFIvIGaTnwSfAO5GMy07O6Bo4iGfUpH7EfmOEWjB2FumBTR8FK7VNlCKpZL8TPIRr8WmZbn+xEMcgaN9xiPKPM9kWrcME2sVYPeqR7IfVzxgmih4XhaCru6Bs0k/fH8Jhk0pasICrmuy2rkUauLCt/kQM02IU/xDyYHeGPgCuqAAsZ04uQFU2C22kD7ebaq1obJArlgt5NGDDnLr85dxpk41B5EbzGs2I8sq/aALJBNDVTYsFCraSInlzaTfVD+vM0cG8BxnFnLRLGUORIobpF3rnol2zXiwWR81NjqzWz3PHsQffpac1u6k39ApcbRe9BumQ9U5bLxoVPXwnRgvUVVZRvvMGlVIg5S/aboRagjgRI/hX9DDNWRJjqoLVar2x14uRkAGteVGYspgNTsSopI5yR0i1i86mAjgRB5zs0mmveR+7mNc4oWMiJweCZQXM1N3GE4z/ZNKWGWxyGaGtypJAjXRgxRhhswv4V2ft/wk+DR83Mdzq0PvyiJab9f2M0yTsfGC6lNbyF5qsRH3EYgU90IWAJ3GjzAo4VJ/sORE+jWSSPJo30m9HgmnSgr8h9qeH3N4pqVgSJEPdfy5E5qjgm3xSvUTVVa98dxLVCPXrk7SHbtVJSBGgzBHhqB0h6JtjUJ/Fus/pwYKkFhF+62kD8PynC/bqENlE9YxH2CRFs3n1NygRWBT+vyXcTPE3yv7n4bRoHRVNSUSEOUBjjbYkEUBzGpdCrJbx+uc0d9s+/Xtjg2qdXHR6+9+/kIxfnn6EAHv9jMO8AsSDxePeKG5f8lFoPSeD/OC+6E+43QpV5DxDJSRDo9LdKm7zv805CFCdSfBoCncB+WztspqfNKh314uPECUDQUURn9jBq2zcqZj/NFLsZhbbK+BryDsc1kNnBpXR+jNBtocw3UcsTPOLOtt0f0ynf8TYLZx9Cb5KYccAqhBxbEdbUydhHp9TspmpVJ8LShRmEOjtfos3KVLx8zzN87elrbDRRctm8mMoNtHJTwA+pdWD//iz+iq46XyMaiY3HNc6xPwndLOSFwdaazaGuFjTXsK5FivSO6V5tanYHKU3KYQl83mVdRZ4+YzqflqkPonFFQKTA+VTjVpWVuK7NFeYH+S2fgIxQWPgIERzMsLwm3OzbrU3CsTChbWn8lYegOLcg5qm6Y3Ofh3kp2sJpOlLpJUFVlpevyLiiQWOIpeXq3X/cia8QoZ4fhjoDEr/b/Q5gWy8xi7185Y0pUhJFIFnUB/iBo9k+Bd1nId4ox1Nl6isZ75OB1NVVrzb8Bm23jMAuWYwHGoD19pqJhCaPARNFDmYk+8c+8wJqrGyFvBCTp93Q5qpAHRV5bZRGH0F7PeXAmgHgB/F8j476eDXGKD9GOTTBcQvM6KJo3B2rbAS1aLSvwEccFU0lZazSHrwAb1i+SH4VJeTAYC746MU9WHieL/l6iZMof/2pbyXMv+FAtG7MQma9TVNq7VeSqxoOP+WmJaCzPZ4qd7yNIUVCA80r5zz1VNdPgo8BIW6Wsph/PmW8hBd49Gx/N6xnn+1M/oV+l1VinedLtRVlurR0xfMnUZ7ara8hhnS0fvnumJpERHZ/iusqOwwHsHrehvK4m7E5exRVh2xBKVx58qw/vPlNG2rPzJhNAgk1ctC2v33OHkcbW6rVwGRHERt5fO4cXaD8OFWPz/u+QO8oxpy+lr8PC74siSiSbYPmUHYeNUi0mLf/cDfKGoagg5073MlLW8SpKzY0TkZyv1PD+JrdzW0VngQYYfV3rcLdraBBSeOuzeeOWC8FtudpoSUWxG7l0KrDttb80+tIK7EcC1v8qfUBObeBLNvyhy0RB12PhJ3T8xYuR6/bbNGhWkIBVX6/yacvJCL27CjwS8ZQDVMaf6T6/mnoCadLrb1xUBGWW8m9xQi9R+6XvXqfQLMXXNpCyWn4swjJPNgPjZExENJbAcQ4oh7PkpMHtEn/8u2I/avW1WrxXCx0hmNSMF92tfMMcvhAsClA1Ry4rhZFq/jkZP/FDRLP+0sKXvC5HV+JCw58jPmQtQ0XN8rydrwfeCuW3JFpQDDq9Gw0wLUswMBwUzvfqJXqcgzQnWJHODas+N8O3cBwDmnO5meoPDlBTKn98hfw+MXvkIIeSUTQ/Xwia7Lau8tbCycvjKhnwi3LoJgh6lJr+dSYJG7rHV5xcd1KXDSp4l2TXbfPqxj8l6pF2FBCkvhXJaOaFNqoduS+DBILsLy1779/z6RqzWQR4j59dTAEuZLMSrPtWh2jjLa8eQZSH8QUJOSJ72Lxa2SAgkSczLVsKsArpfMKlc8R1KqudDqYyuK9Y7ojmmaXrwkgKTj2axCnqpKA+2V3fscX8iO5T0I9HEkMHyL+/PKFdff0fxt0S5qUn0rivoX4aj1hcIxQZ62fNl6ZXPiFiC3Y9bpPML4iD/vAG6pLcmsuCUxWk0BQU5Vkt7j/5XVfkc0JoZDoEvsfUIND9ohqmACcDQOq5BW+CmEGMWvJzwlfBa4NJ13AvAHNyameDLI527o2lqeiCOgHHz4cK8x7hrBfjgKMVu8VUhi3t9nwEWa1mLCisbkdwRd/VAv/JJuMQh067NzBtSIihA344iO60fWcWYbxYRddjI21CMXnQXSvT5+9zyau2zYvif1Hac1emUdUsxLWHN0XoDRVPiZPFgEPH26eDGpyQgi687PwYHVcI5wVMvzgcQet6vzzwDXzMHQn4tqdao3u6H8ccwsvL6TVxcO4un39wDtC/BUEqkahFjAKaij7FVHoma43PIxOTbXhDo9WnAMLdXnaebDv3cZvK4cLRaIpAko4g3HphiyRg3QUk1KsVvwNdMe2dQWTOzja7UNStRpY+bwpJ0FNp+Ij162XTdKOiZ1uzN5vVKH2p57wXoWq/tHljiEjjCEPlPIrDzRf8CG//vm+lNI595ez7Lky/BFcBH/dqt5ybq7OE2Nqc2eiZKzKxPtYk8JkFepnOAiqOYJUxzdifSuaKUTHjSDHS5w5AGfcS0t94/190elOEPdPzh7AmzcJjpFhJgB/sPNTEUbO6y+WHn2xK1j6k+19BtgtY4eMp4xL+fhZ6NcpUU/YoSV34hTNB2WLPY+9MHoEuLfNU8VV4dn40+5DO68k9VOKaVWqdVciXXSwL3y8/frbKmdKDuwI8/wsSba8BAz/6IUNvjTC2yV4h1YmtaiHDTIS0LiI1TsajKiiegGZftkCFPZmVI6C0uCf6MwBx7ZO7qGfEhe2XruBqPSx16+/fhX/AArB/YQmBTd1pTpWNBH6XsZfkUSHbkjB44SD7g5rldwRDcwcsTv1fvYA7/bl8vKGHhjwuaDkx51/OUTZ/QrbDbx1t+g/ZFi//wR5ZZZB2mEVztsyXGdYTvM6HOObnmo4+HfE/0s48AAxLSDN/GJzSizu9Ltt6KYxrv9UN+7YPtPPSBt/CvMRAlWvonBB5CHEI0uoGH72T0zQvtYMZN1FJZtXVQfeZUnxWHoP3jpR9dQu1larvhTGqZQhkdReYBOkB1ca4k19eEduQnXvKhvK5/MWzInkQWKv/exl+las+fbZ+1OWuO2Mc9VIdl/ApmDtIPd0qIwWeMYy6oM4Llla1spwrenoVe+6w/BT70yFhwaE1d8OEsXkABeHtzn2yqXz3aZ2Q/U6S/ev8bdHJ+Huc8s/CnPsBycAg88nXXBal427iFjuG+ohQrlJa85HfhhnsTAWhYuYx0PvfddeB44/4JYZb7t6kWJUfueZWvhb5xSeO5K2uDeqZgTz2r1RmSiLMkIZcwLtHLL0pGaLMC5RqjRx0ak15tAbni10YaAr9eSu/csGZ4l7u6iE1P16vmX1U/568oxSIqraS2ixuXmPlLlyPmawnZN+DFKWBp1oykKsMG3zUEHDNM4Ln+Iaok+uOTtoKaeFUV5boTsPzNDpEtVFR2fQIOtTzr7pe8bxXimXL3qkFHX0qOqIDtAISrDwC91GTIwgneRFIVNgU9hRktRvsJWacBGMU48pvbiRlF8FksZ8mYnYA6jFUk3P9v/Se75X/B21alqF1hjjpZEcw+cCbYIKtSsIw1abHduVReJxQWfYXYzW3Ne+9TZ6KS1sH0/5/vED49kUJhAyuvtUGT8Tu4WMe76UR0Tmp0ktnjkFtkQ/FUJhtf+8yC0nZNMQS80qilbXtMba8gylm+Qg5lIzgsNRjRXjfl9JsgCDIJDJfW7WonzJDd/ypBEVGe5rXggWCFsvi5v0f1H508J0nNaMV5rz4JuHqeg8bKoBvWD6cOruq7wXzBq+bVTrUXd8JHivw+n7sUqdGLPZubZkfaXVMZEmZCme2vwE+28XDg17OcA7r3CABesifJvOPKe46ICqK83iRE4d/A8HgxrKdtwXVCp1du5x1pYwJ0JAenJzjmdT7LqKxfXj5/1NrsY5epYBlkWribuFff5mVRj119lqGbFWYQWGtnK2MbbEHdZVex18E6DB3ZgpENk31ly8I8wxG8cy8Vpies8T+WYwEx8dmuRezcxOQDi3EF0SY40V+iACXM08OVpKkrJoeSu3tMZ1kiS2xsJM00M77nC3+kgc3/GHPjvnG+qluZKftCgbxnlkOFyWIvT7ZvSkFNdpW/R3IjMQ4galbs8P58rFzPLUAUzqI/tdJux/BR7R7xWJSK7WAmopzaTxIdVmzxvcIVbutpVCoTI4tFBDndNB/x1jKJKOC0hesgJq1baBUQH0/Y2ASdotcas+HNf9Oq3xzBm/u55acjz/AKFK5/HmFRSVelFCjHx681PP3f5HoSZYNSM37A3/FDuhrGGOY6B5HJ8QzhCyL7dycaR94zmUXKC4vT6nXJA3XPTTj2R+iCN0Bxz4/XDc7PSCGn68CX/uUnQI0nZtJTLzsbxnd5Z8xz33nis6wlIiQs3h7JsFdpekEWaq7oCOYwApOE4a8zSvfWE84X7G5hx5rCqeDAAXgvZmV3Qc3LNCNzqfR843uce1ltq7n/2P7A0PBzcjeOc58NRbMf7rSZtLIox2DD8MchGVCxdkO4Itm7TC9wcXuLok0W77k6R9PiEotarshf3AlwInbX7g3xSf1uG/43125t3kkFOYf3prhaaGQ0tsYAgdjWvyUNmq9Y8KlqCCRCHlyVxcyQ6twRjfMW++MTgUftHkzRq9YhzB0kqf9z2JNtZ96g4L56uJflhh1YPGxjnEhuKw09Hia7a7vXLNE8oeG14QurLXi5zwdJYUyd7hVDO7YbE4wtWDr9j44f7oMeH6ELDKW4L238Hc6HziDcanpRtmROYQkSPg3K5s6AgXme1RPCUK1ZuLCDkizu0BLjnJg7iVXbby2+9LkCi7SYtuucZ+UW6ln7i0JQxkl2L2Z7ke4Q4z6C6AWQOK4/x1HEmazb0xoU5xNtLxS9top7vOG/x7PENgVtktOwPq/z0VSXKJHWb7szCoXklXy2Y9QlhZyPz/3NMbla1Nkf73cOkwW/vaX2BGeWtTyVIQXVSgojGrcz5EPxjf/JkuOOFQYo7kbO6gYXecZ87woDD2IZyrqVZqLM17a/ZmhUZRzKLMzJA07snkvkd/XvFPUDdkxLQrOgkqDI9E/LMFZka127JL5h2HlFfoSc/vi8WB9nXb5j4XH6iGPjHyQsCn6eyYPbPiRaCpCne+rQkXFf2tYZNOG/lODYQxtGPjyx2V2NPjz3SQapIS5ZPt0l+AFHar7E9Dd2COOVk7+R1efynrWl0pXXaq9n/8PxdyUUEChRk0idrUjl3CtSSi1bhurU6P0vZ8yXtGRIGzBRjLHZcGPBPVK3vsH7veebjcJ8Z4C4byb6eZlTXMwlEzl/WyBbbfkJ9hT0fpQ7FQNCQYnSSee8SF0kJZqW/aNBg/5wdDVP/ExjUgA5zLTNFUVGbP4vRwD1mqtRv33x5hiOWm3qg5HnI9QBohJpAWgx0ej+H6VLrtqD3kFq9uxvCjp/Q230oQy4UOntpNy0B9XxVhWFN1Dglo6a2rQwGTKDDsqXZ++zP5NmCMfC7k1TA1qc0hfd+KlE5mQ62JkPNb2KiR7mPgrunDhnp4VQ407UR4wTk90zb/lIY/EJEyrsDAQ6mq8AL0SmKPY+9OQ/NrklpCIMyG3jiQXNVSi8xE6PcR6Wa9sq5Modn7Jpw62ivSEDjfY8vS9L+aqT7TCYcCNAsc0xlAlChTHFE7XV8PViicke0REZZ45yHrVvTBdu6fo0y2TCsVKrhbQIyWf7OG+Bk0hWhFiMRk+09EFfNYCIs/aHGFh22SWJ/+G9pWICJtHH/1oWWu8LOoCXxsWWzdAWPukAdqzYVul9agOyeG1LRRnvCO7lDqmPV8xE8IOmpeHeDO0sgFLlZsCqv2vSx7JJrUSGWEyXy8vKLXYbDq+HxAqb9bsdMDdOuuT08p8q8a/V0eE3L3fHBAz+TOuzk1qwPejzHnnsgj4kAOxEnQgKy1LDFv/rvDPEbaLw81av/pHj/DtefkdzakmYC+d7CyfSkJsHmeTMzvGOghsmrJjPlyXyB9b6PnEOd1hD3ph1bKvmoYqQ+8Hv8j4OdHra59M/bsFgW9fD18L0gQiGj00HO6HbJW4fD7FaFcVNQiomFX//pnFFZZvOEuEd3AKmiGAKfw2ZkqmG1N3BQumFbwsKQmHAUbLAlheLAw6GxePsztZzTj+c1Wj/Z2vk3+onam8zDh2dHF9bYVKFBZ8asBxksf2dSHsPuuk2zpQR2Om1XS74qrAZUXg5mLR3ChFKqdpV7022K4y90S6zyvunX6LolZauq26cIgzvap5iG+V2cYYDmvIdKXo4Rs1Ef4v7fFjnTAQfxNviw2p152QQOgVlkFnS5QAnvUupB4HOceVaov6Tgun53RpSoWM/0lLcEMiLC6UcZqXZ458OaQW5GTTlAHoobkxRzHhnpDyAQDCFqOeAfQjPZGb4KuagbTmCQvncYRjDsapVUS2Gic/T8e6scvtS1FEOUDie6Qgflty4wDxGSmUMFZoM1AJ3Au7YGjQfc0BHGTRT368Le02c+6jT4bWlzBglHomggFMeneag5/espRvkaxI5JdAEIWs6dkuElmrzzZv1wxegUSV+ZwWezUfZRbSjBzFla4LpuaiF3+vsGzddwsKSOwrFnNT/ALvKf8TXeRAvVTGfUXK3HEQ0y1f1noRdEgOKVkgg0w5s8cQk2qhHh6/6l4YzReid33zV0Fp94rcdRL03txCXB7R2AlUS+g+0aZI+dDznYv8BZskAb1Xna4EyEmhfsGxbseKjgkdfv6jkHYNnLkJfuFSnltKeyrXSr/HECbKV+I+JO5Xs09W+9NBVbCvBDwO+LJZChg7bnCf7EGMUHY+bm4fR8/KTS4synK0uA8K71SC4T7mnWSMFLnCzxwakZzUozAkTh5VIx+Nn2d1AuTV6DK181VOLzxFEbHRVVupZVjxRcHdOzM3c7fJaPmfSFJNZSxIfjEAO8LUVbo3l5HWdXdYRIDcFWBXMMRdmTRCbCnP6B3nZVaRmGECtRiog6ufRf+Wnr9xaEktRpT8VLuA6ziM+beb7nSeo/vV9+nZ1MGYDtNAUbkjPTBnNpNp94T4Pryqwc5ygIrtmoYgmQLUWVNog8hOFMPRqo9s797Dutwot9ikCMUgzGGvHxu16QNC7+RkTLbMQxX32K9xnbGeNQacT1zZF+QMMmWVzfyUxzoF8H3hESIgHPkmmjwd4pU529EW0UtxoFTMY2o3ZIKspetzDFGRUHO2rsmZd7VEkkZUErbD8drsMNKd3CJmxUBpPH0KoIYLZsml7xYIjC05cW2Km05URPPy9DynOH3Yg/8eN9vO1eV/jvNId5Izoeu6kNLJP90iq7CzfF6TL6peA0QQi4eW/KnKmYw6H03v3kR4WB3y+9bSY66XkPz7VCs5LoE+n6l3Z33m3EodNT6SeWRaufHNHhPqiCKhJcs1h9J6pSTZW8uYIluboGKE3kRE0E/YYi/HZ9apl1ncTCWyPwUp15tpeZSpbX5gVzMQzie1gsIOoh6tDms/he4tIYWq25KyjjZIPG9W+sQCX1OGXAm9+PfzkF8qMpvsTvXnQ3B3Hrp8xOvaFZHQZWtQX33yrNLq2ROeDWuD8WnxJSCVcU+rcY+OrIKKwZ262SeD94lAMH+Y+M+/pyZ9nrYCRTImri/oBpEJXqDTlHkYMUvy/WnjCUZTfy8PI5/oWqA/bfzxkuStFponZCeJVV+8fawPLkMEQtY4whdAVGpqg8GAC3NmiwVUay+AhPWCA8nTpuVhyWucVB6VZRGofQp0Vv7KhEcwBrCJJQdSKH1r8F6SqILwhzQmOIsRySzX82IfZwiZBHRe+3l7hvBsc8aUqMZ4vydlKmkhYUxmL8GCeXpa+U0NxdR6Xkth6Sx+jYEpT6hcyzIyaVAsGPA/9Mf7G3t3rbs/Laop+yYVBw85TUou7Jy996vq2eyndH0wpml5jdIpIZx337Rgl9Om4vFgjVk03TguI5fVgBkrjL8WPSnznK57g/AvIIZim9JisU6fo9xjPqEer2qZXwrTQr6hN221NcHSIkpeJ3MaiR6tcjBl86g9xHB5HtZieOa2OuSkOkYL79T3lsJNmUpNk9GWuSsZxJZMRRfjn14aKXROF/tNlpL0XcHVL3pocLSnd9Z3E3Us1NUnv99CsQm4DcQL1objEyQjGIeih2uQUjOUwd7kW92lcvjhrsTx+/m58XBrMSmW86P45IkV6sOQmkJVmNlUlJg8YnNEsfwgEHUcb/OHyBccvbInQyMelegml90MF9nJQPCmPOP3CXsgRRhYWsFcLXAjuPp3sOHNVs7Dtn+CIT+td6+WwynyAL0j/iLdzf5t4QL7zHP0xyXG1eD8VF2s/5vKba4eA4Lv08Ar860Ygo3wsO1cWUW5add5NBseTqQItaiJgkK/4KTuAwCzjrN6acj7fzLPfdM0ShFdaikyWu8n3xiwdNbYLp1y+deJ1lKGBs7lsnu2r4gXm9OD6RfToZdnFVkyG8MTRm1Jz54ChTmydz+cnIgnFbNZHqIJhvf3S5Kp+9DBx3FAaxEvgRa6q3nchqTqpJyPI0hC+XnGWakmZUhk5QE+55g/BA2iL4675lduXYM5fAELEMLS5DbXDenspbbmX9j095HtGbWL0mU8f67IxF7VwgHR0MP0Z4CZjrNwf8GtRnb7mJB3HYMDL1q6km11zqmtMtuUDXc/crFWhsK8EKqth8sX7ol9M9FsZNcY+p0C09yTfIy73ZfPSaWj1b7cGhOxJx4XhaoDG1QryxwfROBHeaepdyWw7guS3dmL0d4DbIuBq7ATVBxNXDtyDpWZUcODUw/aobAaJE45UAC2eQBZItcsb6lPSeOCzdvvs0Rk3yHp0B/aOlSAKAPqTrXG9EsIY+qyl5GcX688mE69yr1ip4P/43N0/b/xCjsSHQCiZLbSMslQURK3STjO4pUfcnNgb861maiZ9r9QmUZi2jmVPEkWwBvhMjA881Hpyjpu4AlaY0v0vubvOmixpYoLE2T7MfCLVInpxXJI4KYy7PIn1dhK7G1X/XvgcN1gu7M1uDxt/fd0K65yUBZSPoAvMGaBST48BwUkndfy6IuvXIvtXxTjrCo9jI+sr6Wz9/R5tnUff8moMcnu4EArxT4IE/AOVLIS3Im4CvVxtnVyEU3VyMNZTxwqLToYnHHkAvk0WcZqMsn3mGAjYraZShrgsfqsi9uwXOiK5/CjeD5v6lk1cg2szUl5n8AXBIDXwp45oBtp3sIYedDfzTW7mWCIhmbZ0pU4Uq44lUwJJq9PDRcBqECKVd4aPyuSdS9KKloApYNmeV8XPNgbb1kcMv8fSRvfmlEBUf92R/G3eAYajA67wNhFqxd5/NF4a3iG+omp6JnGPkqBpTXNdM2dW5EjcGOI7nBgEKT0xHP1HL7ZnrNh8Peo0lrFhxeQZMFVhRLj2LLszNcQscFNu75xlSxLdX0jHmCeZn+I4r5PVogc35IPkwNGBpgvd1mJz3Qx1LyburKTpu23IA13hbh34FEAU6/rJT9adrwN+BDO6z7Eum1eGvvilgR7sJG9rS1zga3yQFufC3lRzQv82NqHIE+d0bA0IurpPD3RjyGIpfBJaqj2tyLNaUChEvxLvHCwH9UNqAUUXhl7K8LbjWWbWqheFURPTdKhr1DQvlttkiLObf9AuaobRxWekm7ZlYKMk6t5G2pTD7JmF3InP7NiCjdbHvFrWcXmbQB5MFxGfuf5JejwYPifYWXsyUyeqdC/YYs3Z9219ZONEgMHWr7vhBZ4yrCprqOYcxi7RCgtXwj3CIs71F6RZmMR/b53/W5WbMuukffk1fo2bAuj2W+T+YeBIVjKfGriQ28GMwubSixKI50119MdD9l9gNk3N2BUl96vTx+2Y7ezd4wdcGwxn2RuORRLtEn7CtDlyYQq6+dqJJI9rxtXR8sfjwa2tDRAdnvZKdMB54eeGNdK2CWj1G4l/5si9u3UYsgRJHUC/DyOWrHmHfOdrT1U5xc+26IxN2djZ1ECGiahcanIBPq+Z9uDjKaTjcTekCFyTMeVyEOHOly6yFy/HxAWEhCS2IqK5aLpY+K5IV3wby5s+A7HXp9AUKpgRxuUUjlSuLcTrzGaQEnNCIzJUTcAWJjjjtLnQyYc8xOggMqcd38kC8npQvva7XcuCIbTgzfqK/+bEcSoMg6umoSLhpR5UG2pqryVyEN74xuclKVBt5Xt7WavPfciPmBqTYjTyVlL/mlH+VfA6bTWu5Upy8TeKBjU+9F8yGmtsTV62GiMB8J2gc4O9KLDIA66XanCUy9VjcQWS6sFZlJfKKM1MQvzhqBndhbhWfjx/70j4LdIFnCb0Uet8079Qi0jlZOjRg8TOgEB5D8k9z7/x2VjIHpIe01KIzqdGmybsDG/skLwpJku1VHIxjPnxjJWrTMvOr4rPtfJR2N3oahQCnlNjPSXzlz3d6fexNtBZpJ0u3+UPPrgLpTTE0TIBa8uTU4GiP/HY7fl4q/7ct4D0gU6f0CVsimXPT2YjgvwU8xrBGzzaAPM7ZrUa00lZsmsLOCA26AKnWOJMFIFldsumik2qu3qVhn06hUMreb8HPRrmiT7m0xyQX/xU9MV9mQBQcTpDpN7kkYyRHztI0nmus1HVLxMEuwZdbQxaGfjWDCcrew7dZuDE1XR9MB3P3DfXMCqL3u4QJnKyVLwtWRc1/S07dS8uSXrBUuUamL2FULBhMAFsqRkPLKA3J/qtStECdoCYsWp5ysrlDLB+ni2ybRp4lMt6XimJtah5aMl8fXCcSAIT3kGjqoWhQEPcvC4/0gtglAs9i3bL+0msERURjp5q0Llb+X40ijxt+Dgz07e4mEaAboTmK7gK9e74SSTeQVzlnsnf6JsLsXY0MHJnS0WjZM/qgpY5JkUEz50rGGs+y+6cn4pXpi81m/aXpN4qbmQmjh6OkLNLTLCF/TeQZwMSDdHHreEg/zDv33LA+0Y9hgWt5RO1aOq5Za32tpnpr4zMoJnxlBR+/dFkGsSzff5Mms7YouW1dx1X9/y37cUp+rR7j6d30b+xmCFeYogq/vZGyQ5mRVK+/Tc+QPhASkCy4jj+7/NWZ9XW3vrGxQ/Cdaw/m/+vN2ABNMfpw1uwyGL4Hdqo22xDJy3V/DNn95zgrb/H1HR/sEiW5zUFcJswtlW6un78LmvfC7gNnTwG54XRGzjPPeRlMAG00DtDpw4H5aTl1XPtw28ZZIDkz2XVbkiZ9fQe69EHtSddMeeHWtf3UfGhxOx6o9oBSo4prPZrqfgIOyF+D2cv/gdwWr3wtxTFqLY9G0HIM/Ewae9/7NsrRXIS69+Eo385/16AcOXrtPutwnJ/SxBTiBBaIDIkX8F6lCCosrb9aaGuxNuH9dlmIEQwpQn4oCfKdsAIb7DoHKZ31FhNtUh2tvfclf3EQsFXodqtDLz/mKvK99F3+ih2JfdLdhd6YmcQMc3SX1dZJVKxnh9dFcHA6EKVQXb6VZINJqC3coSlvRSR5uCNwkYCZyj/YhlmsMH3lgvzgr30C7Dk87Oi6/1YuiU2yrw9/nUVDyCZT1OjW/N+C8DEZ4HXJcYgf7YjV0QFRgf5mlxG4n25dZnPjPCl2M/XoxmyiOy6XkvYOlRKpSkD4gG5S07NxriDl4b1SeVqSv+QasEFFR+9Ma104fqzerLYs/0PQpFQTs4bndd8+n1Fgm1T9YSVG/r2RKkF4xvYb1kznBY4TlV1a//lXE7ivM/ivonRKlJ2oqAG+KyQ9qYiClXH1h79613CnlS1UysaDa3gHRmVJ00+5lRk8xuifXlLGRxGAiy0xpXj9uxU++o+dj28gLoHC4tccKgzuNH5nUhRCkUy7I7QurQnBMXvuNBxilmUk29hcVPaU3AwXEqnpruKLSwrbNz9irpGTzeHdcAMUqPuR0s8G6AEqun9bj+1xtHz+8PPZVV9s9nvjdKUJyPb0EQDhKnRqIkigeoLKg3UvmLlrcehjvl+1l+6+RwN9JmEJ8CEOrcL7uuVVbyKq5VfJcLz9/3pYV1jbgT3Y+JzjatGN6wjXq2Ki/PZBVAkPQ+d6G5tCJK2sdd/F3KKT+7QciPqKC3vybLJE4DidYs1YQ5KxwfNaIvYuT+9MzP3940L+y1pnHppdW+Bubi3lgTcZnDo5uG7P3QWlzyH+FjUJNCEzFaJlky0l0KYAXfSI8dFL8Xcjl8tWpSrVrrch1EpGjjDRoeHdbbAHYjRHQYiclyG3UKdpPqnKH4fz/up6SrVWvz9ES8xVgrojMciO8ObdJb3MoebyJZARpbKN9OwzI+PSq839zIsNz9ElcIhp6e3LMEaOj4Cw8Chcman1vfbvKNfaOAREB4eeV9F8+BqUk6zRoItpe7DZyreVB5VnkKAQ45d6f4nt21Ty1FLzRFfmj63RbJzwa1+Dn7EHwGg27tDwGdFB33yey/QlBZewllLSg+G5W66LK7u3ZaOExjh6IZ8z9nt1JgDI7AfeIZmUdmKz+8Pz3DH2M0uq5DFEiO3PNToSdAAAsgSmhnztz2rvZavmmtVYelAxmHMEhY+bjdC1i2nouEVL1XqTCCdAuMiXOYM5VnCpz8NgCpaa5VBNXWRWVopeAZ3Cu/pGrOgMXnMvhgwsX6omYcJMJ2fJ7JFgXF8WtkV10Z1iHcxmiPOt5lZV+rgBnb3hx6vKIjp38fM90P3FjjAbjLXU3QqjLrof2ChV1Rhiccs/liFTmPTr1N5+GF2QiWLwmhEIPZ/d60EFsHJpnHeQGdVwDvu6lwkaecjYkp1R5XDTEeWsD9/595zH+4WV3W/Ec4Zr5H3nVgpXXouzFnpISa3aWcCUAV1OXJuWypAWL2BNF4KS+xzd3wsTzT3hVvnfQiMgIJFx9OH+4ozT2D5HjeTlSoT+IIliY+Y27RRlB984RsAEtJp+y0tvn4fDpe5YM/5k93TdARKHCG5QChSIffnPy3s9Ks/CsF4XbXYfDnuHwT+lt/eZRK8dXCVFFOtVvND+govkZ1WnfcJ/XtyvF0Wgzu2FeMrSs1n8HiGC/rNh3bX6p59KbyGSbodRbqevJQ8fDF+k47Ct5Mo5+MJVP5u1H5BYFvl1/qwNhym14TLrS3MSFQcnkkiHQFjso2Eu/Roxlwb/sjr+Rsyk+jXIl2obuNZ64qWeLUHcJkyUnBLD9rXKImTy1+yzPQxcJTLeQzm4UrNaelgk/fexSOZbwzPOu+h4606L2uRWQpX2UnNqjyqi3TbJm4+UHs6oqqHjtfhNUH+6zDSSyXAM2h2UZkVk2a7zexK1ik6IGi07374p6h4+nY1FpqLZLEllf0dbDqY8Vp8/gPMOsN5oqK1LzU8EW61ooeqOGe1mmmwR67U0/qLt0YNP3YFFgnakrItLjbqPUl//mslHcyG6C4i5DowKqU8VxB0Fvun8voa3mgev7kqz/njy+KAre5P748pghINkUfGZnXi2tTzgdgll0SVIqoNKrnyvoPyXy6L5BGk7h75fhsR0LFXdZEvV1zm4H7g74WO1ehbbuYbPxRSvsjwAIbQklZHL3qN/gaeCapN9B22iL/a9kbdvIc3AUpFMm36xvwyyKvMagZ/5lwji4ZrnTzJ579gPmPnCYGlXNpF5NqtWQq5Sih9T/6eJ6FlJ+pqYnhEcBp9UJyxEtn/lYCMoRk1c2AsAT0agt/+OLfXC06k4EhGoIUVFMnf0MMCZCjoQCLOjg9rz1W8oTxbYRIxnluSvWLm9DcF/5Pvr3Ba1B+XURJMQ4SMzuyVgJgJ9AZoir6/0z3ghUSBhdRL9U3kV5fFNnJWa6SHreMC0IXQYcPuMAe659NiQe3dDBnM7EPlS8zJctVlSH/sLkw/Qr8liRf097CtAFfVIHqQ4IRRr/XrCOLDPpBjXynZzHy2UJVo7jsBAg3q3jBMVIQSxdQXslgB3Wj6mMARuV8g4PdZt6VOsYsoc/TC3XMmfLN6QEWIcRrxAE7JaWUJ/VucVKy5B8AFp0KLHrDOasLrCe9XZSk3+gRBPD9JJTR97ko/0zcqAmZjW6lvh85x0+MxJHQ7LHdF8TQSwT0r917GcH884VtrPWnLqe5zhN939iQ4pg9LOoqOZW8+Jirhp8Wc6xh+FZDv9hWwKuFWmE6LIOL26FbAbxWpzu/hs4sos8zUAoL1UH/xhbLfdB8E8vgnNhAbO+eL/dMV+WjEjh0iI/sjWCSlYt2SbiHwoU2MfhhJN3K6FrDfTH4qw1LjJNjwD/x0e5Rz/uUhamMMiKNsoRYpH+oI/HuiqHvcUEaI7CnD3/LATJ+KWUTxs4gVFUD7l3cT/kClr+oFmqgW99i2N8mlP2dceJ1UpkgmvwzpkU10bCXptj4L8mIMK/EjQceknvvsSC4/PSM5UAiZVmJOE/X/pd3/0G23g9+IfoXgpxVbmJwLSOHHq6lKPSfrjjOV+AO67zE8TrFedbeqR2p2j3QlMrjZ9qmurDdm60MtywD2VnPLZjGMeY9F/wDR83eFLy48otc98w0GNUxORfaItKD1DNIXc8NdGBgcy8vjmoatsmbjc1yAJp8uReEj3aLoLHubwo4uxXFGpSJTDO22KrwKAGhh3iRcr+d/qKoTzTXXNTXI1Q1ChvGP+6aXRPu5AS+9Z2iDCnJaLfdwvtqF3NHZju0go4CWkgt2kn02bbBPg4Y1j0NB+leUWKHNY1uWbFh75jFWTGuYsiCubhn3cOXz7eB9nT2wJ7SKCNkxOFwJgCfeQLsboUDkXaMCBeE2OTjdY7eCRkBl6J4K2FVB2DDpXlVPnlNXZnF5ZG8CSl6y56q7v/6YTuVfwHWxyrxOhbRf8WDReoJ7WsxU/vq1DRbRt4eASpyaQnUPxbVH6nnqvr2M5UYbDMO0dMKfr/qSc/cfUABQM+oGeWabTlzyHHrU4hCfFrCbCzsqpRecigWyT9Sd/6d7WTGkHxFU+ZYOgDoiDJ7nUFCO50q4D0ISVcHiOmVKXTOoDvgGuDGOcdYJXse5SP+5bzYQwAs1xsIcMi3kAR/UKesSOlP9Dj4zIuwBo3jGL9TWzVvXjEe0AHGQXFWMGLV1rOkkuqP86CbS33ZciSm49RQjx+d38DC31vn0Q3yEzu4/ZQXi4jQLDxKVEquqQRKMzFGbYI+qAEzznVkaFfFsWMLNdwxOD/DLbVZflWDfoRRldHqNtVNpwjdmSyou7kTD+1bxDnV4/W96QHrsketVMe7yWcD3BYQxwgPNbpGSrv5M8WqluVqHsH/EqESGfn1xEfiuqtpHUuSVndIulTZuLkjXkQa9lVXq3R7nHVeYKvtQzLcRkaG+nFNUs6UAvBvt/tHH6Jw8MG+tDr3Lu7Yipr5C6uxvVr1BdxC1GEauE0sxmnS5O10Yru2TZCdljDOk6qsRhilkUmd9LLjpjAbkaJNZSGj5OQ2Ws/g5HH1xnJBeRrRdLzoX+U6X6zTKG2bau1Lar0Ucb4dR3T4Hsd98dLY/+eGAPhxeVbTP4MCfqUN55tQF2VCpATjLue/qcN16At3FipT/MIHD2g7Lddn7bc+x1PiqFtt2EHNxBYYrsmt59OHk7Knd8eGPlPrL/bYUpbnuQLiPh7k/HQ90H/BjkjWH3SGr2+O0WFXB7HuLhxo1VJDtjrIEw6QCPkaqPaY6eNVVl/hfzur0msNtdIhVhRXiyQ83qvW52ii8mucm14dB3rIVFzZ7IRdGODX160zAH/bmzqMXd4egDx6pXX3MjsYDMYYebBfJJSbKCCKMTlbYnUMMHe1A1FJrUF1cV9QdYGZTd6amu65hNRRCZuK6j4JlwQAAKpI/6hx1QEEzEFF4OSAhFqvwXr34449uRVt3yc0uUhqjZE/cx0D/tvhsMoE9do4QtTZXocE7tAMo1iNF/FtbT3rsGuied+ug1UeV5HLdQ8/i9OTxkxmMQhbJgN0ULwLZpavVOZpfmy7bQCn8jrj3ZPQvnhWgdtIiNJufUuaQmdg10WnCCtOhJ5Rldm02gdRAbGVhG36r8bsjiLax2PQmLblM0DSiGq5SvIfhHGAnlJYqrdKCb9/4RxIFuNfG7/XXXI6r4QS29AEaP27Ric6kW0WEzbHGSaCvpmkLpP5Za0oUvgJhRVOaQh87OInpHZch7LkmGXTLnWgkhKph6POm2Sr8YGpOX1kZnfwPtcXyhS+NdKOHFRaZHqolZlRDQlZ+hYB1njA18wR7ptw+vgMtAkeD/bQemxR/H11TPHk/wGNn3OQigNzWCQ536L9mOJcxU1UzqVrgSePLfTaN1xlxMSC8iV33ALwvnhznZOUXTzFqo7D54UsUI15I6tWRDJG2B9VoOVRHr7aY2+zNPEL6MvZoE/yN8p3qu+MbcZO7ZQ/9NNtTWCeKPfyyttkBFsH4jUcoQkZ0rEDxnci6LZ0+y8RCroWF1RCeT2ABFw2wVBxp6LQ9G3+HyTA4fka2vDalinAx6r6opK7OJLOX6tJ1Avc0beqZ7NdS3yaTbIbOXtPGhC7//aCQ8LKNsiHCM82utJlwdz1QqGKfeWpK3w+ErObLGFtPzsCEcIDpEb2+iYlHPhqSj2L3nBcBMwnIIIGiKpNcjKdZuZuWHOS6YNq80HB+4gbkIfOtRPMOiGLZ0lORgmLyk2rpUqRoWfZujt8ZUEsVW2DSRi1OUciTAkcjr8rLBfX0Zi77UIujrYwFzCBRfSXbhGXg4UmRCwNLuDuh6FyAYNGF3ErX8uDd0+tPcmYHlOyzvZUkEL54RnGanUOnUFyooI7ZRR0qxVFWLN+txTO/wusxkntviRUeVzYUFE+4w1/pdpEaMNsd3aHb7dfTW9NFCmqrR0ecRd9UX98hAuGXFVBRlMKEtPsxCQ2h4Q5tpAhSH+ivnzdrSPxWTlDLfCwr8sd88IlDvBeYX7Xsjd1LmiSTaTewM46c//sCM/BxFamqYic3hO2FiX5G2KIPSmE/yFD0fCH7BwdYREcHZQHftnPvVF98mKh7JjkBkT4+asDaWiFBOWbcgZrCOJbr1K9Q7em3a1nb9Clmz9sB01zQgtfooK95lQn/FcE45a9n672Kkj9miXGoNqXT5axzRuVybUlmGHdGT+1xuZxAmHaOjndV9u2ZHAy9tZQ6Y99b/nSX5FNuqn/mnPAlv4AQWQLj/haZG3dQ3UfK+oMDqakWujAmfcl3fjnGV5EiCJYgFBKn5lgqR93uz5Kv/vBrbRCVXCfLuFzly81+7M+XANcgfsme9DnQ7VhZE8aMe2UIRUNc4jEVhfu0qf84j2bgMTesx33pwsHS3W0eW+JZpJmW/1JmJ6PwmqKebS/B0n6y8m0r4dZ0O6CvPnx00T9144yndhWRDy8Jn9CeuYF1LIdPw/XcuKas5Ool2S3SVGWMD4C/bmzg0556D+7YXMzYxgVmdR9fpokkZZvYYbEz3AQjVby6otWDJaAqZ7zjFFKISxW8d9cGhWS4kD1tzoyu5AeBSVMYTuTB1z1PK6f7YMSVU886navpwRw0kXAolz+h66lqk5qO1AfbgLiOWAG6j2xn7uJ8+l2rkjKXeip8QRJ7m1rNgQNDf4ibraHc6CFq9wHV7j7/imGruOYAqjkY4aTy396XMhxY0XMlERipMHYA2iaQtYl62CHstKQfcU6vRBXf4UdTypUiDO8A5NneqnHV32eLhaHt9W8z8uR9xdSo//W1tOTZ8cMkWiXjZvJjBULs+rhPjS4gtHpXLJAs8U58OpyayrbGPyalsfGquId2QG3lkIsB34N6nEyi1j3PDaZXeJYTFdH2654aB+1sM+oXGiSPMPTvVaDz4k9XJTBwLns7zdXrnLniaZ3b3hg0mYy5PRmlx8eSI5LeF8ijNGtrUPk2YJ2bH0SXbKG2Ucf2ZZiQarZ0S2fU9+s6IPNqEGa4QKC1oAI42hvWYDodYpWiIaogsTBmMtJtX9/MbQiGO/O8UQVUHZY2pd8w8dhwOhlyjP/CrgYwxAPIskJBvg9mPLzVWVTRMIV2HyD6UiX0cp4fqTJbTi+KvlasJOURo5vrF+5ZS1jkojePwmf7fZYTmz8Ec1s6HixTmGDGcI1p7AsmNENLdxw8j6t57pTUhwlEA7YeS5xDPk5bk57E1WWl+X66Ebxlh1hSG5PWO9+Z5DejMqCuG11NhhpFW5hpeT6MjjaGssumBgxOiVK5wBlWZefmRdSkY6vYwxPmrBo6EguQ8GQCEWOjAFiC7x+xDlMLayS5lzn4VufD3ri4yJDDGbR/ADnjQn4OpCqAmLcRW1pocOKxNsdcCOrC9Ryl52YnhItl/9j8mHX516koOmB82COpoCzaAIIscSA4AWllOfMwPkEG8Srn6TTJqYBM4mcSe7e+kEjfk8XypX+M6nkjCZooOvYvQe4+RguU8BJ3Rp+5S7uvYslE6jqEaacb1mwzUBjSMJwywb1TbGCqdPC8LVKJw0LNC0TEGXWZDLnJ8QWRgVLSnnFeZUtKq7Dna1saxwzfeCjZGVnNZyJEA0I62X9ayAnAXDi/PDxW/tNcQMZwMffeoHf6gCV40Q/THMaFyRxQBFulD5sboIXvHbDEhr1cj3DP0pYMiuqy1lvw7EDowecbMbCIf/9vHwQwqYR7QBUog0I354HfwtUm+n5YKFwjZhHtlYEYWafKHrhUSvnd+nLnjGVFnA9lp4dLdiHX0THx7NGxaWAjQceo81WWOW0MzatoU9dmPODkgeTOIjfXa1xkeZ3s+TveKeVnYThywKdAhtNPs/RSQn6VeiWrkL7XW++vmZrB6kKuFt0cTwDf3uPFiWHx5DxuIDyGdTbsrPeKXuxmeno4UdnUhd6yKvN9b/gzqW3JpIT8YC+UFlV+atyHVHppNGhNcJQ3D9LUhhKz+bcP05qP4mGq8vtrPgQgUnjGFB3sxldNI7Dq8g9gjuVlVuHgy5dose+jEH7p18wib3sgNyRXug09twpoyvNhH/YBSOFMzTZX4anJjkvH1tpqlZ7RSWiXXgZ8nm5dlb0EZ9ZTVx1co0tlm4CebQFJfP4Z5aYcKXQNczy80HyjR4Y5Q4dMKXqWt+msMJ6GMJHTuiDfvk/HyRkrSonTCy+xuF04mMTPVL0q/TCXXTm9qMI1jtAi2GY/Pqzr8Z178at0YzI8s8LV1qQcyjm8RghkJL47pxbnjUsoSpGMvJ679QsgGDWzWtQYk+PDPFSg3gi+D1VcVA6MRwTwzcmHXcKQZc5MJLOTjpELIb+q2OUG6ZNTwqrcgPbCK+vTpVWWdN1at015+NcXN1jMtyHJPNyB8I+KliqGNO5F9Jt1Ryo1Dlkfo4qGpybiK9VW8RfBSUakWGtsZGzdkWwIa29v/h/OXkejME/h44ANNZOlgYpcxzsw/bJ6tIkCLFCy//ZA3QdoQCS48ALP1+QqMMbJGCv9584Bwx/uYdxPzx1pfYynKJ1PfBLTf41xdDhNQstndOhVeaUlwSqTsdAiO2s9iUjOC/D3yeG+IQJ2TWVd/ccO/UBiS9pRhyJzpYWopgTJQHRAmCf6l9mglCg0uOL+FtU0wpfVwq8d3T4lJtCSnAs9fkkMCsHRwHxEKIfjX9Eo9Ic95s4vr3KHvIGkalqIvLeNtM9e/w/If9j8zSuWxkZ89612JB4QA7Ba7+PqhjSypUbfZfFTMWLqNUFdsmV7iMA00sOVVfYrgPPNPpHcEhUE+qH1lqynwvDX/bOmLXz0bA0LKYb0+EyKnm3LNft59rq2yrbTxMsPB7gT617qdLofMvWYhsxxHBj58K/JJ++tG/MeCZy1qb0afmO32w4E4Q9TOQf8BiTt5mCn9U4MOmyKN5UxUdD3U+QN7DVfTK7C/uCnXq69CZuPef4wnys9VvhQTXqkk3g/0606YISk2RDnX3zraLXZD/bJbD1I91B6Ndy3DHmcH8RClOuwWVl17XBV32f+Jzu2efYxLnTXG05ZJjVQl3YQ0HVKAD+yOu0xyGcH5mOOAs8Em4uN2gtRfi2HNs7TEBsvPCnYso/qypeMtS1Vywd14RRAcr1H5USBjjpMkzGHXLcBUI56hVS+qFT7nPg8yg1JGUa57U/y5UkQr/+bkoJbJB65QfUzUwni9yxCLsw9OH92Uvfs9CYu+55WtHKTvJxTT1yqnILYeJ0k0uBzldspUNG1q2/MgB+0ZEEdlSldtrV+fvM8e7lui+7u4sv9mHkPwziiQTXZ3COT299pHhY2fI6E81gfY9Qc+H/DycSqwAWVA8/0ruEeMKywTD19wcJWx3OPtgpst/RTdVER4QsFS/ABwR5SUhgHKGvvdytRaczl7v3dIOQYmhSpKDD1u27QeoZn2XnZSHLtqAhYKh8HUXja1K3KpRwvLXmyWIKw6fmNsyRshJ/evl013g9Eo+vhVLQxGskPpCvEsTjhifV03Oi5bffUfLTBe2CvpeEFQmQjN1h+QEvfvJx5PObctHHqlUN1b8H8bnsZcggh0dPueI8IvxdvRKkh04k06UEw0FTKyapzPiBnSW/QaA8xwOI2Yu+xH9UtsMIV9v0o7hAYxTJIbU++E7MoZA1q0mM2pIcRLjHKxskGxU3xFHPMxmOqHYU4pffjC67Sz6AmT3rQvQucx/+xEGzJptLhPgnuJOqFRLpN7gilnyhiwhVWbqtFYqDAyVvaXyAqS7beRnYakuU5z1AnG8s3TvY/qTZidVLFUms1fo5h0JbWhKLM5QegeACtm1s6EtKFLHJaY8KBkeu83OkLSgXT17KiFryiphl//trelh/lnoqUEU0HrD10yx1vn5mAX1TFgNiIremH1tbojvBXBRGQgyGqXS9hzI8NtprK5j0+/hIz/T3RZDbzefHpr0iqBrS8KvKhuMjfUKYahWYaM75C4dpwxhe7ftTPY8emeW/Bc/mzoVf57alWJcp5m8LoxmX9VlRsH3MsL4uZHHsM1u9rFMhMbG7ztjbfgCn4LEqmLE9+Rrbs/oEZ1vCANyjU9YMVkwC+CEnocj4YwGei1wNhz83tn+fBqvqmRUrH1mBs/tbqd/oYfWUMS530UaZFTtNFE7LOH7B2hj8nOzXbn5BQG96GpSCYfspXMi6nO2kFH8YSp5g5InmIPQwAk/zopEONNHqvO0ioeazu8r8GKcfkoIV0kb5H4y7a+eZoq8nFlxkl15F6XEVlaBXEwyVg6sOOtul6o+DXygzeutsit6T1ox9xKU4WPcIC0K2Yd7dkZZUzrMrND58Iw21QGdt/7xSvq67aq20u9la1d9hjbaQOAd03vcKLYDQ85zQJ/dq3mKHVMNaf91wkVna0XQWYGbGYHGPx0rg+j9ZTCUk8yvPoyhL5YK4lxa3WPE0UMqsfLBpjDtyn2VBdwYEk//fFQbdO5Wa3RWNKNKFi0bZ3ka0Wit6s+30Q4bPr5Ew9D/50XuV5Jspst346kzn5K2pPtOj+SBigG64diEO+le4FO+uAlatJmokhj38UeXaZaBqKZ2kVXeqIsK6HXIvCzkncA5ZOUYb78Hc/xenf+Qc8lXIrKMP26ghcNIKmT9lXHWHB33VARGJ7bLZy/FN079DeDQGiHYv64J9PkLrOUeJqlYhDJzVoGnkIoVxXS+pMUWfp8MqZmIEm0BWMz0Q8PYAxF+sdVUkMuBMvhqMP3mOlJ/WKpIBnf6V1hYrpgrV7EWgJAdTdR2M0bU21XETTgqqXPH/HrHZDJSgda/UGR7c9T4sYTk/QnermbDlOVhJ7HA5CZsqnt6yhPVpdxcAYMQm2M73+JxpBaTjAWObmpoDptdm1whaeXLZ3hzQiQvuzX3E6UTz0HpMIc3hVpw3X3W5wxma1nLvfsBvCkHOOhMvG4VAayPqif40PChsDpM7nvzNkAKJVE/laz3daZB54V3/SdaW0Vsxwijr3Oj0bvF1Ag0noerH7bd+Wsl7htpWc8uA8auSf234wIzRd6kEmoKbKRG9lLLO4P3Qzjpzujo6KtECsTnWi7/8yxA2FFoOUq78siHPWc1YDIlKQ3hJL8D/gcTueCRnv0kXgLHwPE1jdF7QtXz6kHAElgKINGApTZYfwXkAobMxv1bsjVCUQIT3i843svBYp/r+7HUEpcA0hSB5wK1xuAwTz0BwbE8tXPzk4+zQBYfQ/z5PZqYNRqVcm/veuNtYKT5+v+3xqK/59VW8Fe2c2+5c6FnT8lr9QAZFaYUFDz8WLwrvLdXBJAGvbd2YwPG31ABbG7WeQKPjTBtJnA+2SDp3SXtGASeIJcfkv7b2iLhyfwy+6+15FZgKWDKZtV8iXpa2V16v2RCJStUFuagWvhxlMqv9B09QhGrRSEA58lOQnM1hmsti2bAf6lsx+VYmncjzhOFW+S4z//LuikiZ0HTJPCNo+bOAYP5n+CoNVXGHs8r35ZXEYogmWiOakwSKo8hNeT0SzZC1euThhZydKXKJOjN6/mkffnRzrf1y9wHCIiqybQAULVyORInYmdQ+ynVo3EniCMqkOj8yBZS8j39h7OsGESpaU+Ali1Z4AVncR4x29U6jN4pQMcs+gUwtKoLH5Jbfo7xmrDOjKW8xJmKt9kYiknGrpTZQEOg4JqcE0jxysj4DaqQdZ1LAB63cpX0VyioPjnuAEWSJDGNAvPPNldsYkvtGKJQdgZlopgjs+GjnLiccHrM4CGuSjfptzYyh2QMzsBtr9NysXYZEPTphroWUDNx90YhxmyRvuy1H4SWlyx5ibPRwWQ7BjyGWMI6pvTaF7YQ+BcqOVyB7Wv/WEBrZRqHtzwfsGDBiLL/S+xXAQziw4XMMQtxW7r7kUEcKcf+WESmhybMssrxq+U/7lMe2P86R5f7kdg/WSyebbXFleo5u/OxKzJKdnnukrCgX7nNDfrNAJWgA3A3M9hHe2kEQ4NilIPntpd+GMzaqCjSmXNI8LZoQ9Ak5+E3L7QTQ2TiQXz63uaor6NQIHVUvmNQsaFpp2drQ916csIOpKa0jlJ0L5xSC5ber51kaPYSNBW4pNPYwzGv0gs82JNYAtZ6sk5MGVzaPFfnRZdeYf72kTPw4fO3ZR0QkEpI0UBDyIL/QlTzkPQYf9zEJTFBq6BS8c7OEiGj5VDHj4xmelbZoNJ7Eibb6U/ji8C/7hwjqaD/L1iLGgG5HX/OcBPxWqQs6qCfuNgCPojyKplpxI+qZWw5KIoWSm0RMWUlk+6IdRaR9mB8xQLUN6MKWKss15V1aRuWM1t8Zf3jDKGgaDicEf+blfkEWPoo5f+vrjNNmLIbYzdbUTQ7am+xb/3Wp0Eis6N1qkQs9lBZNvTE1VucIWtFm2iBnSs1j9zuZNWd57cedJO80bWb9XwFSrivV2HueF1ZUxxyoq2oXNaUYqLp5gMmqV+lbaLzd9cJfhmjoxyA6GCvHR+EWOL0QFFZmpGALz9q6G4VHUtIiRboGsLUPABUCVPHIPmObeWi3Q86Cfan9aPl0D8yk1yH/Wjzi1xKHQPsBD2+P2NgfSWTW5uo4Jr2qS6hVJp2UE/dfSZgWqHMLaS7ZYIbKxo7ak/URfM0BcTaFzoDwg4p/FyGosrdYO4diVvYeDO46I3ONK+4s88FTmjuCa3kt92w4DEknuJDLR1WZlq8LXCTDsdTQWKP8FL2LDPS6AcF9cz12hsCFI/q01KQQlXUDVHw5N4YxOz8iCBcb81oAotrcIdNGVdWarVa4L6c4w1123z3bgoOG0+DLdQUn3mgXjYiOL51p/83BdFx2op2lW4xw1oX5bQc9TdpP6mmJFL0OP3aNVeujLqWeH94k8Vln35COhIzt0WkhPDmmfhYf5C76lIiSI+QKs407cPPgGyLCFo+f6KsMuhYZUKbGqniMLuqw/ON+gq8kBvwivWLwUsLdn1Dw9sBKQnqFb4HCxAVCU3ZYHJH12vPGVdiPAFVS5X/8rf7S0CsU9rdscRmZCqhUA0QEc6mNVqkRG5XDgmlbvbxbvE/cvCMiEltfRkzHuAUlc7qLsm42Nr4xgxxUyA6JoLo4nmAiZIsIILGBWZ9Q5wQlHOLYmdqk8sFYbqcQaV0h2neWhb7wmGK8YIR7nKTPnrhSUF1lWzuYd5P4ThqNM5m10z5tfwxpnLy9eXTvORQn1bagpbXX9w/PiaXM841C6ttC455I9lkQFXvD76QomReZcjyvcks8UIsnEmHXwJ2UMttLD1Nq/lJrHGSH3TZji7eO+DJz/+u+sqq+7s7jjZMAEeJHYR52cc5vX/wNFErFHmDG11MNx6mFUv2c+cY7KNi9FoFuXZxuSZaZ3P7vcMJ5COBKpHAevv78EQxve9NlMIwxofkYiEKG1NBCyFW+2eX+ugagK6nQaSzGbEsjIBIYCyH/rugejCmykyJ5NgG8Xo8ublVCqECtXYFkSsWGTavQEJFbTxoXHHfItLT+gu8jWHedDNk5NGcH7uHHQw6fcBZvVpXwWyxSWSqKyKMMUxbqI4uw/nWA2FgjYge92REl62eF1QUMGAJSf03sqThLrn9TFv2jhO6+IkgAd1RA3TD2jtvwkDq4wp+OmLLxcE7/ylLfzjs7ppOxqhtC3NlQniW1W191aPnAHMZRNsJNfK1BsBU/+Xwf1WoLR/M+EXrpNdYQUd2/9qDFaCJ+9dgiuqODtial4VzNXTQfZiOCALPUDFEVegwhTUuSnFIenkxikbrBcw9Uz6fWsmRtsHu26F0mk6zrZ5q7sE6Z8WXyCTLf4W9EjcoYJO46ZF2klpboIwRgIU8boNGt8FSoc2UnsLd6UTpgNEcAIWxEZ7tJ5jzW63z2oDBf5NT23c8HWJlA2mH/W6MkQw/1SIcueizFUvGWWn0q3i9KfEXLH+WPXffll5VNJfwJ/JvKd3YpwBIUAcRpEOzrIxFa0uROwnbAGSwumdbV4oo4PLjIYmhMnRQfVwSvQiSDASxi71+9S+KRBWRkMdx7bdPBwhpTOTgjzESMe9WwiQ1XvmRyVLarRku5H65Io2Ej+WGK/CGeOWxvGlczcfHmoKgp0FbAz+grNoSVhFRBs9/KxkAkd0h1QrX44h4RozHIYilgQ0M8jmYhTXH2F8NWxBXzapqDS60oHX05V8KNgfqxsqHNFJOccCcuyDqGmy36gB5TC2AeP9U09YqLq3CqG3f5EJZUCMKYJWA9Y6wuIDJWdw4PM46iyklitzNjME98ufwEG4urc1Fm8FhrfHCyM8bclbOaZDwirbyCINSmTkgxNv7HHCBdVpbmifpVPux9ASBN2Cj7k2Bd+V5HH999+vXIrXGouBLtYHR8jF/hdUwS6B71QXneleecYbwzPBzuHc7krBnmqTWxjWMUN9ZDV+TqZU8Iryi77gK0xuZjoC45L6iYPHnAtXfgHBPoWUr9pLTooKlPVavhapaKcH59R9Cf6GzHqpXZXijIJhKCDL9brkzi0amWte9KR1gso9nB+FrJQ0buHCTY51+YKSzGiHhuMtEAHWBwRn9lQIxJYA8xkx2YukA6QgDy3vxXk4/I3gPj20NF63osLUXZE98f9/d2naKw37q+WMvVOXfNd8a7/d5hbMHKsAKaRn8eZGv6rlogyNrnaLryqP9yKqVJcq9CGetSBZi3IbSr0Lh6In8jMCCM8zGYzNceVyHkAxy5+0tUCkVIiQbScFpk6oLn0P4ySrUaMtj37vrexqm3zyEUk0JXklSR7YeKJWb4sk6guPX4F7LPYgvPKLgdc0Fpiho6Hu8JE/V42J0+v1kOxC5ubEk7+uOhBbApLNkpOGdDHGaKWzeTUolrHRykcQYtiepXFR1mJfi9wNH1S3gp1xznsFH8arLbzIjEWYSEU6EZhOLCW0y0nF3NwFn3ehop8mKl/P4mGrwdJVGcF2Wwis1HfSGCyEEu6KonkZswk8EZIKMGs9/iitELqPqCC2E1W0wchrBGSI/rQqmsnclbIpSPTHch37T5TI7M4U5W1guCP8AT7Ek9XXnf+RHxMYaeJPuINt0jJ40PIag5noY6gIsy6/Yb1eQ9FCfuzUi1hTzCVqoQ/ozvNCSFbksDh6xQInKA2CM/yfEOnHGCN6QqjGUv5qZt6a/kdrvNXCuftm6t3R4ld5Hw/RJnROAJRpd7b2ja9yHCBMjGZVw7uUne0CqKGuAtvbu2ykXf8OmsQIN2uwokaQt2WUsvSQdkFjBRd9gLcfBynnOdmvgZkdWyYjDRKcZhV5HxqtknV3iO3GoJdRgRueZ0CssY+EkWCmoPdqT66OAcf+dKZHl8QmuySXyyZSrtdiZBNfwMZasiIY4roTY8UrxQelqKvLVjTlwzDVfpfZM+oiwajppwM14ZAO2O71gSiqBtYVDKUYyO4IoYwPUQPVwzbe/S2MiQDPY5mm2I5lcg40FTwi7NwR1hR3Ld4hQyqjqc9jplNds/L8QS+pt7C5nKAm0S7rnk820U4s+cAzYA1Bk4nQUq1SMa/jXyMyA5OMsR/Sefh6mW4u5zl70GgqDo1nhoKLTbOePJbnEy7e2E3H/wofpu8RdjZ2xqGOyaZVys49sHoBrQzYZwM6lV6vo2bhJ56eYqmiiL7GjUvPFrh99EZWCCsZBDGKQAXekgsFtJkHtCEM/ZMuCEVSflJ2dlXYBI36hAN94uuVCx7+rGdv9eWeDw/DZzGKuOgezkYwdrHbRWwO7EE3lAGftACGXO4HrpaKB5KerNHj21ZOmi9NC2dKH3DBJMWl5djubkYszxJQCRz44jCc8N2PkYcOWdsIYIA267ifC93GxSL2BTdUBUZP57C4KK5aIj4MMQ5lkEhhQ6GNSrkPuXwMaUtkfih9Z/wZP1PBu4yRjsjpTTA0EGZtG1CgqgHb2QOPkPTJRHHYm8k7cPuAWOou0KRt22f8CrJwx3O44fb8ul2E4XdhweOV2y6dsR84U0X50/taIG7TerXt2KJ6mcvytROTDNibaXlOTpf0CVXeoM7JnqsE5WIAAaQ3lc+mfyAfN4aDfio5/DNwMLqV1DHZY5azMIrOgtkTnsNIyDlvHF5MqkwgabbRDmUcQwCUazesE2C/FNHYyA6q3JQQ4v5WxmPGZmpfOj8Pi1lCCFs8o0e74h+N060eANdzGtEDcOp0Ljj8Zb8XckO4tWeDkGNmnS1ZnOxsQkRTIpGAjbI7MtHuguoYwM0X8KQs/W34K2F8JC85fA7RgkKN5HKUnVEqrig2jf+WMNcA8coBVHHlSkr1GeXQVlP1yrvJzWU9WdugPJXeqQqFeX+vI6MP6puLGwbDezIDkINOHCUs+X6TziDWczbV84zWbXLqMKBdpSLsyS/b7/BqN89/M6zFI0ehvURmtRKU9RHR0gGXT9GJSn/7Z7FCndpI3CwTSDYMVz35dKYAwHYPfMbgOG0jvJLrPnnnJNdszndUxsO1IHwc+F4H6EDXopP6qDngNjQYq6gRxTUEFwH4tmPhfxAgwpYncVkIT394ciNPw+4Cy8ypo8uDLB9eY+uZHA0zDjqD4AMOc16lFh6mm61gI2psUZurf0iUyq7AdBO2j+9Og6oOXbiz+6l6nqFuMpLcGV/mtysKi8yrn1M+uDuJyV9mcCbj5a7BpOMNNJgl9cohD+mK/NCNVDry6OQSWEcU6UdF/jFw+X3JQTfzT4i7p/z3MEzRX52Zh4jwmhI+su0uR1qtVqLZwd8kjQCHTnhZsB9lK3PFTXJ3X8fc5Y+bNBjJaoIin8XiWy0zt3oKJNcZbVZKi5fdOJu/5OkZddcfACyDebrvIa1X7f9TnNIEJmAvW5ZFXhpExVlh84nCoBLUa6eG7LhX+j7v3e0PMZ5ck6RlMBOYWwOBq1F/vCEib9wnn9g/syOl6cYUdayvt1kr47bKtXf07xhL90SN0rA7TiRrnhD6Ip5Q9XVXpeZZyO6yoUYYvc6ftzsi1fAT065gTgxNFNIoBiWbqBNBLU87f6xHvGBi02cJ3aIzykAR/6fxbCwbVS6zztbpWfh0HGgVMmZDlSat18Zbrbzu9p/L9Q4+UM6uCb7OyrPTBWzV3FBaoKmvikor7jTLm3sLtRGveKENONJ3WeLZOlsM3Jo0Tf/nJOeeMXIu0tBWYg97bUmg7vYmu4vwHjobTLAUBSs4ko1eIfglWGql8ZKaRb1BykHu61a87EAhWdnWGC1znyzE1A4mCr2IGrJ7r2vcHJhy7tIe5xelVHgtN2yOMFfxhAAvHLnl7QumW9q0h9R4D4Q+w89GPvxvZTkV1tF48DmKlSFxrGI1co4h8879DYYAnDPt7KAOFPb36nmiRb5hHvXS5WVF16FUf5vQVI1ujL/yIeTDpwtORKgdx/6PXvrquxwoWX/Fq3zv044SyGfGg1xhBPRY5CqrydaC50BoW3z/lfZgpie8rdwhaxgZlJaSj4JlY2Sdlrg0tw1NdTAnNBDPkL+t3aZDfSR2TQ2bziy8u/TNTuhQbtbs46xzMB0DVExhuFKcEEnNpGHnlcnhS3INxazH49WKZo9lFR/eSkO/7rAhtUbnyuJIIYGcyNfiDes12JKAJwa1NTTnyfdG/5e1yFpa42ONUAkXRaUgu6lbIxEzY0FCToKF5sLl1SBl8XpGDv1BlcXyWPiyE60ZJhDhSsL/FvTEnT44ANAVDpMeJuNeCjzzxp9x6ddL8SbZLvfjMrEVXVF8xYOMmoxrPgFFSP+GxfsK+Vjy97uSLSrrh/6ivc2Pg0lsaUwnUJxUUVqFWLyn/X7ZHFZBuD2+840CJIEIotsjdV+iZR2dmw3Xo3w+cAYhBz30m0akCyNjTmix0uCTv45WC0mypvds/n//P2kN4+CHzk4OUCfUIIgzIxmpb/mMk5PkyaEd1+Pqk6g1mHtMLNywaepBlEKvTLktGnrzYukl1cPpTenfY72THZCK1a2s6ST7UC2rCpdq4FZWidGMKJviMow1B3FbXsYq/9pUwZs/zRnjoi2votWV1dgLIkYVO3ByNNVqdXKTcDtpaAnwZ/QaGvL/6aX38UyrB+8DXTSsxtDXKg3yw9/Rjv+2k/dopq53hTIQa6ar7jkSBdSaImA2IKqUBO/h5xmoe9duDamIYTAZ5m3XK8mjKZQ2vL5CZU/gWwbwFMNjK8huU+R0x0xVRzQ69yfryR7lAtWZ6eaUy4BEocnxJBzYxMsD9VzG7yF1AdYou+b3a4ap5NsR3ZENLR0pAMi1xxAPHKV284dd1VTdmJLx67SnwWj2JSngkM9CypTmeyM1RoSVAMZo8hin1Mc+t8iYRtvnfebCP8FmxHpJ4Z+bOVFHSPLW4J/Wpu+oP1B4CHYgaWv2PZml2c/a3WmwzQWp4zIhqxh4+eVWz3l9VyxNbQBtvdAqCxxePjKsU8VInUkRsHoOQCKd4rZz83HYQTn0fm1hHqMTFHwQL/gbTUNWY38vPMIYEl24lMt9eId0AhWyXxkuh8YvsMT27yVP7rOElHGAKykJaJ3nN6jqHgoX3DX8fbNS3TfMKOnrEs5wZE0joaHPN8YG2paPApenC0AgEX8p0qqjGxLX7VuLTvAMFdVDqRRUb3xup9SmRQM3GCKU348YGh2WUl8SLbITKvrwd2HeHqe2wjaJ2sZPi8oOkR3d+Z/ACvJcLVq5OOUYv5OmMHnDSb1B2AQG6NvAYkzOFilbkd6bCsd5aGnGdlxJo4YfyASYaaK9TjKRIv41ZGZyJ+civun0w9ehMnu34QkZ0fWx1Oj/1qJf1w/mesR14f2KVv5x8tk+xsGhzDGrsoQBadsP51lR1y5NSw/9/X9dr9UJ2FRW7md/m8RgQWvwPmM/uNtQEA4hLs5AeOToqbNFfW3C7a7KIQWPVVbWqzaumPnXczpgpuzGRURqKEC4owUShBwZujlDp1yBfWhphnKQ67zkkX4Q0HWdJsRLynqdcTcxdUYCm1jIr/H2ZeZnRC0GHuqXaAJwyirLdFdL4lf9LOPsXHQPi6+RmRyf8lgN9POlKZ/GPBDiiqDsI+yAHOs8iJ8nzkiWX8TCuDPbpRBY+ByPWdP8P9uTsJM15be2hJw9GRB/2kjLt4FJ0l2E5oqZi/vBGUr/N3l3Auq4AGMfXjfv2SK7eQy1wPjoRFhmuMzgRjtqBvYmB8M6rg5HwAweGbeZmWw6ivxeVSXEC8MUgWsCSGrjGU68gQJHwRFCedkDHQSiPz07rt2GwMJ8BN8QzlLn4P/WOmKPfWVkoIk3SATP2D5aqRLJWBpiJCRCZZHQyUcBYUtqdpp3/YRvcl7sGJbO4lY+Pi2UxsFf2+cfHJBjKFm+8FDHzyAblrRlRb9o/6XzoDdjgozQTS4JIq7SZ61wLaOsj0+p4Nfbh/A4cwzkdbXs2uzFt8Xo0g4mAmg+6941AoYfppDG6IVPyuOhaux+A30YQbMPBZv168D3feE22S2lWzqxT++jOhDTsgaXvHEsvoEym1dTeco+Cc384kIHkfW23l/HD95WyyioWZQxyi8Fhzvd3gOkPNQpyPqso0CSHay0e9zCFRVpvBcGNmNpFvhpzgSLS+sqdGHY15bcJ8wa/OzCGYoDx5Wd1pLfUynQBe7Pm0aaWbE2qEVyKTw3eUz3CyhZI2Ryf3a3Fcbr6wZO0c9uh0KCpX/R9FzKHfpvjcUGWI+AQwBDFTsYF6cn042NenuXw6A7JP9IcWzzTxFb+E2GJU5iJkyhC1vEOG+5hCCfEoXWGipFXXBBozXOyHzJVuGh3XPfAzdrD7/tlbMDiyR7O/3DBncIkjBasnJ0wyJl8FDW6sBpnt9UBW59GHY5R6Hzu1L/oJwpZSnBmojAryBrS8QriJvUh4L3CoIQImqYZMQpknSms1XhCSYEktaNG/IdmlW7Cntu2MmSMHWjkdB4DW+PlQEkRuoG2didRzBQXTB7eAsAakg1fdTaiMUk7IfuL335Hec4tKxCsqYK8nasasJtNfy3EGDujP/LwjxcVZNCU93CmmMacT9sLhtypKqzx+d3SEZW1MuSm5L9ubT4NSlEgySJ92emGgCd0tBDm0BDBGwi8OLmnrJ3eQMUeuLQggzgxYMPPZgEMNbXQT85pkJYW++/j8EX5J7I5QrKjTP51qf7YZwDMpRtaZl4m+dc/am92olLaBgVsz7HUTUeJn5foLKAhgSGwu/7f2Xrd+rO1kBDl65ceZPILLAKqNtb96OWOi2BXpHBED4gIaa106rS4HO/4WTZ5t0pjqSVZrkSjf6z0ilTFaroyorGWSZVb4c0a5U1gMNgPRsqnPtboA3qC33NRF6PNCs0ZKokxmoBbHkR1/t/cT/0MeWEm2C1NRoKB3715jldRBc6B8PkdzewyLRfonr3zIsxz7elgW4AY771Xkfl4Qb64veuyMQNHM0sW+IPeor8LW/5Kowr0L5ZYyAPJ32ppuAe3mr2HQ8B3ar6EV9t1M4Wkfq0mPAkZFQsHwxuKCbW4PNHJWJlo+qH+srpAcndQIWZdRtz7+tBvlVMn5JM4tUIyixDj67WVKTnJQiBRSti0Jps8SCLRhnjx+lOrtQWMwA97HJKJTbfaY41lbwlRM9N+fobAOECEh8rZhduHSWJXxeBOxhEBK7aWsDzPj1IXtr17vyW8VBu18Rb7HuMcshO2RtBcj+MVJA80X2v8h5D3mlFiN8oscqijjS5t6u2hEbaO3YpPJVjQ9npuDjqmYVbRkSuZ/MYzpnGD8lMSbJXXHxrtW+DE8KdqUizKkZbb1y9CxMx+4AnfsMWUTvgFVO1hY95rErZIfzvNZ+sALFbpLuZSctWSWTqSQGd8zcjYX5CtZRa8Y4MWy2OHJsVSuyQVzS/bHPsr3qIvIE+Kh/eM31f6r4FDY94PWf9rphYHxZaqRANUD7JicRiZtffxNGFYkrjrU0/NGpNN8OlpSMspxqegCRcOMpsMO/otCzf8AnHsKF453Ak75H2fzAAKGXrI79NwiJmXTGnkPRmrvDUiiP6+216IMWGwwtXdYuyZqbTubt/PMGX8ROpnKdWOrLYQmdG7KKS8wEIAtVK+wSEKRDxqilk9z2dSaixyjqRHRFGAW2NTIAoyciu1O/zoow0RcU40gHR9M3lvEwqQxFSvTwjg4ZLBd/D71fQaeaEf7SDK/AeepQ3LuvjfcquKkJhEos2oEDYEfabN2H0g2HqJ6tnZ9ItgAHsvx09/WFap/LOa0zJSlbvTxSU6x3pBXhuy3GMRUuXZqWhU+zofOx8ICnkQUKbsM8TeFTyGBH/j7Nf5ygL+imFA1vSkAEjvJv6QIRwjYKM5rKKOcVcYArd+aYqkg+y+9ZrasYsdWuJxYokFbPbY+lNKqj7iBV5eSljpHxhZysH3oCAg5mEeAlnr8bJUhOiuotEGmXThbfXj72BOYqX0a6Rr7YACvUddWmxl0cjDj1B+X7bHGazOTNKsBj/6DBzvReK1j28OBEhQkI6sW2CzeqUJ9Opy1H2w0qI+QVm3gNlIxwHca0KGEmskVunEuqYSx38fUPyBasAfRihip6A+7wP8QJXeX57Fb59RzAOVZKj54kD7yHqYTDktXTNGHnc9W4+ET/l9hTHYRjqYevdh5HBQjyTBMjPiax8WbL8jZJiAnfq0430HpzoFFC//c5KroNsqZJ0k/FgT/cx2KJ/cFCfVz0j8OAjPrMOh8CGOvvMpGuyXZQx8GiJRpc51Be664F0kjry/Ac6JR0OAsmauepHr8TWZ5pBO+khmlI8tJOdVzh+8aw6X7bNJCwkAtsxWd16U1YAKN8oFVwe0fXVTChc6Rjrj2LCVOACZQef+i11d95NlEGrJqUOJA+I/PxvGKfA3fw5K1VOOdSoNhR+00c+DqPMDd/8ui+VEaSiIwfsZkgw6+uaZwpDHoHQGBIZse4RLo1Tv/MujsrvxP045Y5EuFOPIFi0tFmuk6qN3Jlyg/jBCV7X+ga3XyHNgvvlKrBzoht9FKkwYFy+5JifDtVCQqmsjDpAbODNWyGbXKD3mxu0cOvzKtDnJhaOqN8G/N+3vuNotZRkXS+grvy5mQSlkojT8nl5a6V/dOkUOYeEr28lsf7DAhRmNIcxDbx8iKs8FaZeF2HI7g9y9KM4fdChxPziurYzCsc7dXeEybs6DYIaVvpc+3aaxvQQTavOqFW1ZJXUv4W35VRp0Alp3tB6zmOmUEfs9qu7ApTw73kcF3B6aeo/EqbAX+7VAWv3TFU6NmTTl6LY9MWDcl6sgRnYvZyNCNPvBI+0L/xBUnCcwqtcjRczQSrIubPwvtp3/lCzcR6FhKoYdaIg3wz4/wzLUPUVgX7AascN/v3K9uwUd5iO+dz2t/MpMHW29c/idEiwgIBxYn4GzcDEgtv0RzIQleXYJXz/yS2JGXG6jCDDgvuVvP0OqKNcuhc0tvTp4zxJ99zv3BD5LY6810lmV+/aFs7V20S1+7NMoLz1GHPs6zND5KGpcN2dZmc+5mrxHPzk4oeQFPS8qo2zjzqnTVPTrzrb/JbqNq1S/w4iwWLRy/KhHNiFIffrrlcumRPpY03jGoCHPpesw69UXozZh7fOamqRBuKkCl+SGKlkEkLZ9uvKhRK0CtIvxE7ha6rcEewgiKe7B1i7WoK4RD/OOhvNe5FV4Er4gkjedkPKVOwrsXfXJd60nxjL4dELYCoqr0n8+RhB7B0ZXWvb/Qh2OhLwDQB+vlsBANftWnl/tdEvgCKgrfVQAA66U8/bpXAL8uQj61E5yJBNkWaLobKmHrTAFQBWLsPXvh9z1jFLWkiBNd4hnELAJ1x2XqUumhxENIRQE0q11lnVrftUk8UqyuDbGF6g0bVm5aiZ31uaGpAdNPMshKvss7Mg05goTm24xlBBGBGro7Zd2VGc0M1gcT2jBusZqPnoY6+OPkJq2QaTZZQVIA1xNR13/hAN1cLHSlC1bfW9PnqTB4oxEFI8iO/UbjUFaHuenm2oL+AkE+D4ZFSlUWwfnGPoNWjLtNpbuWc1l5C1pMtY84X1pG0Tln9G5F8Qed7AEJHcMGeo/qhvqX5j4uD/77cc5HOWMGlT2KOngHChj10ykw1tI5zfZ/SY2xYAI6yn2N4oH0N09hQGOV6h3Z/MpnBdbYcivAuGUnbeu2JjTUGL88Hogjh78aXVt+TZ0vHSetA18f8JooSRorv1aYqquLPmIkQR+kBHClczE8U86LWlLETg7tXpGtuNALfrkw00QYJisl+JP2v5IPzDbBJMvNeiD5Np+mfH7dk+gW+kogunjtOdSFHfaiFvtfsN6/22SS1UbIAQ6DLOqQH52qVcxpeucugUlAIsBaScdr2Uds1U7PTRROxdKzKm6gelbubnBnu5dZ/F4WbmYEEDiZWRj1jYVxZh/sXlDDE0whrYyK3yU37UZ9SJSqMvxHjtHO1zX8KDwgeDz22e4LFIKjs87AxNZWCBVQyjSQnY4IzuUNdX3ltJthJiXyPTkYQhcluiHIADFtT6ZK5bXX1mv7nbEqSpjK3wnYVjUpy3GK+F7//1mlonrRyEhjA0EFa2af0L3NS8w+P35ZBpFLHr3sZu4So6bXCEAxS1miX5kLj1mAionOE5kK1pcRiJElY6nWWWqQrc0/aM2kPLmtlWEAKWTpB6A6I65lynavsy0rJ6tEvJEaUhCZBvcyl77naKZb4+d83QULVUGxUK5feUZapdMVGRMm35JMDEyQyayg3TPmBNLHfh7yvfqUQeTxC9P87i2GGaFNGJcKXofT5bvi3i4RJ2Ily7VwZS90yZKq1E7giTvbK75zElcQD3kHxMZq7crOkfBSyk43pfvFdOdj1/0hIhaT3nay/WRklOgo60t9//saUli4sEd0KHgwPVMSqMGLMjRSXifPtw09Yj1ykZAa8ABQXCbKfyCIFgsfhaxOzAJgKXh4WDUW0KDx9tBJRteN4mD9s8kudHdBZvuB5OeskHL41KljPYR4NzrLIM4bbj7+eITncLlegqgLjLkMT+QwG4TW2o7pkHqlhGUCSH9FpInpdAA3+cmPYHrVXRzZ5JN4rQH7oLso5BVYbjHiq2BZkxGSqzo8QvhhDwqBdFm05DcAdiPC7y4Rji4rloOtyMMXhgmvOJGa+ABKYzDiDATTd9OfpuJR2n/ohtrZCe7thAQ+AtX3NuycZmwyI9iK4Gmac34fEGEw4zwvgxhRBo+VZ3ZfV+i3LiqjoSOZicYjAxLp6rbQSAbyZ6REee1a61AboEIVodO/9l2yMJ6LFyVXD7TYdM/yvmBchp9T/L34ElsyKW9msYLOqMat+lIn1m+4JEZ7CPhFwup2fcP/Xx5LlmNsDFZYFU2ypm3fK5+ohku7ms+0wg5+lp7K3mmb/C8gt/qs/CZKlcaRMsFyfReMqnzl0BoM+tNtGXJnX9nKKck/8+k5yU+6Obe4BLLWhszWRoBf0n82Pc8tp69WbmNJCqa/1aIe+vdE7OqdHuDzxvu4lNpN8x6oJma2pV312QgqzA2wf/EG/hjpIl1PHEFv9lLOvjm/ePWIcpgdLkxwNptxSpyN/yiw1nCxStFA1tF2rX3D5pzoxWdO3T2lk/Y/xzk9EnK9Zgpfsyeep/9O9dzQexziW1P7i7lIdSYJIM5WMYMxCXfxhP+pxQK2QKKIs+D3bqbeM/oOyWayHfLDYofLVwrLCz0VbZV7AqjckksSjHm2tlxXDe8jYjH15N+6nE+PRwpjKj+AyfQu7K1MAl5hcapmTIfGbbegVe/B2yd+ys9KAfphbNTbCB1V013fApmajIpsO5GsOZJP7uwai0fs2vjtzsufFMF1z2/NQf+2ZyQzrPrlUe2ocrnIko7bq8Ok9CmOnO4dZpireZXau0nAi5UuBSSlesl/qSPIkF6bqo0wlO3VLbPBtD/7h9xElP9FBWSz76d7dnva+R73Vr1f6dbJX43HG6cWU/p7oJGJBvVLGjHueVOzPSV+F1HOLL9pI2uV8xgj7RYuAcsG1PIoHoSvjhmh7HnJWMfLhN/E+m15SETUyh9DKdaTkimsYYhC3WP9tV40V0ArqgjtjQIgkdDhjwRsTw4AISGExjQi8R8SVGbGIcCPRygxkg6LKT6oYIbPaw9oAAAWO6v6oIfRN4RvPPBKj1m2P/I/FRqRSpohVm0+Ie0IB0+3RfTHg3EcxHkSJ8jwJ7//o5Qz1ZpHKupGiBmY8Q4TDTsRRenaj7OURbiJ8Pchc7gSfIhqRmArmF8D7Y3q1ypoMvVfjHV7iLbe6ARVFzhTk7uThI4+4wmTyV/efERBdVx6Y+Z0SHDH12Zz5LvNUYTUMzQroOflAYT/nlvgtHfCZ0bWEcPogqJIH8P4k/mc2qx6sHdFohkU8IfoBhb5mfvfZbSxVM+zgdLOeqIYMofVRucQ1Eg5rbF4Nx0BiA1LsBpjf3tOLaiKm+9p08e/dRK7l5uT4BABTYHC+jU6+jaq9iAwWsMe37CY3xeKNDgx5AVzUA+VdnWxYgtvdkAMwGvFVhrwXVUkb3T67J7nLEIp9pfCgUTehKVGrS4k+dIC4l71GfyEX6mOIMd4BPV83hRuKGVzmyZrzgAoDegKcaPdaQhvTk4fa5wqQ92Sr9B/PfPCApChc36ERQN9Yy7CJyGkUVdQqgpCSBPgQfc+HmtBF4RvNO1JbgigK4miX4fGb2Kz8kW1TIcZgVvaVb5jeBnX9/4suwYayjJbNJqimXYXoE82XxyAmPxqYV/GmJuubR0yraEsYI20iht4DdypN6YWDsplDTvme6/BXKev3SVZUhHXz+z0yj8zl8TfXHH0n9imTfqp1yTlxbtlFAtxKH4ykd7WYX8o6DS7ECBx1UlrmiK3asLmEdYSjnMD+DkOw6ZpR6PqslSVuFJepDFOFrFkcZAAmJYjeOTijHGS+6Rtf2gjWHxoiP6E8Et/f0BEBi0qQKhgSscZUEXhC4vUKED9nJWd+LjRYX3aiG7uGVekhFiDe9RVPYgJK31Er8E+G4fweVPquRocDCzpRxuh8PPD4Xh21dxlLSLImOym3nGlHkQ+nTfAOQTKW7e+j6q2Cae8JlED7dqqgI0LeTb6BtvYQaZLhb2Tob3Prb3Df3cObGQWnxIqddFtJ/NfS1NzJsudZqs8l51CHPFw4LhIaIkYO/VGGIeFmvoInV80k4chzxN/8X3pS8kVoQAn6Rgphy2pktKewOPfByKEYnRdQzgaCr1ZQZgKSRJc3YM3pM56Wtr26tFXLJKFB2eK6isKNkyffuWIZilGN42VMlxz8So9KBiyjkQS0rz5L2PLr0+/qux9oFCSl9Asj0+PSa1v1SmIuwbUPdV4gh0ubeTF+Beuzu9mw5qNLzzMHY96Mvi7DahxQHKG7oGlbJWEIygbeAqAsgxBoH6bJEGiMZi1hkcUjG4/PqrSbn3ThVUmIGKRKHpaEwl97hB5DkMo5Zn1eTMDu+DRBGckVIlQUI2sur6Ok0wJpJisjOX/MGNW3uzLm3GHqvRcjqyt7Z4GQN+BbcuXzMp2037pyXlBEwKmQCLRqY0fw9FjjAo/YdpfCIzvVmbUSf5flLyaD6ZMEWb7Gkil3618wZufWFvE6ayDRounqlGAd8PDzbDFqOdy7dL0UGI4cH37QqIZekZzSp+Us6UTUXTBNAUlDq/NNOV/G6yAIjqvoCwdpR8dn2YNGqsBnpkXWYqpYBy3wmQxwr9Z3dgUoKu3r/pC4cIcVlkaYVP5l+IV6tonhg760Oo7+zHCY/PWwBIVZuLy4t2L67PdD2q6trfj7L8K999n4X9+225SAT97sc05ucjnps2HbPm/M3f2Xa6e3CrQ5KYuq3z3mAP8bUQyILYn2d5S0gVMfA1IeL8UUJtw+KOio51VXTyLZnz73hcbE6Q7q9yM5i2ZHgHwIRAcuKjtjFnh4NnT1l9//Dze8gFNDk+m741hhOjq0W125e4SqS1KwB3iX88l4pDwWc7/pBlOvCr4Xke2FQHNM+CSJ0liiwQ1gFSCKOTJKuzsd/JBIdUlTkgQ86r6otqJnKaQ901EC3mrEvz8KOfqwyvyGFKx7AK/+ypkuOgMV49k7qTK9+bIrSInHgoFctGvV64L7t9plo8jcUIqs6kKY6hfmYUp9W00JXappwP+1seeI1Ii1hIRXZH3fmYVQYN0nbZRQmaaCJE2Rvn1CcVSkZD3Uyy3/yR+Xeg9fYENc9tAyla5CcFQKNWBgMzR8WWqRQb5CSDf4TKNEIvpEsVUx2VCpRr8eowcuLBOH6EhnVrk7gdVpsWzVJepJ9SPIr2JcJ7R2LHmkcTB+YdNqmVjiH18XdBaJLSR+0TazDbR6p0obP3NvSGaOAGWGQfI5QEdrBk4SgSgFi1wgPM46ttySUzGCVKTU3s9XhUq3K+guJspkzSfhWkyyRPZgfthQmTgT6+YdlqkoILjPEyeEp2q0Nnq3o9YJv4iruq43qcAoXXyxciPn0niyB8WE9MxkcCAaAZXVGSOdopIrXJM/ekYw798Qx9QoiLTEBGsSjsz64wpwT5+2RAtjs1ORVURWcjbtW2sH7NCZfvyJgooyFeC4LOSMWcdjZZM98bEUqdV6y2H+wZhUpVAQ+UCNEH0oZkY5gr8+fUs/lWD+evZ9DBx2tZ1OCnciCLNOxR/5dad3rPnBv2RDsxvpR2IFBSYvWXgCxq4Zd4y0CgPeQbeMVAW7QuanmhPUG+l2TzTNRbBoC0k5Oti4VQ0P79FEoh70aqFjT3slXjGAx/LTeQWWn5E8zZr6i/MQ+WHf3ykcoeL4lTyt/QtQNbsE8TCOgQ4IfV59LZm5z4PHacd65RKhBUlk2Nq4nh9s6225EJfITnuZAADykLLOeAz68yZWL+Yd/wdeKpViXb3Iygrs0jagYRWEyks9v/f/U8ejCxotnUFliHCiRWUJ9dq5LPuWRKqBk3ZwDZPeP91jCPEyJHMIwEiVc1dbTGG0HZVT1J3D2hamkqSFaGSduD3bv1Ar90ilIOsAcf6NfTz4icmWJjmXqLaFUdwLAH53vTVpf6KJFQMOB8/rmpAitEyGQDkT/czI7Q6utHViztTCyxUXIIabSUcueeEWMnzR1Lyu+fscLVgmC2o35dRmwGXCOPX9lYlyZHBSt0ZJ2EUOF6RqGLW0gCrH96LH/5NGKlR8zScNIKqYW6GS1m1yIQR/aIsetf0YDOUKrdhJs4sEnKPsnJgde85NBYS/HofHnqyFB4tZ+wuOahyDL5uyk87QVUWEDjkrggZl56hBAfOMlqYsTxBmugHzxmnTgx0HFNtHTUTiN3OGayLpLXMTjiVCf9Uo5mqLV+LTrtA5db/6B7D72VCvkQHLfWXw2RKXCtxr61pH2LrrH/tz+R9PMighNZ9QqfF3x7cgT5NjrQMa8cSMm0mBrTcD4U+NFWJIrvsWvVmNYr1iF4ydYHyZEsK5dDax+2XFWSAoBNH4UaIE1Db/6Dn3TrtO2KmMdSV82eJtmIfQJekkg11Mq0kc6F/D377sTLIEQwB8OeuCEzZzlSdF6XmWvR7eGBxjSBvMo9K6MqpwgsvmP9X/jHtWkTz7lawp7rx2dt+UeAM3k/+oGc+lP8qzGQkh9KhE3G5yQT0cA8DTmAflwNKq0WtM4o6B2xAwDsn9XdgMZnuCsXp/E34tAVEUZyEHEKpjx4kAW8J25runaoJB8gO6Xb3Zu1JcTNsRRdmDwFBXWlH7xV5TAVHepCt++/B7s3Yea3gQjHKnzEvszzqW6X9xG1Flw4kogANiJCc7rGcEVNQcSd68PpHfajrkHzwSTiY1KIMKH0v7fDKs2pUwVJk8lw12SBNzNj7vI+Iz1Lm4smuq5smy7cxdUgLNIqjrxXVg9Kcwd9ICZ3Tg+1AeeEcfbnVuoDvsHHHVukhLiZUE8bJfdjl/kfsacbaJVZ+VXrDxHxpuxN3YP7xTxn4+C2rCimVU35wg6qLJX5JNNX00qh2aOhO22D8aanbUtHfvihJkvyjjTAXjFlFOZjcW2z4HabbLS6WFoAaBGa26wbvmtVlIng4YEGiqJWQVfzI3i2JuoVFh4SXeBYtLaXcTUTLJacxPfIKr4G2aax9S35vxXGo7LbHAn7nirnyzha1NwlD2kWRUZ5wn1/kY/zyb3D6W6jItNa182E6sQlTgw/g5FKB+7kjQCgz6/DBxP2ACHgyED9GXt+FbVTT4IBG4djHSHQwiI/atC+ydiCANUTx3nuOGrUiG9RjDrXywMZDew1z6PCU4IAv/IWg9rqJTUytgIoNwgz/uYq45hT4V50qzpHJDugo2AqGrtF1OnQsBfA1Oh/wl2gVmJ8hIpcRTFqb7Q1QlwOeSEOgkD5+DTraLgs5KYkTnTk9kckNv1EZdd2bqIGMLEYgoDofrb+GoOisYLYZ3QOLlDbZ16M5P29w19Vf9hAO9jL4mfuHquEhmCHQb051vp4K8prmEHJGrYKqs0XOgTmaG0sYtjoXCw7CZZHkP+FuDzYPZYYkXzwUsPqUDnsY3jsJORs5SkeUH4q1JZa7Lwfnra3Da0Gg3K8koiiETSKTnNmN3+ZlxwX8bsVblooCenXlqKssp7igY9TVl/STyWXWVmYkFYbc51egjmwwX9aMmA2o3mkfps8CyJPUqndccKQNUvtGNDjUnWPrJM8AGvhkkAtGEIiyuTd+WnT0FZ1AWQa6ZT4MYQkE2WJNuqV1S7F55dPEBW7M+fa5aW5ETXvpxYC6lykeGfRx6AnsSTyA2gtGt2MAJaIcsLAB+hxwCXshyNGb1UGs6uTMqXt8DmWDqzU+TlDnEG4z43dvR+dUL+0qi5muldBYb7sjX2PBnZ/aNPNXTmRTgvJzWy/yLLgkZRSkxCnIXlR/5uTLdOgnbwxT1SHXHjszVHswD3SiR3VOLgRJ9t8PbRND65lOvSLX0VyHR5jJTTGTYSH+UTMgmpL8T6uMjeSdmllaUY+iIZPstuIN40990bPyCM+eDxW8Qq5vjvF9Aej8e4Uugo2LZujV4BrRZ/LShtIfrYrm6D21wev8Ue1g+gOH8NSZd/FgrW0nIwnyMonI9ICeS+bZo2WsZnsU28rGz0hkkkHRfaLIJQtIfDLogJsWV/Le+tb2PMQlzGoA4EMI2g5f+SGBWRpoZj7XGH/BpVTnewuCOmgIEbCU+JYR5lEuveSsdOL+xH5WFdthILRT/+MNg2AVl2FKsmYrWRDp4DbKFkxm6XaYqlzHVCauvqIJXL0S7PUfTzaqb7FRGRgB5rHWPxvqihX1dLwmcNAe9DeA3t7Nrpc/9E5Qul33gvJCcjf1O6D9rsCoBpmw5zLPs84ZLP+1sEau8rKlwpIvYHqpbfjG3vxg1dEDNAgGgEBHZsoNLkTwlcD/oaBWLgXAj9/q46mxdcSIeDUDzERgIDPsCzec3fwLjV1U8AzPM6HZ8UoSINex6ycDcGUDTT/UBnBwyJUweFf3QIyoA0BGWwR59cJbMXw7HHU2qEd/0VThJyhkH8rOMOUQnTD3Owio9d0rnAOxi/ehezQI5vKO2kOzy00HKp8htBUDi51XKddigkXeCdj8vD58RkMVwzPnTneP/LLhiwi+Buz0rJiHYAHL1JrHb368/78WJH0BtOJnHtPe3vc32CBgEwQt9y2/sQj0MTkWcPrWNVaTVn8fP8pIlYEdw1/11CIkLK+93/ggzegyQcxg8JUb2NakyuU0sFs2i0lgKHwWjNJu7Qjb3U5TEvNhwo70I18zL5mVqLgVxKNly+U4kwnBlldCtKbpRSJ0ajGZdIotVaFv6a30lsWIEFiJuvUWYkIPOW4wABDUExd9uiF5Pzg7jlGEFiqgMg3I2z4vAl3CGkxdDvSEeHeBqoTQl1yQ98XJvszcq+8ZQ7PY8f3ItMIKeR9W+XPVnpg70rS+aTnGsGkGedkoA77d0dAMucvKGZbOobLBnb4A9To4//vhM2cV+zCyWqaQTYlyzjn7EUuS6jgz+Bp2YTHJNCaGXTDlMWLhN0GnUAjdXdNWhC6tH4nVUvUtllrBr4SwkIXORCNksmQEdnbU3wH/pS5Qr26X5Jv42Z9MTQAx6cWFCNzU1uq6jJVPophLlldxNLxxjfR/KU7OcuUvCDirvn4vY2CKwc6TUviaan2Z649tJyDsJmvPM1CLyf8rt3Rrra6J8h6OYs7Pwk5OqtFY2A50Ej+5DKYtp7EH7WOiKaUQ0QZtyuKH5J8gLm5DkMJCx8Mkc+ARueZY+3etz9a9WB7szn4JxQOci1UOCT2QKsz/2NkXXn/2QuHFZVK5jIRuMHXxzEcQ2gySg9/SRmIuv7iPVXHVvG1FyOpSSbmsmcN2Nh954LHuDyiefxccyV1CVLVLcvu8igDK0D3YADb8t9dO63lbcub1ljB8YkQOqB+ejUtyk56aoytMiz76DKciWg1AH3CDNOMWhy7dhGuJr4pDPEqUQnze8gP2wEDS9plGUckpZxw/GLgN2X8sJ/Wtks/2qsbjoM/NHyOTDdL476xpAer5tVOd016PQmY/rQmbcP73JDYmU8vWRh0iJqBn1iVvtapyxXYmH+KI3BB4bKgZ0IUE5MU7JUH0D/lHVNOKuHdIC+FWHodh/r6Ol1tab2Ez/KJ4qpRs4rFm6Aq03XLns3PeEQnkS1MsaXvFajuU6OEjWb6RDv6mpvKnb5DEC8KF/5FWLsm+nZkk6snzHshlgdxhAa3BQNTes3cxhUd/O1JQiLLClTRAOTY3CWMQzqkckfnWubwfAjy1ISWCiDVt3gloXC+oOgt4GMNfa6Qg7C7eRoK4YjBMNUyXIH0gP77ZFyzAdslvdLpWbWNb6mUDGgLcc14Vy3cN0oUk2Co+v35U1WlN3/TEaSfbb0wXFbc9ReaiV90Q9MRs6+A4CqPGH1Kc2EM3D7ENE8BusTGG5x7Ql7XELMsCP2Xtm6r7MdCnTEoFBdQlX6wZ8yAcKrS6i358i5dlaOYViKpEMhT4XWxgV907KNSbmIaku0vhcO5aQGRpNWxDS2psL8X/Ho3LIOdV7F0m7m3/o8wbpALNpMBw+Sznz6Z7BmZ+7rfbxTt7AUr1p53VjhEDKV9a27URCworIquBGTgXicQzruqNi5l2VFIbnRzaR1eRXUI3w3+mKE/SyoXbE8peyZ/QrV307CoPCGbp+oNlJIt9uqndjPM26QVSrQwurwD4Da8wibMQ2bDmIOWqwIkWVO72WcWaGs/veKPpyYU9qci9vgS3jnHnepno/jALeAERLZX+IXY9yVFy+hZi8RWSXjsDQFT5Vv3eV8hgKRCj+XA7kcBpG1f3ge5ViIWnYRDzixlWeHegzcO8fBVJ8kcj/Hh2nFVw+GeOTbzhv0DZrYM0Aio6RATJotoThNuv+ouh6zzD89O9wit1x/BeNDN8AREQZiHoBmKdb147hw1S9TRoEC1/C4AY40LdbaleBbessT767TzEwBQIv/gsMkimcGCrhnJ1cep66wkKa98z3hTo6nd1XZv+nnIQ2hUpUiG4XHx25XS8ZcvpDQILjDf4niNqmFTYIXgQBvfC83xIFgmyMnz8Z7p8eTf5Tk4PDKJjzFW/xf7TniWl51pJ2qxSLaErkELMbaH0kJ3ZvIk2VGbmgKLoGOEFcCZlc0++z2pAF1zlOf9usSv8DZ0AaFMrGgPRp3lMYonM/VIaLWWWCz5J036FnMttjPvQbVd1p8a3yOTnJgM2CJ2ysK3+NFLEF43END5ESzXYci7fM6jAJKI797RoM8HulXSbs+iM0qCnKpuYzEJd+lQirGU/bfl3vQ7/9cJF9gY6qq7/VwI3EsSKYGHEvwdzW0h0j+a7FgXFu8JuBYyEG/nHtnQUMOrs2+whhar5ssCJMStMQSFtlQgreBRU/79WJuMzJNCR/glRYrCoXc4blsNrKKRj8Q4rUWmt4BzJQv24482MKzJO90IG71+oQ5mrkQIlnXODLTdnnFQGYOaKerTeskcyoX2VVCNmCxRiUJQmHGuvO8otPux7t9SzTqBx1VwG4YzutGf3TvUB5N31Opd0b0J7ari3hMIiULld4CZvV2OxVKIqCohIWiXkdGbaOmO1aRnner2n+BM4/5KYBgdCu4klUcyb+y6/FLIrS0l6zRfZy1YCiEGLPe+mz72ldXkzFb1H31abK27CGmCZGYGg8U4OhZXIruWfiRqkX4tN+SSNek3oY8bPD1NRwB+neKC0RY7o7iX+8XXy51+0LYSrySFdY9jF58zi2hMVbypaT/wTxN45W5QC8i21yPnP14uC4W12IwwigLJk2a45Aj6C3er2wQddeAsrzq7VeenZtW1RsARW4YA2Tj2UxYb+URniHVXd2jiREGKhi6WC3kCKS9tZXEu8GPNeq8axyYxNPbUW3+ABcH9Yws7TnYSEQdQ+6cdPMsYXcLSRcifQRphtLq/XjoStpLSeRVAESQX/ZMDFsGByssmTbGqaUVlcmktnapznQuebtSldJsNoHhRNJmRYO1m/rd1s1MZaT+XQ1JRJKmuoxlZy7PJxe/iHCGAdI2f+V/p8DjaYmgaUfJgJANM9ZqD4CvQhMUKGVLvbILwo97LBUjnWGMOavBGK6P9QaG2uxjPQ6K4V9QuI/exXvTxhP3JNIvLCkNbKJJlkcE79x2YIk0prwl3vvC1xNzEQR23I4qfGApjMqQVYHv25W/L7iVUonNOW4e/oKFzFlJgK5knbO1aQ0qeFhWTc1CRcjWruWjSQfU0xHmWOVC40XRpcoOvlMLroJsqQTM9UFA7UF1g1Xi65txqi5APZw0BN+Q4NKPv+o25n18fQI2LOUnfCgVrEAWV+AkXDQoDu+q5txesaZAAKNIK+yO0EVWp65oA8TzIHvfzA7wKkT/450UEacn3FmTjbe9zmDOJaMpYOT95rL6otU0PUuLKmvakiypr3xNQl8uAEVu8C0c4GjMFSEOUAKtf++0DUK7VUPiDDC9RRM9L9PsEwMBiukM5ciP32mauPYtgADdF6GGkeB5Jhv9D0PzRn5Sk9jxaV6dCJA4sEsTb40oRNNgZ7EU9eU4c8mks5wARB5UOtRwhIBPdJPNZZd45NcxFEw5nw1VGCzeIW/iacPt7fjGGns+wMlwQYTnSDaECBI4dsT79jgD9JICs+ffdvl/aFgjQKquAxI4098H5L3xCQkfh2x4kIC1qCeu7fyTONyN/S5t82oBDr9ghymTADZokCd/YlmbYdrkMWNspncxAJYi3R6CCtA3XBAAQPVfSsu8MksIwg8ggyOZj7yAW+37DgUpGFXG+u6ANQBlmQNPtgHngQXVuAqpJV86MMrmiXHIGpkEO6s6/KMVsqYQAMDBaP4uGn/w8vIVkSC0AA3ghFMBbJxLEnqhla0qmhhVGhiYezMoULzC7aEAZaHEqF3WJkiEF8z3C5NVGwHCAD+rpuB8noGBGMhluECLPE1mwDe4AUU+0U0bdWGgCABW3+L7GUr/mgAPaGuocLMRR8n24PbuvB28S6V6irs10IJ4tuUF4/QAGSVL4+3XMTLMGSePEShHV816U/rfj1pgAMQD4FEy5QUYeJWZuPZjVQG20KdBe6guKZ1kUAAAAA=\"\u003e\n  \u003cimg class=\"morse-key-view morse-key-pressed\" width=\"960\" height=\"420\" alt=\"\" draggable=\"false\" src=\"data:image/webp;base64,UklGRpzFAABXRUJQVlA4IJDFAACwoAOdASrAA6QBPjkci0QiIaEiJLO6EEAHCWdoBvbWX9jFY/56Xv8AmJOK9UcZvTj2ANkcS8QjU+w4g+tvrX/B8Qbyz+u/7f0TeJH5d/ePYA/mH9h/6/tRZiP/vhOuhUvfX2vPsxtd9BflfyN+u61H93xX/L/7Pma/Ef0/mr/6vqq/UH/s9wr9af2E9rP/v9kn9Q/8/qf/pf++/cn3y/+364/9p6gH95/53r4+qh6DPnLf+/9yviM/uH/d/d/23+vR5o/0r/3+X76D/reAf537ov9H+6395+rf9pzL/r/6Hmb/Yv0j/T/xHrF/6PuE9K/zH90/5f+R/Jn5C/x7+Rf5b+8/4f9i/cD/r8vXK//Z6Hfsr9m/23+L/0X/p/yHxE/ref38d6gfAw+x+wH+t/Vw/0v/x/w/Wl9f//L/gfAR/Rf7t/4f8r25yGh/j581hE9Nh6fVtc7rVVJWMPzOwKO9jYKKxbPxbcvXa1p52jvFx6ddp1Nr6rj2++T5p3Ct/lpq/U18O/NOX7fO9GUUe7Mb4/I+buUCyfwT8TC/AR9GBjzfb/OORjG3slryEiMHE3idGX/4AM56ikWD8mQdKb+oH0S67Wnl/6JmUHocYqOca5ltGXG3yd6lJFoU7d5vhjLYdkL/T/fZQd4/48dusTxpioUQ2hk6Jd2fcqrth8r0FzxIVQVa6Lm8nIBnxtY15/wPYoJ67aIuTVzeNFkvpsUQ8dFM0M4Na6INBSJMeVyVFHq9/z2bQF0GCo/59eyFSR0VKoQLXpL8HGlRtR9yFIp2+9hvKnxw+gB6RV73eWpZtt1CWj1348b9mUwUaX7G3/N6gTOKmjneG/9Z4FWBitXOE4csbMUgKf6TGrqL7tuGeYdZt1y5SQw7xByh2iuRNovQvil7Qi+V5t+ar93hTTKsmq0iRxwX3+e1nsuE26ns/HEZLfQzrN6gVx3q6BDK/p7zNYNdia8+NJQTj6QM/hd/XmYord4/wO/s9rxwz/gYkdqVKkE3CH/FDYIXEBzojRqnCG6jPnfeP7cUBEaChfzD8eT8gCnzsvmA/nv9s9WQETD7WIIJM8JNf6tpq4UoaeuLfroiyeuUm2JyAnHxS1urFFxRmaPYU5BYIQhDr9T/NurzbJuICKw/gLcLo5U4yuzR5oqcpowAzLQ+br/J08m7sBJb2wn1Rd36beL/wZAmcTGzDo//MEB//PIxp9sENGZG0Be/0TUbrsb0Bx/2fhKRYxH2S7wVsIDhF69Amw2fgLrmuN52WbU1KEg/gjf5j/bnZ4XT0oaBOlfna0IFX6J0YjJCwJyyVUbUGc2ZjUnc911eym/Sz5EgwTb34W2E+xar5kO67oh8x8THYxvWa/vtviSA62EOUS2jERZ5KrL2ff39DMxyWWpLT54iw6zAHbqwR8/7Rig0PqLTe0BVFwUeP9WG2ajrk2jPsKTpSemg+WW6ZdxPwLxgJDudCwcPMCaEOARvTVFuBQ5UvGGuujouyC4WLTq+U14cdQG7S7Cq7fmXDM4ECP4CYvXoyODFji1Y4m2P2GEbpW+OVNswrKVj43I9k57essQ3Y1xYlf+ByHulCCnwxDh+7kAS1Q6qrqgOuk+0tpIQVbLWaMHs0Xd+enRKEcWHcR2fLjw7aneQjrXvRTkJZsYmvF+dPF7maEehvcbuFHe7upDCWL3GXaS6H3rE0ULPswcgSeGzwfX5BvW/nDwM1ucSD92NTTlmITkeQcIJeYFZT/Mjf35AFc2vzkCbspXym1icq8yeTjPd5s7xS5l8L/4Cbd7uW/7M/V+3wDALTMkJMoYxVEMtvpiic4jl+YR/wl/AaDtt2j4AECT8LXy17mufxUrgFbjycIN/QbzDa49Y/cvd+iNxt+o9qdTx1wbuCwxkq10FsIwjLsaJ4n74c9zBnEWE4f7PA4kDEZhzAqjtIxQXdQGrmN8f/c5IX0VfZQMqkBeXjYZU77RLTHlrn10IGDmYLi9RjUv+srW854A2kYAqj7Spl5Fh3HuMtftfGfuMHt6MA+B7iVwejq5JVqHdk+y2dn3M15KZDS4xZJ6ny7Jh63BhBzgPx83c6evaynd7vcwVV2a4NNmYd8//Xr41p7bDAsbn6nEf1iWNuUPZ3oSyoF4LRy7p8q73yhoFM7yrk6disVb5ay+Eehu6eUdYl3h1fUndOGPvmBXs5KJSIa/J1bBwm2YT0w71sAONxi06A9iFk0fjIYBOdfVOy1XGWMjYaYTWJAeNg0OVao9B9Q1etliDGMyt92OyrzZK3ccVCD8XFcIVe/4YVwq8TTrXvwqVsh1f0/zf5k9kafUZ8hywP7//Cq4I/+2DtWnS7k9CdLS+Jco7mVjhog14V75X7n0+xrFnJlpdh56YxFUNGId3sSd3ArCOdZJ6/7yrmFfLV2ye3+w+tHo9K1wH2ylwP8UNdjI55Jsx6AY4JlLceeufTn/lmCN9nsSkC2r8fKcqd9NRESJyiskJ+zNezGuNaWeHDNCKK6C/FjksRNePrHEDxMMJRdkD6qEsMz+XqPwWCpI0z/mmW5FSSpXvI5IYNQvuAX9GyKlSStdBBa8Ofm8j9OqMnVb3P6aTwj/PKAYcdMf+HsZj04J4NsmJ18YMf/pmZI/dbYkdazIXqMjusrfGNzrT/png/zt7/Dd7+WZsS/48bpxG00x9q+8x6U0rm2i1J5zvOlGP/3YYBNbffwF/FYgWiAAVPvUr9dCZKlXwXkH86WAqsnIvYwuz8r/JnFoVwsVlAdosfI6ktabFX4mwUu0I+cRUEOt8qrBkQ3BJo6uah40Fva4QscSWA3/HLIZPbdtPcRZKoOj1h9T5PQMr2bwf3JedaMyxBZJSIQwuPtmpFsrHhiXkf+sCDE9HKp7iRLVOQYwq1Nt+kdef0N93j3XhaWg/gCSej6It4rUkZU+xt77zyZ/bw5qbQj6pokGOncaoyDYfM1UNPtXzNh/EOjvXPCjvjrIaraAvk5cZ1lr6ji7Oo5P5E+hq2jramlHwLZYJiVR7r2Hi523BraVBD1IkXeisW3YAmYt7pNCGuK0asP+9fdzi472Nx69z9SChvH2fh6JCQ6Zehc85+1SngOKoCkY5a1p5NrlYmF/LoRRHkC3AKcwloI/S9JD48g7vfQKA7C6hJLw29W3kanEvYuaU5VJe389pcQefspc+lfmCgNEsDZOo17jgGRSWvOoKv6R9X5XFZ+hSuiPxy1Od62AZayy3iAwmkrV2mEN6z2jTqXB6UdVHehgfn2413Tu5RLcAi1jmvX2CK+H9sh3wSxn7PC/piIat6ovFqLLc9G3jD44Lgfv0Sfld0T2Ixo+o2uVbBMLBgzgCSyTXygTSuPTNM6ZFHMFulyIxetXdAYwXBEigAcrtBwWfwD4gRw7soAxXs3sSJd1N5iu2slCBdiIUbZNhTQ7TatNlbbldA41RNuXhdcIkfjmSOwt+/0cQSNJBUGsstoJc555ENZoTi6LO8tNkMjdGQxoU1U4rkuvdBBSxJe58oWPxDcBkcC9daiPWOY0JyZ0d7sQlVF52pfad9//LHreOrjiBtpCTg08FOQmbqN0mSK4bOJldQFoNtB6e4EwodeI9DSfr/5DMQxU9fMUYYAz2/D9sYyObE6UogeIbmeZra9tN4xDbTFUZ47I0FkrW3VJ5ZN26mVpqHprK0wf6mrgsvJH2J3CxyifCGBJ8l1kVFdQ3QSa6+D1G/+rxf6Ar2VpjvmJ8HF0m5n693I7avGyTgv0An/JzgeF13PisyStdnFk2hPWlYHRX8PdYP+Lvg2EaCtnmZzAKeIiXvR6vaO+rGXZn330a0WGhGRjG1LlHrnMS6bAJgP7eMvp2jhunBtCSDa7ccimgyQ1++CLVWG8/RU3xQYWKiO90kfG1S+QWoL8s9k+evjRij/5M4DS0AIpru/61EoVInMWdDjhJKsuWI+U0pmKLSpIJyxnY1f1J9FS6RUXFqziu1XT7dADe31oSO3O4ZXoVDuO28HN+TYn1wQsRY0W9iDUpHwwrlZQNyuJMMnrJC54TkQglPbRC4T0fC+3WS6KYAr1P1xG0l5WJEDGL/+QatnY1JUB3yeBWlFF5/hKD/C2OZyDOAuSpTliVa5stUsK7jtVcbULn79P23UP//t4oDfbswG0dUUl8vdm/dZSXqK0NJUCHeKXWR24SKmWg/waE/Z/8ebb/m45wu91l+o8ptLF1axMEZhTVPO7r4g/KkQ1SsNyH+T8Qk4VrBdpxcHBG+RXhwHJdDXodZF0qspf9OcUHFcer8kmOqAmJt3Eme2fza3Iu/kdOLfcpcLcBvpk8qyl60waQpn5HgPhCT8Ve/AsLJLfY/Gj+4BZQU8j2npApxRekpfkfsAkUJTc9kWT4xpfaaNm6y6PtsX1RSHhVZpSGNHW5+9Zy/Ag8hcP7n77qcR5iyctWPBWphRyrMX0KcBPfjxy0OC0FcMvM3n/85o5pBK8kcGRk/kSCurD3oKwCHL642BH5740qVe/0nnIT/qMTKcUZO1jJWl58Epdr1XDJl22jmnsZRgd7n6madnwsBmEIWi9debZeupQSbgbrw8/0g8MBIRp/hz9qbWkR7MIXY9N1jXo8jqiK53ImM1vMAjo7D2IuNd1v4L8iO6YOMywYduO8ZBS/6oAe92FKGDdTrx+K/3aPPErTqvs2NRKdMlZunw8YZzVNxUMoR/SjLASS6u/dwkAjUduMAiaqbDCNpD81dQepvFAdYrP3xyJkn9FVE7x1NWDwG+zsK56clnUI4s0yiRbML4s3NQnpEqjhUNuPZjLEbkWZDwZbRT6T+pEe34dJdz/0BpDp8wo/KEzuX2ApHDwKtJPz9kqlpkKGcp4Mj75pGFDXOiwj71J2LMY2vz5BvU7qYRi3p6XWDCSWmASE/JjmBNP0AsIvd5GPOmV7kxnl4wkGGK1AfmbK3GZsnvpgkzIx/M63AQvrmsu1GEgny3au6xotHqQc8xqbk759CG78dfDTjM9TDKqqBqCxJyBPJESUBz7rsNU88RCNp8KweG3568fOwG/dh5sSDi1SSBFeeiVNTCsTTJmlR7hO8S4XN2JgCM1kzxE4mOIR3nbLJzKgiJ3mp9voaM8N4z8ZWi7Lipifab5EaDPl7lFK2a63W9f7PuvQ1S7CvknkKX/Pc2xq6Ffc3zsrguI492bPf/omaWLQk5tEXG0D0nTfndZ9i6Lr8Zt/1yV36xFmn7PIvPe6tM1Yk0gq2hAoYm5i/OM+9PFrfz2U7xjzTu1UrJiGX/Y9XzZvPmDc+HLhAFAme2EbJQ8sz4nxcpbJwGD5OH2CwdyV8tfFbmUtGT4j+JOx3dNYYXAW5uF1r75HpMJiw67Lyt8wQdY4IvEwU7mYa8WdT+0ac6tYVsbhrsNMV8u51OtVoBXMRzAOS5ZXZDdjHOebqVOnAciQr3FBgI/GMNUgw2GMnWI8mnUM1y8C6sP1JU/c9boK193cZ8wovn2EPBcHNMCpiWmEzUtN0yARLCvvhea7SR35HMzo81lpTWoM7XXZuKHgDQ9Fg++fhAlRBMMNnY+OOJDXuRGAPYFA7NSan+/Nasdy+W8aiZuozwRFBoPg0/X5J8CJMX2UbLGVLPzAAkeXQCiL74c0XO9LqP5TBcy6Ifiue4qlu0mbHz0fFA1Z6V4gt7WnrjImW/LGw4MVMfjF4fMZBOgDaAbosxqz2nPJmOPRYbPo28fVTccXgmfdXxsF3aWCYVvXVIP1sInQZObNqIuW4mkvUL2yh2W/7Dt9s3UOEU89o2dtF5YQNHrFhDj1urDnGhKavqxdw9NzZmzxxiUFZxwGv5mWy9baWkECKoJwcpLkW2EoRivHOwXjfctwsrlV27QPSSWKSgoCRcYY4gFbSg9B036JBLoCAypfi11ci/A+sPHoivRQh3KA4ukP8eW92n3qqnv0wF7zB//ZR8dIfmXwPs1e3j5aYr8KwS0ruAlvbH3qgtRQUsJ6nwqeBN+mvb9v3up00wfu5aCAghXaaj0ilaSIDV0fAf9Jm5FBiIrXpqU/ZmjqWbsr0gWJCLZnY4zxxYFCMO0rk4bldMbJ8RbAt7gULeOECmezJXJtymcbA5XmdzphZUod1ksvM9vqaIlNtNCNa4Q50J3vIHQdD5fkxoVi1Gwfrl8PEpb7MCAs7ijsOGTJSQ7BT+EYpCOXb3/jZ3xMR5d8F6SRrAsE0XPWNm17pnQCyGRmTQt3av7NWSX+2MBRllZvfNsPpcZL6r+fcSb+bWElz+JCcdP7b1sRGUnxvXFfv/3ekwo/UL8eT7ykTZUzDzg6QjF8UXVpa6b0P1efU9KvfdWujgeURQ/Lh137b5gKX+zbX+nSUFeHP01/AJfz6UpLutZgpSTxcr41bUdYBplSl0/pz2A5vgW/7tIzrqvD6UYI2fYh+TrTR5fYcrv/RpH/25OCOhibAfWQSVRFnF3webA/Hy+is3yjhIdDze4BnKq/FnUAQ0qY3L3ghICOiwEQeXTvmG7aUltfeOQebJOtwmgtBJAimobWkKRyEkqVv+jWz/IcQ2DJPa7/dod85N/GLA8oekC1kyBf+jif1it210lu+JDxZT83XJrYNFUnygBXhEGSkdbe08iiUdRlAGkcaFHQb1lf6XTRgHanwLRHEvA2FVdWMtSw5F8Voctl2/WRXzIqFymJtRARruMsP0BmpEVNzzONj7WhB35Mfz/gf+FDt4TiHrxUJLzY/x6TjN5a0/qYYlBdaQnadTY9NlcurzyZUGcQqInLAoFcin7fAKi/8wLsGwpKo6SMUaJwYTWDs1YdhfK4ta/fIdV8JZoLRLPWBoC3qL36mMkiVKn1Y0f+ETCMkum5zc6QExjm3ooJNyFB0hjrRwQPYNwL4rL70e8kTeuXAYkJTzw6GhDfypiTuRZkdNjgHmQ1qZjPMEObQG5n66Bf3m2r+cuQY1qmqE22b8b1hlzeaJu1gx6y9Wx83PpLM5OgjWOx4eqhrItcRo8LWU4XYeOV7D0retf12QwNikLtdGcWfQ9OQImoE5ofoJZDpay72RfOHlj6LEf54XSQW+ec8gQrMzwaJZJBG45DMwWB9Bbtlr8/ZvjeWxFW/CkYzNuuozgi8XPPAgWlQlwloagT9O2Of7pImb8KPyKdwh4CUZI3Eb7M4CXN6dPwhOqAiTMv0qBHZ+AjxJqIsGfyMH1SKsl6V4Y9M3UEErH93cKa9YTjfiwLdQMPpTFaevaKba2xNWNHSj8SZuxZ7wRp93X1QA0hslaqDCQgWeXSrPesQGN+I06LqreT6Bi5mvXzR/1l4zWt0BvXfcwpzK/SkTtM3isjaiQt9uCK+kPp0jGJEyOrgpK8cl3cth1ZF0t1CzB7cv7rjr9cyur559FnP8+u9VKwjEqKUc6jeBwBENOYLkDoCAMmaBsPooNkTOlzjuWz9P7DWVypP3ktOXyp6uHZM6IFMiIdv84QT4vCS/CcjmMEoiD/DMfwEY+eHzkP2pSpbSWVrvU8s6S/1jSw83gvlwUlPMedNBDAlF8Ah63Hd5tSldA4EZb4der+w+VbVkeILKIW3EC1vbplY8UPSVvx7HW2HJ9bLx83T6zJtYGW2+uVTGw6z/tHvmnnNjtEYeX0tt1m2rAUPfztT+WmCBCHuofktYRbpH1hymhmElz5EhSLgdJDwP73F5Uk+nSfcpwoPkGbLPKkkKJStW4hPOoXpBmeeWPfJ0vitovFQVGxP8DOPzERLk0M4T+m2RveAf/L8wlXbM4bew8WFyjhR6lrUTNVy6ln+KDMYibdW9I6gKtR0c0CglrR45y8mTJWfmur8ra7TiEyNmohbtEKP1NJQRjx4vGMqp36fHe4PmYgXx682Ma7rO3RMttBmmjTWLlpUVqLoXcHMKi28rAHjm5zFq3oUcEEMCzULAHf/NxrD1sU6wdvVHkg7zKKmWn/C6KUaLDirtCx51+MKWeOgpDyYLU1dYrzJOl6xY2dA4j4LcjXsUsLOVxZF49JYXHPhZ8geSkohZfy0tZgvMsYR7voe6onlmax/064fP6wxYhX/iiHZPEJJIuK6JClijbuvlqz2Td3zYtPfVlEEn0n+2Z4//HHPk5a8ucCGvX06DvVRr7n48T9NybUGJ1Gd4Vp0Y/fwteytkRkhT2uB6+GCDOq9h/s9Nll00qyXItQ8KtoapGyCYib7rAFTXDAgOVah9h471Y66b1GMAoAkbCXgRzPCG+9lxlrluHfLDx9t9kckQVjnZniugplgft0oiRuP8uNANGCtdv1fJdH4ylS++iSbiINtZbBIWNSFqA+tThB3pp7hBqsuB8hxvQXjTxKILAqDW8swMwFNcwPCCzb5YErIxt+bwH08inwK99IKtnOE9oCz8foZIdOwS+hgRYxE9tnp82RNOHccMOgdTgHAPtz8mR4tUuBelhcPMFLovtFJDTxvDmnzCLonrzhr7iDt+CD915aTdMfb3ucr/6iAf0+cVtRGyXIB3AmBMSrazeAmJLO6x9+tnPmTMoCQgpLOYrxn/Mijg6P/yDkJsQU5I7fdC7aSoOoPwBp7ca38LqFgP8NkOaQ9Ig1HIqx3f3/7t0SvBZzI+b4/xqJs65zMH8BXp+AH+EIMu+yUUbvrl49BzVX/yz/teV+srsRR3U8xLz6cUoQg2Ntvvhl715/qBvYwz4+XdHnLLD8afWKAiZ5WQDUurQ6gdrOo5potg693zuXxhD5Lw78FxZx9gaVmuqhi6J3ABs0KhFGV26Z7+BMEYX3aI5Xn5qYxGu/6Vh5Mhobf0nQT+vQNy0Dmj21iipm7sSwq1d7unoUn07IsDPHeGhHA0lT5tsagXQ7qjWKf3Lx+mxPipe3ABKfvE+9BqskeKtOYeSot5CP73HtjJTgiQfed5fP+uMV8VZFybpC4IY4qEoU93XLmg/JvYSw0RicwKPGaP4NvX9Ef6ZRahaBxWUwGlIrOPsx7s/s5wdn1+2MS+B4ToKn0h4H64cpyg09VLegJ1GFZ7bEl17tkJmGwLV++9u0vZcvfvVxpoS/RTJMKeQFBJJqDVuVRFrULNcJxtY5zk+Fcj5WjhZcwAuovER4LOs9v3+NJU4640RW9NVZC28VdkUn/frVBoL5h9rsd8BbLKCo/4mVX7yI/fB2uHMAJydfm9Pm/LrQziFZ8HYRat/26pNEMO1M9omQjftjwXJWq5vAjHzMeTFD6/b9T4f/Pau8B+ohvBqndXeSb+RrD7aOH9p2LfchMPCpBFv8hKGHqde2i7/fTEyHlv+AD9NVs5pZ8UDEJU3GmWzoXW52YZ1CQWVF5vwmlzben5jEjhJkNg0AnRQk2w0Q91n9xZy1adLGv+05y5d7WeHaOxoD3r1jR7IkuG13GT7ZUcgcJ94kuTiDeXxLxQv679Hy3B111zdeo+eQEmcd+Yas/QUyniyPV5ExoMPA6YBUHTd7bO1xn1folGQjvHMi+Ad9iFRlHXJln6Qc3wCbIK9VoGpX1m/bUOv/VPtErhd5jR/4MUYyW5deNtgxQox2eeGPU9xY8FfjeCiHu58f8gqjNnn1OQplIwdn9pRaFn93Sz7wFacyzvmLACalyzNRCeeWhDFiLwKaSDvqIcxNYzKldyc49FAJqsGPX/ccC8hvKG6/QzCt014apKr40kX114BFq8m/SfukyHHYuXGP538VT5snH8HdBBqcotcuQmNN3vZXg/q/gZtL5SkSzP30ZVellKVxo/ZDJdnr1Slv5HNyV4Y63NGiWHRqSOsto8AtFqjmUYkVYgIvWGSZAahFBqLJJRLP/LsXLRk57xtd9aFZx/5wmN3rENQ8OshBltMHVPkdK91ua7VMcqhYAexLJvhcRa2f0r8u1bR1tDMWYHMEzUTIPgIgn/mHhomxjGyojeVwIm1FIce1ayJWxcn49oRQAXDW/Cuqy0n89pQMAsidRFv+AUiOFUEXhjLF+iIDqTCWsfAAAP0Wq+4UR0ytiZ+kd8tDdL7BxisCa8kjL7LTD4xXQ8D7dDm4MZwqVQXEkYWzkXJ7sBF8nCtaT3//IZoiuk8t5MT6+G/J1mqETESbByfH7banooco9DC9bms+qlLQ2Rv8xbxhPvjEAvy03lSXAcyAWAkzD3Mj0XcGhCFHWIk1/vTvT2mHuwhazB23AX+f26N6Hc1Jiu1fQCMsRlcRCm0LrrrJdnGcgiWYUJZHjZcZWKYidFoacH2KUP4fPrq9z2KREKPXbk/jbGlFC5l0+ufGhx/suz2/+0BYzweU/45/vj7K5URMTS2qRZT6wItaHMTsL2zo1pLovpM7yvHsCFPFCD7mYTQrh0T8vbUOCK10l/8QxCWqeUYNS2lZAhsrW0q/FGOKjHLT/zf5c/uPBlx5lufmQP9IVzU48q7Ly7eB7DTLsRwpuAB1BKCTYWrRafRBNjv5H61zAS2/8/6aatBLpzNlTGpZKR/D6CriRCAzhBI535kmS10dx0LRecO1AeHXQRRLXgZy3hE51SKQbdPudd212YC9/GzH3qXm9+7QK3ZqEiSJ4711YqwFxMLWYl03fhbEv/OW6XL+rTTZKFc2aRBBEl9TWxXMlV3Pqu8B1yL52pKIRbAQfNUaTMYaF2no40aT/f7BrpEu8lCJo9FiQSFRdTc9yT7sRrBdfVm94PCmdVCbOyoBxOLnjH4qPjygFoh17zxN88Z0EJVvnZR5SD/0H7XRYRxW064VA+rhtJlWYUbo7RrJHAATznzXA7sGI6PjIOpKGqjsI0s/G1ia0qq6petT1VRy8k5ubwJbpkOUwRyQpsiVW5oNBKZ0rME6qMWLVzgeSFxGA/A5yB35gjNFk3AoEiT52TYIDPdYQ2HR+xv7tjo+3Y4DUKUeY3dCTw27iDMZONfIAtffEqYEKQLavltBSLtKLqDM6YVabvQyVBD3ko5/CXZLJF7azeH4AKNVTC4uWmt/70wtuglpqBUMYKCMRNPR9wLNBuBsGx6Z0mhIS7lp26UsdZ1LpG0v5yGI8piZlEkEMJeFndMzOmn9LcvOE006nc9YSDJCtonWxvqCmPcwr0VTuVZFLCJ3O9tMl8/4RLaZuRp2+8FFNrxkfUkTLjBs6SjgEfzqP55SxcCqM9b67S9WOcZ73hT2KYkLTwakgcB75uYMFMyntXXui2nIArIf/J+tRfXKmxsFoyI+Ex3xEkmRNLcqfNQaFV1C3Jkophh/P85hM+JRnuNJcbM6dVfTeF/iAzA3wwood0yNzyDCz7I8XjkkxuQF+K2EDfSUJY7rvk8gNy1+BQdZPOWorS8V+8s2bvbzGZjkbkGAITe9EoHduEAEqC1jcgMovunrJCGHnGaGCtSgIgS+hUQnZI6P1ZUDZ5rsqF33H/AcVlSwOmKpcP8jXZC3+9tnRK0B/eOT73RfKLG5r3lKtGxAAYXQtIJG7qyJ/ibsAl43fFb2SNOlqO7QyVy+NX01hNOfQ1o1v3e3tTB4lFAU2IfBykk9ZQezNmCi6mvyNF0psiuQ8/PiQoempkwuXCgjksQaPsrpuy3d182rxBBRkbgeFw3Qc2aRC8YZw1svNyKeNw3tXVwsobI5gEnWciejGtAYy95HMw0b8C5fKzjxficPDagCl2xA3PTVKcAwC5EiWNAGrATWiCJWDHHL324TqjqRD0932SmpnOiTsORfxawLsynsYUiuL28fsF9q/ZZDLbICzG7yjj2FYn+3yF0dyz/sxEnobxs/QwElrx4/yYW6r0RX7/y18qTXMOLtmXMqT/+7sE6CyVyi3jw/5Ij1CvMOBzp98nKE2s0HQI1hBonEUBzb/jEYKh4Iqyl3EY/B4HTGEVlmWwxAYILorxPhXWbG6WPw1DLm71Dv12HdPtmSiAkxwFVlVzHUnnRCY5Qt53i0dGDdbnQJJ6Mn3rf/mnMnz5VuZL8cicH9mvtGKsPVv6Wr/G/fRjH7K5IdRM67AQFCEzczX+Co1fUvN4l9dfORtdD5+lNhEn5SiIINc9cQu7MXg8pJ6kYl3LRgq8jK0EJMpiuYRtAGhbzad16cWV+dQ8nJHcKDejCOAyjZWEjnx/0QrRVvSJiG/U5wGdtdYDhuZWmP9Wm6bJXldqIIn9kMjTw3ZQXFLvuHslVpmE8h57MG6LhVfz6rEqkMYYBI0MzioIKXhqG8I4h2FBXKzO/31WBgl8hR3CVE903gG9NXA/tqkfwqFusf34GxFS8bAEhqel/sdtAc8dZON0yfI+6s2yM/SiF7JMom0lc6D6QoqyhPgXuoeMEAjHdnf9jJ3Mbv8ItqyxsVZ1JBaFW0FI3lWV5hWPLRV9PreORm1C0sKWdjN+YQ/5rAQE+KDTMSzRGeubE1SOtRCcXuNFU+SRkkRILHJF3vXoKtdEGRDLR8/Es9abgXdsizVuOxgi4WNnEoFLGRK4vBMdn2bryYilAhD9G2XpYJCEQgMXpkaIx3hHdxjIEs3A5c95KtqmRCoJIDdWDo2qLEqG0dnudapTJeI+EWc1vCfd2dGK22+hBP9lugcuEQbezye3BzpnCA/nj08bGvBnAGsEvdn6o5maP+lNVgDDI2gdcbMmewcxE0UAJqeOJLyOOpraCLJZLs1QfA+D/CHdmFWc3I0Xat6T+t7znVOVbS+LVEHu5WcfCRh6kqAgwN6rBlLRjMX5qlZny5mlEHJuX7lvsVf8PDJvVeWsme47P53hTgQjAwoeuKoOu3V2SljVYoFw7gsC1caQL7/0rwKo9UJ74PkR1UltjBiH7hx7blbplLGt2r574LCNEtX8/R9pL2o0n42ssWemVVfqYgXekc/MUVp5JPYq4fziBj6390/9ukIpCA3ROQiSWtq7scyQyZk2/Q/AgawQ3iRfMhhUUcrk5UygKFQ2+8+cLzExG/80o3PKGUQgKosJy3sIK+rBiWfbHQqJSowPKoU7JhVJIAhwW2ELciz/XLUTQ3YYI+lmH+erZQih392MRkaZewGC5tNge+wkQCFBX3+jib6BG0N/lwgQHhOd40NeZoc3sSuKSB8NWzlAMYzwogd/2ryKKXeeg0iSTSoVCnnxDmXtpHOaC8lAi76EzpjVXDbFNmomkT2+FxzHbKspIMBMwAtN72E9beKKLkTDJCSCfPI4rWwGkfshnZKtmMn0/mWRcKekMT1G2Rhdd9eeAaL1nOJjZRDyOpSX6967rIegUdAAIVxF7t14r1CDsrXc3zkdJADT0ZlLkPl3VneMt/t5J3proiFBQBLypRbSJKHDdTluJsy7KVlfSA6HGYwcHQG/PjhUW2qEFjqfNvvNMMEoNx2P8dU3SxThjXNl6HyTcfQB7JSDti6vXBvd09SopcR5IByWIgDac0f3b/cqfPqlSiTD9Fjnd0BxV5h68OJAelZwkJJWiW/jOvomV8HbNY8IhSRQ85jPiT3vKBUbmR+TFn/y22doy3Kj5Bs5GJ2lleDQgHgSzu2OCLJeLDPEcSy7KCYS0OZxp4n5sq6md525Gkf9LcrJoYRNKCKbomTyZzSpQFQE/FDyjxFYU2hXsLWpfrPovijFrs8nDoWTiLD7wVeTSxddSD85/W/EPEL5AIitENADxO0ZcNtuhDJhy+m5zRlJ1pETE6yAIc4UD5MLntj3EQnm9jO8HmIOuEdoEyod+0t/NtiH2AjRO6eDNGlaE3BoEX+TR8ym8AkkY3i2Cg1dCNUEuVOltd/G6p66i+FOj0zqotAJ7esokvgttsNfryKqVJxI86y0nu7hcHVMZNBRF37Vkk2/xrybvYZnZMpvRNX9OFQhwYa9lewbElQRymnAJBllQaG6266CKGhQ6vhwQuPKK1jfZKLVpe7QxDU1e6tvifcv0e19guw+ueDfSsvtL1JLEr0VKPZk1PaTxkwj1OnnUktw1IE7hvXmK4R7BR1z2CPIRV8AWP1FB6J6x1YPIwBVsS/tBJhQWfW5yKXxGr4y1HmtKM25bhfYwNAOtI6mH27g6b8nxPWHm9sPXSdJrkNwjCx08Ro7+dWGcrgjYt0C9vnlXSOhmScAh9/8r/GJ1Jf/+R7KYuAamiE5SXZ4ZVIW7QrJXpmGhVHzb9DzwxCgpUzR0zCMgHL7KXSPYP0tqhD18AlQKNICXCr6n7eDIHone/qpFxZ3oeQlUInDZtd8xNBAhBI7VRIoDXgIcRIx738yS+QgkEdyiKgYxJXM35Mi9+Ah06b1dKijp1e5P264VJU2nLpEoN5mcOGoObsCJY+MrVzRqhTDJTBticLNAu0KMuMKfEl7DxvQpNZrUsulW8yW6SwwQCiWPQpHjFXVWnsC5HpHTaWF5l19nklP3tjSoVQBYHa0MaiRdwCzYIGdZF4efty6g7ovAyxmb+UHhe3Tzav924GUK9nXH38wpDlrI3pFtpPNaDo0aEGCpGMerQJrds3LYIcnGBDjcJ1RFZstzg8txeIKVRNAI3HIGlzvST/GkBsoES6eLkf12n7uSAp81GOACoOicg5iDUGH1Gj2o2byGUR03Yr2wozZ0mJbEaEFERTQPR6PMxoHF3z/gYcXU4qswFMBFvsDL7HlR+XYOxlIf9vnZUmYhs8wEWXcLIfFvGmkR7FQBD4EOD4IsuE6bA42i6KONqTqG3wQ8wv4YMD72Cr0bx6JTMOgJIEHlDUDtlfTrnAbYbXW+gnEx2AWex6sWDkCuCUddSKB0aIDeth4LZvnda/OsKhzv9tFsjLKBxXVvmImwgIgGuMjmQDV21aguFm9V3yeO4gVS8HsML6YeBBVkkv9XI0ZpR9RvcCNOM0Zu9e5JSt0n2lwD10WZvHlxWRtQe3Hm/HGvNSN3HPrwYXppWQ/0hqwB5hR63rtcfDu/Dqa2F6bPKw7SlsoOKvI/uwGEY3I7qK2qjvMogVdT7I8XchsQuFnViAs9cFiKsSslNzV6ehV9nFP7iIF7DDQmYRk1oasUpbN7DESRD78ufRJbJ5hR68J+lxn+VzqpJZfbl0QbrxsZCjhPmRWlAfVUUYpmqYAg2zm1ambZSdlMkm5n4JZ6on0aMBTDnWvxo7FMdoL4RwOuTmWo2GbxJbtu6Y095DYQL/Is7tXfuxgWaZT5Y2VA6CG6+KEH2sD+J/ZHtrAC2fAw2CftOwSy+vBa63nSEfPHm0Ow0Zeg3ld2TAwVC6dHa6/Z95AHxOqQRQej+rtv0QdO0Ov05Rapx0GPPGea4DEcTgmG6tq9R9DuBZ7IVBQgJy2tix73V8pGRkmHVM+U6UwSip36mycBEAYTzv/6VSqBQ5njT69ygyYNnERidcsAKBN0wJBK70ZfudTni9yhUQGXIBwjhsVn/ouv1fMHRUaJ6xEBCKTx/qN5g8V5wuBvhQ+rOCgGcRN6UGjuH21FjLh9gsnvA6fqoFdmeLI70rc/97vxp4w4anVX2v4cOp1jWdES2QYcsGKz/bYukwe/rL3DQFvijws4QKOlxJu2VX3WGFJrO+ejRPKWD99kobKNwduxtULzGjkkQgmhX3UokLjW7e0HFxU98i7i+1/zAuHd0jWkYkRQJuT8wdiJO9B4RZW7rkINQI0vRDfQ5CEtsUwOm4MSTEg5i0qoKficcKU7H0zHOsiiW+IQC7/Hl457UirsomyVjvLmgqYN7zxy71Fv5Ylo3ulZimFEk9k96sTRD9uOF4P8V5MUme9p55nIiq/ah5g+d3sqK9p1D+CYd54fEb26oJStwAoPP7QqFp3SOUlZxDkjCWE8xpQ3wbKMVFs+8F5Pn93oo2kGYrPM1RmShR/nGKRx/TzhMAoNjqrwtSlWrBYyOgvROjCZOtPJA16Mb0vOTI8mc7PRXdAAMbkxE8pYvmLi69ty/y0qHApTn/uZGHXRN6U4i8bWAMmgfrQPTLPbCTiI/BVrs256syrfdeDP/M8KopPg8DuI314RkAdPuLp7l3hbmjzXPR/iwLOLjIpRhVErn9e8LBb9hkmbXjnpDVF7sy+fzj47cRzZ6nZRVqJeYhl2BQWqI1N5IW1hmSDowHN3C7vebBugUFyvcPN3RYMvSaX14+zyzGctl16gxAczn9kmUs3kZx0Bt2K96D+Wu3vUGTUgPX/OBwi/e/mfm0MODVdJcpvPJD/4RpDqHAg0GppvsRJqdXm5xdGLGZldRmtZPwfqkH7AHWJOyMDWHxAG8MNhIa2CoiUAmchHS7h0haClhjUchpzjsX0B35YXWviXnlkysfLoZcgdE4mUjXSgln3D1BW6+pRbU/jDUGV6fC6t/06dW/Dh+7xZTHym7sWcLItkBbK9rgBe5HtqNMw6Gu2XNwM+Ess6NWxFH0GTBhLMLWYltpvU0oQot6S+hv3kQjevD5VIfkVi8Jl8AxWR/jNW4SHGonoxbMeTFrc5bgcHPUUyr/LLxmMvnWwolPAwbfZqzEGEy/F9yQiPHR1+ZBFuFMIKGGfh4+evDqBvyiiblcNwqJa+cBpyYQ6XCx2lAzgutBjf1Ohxg28s2k+PCshzdDmV1KR+x6WkZBkoQFmPfYZZA9ZBG2e6d8CDEo+HsFNZV5c0wzUbvNshA8S7NyhHN7VjmCGn7HJiAOlrWH4bG+RSNM+O4wVpexPT4ruUsQCgMX/elCOid0vcLAz5kwmCe4LqI8YsaktWDJ8+lt/pB7ETdiyvOW1ttgEUkaGG+azs1kMxmsR2VpbgIwNHJpJb5kT4JrdsMe98Cs+E1aduRoLtUL04isUpSM+pdj3DGhcYDhuGrnrNk1rlcqLeyOc/VdGTHGi4pvR9NHUoqvsj89yWYVnqFdQRk0oarAJyyg/GmlSirA59IMSV9INvPH2AagjE7INWDNNIoi8SA7/HsEg4xoVx4EjWds+CiwJvroh/W9JowV/KUkZi/VyWGvY/nyBmG9WJenYjB1zKMqaqhryKS9D7HUqTrtrIVfYHFJMNp3osF0mWWiPQy2W9ozDRXw1jWQxHF+FVBo+wjZVagAeTuJhfQqMLlEeYvsgNCs6WlFxYmDRPIoJe1tL4ycg0/uREGBDlUx43YgzBdCvXlskC0e56JddDXZI/yiwcQ8FLyoyBVYSHGSt0XMjQKAO2pnfYDeBdLvdJ9cDraF1rl3HxIESfmz4LTgsweHvJL7/luPnDnk0PM8PMTfJNxeppBgim9+gfDyw/CnKKQiluCrofsK+hrMNJjNIlYb+h0k6iusC+GICA3bFyTxY9skXsZizDK+v8+DYm5d5wQRjMnx3L0vykLi71LAhWMB7pydg4UEbEUdc13zCpkTdQnItPUPEbGK4iZyfyWtMyllrT0VWd9jusgNXwMUJ3A8DV33ZNcdnRSe5oOmay9MRpSVjuGh1qA4LCc5vIS5VB1t3FxBZAXJdM5SoOWQqcndNQFULAqgO4no9OM0b/6HbA2UWytOqffQvTVxZaMohNwbr6/25oitM0KYNfL9WY4cT2KI77BY2pXtS1s9YZjg5VIFXbPuOXyWLPPr+4n84FeHqWHWZvC5/CoMXNyPVfoFnmeUYU03ewsil+lsYlfrnsgMHlIUJcg6ezx1mdcyigpckpfs937wB2+SCpagJoINP/ZPpr6SkRE5iRheqAR/GeC69uxtgrUe3HvuJxG0cnXfGji+B7khJAtGlfQXGs4/i3vYamtO2i4KIsEnxh2E8kaU4xBDyAjnWWrWYKZ7KrmZEyJ0wQb5l4XPOaDUrz5Lpun4fWHNZUt8aaYrtsY852x+VWv3sn4O6MGLrlhXVV91s55UVNkPT32Ibkx/KWCXZgfrLuNrE7t0hWiiXWGqKxgHlIvfAqQi7/o78R1HrNTtMj6QD2B0JM5O24ZJK33SW2fbgo29y7wIT91/MX8wcFuXGlWXn7PHcEQHee+VeB8zn0+1lWbQotAfT+I4Z3bCkdosKUYG0YtBAiKvZNCW5zO1+F07EM5sVP543i2c7f0wjq30Z8svLxutmL1t4fnDp2lK3D7j9mjeZZ+01gBuhn9qw6A6PYyPDu1YNvToEMsr4pqCg7tPb4dSq54uCJpbfq4pqwfI9Y7UVNr8v9ABOcR9qOnFlnaW8FKir3xShzQQJbyUkVvuqeympB7krUWWabd+1t5fRrbKlN5eUFTi3PCgHzZFVO7o2CCRRBMwc96FWukcQiyc9GShpSpwhbU902Qmq3z+WiiNYiD5NLZXIHzvzHet8n99a4rCwNTK1aRznSGGV3FA2gJGWYa9au8z+7w6a+l5ysm87/kBwGDnUkv+40DiJAygccrfH3qj73rhKjZiCTC/7BIbixqno3fj74AZn5RigS/YskBbWVl0pQJ+hvgHllqXYo7LvMf7YcDrO8Csv8xuGrSTxL6g/w7F//Sfh6L7GjJqkewRKDG464VzCzVy5WLa6N0CXp9Ri2gbEhVxxEA2AMGgUk1neiN3UQbZytm5ZjMwFhkxU5Nd3nYpHSbsdsuqL188L5Oev2AO/Gt3WX9idnOspwLNVXwLcHpHql7JYPaFCA1VrXKKQzSicffeZpNF0b7NReKIh5j2PKURqpyvgbWS+VT737uaP5JnR27igUl7i6U8tR0wZBWI8cYK8I2+TTa9KsI+U6xP42LzFe/qLYVchZa/kyBizGv+qbfpINAsSbDGR11DKzwuz6ua5blZbGDE5xNn5am8FI8b3Z12SwGadLwoKIXMCRdjtZ2c2ES/XV2q4f+k5puC41E1By8iK3Bi13fx60oOhvj0IMKAz0fB4dcLXi1l2Iu4aAu7pdzkFgxFtsq+2Ek4S4kUrIpGy0win7eA71l8OpuWMi2b9+a+M53C57Jg7DuoKTEB+YAiif6ZubhDtuvhV7MUpFePbwodBgbTiF20oGLI3Y+/7/WJs0+TvBtoGRGOKHdKMzIFdlkwokEIg3N1LY7HmeOVoh1ROFtBWUMFB1ynyVXr5htx6yYTaSTdEZqZgxv+YHXeL5wzX2WQdcqLeYeTVvgPBKaIBZDfMwWDj3cxS2lOk/0Ezt46sbMxjelYN1F7Y8QF7ClFmRdoWlaaqOS8s5tHkBfCOFNfc1lNzGJI/SE2++plZhCx+ysfQu1aJoAxyy7TJLPCNqLfiTCUM+Ldl2pBKor4ipfsfr0PeMMMuvsRGuyInRwUMDHAlPpolPbQQGqJaeAktWWtn9X1eJ/AhsIgX/E0jyW+Ug9vPYIs0MlErFS5QavDaYZOT/ZKsF5HMxI7zLI98w3DlD8q1HXmR0K0DD8v87Dd1n2eSL3Y9FpsgplmiCKPEVbc3P53NrUD/fAzjJzx94hAzw3+6E1EDKGfF/pAf30JE2iqvLnn7R7Yd4fOjDZJ98OqxxixVrk/KALO8P88bU/nOxef4JwAaUQ1bvdH+1dwH9r84Z/s30XUmfpd8TAXnuriXG2ie06LhXkH4HL9oFAvB9xaSGlFqZg2ZOxZfzd5PJAbmrybMPTbpJqtSCMYSSxgGdi4sZ40dAf075z4E0RDps1HBgrYU7QM4OGKwXUeL/WxOLpTg+m7Tk6wDW9S59dUpN7WWwaDvKEbcMs9bjNVkVfCObfIFIZPhXHi5ZbsqcZpn/Gv3F3geRoPKDSwZ2gw7dIzoae6pxKYGI9o6AZODezK8OqGKqmRBqUzr7LS1VCPu9hry1yw51pFL1QPcbQumFYNkzqEB6i8xgusmMq3PQEng/H6cnDPiXbzA5ed8z6mcud0oF7oDGp9Ym2Mea74enFhVAzZkRPRjwVhrOpXKHPh8o4njDFoHlRVAeM58mPbPBckpQvYsovdvfS5C7SwJbkxIJ9TVHtct4cwRe+k3RzIdvhWPGf2UGZELfYOE5baq1eHbvuEFrEo7G2KG1D3Ygj0GIouck7LUddZAwo81r26qy6Txm239DsLVmhC5wWjRDTixOI4JOZW0elVSXO6uyEzsb/hOb4WNXmo+xi6Q+lk6/YwqSETFz2xtm/E/pp/fTFDraLn/qOloMqmG8x4cabn0vMlUeq10SiTJ23A0JFMU693Q4CcIOEt/z0tOo42a7LspgDRH6ygrOqVwc1Mb6zjwt541NH8izPSL1kbik2k4IiIzl2M7RcOWkxscv5f368PUjdVSmHg/ktOu6Kl7ZEsdaOH0VhyFuyrIwzJWTSwwmEKPcx5hS1TLLi1NU+19RqpffurrcsmzwP1BzUuI/vDFscc+AWY8VOAfirFEzt1EIcIqdCCCwDN3/VKnIpxoUxvY5qm9Iosv/5tdYBsUN+clNYGId/JjCcBpLUqFB3+z1F22r9j6w3g2rrF+aaCGf6aQPeRkRBtzfN/6VXLmJuogZ1WvTymP114sYr8/ia/kndThANRpnHcq97XeldbJl0uDX7hgDv/jwYpy/V5eStmH54/H5qOzpBzYqcNsOuYvNKOtMsbQxS8UZgCKjja7JtfJ02ESco9sk+cXHoUn4sTQcatQTEywRL3wlchWt9Brd0o6IJHDF406B1oTvf93RDUnTAnZHRZmNwv/KcNdNIEpNjqhu1PwUr2ZDKmjyQr5JKXYFRHEOlKR10/9ejEXOj9b3IHSJCOlP1dvmqKo7G1ftHXi9ijySsFO28pNRIJwVJsenA+1zy7Yd2Y1KH2AMlauOYtmUNxISk1kAOzU2/wYkURfWBB2e4fJ2pZSy9AP5bjC8KU6SDL6tWYADn16ogb1iT8Z54UQaPRiocCNMTICt9+l0KMsN03qMDFNGJ2TEUhT3NNzfa3iWhvnbMjaob6mViinN/TXc86K92M1F+gujjmvxXCcVGKLf5CiCaa6QkfOAUzsNzrPFBTc4jhRNhTmHuBWKTvthLg/VbqeCCJnSmHMEgzSh8FIaivwfotemmYe4u2CRp9x0hFUnxYY8pnO/iW/v+qsg2jP1RC5y6XaHeo1CXT8dA68bO2dHHwJRab5zXXEp4vC6P7yOzbZPiuVEJXmjXhk2u/5irWCzbhacERTVzzaG48GysDYZHI9dXR+POQrPTLymcql5Ff0wuU1XrLaYvIm2qUHDfUNepFtem0itD5NAv7u3GLxQMSzBK24MPNjvYNYITfLkr5byHHczfMLRnjnDD7Y/o/ZwmyZNbM/YC/DxnFpFoteVf+6Acbg8lFWuTVDhCDgM9PfcViyWkYFkRnyi3mDSbIKDQrGTUeJ/df4eh1INlt/Byx1Z/9Zc1yuEZwr2mkv5dE2D1FcIqFjOM7MZcjY0CmoUh+WEZJ2pRdNMolqmXfWT1Zpaw6QEaO4e+zkahxtEbvNVaYU9XD8o6BNDG7HOSHeONpjrj8I/fPCi/vfUa/Pgc7gs7bEXl1ejCcehnJmoFK2y2j8GA2KsWyoyZ8eLzWSUuILbqf1aOtbe3p0jzEzusVdWMe8bBlpRNzOQn/biP452RFGbKgtOyMzI9uBU2S0bdnsuBeqrwUwsclf7zUWdvgJ5gf1P63oOtipLwrL0T4AjTXqoo5g6yxjuAIpY8soO7BGrYIj3s6DbDzUesuJmF7arJReXv6C9NTSpVsDnCpnFwI+hNFWW/ESA02eAId5mVVuMCuJeGlxe9JnoQa2xUrtt1HrVAvGQsRkYckUC8bgHHZiN8Mk6U7FWgCrdY9W8eyqtMRQ2Z2TCVsdV0s7npkAwM06kZProCIBCNWuVDCqIJkBk9lsABVUuWKtY+2XM/m9wteQRTXbNqm/gWyDF9JJt/WYxNi0foI62O8QMt+j/6kvg63e++ucfKMBgzk+8DKaBqfDLW6ikTVDHS8WcOgcHg7c0rAuEdQa+4XtLsc4vGR+h8hTDtdJtfA2m7Sing2lWcbUH9K15NFiRW+ZKnOu3PSHYdTVtkZiv9UjLsULeP1D5yChrmX0cg+bMdIappvUapGIrG+wqeOicpsZLLGHvl4ghpimXRY/qubJfFZMkPO10XO4QZ+9YMLnLT9LboqQEsW9rjpNIgSLxOc9Gxu61l1Xo9QX2sLLhzDMnouDBGrEMqk/nKpgf6N/UJVcUx0GYqtBK1uhc/1JDN9fjsxjFmkjVtVCw7Geas8kjbEGqr+2LlL/FcyiNS/nN4IMkhXr0R8qrDexWuFyUL68lx7qp7xXFZe/29V2W27jRxq0kMfkfykTLXA5H2tIPJqglLg4BwarvfYWFhNZFFmn5zEutFD/19Lr6YGgIE3k5yMSo5AqAabyjMKDhQJb5ATTA+DK/nACb6KXULg0pLVeWvmLaOcMzft46RaqVQAVCJ3SH35oaw4Tpwg4NbSV8hQDGFYuFQptZeqliEWIySFEhZmu9Uu1MtQ4dZxMLo45p1tBPBTqZqT01ibwaSKy/Nb3FYonc4bhNiThiY5G3/LfGCENi9/VJybc3emqEtFXqULJ6PDJZOYj/YhYFliABFvoR36TQAD1hzQlbh//vV/bD+K3JnmeNz/9AI7825TH8e7GzALUb64k8+zH2rEDp3jvzPS/+SL3MZkEJsOWHQyphUUZYe9Z+y2HKjSeKgIPZxdR/hvZbHO79uNh3G6XBeWoGctPllzvB5icI7YKFKUmIXCRfONCOUCE+M4SR8+D7L1ILBmYxFNJ7XrRqgZ5yWC7wxYTQdbBVhFJiHMLsQ/sCI/umU2HoLB9uIRhjCJFJcPb4EQHgYGQJbHF+VPoI1SYMIcMJTZC3pGLrKCj62xvZ8a4tf3MpcaY+yfjkqSU/JYMCM4ZPonbrgC+H/MmnToT6t5dIS0UCmxF6SfREayxCqjptMUp+r/KKuB400rzIdNA9maoGh52U9tT/PCC252YVeeDC6oyCRGxSs0pZcYpzMnOabE/34VhqL/CNvhC2XpRhtbv1IIeq1Z9/ZEa8ptXhF13yjdiz0AorrAQOp4xSftf8SPDUOt/4jIyLmisSm9GnIR0dTOpRHvbaBVA0Yq3xk2E0GmnL/dJ+Ybagg+mZ36MfwTrf7fmj7XjpioNpU8Qx9UERVXIAxWm17/cIUgNzF+5ZdqL+6iIOHZDMaEGroxDhzn4Z0DTPEHTsNyaNPg5P29JWYfVERoZBjQsH/FZ80Gn/cWWUo3i/4di6uS589h+oX+8d3/vxfzlw+JfV2GJNIhDzmZrWZFdIIUKkAX1F6Bk2yYALUoM0Fhi1UmYCHOneziZl7mq3q6kS5pjMLrD1Gnoc2udKxXoRgun2RXmxM2+cAG2DWYX+BmnYtgmozc2GORDrr41UlbHo4M3wRak6EEmb21MK0S4uUrzvsZkC0byVHVY97iWVaCI5YawwnGxJrTHWuV/OdSgCObaxyWRtVw4EM4+hvH3yZLujWXTxZuMHJWZyw2QxXp2ltiERF2pHen/dVpRAc3qzryVsu5BrNU4clz8KlstfJoz+mBVyD37FpfE6sktxkS+gJuh51Ts/M+ixVo5soJG73/73xxrIw8Fk+94Tv3hOdfrIWHvbRGthYTLUYD3GogiXMdp8F0zuMaCaJtARdTZ7nglnHIhXgtzw5nNHKxdLl8mJxYBTMZMiqU9uMQ5qWh420ik1qMsryjqqMYUOYH3CeR2cG/HgehvkX6iDL1TfPCX8ehco0JGKeSgpBFVmUSA1Xbxw1rLxZiy6wTq/9oC1oaYHRdjp1ZXpNwpu3KgcdRY1R9jUEsuY2rELGJxufia4UKwlqjTULcqBHHkFZ+PLJxYpuihk9x2VJZ0W0SPYl9Dab3fZ/G+maO/lKWv9zsWdsTh9PefwPJ3ewDfMZB2hd43HfJmydwL3jCk4qbXb6quBmBhmhISQwYvNG+bZFxkFnr4ZlHKgrJmJCdk8IkVwQ3ZeFxIyJKrWFOJjIEV9Qt7Bucs9N46fPiL5INYBhTyaqScqdBq+9CHc/fM5FMEBJT8CI0ySB6S30x5r4xJUUDJByPH5kujxJT3hnZXmLacSK5OqW9y9sgVxExAd0lJKVGEIUf8eLi8EWG04gfKPh9UrOF+zw6odweiVyZZUx8DtLTo0nzVK6WzwLUJZjDxPMDM5seW65xL9T93lzbcS1SC7we7NpcfWFib25Rs2cZlFm8Vrn5hshpWrsveFWRehydrEaE/ome/qbpIn8SV5DrURaEIjqYuk/xkdfPjZxizoqqWdaTS/FDFuOZ/FZ64vue0yRqJMCG3cTZ5KBVPKfYcphHVBLBjk5I658fxBDBWFH62uTHgPYKU0kGmSpBn6wgDPi0x3fZ5HHPJByK1/Kw7l4gROQl0szZTw7pRMsc0fxa/8/TkXAATbBsw+YBwiY3oTinEWggUnNKwx2aJiYTbC8eq0orxwnPe9wO2do7LqwZRqU+ByWTeb5+oBH6NCJ+EbAEMvQWusFSVrw/Z/rnoPKaUcVLObv9JT73poqnGQJm7NwEr1m4YijrsFCEGLAvQjIcMu38uaYc7HOPIhZrG9IB4Oxbmt18hgGJh2j4q+n7IgEJQrtML3Rj9kpadAbCZQG7sw+Pt78sbn6mx7SB0joVon+ZiWfn/5TPsuFLxcH81a5D7TaR91wtTTGdzTPvHaUvOlXPSdbitzGiMpPsxnaZfd2931TQ8RrA1jx29icBjog4p2KDyFECtSI3+6+jgqNsRHDv1YEM1A0v6fgAvUr3Ftgs1KzNOtx8+DYaZZGPcjtjQN/cJTWv1vpu8B6QqUkdj0lS4PlerGG8aZdeFxb6ZLZ23W+5ADsAY+rlwY1juVDfbUyAplb6eL+e/71BtZhK/FDdQ3P/IVbwK+fCdKT07rGR0qsC+XJRIULc/HytuUkrFDgpSgy2pLFcq5UX0pfk9fJul+og7teIBFM3m03tcOIpn0s5fk0hZ6ggKlxFVgRLR4umNaAImGAao7SbvgRI01K6FC1C7iaA5VnBrX3WuM5nrDWdGmA7IqbNVGW+32MEnmfiFKIikdX1toxF/5Ewn3qtLxnFzW6QyHYcKYm0KDzlCLJdtvFhvQC0ACDYxN3z8gYaxuKOVTm1cy2e5vbumpGg5bwIfe9toMY3vr50D5Wv8A04Up57HPUiV2qzHm21+gL741LX2BXmhz0/pOZejcshEosuvJ4uV5pvd+lN9HUq1mICiQwQmf1MRoFK5ZeMy1HUah94rfnMqFlF/lCLdh1kHl6zdKa1BRKpEOtH7lS5a9wRs6Gh85QlLAMCq1/LnaS9oWHesVxNmJUZrth3W47ylxYL3zz9TXJrZYVsgPQh6bgGJnNwDRPu3AGS8lIXYiX7Kxqz5kgEbifHXkgHZmHHtcgLasl6mmlJAaFJj6uNGstIUw/MvFwUrUdrI4pAdSmzw8wK6l2CC5qxM0mdIjTfGcF4F25nm/BKz7j8t7t/SkM9PxxZGs2g02+4hvH4HiYGnz9SjX5r+NzKFcRw6EhlHYUODyLfARSpMgBblr0IKCJWdsc4iZM1TktnUmUZeAyz4FgUxp5KoSdrmqqOjinMVuFOQsvhpQHX8HgqsHbIAHtzNMk8bGI8+vphv2JS1WVOpavNQVXYIabZgYl237hGSdR7T26RJcdyKUfgMeW+wkpZH5EjpZ0SRp6s1i5ZYlpHI85ivD4SjOHP6sUKVmB4LLybOiWDf6dt4YHvMH3wF3YV3Q03pXryJLfbhmZS6dvAft1l4FS6xwzbWqY0vppJ0VThNUarif5X8snBh+S6Tcz4zEDa7ZmC/YgGKRvSxW/bPOZbCmWRQe/XHNdThHzSh/oGO3P6XrZW437EWJXOEDtJjIVVT99pXec1EGGKEUKb5nmAN7f0v3ZFIvsQ2b+J8peFzZpI0L6vX72EL2JYkZkfKdKsBsse/g/jlHTYfzzzldxchx/1LG/RcLfWx4MlazzB7KHf018lu6jvLRzXmxq1oF/UaZKnd858JbFeKYjCK8ZO95VU4/ZRL8AMK+2vyv64SeIoPG4SJ08HjOITVju61tmEy5aYDQRy1OGXF1E95l++zju7x9GHLNQFLEaWS1YqJbUL98yHxRKXFiEXXAc7ep3zzzY4MjKbQ4XzcMi8n8E2F0PiTZNsSR/B2aJ8Oi50oA2cIm9R3kSULEm/e2H6tE9pp48tiINrBmrjpsanTkF83NACyFBjxkDKjLex8IMVVdo5wBCY3UgplOI0Ib2BokjShS9FVKGsIwZsLGada1Te3zjDo/BcBI1YadHxW+SSic39AdmQsBwrWbW1BELEnzp2WFJKA3rqe14G7K5+Nb2Z4As61xe7vS0sVpzcr5Wtw/O9VUHRXif/meRuahVlOLWaRIb4+BHwf2sPuQqgeYRRgBcRu4CVYSxH5GkcOma4n0k4Uw29XWqPifgr/ic3gaJeBye2l2dnNVzB9d/wlZb9qlvcE4Ilxjf5O3Od4YeJ3lxiN5nOpwWopQ7sz72nPdx/g2M906qpHnd7sgqR8qkUDe1WXtVSpTUcEAiV4x5RYkkz585uyZNNKIFlyPzkhZ91aZL+LbKOf9XlwNtNIIn98eSNIKQXBaUqKVu8Iof/oOLP0zu80N/AnpZ2zps3tVzppqJ1TyN7Z3qRwUcgbrsrAPTNo1TjSO/44jLc7S5gfajIV8ASDRyfgTxhK4c2Tiq0sEmccsJDz6+RVb+Q7GpXoyTCE86bz1w1HCxPx21RvanSlwGMz4+PPgEbwvTlwIfYEj9VChqR08NiiMEJwu/mix2RGS2DS3wu72tb0acdHWZabaFvBb2jW/TcLH3on4hoPqlg8vqMIYmKXTqMpTcXQRnweO5kfyOEoferRqki+pIdSFxdaI9dwezFfPhfzFiWMQDwPRpaDw/yStZdKFjC2agsN/C37+g6M6vbqJf52i2jRah3VChYHUT8UZZ6g0aUDODmt/hxPhxn9DXfTpx1hv7PDDeUaqJOJv7DkUkVFJgq2/wpdxM+Z8LoENFczDPGc9tAueUTLWaVZBYiiyj1nZ2Av5/4KtFaPMsZcoMMysw5PSAqpb5VRacIutkFQXvId886A6fUjekszmCUbXah2xhrzQCThXTJixOlq1UOloiWIqDpjkFpL+ZU2fsfaElMAz1Z/9BGUr3OVry9dPOStWBFAfaqRsD7S2a75qWztJdsmfk6qWrKrAxpFv8nsbefxCJxzPtVUPpb8deZO9vVOQN/LoexhpC6+GbbRjuIgR4DBFbxiXKShw868H9dHzWRl6LqMruNf2OKSdEClrvD7gF1o91PFzM4Hn0lLNV588GsnEUuobUcD5pfWz3W1IXd9e3IsYA9XvgKGAFg0Lr57/cAgjr7KDzeomMbZTkTZr5Ycdylmar/1RwAHJ+wKPCY+RzWndjKxH+zy9DKCyVB30cVER2A5BqjxKXtg+VI4yiPUMQzNhK9Clx3yuOIC0jh7t6TWZtmtdyGrnbO39Vl1v9YSofvmtkAFCOKqhPNFO0dPhR7RRDvTDxUdVRfB2HppFd1/uvNUqFsS/NjPcJnrbHbl+lJ+q7gNwrCpZe6WZDICkLdl25hkGIYmsX2GKGkjlny3OJbqxD7Svcw1NhWw6JHexNyifhXbYREV1WEctYEeMbqN9ArLuaDpOAJm+F7wA5oL4z58WhMoGf0hdCzrglxOzEUTWJSrX9E+y9Dsqi76lOMOf9q9VK9BwDKIJJAAMgOcW79cYjPT5JXKvDMr+s98MfHR7x1BjdqEehjtiKPqtz6xLONNXXzcEkgYXKHQz/uJmzriCkkImsuMGzrBtyJaE57+voIlxRJmi0uq/tHobCAAHd96Vpi8KE9pfCYLhn1HuW08gVKxfqPBlAHJCp4hEPSQvF1O56Uj1qiheA5K2yOIf3P9lqrM4aaoljKoT162G3eLTPd3aJxMJhZS2iJCfP7gLqqNwL7T+0fJoarrYtWKeipjj309j6hIFkP1N5J5WW/3b9PWcGuxZJ2gCfs9f1FXV/6yIgg27ncUmo5IaV7bcbojY5c3CpBODPEwChTR06ofeN/93EjYsHFTD2ugWLcNjtGLGmSl+fgSc0g6mnmxMaUkAYOURKI1mD2loLC3RNOzRL8gxItGl4824h1zgKmUz5HoeLSABd11Z7K/rkm55DYShCyw823u0REChUq+lws7wHEhlC0iCneUSLmwLyWvOCIITfilD2KLVID6UX97OPMPwujlbTud92RRGvZFGnNWDf41ymUiXAmUvzG5ZqJomqfsBUe+FJ9GtDvolYMcXYf836MTwlnylzsFczGwvh0LUWns68RtM2OFvNM/cnUFki0q2S1YYQ9XWuGV0jRREugzYcSXcfPOoASBEhIweKjsGyIkFbIsueSchtATRKINX9pNlMOHTVZHcouhstKOsPhKb5bb0vncj8ol7fC2zZYlQ8nZLraJUIqpLWBr1Zlb+ixsEvCgHnCX/qWMXZ2YVlZTXdsxFbU6Dvt44X4997Tkhir1HLf2TcglrQrWapNNFdvoN1ctfndfXgNhJmBY9e3h+EWr2SuyyqJ5kTQfZAOa7Z8kG9PlYbWDfIb6L+T1EFQbJziNXFGzBmsaOxYU2+KI/NyqtK3U1ArswUhJzRwBu7utu7WNtfXBv7n/ab3bFT7RZDL1l5LLDY4Z8d9joAJNOvoZ+RbOZJcomO6wf7zfb/foWFEEmMx23sVEvua2yivvTmdTkt3YkGqB1+iNTcpD7ZUqXy4hI3h0SRGKcpyuFmOrEmi6FoYH37Rl2xfmaF0Rjp4om1poLEaqrIAnTHVMkTUHZETbc3F1VJP8CilKENwIjmUa+yprottBYlPLr6VDJIC1S/WOVxjpIIF0794rn5TXKdPxpSCKWN2Wburwp3R9dbmdTcbHUAmx4x5R0Stt9sUjs+5/iKma6lUrmM5ChfpDOE477FRTcHcn7hldzQANxkH3zlF3syGPu6sUIXfveYhbTTx5cCvEyyfhIkUEBZLUoiB4HuxcYoa84ld+oOKwyZJWjEtrZCNbviHIdID9XlI77ntbWcgqDA6jK8LhScpiZTZnFpICQc0LqUIX4+HxSFpYUlYN+9y2WlMHL6AaxV4Pkkoop3xveGrT726Lnf2Y0Ktaft1E1muQCc36FhFOVUJVuvBBC15TJ6vuP3lIwr+toMj+iPp3lTUUVmb4CabJwNzQ16o0BOmgI7vmP/DFVojjMqfF8sRkjrNRorbx4mD7pjyAilN0fgU96csiJqUR/+3T6u+bUfXrOiUMUTvgXzWQTWfs+T6jqoRJlV7gs+netH6sUA7URogzdcEz2f+6kDBjSWwZMfuejwbeQRmuJUpWJ1lN3qhtlDBEzxuj7A5ITPVqAIgHs0dCe/Mcf9yJVgTh/sEjCdnPPiz+JxHRAIlV9pYpc1jhCjsPWyHac9nkYOlhjC0P9Im4RflHZHKLnDLkYeOS5IQu+T+ONf+vHiCJffK7iRsPVL22Mqdop/sYlxIXFeZaJH9qVRGDM/SBoBXtRWzZ4Bdo5Szes81hKKlDDd7RJv4r1tptqq9CijLuO729UQE80JocARPzQktLsiL0s2xkCDJbq7Rs+p/6PuzgxI1Uo/ZiF4cIHiYO8UislKiGtV557v5bsKlR6WkElB7WqJcw1NrKc++aM2tSKU5QOv4MMexq0j9mHQhT+lkND9QGxCBVNleteteAvAw4grAzYln9bHIAAzV7En4a6/nPaKO0HwJ5ey/IU6o4LjCYje9W70AI/DkapTPNGehsIwGX5zbqHFRhMJCUmQAVhldVHbi8JN3a69CsRfTmaW3PPeKrzjfYdJI+CdOev/Mi/xeW+KALx+PFG0epyYW0XJElGgBqVpl/iETzcBD41COcpn8DMOL5muPqPvmBjBwzcYHJ7YSCrEESJQHTypMK0zVkJsIKObj0x7NO9X5zkuhjP4odqAKIYWHs3CIgFZYvW+341rQuk3VekiJnL8vGlHMjhNUUeofsRi8xJcOQb1vofZ2rdHjtUe4+gAy+v+f0oiLbw3i9q+7UPidTmiqVdUpadIcB6/pj6JaXwiwUqTTFY8qJUsJy1wUtPPjYa5/xYtZPbJM/dhufcGa2gAS4iXn0+ui4L6m2AB84NE6KPNCtgYeDqZCeRqgYX7/Dm7ow8bV1AGay7k4j7nnDB9ejVFSLgdjwAQ4lxYffQOMui6GH6zlGORENutd5enzXaGFbL10ouBZXx5C/6oa+bCh8msCaQ38z1aqLeoY2rOmW4IdAYOu0tweiDzRkMBIVXYZuleZU3gbkwgRgI3dSsLlSVvHTAcPvz+B2mw987qBJbmTJghv3D3pm5KnHZiyHu3y8gnSf61d4FYwV/KamHrPyVY+9Q2zxRucsFxHWgguGs5ehfednrep6XG80NdZM29W2n4SKwDt2PMaFv0QWIdzEMxdM/ibX2c07JvzdE3OzXU6Pcj8RNXihV4PMWVtoON6NhJYvvIHwdTD5sqprOPdQKAJ2OGsNyPyeSCJSm+EWqi1nQt0XhCJUJf5YbWKoYhpEieEPb/yLGq97iEtrrjrnLGz7LxFdqkV0iX5GQaYS+3uVx4rRfvEKsopqtv2B9p8dxiNOWFEdKiBRB8e0OVpCalH7akDb1rMzGNNIcLIdjb7REOo7ZR7GUAWJFpAIDS9W8j5WuRJ+ia8glEYb+/mprjPzylJ1WC+wpX4kwGP3XC0pu2UrsOBsT6WEzimZ494ivZSX5PXQiuqtMMy2ZVxr0EZpRPSIbxjHc6qfwQ23e+kSgCexdOj11qlj8X9SvBzE4JrfFnoD6y6sePYp4ChQfaIy0AUaXCD96DByuJL8NyckX/BWT7VPEMTbX/eIq0OzZpRVnLSDqPEaIT0DPOGM+145yeR5wmqJwkS1LsgXzzcypLZDn6u00WKzZP7UdGvREFqhFMQL0YIAo2mzo8W357Ekb/Qdb+WcEEPoIRP0x6IolbKUCoM+cKoMoKsSdZX4s6A7Z2XqxMEB1+49ZbHxLo1NscSd/BFLQ5Y9vRHsUgEdl0PETMuZobanrlc8HZzNd5B0Xer32/K93pF71rxuYKGomk3QeLCbUgtzTtu6au+ik4MSp14gD81ma3xP4oe2mRq0sa6tYkrHPO3wqb658ZcXhrNYbfzqFieAVAvck4Y8Qa/cWo8aLtn8RlC+SY1e86WJsonQW4T07f7e3KkrlS08RfnJo/ZcrLSE0/+kfrtk6R5yWRfD5Bb82kOiyon+YSNb4jD822aH+NtZvVNrXkO0egd0nqIAbPkddkBBIR6PMn+KNkA9cDEGW4+TiYQIY/6oAp+otBzCNT5ZhuFCZP3oRDN/YWakigGOYykFw0ficgFyQeGbE63/L1FZQhXPBVyviHNBpRG2RZTdKM41Ewud/n5+fKYBVXr1bvPXEJY62k1h2yHVSHh/5fZtuMv9auDdFZaqaOFJnV13spKJ4v+B8yg1TiBZLZtWiIP6vdBcjaJPVK0/m1knIPjPIGq2uoezPkQCdFCmGFyTXM0A6JkL5bNUWSZwvdkC3FaMR8UO76AjymYV3/x1pCCdnTJhhdgdR3nY6FeOnHILqepXPDcZjATx02hkeHOkPmrW/A2DmUMxKiutXJdN692CKPKJRNOp8Air85CLfDXVkV6Kuntdf+mf9QRMdkgPSMmQlwMr7YuWjcgWrnbqrxpPmgT5x7cspv+CaF3k2lMGN2XAs/8QnM1QNXmIXM3lROgvF5H/+k5ZEghOn2m0mtSaQkUJZUxlyCvXY8VIRzWLSndzuCw75ffiZHh4aDEoUa482VN/VEcnme5E088TNGRTUhsRCObGn+FWebOgPoAhCR9Ayp/1QOMO77uwtQRuzCDxKTZfRhH0jUi8TLVfUwm801pGt7/Ej13I6uxsPPWP8xIznF10inhv0vTS32nMs4K0uSBVkVulMwHkBJ8jjG7hW9SuxqS020/rq2HlZSwczZBpkT4DBm7bORTgRyL+dCBm5I2zkWaV24C8j/+1szfwT/xKBcr0u/Ccp6w7iZfJPWYuZttRNqrt79yzydY+cr/owVHy5gcq9r/GunZ9cABxPNVGeBhX+2Mip5TS8tsBlxTPR0F3qeuV5xVL+g/Aee6QEH9VXvl+dETU0Q+QNVZo9Rtmkml2suzumKVte8NT8ynZ4OKNkrPJM5br1H/3FdT44byr3IqDvK+aL618yNtMp5cDqxlBq9rEjYd3C70rREpcwk1R9v7Co9fuKL2af6Qthc8jb61RCWajaaFNg7iLzC2Yq57t0tAetyjedelVrn1VbiQvTV0pc2UOyexsAuutyLnsyZI6apTgMUnP1xxu21//vPt27XGc4FraAV/VIYzVhUO2PMFNzlp61kc/JG4DP3CxUvO5cbQNYxwivoH25qPOzBckIwRboxFvcsIgEoE4zKHlukQZIA66nL4aIIkFZ+z4r30ShhNXOWrarm9bBMk663bXlNQG7hzpi81Ag3KC75aiUNqHb7aZsNnd9furBAxZ4RiC7p7uZsvs3eNIajurY0zfsVj+YqJPVITqbdYAfe654tWQdiLfh9W3LS7czG7NsHmMq3/Pe6e/bu2F0TMJUrOs588GlI63mlFsbc/3p6uEbjLG9z7gRY9EO49FlLswsSFfrWs4TLKr2TgGRgxM+k+ZxacdWX3Hop8RgENtSD58sbqYRJsVswcwxGX0vUcTFlUD9jzF85tiXNSmDmH60aXAhGtPtReNWoelaTKADKZaYtgjvo9VlhEIGSpV49mT22H5TS9KHGCnN/DMIXWalovDZ72OgVnPnDOuk7ER9rOYCtV7kxzKL0epx4C9/x/7cpcGSjy0LE/hSiQc/SZy5oPWx546YsfN8bcJ4GIhlEUytSFRUvhCgHevqUSXFBWlL7cNUWFov2ALQZHVbSsh62qZC+VEQ7SIhP+7ruhncAHhaEOBNWkGmToAdwBiMuX6nVKWCs34PTVWcEbcAvnTGI9XhV2UPPS/gqn6Lm57jPmxiaAMR8GEislrv+CzbqtXtYSsclhuSyyptzdqzF5/GpNQ6LoTzdUkm5APruUcnvE9JPS/PFKPlaSciNMlTxQGYx92i701Vt8/iBKHvjjjDqQI3RSg2yG1PNkXT+Jcqyms+wPOV9SGZG7DrmJtE0tnc0OOhuv6J4Hh1wm0uTOyM0cjYUvvMXllADVdeRoGNFcppe4bAC9xxmSS/tU/G8MCPxwGITGFOtuE9KrcwxvFVKkj+HTWQCL5wz/CkyRl2obU/JkMOEsPe/1M7wkwGU6w5SSST+npvmDPRMK+Ixb8t4P0CjsXYATsghI8jsxZtCmNqSKONa63kSHqE9v5h2B03OqUmLjmit3hZzRITJ8kqdo61ed1nvCSP85Xb6BJgaDsgkFewX8CJv4zKDAaEHhwTf4SgXm1IQi7mVm60WGK4FhcU1QKXCSFbg4oTQ0ci9virC8xmO3UYbyILM9MwbphlWht4L3MMGde7lYCCdBaA7ySNGZfZUUoHQzFl03+RZ0D7hPuWUXJR0pI7SsOiqN9b8bUxm2yvYg01x+hbLHhti8leAORaB8omLDFqgeoBZ55VCMU4cG0eT0J6jmKOO7E1M/QBMMV+HTDy9E7npB57Ih5ZWfBWpRd0kyWUaK4uvdcDOweIFEDWmtDK9AzwWot1VZ/mvMGMPJIsLBIbvsneXH4vd6BQyY/ku4924CznPn4tRqcaX4d+M+mcxE4g3wpychYAu8B+a72nfmupBU5AdyuPJfESYk1apd5p8cjyr3rFPctay1uylTUG9bIpQfoE399HcwS/ptpzMyi3jsIw8U8mfi/kK7FcwJAlgKoEQ+1XQjEIvFsxddi/8P/SvR9GjVJiPryKdn3VcvGIugqUfNQ9pt3mCIOgHkPPHu/Rz9Wz+7JqnccSROkqSsvZo6y6v4jhkbNLte7ZkDwBkLevn6F5M+fyP/H4HE7IE4ORnqitxxmYfO+2+FPKCPvxa5qxxk5jL+xadSlaaWiLEGGwDMgPSRNhnPhZsPEJdxsHlEv3yk/qs05gCegZxL7F/BInQ6+UY7gjjPChEaOHtOjZtTeP13lA77/xpqU94OrT90eedr9aE3fC8MEnerLJLvLfCY1JHBl0t5Ax7+W4uqJK0hkkpd3LvIvt6t+r+Ccjkp+oCBPLqqci3Jyj8EBWjVGkoobVoWi8g5nIM9333gq1lZYMpQbec3uvOHk1sErkYZsGWnf8Et2dyCV3/DowEZPJ5M58B+skA0PZ91qo0Pfc1vZxIEEYut1q0YCzTn5av7UwvG6F718UDS6SiZ/e7B5ji5GSvjIU0L+V+vzmM482UTkKS6lc6ysOOsFaYaj4gxAopHt85jxUAdUBsfOgzwrpwZ+FXJuiXdNnWy5GD698CcDzImeVpXpk8W1WKL1gCF54+pM1rAW+/aPCtqGBklIzw8DYtGQiSsA5crk8NJCG1LeBwDqywnKxOrDbjpU9tSHV5Jl9RyMsXhas8/HvW/b31x4jhdA/sdVX3SEKNIhizHOxW0ZRtbJ+H/UGMFMCaR4yq8In9JPdgnWixFiFxwoSavQt7tuMF6QBXEkje8J9izDUTHZNdDev0VWunyfBxEUBrzhylwqUDd58/MYQwGAYGm1wo6sd0rP50oVA8NYbFxKSIm847kudCVZuXqk+a1kvTx4a6TBxnwLv+GyuZmeNRf/nNiZRxwUQoCGeToFLZBYxYBR7UG/jhwIoX9a0L5gUlbN1ZBwMsxJpSyp9b8wRD3K7XLR3ViPhHpirVd6UUq3IjgyaJWYp0Hn2dloIJv/vWWZrUcO3DaC0Rns2x/5U/tCjL40F6043kKD7JIoQyluLohAUSUS8sFOzxx863l0vmXvfVqkew9VvnzSNnKIMD/ouA29LPwKsRoLHpItBXvxkBkbAdSzsGTyCLii0TIeu9CtcWICpBIUth7nXw2MX/T4JbfJpQN6hkEuC/nTfMZAk8XyAE85M+DF3i3Bw3M7rLqSbJYJMrWzjxk13pEnb+jGZ1gcgyd0Cmxw0O6rAL9tNqBUmZrnY5n0I9P3dcAzw1jVR+f+OhqUPVLwNZKt5n8OMu875ieSoPS4DCXmxpnPxVJRYJHG2z1+BBvtvE4PP4vPtsIEhUdj0sqcG+1+PUH63PX0ZDuBjN2xAtLAHQJQ2BiwmcktuFNGIicwCFS8yEaU3rXawGkqkqvs407WAPwGgmFxWE7kTb54OoMFRQpeVuh8srJZQTDJywt6L71VQkYAzLi6RIv9rIKJu0D+ZtHkhkL3EVsUTPZPW0piMjdc/zJD0vL8ihqQRPF4x1ScSRqsKa8a6u3FHpfPZ2DcvZyFbwDJsriA7ud+809TGddSYklHVPtfltrvhPlcVCE1vF98/kFpFzWdZc+31wPEuwiL7F5q9yNwmRK7AKRWBxI2avh6/B2/d5ne2vNH9Uzc6ypLVH6b/QfPIcfuQ8YK8Q+6W1nyJrMsgpgL/WIto62vV781Hw6pYTwUrX7mmH0rideAQcvQ0b7OX5xg2bn5UlyilNXwyJtv5llSgEdF8rV+VojFa/YhjlsV+dCnSQTn1Ge2el62F49v/mWiS8rzUa8VSe47pYajpuqnAmT9YjVkMKO/697HKlUBsz1bO98A7rbkJ5SVAAt40xPSw++KI0/joCLQgYmqa1DCGYW8pig42HzctOISLqrTflm2JYsP2f+ZWoOTS2bFRnBtEvzJ2ZH7o7dbnFwnvaSYWHBg2e7o4aKR98Fv3JqALg7/gtkqBz724kX9gjpvWgB1X4bJHHDQXzYUfMHLVKGBPPMkJje7IdrkKnr5xJoq3aqVsulpBD9Efza09bk92mMRgzBKzXaM7s2Ok3YalYOGMkJfduqI7DZeEqwDJG5BiDIT9CDohwld4hEtj2Yr9ci+nhdQX2CA97hOHj4AoXiOrIbmFraoMraDRJEZHzUJ3mEsnK3efQBDG26QPCvm+V/e3k3H+Uev6Rh5glZqnetCBvgLEoo2xtoIJPf9BENk/Zus5cEPKxurufACblCeepnJBBETx4cDlyhESj9vEAadb1tqAD/EPETf5FD2SKnP65at0Tfg5Tb5KFKNYVtTIBQH1TwCL1riffqKMkz8N+86GyrxYQE0eOQrrFfuqegglWJbFulNoTX/ziMBX538UA8PQ6TvTO9EEAXmWSAR0x0Jp68MLbwpDHy5jmx5/YANMMPTJ3lFY2g2NYiXaLcHG3+G/9AA6QoJ5GCQZIe/9/sapC4eJ9aXG+osNd+3DXCySUtsIKkxa4zviGMt0/IeKxlNMvJmCVN8cl7RZTvJD2hTcVCbjWit9MjVuxXqz+uhPB+VwGiWlKfmHhgJ5yUtekzdZPCeI+JB1/dPDInPp+tekLVh1yidh8eEeDhwKWqZ2zctN2t9/NELZ+lb0Ko74pYp6YgO8tshhhBqMLytxI78z38YmH0ue0o4GevmAa+vvVf04D7VzdYy3VjsO18SPjEFslbA2fbE1MVzgb5mUfjF5SAftlhCXPAHfh/6HqivR8KGyiGQJl1QgC657+LXWWXmx9sMOaBrI6rJFwmVuP/Zda+ufSl3CcPe911ZqMVfFZacMLYGLRG0KPM6yQ7BN9gjswG+UDls6evthTCmgZAZ9CAlWbmKTWDrJYEAL/E2ErBEZgdNT+rKQRueNBu0oSJA3G2aA093QEb8DF+o1vSjEt8PYyePCwN+qMl0Rk7YUUZgn65RLl1srdaNsfUcRHmxHTivxfV5pryitAdnrTV8oWncv4+akXxjppk+po6QzrMe09mLMoSEiVTUAIA426LZCnxt6TfDZxlM4EOnDz/ovCmyp9cz4RaccDWhoMgcM06gefaShsKkYkN9k2b56odb9T0/lE4nPmdfbol5NKcEthaC4Cup12+iYi9Wid7CfmQaoE8P/EzpwvcqTYlvs3SgJ3oAgpIYfl+FgAp7hGMxjl1Yz9+ehebKqL7hhnuf7xGid9GtM+vSHzrYAaiIHFKY6lLKpH0UurOICBOf3m5tXcXwPqMGMZDYoZROkmOt+MvMKSU7xUkmatQTAyp0+NMjU4qlvFJFMvpB2F+L+OD/XHduDHGAsei9h2p4aSBXDgurIeqtqzJL5BJ8mZaK/23brHkHUr05cZ6KmUfEYD9SmPnp7OXj/SjnX8rk5S7xo/Du9mRL0lvfvvE7MRydRbwkma822U/tngy1p8CXSkQNxaEDxDDTs3rsNolcV102VieaxT0KcRaMAEAevbiEwvzv7wzlYfboSF50oDEOZLWCQSadGQbWo51eXHh4l5TTYtTZQUz6VrtFo6t7lhZVV3bXLQyACxsvs9a3dO6w+9cQWq4ToczfXZpcWnRsYpQhS561nH/TYxz1a+U87SMq12bPwCg/wvcA3dmxSqkeJjPhISTqIU/Dshoj1nAX5w02VZJEopJk2n4ExqT377aIIPrRSzLQB2wm5jcbp/HYQ5GAEeNeCFY5u/6yniYYdrmmNaxtgVxhgba/T1vzyeOT53o+f8WA9NCUrvEVZhOkAK7H6+bs7y1lKp3Eyo5tIuVLgx5ApjbAGRRAxjI3kmeAH0CasdaRuVXSHxsdwIchNXZ2NHAfebzALyo8H3K0IRS3t723j2983GNVkIvafCzQY+4zSJn1Ks0Z/s0q8OpgWscdnyFQyVLyXz3ZORMiaRYsGoyKTVvZ2lygTFHO8/jezjuAiw3znnOn3ixtblTeVTgNMQNOZ0WeqalbH4fxjFJeBqQakBZ/A3WC2yumrv8chXEH2eJCgNL2oNwZVbDij20L592u2wOFWH8veA+dsOyFv2XfuU7NfW2YsipK9qBjZ/kRXYyXxc+8C8nzCQjZpElikxWAgsZL65bbyOBnS71R4jP7I3r478ccxKrSc0y9F2t5uidclv3leOdIj9IZe67zkqYxqZG2lIqJrnAsJFcD5ebtA4puv0hlq4R/xaFAb7HogMoV6y0v6k+eUj5ktP/ZpSm5tpfqzCwP7gmZVgE0VjM+MD51zVFPapSjmohJDwZeTJQD4MwFNFzLXKc4t86xOMakf5EilkWB2a4hTBL0h0D9puRaELV2gNOKJv2BoRlHYftmCMeVzX2U68Lsbwl+MF4RvNevJcZYKOAb1weuWpjERVXeb+YYpxxE/aHYvlnNYI+rKCMIBzXL6Ht99BMVKOaSA3erHVb2oc79uolV+9SgH/0OYshbxCV4n9iwGWWyBfDGm9d3R9S3O9ZYP5pTSqHFXvguDe72Y5oEimob3131Tt+8EhISt/F+uuG0FjCmfPr9ExgdHGPGKu/8dZuwtOkdn6vKMPOrYDn1EiP+hcKqy7XO3DswPWZ9szzRXXPAZJ+ePl0sb1/YHlYLgqVw+Fi5PKAK1or/65+9MojXsREVfjXo2fA+TSYqUK2L5OE6vAF9zYSljPPwkw0k2dv/CaM6cvCU1AjIcBVQkUGbPtV1YSIYTvd/ECYkErYPHR4z8kQLB8bfekmsCZhkZVE1YCkWUonIuaoLDjDN7EzTjWwkm343CQDQRjKDAXm2bzPj+LObKAJlW8FlemDaM2tWypHQMwaWOihBYUb3ekc2fb093AeH0xAVG4wWdYcWVfj6FTRJAVpGJFBqHHuV/RP5BRZIs08rTbuH07nntK2WpXcCWKc5CA+DO2I3nXSHvlmcfhyZBrfi9rUMb8vRtn9gkFiTSPqG4bFZ2wAdwfRN6SkPLGCIvyZVVTGQusoWcY1pBq3DsArbDb2EcDWzXE1CVXsq/0YaqGnAbbHtVwLpl60PA3XItsfBIMGdmKDs4oQ4mtOuq7XMTavir95jp06ARlcZiPnOGbDH5sRQNa0eFCPFkGIbErIhiv7c6rnvRYY+WKVABocFMmNkv7/D4ZQcMIZXXDUZmbl5bqrMjFo2a+CHVZ0BJtNr8kkAMRZgPwzvFoBZJ1ja1i43mqYZoiVNlZOL+sJKAHL3EYqLjm1m8RPlxSovasSZhsnCq+9hgU1yizum5qOpoiWYWJZVEp6plp1RilyxhQbol/0cBhiwCJ2GsoW6ew4Uwolk5375nQyd6NywCPvkcsbe4Ws6eouo9Q1cwnwqsSQC6pM56Y8n3yVaIs5LnfH9YmExgclC9o+v2pxk9m6/olci38Q/eRD/rJ4fWfsBMwELhRSzzri45S8XiKavW+3cYqr1VX8jXEcLyrxyNlUiFGdQ9VayWfKpLrQeLejUzUOaywJvwAgpHE8Dx8rf49PV88OqGJhYdyB+QnX4c6OitzZPuXbFmbPDNJkwsaDS2VDH66XdiuH9aL4/dgzAQmTOn8Q7wQnQFXgy68rF6ij1OqS3gfn1ohuNruk3jP1nhwLAVu4YeQ9l49//bH5JQt4rX8jj0Vlf19dUoPIkhkxr2T15C3fJmc+nt++/fKIH0drb0M6dNOOGqQObpPJhJdU4zXdEV4hYvayjSptIgLAVBvyHnUXjWUENJ0IyIn7EsBatLieCK27AqEWsI4YxLkuWfTBEjgm/Kgya+efPa15ys0lQUxJlvJwRBkkh6qb41MUKKyNk5B+Vqe0bYsZJ1Nnn0kiAfJ9RrOZA/No5uWcE74xxOQq0ooqViThwORY03mB55kqsbhCtGoWgEjW11SPQlLfvcyHPSWLpReTythKN/3yF4PwkLuBfU/04rpOuf27b5ZPSMktOwb8OqPFk+hJ7tGBW0jPTGstmknEWEMwSL/JQiYgwCfj5ZC9Dol7xMfcmK6c+GIpvXFuEsi0lXCz48awkf4KnIuLyICKMMKeWd7k2ds/HrHcvwOS42HgcWT2b2rW9PZSoVki6UT0vaPxjS7x1uCdSxit9Ay9bBNihjFSW1N5G5hdCgujMT4ZeY1V+2/Z9oKqEIZ5n+x6zBOXsSrVHkOstTPH+UZ7RdxfI7ce2Vk3RxSRRF7eEJpcmY6D2XhAWdGJvV9NNpmqvBvY6WdvuopAOlKPoh7ibhtCdiqFLkasC+dAwX5cGUHH6tDLQqtyR6f/tdgVdGjSUTvCAr2gWwqREnIknZ4lAB6uePVgDveFrAlQ2xAKQxscxLwzj8od5rx8AuzO2p8U3nMJ4ymy8CTLeRqmekTWmME21vewQWc/saWt/Imb3hI4Fq9gFDeEGUSab10VmtxczIaLJFC+SeTmx3tYeCmNs8z+i8Q5LQYN0jKlxDI1qL9uPZ/V62jMDuYPv0mk58ALDiIfpaiMsDga+5HfJh3pGouG9pggCCHyfS9rPYGI3xPZ4xfAn3kDM2xAxpOvHUStfxD1MFoH6jCl1rLj6sDEnaKbJGa6frqNgQg7mT+I62uSP8zvyHgioQloN8nmmJtVcpT3P2rIc+5kO5zKGHkbozKuI/Y1fHhmS1MPFYnVKhClFa/oosdPww5XauXe1+9REfbRqyKdOyiWg4QcJJnv37XvGgPPw/cSLo+BfPAvV6GgTWj/MS4eK7UePu6lUnMxcm5+jgGeOOJOjzN16+Vk2wh/ODP04nGe0CvTqmcyDgu2uw9/hw01rtBu9tVclpYB+FzwpVwxX/SvhKUv4/p30/jRcM3TlOu80jN72QpCKvyqrPjiqkW4d2JXFZFdzXL639F+z91SfwdSXfe2VlWONcN6szbnWJDFY4uHoBU7+gpgq0leRXwE13kQfMGZzWS8dGd9XHWy9TzvBBHrnW/UTg/H3vDt505uREWHl+P7U6r05XLf5dJKRg2cdKMxotRBhDYtcUmcGZa7Diu8AwtKcyKc/3QpfDs0R8RpAZ/5UFLbVeIYtdciK313m2y4bRpWzmZ0GdWXeVJKaTL5wTkmCs9+iOWX8UcInheLiQMd1NeteDl4NcclPWf9wQ3dTRUQ36IKbLHI432I1CDoHl8k1QrnQ/yYyvs3lMxF3TORsfeWXTrskg1RLriWdVxyHQzA8Bveub9SMA8OCUndSFDLregVG/DKJZ8jCtOs/8U7W7ln4tCa/5YhyRue1MFR3nY1hKGWmqoJZe7rxmpk8RjMTGOWG+LwAKQmeI8tfhWteZyUdAddOcFqSC8lPM3SS2LqNcODMLC2vAdQAQaVEVa0Y3k8edmzn+X80USHIhw7qQ7kTkA463M9JVDVztF8QxeLC2PdfkBlXctyf4572fts+OnGjT1gclGZVq52ZzvnYqZXyzMH8p0Dp+3l57fxHFtIeOIC1qsXixIYxNDcLSsTm9IIyg2KKs499A+g6yYG6Lgvt1rIKF06tWPTqzKFZVwGW/uv3YUR2aWzhn2zn5qR3oSggUnW6OfsOwly7crTpLkovhLt8bhQWgEnbi1OTzYEyEAHfAyXeulsOXEN9FXV94RePgb1dX+4fCAVzXnwwdwVYBY7BRLdjYX8Yvgtd83lJb32C9KoBl6a3ZdrbSa9y8MdobJ+r9Mt3SuyDTf6tWJ6P6dNjEDX//iypNKDLyuXfeUjkLOuERQ0q7WghMyiLjyZYwYS3aVqqUkXnYXnzFcw5G89Bwk+OroMVHYKHBE0wqVkQNathHw4RrMv3a2ug3e3BD4hPzdkd3P8juqEYeoHdEvAwSmKwYQdcwJ8atG1dhBHliDx4Yiywo2UcPYp5FeRqxxAYbNrSY+TC0vFSTymybwRjDnLdRZJlODpWNZc9ZwrEG3gTnUgGaSeYmc7DuK2EnzqeYjBgsp2RF8JWUTxS28DCz8Np45VcENOlBNKlROUl82zexbXGQlPOjaaMMesXlKqPcoWG5TO8hhaTWAZu6DFO3CHW6xkWH1jyhTt9F/1AYt7Fk8wwOWNaGIFbjbolsR1x3YzV7ew4VhIOwIM1BIEmLJaC5Sm515EPbJpYVTG/zN61LfYqx2xtiARGnE2igbU624G3QDtR56M4UsMkEKSXjyBah+PZvpYyOxstMYEoJ2Rgy+HBxCCZSV+v8YhhenS0xItNwhh83Dxkj/yHhDoIyF1l0OTq83WEs8ewW/NGdndNxeBnSPH3LgMJan4YyQ0RLvh4XF6mecoMmvC27xJN6EtLDvk6iVJBNAFaHep/ZSTQRniICk0iUnx4KsVjRzsH2tdI9y0zN/Qi4feyZfw2LtNdzcUpvZ2ZpxKQ3hg2hReljGES109lZrFqEKv/AGCPB6DFJEMwn3H5sZFLmelmN2Tda1HSQdp8j29j5WkcMA1YUgVz77mdvz3KYBv+7CB6BP7myaDHXbq2Zte0oJLLIe/W3D4nE5q1d4GmHXLhAQbINk+QTOI6dd+xjRHhdUBAc2VKMF9bFPl0X7IPPWIx1eShC34S2gXRLtwVpxTwSVEOl+pNfh1ibJ7iHbUcO4/SWAo3MI7/6U0np3dXgZIU2Ik74uQ4xwdNpoO6MFc/ttuCtzOUKhPO3+TJ9KuwpaePlKFyXSNiGI+UvbMGMqUCou0IJUzTrA0U2/A0WAYk1TSJruxP+saNDNKICtzbrvOsJilyxfzq0yCyaLBqr76alqnsSwyBZ+qJhZF/Ywe101BAfxn/kWZFp+6TosBKSqtRdVtTbM50P/P6rj741ib+zSiwfVg7z4aFWQcqNDOtGxZbQaZoknzJv8gtsIQbT5ceU50/3U9lijMNsNFrV88fz2MnZ/RrWPNtsKuhl5R29M5pVlTUGrpwMD2u7zAOO+6eWQmCKkcTpquUhfp9RCJKiRfk49AM0/K8Iz1hjdSYuewb78gkScb+FtKwes6LTxDoHSAIsXhDaEyZv4GYLJP/wRDGu0t95QGrygpC4DBgyvGgvPBg8fCOojdkfGSpfVGfV7VdZDR/9dPftjGQUQ9bx0tdgTCoE9/dL7a68vWTU4mOSEmeSxqdRmdsD6JQPO9eR6Q1m4UqyBpa0tzCkqccuvNJ6BenLPeuhVd9rJEGiY0B/H2tuxOUxFybfVUJA1NhQjHuR1pJGa87DoxscU/XTaSsgrXd5VPN95A8wm87kOg7TQZFt7yAZBfq20vZM/qfEHLRyYdsZm95/AfoYNVM8BkFz7AQ3A+cFfVqLnCJNq/43aRPSn942ue/BzfdU2ASeVD6JJG4Elc2T16axtaIOSkSG4VHq9NLJnk1K+I94dvY8V8n8LKwb/2LBwn3rhHK1jlyq4JykiMMvvqF/V9xE9bIYYSTbfkSnfhAB0jCwpBNt89M0CrDPKD/HoxFzHu38YZ/1Exd/PnhXaULEPWPFfeaCMBjhI8nqMnwb2e/ji1Uh+QvachKTnIoUaOc3/OT9MKWMcAG+rAEdVmGuoERmMrx4yDy1K5H4IlzDzSFClxlfUETVS6o8eJu8WiGObyKoPmo+TwLuAU4hjvQPq+i9JmpAHHUEQz61yIhVIwC6iazIBGiiJy6GcpLpDEuiNQE2svdU+XQKsJFjrxX+KoEaF7KsGGq93U4om0/+O3ddmITkeb+gEzYvvlTuGSyVTeqXUh3QutziChMDVcuorlbqlCqkbHYhKcm2Lieff+6UtRSyBCmCQodiJiWWe66pvhBH6KNhIUcpM+XiZE292k/OmVDpPkfJA89yRFgr9gWHoEqhQL6It6dPZKu5ijzVsFNzRfYD86X5E7bIKEE+C2jUbpFip+znt5xRNNCQmX83T5QoH8uqZaUPFbIa8pxppLLEboXLvb9+h0Nqt35GDfS8jUKFVDEuE+k0dHlDrUhTic8XB3m1SxyHwbewWOKq81VFmJM1iSNyjKZhBph1Dg29zUxIPhixKzb13oehN/94wT8iPUzy1BElMXtbBcHTC3m+GPewgoPeZyU68hxg4IoPjLmnBgr0fjLRkGJJMfwdcw6XCT40UNfjgHZzKFJJX5GE0W27ehkuOdnyc67RTtS+eugHAnmhrjtjM6gSyxw7HeXj9UAL1vN/YQXN6K+aFOW/PpjhteOIjiojYMgY9dHJGMGpL1y9abA5ZBQXfx0UqH231+S5gLz5qCYQs/DCzu21M8DB1+OlowF7/B+JBG71gUSSNQd/Jkg9PgiuQZGxJr35NK5uwf84r9h/7GL5RNjJa8qw88+jXIkoW6I67xg8YMjp2RefupQB01sYDiG2LqNCIAd9YJ0MM05/jxmeIG+e5EC1kUcrB5QC9QfrvcOBElRzZRe9yTjY0CpjfjrKzW1ye2mLvw4nivcV7n3ujdK9Hje4WGDphyE/4eOQS+KXpHPorIH42Nwpvgap0xoC1kI5kf/ADB7sXqdfS1vn63Q9BhvDwjmRYdxq8lb3MD8APN7rm7uMd62AwSD6kJxrY5BAVuiNIT3p3hAnM/qhV+OEbR0E18csw9Bkq1AFEpk3OguCA2DafV2K1f4dKhDQeRDDW7Y1ut/ooRI++uJizsF2m4qDY0U+DfBxQHVgVlvGZK3kjQobAFbfoq0NnMoAuEZLwyCh43mxRJnHN+v8JHYys/Jc4OO43d2gVTd8Q9znwPgQG4XwA8bcMM2wYNi/k6FzKuVqoUYUxrS7eJJwLMhEqNDJXxl5MGXRMIKuiBChBBAON6eLwsPaSeLrdHf984eIJWTSK1qVMcgj/pn3NCuJLhLEhXiRhindHxnc+UCfy4nGbBartnDAdZcX6hJwbr60zwtA1P0HsriYJAnUb4WTW57GNwWuiQtfOVbvEJ7qiOmyazw5modjbAOQrdzH/1GdIdL9Knp/2AfEPA1IL7BAV6zXomUz2ET+XzSVDTw7I7vCq/E5P/X43zXXpHVi0VMb+J+A41wpY5jm8FRrRpSkAT1p5JUanICIvMtiDWxo4M6DNMuDQslsdjd4SMKE4zxgJT1CL0BcVKZ5ZW9ulWeHusACWItCMNXlhAnctEyHbni82DLuMN44U2RgIMNInBJAzYURMjq6qqQNapWi1rR+HtJDPNcXeI9kGEHa9cnYWkrXaCM2UfSFjAoIBNRXvgcVSHrp3A8ZYdCWB04PI37IJ8ytUyj0JQnrtdz8Xvg2cLYxB1/0cG0sr/DSE75umr0gw7S8SVwJ81rffCEnppc+peKEvqU4BkvMME1NWEchTurFKLeT65VDFzrN53fFEQeKhEWyqnJ0lIDnfXhgcxZ6bwY0Nl/FIMseJZY03cUYYzK5yxXg4SfrUFkuYjQ0nhLHlqu5BgmDsdkUCUQeeE1pI8WGigye2EEDcG0Kr0FSOswYs4tXjaFGxIBP7XWgaC60OycgAhU4DO+gcn+b3H2hPFUQxfYfMX4qeO3/GJyuh+ATk9Sn5WNv7BMdTR6rI8Z6aMXxc4F4h/xxh1Upd4eJGYEV4mDrEAoO29IZlKGwc5bPEBqu/DKH1EIQvaHXIOypTKvJVzdc+9x1foUCq94RvuoorG82sNtlLBxxYIdCSHWCNQIE5ZlIWNaTViEHBi0mWsifw7YpM9D5xkVc7ApofcZfI9XE3O9aHyLwsV6JK1id5gjob2CWA5M//zOuM7Rm34HS4n/iribdW4jLW48rDRwLidGwxbIWk1vBXC+tuaqi3wBAfzpG2EUcjx+VFUO8dd44tldemqUGqhLSYeyzqZUa188vGzMCNjMzir7IsSijIea39gknFezTAp6GzKPDlkZr5E5aHbqSAqfAX7RcFv4dJgVwvXckZG/mRn4aWQZAqfqyLc2rlYMbjXLUlD7nsr+2OdLFs6SSvSlBQDpKa7L9NdXmwYw0+EAB/aoyz0Zwjmzah2nul7b3NiUpQwP0+zhs/Hg5D1rASN2DS49aOnsdqrsxA8j5IEDT6envLW2WXPGVc0ygxQZSA/mCeCc1KkmG8dSxRGn6DAqe5xVNyXtt8hBcQfLijk2PHM5DwQ/D7wg5GDAmxk1hxX37caGWWFVtvhcTjGvOv0XBKTBaKHDN6Y1AquBYWPVORd16PMPyDoysEujjVpSnwbdtbEoQjYnYYyei3fs1pF51Lr5LJEL7s8GQeAprR5eJ1oXEOfCZdXhH3ZGtKP/p9d9dFC7A/aRh4DABDCoPN1yVRhIJOVk6vEz5t6prugDGjy2jJbXqFwZUGsPyEb122FO8FzBYyeelExMZZaeTOZ6JJFu2fSqm2tZ79Ru04qVqp7d2nG+a5wO4Ndomann2dn88KpmDlCHEU9WIiw8yUk3sRLhFiLpJTotUtPSi48d5cob0CApElx0bTJxjpK0iZHr7EPHRbJvLrGMdqi6/fJFQCZmZZzNu8kDxyMtEGyeQ2rxEH/mnmxWcEb4DOxbO4I0Udz9okVdmABM+YI/SKxJ4ibkqe52gEdEy1Rfps3UulEYW1cZC+uM9gg9x2DmJrQePtMN+mAdQBwxrhuTV+/tG84xccNUwydAp+Ahek5FqKUY2kvxQifsGipkbB4EssZPpl4H6Y2KD/G0k3v0N+4hPskg6asN08So2NNzTZZ5l8aM2BPM79uxXinhF14qTvXevhk+jQdqw/cFRV3wv5R8FIzwqIUGvNzBuy9czwTGCjJ25t/bfy/Ql7ue1qSpJf1eU84Y6BzUsdi+/Wkb8RaWXAkg3w//1Bt4rIo3xY2K0hXVG6bWezzZ+k5TkGZPORpUapRw3HeEzCfvfpacwTHWEfxj+t2q/W+My46c1kFctVOPaDRijPL8sivtQWZzyhbSuWM9TPZ1B5iLxAtIyqomoWAe/5j4+KZp0WkFzkB9LQmKtUIfCg2MzLk4/9Ao4yoiBHVpaBu8i+PdzHb8Pk5bf68miHd4YtLpU414l4PzGsfwUxl7HT5GcLDmyX44sP7ok1NfQBsyYsemaGKvZIN76a7CKqfwOC18qn/8rm8AdVCP95/HcJPi14eHkNme+V3YcqeyJE72wYnzpJmLbESBcDsaRL9xhS8zg+prdL4BirI3BxJ++gSkhOlxkHwwKnupeF/Q+H5+yq5irxRzu3BSl3CUc59oW3lqOtSxDVSY1ZnftyPAhiuVy5/+ghARG/e+/yAsHlXGEVACTe0FuFgPOkqNm6bLKLwtLrr7o6alrrAaQQ/UvSHoTl9jZPzE/zAcIhsTKMFvjduDZHBQu+AEokGZWL8NQJJQMvOTYjQIpkxuqUNnYKpZG6HKPgPpyp5MXWGHLlqH57XsYuRKCN5PTyn1hxyNz82ltrqw2UCHicfbEU55aokNPpi/cOrEnnNZ8W5+BiLP4LSjrlVesGoAV5X6VCxxOgy88cr5f1xH61y3DLyh3kuFewscqSop+c6Rnl2MA1/jBTIDtvJZuv6EqRV7hcjnbwEj2xUYGvSvJrYGptpJibodfkfkMYVcezr3ghqcNUvWpbOEbA1H39a9Ha6RFUuFlxhxTQ77CMof5PsybBfsILW8vVWuaGgErFqb42Vm+1b+shNBQF1MjQavQOWjHEWNl9n7PZkwYpu0zN5iQGP90w43NLlnp95Ll8T+1VGqeNO3o/swDSGxoGCQ5Ft1JEgfsZFaFW0cmh5BBNw+P+W0RgAkrqKMgaxt6hoCZ8I9hR2RtytyGKzmuw8H1aakPSuA44U1UNG9p3PVPqO1+nOBUmWb6Hq7J5kZ+YG7C6FgPC5Om+MTuzC2NoATl0AV/kaoz2ryMrvdPamT0whXAz3RuDoC5hZP69aBHabZpLQ+glCtUr2gitDNr/0ZUyjUri0V50/DMWogbXJxZ4Jh16W+1PZ4UVDD1rTGrK9LB/CQvXazpKl6Jg8FHL0nvZWRTEaEz0eUVN/05/8YaDZ5mSDkxt9c2axsbVq+M9FhVJ6oNGDVVlHlzt389JQjL26TC6nbzwMoXuMDycTzK3cKfuPwD1kOTz3r3skjOP0m/o78xZ8mbVmcY6F108Npt/KJOGPp/HAYGtOyGUao8Fjb+/oZMVLSB3zpdukaldNhxXMFy/HfIbuRdI2D6A/l4VUPd0IeO/hHqoxcP1QCHwyjboBIZ2fwtXXIbaZTGVLC0Dy3EJD83j0N3+/JP/5CT455ISLhWEQOaYE7nfy3UuePvQn5t+JQZ3FlFAB/Fr3YL/1JFIKlw9qsDWt0KAdOmq+JiSk0ZZlQQWqgyLsdP+AjSn+a2mc/jLiK7UClQtHgIUiFua4w0Q9IhAWcpuMQL5CbpJ96KQnCCWR1p6EgFHimHrs1LBl430iE7wdrzHQbvUIi6vAX9TdrddzA3I91o/6pxlaVqZE+8HStRmL5r1W6WPWOloaFNSm1Y240yAj3iag3Y4ldfMFG0ze3J/V2DpY9RPgr9JMimKZwnprMHQZ7aZoLEFcP3d1ntX5i94BJlI49MPMt9IFNx5BZb6lbJt6gOXxmdZs1pQ8E4EYGavj/tHdEXwlqLnydoiw7s/B8HMmEU2iZddF4O+HCyM+KAWRhdwA0X1z5zg2ZmfgwfcBqC6ayuDBIknXyJqjZjuGxpGZq8LQg2IvHoeVAZhMnZkC5Bzr2nof/ULsa0kvqkilZql1/qYtU6ZZ8IAxiDs3KSR3LJ60u+H6GGxsVvoe7i7A6vLiLy1b25qQ1LXxWHbanzPridZh/H1BFGS0NQuOAv+c/d7OJ9eLABKFCtJRsB3zDqaAFOj3N/v8xUt0UHXR72LqctMxXgrigUxQKnkX3GRKyk1yahUP/QBvooE7fcjAqOCffm9xq/g/P3fhIwSh2L2ugxiHIsdHgvSC1jLM9MXZUA5vTATORKpxRD0aJS4m+GwsA48aDFBV6sPVvi0QFlUIXIy5qY76t79VwxQbmu5+yQ5ZCMOjxVjsQHUlaqlJwivImof4YQjNtB+v4RnwraLaYbaaiXrk7w4up+50zvTrS8qN0XD9QNGgOf/3yXcij09zUORoJj/R2OgMbJwW3/aHiPCvAv1nE4qV7Ps7Is/btYkWJG8qm1WcTZ2b9EAr/QuiQO8VWupPpOvMJiY0JzklGeBCwV2pMllJoQcXonHeazAaRhA3cq69GZZpFM68a25VEbHaiiuQaZHRE1rZuNpqzneN49wcvMR30T36Wd6ynQ5pvapYArtWG3dowZRPMfgGVrOVdo6dMkKHxBLirojJfC0Odc0Wi2stzi153DoROEz0RQe0uKYI9jE7DGuTrm+TrfVPLdgKiavT2QWatnPfpmsZieMH7gEgoAx1+lEASajoBXelaAz4gzvLPUfo7OLi13EannWiA3R12pjYIFleYVxl//IkG0mVuDG/Tl5dDkVx9GpdthP3h4yR1zh2a6A4Dim+Wm/7M5T/Ik1i7SL8jjMkFTcunNAbZjQCQe/FOY8OjaGX94Z/4Rsd/7Aohds5rFhE1WA3rEgC/E+lZbo22bfgcnWxrxAdn3cz15nQt38IIptlm7LapcXuJK/Ub2+qWkBcqI1TUTrRdQR/8JG+jQLxYgxSebUgfIBH7tzbs1Sz3RDQ3fdyBFZgoaIkFL8s9xIdF4vexevaA7Ir3wgt1mZgig0Mf2e4UNiWCXHeRhvrbEuIGXmsQicY5w9uZaMzBojCfnDoMY/VHSEZ0oQMN1gcVL28lBiysJ6O1m+4Zls8DCjniN2dAWSq5IhQk9vO3FcU3H5KMeMElSp9avZIG2SaveIIy48mx9pmDIzsf1uOlRjGPFZqEIvnWL7lfDvKK/rubFcq59wqfNHEJmZe1Mh4UxhhK+IOtzGiAh6t73EApeYDev9wJ4elRdIppOA0eKFD3fiiv9C536xwJuSsE75PjPlBj7R7Gv1OSxlD5ZYTL840dMb71YXJ/+nU4wtOgGatwagf+vpgY5feDBQMlc/ZP9MQcdTBVNmzvjAGWxt3v/PPu9vauDOaV8FuRTC5msLQk8i17YmVUDw0gUKPbFYKshoMnKAVv+CYZ/JJ6b3jEDziv+6o+wEvK22YOz/kFvRYantrdfjCVA0MdCW5SODWMmC8tOoEPRvdKBdOY0wuXagvz0CTJ4uN9/ovTo56wTEHW8mKnlWouOC1qDM39wPtyzH8cwgloI20YAIrIVZxWF0o5pIR3+h46eKPceBzauUYAjnvlm653GQu+nWA/VrPyz+i1jBVSu045ib9ZNDUZgfbRjJ1pKBzpBHUPEIMJGpnmP/JygeZ6UNcK3Lc1l+Qr+MhCCRLUHa0HlxbqfoXmrkUdo/p7RQapy/uBvceHRYsRLaD3gy30dwmBpfyxfhmpAXOaoby+sAdBf0IvyPcdHpowqy0R94vA7BD1TgFyK1RjTM9IHG8eaKSvP5e6zTbLISfWQnv0SPxnJuUGMaqvE+FTKl10kdpK72uO5U/DG7KUsq4xoGecHuY2Zy4ngVBZqzyh/TjJirKbvaulUUaf8dI1tqhAUrgNhZE7i6YzU6NAt/PjOXtx44sQthXoOYXHPTWgEnjBozdv5MfRyw5ecpKI4nWj4HiaKf7LKI00ZMifFucH1rn0+uqDjTkoptM0OlHt1IQkRUV6yNpb9Ye8GLd9bDeYo/DYagqDEjM9tZ8MriDmiY8qlps6fl/VqFHI/szejuvsi5ggavIfX6fG3ZRdk3SVt0T+XzjIsWPhxeotJfuhqhfoNkYrLokyXlg4sJBXk4n254YfQ6avgH0vONPSinY8UuEPDf/yWkpXPqu3Qb/ljXu19XTSAONk/F20V94M+mfi+cOF0fJtGdJ0MOeu86NdKaYxhTwToNtaDinO5hsy3lXSIFEfbl+nEdFbqNxywAJw0a42L12TzxJADsfjFr0y7QtwWKdBzBhou1awjp5HWw8JQr4azroYLpHqU6zVhsJMHTgSk1DaNL78JqgiAC66j2mTpIjJAUytgP5NoIcfrwsaKfg99mkX4gFfTruSQJ2d/A79FngKGapEAs82F/ifGI4JphRjAYmQRw8e7SL3cSq4jGLWNRiqkoGLdaZ08+7v4OA6cgQ7sShAa9lJsJtfN4S+dgpFSWnuiVqIheiZmNpZ4lc9s3C1LsxvQP9ewbXhLQfylbV1sJwnqBQ1QleoYL1hOho3b3b0zU1toAYciz9WqV+OGbTFJQ4GRJZskDEe+xG2/AsWwYtigu7j6foJRbrp9waBW5CPBVC8NaUMFO+IsSTIX4jvq76HTYFFUQR5ba5Cl7VEHqywsLHPaIDd7R5yKCgLj2o8Dduwl17AlbuNqixjEYWkb42VK0SHm3PLo1yAn5CKrEst3tPILiQxbhgMCTZFvls1d5BQ/U+loC7N9B4dvLhlpXdBPD06jtm8Ydoci/hVtRoQLtRE2BY7+OjObkyT4Aqi16s61bflRwixAfdmwiUMBerHBV5ZhgQrfJabmxKbWRX4Xd36o2XOLf39lWmDd8mcAbmFfaOY5Z69D3zEGdpB6CMG4ib5sBR62eXwsmpRjQeKNepp5ivm9jt9DlFDdFknT3T1bGl6p1qYZwJI7GmZDtGY3w9Nv1Lq1TVaDjKNqkgN/kMpTlDzK/UwadPFCn0KxxUlO6opCR/TJjCxSfUX+PEF5jA9zKXHUcUzjHcEElUWNipOi/U/n6bU9p0c/OteaYyKGlzPtUVZdiX/qDK++6aJZj/4HQ2MRSZJ2aL+bs6HrNE17LJLGXK0sw/K4ejmEKTDMw9nfGDPZalxiNd5LtHikJBAN5jC8iVUgcF8sm4bAYH8qcm3S8ndQ/2QgKb3Yh3T6tFDPoch0kWL9Rzab7f7Bh7c042G1sLDp3Yn6+XXmBgZi7YOMWnX3mPkE96RlxT4DbBCBWfQ11Q4c7aMJL3RS9Vi53/GxvmBTuBi7v8Vub/C3RFaQGE9DD7V6xnaHSXp/v08ISX+CMXhKbIijnB2Pn38rNJnV7SuI2iBMzrDnns4cOhmiK2ubKl5nxxIMDaDDE2pN59gG3VNYZ8JOPgbgDWNdb1lahVppBGu3BNLc9hNy7rhmQ1Z6Kcj3GSZ5sp1qFOVY8pDXd7EIFTRVtaAwQtN8c1gzKhKFWajOEG7aGvacSqaVQuYMTAq2kIMdW8JASHJ+TKMSl+7VtgwPV2bNn8gLG0v1R/FMdduuuHLwFWOU/MwfoGtuZbPt9JP5ZDvy6nXAUqOUMaSIDBinbr777dDsCmpsKgcyZa4V84W/Gf1R2bmbt8Tobz7fKBoNcbKP13G45bBd8l4QI2I/eKDX7dVSPdWes2vdGST1VVXRmKwYr4M9iKXvePs1X6rVKuNlbzfeciBgZfCpqNg3yt9XvvCIeqQXmMkKJ470uTDhU8dK2T4JTWOFvt1aUubfE216FU3fhbQdESr/RaQuOA43Zt1dJh0WToXOnglUOYwR1JTgNtB2kBqp9tZ5Ibr2temwJ1afqdre0qsLOkVX5grZQlBRUK1ydT3Fd49WTAc4oMUbHB+hb5T7a5cIesxAC1rOdcc4O7ks/mfhA/IIRKryRc1MCVzcp98gFTxRnQCvIQV9OBjEinuuK68apMfcgmn6RzbstpytET7Wupb3ECdYpT5dktpseBeJ/o54M4BLdCnhVmG2dTRBzcg7eAQs/8NJCeyrzlJqL8ZVy1nU8e8SiYj/Ckxigo+ynKIWWTJ+84jbZ8R81Z/gNXn1+jK3bWq3iy/DzV370Qe+CU6p3RI7QqeWer6UcHrjdm1dxN1bHQOvndAnH0xVfNLDVT6RfCzTI3ULlq4RyYHRpfi+YcVEcSJZlj+ikUhKmynJiY1ZuZysqOvYO8MO/xXhnsuGHjjSK/s5nNzNWwNF6fC9Cao5KGOrO2uiEPAPkEmLNRf1qAwyh5vXY1HKIKtLru4zZ2r21wSEJF7drZ7df61YRX9Kw5lNANFlpilTXQIv0WhRaFpGRIEznV++0uRnTvEltNckJ4D7WCiYtkVaHrdyREJwM/+I1CLWbuvh2yn5ZPw7NY14h7q+qtC6DVwyWgdjYcSkTomMVfpAgoKc8zvxterj+ao49tBFvLujdet5piZ4ur5eRwWh3cgj8eErGf4xPImh17OHw6DYeYfFW+ge6yuWMGWPTYZEQ3UUCv2vin2LD0BnBX4HAQvVEBjXwcvu9NM+MArugwIxDCep8jr5Fvb7yBDDO5WqEFLCX1qvFt/0SkfBSeIyXUiN7YXHK9cOZyHvIH2mYmdMzDrc9o16aqtr89jyJqbN/c/jJVIYystkrFZSRkyhxgFdT2YHeIhMPyJlPCXalacSM0leSD6xMz/8akmqQuzHgR4IFiNY0N639bAUdMKVTKHGbKLQIYCkzwl/yrmQUBx/FhEfe9NwQD9dEpMoT/QilpB2kjkyjVftizjGEaYsv/rBPce+7hV6mYknIVxmZ++hxtI2ITOeaVxvzjerzc7kam4Syee7VxxLc55lvUiLNzBG4kx5qGMYX9OXEEhCuEsKP9LZQqPgOUghZh0dLTLZYi9ueciEFv4pvpYry9neEWe0rzYkkFYVzu7J742w2WqjgD1CgWMhsmUWmraQAVaxe9gERsGsexqXuK5MHJDngUVttLb6zWTzx9lIKNExkJ4VoaanARyuMScRt/sCenFtb5NCK+0jbr4Iq+/q/+ScNUWmMsMxI1trT2JwAsP38/jxnlm02QANyyzAJy16m8+N+sgSHUZJ+anvRlaNweckuGrmSSR8k/pdDWqnuT5mrnK75KhteDYURS2gV44xnrbraNdLGJjetlhvEah3q4yBW2AzTGicn43lfOqRxZgQTRshJabfgvD8wSpeaoGrkM+QmLQ46lCSYqnJt4KEueu/AFdVYTZIzgHFealU4fECJBa9CiOYctw0SKLrHrkkDgMel9eQjRI7+rMDW3w2dTDdFR3NKqPvUFp82GiKncs+W1a1s4J7hxmhXFRpTJhlsbml9nPct+nHU4vVQhOco3qu4S3hHI6E8MivcQwC76DeDExaKNyZkA2w7hkfHAUzrxDl0jCUdZtdxHCg1tLNuoO9tNq1VntMzvhAJw8JasuYYWw7LVs7F/jQgYY1Jlv6snD2FfMET7W9gGZk3XCNfCyPS/MT1Dm4p3GeVJ+47HZJrWl6hh3ELc0epajiQrqULqKTPCv9RXgBciz0Sadb61BtqkU+CrSaNunkQ1y0V46QqNDWTapJsA+JSobSnkSsgvo3sgBLxdvt1tiPGnnMeCFpVao0riQYlPuJw+Kj3NqUmp08v58UtOLoAaLRzBjVSGJSDbDCle1RJGrRUy+BDyZa9pXBww5LB2R9/IQ1deHBjoaND+zFengdTSP5p2OPWavVOBZhw+qgtSaB6rv8sMNryHCZvvOvu6xTxZVDL5dpC1t7Shdvnmkdynj5imWJfFkzVGnvdXnFOO1DJxnQURNuNMrLnm4AZ/NyC1EisR9QK755GzCdnjB3tMScwiUi77cF8EjTPMo3wF21X3CszA0P6R9Ysp0hrz9vkbGRssQIjyZiwQwk7m2BhZzzJ9ue8AL0Zw0ikXS6wMDAAZrlkGMf4cqtktXiwFHlmBaLYwyf405LmimJE3/qLImtf0LErVoGkWpxjoJxWz5eLU7de2O8xWodY1O3cQckluvOaM03W/LjF70zXJm3+1FIACikY+1B0nvkr/RxY6dXW1u8lCrQLbnKlfUWdA71TMgrhfhG25itpMy9ZgsHihKKnPGWvYLAM9djxgzYlSNUf0DVEGZGeN/UkP9FbbjekI7b0vf9rQvE7jCXytzSaij5PTN9AJ4SrBGrkACvULjBGUjFtGcU+iz9BM34RKSh7zR3I8qIlLFr7GM2eUxF3Nq20hvvhN7OeMBwQUuePNPVmzg4nRC8X8iRWUxHK+o956VS0NWCH685nEc+B7QskVlGgGZHRn7Cvgnj6rSnOEV0jCexq7B+NojHgVXpkEBlH5z5zgtMTi2M8Vngowf8l6kkLU/oUIrjHpZ/R3Gaiy+QmLJy9Rt76tYRviTGfJuivJu8DOMeDU9xhw3OtNeGYph/vBtWr479ElgSTbyY1IWNuXAFgxQxIPZkN0G3y362KhUVZ2Ji7xqV5E48w6nGFaXi0rG/B/dXA4Eh8F9hodhZM9DxeivRV4esXqmaKpgpYuCS3bVK4ISDUKaOsnEG+3bj91P3gJaJJR+DJN7UEPDKcYDlUsRKXNrLkJ128m3YGIGGXvxsw9S7vagVhUmb8AsNgSJfcjmbAG+avA2vlMOuoJah54NGg7+eBj+Ywhaa5zLC/w047ElWljopysPH9Nr45nxSF/EE6tdNpO5dLjwUWFjJgSQxbGcjniNUwF3PwZ2wsqofhPiPb8bcxX5n3aG5fZ+Yk7G9G2sY90DUsfdegxt5DHbkC1x7X4OgQ64EmUGGaGScIdj5RyFeCHDhS9sGMO1PoxFvxZZEz7DDT2/UwRXANMZMtBbB7yyw3wOLlKdUBImkJEHTjyWT4eL9ncGdrlIcBBNbf177cBwCiQuT/KtBDElXwm/dDRjkGDH0R4Si4LS/W15TuKytU5d0y0GnKeXbYkImSdkg1xsQia6VSHFQ6btEZnLt6RKpeeDc1pees6nDBlM63qDJ03XT6UNRxUckqTEH9lBwupOne3XrFyOBgpetLsD9Hxhuq1aklhYbdRJe9k/4ki1nKoKPksvk+GzVubD0gGU2bOOfdXLwR846ekr6lYHnH4+IdUj03lFTh3ZqPrEKm2g4RD+/RqTZzeoRDBMZSpFfDhqBCcTXAgL81nu0NZy3NMAnvTe/Rk1H4RmMynCmZcMtR65Gyc8elAtnX6zG1Ld8ovG4Fys5qlQNnc1koVqXDULxG7PA5As0KKtoWHyvhPF9OqIIUpQoxAx+ch47zWujw9JEuYJWsRyahP8rAKVuCwDZ9EPYf1fGDraZ+ctd1AuSWyP4QWH3eGatJIVIhT3pVRsCFAFg+RwEP9LMKfQA38XfcidxtG4F35sKB5QFTijti6Vi4dRTN3c/4aceDko0H0/AXW9ca8/QIdvI9WVJ7R0i6RKeG6GUupsbHIE1TcwDhDv6F+BIPXxSYak4ddO2y1SgZJcr9QBcfGN4cYckYAaBESstsYoyPHNSN6ICLkyvO3QdYA7F912M0JYAJtWrRyI6mbws3/ekjhNCCFBMUR5l6WtmVuXbV9JEdXsjGwgctv0+gVn8qkOItC2nsJIU0mJ1cfrb+Aj554Be8EhMtJbKfDgFQ6VMV3y1fkflTLQURdVJk7P0DjBE4oQkIToWfRzo1govcd6kkdbGHw5CmuKC8gT5QQ3v07zjbQJRieViXtVGz86tIkJRxGLNREm1EBq7zretTKJxxJxfa880jNz+mEe06ZQxgc3mNiZVyv9ea3G/92sNOeQwcMcgTyG8gG1UBHgJf8ibdn+nNJ2Rvvb3VbQSuW1TnyxxxsSYAzju1DsahiM0EexDCuGXVEAJ5fT3oLyEFRLdcoazGFI6TOdzWnmc3sGhpFaQ+CQ4Gw4B8kP/siqXOGAQDpyim3/buaurmjwxaMbwiUQbR9LR8syIHFMJNIdyFeqLRs34mla3aC1C/jfyIJg8dVW0bt6CDt2qWcURV4BhOkpDgGXQhzfyNI7BCAgsqlTQ837trWFpJ0Ky4nC6hVGoa9wpIaEU2NJq+PJlpXb5luf4TPUZ86tX52Jt+nO7ugkJOPG7zUr9IGNlQMpNHinlq0X4PjlXSLeeQVp89U5kjEvl/tLsBUJBKO3Qay36WBrvv7CIcR6nvw1M2SzHcuI3pTcC6ZauEsF7dLyn+Rz8OqIusYrxd/bNrO3mCXYs5U5GVukrl3o3M0Y+tGqAHCM2Ehs2eSEHK4WkKXToleHKbhJCkDoJ2hh/5xBoRzaEiM0IFK9VmU3SuuSDEoGYr3wtZQ/+b/XB0C/XxT8s1cjdEJEBDLQEAHhqWVjPoUcgFZy19bC8LRUTu0Yj6JZIf++v6Ct7uG673790Okdag5gR6SyligSufoTQFdIDABkz0qrDLxCHN2HqMd13dK6hgWN8YljNiRk1RMl/idBsYhwFkDD0vQT3ZlgibZOJLShpPWocOkpMNM+3rmHnSA6Y95P4dVMlUxZaJV2IsbsSfFVYmHowhyprZS01Gs7nTUzyneJByW00j03b6U9Rr/JOPkqiklqwyd4BvibiCGblp1cNbzJEfcAmFxjYAw1MleSC6dllKz3zBNGc5XTCYdaBK3Tp/kWmlV+eLotXHmUvF7ByoOyqi+A1J9ZdhHitv6JrXCXTvChlGBNcmwpHgK5Jb/3Y3AyE2l+k/bZlzE5GSnwAXeyiHwgk+QK1BzFeOPWkcm+gx6W1iXXVAVNJYgjlWBdM8jlZzornbOlh4D373w8X0IdJ/L4ZroAwHlHaET37E7Q3TxZvBy/cIsW3NmC5xSq85uvf0o3/uzDfSnoYqBYU0nY/lgQkKrGGzjWmbun8BLHJ2BbNV/pEzN9cj2FxgPQ+eUl/BSEY867QRXcSsiRl6alGX9bzDPuHoaZ39zqHYEXVBm1/WJlMoDP7y2cStOj4Y9IxVw3HAg9zUKSB8ulDYRjaOZBg54bgf1mGjP8NmXfQLRlY3xns8xzJQcPlM1tfY1ClH6FbTBvh8Lis0vc/J4KUfbm3kwbEOXsZdnAPSkpfdW7KWX2mfMxRKTDEqeq51gB+QmNxu/1hgAokvZlWFQuNK8PmM4e34LsK/GwJ8JWjsn+WmhU2EkzV/U1gVwY2oUGHgaFbPnQ59RkaU24woBsKtjzjgNmkepfWew2Xlaf59ccTqOawNoyTAyZY8uT20MxhMA7gQ7Z2VDaSJB4uus6q3SWAbUEyYzXNqYrAysORG/WS2eZes8ipnzbiERNgqKCEnnlKdI4lbrVDyDjvSAhRdWijz2eavhNlKGw2z/Qknzjm7ObrvgDfgdDa17aW/zOlGFZyzra4zn4IA76+u6SjoeXrXp5hv+FINO6bHRPXLTHIsb+V2WWOASUo2NCok3t0X/0H0jCPDXqvmOHCk6LCKATdpqMctSNb0T5VRMFT396K0UssQqiBJIFr5884RHDvRdGyONFgQGCymUky1kBH3ud8+eF/pXlEc4dVsQ4F9gTFW2cK0IFo4pcdnOvwUDcM6fathCAjDMaAHMM6aVEzCBMRMgg7oT8IQRh/8xlaiQSEkgqsWmqyB1JPPo5Y5sXtTGZwtsvLxrvhNR/PwLgshla75z8l2pRopalS2lkpSxrgCP+ubR5mJDQt3WPVmuIwvPsxQA6mmdzJK9IQ/nWVW3NwVFAGSFYKMyXy6ObM2q4PqGTtVcDfl/Oael3rECaa0SaU0iTJ/rx1513vX9YuWf4JC+R48i3LYhHqX340hHyFvQrrKaOqgX6wofuxXKOzQ28e/QhxxL+bTa02GbBE9CO/MJgXkJphzH03YK/Fdl5t6AGxmZuNGaH+dZG9SZqK+2H1r1wCzmj3eM5Zqhi+iF7PDPpHCLu+WIOUBzZwuIhDbWL5u1DCeWzEcgxCT9h4zpJbUoTAUgozeABOzKv7YAmIulmWThWXxh6JB+2JtObQpVS5+l4oYYJGRNIqAzm+bCEQEE1CKg1RMzayQoOCTluydnR34S1sKO1bbY/jS2XTjKROyj0GZlymhJMLltcB9MC6EiaYEF47aG43qFDNf/4bsLvQswFdhor09QJCm81ht316TpbckYIolili60+R0J/Ig1OrGRNhsz39S9e55rx7k9ZloNG5x6HpwnU3KREaym5s+QdlDzWwjDCSYAQMLHuaZfb5bq+AXRT+HxaDDVPy80R1xi8r8lzf3LBWZUgoJQQgJ5Nh+nOCxf8ouM71jK0DPlorNShjebyOVIeQGg462riP0di5TTcjeZvf1htcIJ06xo3J5K5XpZ/VA27d3a8esZedxcfcPMyr9CVu0opVWeMZMJ3FPVbSPwELcDqElpeeP5RrRqlIrBUs3JIpdNycML3fA57ExgVSpa5JJCbomUU63AW1L8a1NS/3hNDcFcHLCT9F7vP8qnzxhehqWhJgEKw49RjvheoMyWZk6dGiyT9J2VH43QMnlV0aJxyoPfsN+jQIlLjdaD5Xjs0pJMTnAqh84RCU1ZiH5p+WogGL+UdYMKZ5O9qKio0qs4TrO+l1HxUIrDnwPUyc2aDNgr1gSKSGWSWwtfx464hxQNbYPshc7CQBKa2HkmzCN/ol4tQ1XIhT16OWuIMWcuLp37dDWKxIUn6tiznWFnez/Nqumhi8RA2rFeZwptofCUP/8tkKffJsFu6LS0nSQKXO1jzp06Fo1KRaKpsSum5pin9Od79h8kIS9XAw8fEgZGmaC9HQ8s4oMZ0l1yHiYTYaeyR5/c82aI5iyXmV0hAqAOITHBErtoIhM6Q4kiIIaCF5e2biZNxUsFrtf7Yi59uPnKSGpBu1/u94biGeNf9sUd3zMLGry9GdjtwkocdAUWbU6xF+A/NcDp2EDJs4RtFmp5u47+gf7gSJ08qJeZ/dB99Kfg892XRh/ntkXIpVditveLl8THlZ+HWf8mBA7D7SUIfLxSrPmuTlm88jEKMJLCxH5WS8FAEzNk86zQHAz6mQfCPK33cCl6I5WOZ4oi1eYc6FgXfDwXzIad6eWiPK6/72eIXv9JN3v6duI/UfSciX7EVznR6+uLqWhXOu7OwEU6OowyVGXLJIZlprctCsK5kXVAo33qe7Cy+ydyWzd1w9aIE5kPlfNCsb4iLC7XhzjQohYnVZYBYf+Qlh+nzscnkJZ8EkHra6L/Y8CwblHkYbXjQXbxZJmJdGNv1+vm8WYnjQFJCBEviTib9mjIKdjEeGfDy6Dg0lrSmAifQfM2KvIxWh040h5/6iUiQrUQTYrP/78MYN+zDKtV0qWilY802OrC5nzihM6pn26VFRdQJ+HggtJaa20wq/Pl1zAglDbmDFpAKrcen2MgqDrO3po/Gleq43OCB3OlKGeg1/0NKoYmRmYtdPzOvEezsi6OisaKgdslZ2IJcd+8IdMqFDhKvsjowSrCqRTLcaJ5Iz+hBxd0XMHn9gBdpFNBzCYX25zV+BbqmGk0HTJN2LYUYkw5bnAJop6cKG7lTAPXN1WwCheoRvVlK1zssYsNi9lGhI850Qc8LU7VIJILenAAHDrFIcZj0H0v25GORPQ1VeKdteuyJFMajRfiqF0W0TUHO5KEQDNs/rBti2qRHXcC2C6mAUvb4gMP5+jbW7bcnAstYXPefTITf5ncrN3OWDlTHk5LaHggLe7NtzDNuiUrmtjGaqEWYv5RE9CBKsWCqyDW0qd+K2ONxkWYEvdMf2FcWsrQXTKKOHaxAZx2IJT++zRurJSqs9u2tDRXa4IPQc4UlvuLavlwkmlsuXBzglsklXd1ZV48WCyrkwgDcH+EQwRFSKkjy5JUC+UrIEGgwolrL1yiiZZ35Al9EcfLIsixqbglVKP/hV9Etc3Wh9sUn83yZERqxAkp0OPagZuhyQeadVmMZUdFkuz8jHOabyF3TYaNsJ5LsO2XT4efKFtR1AtDU4gsK/wZR+K5HvoiSze2powfBcMT0renwrWcjwpwRZGSgxeDrAH5b6HNirGB9aBXRqr0MGZwB1D8YKZ1OKBxazwMfMoJDBtb6+TKJaYM7cNCrF+mkecjNP+adYA4Ck7IwtrO4DIar6Cyoh/0JTHSnLSPGT4870NLrKJQ5X4PcAOvN7+sMyNUNhFiBmBZWa6ieXqPsoEKbLv5FGV2fGYdhDEttVQ5gAmHqj3qdv12T3NfBleI1Ugsgn386MvRRsX8NvduY9aTDGRLQ4eT2b4RiI/PFJHdSSEXCGnSbEYcorM0xQS34y/sw4rIaVubz3STJdcx0/XL/6adLbjSHeswidvrC/2QkJ8U6D1/PEBXgnaWAko7bIm4pa6o4ls0PgwysfiUxmB1zn5pCL0RUN5fR8tWEp62lXaiVCVI2ljgq8ofPs9B1SbHw1k91CyeuVIP/oxPgtH6trIAr9qm2WC1Ck9xm5zGpvM1CsLyPCu2GDizuiaFN5ch6kSQ34j9NerC7LLJjFLR1cmByNUue9cAvsiPs7B+xDen2uXSOMDrAAB1/ZdAlinpfCMlYXDwUdLIm+sv+wqEJpgh859hUTuqtNwwr03WhLiy23rLPq9rg89mmrpralpi1s8UJ/1VRHLsKSqkM9aGA8W4wxaMiEpqH4pewm6DL/xZg2wOHyIHkUqbRhRuMwyDb6mN0huKFKEPZx+3aDDhLdcHuqjVxwg2aBjXsI4d4QcPT4n+1IjSd3ZxM78wfnmoK0RQYa6cEaIsYCiIc707g4iDgdc7xvzDSnAzZGuDjYlMSXtjP+XvQ7axyOkdGUoRutYQxUclQql8A+PUbe4Lq2nk/Bqm2OjQD+JjHy8HiiXqfiUAoimEIAXLXoUVUPEkfxi0aoyCerR/MKUmbJ8jxnIqgJf5bYSuDx7MB+BJyq7BZeGG/8miTnqDBtmKImz+u7DErHpcd//U23Uok/qcJN8BVHDFcatKvPDQi32vEt9GvvsYdwvUqrXZ3jFjRMfT9KGLXnM5v0uyJKz/Q73qztYUR/31Qu5ge5VBgRjkCRd++12g3wLo+BvV4n/YIoPo+oAIwAvyUhy2+khvY2f6hq1m+kmDFVjPVj1xsO2rfCwUUkmqTVy1YDPYYZ+VtnGhDli0Nl37aezjZr+Lq1yHUbLSaONlddKD9P6gZCBBh98iVTf2+PqRbiEgJmTcW3/RyEyXq0rQQwhfORz3eNGa2k4gjWoConIsodhFm2mw2uPfgFo8nBK59lCjNelQT6bBtfMtyWQN57yeXqDKXsIWH6iFborjhZhivQezxceRFXvYeonOlCQCEDuNhF3bXuj9Dv9hhioUJHXjpdz8ElJkNzBmnWpcdwkgkJUU2GCHiwFwYLOMaZ5Wty57FydrkVqnZaUBrLLOxzgEt2ZeLewh8PMP/fbGBV0p9e5eaOGMDOV/xYk6TRkCettQwoYxkGUOqLris17XWwU2Enl47/SLyiBNvUClhcd2Cojg80XME25D6BF6e0UgjL2t/Nq1LQMBDTyJ4klJ6HlIfbYDvqUccDx+5+u5pB3ce1WzBhhbuPofj1ik4fMAe/+ueq0jbKBIolxUeFT1HWg0ayNGdv56SApzTTWv+6apSSwZjVsyWzS3WpU+6UOh7QquJmJMrNM8UhNCr5HfM2SoWRvyQFjUsJfri6rctSLBtt993SNN1aklZgzEDyt+zfbtj1xeGAw5SCjCuTjhwj7mQp4h6O8AO13bT0R7m0jtXsRCm2Ckdg4PJ9goVHsdBbEVJoIvJvrIoSpHrPGOA/m0mDn5aZHLvs2oLFjPzUhH7jTOzPqYh0hhDC7YXXF9T41zzaLXpFMIgOkHEoNVcnkxLh6K4ElrvQNgZ1IoqSdkcXZ1a2H9Abv6ZRMMESDd87OX1RFlGq6PGRJfdwlmY/QhgK0YI8FaHWZL+8Ssh8taVM8SJm7l4lVGhH834+8FYhkjfz+w23jxUIwaFUMGc9CB9oT+CmVjDnMu5f3VsbbtTfGUwMARCDBD86e8/48ARAxsyf8wgAOunUZI3sKk0K//AfV9CdJM4OsKIwyaBUK664nW7/ybAYIbqEVM2Y+K6u4TdfYbUk0wSPB/7tHAkGUkg1cPvP4yyYsVogmVOOwt3zbRAQoW0G1m4XZIKSPnRhDeS7Aj2j9CChDNGs5PzE/VFid6KFrg+Ijs4mv/6c33v1DrYKD56NvqEWj/LfbxBatEOlUc3AtPNvdr5Z7IwDJ6gWnVUYvb8qmqUjAwOXvOZxLOuayln817QGy1QKDrYGfHceEodZRpqgiDEF2E51f6Xf6FPP+e95NGuaBnJMmwuy0KaAZuRdkT4Opfx7lnLbCdwFotRu4ZwGL/rKgByPOLp1b72rpmuoeO+U0Qbn8BKauPcOF/9ZwsGq/p6Ud8cYONAsvFGX7SVD6WDrFwAatR/OExkaT3WS26DkJGREcEBV6ZwBhLuOSGDK7L0cNh9N83HYd+lZDJz3xMkpeJo/JXGmYitIHRw3/vXyFahXPV8JJSnR+QUnQefmKFoUN9kDn4MpMpfif161ZbBae206VGeZ+Bz2mlWhxpQ+V3mrQhh5f1g+H6fwbg3UUMf7ApMEw/DiPl83+qhwTBvOIbpKBnkJCTuMLEGx2bAl1qobwlBFD9nbC1vcurcKvTCWNn7Xq6vGGZ9DwjLAOR6qfzcSe1oPC35jDJObEHbgHbOSYWH2xjZ6UQxf13MBr3H6zeOyDKRDhoabEiKfW/TEIay/gX9xu1HMzjh7n053ZJzOFcZDklxCAk3sicwjEZAsLiqr1MW6w0H9YaF8Smli/fU0hBkrJzdR6Vc6FHCYgFmkAtx4527lP0oGm1B3JELZ7jemJ8wrcT8Sw1J0HsSvzGELsH7hRLoTRlHzepAajdpEjqIF+Ox7CwgNbQd6TTS5ZNP9s/2FvAit2JBpoojtjyHMy0e4tosDrhBLMWdc2dnVpARXhpoGdSaS2ZaHPPzauU0Llje7eEpIP+WgBNP9HGFFV3RWAQNRVLiuTCRr416n5QeiW205GRgMWzzmPDmEafx+mDOzS5Q4+J4aaq7mNvvrnbbBCvPFgjAnmCb9iU4VisaTfd421m9VKeu3HHhUEWizGUMpgDosvBUrO+cjhqx8fP1RHVYcIa4svu7k5X0r6MGsOPPVmyk3Xy1Yz0yA4U6gVU2M1S8ZcWmsHRJ9y867ihn1CCB82Id5gbUgh5VI4ck7qiAu42esvwyTJyV3zpqpan7TAhILyU71Q/+iDqwG50Hp/Ge6gAUQ0tVRuJCmc5m6GI4PeKA8hvc3hmBPn/pA4C9ERUKg+nnQOTJn3EY0y8gjM2PANbJ0vPYZu7XGXHkQmkLGKbJza37Ik/r+7ZJOuwGcxCB5yZp7tQ+3GJ9RNE+QBjk2s/0SoyA8h0xtafqRehp9TgG68JKpwvYSjsl05Nh4oKu1WjP4MLd18ASA+1ui99awy7CItIMjOXv57YCSLM67945Ve1omuAJOr43IxyUBi34TAw9pqdDnGmfjGqlhI9lid2jBQxbu4G5ECGzufkn4gZ8Nd2kCJHO+HRQ4tkh+C47h6QwQH/3gvTjKGPdHwX4C8m+qfLcrG/FWaXGrq2t8ceCgvHfB0l4AnaOtxGkRz/HxLRvbGQu9MlQqjpI7TRqFIt3Y+j3abDXlwlfVXd/EvHY9DfE5Hvxuq3mKNNQ9mOczt43IeLIUCDai2q61oxdZBmNyk+PDz6x1N0QyZqsePKZMjUzr2I9VzltQlXm1TxgY0byvKrhaJ712u16cxICf+Z9UQTS85rZb9hofhcTgZ5rtYxG8wQsfzmiM7R1etKBt4tij1o5E72TyrrQ8rnqoHwN0cN025AxDlqBq0OgKqVFYjggunMQjjAhW7K055zB0tKWHxwOQXSDZWqfQfDPVFQLJDDllADzQBu4+c6DfeYEX7zAXp1o74ROs0Acuhb5TmNHnQwFWUFOoMdMeGjiItk1ECdcZfNL8dhgd33b1HFtJdYD0JvCGNkzlRAVypFfqKIUffTefb6oBrK3rFUwUNmBxNEUvoW3sebBQdQNCbhWKLSVz5ZE5LWyuwxs32nsHAbp755I98uk48VbRmfBcCYao8K7Ho0z75HmJU4ogI7KR5BjGf+IC2TsLGlPoeoV3mc1ydHAunYMFLKIHQ1Aju4RzjQ2drrR6RvoSrvqBze5qzLQ/mcSWXjwLPkVPHTSAQx34OE+fwGPNMLVnzIGsno9PPG693VkwHhg8YpKYUlNKUAeKHYX9EJT4DzRGIGNtTXwCo9/e2xgC4w1NRQfjUlAjck0gL6ZuB+q1JkaQhdcW+D79+SuKGkn74GpXYdnL+gP1OAw8bK27EDsLV1KHfWAXEmLkC40fMMF2GDzoYt0TZ3ligSyLija0QLoWzLrZmcROohkR31c/dZRh1gaf6tBp7E8NiwopaeVyQ6Oth/IS5oS1/3BImSFOKXRrcrRmWfZnVVslbXtQ9tiMcxAa2EZgwbL98QFkS0BRgpMT5EcOU3wETEZwwPIP40dgRs7wAso43vaffgwxJXrNMQPlklc7YLyWaoT7vlVKqcx75uZ4+4KCGHhA7iwv9m8FhyVHOfPsUI1vH5+vebfQ5PMaIFpOyj3Ey1YmyQvgJdi3k58Nvrx2uSv/vEUt/FVHD3byZ1KN0Nx41NdnoUelkZvkVjBkB6aldcfU4AdllXzY7PerVqRcM38aS7HNC6OPfdWnEHq5aMWfJaqZ+mKJxs8Aw0jcR2eJNlRl02RN40XVoH8gjKbgo+jgpucsj7/LaxQ/n827v3HOAl3m1aWh9wRQkZAcvS9vXpuH/gOwBEDetAssocq1YggpfW8dG47bVp5O+K5jvmVMi3IT8fGlZyujuENqbHSJ3vyCYVZA7qGpeRUapzpVGwQTIPXM+CD1jzDdtK+rT8cfgwPNyzKIyxhPs/oYMmhxd1IJuDm5KYXx5hgmvNziLQGkb5vGBFiUL49UboZT+hYGXubVIUJnxasleGRjYfYLDxQyYGgNuaZsofCzjA5WtPtAT1q2IB2fKZVyRaBagKfYa3xGZs3lrvSAu06iwzWEJH7AE1I+Kz6efR0H7wcdXAzPlheAI8ftNzerSCNCa+pbWBkCtjxsjHe7Cd/J5wwZIOKFVY2L9Oe9pttL+WXYHgfNGB2OhvpzUARZM0boe05gIABKpiWi4AXSOosy627iteJ9ri+nfHkYPbo8tEFCiOlMSX3djQsPxCQRJjbNWZEQW+AhYRfMmao4Rk9zMB7uruePHXU1zD2abDGjUPBRK6OY3K7FKcwhfSUO657BXZKkMe1dQMAO931k9iaCLOz69ezlA+qiGwjb2wtNeuDxfaLD1N99rAariGzSZSVuS+DD5+3FMFcO/xIev4C41nwoGQx74uFMQo92MLO3M0r1ZI/QIAgaACD4nC1fhp4LFN6dm8AuezMLtvvKwqaPtfrOrMyioHNepgI51LOThUzLC555hdNtD1K1fceo3kS4lqhpNQQB+K4/8zmZD4zg+fmwjTCAQJExpgsXJypa2tK52lZ3XR8q8/rybJnMK9frEXIahRFLEN3jkYEpAyV2qajhWTOgf0OsIy5crJEuUJaAguC4VrfBThOzebZzziU1sJhHjQi3FK040uwegBB0PFEujQkqszXwW8/m2F0RHibcvt5ffZ0iLXiyg25hUvc2xi5DFLL94YA5iQHwhT5dLkLFdM55gTrScdtHcSe6/iy0kyE+mkMX3GchhRrqi/JGOMCsGhKVAVnuIFd203vhoVIEdVtRVUWXH2t/2yiBOj6p/pDjf6VGRuamddW2rS9AomtDzqekYgtA13J1ARAITq70bi7XsG8dhI6SgM9TzenzzAbTiA7OQLLXNNRTP8XSlnXpWWgfJpnHgHiDPmqC7ieLIiu1oA0UGtYptdteJKGnPLGRnHd85utNa9KzaMkyv2ijV1tfgDAUMXihA7oJKBmPwJOcd8Ej4SmtVw3OwZYR4DAG9nXra15iDZCv8UZZWJ8cw8GzYF7q5u6M6/qdGv3i7KiCujGoQt2SUSdLe/mGvcaHGacDgs2GFM0Jxd8fJ4VI/bT55B6tHsYgUPW8SpW2zGYAuhzXkUUYf7YOip/bmaCvrvlSZiaqdB6KS3shmv0/TgkGBvmu0Q6Qi3IrcVU7grl6C8BefioghZ7v5H2zJMSfN02wrlJmsVZQIIYtUe69aCWqyJ/hP//+KAf1Ae8T9Dd6WSu2mfrXuVsbt0X0qAaxVA6YaJ4UhuNZ+DH17EoEwPEGIZ6z8PRScqH8s6qvXPOtSPbCMwUI9I/TfknWKmkmQcuico9yhJ9OzEJ04/VGl0QrfdZlLWVp7hG3X34kgRMmGych12svwx+/4CfyQsSqMUTHG2CF4F2udwS8+eYGd9mrl9vhKKSxFey2oQZ6azUvOv5kGdCvG11esNZzHGmx0PWQBP8QMcnIDxa0j8PxeVNkMhSsAzgVGV52Ch041jT3H2jHB9InvgJIHl7XFV2WWM7375Ejiq4MMS2ITOv9DV4Bq1LYyIUWfV76rHjzKN+xsW3HtLN0R/XBz5wURi3hNkxlLr2/6ovdEjVCLMv99z6qPVgLHLyOGbztCtuaTf9S329AB1ut8Ho08cxYok8IKSzTQsBlup4fGrXExahSUeUMglHT6yydHJ0wN+5duj4ns1zN6IMiZo/ZR7fnDzXutQ9foAAPGBTkMAMcs+wQtoA7aWTNX7/r6PEOx8/UzNwXUJ6+PSge+1in/Hrbd+U4Tn3lAIIhGxbN/BPAVsrBPwfypDIDi6ksPk22ArnA5meBjI6aTaz3cR1DBJt2qMFjwsT7zb4yB6jT4UrC3sS8cErTH1vkTxXMwoqU91U1sC0rzi7/6pKL46mWHYKh6B7Oq3hEmNO38X3ubZntHuPYwqnQZ+bFGh/wqzX8GCnm4U8az+k4sqj5tqf/Eqip+oAXZ2bfycbtp2nojpZjc7XQfEWOQxvymErfGzD7My/DvjLauA6C2szbDSW/nxgBn02Ta9RQXNUzETISCYPETbvkRh9aYToxwNyELIy3IwBfq/UjKDidW3/ZBcDHRgxv28QPWgHOfq4sC3B1rO7udbpH5rF4w6KTMqYeMKtwaLZcPISRe+aoIQVoiFXjJxsdAQuCD2e8gz6G661t+8AyJ8+pmruBZmanzyr7qbVhHDTFpdETFwYAgAk2aRmrVkEFMneBL6kbDF+/3fDD1mAN2s4sCVLcoHuIVMAEShfypvDiHv7QcMgOwKI3fNbMsypYXIrrnUlCNkR/dgAK1wXldpVrugVC8znlqw+QDBPPYAFMr1jh25uR7xAHQIxKbCS1TgvC8YHDUar9w757d3bsPoMu6uyD+6IqeV1TyupJQNdlgPvfCsNrOB2ggoBNmg6ZchmQ7eZMkEImWhUFdnOXMwJZ4vpJvhnnWa70aoCU1kFLuPS+S24O2E6hC3NrXzyFq4WoUGVs29uabPgehFOixkV3gX7UzPL+MtQISh+2VNnLqtq0FTZnGTqesAAC2wYPR3V6AAv6viPUByASj3GjALboRTaUXgI6y+5PJmBX/FMetXrSFy6vyykP+9ssahvOTmjJGUA5W+nez4GNe7AIVdAHL4QWMZiIcCdd4sXylUWzQ68xwatxcOgkOUP24WJkJ0AAhfuZx53VePmeBh838QlZZAYnv3Lg5XEiGoEbuLEvJgsxvgmXR/H7LiU0uyXMJAAAFqYpZxgERU1ABffKAhCT0aOjhi1KzmaKH6YbdlRdsLtAekILgGgAJ3f6uGWZbyTp5uj7DHq92QyqpDu9lOQO1eF2eUksoJI5x9aQGLrpXMK3RjXeF2zlBIxfAAA==\"\u003e\n\u003c/button\u003e\n\n    \u003cp class=\"mr-key-hint\"\u003eManipulateur droit inspiré du J-38. Maintiens le bouton ou la barre d’espace. Un appui court donne un point, un appui long un trait.\u003c/p\u003e\n  \u003c/div\u003e\n  \u003cdiv class=\"mr-settings\"\u003e\n    \u003cspan class=\"mr-indicator\" id=\"morse-contact\"\u003e\u003ci aria-hidden=\"true\"\u003e\u003c/i\u003eSignal\u003c/span\u003e\n    \u003clabel for=\"morse-speed\"\u003eVitesse \u003cselect id=\"morse-speed\" aria-label=\"Vitesse en mots par minute\"\u003e\u003coption value=\"5\"\u003e5 mots/min\u003c/option\u003e\u003coption value=\"8\"\u003e8 mots/min\u003c/option\u003e\u003coption value=\"10\"\u003e10 mots/min\u003c/option\u003e\u003coption value=\"12\" selected\u003e12 mots/min\u003c/option\u003e\u003coption value=\"15\"\u003e15 mots/min\u003c/option\u003e\u003coption value=\"20\"\u003e20 mots/min\u003c/option\u003e\u003coption value=\"25\"\u003e25 mots/min\u003c/option\u003e\u003coption value=\"30\"\u003e30 mots/min\u003c/option\u003e\u003coption value=\"35\"\u003e35 mots/min\u003c/option\u003e\u003c/select\u003e\u003c/label\u003e\n    \u003cbutton type=\"button\" id=\"morse-sound\" class=\"text-button\" aria-pressed=\"true\"\u003eSon activé\u003c/button\u003e\n  \u003c/div\u003e\n  \u003csection id=\"morse-tape\" class=\"mr-tape\" aria-label=\"Relevé du manipulateur\"\u003e\n    \u003cdiv class=\"mr-tape-title\"\u003e\u003ch3\u003eBande de réception\u003c/h3\u003e\u003cspan id=\"morse-duration\"\u003e\u003c/span\u003e\u003c/div\u003e\n    \u003coutput id=\"morse-symbols\" aria-label=\"Points et traits\"\u003e\u003c/output\u003e\n    \u003cp id=\"morse-decoded\" aria-label=\"Lettres décodées\"\u003e\u003c/p\u003e\n  \u003c/section\u003e\n  \u003cdiv id=\"morse-tape-tools\" class=\"mr-actions\"\u003e\n    \u003cbutton type=\"button\" id=\"morse-clear\" class=\"text-button\"\u003eEffacer la bande\u003c/button\u003e\n    \u003cbutton type=\"button\" id=\"morse-replay\" class=\"text-button\"\u003eÉcouter le texte décodé\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"morse-exercise\" hidden\u003e\n    \u003cdiv class=\"mr-actions\"\u003e\n      \u003cbutton id=\"morse-example\" type=\"button\" class=\"secondary-button\"\u003eÉcouter le signal\u003c/button\u003e\n      \u003cbutton id=\"morse-hint\" type=\"button\" class=\"text-button\"\u003eIndice\u003c/button\u003e\n    \u003c/div\u003e\n    \u003cp id=\"morse-hint-text\" class=\"mr-hint-result\" hidden\u003e\u003c/p\u003e\n    \u003cform id=\"morse-answer-form\" class=\"mr-answer-form\"\u003e\n      \u003clabel id=\"morse-answer-label\"\u003eTa réponse\u003cinput id=\"morse-answer\" type=\"text\" maxlength=\"32\" autocapitalize=\"characters\" autocomplete=\"off\" spellcheck=\"false\" placeholder=\"Lettre ou groupe entendu\"\u003e\u003c/label\u003e\n      \u003cbutton type=\"submit\" class=\"primary-button\" id=\"morse-check\"\u003eVérifier\u003c/button\u003e\n      \u003cbutton type=\"button\" class=\"secondary-button\" id=\"morse-next\" hidden\u003eExercice suivant\u003c/button\u003e\n    \u003c/form\u003e\n  \u003c/div\u003e\n  \u003csection id=\"morse-transmit\" hidden\u003e\n    \u003clabel class=\"mr-tx-label\" for=\"morse-transmission\"\u003eTexte à transmettre\u003c/label\u003e\n    \u003ctextarea id=\"morse-transmission\" rows=\"2\" maxlength=\"10000\" spellcheck=\"false\" placeholder=\"Ex. APPEL 2A2\"\u003e\u003c/textarea\u003e\n    \u003cdiv class=\"mr-actions mr-send-actions\"\u003e\n      \u003cbutton type=\"button\" id=\"morse-tx-play\" class=\"primary-button\"\u003eÉcouter\u003c/button\u003e\n      \u003cbutton type=\"button\" id=\"morse-wav\" class=\"secondary-button\"\u003eExporter le son WAV\u003c/button\u003e\n      \u003cbutton type=\"button\" id=\"morse-copy-band\" class=\"text-button\" hidden\u003eReprendre ma frappe\u003c/button\u003e\n      \u003cbutton type=\"button\" id=\"morse-copy-cipher\" class=\"text-button\"\u003eReprendre le code Enigma\u003c/button\u003e\n    \u003c/div\u003e\n    \u003coutput id=\"morse-tx-code\" aria-label=\"Texte en morse\"\u003e\u003c/output\u003e\n  \u003c/section\u003e\n  \u003cdiv class=\"mr-status-row\"\u003e\u003cp id=\"morse-status\" role=\"status\" aria-live=\"polite\"\u003e\u003c/p\u003e\u003cbutton id=\"morse-stop\" type=\"button\" class=\"text-button\" hidden\u003eArrêter l’écoute\u003c/button\u003e\u003c/div\u003e\n  \u003csection id=\"morse-memo\" class=\"mr-memo-sheet\" aria-labelledby=\"morse-memo-title\"\u003e\n    \u003cdiv class=\"mr-memo-guide\"\u003e\n      \u003ch3 id=\"morse-memo-title\"\u003ePense-bête Morse\u003c/h3\u003e\n      \u003ca id=\"morse-memo-pdf\" href=\"data:application/pdf;base64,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IC9JdGFsaWNBbmdsZSAwIC9NaXNzaW5nV2lkdGggNjAwLjA5NzcgL1N0ZW1WIDEzNSAvVHlwZSAvRm9udERlc2NyaXB0b3IKPj4KZW5kb2JqCjcgMCBvYmoKPDwKL0Jhc2VGb250IC9BQUFBQUErT3BlblNhbnMtU2VtaWJvbGQgL0ZpcnN0Q2hhciAwIC9Gb250RGVzY3JpcHRvciA2IDAgUiAvTGFzdENoYXIgMTI3IC9OYW1lIC9GMiswIC9TdWJ0eXBlIC9UcnVlVHlwZSAKICAvVG9Vbmljb2RlIDQgMCBSIC9UeXBlIC9Gb250IC9XaWR0aHMgWyA2MDAuMDk3NyA4MzIuMDMxMiA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyAKICA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyAKICA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyAKICA2MDAuMDk3NyA2MDAuMDk3NyAyNTkuNzY1NiAyNzUuODc4OSA0MzYuMDM1MiA2NDUuOTk2MSA1NzAuODAwOCA4NjEuODE2NCA3NDAuMjM0NCAyNDMuMTY0MSAKICAzMTYuODk0NSAzMTYuODk0NSA1NDcuODUxNiA1NzAuODAwOCAyNjcuMDg5OCAzMjEuNzc3MyAyNzQuOTAyMyAzOTAuMTM2NyA1NzAuODAwOCA1NzAuODAwOCAKICA1NzAuODAwOCA1NzAuODAwOCA1NzAuODAwOCA1NzAuODAwOCA1NzAuODAwOCA1NzAuODAwOCA1NzAuODAwOCA1NzAuODAwOCAyNzQuOTAyMyAyNzcuODMyIAogIDU3MC44MDA4IDU3MC44MDA4IDU3MC44MDA4IDQ1My4xMjUgODk3Ljk0OTIgNjYxLjEzMjggNjYwLjE1NjIgNjMzLjc4OTEgNzMzLjg4NjcgNTU4LjEwNTUgCiAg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ZXNjcmlwdG9yCj4+CmVuZG9iagoxMSAwIG9iago8PAovQmFzZUZvbnQgL0FBQUFBQStEZWphVnVTZXJpZiAvRmlyc3RDaGFyIDAgL0ZvbnREZXNjcmlwdG9yIDEwIDAgUiAvTGFzdENoYXIgMTI3IC9OYW1lIC9GMyswIC9TdWJ0eXBlIC9UcnVlVHlwZSAKICAvVG9Vbmljb2RlIDggMCBSIC9UeXBlIC9Gb250IC9XaWR0aHMgWyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyAKICA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyAKICA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyA2MDAuMDk3NyAKICA2MDAuMDk3NyA2MDAuMDk3NyAzMTcuODcxMSA0MDEuODU1NSA0NTkuOTYwOSA4MzcuODkwNiA2MzYuMjMwNSA5NTAuMTk1MyA4OTAuMTM2NyAyNzQuOTAyMyAKICAzOTAuMTM2NyAzOTAuMTM2NyA1MDAgODM3Ljg5MDYgMzE3Ljg3MTEgMzM3Ljg5MDYgMzE3Ljg3MTEgMzM2LjkxNDEgNjM2LjIzMDUgNjM2LjIzMDUgCiAgNjM2LjIzMDUgNjM2LjIzMDUgNjM2LjIzMDUgNjM2LjIzMDUgNjM2LjIzMDUgNjM2LjIzMDUgNjM2LjIzMDUgNjM2LjIzMDUgMzM2LjkxNDEgMzM2LjkxNDEgCiAgODM3Ljg5MDYgODM3Ljg5MDYgODM3Ljg5MDYgNTM2LjEzMjggMTAwMCA3MjIuMTY4IDczNC44NjMzIDc2NS4xMzY3IDgwMS43NTc4IDcyOS45ODA1IAogIDY5My44NDc3IDc5OC44MjgxIDg3Mi4wNzAzIDM5NS4wMTk1IDQwMC44Nzg5IDc0Ny4wNzAzIDY2NC4wNjI1IDEwMjMuOTI2IDg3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LjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggCiAgNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDggNjAyLjA1MDgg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bmRvYmoKMTkgMCBvYmoKPDwKL0Jhc2VGb250IC9BQUFBQUErT3BlblNhbnMgL0ZpcnN0Q2hhciAwIC9Gb250RGVzY3JpcHRvciAxOCAwIFIgL0xhc3RDaGFyIDEyNyAvTmFtZSAvRjUrMCAvU3VidHlwZSAvVHJ1ZVR5cGUgCiAgL1RvVW5pY29kZSAxNiAwIFIgL1R5cGUgL0ZvbnQgL1dpZHRocyBbIDYwMC4wOTc3IDI2Ni4xMTMzIDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IAogIDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IAogIDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IAogIDYwMC4wOTc3IDYwMC4wOTc3IDI1OS43NjU2IDI2Ny4wODk4IDQwMC44Nzg5IDY0NS45OTYxIDU3MS43NzczIDgyMy4yNDIyIDcyOS45ODA1IDIyMS4xOTE0IAogIDI5NS44OTg0IDI5NS44OTg0IDU1MS43NTc4IDU3MS43NzczIDI0NS4xMTcyIDMyMS43NzczIDI2Ni4xMTMzIDM2Ny4xODc1IDU3MS43NzczIDU3MS43NzczIAogIDU3MS43NzczIDU3MS43NzczIDU3MS43NzczIDU3MS43NzczIDU3MS43NzczIDU3MS43NzczIDU3MS43NzczIDU3MS43NzczIDI2Ni4xMTMzIDI2Ni4xMTMzIAogIDU3MS43NzczIDU3MS43NzczIDU3MS43NzczIDQyOS4xOTkyIDg5OC45MjU4IDYzMi44MTI1IDY0Ny45NDkyIDYzMC44NTk0IDcyOS4wMDM5IDU1Ni4xNTIzIAogIDUxNi4xMTMzIDcyOC4wMjczIDczNy43OTMgMjc4LjgwODYgMjY3LjA4OTggNjEzLjc2OTUgNTE5LjA0MyA5MDIuODMyIDc1My45MDYyIDc3OC44MDg2IAogIDYwMi4wNTA4IDc3OC44MDg2IDYxOC4xNjQxIDU0OC44MjgxIDU1My4yMjI3IDcyOC4wMjczIDU5NS4yMTQ4IDkyNS43ODEyIDU3Ny4xNDg0IDU2MC4wNTg2IAogIDU3MC44MDA4IDMyOS4xMDE2IDM2Ny4xODc1IDMyOS4xMDE2IDU0MS45OTIyIDQ0OC4yNDIyIDU3Ny4xNDg0IDU1Ni4xNTIzIDYxMi43OTMgNDc2LjA3NDIgCiAgNjEyLjc5MyA1NjEuMDM1MiAzMzguODY3MiA1NDcuODUxNiA2MTMuNzY5NSAyNTIuOTI5NyAyNTIuOTI5NyA1MjQuOTAyMyAyNTIuOTI5NyA5MzAuMTc1OCAKICA2MTMuNzY5NSA2MDQuMDAzOSA2MTIuNzkzIDYxMi43OTMgNDA4LjIwMzEgNDc3LjA1MDggMzUzLjAyNzMgNjEzLjc2OTUgNTAwLjk3NjYgNzc3LjgzMiAKICA1MjMuOTI1OCA1MDMuOTA2MiA0NjcuNzczNCAzNzguOTA2MiA1NTAuNzgxMiAzNzguOTA2MiA1NzEuNzc3MyA2MDAuMDk3NyBdCj4+CmVuZG9iagoyMCAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDIyIDAgUiAvVHlwZSAvQ2F0YWxvZwo+PgplbmRvYmoKMjEgMCBvYmoKPDwKL0F1dGhvciAoUGF0Y2hlcikgL0NyZWF0aW9uRGF0ZSAoRDoyMDAwMDEwMTAwMDAwMCswMCcwMCcpIC9DcmVhdG9yIChBdGVsaWVyIEVuaWdtYSBcMjY3IFBhdGNoZXIpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDAwMDEwMTAwMDAwMCswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChNXDM1MW1vIGR1IGNvZGUgTW9yc2UgaW50ZXJuYXRpb25hbCwgbGV0dHJlcyBldCBjaGlmZnJlcykgL1RpdGxlIChBdGVsaWVyIEVuaWdtYSBcMjY3IEFscGhhYmV0IE1vcnNlKSAvVHJhcHBlZCAvRmFsc2UKPj4KZW5kb2JqCjIyIDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgMyAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjIzIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDEyODkwCj4+CnN0cmVhbQpHYXUwaT8qaVdORW9fVElNWSQlbUJGWUA8bzItUjxBbjRRQFtcZ2FNaFVpWT9jRiQuUGhVWSlxKlZSZmRKM1tbWEphLEZTR0onTFFsUVI5IUEvOVw+I1NfUT0+RyhtUio8NicnamBeTmpwVT1MWDRrdGQySGlMOllASTIiZ3FlcEVBaFM4PGBGVWA/JVY+cDcvJGdHRlRdWyQnQG5fYDJOMyVjOC1YZGQwX2hrazhVX0Q5QkZPM2I6YnJNcW0haSkmLzZkcXRQP25yTjZIRFZbLUVyTzFSbyhtY3AmZSJMLiIwcTVmYj8pbWYkLjheRCRoOz9mLSwtZ0NFSWEqITZpaURoQl5BWzNNcFU+QF1xclRpcElKJnI5cF0kaU9WczlbX0loNTtuTDJCXTldLTNSXmBscUFMTjQxNUdALkxBJUBxbT5yUSEsJ2dYdTxUY2wmUygsYk9fWGRHPF5OUnE+Il5ickVnUj5JInFDaV5OaFdqclxNKTBsUSJKYnI/W2pQWCgpUm1Ebmc1RzEyYmlySzNRJzxwXHQtY21zYjlUSWo+QkUuZlJOX0xYOGFjIiZuYEZcM01ZZVFlVCVEaCxIJWVcK151bm9qZC1OMEFhOzlcQFIkJlpwKj8/cCM0LztrVCYyTlhNK1tqaChrazQydF5KL2VpQy5PTm5yLlhGN05acyomVkwsbC02YDYmTlpeJz1EKz1dajZwX0hmMWkqOCl1S09EXD8sLXM1RFxRLUlYMzZgPTNVRlMpXCliRDJlYSRROytpaSFAY3VqdDRFW3RTcWpUVSpdbEA2XlY6aS5UXURaPWZmXytAXmIiOlhDYHVDIjwjRz00PiQoTktOXlI9NWVuJ2Y3K1ZRJmwvKVJVYksxcidUb0VpKS5vPFRBazQyaDAkXWxJSXFLRDdrIiw9TjUnYkZpdW0ibCg/RyNsSSRyVmRxVyxTKFgnMChAYSdRYkBYMi0/NTI+PXBsYj46M3M1cnBqST8oLz8wK0BUYT8uVjUnaSwrRSFfa0UkS2pKPyJBak9eZURbVlswRUQtY2txNEppK0AqRjRTJWlLZWYwIiQ7I24zQWJxKyRuZ0FjUV8jWENmKCdLIjxGZGMzLlguZFZMSGhmWGopOzwuVjdpKkM8PnFpNz41YFM7SSZKOkRYTHFYcVs/a09yMHVCIS5CUF9MQDthUDU/bEFsNzIzXF8tbilRPzBwMkJcMlhzMzBkWjNPQWdtX1NiWFFUJS9LLTs4XjQqRm1Hak8lJmdQIVohMC9iRCtSW1FHPkIuUGUpW2tmNlExSF07K2JOM1E0IzRSXDw5O2AmMS9bKDoxW1JGR1MqcVpNQTtVMVg1dXInNz5mPzY9cGMiJm4kRWNKQiZAO3FSVFNqRz4sOE00J09HZy5qYykwazltQmQyX1IjXE0sK15FP1ciXTVlMkZKRisvT1lUJz5KQ2xISWY5J1JQdV1XV2glOThRJ2Q1JUVtWDltSDZwZCwoMjwoRy1oRmlZQ2Y+N3Q/YW9JKm5lNiRmOS5jIy0/TCsiUS42bEAwbGIrUVdvZWAtKlhnPUs0LzsrOzlpOU0yQSMjdVA8UjY8JWpLTEY/WUJpSV9hW0BTaXRVKztoKEhuMjtEUWVJWjxRWDo6PT0mKEUkaldzTC9qNjwmcExtLil1R0soJjdlOXFwdEVadTFdSmpdNyZyIzFydCslWUAiPEtzYUwlKSkkMS8mXi5RKTk7RkE1WzAtdVJdTl9wRUwsIm5BcT5qbTpLc1VvSlktNnNAQ0tqc0NxNiZXT11ZW1x1Q0RwM2VsZG9aQV0mJj46P05qJzpuVGxFbUQzLTtvVE1GSEs5UiUuTiFhU0tAVV5fRiM+bWthX2NLIlRoSmFSR0ArNl5SRilaOS8wbSE+MHBHI29kSyUkPE1eOl5wVztsVy9qYFlxT1Q8azZzVkdNXW01P2BqdEcrTkg4LTRTMjNSbVMzYmdLQig+WDhtOyZdPjNNUXArLURmOE1gJlkvNUVBImBgai4qQlooZG5baDtsRVhTKGxacmdHWldmR1gpWkcrPVc4VloqaU8vTDFfV1c7P10lXkwhTDRGJTYscVknIWshIypLZlZfI0pXM1BvX2tnVUBuUjxfWyU4W201VE1BcDAyUz1ocm8vUUFmRDwwbGJARnNYXV5OSlMnazQtKDBjZjhGXiU9VyIhaVVSSnEmP0BQZEBwOE44KkpAa2QyVmdbJ1pML2ouYzlfb1pocG0rQj9xS1xORnFCaDQ9ZjdMTEZVLGA6aiZeJVJvV05ASys3I2VcRkpgSzUzXSFXUF9cYCciXkFfcV0qXW1eJjNxTGViWlQnNEpaZWxAUGdYPkVvYEdLYFo2Nz5LVlpIYmNFYTU9NWkjZlVaTzQkbSk4bUtmTDtyPF5eQzlzUHVocDwvSW1dI1FtLFYvMj1HWmlZMzBsSFk1VzNdOicwVXBCa2EsSUtOLm0yR0tSb3FVOTQ7L1BCJkZVSEgwX01QNTY7SHNec1RiZ3E+IVNMKzJnRDMrJUplYm5DKS0yWyJnXTBFZFYvL2xSQC5hXVdLWVA8PFtKZDdNOlsuSmlKQzYjXlRacFhBI0BIPmk+VWUtKFEuNVgyMnEtZ087UydULkNUbF5FJ1dnVFtYJTomTzAnKy44XmJCNGRxUUJzc2hyT1crJVctYHRuPz1zLUIvU1g5PlI0NUlTUFFrQl5vZGo/MV46XChNdGBeZSNIOzpGXlBoaUQtZmYqcURyTGZWYXE3SFEjZmFPT2NCVm01PzArITchOCxGS2pySllPM1FCUXFccXUxdDxmVEdURVdoV19AMjlDKkNwSm1GTj8+IklEck8mVFguTG9fWjpZZU5Vbz9DK2M3dTo/ai9AdUBqckBJKFohJTJcP2YjU08sZiNmM1poRVNzaiRdZGJYJVJTLT1hXCkiL1dySSdsaThNSihjNGdkKnVHSEk3cG9HRjBkJkUnYC5SdF1JKj10PDxaZDJmOyM3NEdbamZoa0YpNkdmVUk9Z2BdVSRlcD5ccjJzIUhLSW1lPl1nVSU1Nl41MzEuMihOWiMnOmk/NC1aMENHNStwQEk2Tm1kS1MyRmRHI1psVjJqPVtRUyJgLzxCTDAxby02SEZqNEIsPypnM0w2NDppazVyUSZZNTFGT2VRREAtXlk+RWUtTWRhVy9mUCdLXDIyYyx0QVdxZVRLJGgiISI9OCc0Sk5AQDohW0crL0woMSlvR2VOWFUyUTJUdEhMKyRoUlcnSUJuOWMwXEc4VXNzUDhBWGtnImk0UU5XanNePFlidEY7K2EuSm5IUTRcTWdLOiMibEYjXFU7by91VWlSRmRJKSRiJj1ZM11RLjYqQCVlJ2MpXnBlRklYVy5YUUdvRGd0L0dIO1dsTyk2IW1cXD8rXT40QSgwNEtNPDo9XFVqZj0ySVRLYW1EOCxZXFczL20oXjIvcCEpWztiOEJbODtuWEJiTjIsY0MoYmg8VCMwdVdOJE8uJW08bj8yXDNYW01aSXVnbWYnXz88dCRTRyM3bU1WXyJfOFMrZz0pOV9jPyNVQk1WLzI7S1dLIiZUSHFJamU1Yi9OTUAmK1JjWVE6IipZO2I9aCMuOVJgXyJNLTIjcStgVDMvdXM0KnNVQlhqKWNcUlxfSSg5TmtiSlFkNWloLDI9T0ZHYTRndVkqQ0hGWWlAcDhIJWApbiNgZk9aSVFsTydqS0hWSC0rLGBuVi9kc2JXS0koOmAmO01QUzg2P0cpVWhiZFtSWlxmPCtcPXNqVGJgSFJUaVBHPmYwZCtwOjIySCg/QjhzOToiKT1dL0hya01ZJSZGKlooSktbVDBhKV0zYW9YMDIwRDlmUyY8PHVEQyZAMEthXlVcTjZUWXVDVkRbKkZYI2kxKD5CUVs3QzZzNDpdQTQvMz1XIiQoWyMkQHFZTCtBWHBmYCwvLVFnY1Y0MWAtSnEzRDBnRC1idWBIbFpfRTFlYCdRKipnLGM6YCxaZ2w8aU8zWFVbYkVKczRBQDtzIkMjI09WPVwyIklJLE1uXG9hQTZzOFBwLDtaWS0mMUNJZDBzOCZ0cGdPZldMVVBQMUltQ2o4YDZnPTFDIW9IJVQiIykyPWlDXjgkTEdmKlUxSDFJXFpnV19gVj80RVg1STEob3Q7a1ZVRztqWVs/PFshKzBfbDBuJ0VxMWstJDAjYCZDVCQxZmgnNytlJylTS29sSmNRaF1JYWNbTlE3KyFhJmklXGFZI25DZScnaEUtNm9aPTg3KD1HWVdTQHUoYTVdZWdiLGM3Ilk3bj5wQXI6OVg8MWooN185UUxMUEEoMCNcTSw+NE8tPDJEXDFVXDItKjpHaFEqbm5fSW9KITMmVSs9LU0ockhGckonSS01WSwkMCchSSRibENRXUhjT24ramFxO1E/Q2AiRClxLStDZUVsS3JVPjlBZHJsN2gwXlt1cjczJj5DamBOQ10kQDciaF4sQDJlL1xKblEwckQ+ai1yXnIzVCsjLF5eIzk9L21ySDBPKDFKYSVfIlZYRG1bNTFhRkBmYXQ1cz5dP0JMLjJlWUw5XGVSI09nUkZvUUBMKmk2RWxXJTVzcHMvXzwuLSY1dU9jZmliIyxoRz9URE1PYlpsJFdCPUUtVSgsPUNiRGQqZVAicUNJNHRSInBmJjg8JSZAWzZBUEMnZidVb1M+QSQwdCF0ZUxkWiE6RkxnO1cnOiNNIXFNWEdwXm9wPHFMKVNzNGtZZjtiWVhGSmJbV1NgMFw6IkZMcSJDK208QklXXktHVjVKaj40JDVobGRVbEtTWXRfNklAW0NyJVVTKiYqL0BaOXBrLVBvT0BqNHMrTz9sdVhtTyFRblVKIVs8NDJbUFZOSGZHbklkJ1BpOTApL0BcYnFVIU1xYSZGR2tjZy5RLFshKy9IbEZWRFpvOSREWT0iV14pKFc/T20xU19KSDE1bmpeOTAiMzVBPGVzSk1gT0xHVTMwLDcrVT1uKE89UENLXEVxKHRFIyNHZitnMlFWTWBOODxGZjdNIk1fUD9DOkwoRl4yPDlRRGR0RjlERjYuU0BmNGAmZUteb0goJ2YzLCElWW9SZVwuVyZjUSxpYUlcSXFQJ0ZxYk1QaVlMOFBqNTtXVyonZ1hAP0YuNE9OWTxmKG9jLEA1XTloZFNdNmI0YEpVRkBHTFgtclpRO09Ga2UxZEdkTDJpWSZhW142IzEnLVd1a2xgJEhFWV40V0NXX2xcNVtwIXRYZERqWz5ZLyJiRlgjbWhfSzpBciZacVBmUEo7UypXSmciTkslOWNQNTJdODslOS9JSUxGKE5XK1YuNDZgOC80JDdbUCNaXlMqWTkmNWxQZWAyZlNxXSdGUSVrKlUtRD8tYjZYXXQ5XEVzNVZDOEg2aEQ3aV1fSyoqS242bE9YckxkKSI1Nm8tXWYjZiNWb3U6ZldKPU40cWQxXkQ6akhYYidlNUo/K0ZCSmEjZ0sjWUtUJWlxNlcpYF1TTXQiPXMnNENvNWdjQkw4aGM0RERnXU9dLTVTI2g2YmZnJlExZiRdNCorUWYkLEIhNVphKyE/Imw1Q2wlRClWVjUmUTMoVXImIiheOjVIQGZXcTlpZUZUJjVEVWldVlc/PGVhdFY+QC10JEpOYks6azgkU2xkNVspSTQtKD5EYEBwIXBLVl8jXlxRWSZJcllUKkk7KW8sOWcmTlk3I1g6PXVfOi5BQ3JgSUlidT88WHQ6bkwxJ2I1PlcoNklRYS01cHBPXzMnSCMpNjRgJjZtJDgtVFxdOS1EKGUiOzZZUWxePEtcbTBvdCpgK11OVVthWFpEViVfNzxWJlFbIi03K2NnQ0kqbXNDPVRgaCwqSj41ZnVNVCFscy1iKF04JVReOStYXVZAQnFQPFpuYmc/X25cUm4kRWQnKV9wM3RHXSdhSV8zWTZGVk1zWkNpLCQ5V2NQSj5EQEVvS146NS5WQVJXa2JrLU1NOztmOi01bU5SQCZpLUZgUmdLTGIkO0E+XFNQYkZKXEIxODRPUGw/Ly9vJEBWYDtbLmcpYUNRXmwybT1iTjknYCwjZDdbITgqbjouQ2FLTTo/UiNWMztNUz5ba2VkRUF0LVhMTS10bEw/PkZiVWZcIjZiWVlBLm8nMC9aIlc8RSpCKyovRV1wdW9nXUdIWU9hO2ZVKVxnJyVCNkwiJ2kwTzksR2BeU3NOMjxDLXI5ViI0U10pOWJXSnEhTjAzRkJYM2pAMiw9Tm5nbkkiWDorRlpja0hCbmlDM2pyLkg3dG4hYj49YVgwKSQ1Sy9taXFNP2AtNV9NdWMsMS8oVjtFZU8jci5KMFUyaSFJcz50TTJALG8yPSciQyI6IlVPWWxPXCFTZDQzQjFDZSIvdG1aLzNiYEUxNllQPWFCZGBnXDBEciQjJTorVU1tWGpFL1ItVEwmZU4rc0NvRWk0MFwia1YvdDIqSyhWI1huXEkxTSdCO2VpKWU+LFtXI1hYRSNOJCdCJFlSTzZLSkEyOF1VX0MwZTxyNiIjUyY8PHVEQyZBQys9JmAzOHFfQ2otVU0sZUNmZWdwZENRO0BxPEtvPURXWWFqYUMhOUhVcU0sQ1MpPCoybnJNak1eMkQ/Q0hxMiJmXGcjYjhRSSFXU2EvaGU2USEiTC1AMHQjImc+MDNtNzU1TEZOR00xOidOMWs1aWIjLGhHP1QrQ1tDWVFbOUdjTXUiJiVnUCVDYk86OExJMUpoOldacGQxKGtuIjVRU1AkUCprZD1cTW9PZE1eVm1Mb1hgUihZcW5VbF9hTz5ZT2MxdU5aX2ZebXJuK2hfSDsyQzwnKkkzPi4wQmQscDsyYkAoIyQvI2xUTT8zLmFbTm44K2tELE50cmtxRlprVlsxIjgyJzVCbicnSyZcUDouIkA6SWxXPTwvUU10NyxoLS9CQkYmO2UxJiQ8SmJqN2QnUktYWC4mJ1U1ZGUxOVRTUEBcJypNVlhTOiVyb3MiaSFpPUVRcWcvUVVxcXAzYkZFJ2BhSUVvQVchMjBtVylab084NS1NZkgxSjZFWCg1XmlrUmNFJURjLWZuNDgoLD05ZSY2dVxUcioiI2AmYWVmU1pAUDg9RzBJK2JhKUJETUQ+Oy05TFxLMm5eZjFPXExJS0VQM0NBPyRnPTQzdEE3Y2hUSlpwZiNFOCs2b005bFFBLydFUyJqZV82N2lhLTZgbXFURjY+UExPXis8SDA5Oy9IXj80YSNZXWhiMm8pNjYucyUlMWxRMEUyWExsJCtzT0RQS15PMT9yPGtwZydxVmEyPEpbNTlYKU9GVk1vRy9cNF1SVFFjWEQ4SD0xRVBgSElFQCFBMj9DWCF0WkwzTiY/Z2lbOE1IUWV1TipBJ3FhXWZRRjIyRUVrWm9BUHA9KyY3I3A/bmNyclI4RydvZ2k5QVEtQk0mPVw4JClBZ29fR2YxPVlJSFI2My1UcUFhLilqWiIuXFZGOzNhYWtWMm1AWkkybUsiY2YhY14kR1ddVCQoLXNOb0pRSnBPIzByUyMvNlUsQT5oMTpsQko7QFRlL0llKmoyRmxGR2BFRkMlTDBBYDBMS0pNLTExMU4pMj0uUChtNmM9aS5vMTJtJl5samFhbFguJEtUXSpfWSNuRU1VTkpPKSo1bnU7YiUvOy5dKltiOl0tNSFNJmIwdCRtPkA7UzFDaFlXRG5SS04wS0coOGo7JFJvSyJaTlFASzVxKiNeSU9RWEYiTGVpQ0IrOFg1PzIlRkxCPTk6MjhvMkVVJ2xyJlo2b3RhPWUwT2pibFlkQTtOWmlOaT5EbGBFR19OTDBBX3QoZGNvLTxPLy10LUFba1NaOHFTXGJHIyhqITxFZEFQcTxINSs+dWFDLGZOcVYqLzdYPlZmZXJaLT4kZW5qRlxUIS1CWDtMLEEjVzpVaGgudGdHIStGNlArcTU2b0lUQFE0XG5HPFpQX0thbDIkQjZnJ3A0VSktUFpNb2VmXFB1NjcrUTMsMWo4LTs3KlNabEQpUlRgNUlFIzpSNT5FKC1IcFlyRChRTmNjO11GOGwkTTMtOXBnQkUzUDFKWV1uaEtob1tBRC8obGs6OF9qIygtKm1wQVdbV2QudGFxYi0jN24wdCZkaDlYJ3MwYFpTaSxBLjMkQzJJak80L2IiS0ArQHVNRlhRNTFvVHBlRnRib3RiNjg+LWZUUyJXaycsLF4sP1ZDVWY+ZmZPIjdfRmNkV100JmcmcTw+Zk4zLy9JYzFpZ1RaYEcuYDU9S2AySiVXSklmN0NscTdaQkVlWjBGWnUwOEYocnJNTz5TKDJwRV5nQDIiYWctPzNSYkVSVz5xMT9AbS4zQ2Z0Ml1fSFosT1JXWTMnZjJ1IURaMWFgM2cqYjRhOnBTQT82KSRHVCwySVsiQFcqcWBISzNTMTxkN0I1J2NITzYmRmllJHFkX3VgMUdZb1MsVzJ0bWZdSkJkTjotRmtOWy9VOUpcZmw5O1dUOCFlPV5rIS1xXyFiaFBYJVohRlcnJFJYRytEVyJNKWJWVVBHQXQlOGAhJSsvXj0tZE1oQTNPakFDOClTIzkvTTprWi5bdHJWc0dTaGFMQyIvPkFWSjhhIShCZypURS5kYnEjO0EwQzZVdD44bERFJnM2PitsbycjWT1YbUU9ZW5dKT5qSF5mV1RiYEhSVGlSXzxHQy89SmZ1L2o5bkooMXRnXGMwIW8tQUxiRDUpcGpKUFw2WkBnYlhOTHM4ZFQ4WUhvVT0kbj9YT0JrcHMzYzNrXWVqMj82ZGFSKy1dNGhyMSonZVojJj4+bTVbT1l0PUw9WFVYaj9VMjsvI0gkNzpSOWBMWnAwVD5UcjtyVFVpak90YENwaSVfbHAyTz80aSxCNFZQWywyNGtNN11tSyIzcypRSTo1T3Fzbk1iP0dHMDIvTlkrQ29MNV9rZ2NNV0tyRGdhRUg7MVBwQTdzUU1zQT5ROmpbV1AmVV0vOVdnYXE2a1VEY0whMl0rRGBkQF9DPGRwK2VhTj5pam07JzE/TzRZRlhXcUVhRUsjNVVNV2RVKU4xaz9LS2lxTFpVPFdzRDE/KXNRXW5ZW0pKPj85VEBhJVpMbVxzPjVsTS5YR1I+ckBuYDNCYlVrXS1NM1RxaT5LOTE0ZF49R09mMDYvMmdNKidebGhQUSVmLSVjXWctZWQ6KEcxSTVVbVJTVmYicGQjYDM3dWdMV0BjR0lLL3MjM1EzXEtNS1QnWy42aXRKai8jLUcqPkl0My8yJm1XRDxFQjldPUghcV05QG0jX1FkSmUhZj5xcTpzQzdLcFNwIiFvcTQtTWZGaEkjZWU4RChQQG0ubC8hTCVpV040WU5BYj5KT11zKSsscUdiOD5hPUEhIi04LzNzP0heMD06S100SE1Mb29USiJQbHBYJGFIY1I0KDRoVFM3VUs7RSkzSmwhbyRSKGJAWzo9KWoqYnRXRk8hWm1nXzw4VWZmWHUuT19LTllvWmlTNTVyWkUhIlVUTF4wZlAkcDFJb21pYUo0YTtASD5mP1w7a21CWXRkVDNfIVZzKCxwNUw3MlJaUWEhWlFCazsyaCIsUElEZ189biQkdFZkTUFGWk5Ubm9NRiZuZk1wU1xtRC08aHFRXnE/YyJAU2FoWFE0I08rblFcQUsqITMtWzdJcUszaVRJXyxaYD5DKWpsYU48bkMpKSFoSUNyVTdtZDFMZTE2KS4lP1UvS2NwXmdGLUtCc1chMjBtVylcJSVdZ0BsOykycEYlWmhbZDo6PGZvN28oQmIzcTxRcGVvQ15fPXJfXmtDTmFMWElrcyNqTWUidS42Vj4iOkddc05xZSVkamhNRidrT0xvLFgpZV4+VTEwUTZXWVpJJWA8PDpdNzU3L18yIkg5cUNhKCpQZTI7O0tJaj0vRVM9YUByVHB1Q1xgaDIuWyI5MlBUUiNLYCYwKiVjLzlFQWY2ZS44QFxwKT1JPVM3UHA7XVprYEIhYVw9RyhcP0dXXlxbRjJlbXJmTl4iWlFuUm8vWHMxZWZRJiQ0NyhwSlUlQFRuMXJjN3EkcUk+R1hST1dFTTYqSiFmMi9YaV1aKE5AZkVDYnIpVGs0M2pwaWhTRWlLLSpDI2M0am88PFdwNUNmRSJyP0BeL05wWClKYz9fLDQuQjI+Um9MQGcwIWMmbTRyIkRXT0pvWEFyOSYwRChUZ0g5W1NYMDB0RFhQMWVOTFV1Vj9oQldkWGRjQmlgKj0iLlVcOGsiWVcmNlFiN286MlAvRiY6LyM7U1VnLTQzQFhlIToqY2tbJyI9cF8vSVducSc4WSlbJEVCJE1OZFVMTlZTXVlBNGEqai50Vi4ybGk9JTBZdWk8STxCKD8waTJEJTBuS1RKR0ZmYVUlO0lYOkxubnIlKT4kPF5eTkEnV2FqZTk8MVE2LjZJRlItU2RZOE1mYj86K2YqZ2k5b0BHRlk/O2wxUi8wUWI0YDRyUldeZURPVl5SLWgyLT9VaSdAX2YuVUEtcksmSmFbIi9QVEMuVCEvTDEnZykhZzZFYzwnO2wkVGF1ZWtDNFVaPEZPaypuKT4kUipDXDJMcCYmWyZtJWJoTTFScUJLaytsMEwkOE9nNjVCXVAtPk1VZDgsZiQxSlwhNjVGSiUvRCYwVG9LJDdcZzQxYDM5cnVSbFwrWV9SM0dnaUNLbDtZNGJKLj9eLEUuPFg3PFQ7QVFrLlVdbFJhZ049V2EzLCxCVidHL1stK1hkX10hSlpeOCJcb1FHJCUhJktqbyQ4WlpOV0xEMWdnW20pKGBdYWllWkhVTWItVm9sbUFOXTtxbExtKGosZjNcPS0hKU1ka3NnUFBZXXI3UiMuWV5Fc09lUVEva1A9ayo7XGBQcWk7XlNbMihFXU1AK15RbW5iUDtnbjNRPygiYDNGI3RrTEE+cFQ3O24+RW87NDBaPm1NZEs+YXNWIixiZiVyQDNKOEM5OG9nYVlkb3BoX1VHRCFMMkI7cmhdIiNfJmBAczhaKjxXODVmOzYpYUlMZzY4Kms5PUdjYjJrTllDR1VTR1AuYSVGI1Y8YGJCWF1AbVZtSGIyQFA0XzQyN0p0Y0U8V0xbcVk3aFhebk1BYHJMOGcrTTAjS047NE4zbmBFOy1XKztFLFZwVTMia1gpYGY/OCFHXVI9S0NdbDxWal81J2pwPGg2T2xfOWt1IUIyWmxJTzYsbysjOUZCTEo/NG9STmlzXCMvMCdIVFA5dGc6QV1RUTFgPCdLN3AlbWZRI0V1MGkhMGRjcnQ5KzErZ2ZkKTVaRXRUQi06RHVbSW1mYDwpbXM2KloqbjJxRiZvKytHK09gWCJFK1MmUUgiVktmYG9xZGRxUXBIZmM/R3U+UCIibkgjJCxUKSEkRCZBQkdcYXUkIjJFWiZDPERHKl5Hajclc14jbDM4XlBZajVQRikhOXFdM2cnKic8PUdHPkY2aDJPYFohNzE6Yk84XDNJYl1YPWloKTdDcjIrWFZEJCRDIT4lZV9uSGpAUk80I0JeaUpLZk4vNUs7ZCg+dDBHMydgXU4vNkcjTFtLOWY1SGxfLXRcUGBZPzJfdS46cz8yVm5uKj1QJlA7bjcpODU0clhOY0wvTT9ZU25RTUljaysrRmQkV0hdPTg8IUYiUTNvYSZzMmJfQW5rbFlaJEEuJjFOcEgkZVFOczVaaC9AMSxoaVJJSjE0KFspUTcoPF1EZS5Sb19xXyc6clFnKUI3WEwvSkpDOkkjPCM3WzAvbmsnN2tdZS8zc3AmVU4hTSovTU1zVjxoQl1FNU10KWQzJi4waWtJXERANSxacVFnWio/WTpcdTNaNChkPyc2biJSbWRBOC4qVFY9UlYtUypbSkYnKjJNNjI5MFljQkNpcG5JcGU7VjE9WXFdPWx0J1VjVDFQKlxpNlA3QGdZZzBhZ1VcREQhLj1FQGVVVGlsdCxiLUJtYllSSTJgWk0yOEtCQ2ZlZ3BkNWtPZXFNVmhBWyJSXFFgZyg/PU05YSwrQ1V1MTBjKmprTDE/PUxOTTMuOTdnRClOTFp1LT9zI0otKCdsLHBBUDk+LigmYl4zajZVUFAjYCQvNjFON0M2czQ6XUBxSSNLXD9vRXNWTVkrUUctNDVdSFszcFEkZ0Jabl5Yam86V3BROmxQR204OV0/aTw/SVdfYSMkK0FqbiVRQyJLYzEwQEUmOz0ydW90QlQydDtUI3FhIWA2M2lkNzEhREpTVCZkZ0xHZFcmZUYzRS9yWzpzYkMySlI7LlRNckhmSVBrVmNXJjRpO2JtSywrOTszMkRYOmNBPlI4dCdQVlJwZnJbdCdFTGJobFRFQz8oUUBUTjwpXXFUOERJIVhAZ0UhKXM9MzFzSEFcPUEpVWQzaUhTSkBBWm41QzwtNystKkopR2QyX2BvQEBaJStjK3AycGByUTpPZicrP21SUEI+LSE/IlU2MGQxNGVDLlNZcU4lck81V2g9UCxvLTEvLi51ZDhzSSk7PHQiUExROEd0IydlLz5vaVphPm4pPm0va3RvK1VqaiRkKCZqam8wRlFCKVEtVG4xLSM6ZSZnYDkoITphbi5tL2lbYz4pIlE6MktFJipvVHIjNShTZ1pxcShxaCdOI3JBVT00NDsnaXJnczo9UyNPI1gzN21KIyNoLnNiIixmRFBTN2pgNUxtKzJyLHJoP1chK25fY0g+MFZDSmU9cXFwVE84a0xDNyJbbFRlSSk9W2NFKjJoPmxXaUcxKi08ZSxhN0UoWS9mOywtTWtSb2ZoJ28tWj0+dWpBMiJ0VU9EQDo2TzI7XUQsYjthSkBlJ1ZdM1dhZipwUm07IUdMNVVEX1JLQz8rTjA4R0xcMCVLVyMoNkA1Tkxhc2NkLnFQS3BYKFMkVnFpMj0qPGk9Qkk3Tiotay9oSl1IW1NmInQ5N0U1VThdcS5QOEsyYGhFNyxBbiI0RSc/ZkRtLWMiMzArN1RmTmdrM2VhTmNFJi1lUz8pTTs7KSxRMGRMVi42JVYkRmhLWSJiVVxDSnRjUDVvVnNaUSZvNjAsQ2NBU0NYVHJJUkc7JV8iP2FCW1BrXFNXUyp1bVw1N2RxUz9BakBzSTVUaDZhLlskXz0/XToiYWhHKWgpOzEjYE9tSmZfWmo2ZUAzYixkMlJpUS5ZcUlXNmhpLjFlQ1krKzhITnE7PU8+KTgkRVdjXlZDbFx0NGc8Q0xAO1dgc3VDPTovXVYqOURlJkA5VXMxVmNmaFQ+WmRkM3EqaltiZTY7W206aT9YR2grYXUyPkhxXU9mSCk6RC8oPVdBPURJTl4vcSYmPShvS2hfMHInKSthI2AwPS9RTGQqOVtzTltGJnJcUiwvU25eL2hFRDlbUl06ZUtqJWwlUTs3OSE0PlVgKyIsJCo1b0F0WlpoOjIuQ15BbidPOk1ZV2tFP1BsIy1PLi9kIkEqOSZLUygiU0pONTlocUZsLkYzSCZicScvUjMrJCw0SU9UbC9XRnE8NkgpR2RMc3I9b3ElTGAvSDwjUjNdNDJpRklYR1A9Ml1jV1JaMjloVyVUKT9GWEExUzxsRFBtR0Q2LnAzJT8nXyo3PjMtcmRuYzRVY0FDYld1MFhGJTFIVW0jRGs4ImdUZm1fcSo6TVNBUEBBJmBgMlZsNitdcDc6bUQ7JCs4LDRPUWlFTFBNMT1SNHQiJGM+UCxZUWErO1k4RE9aZVhwImBacG5CYEteO0ppKzUrQiZRYGpvW0c4aGdsdSJRVlMicGtJWWpoVmJRTG0iL0lebEJHWT9FWmNLdVlZNFttSDdFMkwmaCw9VidIV0o6XTRyPUs0UmE6L2srISguZ0RgZU5ebCVaazIuPFl1UUlncltnLV5xOmYvJSE6OTArcFN0aXNcIy8wKVRKRGsvWj46NWdZdTI4QTNsKzZFNT8xJGxOI19yZ3JmSHJGUSRPMV1gLlRiV3Embi0kaGlfUHI/cFNAVjlKUz1abkYvOTRFRzgiXzlhRW5tVjRpQ00vSHRbaUA2KT85PShAKjxXNVZPUl0rYVBDZzZBUVw4MlczNVxMZGxiW0xoN3NPZHIiNypXVmNBLTk/ZkE4WC1mY2QrbjUkJHRpW1sxSl1wTjJtZWpaJT1jNVRrbCFGZ1RmKGZPaDwiXmNGQUxeayQhST5TNVEwQnJFWDlgKjZpRSNeTXVGPnFvOEdsX2FPPjA/MUdKLW9YJmVTQ19XcyljdDxoMT9yLFRmVEA2by06NWomQ2ZlaiFkUTcqJV5rJlg2PTFVLi8xQ2hdcXEqZGcyOysvTGtLXkZZYiwkTiNOPTZoTk4xQEldQFVHRGlgNzY7dVtGPFRoaTIqS0BhTDVEI18kLzYxTloqXEJZK1U+VEE+ajlEREZtO0ouaEM4Kzw3Nz1fc2BISzNTMysqYS9XOl5zNFxfLlJiS09lTy05QGtiUj0yT2RDWVQ1VWNeOmspYEYzJTZYI1xYTyNcL1E4Qy83QWkqTFw7UlBhaVxAXFxRTHVYWldraGMxckpsUTByKDUoPTYmNGxrSTQrPTUwZE5lUkBXaCFkTTo6RiYuMGNoXSEpPC9CVEwkUCRGTFk7OnJRPjVuJXEzb0xQLD49OF9dZTdlJlVsST0rMWhhVmltU0hxKC1HX1cta1ElMyRkSXNFYU9pKENtR1hqIyZYaDkhbkQhVl9tVXFPYGFyQjAtdDoyX19jOiFsY3BiMFQhIiQnWy9zLD1qQVd0aG84RGAoRlZbOzQoQSpDcVtxZWpYSHJpLEErSENUZEwhS18lKG0vaVxCKGNFSi9FVl4uWmwrOz1mKTReLylycDpCLCRwWmtbSlRjU3UjJS89ZFYiIyJFMnMrMzJdXk84bUE4VD1sOioiQjhESGFXblswX0BfPkEraG8nWi4qTSEwLEhPVExkdCJmcWU1cVIiKiZvb25pZHVSMTZNMlsuKVF1cGk0bzNMcV1BTVJzRWs3RjhrQy5wS18rLFw4ZXRkPzE2Sk01Y1FFQyRZMFRRZlIvNGhrclZfO24nVjhKbmApNVQ7SSRDKitKQlMpIllxKypDZjRJSmQ8RWReL1NhYEMrP1BHJldEXmRhNGRba3QyKlw5YGFlJ2oxZSNfUjc9SV42MmA0WkIuWW5qRjZQSDYoJWZUP1huKS5UJUo8J0MvVnEvbE8kO1htME5YQmVxP0BjcXNaX2dmaWtrMjNuYklLLlheSixBJzZmPWJdWVhIVkYxVmdLXjBvKTE0IU9lK2cqQyNcc15WazhHOW5FS1klczdsQVowKVA7PW51Jip1Y18jK1BvQmsjSSsrQzxrJkJkOltFcCQwcVJHPSwrW0RpJm5hYVlhPTlfI1ckKmoqSk9dSkwmbEt0TFZGcCVXaUAzKnAqL1EzLDA+PFBeWVxbaGZFMEFKWGlgUGk3cUtyVUhNLzkmK20zcURePjJmckJDUmVBNnExazc9MHRqWmJtLWErKW9vcnBlbDA0VEc+WCI3VGVSSiRwPGVNYFxvKyIzdV8rRXNDQy9qSEJLOzt1NkIiVEFZPjJKJHItblJWJmhzSjU7S19xMU5UaW8jXSdOVDw6K1E/SSYpI1hFRGVCR0dVO1ZzMHQ6Q0drMF9qX088PiQqS0xfVWYmKj5lNkltbm01TzIhRm8tJVlEUilASFhVPUQkXjBRZyNkbWcjazJJZVU+L3I7KkpnaGdGZW5lVFVTNilAVyRGJyMuMDQzbGNDZipcW01mcS1TT2o7W2AtWl9nIiMmP2YoVy9wZCcpVThNTWJaXUkzTWoqOmFgRyk6UDsqMDJSU2MzXXM5IzRPdTEiKFJENHEtWE01W1NacEdAY0EtRlNVPy5hIU1yPkhTbmlOWWpPcTVyTGxHUmY1YkRWKDlYNXJsY0ZSTVEsXU0jZ0ZiR29dMjI6OGFdVU5WK2JJTWgqaVcyYzFacSVwY2BdVHInbDdZLFtsTlxvYFBpNyc+PD8rQzU1MGVKRCg8SSRhYzxOWU1qZT5sY2E5bSVJRjxIXEE8QUhwNWYxYTpYPSJFY0lxUXIiNz1QcXUkV18rVCdTOzM6YSRPKWU/dFJhJ2crKHNaV2IoNTlAKkZwIyYmRmNBPWBLSyFZSGlqJFlNT1NuRC9aISIiaDlUS3NpUW46YmNpSVRlYiY7Tlw4YmttI186ZkRKbTo2Kkoob15Sc2FeTmVjWlElKCxOZyssVDhrXmhPaS4iWGxZWS0hU1YuUGwob0ZNKnM1Tl1Pbz42Km1DOTQ/VGhlITkxM2dBVzhxPFcyNF51a0dBKzdTcCswNVVuKV4vSVthM2cubihXRkpfXjtTSmppNTVYYnJsJzFOP0MqSWUvU2dGWmRvdDFzTEojYnJWInEkJlRXYz1NRW9iZDYxZSs4OUZtczFUKSY+Z05URmlMIVVuM1ZaQVVXPGwhXXJhTjw8bCNfaiYvcjAwc2hSYT9MO1YyN2UiSTIiOFZuUFx0VlJBWU8rSlRXalttPlY+KVs+XFRPWmJtV0xSMnA+KVo1XiJrQkNFLCpDSmlgMj9vUG1AKCttQj5bOGxgdUFdPWBpQFZmWSJMZD5acy9JRSIhbGlxdSIvNCpNIk8pImlBKXViZS04XFknJF9tMVFWcFxNLiEhIj9PNGFQMlswL1tmLzUpcXFSLzM+Njo8KkNVQXU+UkQ5S28ua0pUSlRXOnVHLmUrWlRTKU1qTUZLJnBTcTE3N2A0Zy9VLSI1UHNBUCd0MkdjR09yYF91bi9DTVQ0XmVkL1tHI2pYbUlFI1BCYkQzY0xEKW1Yb3FQLnIxK1FSMklKOkxtVStNX3M1aV0pYWc4QkZ1OilnKStHRzMlJjROMXM7J1tTUFFlVWU9dUklXmhzLi5fXWcsMHJwbT8/TCxPOnFmRVNNcmdZZUArQTBsS05VKEU4WG4+WkkmYEFWc0RYNV4pKSMtW3FDUDdMdUY+P3VoXi9JSVFjIktyL19HXERfMmxPVlphKmgkWl5uT0E0Vjw7cSJybiMzVCVQJUAzOiQ6LDNoIyFgYk82PzZwQyoqJkRgVVtpVCZHPnFPIzdJUiY5Pm5rZ1RZUVJDUysiaHBdMzFpV0RXMChwYF9pRjBlNUlxcEpnMDk1Z24sS2xjTFlHJmtuRUsxdWNRPWgvMlBgM1liX25GM2A3LV44bF8iMUdJL0U/ME8kPmtkSWYvXiJxO1s1UDU1azkqTEVINkVkSW9lUW9EXC5PXCpwbjo/QyYocyFPOkNLcnMqRzM9VGV+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDI0CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTQzIDAwMDAwIG4gCjAwMDAwMDAyNTAgMDAwMDAgbiAKMDAwMDAwMDQ1NSAwMDAwMCBuIAowMDAwMDAxMjEzIDAwMDAwIG4gCjAwMDAwMTMzMTMgMDAwMDAgbiAKMDAwMDAxMzU4MiAwMDAwMCBuIAowMDAwMDE0OTQ3IDAwMDAwIG4gCjAwMDAwMTU2OTIgMDAwMDAgbiAKMDAwMDAzNDg2MSAwMDAwMCBuIAowMDAwMDM1MTIwIDAwMDAwIG4gCjAwMDAwMzY0NTQgMDAwMDAgbiAKMDAwMDAzNzIwNSAwMDAwMCBuIAowMDAwMDUzMzE3IDAwMDAwIG4gCjAwMDAwNTM1NzkgMDAwMDAgbiAKMDAwMDA1NDk0OCAwMDAwMCBuIAowMDAwMDU1Njk3IDAwMDAwIG4gCjAwMDAwNjcyNDkgMDAwMDAgbiAKMDAwMDA2NzUwNiAwMDAwMCBuIAowMDAwMDY4ODYxIDAwMDAwIG4gCjAwMDAwNjg5MzEgMDAwMDAgbiAKMDAwMDA2OTI4MCAwMDAwMCBuIAowMDAwMDY5MzQwIDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPDI2NmM1N2M2ODg1YTRhOTU2ZjdhZjgxMDM1MGUwMDQwPjwyNjZjNTdjNjg4NWE0YTk1NmY3YWY4MTAzNTBlMDA0MD5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gMjEgMCBSCi9Sb290IDIwIDAgUgovU2l6ZSAyNAo+PgpzdGFydHhyZWYKODIzMjMKJSVFT0YK\" download=\"Memo-Morse.pdf\"\u003eTélécharger le PDF\u003c/a\u003e\n    \u003c/div\u003e\n    \u003cp\u003eTouche une lettre ou un chiffre pour écouter son rythme.\u003c/p\u003e\n    \u003ch4 id=\"morse-memo-letters\"\u003eLettres\u003c/h4\u003e\n    \u003cdiv id=\"morse-alphabet\" class=\"mr-code-grid\" role=\"group\" aria-labelledby=\"morse-memo-letters\"\u003e\u003c/div\u003e\n    \u003ch4 id=\"morse-memo-digits\"\u003eChiffres\u003c/h4\u003e\n    \u003cdiv id=\"morse-digits\" class=\"mr-code-grid\" role=\"group\" aria-labelledby=\"morse-memo-digits\"\u003e\u003c/div\u003e\n    \u003cbutton type=\"button\" id=\"morse-memo-example\" class=\"mr-memo-example\" aria-label=\"Écouter l’indicatif 2A2\"\u003e\n      \u003cspan\u003eIndicatif \u003cb\u003e2A2\u003c/b\u003e\u003c/span\u003e\u003cspan id=\"morse-memo-example-code\"\u003e\u003c/span\u003e\n    \u003c/button\u003e\n    \u003ch4\u003eRythme\u003c/h4\u003e\n    \u003cp\u003eUn point dure un temps, un trait en dure trois. Laisse un temps entre les signes d’une lettre, trois entre les lettres et sept entre les mots.\u003c/p\u003e\n    \u003cp id=\"morse-unit\"\u003e\u003c/p\u003e\n  \u003c/section\u003e\n\u003c/dialog\u003e\n\n\u003cdialog id=\"settings-dialog\" class=\"modal settings-modal\" aria-labelledby=\"settings-title\"\u003e\u003cform id=\"settings-form\"\u003e\u003cdiv class=\"modal-header\"\u003e\u003cdiv\u003e\u003cp class=\"eyebrow\"\u003eCONFIGURATION\u003c/p\u003e\u003ch2 id=\"settings-title\"\u003eLa clé de ta machine.\u003c/h2\u003e\u003c/div\u003e\u003cbutton type=\"button\" class=\"close-modal icon-button\" aria-label=\"Fermer les réglages\"\u003e\u003cspan data-icon=\"close\"\u003e\u003c/span\u003e\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-intro\"\u003ePour retrouver un message, conserve exactement ces réglages et la position de départ.\u003c/p\u003e\u003cdiv class=\"settings-rotors\" id=\"settings-rotors\"\u003e\u003c/div\u003e\u003cdiv class=\"settings-other\"\u003e\u003clabel class=\"field-label\"\u003eRéflecteur\u003cselect id=\"settings-reflector\"\u003e\u003coption value=\"B\"\u003eUKW B\u003c/option\u003e\u003coption value=\"C\"\u003eUKW C\u003c/option\u003e\u003c/select\u003e\u003c/label\u003e\u003clabel class=\"field-label wide\"\u003eCâbles de connexion\u003cinput id=\"settings-plugs\" type=\"text\" placeholder=\"AB CD EF…\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\"\u003e\u003csmall\u003eJusqu’à 13 paires. Chaque lettre ne peut être utilisée qu’une fois.\u003c/small\u003e\u003c/label\u003e\u003c/div\u003e\u003cdiv class=\"settings-utility\"\u003e\u003cbutton type=\"button\" id=\"default-settings\" class=\"text-button\"\u003e\u003cspan data-icon=\"rotate\"\u003e\u003c/span\u003e Réglages de référence\u003c/button\u003e\u003cbutton type=\"button\" id=\"import-key\" class=\"text-button\"\u003e\u003cspan data-icon=\"upload\"\u003e\u003c/span\u003e Importer une clé\u003c/button\u003e\u003cbutton type=\"button\" id=\"export-key\" class=\"text-button\"\u003e\u003cspan data-icon=\"download\"\u003e\u003c/span\u003e Enregistrer la clé\u003c/button\u003e\u003cinput type=\"file\" id=\"key-file\" accept=\"application/json,.json\" hidden\u003e\u003c/div\u003e\u003cp id=\"settings-file-status\" class=\"settings-file-status\" role=\"status\"\u003e\u003c/p\u003e\u003cp id=\"settings-error\" class=\"form-error\" role=\"alert\"\u003e\u003c/p\u003e\u003cp class=\"settings-note\"\u003eSi un message est présent, il sera recalculé avec la nouvelle clé.\u003c/p\u003e\u003cdiv class=\"modal-actions\"\u003e\u003cbutton type=\"button\" class=\"close-modal secondary-button\"\u003eAnnuler\u003c/button\u003e\u003cbutton type=\"submit\" class=\"primary-button\"\u003eAppliquer les réglages \u003cspan data-icon=\"arrow-up-right\"\u003e\u003c/span\u003e\u003c/button\u003e\u003c/div\u003e\u003c/form\u003e\u003c/dialog\u003e\n\n  \u003cdialog id=\"guide-dialog\" class=\"modal guide-modal\" aria-labelledby=\"guide-title\"\u003e\u003cdiv class=\"modal-header\"\u003e\u003ch2 id=\"guide-title\" tabindex=\"-1\"\u003eGuide rapide\u003c/h2\u003e\u003cbutton type=\"button\" class=\"close-modal icon-button\" aria-label=\"Fermer le guide\"\u003e\u003cspan data-icon=\"close\"\u003e\u003c/span\u003e\u003c/button\u003e\u003c/div\u003e\u003csection id=\"guide-quick\" aria-labelledby=\"guide-title\"\u003e\n  \u003col class=\"quick-steps\"\u003e\n    \u003cli\u003e\u003cstrong\u003eChoisis la clé.\u003c/strong\u003e Ouvre la même feuille de clés que ton correspondant, sélectionne le jour convenu, puis « Régler la machine ».\u003c/li\u003e\n    \u003cli\u003e\u003cstrong\u003eTape ton message.\u003c/strong\u003e Chaque frappe allume une lettre. Le code apparaît dans « Le résultat ».\u003c/li\u003e\n    \u003cli\u003e\u003cstrong\u003eEnvoie la mission.\u003c/strong\u003e Dans « Missions », appuie sur « Reprendre la saisie de la machine », puis enregistre ou partage le fichier. Ton correspondant l’ouvre avec la même clé pour le déchiffrer.\u003c/li\u003e\n  \u003c/ol\u003e\n  \u003cdiv class=\"guide-quick-actions\"\u003e\n    \u003cbutton type=\"button\" class=\"close-modal primary-button\"\u003eRetour à la machine\u003c/button\u003e\n    \u003cbutton type=\"button\" id=\"guide-full-open\" class=\"secondary-button\" aria-controls=\"guide-full\"\u003e\u003cspan data-icon=\"book\"\u003e\u003c/span\u003eGuide complet\u003c/button\u003e\n  \u003c/div\u003e\n\u003c/section\u003e\n\u003csection id=\"guide-full\" aria-labelledby=\"guide-title\" hidden\u003e\n  \u003cbutton type=\"button\" id=\"guide-quick-open\" class=\"text-button guide-back\" aria-controls=\"guide-quick\"\u003e\u003cspan aria-hidden=\"true\"\u003e←\u003c/span\u003e Guide rapide\u003c/button\u003e\n  \u003cdetails class=\"guide-details\" id=\"guide-trace\"\u003e\n  \u003csummary\u003eRejouer le trajet d’une frappe\u003c/summary\u003e\n  \u003cp\u003eChoisis une lettre et appuie sur « Frapper ». Les rotors de cet essai avancent à partir de ta clé. Tu peux aussi revoir la dernière frappe de ta transmission.\u003c/p\u003e\n  \u003cdiv class=\"gt-commands\"\u003e\n    \u003clabel for=\"gt-letter\"\u003eLettre d’essai\u003c/label\u003e\n    \u003cselect id=\"gt-letter\" aria-label=\"Lettre d’essai\"\u003e\u003c/select\u003e\n    \u003cbutton type=\"button\" class=\"secondary-button\" id=\"gt-press\"\u003eFrapper\u003c/button\u003e\n    \u003cbutton type=\"button\" class=\"text-button\" id=\"gt-last\" hidden\u003eDernière frappe de la machine\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv class=\"gt-instrument\"\u003e\n    \u003cdiv class=\"gt-windows\"\u003e\u003cspan\u003eFenêtres avant et après la frappe\u003c/span\u003e\u003cb id=\"gt-positions\"\u003e\u003c/b\u003e\u003c/div\u003e\n    \u003cdiv class=\"gt-directions\" aria-hidden=\"true\"\u003e\u003cspan\u003eAller ↓\u003c/span\u003e\u003cspan\u003eRetour ↑\u003c/span\u003e\u003c/div\u003e\n    \u003cdiv class=\"gt-circuit\" id=\"gt-circuit\" role=\"group\" aria-label=\"Étapes cliquables du circuit\"\u003e\u003c/div\u003e\n  \u003c/div\u003e\n  \u003cdiv class=\"gt-readout\" role=\"status\" aria-live=\"polite\" aria-atomic=\"true\"\u003e\u003cstrong id=\"gt-heading\"\u003e\u003c/strong\u003e\u003cspan id=\"gt-caption\"\u003e\u003c/span\u003e\u003c/div\u003e\n  \u003cdiv class=\"gt-playback\"\u003e\n    \u003cbutton type=\"button\" class=\"secondary-button\" id=\"gt-play\"\u003eLire le trajet\u003c/button\u003e\n    \u003cbutton type=\"button\" class=\"secondary-button\" id=\"gt-prev\" aria-label=\"Étape précédente\"\u003e←\u003c/button\u003e\n    \u003cbutton type=\"button\" class=\"secondary-button\" id=\"gt-next\" aria-label=\"Étape suivante\"\u003e→\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cp\u003eLes lettres indiquent les contacts entre les pièces. La roue d’entrée de l’Enigma I relie chaque lettre au contact correspondant du rotor de droite.\u003c/p\u003e\n\u003c/details\u003e\n\n  \u003ch3 class=\"guide-chapter\"\u003eAu poste radio\u003c/h3\u003e\n  \u003cdetails class=\"guide-details\" open\u003e\n  \u003csummary\u003eUne machine de bureau devenue militaire\u003c/summary\u003e\n  \u003cp\u003eDans les années 1920, l’ingénieur allemand Arthur Scherbius propose Enigma aux entreprises pour protéger leur correspondance. Les forces armées allemandes en adoptent des versions équipées d’un tableau de connexions. Pendant la guerre, un opérateur de l’armée de terre dispose de cinq rotors. Il en monte trois dans l’ordre indiqué sur la feuille de clés de son réseau.\u003c/p\u003e\n  \u003cp\u003eChaque ligne de la feuille mensuelle correspond à un jour. Elle indique notamment l’ordre des rotors, les bagues et les branchements. L’opérateur choisit aussi une position de départ propre au message, selon la procédure en vigueur.\u003c/p\u003e\n  \u003cp class=\"guide-sources\"\u003e\u003ca href=\"https://www.tnmoc.org/bh-2-the-enigma-machine\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eNational Museum of Computing · La machine et ses réglages\u003c/a\u003e\u003c/p\u003e\n\u003c/details\u003e\n\u003cdetails class=\"guide-details\"\u003e\n  \u003csummary\u003eUne dépêche, du clavier à la radio\u003c/summary\u003e\n  \u003cp\u003eSur la table du poste radio, un opérateur frappe une lettre. Son collègue regarde quelle lampe s’allume et note la lettre au crayon. À la frappe suivante, le rotor de droite a déjà avancé d’un cran. Deux lettres identiques peuvent ainsi allumer deux voyants différents.\u003c/p\u003e\n  \u003cp\u003eLe radiotélégraphiste envoie les lettres chiffrées en morse. Au poste destinataire, un opérateur règle sa propre Enigma, se place au départ du message et tape les lettres reçues. Cette fois, les lampes donnent le texte lisible. Tu peux reprendre le rôle du collègue au crayon avec le « Mode opérateur » de l’atelier.\u003c/p\u003e\n  \u003cp class=\"guide-sources\"\u003e\u003ca href=\"https://bletchleypark.org.uk/wp-content/uploads/2021/10/teachers-notes-ks3-2019.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eBletchley Park · La machine et les transmissions radio (PDF)\u003c/a\u003e\u003c/p\u003e\n\u003c/details\u003e\n\u003cdetails class=\"guide-details\"\u003e\n  \u003csummary\u003eDe Varsovie aux baraquements de Bletchley Park\u003c/summary\u003e\n  \u003cp\u003eÀ Varsovie, dès 1932, le Bureau du chiffre polonais parvient à lire des messages Enigma. Marian Rejewski reconstitue le câblage des rotors par le calcul. Avec Jerzy Różycki et Henryk Zygalski, il développe des méthodes de lecture. En juillet 1939, les Polonais présentent leurs résultats aux Français et aux Britanniques près de Varsovie.\u003c/p\u003e\n  \u003cp\u003eÀ Bletchley Park, les équipes partent parfois d’un mot qu’elles s’attendent à trouver dans une dépêche. La « Bombe » britannique, conçue par Alan Turing et perfectionnée par Gordon Welchman, permet de tester les réglages compatibles avec cette hypothèse. Une fois un texte déchiffré, il doit encore être traduit. Entre les baraquements 6 et 3, on pousse même les feuillets dans une glissière en bois à l’aide d’un manche à balai.\u003c/p\u003e\n  \u003cp class=\"guide-sources\"\u003e\u003ca href=\"https://blog.sciencemuseum.org.uk/breaking-enigma-a-story-of-european-co-operation/\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eScience Museum · Les travaux polonais\u003c/a\u003e · \u003ca href=\"https://www.tnmoc.org/bombe\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eNational Museum of Computing · La Bombe\u003c/a\u003e · \u003ca href=\"https://bletchleypark.org.uk/wp-content/uploads/2021/10/teachers-notes-ks3-2019.pdf\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eBletchley Park · Les baraquements (PDF)\u003c/a\u003e\u003c/p\u003e\n\u003c/details\u003e\n\n  \u003ch3 class=\"guide-chapter\"\u003eUtiliser la machine\u003c/h3\u003e\n  \u003cdetails class=\"guide-details\"\u003e\n  \u003csummary\u003eRotors, bagues, départ et réflecteur\u003c/summary\u003e\n  \u003cp\u003e\u003cstrong\u003eRotors.\u003c/strong\u003e Une boîte de cinq roues (I à V), trois logements dans la machine. Choisis trois roues différentes et place-les de gauche à droite. Cela donne 60 ordres possibles. Chaque roue possède son propre câblage et relie 26 contacts d’entrée à 26 contacts de sortie.\u003c/p\u003e\n  \u003cp\u003e\u003cstrong\u003eAvancement.\u003c/strong\u003e Avant que le courant passe, le rotor de droite avance d’un cran. Quand il atteint sa lettre d’encoche, la frappe suivante entraîne aussi le centre. Si le centre arrive alors sur sa propre encoche, il avance de nouveau à la frappe d’après en entraînant le rotor de gauche. C’est le « double pas » du centre.\u003c/p\u003e\n  \u003cp\u003e\u003cstrong\u003eBagues.\u003c/strong\u003e La bague décale le repère des lettres par rapport au câblage interne du rotor. Le réglage 01 correspond à A, le 02 à B. Deux machines qui affichent les mêmes lettres peuvent donc produire des résultats différents si leurs bagues diffèrent.\u003c/p\u003e\n  \u003cp\u003e\u003cstrong\u003eDépart.\u003c/strong\u003e Les trois lettres de départ indiquent où placer les rotors avant la première frappe. Pour relire un message, reprends ces trois lettres. Les fenêtres de la machine montrent la position atteinte pendant la frappe.\u003c/p\u003e\n  \u003cp\u003e\u003cstrong\u003eRéflecteur.\u003c/strong\u003e Après la traversée des trois rotors, le réflecteur B ou C renvoie le courant par un autre contact. Il repasse par les rotors en sens inverse, puis une lampe s’allume. C’est ce trajet aller-retour qui permet de déchiffrer avec la même clé.\u003c/p\u003e\n  \u003cp\u003eL’Enigma I de l’armée de terre portait des numéros de 01 à 26 sur les bagues. Les fenêtres de l’atelier affichent les lettres équivalentes, de A à Z. \u003ca href=\"https://www.cryptomuseum.com/crypto/enigma/i/index.htm\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eCrypto Museum · Enigma I\u003c/a\u003e\u003c/p\u003e\n\u003c/details\u003e\n\u003cdetails class=\"guide-details\"\u003e\n  \u003csummary\u003eBrancher les câbles et enregistrer la clé\u003c/summary\u003e\n  \u003cp\u003eLe tableau sous le clavier échange les lettres par paires, à l’entrée et à la sortie du circuit. Avec un câble entre A et B, un A entre dans les rotors comme B. Chaque prise accueille un seul câble.\u003c/p\u003e\n  \u003cp\u003eSélectionne deux prises pour les relier. Touche une prise câblée pour la débrancher ou fais glisser son extrémité vers une prise libre. Dans « Régler la machine », le champ « Câbles de connexion » reprend tes branchements.\u003c/p\u003e\n  \u003cp\u003e« Enregistrer la clé » crée un fichier avec les réglages affichés dans le formulaire, câbles compris. Sur l’autre appareil, ouvre « Régler la machine », choisis « Importer une clé », puis « Appliquer les réglages ».\u003c/p\u003e\n\u003c/details\u003e\n\u003cdetails class=\"guide-details\"\u003e\n  \u003csummary\u003eEnvoyer et déchiffrer une mission\u003c/summary\u003e\n  \u003cp\u003eDans « Feuille de clés », génère sept jours à partir de la date choisie, ou le mois entier de cette date. Sélectionne le jour et applique sa clé. Exporte la feuille \u003cstrong\u003e.enigma-cles\u003c/strong\u003e pour ton correspondant et transmets-la séparément de la mission.\u003c/p\u003e\n  \u003cp\u003eÉcris ton texte sur la machine. Dans « Missions » puis « Rédiger », renseigne les indicatifs, le numéro, le titre et, si tu veux, un briefing lisible. Appuie sur « Reprendre la saisie de la machine » et vérifie le code. « Enregistrer le fichier mission » télécharge le dossier. « Partager le fichier mission » ouvre le menu de partage de ton appareil quand il est disponible. Choisis ensuite ton application et ton destinataire.\u003c/p\u003e\n  \u003cp\u003eSi ton navigateur ne propose pas le partage de fichiers, enregistre le \u003cstrong\u003e.enigma-mission\u003c/strong\u003e puis joins-le comme document dans ton application.\u003c/p\u003e\n  \u003cp\u003eTon correspondant ouvre ce fichier dans « Missions », utilise la clé du même jour et appuie sur « Déchiffrer le message ». « Répondre » inverse les indicatifs pour préparer le retour.\u003c/p\u003e\n  \u003cp\u003ePour transmettre le code sur papier, choisis « Imprimer le dernier envoi » après l’enregistrement ou le partage. Dans « Réception », choisis « Imprimer le télégramme ». La feuille A5 reprend les indicatifs, le briefing et les lettres chiffrées par groupes de cinq.\u003c/p\u003e\n\u003c/details\u003e\n\u003cdetails class=\"guide-details\"\u003e\n  \u003csummary\u003eDu manipulateur Morse au message Enigma\u003c/summary\u003e\n  \u003cp\u003eLe manipulateur de l’atelier s’inspire du J-38 du Signal Corps américain. Sur ce type de clé, le levier ferme un contact électrique quand tu abaisses le bouton. Le ressort rouvre le contact quand tu le relâches. Dans l’atelier, tu entends le signal tant que le bouton est enfoncé.\u003c/p\u003e\n  \u003cp\u003eOuvre « Morse » et essaie la lettre A. Fais un appui court, laisse un court silence, puis fais un appui trois fois plus long. La bande affiche \u003cstrong\u003e·−\u003c/strong\u003e. Pour séparer deux lettres, laisse passer trois points de silence. Pour séparer deux mots, laisse-en passer sept.\u003c/p\u003e\n  \u003cp\u003eDans « Apprendre », entraîne-toi à reconnaître les signaux à l’oreille ou à les émettre. Dans « Transmettre », le bouton « Reprendre le code Enigma » reprend les lettres chiffrées de la machine. Tu peux les écouter puis enregistrer le son en WAV.\u003c/p\u003e\n  \u003cp\u003e\u003ca href=\"https://servicebattalion.ca/museum-artifact/key-telegraph-j-38-2ww/\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eCollection du musée · Clé télégraphique J-38\u003c/a\u003e · \u003ca href=\"https://www.itu.int/rec/R-REC-M.1677/fr\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eUnion internationale des télécommunications · Code Morse international\u003c/a\u003e\u003c/p\u003e\n\u003c/details\u003e\n\u003cdetails class=\"guide-details\"\u003e\n  \u003csummary\u003eSi le résultat paraît illisible\u003c/summary\u003e\n  \u003cp\u003eVérifie le jour de la feuille, ou compare l’ordre des rotors, les bagues, le départ, le réflecteur et les paires de câbles. Une seule différence suffit à changer le message. Reprends le code depuis la première lettre.\u003c/p\u003e\n  \u003cp\u003ePour vérifier la machine, utilise l’essai de référence du guide. Avec ses réglages, AAAAA donne BDZGO et BDZGO redonne AAAAA. Les espaces, la ponctuation et les chiffres sont ignorés. Écris les nombres en toutes lettres pour les transmettre.\u003c/p\u003e\n  \u003cp\u003eEn mode opérateur, le voyant reste allumé pendant la frappe. Tu peux relever les lettres à la main, puis appuyer sur « Terminer et révéler » pour retrouver le résultat et le reprendre dans une mission.\u003c/p\u003e\n\u003c/details\u003e\n\n  \u003cdiv class=\"guide-example\"\u003e\u003cp class=\"eyebrow\"\u003eESSAI DE RÉFÉRENCE\u003c/p\u003e\u003cp class=\"example-equation\"\u003eAAAAA \u003cspan\u003e⇄\u003c/span\u003e BDZGO\u003c/p\u003e\u003cp\u003eRotors I – II – III, bagues 01 – 01 – 01, départ AAA, réflecteur B, aucun câble.\u003c/p\u003e\u003cbutton id=\"reference-test\" class=\"text-button\"\u003eCharger cet essai \u003cspan data-icon=\"arrow-up-right\"\u003e\u003c/span\u003e\u003c/button\u003e\u003c/div\u003e\u003cdetails class=\"guide-details\"\u003e\u003csummary\u003eSon des touches\u003c/summary\u003e\u003cp\u003eEnregistrement d’une Enigma au National Cryptologic Museum. Z22, « Encrypting and decrypting using an enigma machine » (2016) · \u003ca href=\"https://commons.wikimedia.org/wiki/File:Encrypting_and_decrypting_using_an_enigma_machine.webm\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eSource\u003c/a\u003e · \u003ca href=\"https://creativecommons.org/licenses/by-sa/4.0/\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eCC BY-SA 4.0\u003c/a\u003e. Extraits adaptés sous la même licence. La pression (2 min 32,751 s) et le retour (2 min 33,994 s) proviennent de la même frappe. Les deux extraits ont été découpés, convertis en mono et filtrés. Le volume et les fondus ont été ajustés.\u003c/p\u003e\u003c/details\u003e\u003cdetails class=\"guide-details\"\u003e\u003csummary\u003eCe que reproduit cette Enigma\u003c/summary\u003e\u003cp\u003eLes câblages historiques des rotors I à V et des réflecteurs B et C, les bagues, le tableau de connexions et le double pas du rotor central. Il s’agit du modèle à trois rotors Enigma I.\u003c/p\u003e\u003cp\u003eLes corrections du texte et les changements de clé recalculent tout le message depuis son départ. Les positions visibles sur la machine indiquent où les rotors se trouvent après la dernière lettre.\u003c/p\u003e\u003cp\u003eLes accents sont convertis (É → E, Œ → OE). Les espaces, nombres et signes sont ignorés : ils ne peuvent donc pas être récupérés au déchiffrement. Pour garder une copie après avoir fermé la machine, clique sur « Inscrire au carnet ».\u003c/p\u003e\u003cp class=\"guide-sources\"\u003eRéférences : \u003ca href=\"https://www.codesandciphers.org.uk/enigma/rotorspec.htm\" target=\"_blank\" rel=\"noopener noreferrer\"\u003ecâblages de Tony Sale\u003c/a\u003e · \u003ca href=\"https://www.cryptomuseum.com/crypto/enigma/working.htm\" target=\"_blank\" rel=\"noopener noreferrer\"\u003eCrypto Museum\u003c/a\u003e · \u003ca href=\"https://py-enigma.readthedocs.io/en/latest/guide.html\" target=\"_blank\" rel=\"noopener noreferrer\"\u003evecteurs de test Py-Enigma\u003c/a\u003e.\u003c/p\u003e\u003c/details\u003e\n\u003c/section\u003e\n\u003c/dialog\u003e\n\n  \u003cdiv id=\"toast\" class=\"toast\" role=\"status\" aria-live=\"polite\"\u003e\u003c/div\u003e\n\n","title":"Enigma — La machine historique"},"messagerie":{"css":":root{font-family:Segoe UI,system-ui,sans-serif;color:#233528;background:#f3f1e8;--ink:#192f24;--muted:#536559;--gold:#e8c388;--line:#c6cbbd}*{box-sizing:border-box}body{margin:0;min-height:100vh}header{background:#192c23;color:#f7f1df;display:flex;align-items:center;justify-content:space-between;gap:1.5rem;padding:1.05rem max(1.2rem,calc((100vw - 1150px)/2));border-bottom:3px solid #b99461}.brand{display:flex;align-items:center;gap:.8rem;letter-spacing:.25em;font:bold 1.15rem Georgia,serif;color:inherit;text-decoration:none}.monogram{display:grid;place-items:center;border:1px solid #c5a66e;outline:1px solid #89744f;outline-offset:3px;width:28px;height:29px;letter-spacing:0;font:1.7rem Georgia,serif;color:#e8c388}nav{display:flex;flex-wrap:wrap;gap:.55rem}nav a{color:#f4f0e4;text-decoration:none;font-size:.95rem;padding:.45rem .75rem;border:1px solid transparent;border-radius:5px}nav a:hover,nav a.active{border-color:#7f8b79}main{max-width:1190px;margin:2.1rem auto 0;padding:0 1.35rem;display:grid;grid-template-columns:235px minmax(0,1fr);align-items:start;gap:1.5rem}aside{background:#1f352a;color:#f3efe3;border-radius:12px;padding:1.2rem}.side-section+.side-section{margin-top:1.4rem;border-top:1px solid #546455;padding-top:1.1rem}label,.label,.eyebrow{font-size:.85rem;font-weight:650}.label,.eyebrow{margin:0 0 .65rem}.eyebrow{text-transform:uppercase;letter-spacing:.12em;color:var(--muted);font-size:.69rem}input,textarea{width:100%;font:inherit;padding:.66rem .8rem;border:1px solid #a6ad9b;border-radius:6px;background:#fffef7;color:var(--ink)}input{margin-top:.4rem}textarea{margin:.4rem 0;resize:vertical;min-height:4rem}.hint{font-size:.82rem;line-height:1.45;color:#607063;margin:.6rem 0}aside .hint{color:#d1d7c5;margin-bottom:0}button{font:600 .92rem/1.25 Segoe UI,system-ui,sans-serif;cursor:pointer;padding:.65rem .9rem;border:1px solid transparent;border-radius:6px;color:var(--ink)}button:disabled{opacity:.55;cursor:default}button:hover:not(:disabled){filter:brightness(.94)}:focus-visible{outline:3px solid #be8748;outline-offset:2px}.full{width:100%;margin-top:.55rem}.gold{background:var(--gold)}.dark{background:#284b37;color:#fff8e8}.light{border-color:#b7bca9;background:#f9f8ef}.line{background:transparent;color:#f3efe3;border-color:#718071}#rooms{display:grid;gap:.35rem}.room-btn{text-align:left;background:#283f32;color:#ecefdf;overflow-wrap:anywhere;font-size:.9rem}.room-btn[aria-current=true]{background:#d8dfc8;color:var(--ink)}.paper{min-height:525px;background:#fffdf4;border:1px solid #c7ccbb;border-radius:12px;overflow:hidden;box-shadow:0 12px 40px #2734230d}#home{display:grid;align-content:center;justify-items:start;min-height:525px;padding:clamp(1.4rem,5vw,4.5rem)}#home p,dialog p{line-height:1.6}#home p{max-width:52ch;font-size:1.03rem;color:#49594b}h1,h2{font-family:Georgia,'Times New Roman',serif;font-weight:normal;line-height:1.1;letter-spacing:-.035em;margin:0}#home h1{font-size:clamp(2.5rem,5vw,4rem)}.cutout{display:flex;align-items:center;margin-bottom:1.8rem}.cutout span{display:grid;place-items:center;width:37px;height:37px;border:1px solid #859078;border-radius:50%;font:1.25rem Georgia,serif;background:#f2f1de}.cutout span:nth-of-type(2){background:#2e4a38;color:#f4de9d}.cutout i{width:25px;border-top:1px solid #9aa68d}.room-head{padding:1.4rem 1.55rem;display:flex;align-items:center;justify-content:space-between;gap:.8rem}.room-head h1{font-size:clamp(1.55rem,4vw,2.4rem)}.room-head .eyebrow{margin-bottom:.3rem}.folder-strip{padding:.8rem 1.55rem;display:flex;flex-wrap:wrap;align-items:center;gap:.55rem;background:#e8ecde;border-top:1px solid #d0d6c5;border-bottom:1px solid #d0d6c5}.folder-strip div{flex:1;min-width:170px}.folder-strip strong,.folder-strip span{display:block}.folder-strip strong{font-size:.95rem}.folder-strip span{margin-top:.15rem;font-size:.83rem;color:#4b604e;overflow-wrap:anywhere}.folder-strip button{font-size:.84rem}#log{display:flex;flex-direction:column;gap:.8rem;max-height:50vh;overflow:auto;padding:1.1rem 1.55rem}#log:empty{padding:0}#empty{padding:2.5rem 1.5rem;text-align:center;color:var(--muted)}.msg{align-self:flex-start;max-width:min(92%,570px);background:#eeeee4;border:1px solid #d4d8c9;border-radius:10px 10px 10px 2px;padding:.72rem .86rem;overflow-wrap:anywhere}.msg.mine{align-self:flex-end;background:#e3ead5;border-color:#c1cdb0;border-radius:10px 10px 2px 10px}.msg .by{color:#3d5845;font-size:.8rem;margin:0}.msg .body{white-space:pre-wrap;line-height:1.5;margin:.55rem 0}.msg details,.msg button{font-size:.8rem}.msg details{color:#465a4a}.msg details summary{cursor:pointer}.msg code{display:block;line-height:1.5;font: .85rem/1.6 Consolas,monospace;letter-spacing:.08em;margin:.5rem 0}.msg a{color:#294332}.msg .redownload{background:transparent;border:0;color:#3e5846;text-decoration:underline;padding:.45rem 0 0}.composer{padding:1.05rem 1.55rem;border-top:1px solid #dadccb}.actions{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap}footer,.status{max-width:1190px;padding:0 1.35rem;margin:1rem auto;color:var(--muted);font-size:.84rem;line-height:1.5}footer{display:flex;gap:.65rem;padding-bottom:1.3rem}footer strong{flex:none}#status:not(:empty){padding:.75rem 1.1rem;background:#e6ebdf;border:1px solid #bbc9b2;border-radius:6px;max-width:1146px}dialog{width:min(90vw,490px);border:1px solid #b9c1ac;padding:1.6rem;color:var(--ink);background:#fffdf4;border-radius:12px;box-shadow:0 16px 60px #14251d30}dialog::backdrop{background:#172d24a8}dialog h2{font-size:2rem;margin:.4rem 2rem 1rem 0}.dismiss{float:right;background:transparent;font-size:1.7rem;line-height:1;padding:.2rem .4rem}.error{color:#923e28}.error:empty,#copy-result:empty{display:none}#invite-code,#join-code{font: .85rem/1.5 Consolas,monospace;overflow-wrap:anywhere}[hidden]{display:none!important}@media(max-width:720px){main{grid-template-columns:1fr;margin-top:1rem;gap:.8rem;padding:0 .8rem}aside{display:grid;grid-template-columns:1fr 1.5fr;gap:1rem}.side-section+.side-section{margin:0;padding:0;border:0}.paper,#home{min-height:300px}.room-head,.folder-strip,.composer,#log{padding-left:.9rem;padding-right:.9rem}footer{display:block}.brand{gap:.55rem;letter-spacing:.12em}header{padding:.8rem .9rem;gap:.4rem}nav a{padding:.4rem .35rem;font-size:.84rem}.status{padding:0 .8rem}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto}}\n\nheader nav #notebook-open {\n  align-self: stretch;\n  padding: .45rem .75rem;\n  border: 1px solid #889380;\n  background: transparent;\n  color: inherit;\n  font-size: .95rem;\n}\n.notebook-warning {\n  max-width: 1146px;\n  margin: .75rem auto;\n  padding: .75rem 1rem;\n  border: 1px solid #ad8757;\n  border-radius: 6px;\n  background: #fff0d6;\n}\n.notebook-warning p { margin: 0 0 .5rem; }\n@media (max-width: 720px) {\n  header nav #notebook-open { padding: .4rem .35rem; font-size: .84rem; }\n}\n\nfooter .author-credit {font:normal 11px/1.45 system-ui;letter-spacing:.2px;color:inherit;}","markup":"\n\u003cheader\u003e\u003ca class=\"brand\" href=\"?vue=machine\"\u003e\u003cspan class=\"monogram\" aria-hidden=\"true\"\u003eE\u003c/span\u003e\u003cspan\u003eENIGMA\u003c/span\u003e\u003c/a\u003e\u003cnav aria-label=\"Navigation principale\"\u003e\u003ca href=\"?vue=machine\"\u003eLa machine\u003c/a\u003e\u003ca class=\"active\" href=\"?vue=messagerie\" aria-current=\"page\"\u003eMessagerie\u003c/a\u003e\u003cbutton type=\"button\" id=\"notebook-open\" aria-haspopup=\"dialog\"\u003eCarnet des messages\u003c/button\u003e\u003c/nav\u003e\u003c/header\u003e\n\u003cmain\u003e\u003caside\u003e\n\u003cdiv class=\"side-section\"\u003e\u003clabel for=\"nickname\"\u003eTon pseudonyme\u003c/label\u003e\u003cinput id=\"nickname\" placeholder=\"Ex. Patcher\" maxlength=\"40\" autocomplete=\"off\"\u003e\u003cp class=\"hint\"\u003eVisible dans tes messages.\u003c/p\u003e\u003c/div\u003e\n\u003cdiv class=\"side-section\"\u003e\u003cp class=\"label\"\u003eTes salons\u003c/p\u003e\u003cdiv id=\"rooms\"\u003e\u003c/div\u003e\u003cbutton class=\"gold full\" id=\"create-room\"\u003eCréer un salon\u003c/button\u003e\u003cbutton class=\"line full\" id=\"open-join\"\u003eRejoindre avec un code\u003c/button\u003e\u003c/div\u003e\n\u003c/aside\u003e\u003csection class=\"paper\" aria-label=\"Conversation\"\u003e\n\u003cdiv id=\"home\"\u003e\u003cdiv class=\"cutout\" aria-hidden=\"true\"\u003e\u003cspan\u003eQ\u003c/span\u003e\u003ci\u003e\u003c/i\u003e\u003cspan\u003eE\u003c/span\u003e\u003ci\u003e\u003c/i\u003e\u003cspan\u003eW\u003c/span\u003e\u003c/div\u003e\u003ch1\u003eMessagerie Enigma\u003c/h1\u003e\u003cp\u003eCrée un salon et partage son code en privé. Vous pourrez échanger des fichiers chiffrés ou lire les nouveaux messages dans un dossier partagé.\u003c/p\u003e\u003c/div\u003e\n\u003cdiv id=\"conversation\" hidden\u003e\n\u003cdiv class=\"room-head\"\u003e\u003cdiv\u003e\u003cp class=\"eyebrow\"\u003eConversation\u003c/p\u003e\u003ch1 id=\"room-name\"\u003e\u003c/h1\u003e\u003c/div\u003e\u003cbutton id=\"share-room\" class=\"light\"\u003eInvitation\u003c/button\u003e\u003c/div\u003e\n\u003cdiv class=\"folder-strip\"\u003e\u003cdiv\u003e\u003cstrong id=\"mode-label\"\u003eÉchange par fichier\u003c/strong\u003e\u003cspan id=\"mode-info\"\u003eTransmets le fichier téléchargé à ton correspondant.\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"light\" id=\"link-folder\"\u003eRelier un dossier partagé\u003c/button\u003e\u003cbutton class=\"light\" id=\"detach\" hidden\u003eDétacher\u003c/button\u003e\u003c/div\u003e\n\u003cdiv id=\"log\" role=\"log\" aria-label=\"Messages\" aria-live=\"polite\" aria-relevant=\"additions\"\u003e\u003c/div\u003e\u003cdiv id=\"empty\"\u003eAucun message dans cette conversation.\u003c/div\u003e\n\u003cdiv class=\"composer\"\u003e\u003clabel for=\"draft\"\u003eTon message\u003c/label\u003e\u003ctextarea id=\"draft\" placeholder=\"Écris ton message…\" maxlength=\"4000\" rows=\"3\"\u003e\u003c/textarea\u003e\u003cdiv class=\"actions\"\u003e\u003cbutton id=\"send\" class=\"dark\"\u003eExporter le message\u003c/button\u003e\u003cbutton id=\"open-import\" class=\"light\"\u003eLire un fichier reçu\u003c/button\u003e\u003cinput type=\"file\" id=\"import-files\" accept=\".enigma,application/json\" multiple hidden\u003e\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e\u003c/section\u003e\u003c/main\u003e\n\u003cp class=\"status\" id=\"status\" role=\"status\" aria-live=\"polite\"\u003e\u003c/p\u003e\n\u003cdiv class=\"notebook-warning\" id=\"notebook-warning\" hidden\u003e\u003cp role=\"status\" id=\"notebook-problem\"\u003e\u003c/p\u003e\u003cbutton type=\"button\" id=\"notebook-retry\" class=\"light\"\u003eRéessayer l’inscription\u003c/button\u003e\u003c/div\u003e\n\u003cfooter\u003e\u003cstrong\u003eSur cet appareil\u003c/strong\u003e\u003cspan\u003eRetrouve les messages exportés et reçus dans le carnet de ce navigateur.\u003c/span\u003e\u003csmall class=\"author-credit\"\u003eCréé par Patcher · © 2026\u003c/small\u003e\u003c/footer\u003e\n\u003cdialog id=\"join-dialog\"\u003e\u003cform method=\"dialog\"\u003e\u003cbutton class=\"dismiss\" aria-label=\"Fermer\"\u003e×\u003c/button\u003e\u003c/form\u003e\u003ch2\u003eRejoindre un salon\u003c/h2\u003e\u003clabel for=\"join-code\"\u003eCode d’invitation reçu\u003c/label\u003e\u003ctextarea id=\"join-code\" rows=\"4\" spellcheck=\"false\" placeholder=\"ENIGMA1.…\"\u003e\u003c/textarea\u003e\u003cp class=\"error\" id=\"join-error\" role=\"alert\"\u003e\u003c/p\u003e\u003cbutton id=\"join-room\" class=\"dark\"\u003eRejoindre\u003c/button\u003e\u003c/dialog\u003e\n\u003cdialog id=\"invite-dialog\"\u003e\u003cform method=\"dialog\"\u003e\u003cbutton class=\"dismiss\" aria-label=\"Fermer\"\u003e×\u003c/button\u003e\u003c/form\u003e\u003ch2\u003eInviter un correspondant\u003c/h2\u003e\u003cp\u003eEnvoie ce code en privé. Ton correspondant ouvre \u003cstrong\u003eMessagerie\u003c/strong\u003e dans sa copie d’Enigma, puis choisit \u003cstrong\u003eRejoindre avec un code\u003c/strong\u003e.\u003c/p\u003e\u003clabel for=\"invite-code\"\u003eCode secret du salon\u003c/label\u003e\u003ctextarea id=\"invite-code\" readonly rows=\"4\" spellcheck=\"false\"\u003e\u003c/textarea\u003e\u003cp class=\"hint\"\u003eCe code donne accès aux messages du salon. Conserve-le en dehors du dossier partagé.\u003c/p\u003e\u003cbutton id=\"copy-invite\" class=\"dark\"\u003eCopier le code\u003c/button\u003e\u003cp id=\"copy-result\" role=\"status\"\u003e\u003c/p\u003e\u003c/dialog\u003e\n\u003cdialog id=\"folder-dialog\"\u003e\u003cform method=\"dialog\"\u003e\u003cbutton class=\"dismiss\" aria-label=\"Fermer\"\u003e×\u003c/button\u003e\u003c/form\u003e\u003ch2\u003eRelier un dossier partagé\u003c/h2\u003e\u003cp\u003eChoisissez tous les deux le même dossier déjà partagé en écriture sur votre réseau ou synchronisé entre vos deux PC. Chacun ouvre le même salon dans Enigma.\u003c/p\u003e\u003cp\u003eEnigma y dépose les messages chiffrés et lit les nouveaux fichiers tant que la conversation est ouverte. Tu peux reconnecter ce dossier après chaque lancement.\u003c/p\u003e\u003cbutton id=\"choose-folder\" class=\"dark\"\u003eChoisir le dossier\u003c/button\u003e\u003cp id=\"folder-error\" class=\"error\" role=\"alert\"\u003e\u003c/p\u003e\u003c/dialog\u003e\n\u003cnoscript\u003eActive JavaScript pour utiliser la messagerie.\u003c/noscript\u003e","title":"Enigma · Messagerie"}};
  const view = isChat ? views.messagerie : views.machine;
  document.title = view.title;
  document.getElementById('view-style').textContent = view.css + "\ndialog.cn-dialog {\n  color-scheme: light;\n  box-sizing: border-box;\n  position: fixed;\n  inset: 0;\n  margin: auto;\n  width: min(720px, calc(100vw - 28px));\n  max-width: 100%;\n  max-height: calc(100vh - 28px);\n  max-height: calc(100dvh - 28px);\n  padding: 0;\n  overflow: auto;\n  border: 1px solid #a8b19e;\n  border-radius: 12px;\n  background: #faf8ee;\n  color: #203529;\n  font: 15px/1.5 \"Segoe UI\", system-ui, sans-serif;\n  box-shadow: 0 22px 78px #101a16a1;\n}\n.cn-dialog::backdrop { background: #0c1a14bb; }\n.cn-dialog *, .cn-dialog *::after, .cn-dialog *::before { box-sizing: border-box; }\n.cn-dialog .cn-heading {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n  padding: 1.15rem clamp(1rem, 4vw, 1.7rem);\n  background: #233c2e;\n  color: #fbf5dc;\n  border-bottom: 2px solid #b99a60;\n}\n.cn-dialog .cn-heading h2 {\n  margin: 0;\n  color: inherit;\n  font: normal clamp(1.55rem, 4vw, 2.15rem)/1.14 Georgia, serif;\n  letter-spacing: -.025em;\n}\n.cn-dialog .cn-content { padding: 1rem clamp(1rem, 4vw, 1.7rem) 1.5rem; }\n.cn-dialog .cn-status {\n  font-size: .93rem;\n  padding: .68rem clamp(1rem, 4vw, 1.7rem);\n  margin: 0;\n  background: #e3ead8;\n  color: #234530;\n}\n.cn-dialog .cn-status.cn-error { background: #fce8d9; color: #702b1c; }\n.cn-dialog .cn-status:empty { display: none; }\n.cn-dialog .cn-intro { margin: 0 0 1rem; color: #536356; font-size: .94rem; }\n.cn-dialog .cn-empty {\n  padding: 1.45rem 1.15rem;\n  border: 1px dashed #aaaf9f;\n  border-radius: 6px;\n}\n.cn-dialog .cn-empty h3 { margin: 0; font: normal 1.24rem/1.4 Georgia, serif; color: #273e30; }\n.cn-dialog .cn-empty p { max-width: 59ch; margin: .55rem 0 0; font-size: .94rem; color: #536356; }\n.cn-dialog .cn-list { border-block: 1px solid #c3c9b9; }\n.cn-dialog .cn-entry + .cn-entry { border-top: 1px solid #c3c9b9; }\n.cn-dialog .cn-entry summary {\n  display: flex;\n  align-items: center;\n  gap: .6rem;\n  padding: .85rem .3rem;\n  color: #203529;\n  cursor: pointer;\n  list-style: none;\n}\n.cn-dialog .cn-entry summary::-webkit-details-marker { display: none; }\n.cn-dialog .cn-clear { margin: 0 0 .9rem; }\n.cn-dialog .cn-clear summary { justify-content: flex-start; font-size: .9rem; font-weight: 600; }\n.cn-dialog .cn-clear .cn-text { margin: .2rem 0 .8rem; }\n.cn-dialog .cn-field.cn-filter { max-width: 16rem; margin-bottom: 1rem; }\n.cn-dialog .cn-no-matches, .cn-dialog .cn-question { margin: .7rem 0; }\n.cn-dialog .cn-entry summary::before {\n  content: '';\n  height: .48rem;\n  width: .48rem;\n  flex: none;\n  margin-right: .2rem;\n  border: solid #516644;\n  border-width: 0 1.7px 1.7px 0;\n  transform: rotate(-45deg);\n}\n.cn-dialog .cn-entry[open] \u003e summary::before, .cn-dialog .cn-clear[open] \u003e summary::before { transform: rotate(45deg); }\n.cn-dialog .cn-row { min-width: 0; width: 100%; display: flex; align-items: baseline; gap: .7rem; flex-wrap: wrap; }\n.cn-dialog .cn-contact { flex: 1 1 7rem; overflow-wrap: anywhere; min-width: 0; font-weight: 650; }\n.cn-dialog .cn-direction { color: #3c5a44; font-size: .81rem; font-weight: 650; }\n.cn-dialog .cn-date { color: #536356; font-size: .82rem; white-space: nowrap; }\n.cn-dialog .cn-details, .cn-dialog .cn-preview {\n  padding: 1rem;\n  border: 1px solid #d3d7c9;\n  background: #fffdf4;\n  border-radius: 6px;\n}\n.cn-dialog .cn-details { margin: 0 0 1rem; }\n.cn-dialog .cn-line { margin: 0 0 .8rem; }\n.cn-dialog .cn-line:last-child { margin-bottom: 0; }\n.cn-dialog .cn-caption { display: block; font-size: .85rem; color: #415947; }\n.cn-dialog .cn-code, .cn-dialog .cn-text {\n  display: block;\n  margin: .25rem 0 0;\n  max-height: 12rem;\n  overflow: auto;\n  overflow-wrap: anywhere;\n  white-space: pre-wrap;\n  color: #23372a;\n}\n.cn-dialog .cn-code { font: .92rem/1.65 Consolas, ui-monospace, monospace; letter-spacing: .065em; }\n.cn-dialog .cn-text { font-size: .97rem; }\n.cn-dialog .cn-form { display: grid; gap: .9rem; }\n.cn-dialog .cn-field { display: grid; gap: .3rem; min-width: 0; font-size: .89rem; color: #344c3c; font-weight: 650; }\n.cn-dialog .cn-field input, .cn-dialog .cn-field textarea, .cn-dialog .cn-field select {\n  width: 100%;\n  min-width: 0;\n  margin: 0;\n  padding: .62rem .72rem;\n  border: 1px solid #99a591;\n  border-radius: 5px;\n  background: #fffef9;\n  color: #22382c;\n  font: 400 .97rem/1.45 \"Segoe UI\", system-ui, sans-serif;\n}\n.cn-dialog .cn-field textarea { resize: vertical; min-height: 4.25rem; }\n.cn-dialog .cn-controls { display: flex; flex-wrap: wrap; gap: .6rem; }\n.cn-dialog .cn-action {\n  display: inline-flex;\n  justify-content: center;\n  align-items: center;\n  padding: .55rem .9rem;\n  border: 1px solid #9cab96;\n  border-radius: 5px;\n  background: #faf9ef;\n  color: #274433;\n  font: 600 .89rem/1.3 \"Segoe UI\", system-ui, sans-serif;\n  cursor: pointer;\n}\n.cn-dialog .cn-heading .cn-action { color: #f8f2dd; border-color: #8e9b86; background: transparent; }\n.cn-dialog .cn-action.cn-primary { color: #fff9e8; background: #2b4d38; border-color: #2b4d38; }\n.cn-dialog .cn-action.cn-remove { color: #fff9e8; background: #87432e; border-color: #87432e; }\n.cn-dialog .cn-action:disabled { opacity: .58; cursor: wait; }\n.cn-dialog :focus-visible { outline: 3px solid #aa783e; outline-offset: 3px; }\n@media (max-width: 480px) {\n  .cn-dialog .cn-row { column-gap: .5rem; row-gap: .2rem; }\n  .cn-dialog .cn-date { flex-basis: 100%; }\n}\n";
  document.body.innerHTML = view.markup;
/*! Enigma · Créé par Patcher. Copyright © 2026 Patcher. */
/* Each file on this device has its own notebook. The record key and the encrypted
   entries live in the same browser profile; neither is embedded in the HTML. */
(() => {
  'use strict';
  const databaseName = 'enigma-transmissions-v1:' + window.location.pathname;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let connection;

  function openDatabase() {
    if (!globalThis.indexedDB || !globalThis.crypto?.subtle) {
      return Promise.reject(new Error('Le carnet nécessite un navigateur qui autorise le stockage local et le chiffrement. Essaie Edge ou Chrome en fenêtre normale.'));
    }
    if (!connection) {
      connection = new Promise((resolve, reject) => {
        const request = indexedDB.open(databaseName, 1);
        request.onupgradeneeded = () => {
          request.result.createObjectStore('meta', {keyPath: 'id'});
          request.result.createObjectStore('entries', {keyPath: 'id'});
        };
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          db.onversionchange = () => { db.close(); connection = undefined; };
          db.onclose = () => { connection = undefined; };
          resolve(db);
        };
      }).catch(error => { connection = undefined; throw error; });
    }
    return connection;
  }

  // Resolve writes only after commit. IndexedDB keeps the read/conditional write
  // below in one serialised transaction, including across tabs.
  function transaction(db, stores, mode, start) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(stores, mode);
      let result, failure;
      const done = value => { result = value; };
      const abort = err => { failure = err; tx.abort(); };
      tx.oncomplete = () => resolve(result);
      tx.onabort = () => reject(failure || tx.error || new Error('Écriture locale interrompue.'));
      try { start(tx, done, abort); } catch (err) { abort(err); }
    });
  }
  function read(db, store, key) {
    return transaction(db, [store], 'readonly', (tx, done) => {
      const objectStore = tx.objectStore(store);
      const request = key === undefined ? objectStore.getAll() : objectStore.get(key);
      request.onsuccess = () => done(request.result);
    });
  }
  async function getKey(db) {
    const saved = await read(db, 'meta', 'key');
    if (saved) return saved.value;
    const candidate = await crypto.subtle.generateKey({name:'AES-GCM',length:256}, false, ['encrypt','decrypt']);
    return transaction(db, ['meta','entries'], 'readwrite', (tx, done, abort) => {
      const meta = tx.objectStore('meta');
      const check = meta.get('key');
      check.onsuccess = () => {
        if (check.result) { done(check.result.value); return; }
        const count = tx.objectStore('entries').count();
        count.onsuccess = () => {
          if (count.result) { abort(new Error('La clé locale de ce carnet est introuvable dans ce navigateur.')); return; }
          try { meta.put({id:'key',value:candidate}); done(candidate); }
          catch (err) { abort(err); }
        };
      };
    });
  }
  function checkRecord(raw) {
    const {id,kind,direction,date,contact,code,text,note} = raw;
    if (typeof id !== 'string' || !id.length || id.length > 180 ||
        !['machine','message'].includes(kind) || !['sent','received'].includes(direction) ||
        typeof date !== 'string' || !Number.isFinite(Date.parse(date)) ||
        typeof contact !== 'string' || contact.length > 80 || typeof note !== 'string' || note.length > 4000 ||
        typeof text !== 'string' || typeof code !== 'string' || (!code.length && !text.length)) {
      throw new Error('La fiche de transmission est incomplète.');
    }
    return {id,kind,direction,date,contact,code,text,note};
  }
  function cipherParams(id, iv) {
    return {name:'AES-GCM',iv,additionalData:encoder.encode('EnigmaCarnet1:' + id)};
  }
  async function seal(key, record, revision) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const body = await crypto.subtle.encrypt(cipherParams(record.id,iv), key, encoder.encode(JSON.stringify(record)));
    return {id:record.id,revision,iv,body};
  }
  async function unseal(key, row) {
    try {
      const bytes = await crypto.subtle.decrypt(cipherParams(row.id,row.iv), key, row.body);
      const record = checkRecord(JSON.parse(decoder.decode(bytes)));
      if (record.id !== row.id) throw new Error();
      return record;
    } catch { throw new Error('Une fiche du carnet est illisible dans ce profil de navigateur.'); }
  }
  function writeIfRevision(db, row, expectedRevision) {
    return transaction(db, ['entries'], 'readwrite', (tx, done, abort) => {
      const entries = tx.objectStore('entries');
      const check = entries.get(row.id);
      check.onsuccess = () => {
        if ((check.result?.revision ?? 0) !== expectedRevision) { done(false); return; }
        try { entries.put(row); done(true); } catch (err) { abort(err); }
      };
    });
  }
  async function add(raw, {restore = false} = {}) {
    const record = checkRecord(raw);
    const db = await openDatabase();
    const key = await getKey(db);
    const row = await seal(key, record, 1);
    const previous = await transaction(db, ['entries','meta'], 'readwrite', (tx, done) => {
      const entries = tx.objectStore('entries');
      const meta = tx.objectStore('meta');
      const marker = 'removed:' + record.id;
      const check = entries.get(record.id);
      check.onsuccess = () => {
        if (check.result) { done(check.result); return; }
        const removed = meta.get(marker);
        removed.onsuccess = () => {
          // Scanning the same folder again must respect a prior removal.
          if (removed.result && !restore) { done(null); return; }
          if (removed.result) meta.delete(marker);
          entries.put(row);
        };
      };
    });
    if (previous === null) return null;
    if (!previous) return record;
    const existing = await unseal(key, previous);
    if (existing.code !== record.code || existing.text !== record.text || existing.kind !== record.kind) {
      throw new Error('Une autre transmission utilise déjà cet identifiant.');
    }
    return existing;
  }
  async function remove(id) {
    const db = await openDatabase();
    await transaction(db, ['entries','meta'], 'readwrite', tx => {
      const entries = tx.objectStore('entries');
      const check = entries.get(id);
      check.onsuccess = () => {
        if (!check.result) return;
        entries.delete(id);
        // Only chat packets can be automatically re-imported from a linked folder.
        if (id.startsWith('msg:')) tx.objectStore('meta').put({id:'removed:' + id});
      };
    });
  }
  async function list() {
    const db = await openDatabase();
    const rows = await read(db, 'entries');
    if (!rows.length) return [];
    const key = await getKey(db);
    const records = await Promise.all(rows.map(row => unseal(key,row)));
    return records.sort((a,b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
  }
  async function update(id, changes) {
    if (!changes || Object.keys(changes).some(k => k !== 'contact' && k !== 'note')) throw new Error('Modification de fiche invalide.');
    const db = await openDatabase();
    const key = await getKey(db);
    for (let attempt = 0; attempt < 6; attempt++) {
      const row = await read(db, 'entries', id);
      if (!row) throw new Error('Cette fiche est introuvable.');
      const record = checkRecord({...await unseal(key,row),...changes});
      if (await writeIfRevision(db, await seal(key,record,row.revision+1), row.revision)) return record;
    }
    throw new Error('Cette fiche a changé dans une autre fenêtre. Rouvre-la puis réessaie.');
  }
  function friendly(method) {
    return async (...args) => {
      try { return await method(...args); }
      catch (err) {
        if (err?.name === 'QuotaExceededError') throw new Error('Le stockage du navigateur est plein. La fiche n’a pas été enregistrée.');
        if (['SecurityError','NotAllowedError','InvalidStateError','UnknownError','DataCloneError'].includes(err?.name)) {
          throw new Error('Le stockage local du carnet est indisponible dans ce navigateur ou ce profil.');
        }
        throw err;
      }
    };
  }
  globalThis.EnigmaJournal = Object.freeze({add:friendly(add), list:friendly(list), update:friendly(update), remove:friendly(remove)});
})();

(() => {
  'use strict';

  const dateFormat = new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  });
  let dialog, title, content, status;
  let revision = 0;

  function element(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text !== undefined) item.textContent = text;
    return item;
  }

  function button(text, action, primary = false) {
    const item = element('button', primary ? 'cn-action cn-primary' : 'cn-action', text);
    item.type = 'button';
    item.addEventListener('click', action);
    return item;
  }

  function labelled(text, control) {
    const label = element('label', 'cn-field');
    label.append(element('span', '', text), control);
    return label;
  }

  function contactField(value = '') {
    const input = element('input');
    input.type = 'text';
    input.maxLength = 80;
    input.value = value;
    return input;
  }

  function notesField(value = '') {
    const input = element('textarea');
    input.rows = 3;
    input.maxLength = 4000;
    input.value = value;
    return input;
  }

  function line(label, value, code = false) {
    const wrapper = element('div', 'cn-line');
    wrapper.append(element('strong', 'cn-caption', label));
    const body = element(code ? 'code' : 'p', code ? 'cn-code' : 'cn-text');
    if (code && /^[A-Z\s]+$/.test(value)) {
      body.textContent = value.replace(/\s/g, '').match(/.{1,5}/g)?.join(' ') || '—';
    } else {
      body.textContent = value || '—';
    }
    wrapper.append(body);
    return wrapper;
  }

  function tell(message, error = false) {
    status.className = error ? 'cn-status cn-error' : 'cn-status';
    status.textContent = message;
  }

  function detailError(fallback, error) {
    const detail = error instanceof Error ? error.message : '';
    return detail && detail !== fallback ? fallback + ' ' + detail : fallback;
  }

  function show(heading) {
    if (!dialog) {
      dialog = element('dialog', 'cn-dialog');
      dialog.id = 'carnet-dialog';
      dialog.setAttribute('aria-labelledby', 'carnet-title');
      const top = element('div', 'cn-heading');
      title = element('h2');
      title.id = 'carnet-title';
      const close = button('Fermer', () => dialog.close());
      close.setAttribute('aria-label', 'Fermer le carnet');
      top.append(title, close);
      content = element('div', 'cn-content');
      status = element('p', 'cn-status');
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      dialog.append(top, status, content);
      document.body.append(dialog);
    }
    revision++;
    title.textContent = heading;
    content.replaceChildren();
    tell('');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    return revision;
  }

  function updateSummary(summary, record) {
    summary.replaceChildren();
    const row = element('span', 'cn-row');
    const source = record.kind === 'message' ? 'Messagerie' : 'Machine';
    row.append(element('span', 'cn-direction', source + ' · ' + (record.direction === 'sent' ? 'Émission' : 'Réception')));
    row.append(element('span', 'cn-contact', record.contact || (record.kind === 'machine' ? 'Machine' : 'Messagerie')));
    const time = element('time', 'cn-date', dateFormat.format(new Date(record.date)));
    time.dateTime = record.date;
    row.append(time);
    summary.append(row);
  }

  function transmission(record, afterRemoval) {
    const details = element('details', 'cn-entry');
    const summary = element('summary');
    const contents = element('div', 'cn-details');
    updateSummary(summary, record);
    details.append(summary, contents);

    function read() {
      contents.replaceChildren(line('Code Enigma', record.code, true));
      if (record.text) {
        const clear = element('details', 'cn-clear');
        clear.append(element('summary', '', 'Lire le texte en clair'), element('p', 'cn-text', record.text));
        contents.append(clear);
      }
      if (record.note) contents.append(line('Transcription / notes personnelles', record.note));
      const controls = element('div', 'cn-controls');
      controls.append(button('Modifier la fiche', edit), button('Supprimer du carnet', confirmRemoval));
      contents.append(controls);
    }

    function confirmRemoval() {
      const prompt = element('p', 'cn-question', 'Supprimer cette transmission du carnet de cet appareil ?');
      const keep = button('Garder', () => { read(); summary.focus(); });
      const remove = button('Supprimer', async () => {
        if (remove.disabled) return;
        remove.disabled = true;
        keep.disabled = true;
        const version = revision;
        try {
          await globalThis.EnigmaJournal.remove(record.id);
          if (version === revision && dialog.open) await afterRemoval();
        } catch (error) {
          if (version === revision && dialog.open) tell(detailError('Impossible de supprimer cette transmission.', error), true);
          remove.disabled = false;
          keep.disabled = false;
        }
      });
      remove.className += ' cn-remove';
      const controls = element('div', 'cn-controls');
      controls.append(keep, remove);
      contents.replaceChildren(prompt);
      if (record.kind === 'message') contents.append(element('p', 'cn-intro', 'Tu pourras la conserver à nouveau en ouvrant son fichier .enigma dans la messagerie.'));
      contents.append(controls);
      keep.focus();
    }

    function edit() {
      const contact = contactField(record.contact);
      const note = notesField(record.note);
      const form = element('form', 'cn-form');
      const controls = element('div', 'cn-controls');
      const save = element('button', 'cn-action cn-primary', 'Enregistrer les modifications');
      save.type = 'submit';
      controls.append(save, button('Annuler', () => { read(); summary.focus(); }));
      form.append(labelled('Contact / indicatif', contact), labelled('Transcription / notes personnelles', note), controls);
      form.addEventListener('submit', async event => {
        event.preventDefault();
        if (save.disabled) return;
        save.disabled = true;
        const changed = {};
        const newContact = contact.value.trim();
        if (newContact !== record.contact) changed.contact = newContact;
        if (note.value !== record.note) changed.note = note.value;
        const savedRevision = revision;
        try {
          const updated = await globalThis.EnigmaJournal.update(record.id, changed);
          if (savedRevision !== revision || !dialog.open) return;
          Object.assign(record, updated);
          updateSummary(summary, record);
          read();
          summary.focus();
          tell('Modifications enregistrées.');
        } catch (error) {
          if (savedRevision === revision && dialog.open) tell(detailError('La modification n’a pas été enregistrée.', error), true);
        } finally {
          save.disabled = false;
        }
      });
      contents.replaceChildren(form);
      contact.focus();
    }

    let populated = false;
    details.addEventListener('toggle', () => {
      if (details.open && !populated) {
        populated = true;
        read();
      }
    });
    return details;
  }

  async function openNotebook(message = '', selectedId = '', initialKind = 'all') {
    const version = show('Carnet des transmissions');
    tell('Ouverture du carnet…');
    try {
      const records = await globalThis.EnigmaJournal.list();
      if (version !== revision || !dialog.open) return;
      const intro = element('p', 'cn-intro', 'Tes transmissions sont conservées sur cet appareil. Pour les retrouver, rouvre ce fichier au même emplacement avec le même profil de navigateur.');
      content.append(intro);
      if (!records.length) {
        const empty = element('div', 'cn-empty');
        empty.append(element('h3', '', 'Aucune transmission enregistrée'),
          element('p', '', 'Depuis la machine, utilise « Inscrire au carnet » pour conserver une dépêche. Les messages de la messagerie sont inscrits à l’export et à la lecture.'));
        content.append(empty);
      } else {
        const filter = element('select');
        filter.id = 'cn-filter';
        for (const [kind, label] of [['all','Toutes les transmissions'], ['message','Messagerie'], ['machine','Machine']]) {
          const option = element('option', '', label);
          option.value = kind;
          filter.append(option);
        }
        filter.value = initialKind;
        const entries = element('div', 'cn-list');
        function draw() {
          entries.replaceChildren();
          const visible = records.filter(record => filter.value === 'all' || filter.value === record.kind);
          for (const record of visible) {
            const item = transmission(record, () => openNotebook('Transmission supprimée du carnet.', '', filter.value));
            if (record.id === selectedId) item.open = true;
            entries.append(item);
          }
          if (!visible.length) {
            entries.append(element('p', 'cn-no-matches', filter.value === 'message'
              ? 'Le carnet conservera les messages que tu exportes ou que tu ouvres dans la messagerie.'
              : 'Les transmissions que tu inscris depuis la machine apparaîtront ici.'));
          }
        }
        filter.addEventListener('change', draw);
        const field = labelled('Afficher', filter);
        field.className += ' cn-filter';
        content.append(field, entries);
        draw();
      }
      tell(message);
    } catch (error) {
      if (version === revision && dialog.open) {
        tell(detailError('Le carnet n’a pas pu être ouvert.', error), true);
      }
    }
  }

  function openMachine({input, output, direction: initialDirection, contact: initialContact = '', note: initialNote = ''} = {}) {
    const version = show('Inscrire une transmission');
    if (!input?.trim() || !output?.trim()) {
      tell('Saisis d’abord un message sur la machine.', true);
      return;
    }

    const form = element('form', 'cn-form');
    const direction = element('select');
    direction.id = 'cn-direction';
    for (const [value, text] of [['sent', 'Émission · je chiffre un message'], ['received', 'Réception · je déchiffre un code']]) {
      const option = element('option', '', text);
      option.value = value;
      direction.append(option);
    }
    direction.value = initialDirection === 'received' ? 'received' : 'sent';
    const preview = element('div', 'cn-preview');
    const contact = contactField(initialContact);
    contact.id = 'cn-machine-contact';
    const note = notesField(initialNote);
    note.id = 'cn-machine-note';
    const controls = element('div', 'cn-controls');
    const save = element('button', 'cn-action cn-primary', 'Enregistrer dans le carnet');
    save.type = 'submit';
    save.id = 'cn-machine-save';
    controls.append(save);
    form.append(labelled('Sens de la transmission', direction), preview,
      labelled('Contact / indicatif (facultatif)', contact),
      labelled('Transcription / notes personnelles (facultatif)', note), controls);
    content.append(form);

    function updatePreview() {
      const received = direction.value === 'received';
      preview.replaceChildren(line('Code Enigma', received ? input : output, true),
        line(received ? 'Déchiffrement' : 'Texte du message', received ? output : input));
    }
    direction.addEventListener('change', updatePreview);
    updatePreview();

    let entryId;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (save.disabled) return;
      save.disabled = true;
      try {
        entryId ||= crypto.randomUUID();
        const received = direction.value === 'received';
        const record = {id: entryId, kind: 'machine', direction: direction.value,
          date: new Date().toISOString(), contact: contact.value.trim(), note: note.value,
          code: received ? input : output, text: received ? output : input};
        await globalThis.EnigmaJournal.add(record);
        if (version === revision && dialog.open) {
          await openNotebook('Transmission enregistrée sur cet appareil.', entryId);
        }
      } catch (error) {
        if (version === revision && dialog.open) tell(detailError('La transmission n’a pas été enregistrée.', error), true);
      } finally {
        save.disabled = false;
      }
    });
  }

  globalThis.EnigmaCarnet = Object.freeze({open: (kind = 'all') => openNotebook('', '', kind), openMachine});
})();

  if (isChat) {
(() => {
  // ../../sites/enigma-atelier/public/atelier/enigma-core.mjs
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var ROTORS = Object.freeze({
    I: Object.freeze({ wiring: "EKMFLGDQVZNTOWYHXUSPAIBRCJ", notch: "Q" }),
    II: Object.freeze({ wiring: "AJDKSIRUXBLHWTMCQGZNPYFVOE", notch: "E" }),
    III: Object.freeze({ wiring: "BDFHJLCPRTXVZNYEIWGAKMUSQO", notch: "V" }),
    IV: Object.freeze({ wiring: "ESOVPZJAYQUIRHXLNFTGKDCMWB", notch: "J" }),
    V: Object.freeze({ wiring: "VZBRGITYUPSDNHLXAWMJQOFECK", notch: "Z" })
  });
  var REFLECTORS = Object.freeze({
    B: "YRUHQSLDPXNGOKMIEBFZCWVJAT",
    C: "FVPJIAOYEDRZXWGCTKUQSBNMHL"
  });
  var DEFAULT_CONFIG = Object.freeze({
    rotors: Object.freeze(["I", "II", "III"]),
    rings: Object.freeze([1, 1, 1]),
    positions: Object.freeze(["A", "A", "A"]),
    plugboard: Object.freeze([]),
    reflector: "B"
  });
  var mod26 = (value) => (value % 26 + 26) % 26;
  var letterIndex = (letter) => letter.charCodeAt(0) - 65;
  var isLetter = (value) => typeof value === "string" && /^[A-Z]$/.test(value);
  var rotorMaps = Object.fromEntries(Object.entries(ROTORS).map(([name, rotor]) => {
    const forward = [...rotor.wiring].map(letterIndex);
    const reverse = Array(26);
    forward.forEach((output, input) => {
      reverse[output] = input;
    });
    return [name, { forward, reverse, notch: letterIndex(rotor.notch) }];
  }));
  function normalizeText(raw) {
    return String(raw ?? "").replace(/[œŒ]/g, "OE").replace(/[æÆ]/g, "AE").replace(/[ßẞ]/g, "SS").normalize("NFKD").replace(new RegExp("\\p{M}", "gu"), "").toUpperCase().replace(/[^A-Z]/g, "");
  }
  function validateConfig(config) {
    if (!config || typeof config !== "object" || Array.isArray(config)) {
      throw new Error("La configuration de la machine est invalide.");
    }
    if (!Array.isArray(config.rotors) || config.rotors.length !== 3 || config.rotors.some((name) => typeof name !== "string" || !Object.hasOwn(ROTORS, name))) {
      throw new Error("Choisis trois rotors parmi I, II, III, IV et V.");
    }
    if (new Set(config.rotors).size !== 3) {
      throw new Error("Chaque rotor doit \xEAtre diff\xE9rent : un rotor ne peut \xEAtre install\xE9 deux fois.");
    }
    if (!Array.isArray(config.rings) || config.rings.length !== 3 || config.rings.some((value) => !Number.isInteger(value) || value < 1 || value > 26)) {
      throw new Error("Chaque bague doit \xEAtre r\xE9gl\xE9e entre 1 (A) et 26 (Z).");
    }
    if (!Array.isArray(config.positions) || config.positions.length !== 3 || config.positions.some((value) => !isLetter(value))) {
      throw new Error("Choisis une lettre de d\xE9part de A \xE0 Z pour chacun des trois rotors.");
    }
    if (typeof config.reflector !== "string" || !Object.hasOwn(REFLECTORS, config.reflector)) {
      throw new Error("Choisis le r\xE9flecteur B ou C.");
    }
    if (!Array.isArray(config.plugboard) || config.plugboard.length > 13) {
      throw new Error("Le tableau de connexions accepte jusqu\u2019\xE0 13 c\xE2bles.");
    }
    const usedLetters = /* @__PURE__ */ new Set();
    for (const pair of config.plugboard) {
      if (typeof pair !== "string" || !/^[A-Z]{2}$/.test(pair)) {
        throw new Error("Chaque c\xE2ble doit relier deux lettres de A \xE0 Z, par exemple AB.");
      }
      if (pair[0] === pair[1]) {
        throw new Error(`Le c\xE2ble ${pair} doit relier deux lettres diff\xE9rentes.`);
      }
      for (const letter of pair) {
        if (usedLetters.has(letter)) {
          throw new Error(`La lettre ${letter} est d\xE9j\xE0 reli\xE9e \xE0 un autre c\xE2ble.`);
        }
        usedLetters.add(letter);
      }
    }
    return true;
  }
  function resolveConfig(config) {
    if (!config || typeof config !== "object" || Array.isArray(config)) {
      throw new Error("La configuration de la machine est invalide.");
    }
    const merged = { ...DEFAULT_CONFIG, ...config };
    validateConfig(merged);
    return Object.freeze({
      rotors: Object.freeze([...merged.rotors]),
      rings: Object.freeze([...merged.rings]),
      positions: Object.freeze([...merged.positions]),
      plugboard: Object.freeze([...merged.plugboard]),
      reflector: merged.reflector
    });
  }
  var EnigmaMachine = class {
    #positions;
    #initialPositions;
    #rotors;
    #ringOffsets;
    #plugboard;
    #reflector;
    constructor(config = DEFAULT_CONFIG) {
      this.config = resolveConfig(config);
      this.#positions = this.config.positions.map(letterIndex);
      this.#initialPositions = [...this.#positions];
      this.#rotors = this.config.rotors.map((name) => rotorMaps[name]);
      this.#ringOffsets = this.config.rings.map((ring) => ring - 1);
      this.#reflector = [...REFLECTORS[this.config.reflector]].map(letterIndex);
      this.#plugboard = Array.from({ length: 26 }, (_, index) => index);
      for (const pair of this.config.plugboard) {
        const [a, b] = [...pair].map(letterIndex);
        this.#plugboard[a] = b;
        this.#plugboard[b] = a;
      }
    }
    getPositions() {
      return this.#positions.map((index) => ALPHABET[index]);
    }
    /** Changes current windows; reset() still returns to the configured start. */
    setPositions(positions) {
      if (!Array.isArray(positions) || positions.length !== 3 || positions.some((p) => !isLetter(p))) {
        throw new Error("Les positions doivent contenir trois lettres de A \xE0 Z.");
      }
      this.#positions = positions.map(letterIndex);
      return this;
    }
    reset() {
      this.#positions = [...this.#initialPositions];
      return this;
    }
    #step() {
      const middleAtNotch = this.#positions[1] === this.#rotors[1].notch;
      const rightAtNotch = this.#positions[2] === this.#rotors[2].notch;
      if (middleAtNotch) this.#positions[0] = mod26(this.#positions[0] + 1);
      if (middleAtNotch || rightAtNotch) this.#positions[1] = mod26(this.#positions[1] + 1);
      this.#positions[2] = mod26(this.#positions[2] + 1);
    }
    #throughRotor(value, index, reverse = false) {
      const offset = this.#positions[index] - this.#ringOffsets[index];
      const mapping = reverse ? this.#rotors[index].reverse : this.#rotors[index].forward;
      return mod26(mapping[mod26(value + offset)] - offset);
    }
    /**
     * One physical key press. Trace letters are at rotor boundaries in the
     * stationary A–Z frame, after stepping; they are not internal wire numbers.
     */
    press(input) {
      if (!isLetter(input)) {
        throw new Error("Appuie sur une seule lettre majuscule de A \xE0 Z.");
      }
      const before = this.getPositions().join("");
      this.#step();
      const after = this.getPositions().join("");
      const trace = [];
      let value = letterIndex(input);
      const pass = (stage, next) => {
        trace.push({ stage, from: ALPHABET[value], to: ALPHABET[next] });
        value = next;
      };
      pass("Connexions \xB7 entr\xE9e", this.#plugboard[value]);
      for (let index = 2; index >= 0; index--) {
        pass(`Rotor ${this.config.rotors[index]} \xB7 aller`, this.#throughRotor(value, index));
      }
      pass(`R\xE9flecteur ${this.config.reflector}`, this.#reflector[value]);
      for (let index = 0; index < 3; index++) {
        pass(`Rotor ${this.config.rotors[index]} \xB7 retour`, this.#throughRotor(value, index, true));
      }
      pass("Connexions \xB7 sortie", this.#plugboard[value]);
      return { input, output: ALPHABET[value], before, after, trace };
    }
    /** Advances this machine through all normalized letters of the message. */
    process(raw) {
      return [...normalizeText(raw)].map((letter) => this.press(letter).output).join("");
    }
  };

  // ../../sites/enigma-atelier/public/message-crypto.mjs
  var MAX_MESSAGE_LENGTH = 4e3;
  var MAX_CIPHERTEXT_BYTES = 36e3;
  var MAX_INVITATION_LENGTH = 1800;
  var MAX_INPUT_LENGTH = 4096;
  var encoder = new TextEncoder();
  var decoder = new TextDecoder("utf-8", { fatal: true });
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  var B64URL = /^[A-Za-z0-9_-]+$/;
  var INVITATION_KEYS = ["v", "roomId", "accessToken", "key"];
  var PAYLOAD_KEYS = ["id", "senderId", "nickname", "text", "clientTime"];
  function webCrypto() {
    const api = globalThis.crypto;
    if (!api?.getRandomValues || !api?.subtle) {
      throw new Error("Le chiffrement n\xE9cessite un navigateur r\xE9cent et une connexion HTTPS.");
    }
    return api;
  }
  function plainObject(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
  }
  function exactKeys(value, keys) {
    return plainObject(value) && Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key));
  }
  function encode64(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 8192) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function decode64(value, minBytes, maxBytes, label) {
    if (typeof value !== "string" || !value.length || value.length > Math.ceil(maxBytes * 4 / 3) || value.length % 4 === 1 || !B64URL.test(value)) {
      throw new Error(`${label} invalide.`);
    }
    let bytes;
    try {
      const binary = atob(value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4));
      bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    } catch {
      throw new Error(`${label} invalide.`);
    }
    if (bytes.length < minBytes || bytes.length > maxBytes || encode64(bytes) !== value) {
      throw new Error(`${label} invalide.`);
    }
    return bytes;
  }
  function uuid(value, label) {
    if (typeof value !== "string" || !UUID.test(value)) throw new Error(`${label} invalide.`);
    return value.toLowerCase();
  }
  function randomBytes(length) {
    return webCrypto().getRandomValues(new Uint8Array(length));
  }
  function randomUUID() {
    if (webCrypto().randomUUID) return webCrypto().randomUUID();
    const bytes = randomBytes(16);
    bytes[6] = bytes[6] & 15 | 64;
    bytes[8] = bytes[8] & 63 | 128;
    const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }
  function createInvitation() {
    return {
      v: 1,
      roomId: randomUUID(),
      accessToken: encode64(randomBytes(32)),
      key: encode64(randomBytes(32))
    };
  }
  function validateInvitation(value) {
    if (!exactKeys(value, INVITATION_KEYS) || value.v !== 1) {
      throw new Error("Cette invitation Enigma est invalide ou utilise une version inconnue.");
    }
    const roomId = uuid(value.roomId, "Identifiant du salon");
    decode64(value.accessToken, 32, 32, "Code d\u2019acc\xE8s");
    decode64(value.key, 32, 32, "Cl\xE9 de chiffrement");
    if (value.accessToken === value.key) {
      throw new Error("Le code d\u2019acc\xE8s et la cl\xE9 de chiffrement doivent \xEAtre distincts.");
    }
    return { v: 1, roomId, accessToken: value.accessToken, key: value.key };
  }
  function serializeInvitation(invitation) {
    return `ENIGMA1.${encode64(encoder.encode(JSON.stringify(validateInvitation(invitation))))}`;
  }
  function parseInvitation(raw) {
    if (typeof raw !== "string" || raw.length > MAX_INPUT_LENGTH) {
      throw new Error("Colle un lien ou un code d\u2019invitation Enigma valide.");
    }
    let code = raw.trim();
    if (!code.startsWith("ENIGMA1.")) {
      let url;
      try {
        url = new URL(code);
      } catch {
        throw new Error("Colle un lien ou un code d\u2019invitation Enigma valide.");
      }
      if (!["https:", "http:"].includes(url.protocol) || url.username || url.password || !url.hash.startsWith("#salon=")) {
        throw new Error("Ce lien ne contient pas d\u2019invitation Enigma valide.");
      }
      try {
        code = decodeURIComponent(url.hash.slice("#salon=".length));
      } catch {
        throw new Error("Ce lien d\u2019invitation Enigma est incomplet.");
      }
    }
    if (!code.startsWith("ENIGMA1.") || code.length > MAX_INVITATION_LENGTH) {
      throw new Error("Ce code d\u2019invitation Enigma est invalide.");
    }
    let value;
    try {
      const bytes = decode64(code.slice("ENIGMA1.".length), 1, 1200, "Code d\u2019invitation");
      value = JSON.parse(decoder.decode(bytes));
    } catch {
      throw new Error("Ce code d\u2019invitation Enigma est invalide ou incomplet.");
    }
    return validateInvitation(value);
  }
  function validateMessage(value, withEnigma = false) {
    const keys = withEnigma ? [...PAYLOAD_KEYS, "enigma"] : PAYLOAD_KEYS;
    if (!exactKeys(value, keys)) throw new Error("Le format du message est invalide.");
    const id = uuid(value.id, "Identifiant du message");
    const senderId = uuid(value.senderId, "Identifiant de l\u2019exp\xE9diteur");
    if (typeof value.nickname !== "string" || !value.nickname.trim() || value.nickname.length > 40) {
      throw new Error("Le pseudonyme doit contenir entre 1 et 40 caract\xE8res.");
    }
    if (typeof value.text !== "string" || !value.text.trim() || value.text.length > MAX_MESSAGE_LENGTH) {
      throw new Error(`Le message doit contenir entre 1 et ${MAX_MESSAGE_LENGTH} caract\xE8res.`);
    }
    if (typeof value.clientTime !== "string" || value.clientTime.length !== 24) {
      throw new Error("La date du message est invalide.");
    }
    const date = new Date(value.clientTime);
    if (!Number.isFinite(date.getTime()) || date.getUTCFullYear() < 1970 || date.getUTCFullYear() > 2100 || date.toISOString() !== value.clientTime) {
      throw new Error("La date du message est invalide.");
    }
    const projected = { id, senderId, nickname: value.nickname, text: value.text, clientTime: value.clientTime };
    if (withEnigma) {
      if (!exactKeys(value.enigma, ["config", "ciphertext"])) {
        throw new Error("Le rendu Enigma de ce message est invalide.");
      }
      validateConfig(value.enigma.config);
      if (typeof value.enigma.ciphertext !== "string" || !/^[A-Z]*$/.test(value.enigma.ciphertext) || value.enigma.ciphertext.length !== normalizeText(value.text).length) {
        throw new Error("Le rendu Enigma de ce message est invalide.");
      }
      const machine = value.enigma.config;
      projected.enigma = {
        config: {
          rotors: [...machine.rotors],
          rings: [...machine.rings],
          positions: [...machine.positions],
          reflector: machine.reflector,
          plugboard: [...machine.plugboard]
        },
        ciphertext: value.enigma.ciphertext
      };
    }
    return projected;
  }
  function randomInt(limit) {
    const ceiling = Math.floor(4294967296 / limit) * limit;
    let sample;
    do {
      sample = webCrypto().getRandomValues(new Uint32Array(1))[0];
    } while (sample >= ceiling);
    return sample % limit;
  }
  function shuffled(values) {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function randomEnigma() {
    const letters = shuffled(ALPHABET);
    return {
      rotors: shuffled(Object.keys(ROTORS)).slice(0, 3),
      rings: Array.from({ length: 3 }, () => randomInt(26) + 1),
      positions: Array.from({ length: 3 }, () => ALPHABET[randomInt(26)]),
      reflector: "B",
      plugboard: Array.from({ length: 10 }, (_, i) => letters[i * 2] + letters[i * 2 + 1])
    };
  }
  function aad(invitation, id) {
    return encoder.encode(JSON.stringify(["enigma-message", 1, invitation.roomId, id]));
  }
  async function aesKey(invitation, operation) {
    return webCrypto().subtle.importKey(
      "raw",
      decode64(invitation.key, 32, 32, "Cl\xE9 de chiffrement"),
      { name: "AES-GCM" },
      false,
      [operation]
    );
  }
  async function sealMessage(invitation, message) {
    const checkedInvitation = validateInvitation(invitation);
    const checkedMessage = validateMessage(message);
    const config = randomEnigma();
    const normalized = normalizeText(checkedMessage.text);
    const payload = {
      ...checkedMessage,
      enigma: { config, ciphertext: "" }
    };
    if (encoder.encode(JSON.stringify(payload)).length + normalized.length + 16 > MAX_CIPHERTEXT_BYTES) {
      throw new Error("Ce message est trop volumineux apr\xE8s conversion. Raccourcis-le l\xE9g\xE8rement.");
    }
    payload.enigma.ciphertext = new EnigmaMachine(config).process(normalized);
    const plaintext = encoder.encode(JSON.stringify(payload));
    const nonce = randomBytes(12);
    const encrypted = await webCrypto().subtle.encrypt(
      { name: "AES-GCM", iv: nonce, tagLength: 128, additionalData: aad(checkedInvitation, checkedMessage.id) },
      await aesKey(checkedInvitation, "encrypt"),
      plaintext
    );
    return { v: 1, id: checkedMessage.id, nonce: encode64(nonce), ciphertext: encode64(new Uint8Array(encrypted)) };
  }
  async function openMessage(invitation, envelope) {
    const checkedInvitation = validateInvitation(invitation);
    if (!plainObject(envelope) || envelope.v !== 1 || !["v", "id", "nonce", "ciphertext"].every((key) => Object.hasOwn(envelope, key))) {
      throw new Error("L\u2019enveloppe de ce message est invalide.");
    }
    const id = uuid(envelope.id, "Identifiant du message");
    const nonce = decode64(envelope.nonce, 12, 12, "Nonce du message");
    const ciphertext = decode64(envelope.ciphertext, 16, MAX_CIPHERTEXT_BYTES, "Message chiffr\xE9");
    let bytes;
    try {
      bytes = await webCrypto().subtle.decrypt(
        { name: "AES-GCM", iv: nonce, tagLength: 128, additionalData: aad(checkedInvitation, id) },
        await aesKey(checkedInvitation, "decrypt"),
        ciphertext
      );
    } catch {
      throw new Error("Impossible de d\xE9chiffrer ce message : la cl\xE9 est incorrecte ou le message a \xE9t\xE9 alt\xE9r\xE9.");
    }
    let parsed;
    try {
      parsed = JSON.parse(decoder.decode(bytes));
    } catch {
      throw new Error("Le contenu d\xE9chiffr\xE9 de ce message est invalide.");
    }
    const payload = validateMessage(parsed, true);
    if (payload.id !== id) throw new Error("L\u2019identifiant du message ne correspond pas \xE0 son contenu.");
    return payload;
  }

  // portable-src/chat/transport.mjs
  var MAX_FILE_BYTES = 65e3;
  var FORMAT = "enigma-message-1";
  var UUID2 = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  var exact = (obj, keys) => obj !== null && typeof obj === "object" && !Array.isArray(obj) && Object.keys(obj).length === keys.length && keys.every((key) => Object.hasOwn(obj, key));
  async function makePacket(invitation, payload) {
    const room = validateInvitation(invitation);
    return { format: FORMAT, roomId: room.roomId, envelope: await sealMessage(room, payload) };
  }
  async function decodePacket(invitation, rawString) {
    if (typeof rawString !== "string" || !rawString.length || rawString.length > MAX_FILE_BYTES) {
      throw new Error("La taille du fichier de message est invalide.");
    }
    let packet;
    try {
      packet = JSON.parse(rawString);
    } catch {
      throw new Error("Ce fichier ne contient pas de message Enigma lisible.");
    }
    if (!exact(packet, ["format", "roomId", "envelope"]) || packet.format !== FORMAT || !exact(packet.envelope, ["v", "id", "nonce", "ciphertext"])) {
      throw new Error("Le format du fichier ne correspond pas \xE0 un message Enigma.");
    }
    if (packet.roomId !== invitation.roomId) throw new Error("Ce message appartient \xE0 un autre salon. S\xE9lectionne son salon et r\xE9essaie.");
    const payload = await openMessage(invitation, packet.envelope);
    return { packet, payload };
  }
  function fileName(packet) {
    if (!UUID2.test(packet.envelope.id)) throw new Error("Identifiant de fichier invalide.");
    return packet.envelope.id + ".enigma";
  }
  async function readPacketFile(invitation, file) {
    if (file.size > MAX_FILE_BYTES || !file.size) throw new Error("Fichier vide ou trop volumineux.");
    return decodePacket(invitation, await file.text());
  }
  async function openRoomDirectory(root, invitation) {
    const { roomId } = validateInvitation(invitation);
    return root.getDirectoryHandle("Enigma-" + roomId, { create: true });
  }
  async function writePacket(directory, packet) {
    const name = fileName(packet);
    const serialized = JSON.stringify(packet);
    const handle = await directory.getFileHandle(name, { create: true });
    const existing = await handle.getFile();
    if (existing.size) {
      if (existing.size <= MAX_FILE_BYTES && await existing.text() === serialized) return;
      throw new Error("Un fichier diff\xE9rent porte d\xE9j\xE0 cet identifiant. Conserve ton brouillon et choisis un autre dossier.");
    }
    const stream = await handle.createWritable();
    try {
      await stream.write(serialized);
      await stream.close();
    } catch (err) {
      try {
        await stream.abort();
      } catch {
      }
      throw err;
    }
    const saved = await handle.getFile();
    if (!saved.size || saved.size > MAX_FILE_BYTES || await saved.text() !== serialized) {
      throw new Error("La copie dans le dossier partag\xE9 reste \xE0 confirmer. R\xE9essaie avec le m\xEAme message.");
    }
  }

  // portable-src/chat/main.mjs
  var $ = (id) => document.getElementById(id);
  var node = (tag, text, css) => {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (css) el.className = css;
    return el;
  };
  var KEY = "enigma-portable-salons-v1";
  var UUID3 = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  var FILE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.enigma$/i;
  var state = { rooms: /* @__PURE__ */ new Map(), selectedId: "", senderId: "", busy: false, canSave: true };
  var unsavedTransmissions = /* @__PURE__ */ new Map();
  var pendingJournalWrites = /* @__PURE__ */ new Map();
  var roomNow = () => state.rooms.get(state.selectedId);
  var roomName = (id) => "Salon " + id.slice(0, 8).toUpperCase();
  function notice(text) {
    $("status").textContent = text;
  }
  function renderJournalWarning() {
    const count = unsavedTransmissions.size;
    $("notebook-warning").hidden = count === 0;
    $("notebook-problem").textContent = count === 0 ? "" : count === 1 ? "Une transmission reste \xE0 inscrire dans le carnet. Garde son fichier .enigma si tu fermes la page." : count + " transmissions restent \xE0 inscrire dans le carnet. Garde leurs fichiers .enigma si tu fermes la page.";
  }
  function writeJournalRecord(record, restore2 = false) {
    const pending = pendingJournalWrites.get(record.id);
    if (pending) return restore2 ? pending.then(() => writeJournalRecord(record, true)) : pending;
    const options = { restore: restore2 || !!unsavedTransmissions.get(record.id)?.restore };
    const write = Promise.resolve().then(() => globalThis.EnigmaJournal.add(record, options)).then(() => unsavedTransmissions.delete(record.id)).catch(() => unsavedTransmissions.set(record.id, { record, restore: options.restore })).finally(() => {
      pendingJournalWrites.delete(record.id);
      renderJournalWarning();
    });
    pendingJournalWrites.set(record.id, write);
    return write;
  }
  function recordMessage(room, payload, restore2 = false) {
    return writeJournalRecord({
      id: "msg:" + room.invitation.roomId + ":" + payload.id,
      kind: "message",
      direction: payload.senderId === state.senderId ? "sent" : "received",
      date: payload.clientTime,
      contact: payload.nickname,
      code: payload.enigma.ciphertext,
      text: payload.text,
      note: ""
    }, restore2);
  }
  function roomFrom(invitation) {
    return { invitation, entries: /* @__PURE__ */ new Map(), folder: null, folderName: "", fetching: false, failedFiles: 0, draft: "", pending: null };
  }
  function persist() {
    if (!state.canSave) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({
        nickname: $("nickname").value,
        selectedId: state.selectedId,
        senderId: state.senderId,
        rooms: [...state.rooms.values()].map((room) => room.invitation)
      }));
    } catch {
      state.canSave = false;
      notice("Cet appareil ne peut pas m\xE9moriser les salons. Garde le code d\u2019invitation pour les rouvrir.");
    }
  }
  function restore() {
    if (!globalThis.crypto?.subtle || !globalThis.crypto.randomUUID) {
      throw new Error("Ouvre ce fichier dans une version r\xE9cente de Microsoft Edge ou de Google Chrome pour utiliser le chiffrement.");
    }
    state.senderId = crypto.randomUUID();
    let stored;
    try {
      stored = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch {
      notice("Les salons pr\xE9c\xE9dents sont indisponibles. Tu peux les rouvrir avec leur code d\u2019invitation.");
      return;
    }
    if (!stored || !Array.isArray(stored.rooms)) return;
    if (typeof stored.nickname === "string") $("nickname").value = stored.nickname.slice(0, 40);
    if (typeof stored.senderId === "string" && UUID3.test(stored.senderId)) state.senderId = stored.senderId;
    for (const raw of stored.rooms) {
      try {
        const inv = validateInvitation(raw);
        state.rooms.set(inv.roomId, roomFrom(inv));
      } catch {
      }
    }
    state.selectedId = state.rooms.has(stored.selectedId) ? stored.selectedId : state.rooms.keys().next().value || "";
  }
  function renderSidebar() {
    const menu = $("rooms");
    menu.replaceChildren();
    for (const id of state.rooms.keys()) {
      const button = node("button", roomName(id), "room-btn");
      button.setAttribute("aria-current", String(id === state.selectedId));
      button.onclick = () => selectRoom(id);
      menu.append(button);
    }
  }
  function selectRoom(id) {
    state.selectedId = id;
    const room = roomNow();
    $("home").hidden = !!room;
    $("conversation").hidden = !room;
    if (room) {
      $("room-name").textContent = roomName(id);
      $("draft").value = room.draft;
      renderFolder();
      renderLog();
      void scan(room);
    }
    renderSidebar();
    persist();
  }
  function addRoom(inv) {
    const current = state.rooms.get(inv.roomId);
    if (current && serializeInvitation(current.invitation) !== serializeInvitation(inv)) {
      throw new Error("Un salon enregistr\xE9 utilise cet identifiant avec une autre cl\xE9.");
    }
    if (!current) {
      state.rooms.set(inv.roomId, roomFrom(inv));
    }
    selectRoom(inv.roomId);
  }
  function renderFolder() {
    const room = roomNow();
    if (!room) return;
    $("mode-label").textContent = room.folder ? "Dossier reli\xE9 \xB7 " + room.folderName : "\xC9change par fichier";
    $("mode-info").textContent = room.folder ? "Les nouveaux messages apparaissent d\xE8s que les fichiers sont synchronis\xE9s." : "Transmets le fichier t\xE9l\xE9charg\xE9 \xE0 ton correspondant.";
    $("link-folder").hidden = !!room.folder;
    $("detach").hidden = !room.folder;
    $("send").textContent = room.folder ? "Envoyer au dossier" : "Exporter le message";
  }
  function download(packet) {
    const url = URL.createObjectURL(new Blob([JSON.stringify(packet)], { type: "application/octet-stream" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName(packet);
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 6e4);
  }
  function card(entry) {
    const { packet, payload } = entry;
    const mine = payload.senderId === state.senderId;
    const el = node("article", null, "msg" + (mine ? " mine" : ""));
    const time = new Intl.DateTimeFormat("fr-CH", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).format(new Date(payload.clientTime));
    el.append(node("p", payload.nickname + " \xB7 " + time, "by"), node("p", payload.text, "body"));
    const details = node("details");
    const code = payload.enigma.ciphertext;
    if (code.length) {
      const link = node("a", "Ouvrir dans la machine");
      link.href = "?vue=machine#message=" + btoa(JSON.stringify(payload.enigma)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      details.append(node("summary", "Voir le code Enigma"), node("code", (code.match(/.{1,5}/g) || []).join(" ")), link);
      el.append(details);
    }
    const again = node("button", "Enregistrer le fichier chiffr\xE9", "redownload");
    again.onclick = () => download(packet);
    el.append(again);
    return el;
  }
  function renderLog() {
    const room = roomNow();
    const list = $("log");
    list.replaceChildren();
    if (!room) return;
    const ordered = [...room.entries.values()].sort((a, b) => a.payload.clientTime.localeCompare(b.payload.clientTime) || a.payload.id.localeCompare(b.payload.id));
    for (const row of ordered) list.append(card(row));
    $("empty").hidden = ordered.length > 0;
    list.scrollTop = list.scrollHeight;
  }
  function keep(room, entry) {
    const prior = room.entries.get(entry.payload.id);
    if (prior) {
      if (prior.packet.envelope.nonce !== entry.packet.envelope.nonce || prior.packet.envelope.ciphertext !== entry.packet.envelope.ciphertext) {
        throw new Error("Un autre message portant le m\xEAme identifiant est d\xE9j\xE0 ouvert.");
      }
      return false;
    }
    room.entries.set(entry.payload.id, entry);
    return true;
  }
  async function scan(room) {
    const directory = room?.folder;
    if (!directory || room.fetching || document.hidden || room !== roomNow()) return;
    room.fetching = true;
    let added = 0, failed = 0;
    try {
      for await (const handle of directory.values()) {
        if (room.folder !== directory || room !== roomNow()) break;
        if (handle.kind !== "file" || !FILE.test(handle.name)) continue;
        const id = handle.name.slice(0, -7).toLowerCase();
        if (room.entries.has(id)) continue;
        try {
          const entry = await readPacketFile(room.invitation, await handle.getFile());
          if (entry.packet.envelope.id !== id) throw new Error("Nom incoh\xE9rent.");
          if (room.folder !== directory || room !== roomNow()) break;
          if (keep(room, entry)) added++;
          await recordMessage(room, entry.payload);
        } catch {
          failed++;
        }
      }
      if (room.folder === directory && room === roomNow()) {
        if (added) renderLog();
        if (failed && failed !== room.failedFiles) notice("Un fichier est encore incomplet ou illisible. La lecture sera r\xE9essay\xE9e.");
        room.failedFiles = failed;
      }
    } catch {
      if (room.folder === directory && room === roomNow()) {
        notice("Le dossier est indisponible. Reconnecte-le ou utilise \xAB Lire un fichier re\xE7u \xBB.");
        room.folder = null;
        renderFolder();
      }
    } finally {
      room.fetching = false;
    }
  }
  async function send() {
    const room = roomNow(), nickname = $("nickname").value.trim(), text = $("draft").value;
    if (!room || state.busy) return;
    if (!nickname) {
      notice("Choisis ton pseudonyme avant d\u2019envoyer.");
      $("nickname").focus();
      return;
    }
    if (!text.trim()) {
      notice("\xC9cris d\u2019abord ton message.");
      $("draft").focus();
      return;
    }
    const folder = room.folder;
    state.busy = true;
    $("send").disabled = true;
    try {
      if (!room.pending || room.pending.text !== text || room.pending.nickname !== nickname) {
        const payload = { id: crypto.randomUUID(), senderId: state.senderId, nickname, text, clientTime: (/* @__PURE__ */ new Date()).toISOString() };
        const packet2 = await makePacket(room.invitation, payload);
        room.pending = { text, nickname, packet: packet2 };
      }
      const packet = room.pending.packet;
      if (folder) await writePacket(folder, packet);
      else download(packet);
      const entry = await decodePacket(room.invitation, JSON.stringify(packet));
      keep(room, entry);
      await recordMessage(room, entry.payload);
      room.pending = null;
      if (room.draft === text) room.draft = "";
      if (room === roomNow()) {
        $("draft").value = room.draft;
        renderLog();
        notice(folder ? "Message chiffr\xE9 \xE9crit dans le dossier partag\xE9." : "Fichier chiffr\xE9 pr\xE9par\xE9. Transmets le fichier .enigma t\xE9l\xE9charg\xE9 \xE0 ton correspondant.");
      }
    } catch (err) {
      notice("Envoi interrompu. " + err.message);
    } finally {
      state.busy = false;
      $("send").disabled = false;
    }
  }
  async function importFiles(files, room) {
    let added = 0, duplicates = 0, failures = 0, firstError = "";
    for (const file of files) {
      try {
        const row = await readPacketFile(room.invitation, file);
        if (keep(room, row)) added++;
        else duplicates++;
        await recordMessage(room, row.payload, true);
      } catch (err) {
        failures++;
        if (!firstError) firstError = err.message;
      }
    }
    if (room === roomNow()) {
      if (added) renderLog();
      const parts = [];
      if (added) parts.push(added + " message(s) ouvert(s).");
      if (duplicates) parts.push(duplicates + " message(s) d\xE9j\xE0 pr\xE9sent(s).");
      if (failures) parts.push(failures + " fichier(s) ignor\xE9(s). " + firstError);
      notice(parts.join(" "));
    }
  }
  function invitationDialog() {
    if (!roomNow()) return;
    $("invite-code").value = serializeInvitation(roomNow().invitation);
    $("copy-result").textContent = "";
    $("invite-dialog").showModal();
  }
  $("create-room").onclick = () => {
    try {
      addRoom(createInvitation());
      invitationDialog();
    } catch (err) {
      notice(err.message);
    }
  };
  $("share-room").onclick = invitationDialog;
  $("notebook-open").onclick = async () => {
    await Promise.all(pendingJournalWrites.values());
    return globalThis.EnigmaCarnet.open("message");
  };
  $("notebook-retry").onclick = async () => {
    $("notebook-retry").disabled = true;
    try {
      await Promise.all(Array.from(unsavedTransmissions.values(), (item) => writeJournalRecord(item.record, item.restore)));
      if (!unsavedTransmissions.size) notice("Les transmissions ont \xE9t\xE9 inscrites dans le carnet.");
    } finally {
      $("notebook-retry").disabled = false;
    }
  };
  $("open-join").onclick = () => {
    $("join-code").value = "";
    $("join-error").textContent = "";
    $("join-dialog").showModal();
    $("join-code").focus();
  };
  $("join-room").onclick = () => {
    try {
      addRoom(parseInvitation($("join-code").value));
      $("join-dialog").close();
      notice("Salon ouvert. Tu peux lire un fichier re\xE7u ou relier le dossier partag\xE9.");
    } catch (err) {
      $("join-error").textContent = err.message;
    }
  };
  $("copy-invite").onclick = async () => {
    const input = $("invite-code");
    try {
      await navigator.clipboard.writeText(input.value);
      $("copy-result").textContent = "Code copi\xE9.";
    } catch {
      input.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
      }
      $("copy-result").textContent = copied ? "Code copi\xE9." : "Le code est s\xE9lectionn\xE9. Appuie sur Ctrl+C pour le copier.";
    }
  };
  $("nickname").addEventListener("input", persist);
  $("draft").addEventListener("input", () => {
    const room = roomNow();
    if (room) room.draft = $("draft").value;
  });
  $("draft").addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      void send();
    }
  });
  $("send").onclick = send;
  $("open-import").onclick = () => $("import-files").click();
  $("import-files").onchange = (e) => {
    const files = [...e.target.files], room = roomNow();
    e.target.value = "";
    if (room && files.length) void importFiles(files, room);
  };
  $("link-folder").onclick = () => {
    $("folder-error").textContent = typeof window.showDirectoryPicker === "function" ? "" : "Ce navigateur ne propose pas le choix d\u2019un dossier. Utilise Edge ou Chrome sur ton PC, ou \xE9change chaque fichier avec \xAB Lire un fichier re\xE7u \xBB.";
    $("choose-folder").disabled = typeof window.showDirectoryPicker !== "function";
    $("folder-dialog").showModal();
  };
  $("choose-folder").onclick = async () => {
    const room = roomNow();
    if (!room) return;
    try {
      const root = await window.showDirectoryPicker({ mode: "readwrite" });
      const directory = await openRoomDirectory(root, room.invitation);
      room.folder = directory;
      room.folderName = root.name;
      room.failedFiles = 0;
      $("folder-dialog").close();
      renderFolder();
      notice("Dossier reli\xE9. Invite ton correspondant \xE0 s\xE9lectionner la m\xEAme racine partag\xE9e.");
      void scan(room);
    } catch (err) {
      if (err.name !== "AbortError") $("folder-error").textContent = "Impossible d\u2019ouvrir ce dossier en \xE9criture. S\xE9lectionne un dossier partag\xE9 d\xE9di\xE9, ou utilise les fichiers individuels.";
    }
  };
  $("detach").onclick = () => {
    const room = roomNow();
    if (!room) return;
    room.folder = null;
    room.folderName = "";
    renderFolder();
    notice("Dossier d\xE9tach\xE9. Les fichiers restent dans ton dossier.");
  };
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) void scan(roomNow());
  });
  window.addEventListener("focus", () => void scan(roomNow()));
  setInterval(() => void scan(roomNow()), 3e3);
  try {
    restore();
    selectRoom(state.selectedId);
  } catch (err) {
    notice(err.message);
    $("create-room").disabled = true;
    $("open-join").disabled = true;
  }
})();

  } else {

(() => {
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // ../../sites/enigma-atelier/public/atelier/enigma-core.mjs
  var ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var ROTORS = Object.freeze({
    I: Object.freeze({ wiring: "EKMFLGDQVZNTOWYHXUSPAIBRCJ", notch: "Q" }),
    II: Object.freeze({ wiring: "AJDKSIRUXBLHWTMCQGZNPYFVOE", notch: "E" }),
    III: Object.freeze({ wiring: "BDFHJLCPRTXVZNYEIWGAKMUSQO", notch: "V" }),
    IV: Object.freeze({ wiring: "ESOVPZJAYQUIRHXLNFTGKDCMWB", notch: "J" }),
    V: Object.freeze({ wiring: "VZBRGITYUPSDNHLXAWMJQOFECK", notch: "Z" })
  });
  var REFLECTORS = Object.freeze({
    B: "YRUHQSLDPXNGOKMIEBFZCWVJAT",
    C: "FVPJIAOYEDRZXWGCTKUQSBNMHL"
  });
  var DEFAULT_CONFIG = Object.freeze({
    rotors: Object.freeze(["I", "II", "III"]),
    rings: Object.freeze([1, 1, 1]),
    positions: Object.freeze(["A", "A", "A"]),
    plugboard: Object.freeze([]),
    reflector: "B"
  });
  var mod26 = (value) => (value % 26 + 26) % 26;
  var letterIndex = (letter) => letter.charCodeAt(0) - 65;
  var isLetter = (value) => typeof value === "string" && /^[A-Z]$/.test(value);
  var rotorMaps = Object.fromEntries(Object.entries(ROTORS).map(([name, rotor]) => {
    const forward = [...rotor.wiring].map(letterIndex);
    const reverse = Array(26);
    forward.forEach((output, input) => {
      reverse[output] = input;
    });
    return [name, { forward, reverse, notch: letterIndex(rotor.notch) }];
  }));
  function normalizeText(raw) {
    return String(raw ?? "").replace(/[œŒ]/g, "OE").replace(/[æÆ]/g, "AE").replace(/[ßẞ]/g, "SS").normalize("NFKD").replace(/\p{M}/gu, "").toUpperCase().replace(/[^A-Z]/g, "");
  }
  function validateConfig(config2) {
    if (!config2 || typeof config2 !== "object" || Array.isArray(config2)) {
      throw new Error("La configuration de la machine est invalide.");
    }
    if (!Array.isArray(config2.rotors) || config2.rotors.length !== 3 || config2.rotors.some((name) => typeof name !== "string" || !Object.hasOwn(ROTORS, name))) {
      throw new Error("Choisis trois rotors parmi I, II, III, IV et V.");
    }
    if (new Set(config2.rotors).size !== 3) {
      throw new Error("Chaque rotor doit être différent : un rotor ne peut être installé deux fois.");
    }
    if (!Array.isArray(config2.rings) || config2.rings.length !== 3 || config2.rings.some((value) => !Number.isInteger(value) || value < 1 || value > 26)) {
      throw new Error("Chaque bague doit être réglée entre 1 (A) et 26 (Z).");
    }
    if (!Array.isArray(config2.positions) || config2.positions.length !== 3 || config2.positions.some((value) => !isLetter(value))) {
      throw new Error("Choisis une lettre de départ de A à Z pour chacun des trois rotors.");
    }
    if (typeof config2.reflector !== "string" || !Object.hasOwn(REFLECTORS, config2.reflector)) {
      throw new Error("Choisis le réflecteur B ou C.");
    }
    if (!Array.isArray(config2.plugboard) || config2.plugboard.length > 13) {
      throw new Error("Le tableau de connexions accepte jusqu’à 13 câbles.");
    }
    const usedLetters = /* @__PURE__ */ new Set();
    for (const pair of config2.plugboard) {
      if (typeof pair !== "string" || !/^[A-Z]{2}$/.test(pair)) {
        throw new Error("Chaque câble doit relier deux lettres de A à Z, par exemple AB.");
      }
      if (pair[0] === pair[1]) {
        throw new Error(`Le câble ${pair} doit relier deux lettres différentes.`);
      }
      for (const letter of pair) {
        if (usedLetters.has(letter)) {
          throw new Error(`La lettre ${letter} est déjà reliée à un autre câble.`);
        }
        usedLetters.add(letter);
      }
    }
    return true;
  }
  function resolveConfig(config2) {
    if (!config2 || typeof config2 !== "object" || Array.isArray(config2)) {
      throw new Error("La configuration de la machine est invalide.");
    }
    const merged = { ...DEFAULT_CONFIG, ...config2 };
    validateConfig(merged);
    return Object.freeze({
      rotors: Object.freeze([...merged.rotors]),
      rings: Object.freeze([...merged.rings]),
      positions: Object.freeze([...merged.positions]),
      plugboard: Object.freeze([...merged.plugboard]),
      reflector: merged.reflector
    });
  }
  var _positions, _initialPositions, _rotors, _ringOffsets, _plugboard, _reflector, _EnigmaMachine_instances, step_fn, throughRotor_fn;
  var EnigmaMachine = class {
    constructor(config2 = DEFAULT_CONFIG) {
      __privateAdd(this, _EnigmaMachine_instances);
      __privateAdd(this, _positions);
      __privateAdd(this, _initialPositions);
      __privateAdd(this, _rotors);
      __privateAdd(this, _ringOffsets);
      __privateAdd(this, _plugboard);
      __privateAdd(this, _reflector);
      this.config = resolveConfig(config2);
      __privateSet(this, _positions, this.config.positions.map(letterIndex));
      __privateSet(this, _initialPositions, [...__privateGet(this, _positions)]);
      __privateSet(this, _rotors, this.config.rotors.map((name) => rotorMaps[name]));
      __privateSet(this, _ringOffsets, this.config.rings.map((ring) => ring - 1));
      __privateSet(this, _reflector, [...REFLECTORS[this.config.reflector]].map(letterIndex));
      __privateSet(this, _plugboard, Array.from({ length: 26 }, (_, index) => index));
      for (const pair of this.config.plugboard) {
        const [a, b] = [...pair].map(letterIndex);
        __privateGet(this, _plugboard)[a] = b;
        __privateGet(this, _plugboard)[b] = a;
      }
    }
    getPositions() {
      return __privateGet(this, _positions).map((index) => ALPHABET[index]);
    }
    /** Changes current windows; reset() still returns to the configured start. */
    setPositions(positions) {
      if (!Array.isArray(positions) || positions.length !== 3 || positions.some((p) => !isLetter(p))) {
        throw new Error("Les positions doivent contenir trois lettres de A à Z.");
      }
      __privateSet(this, _positions, positions.map(letterIndex));
      return this;
    }
    reset() {
      __privateSet(this, _positions, [...__privateGet(this, _initialPositions)]);
      return this;
    }
    /**
     * One physical key press. Trace letters are at rotor boundaries in the
     * stationary A–Z frame, after stepping; they are not internal wire numbers.
     */
    press(input) {
      if (!isLetter(input)) {
        throw new Error("Appuie sur une seule lettre majuscule de A à Z.");
      }
      const before = this.getPositions().join("");
      __privateMethod(this, _EnigmaMachine_instances, step_fn).call(this);
      const after = this.getPositions().join("");
      const trace = [];
      let value = letterIndex(input);
      const pass = (stage, next) => {
        trace.push({ stage, from: ALPHABET[value], to: ALPHABET[next] });
        value = next;
      };
      pass("Connexions · entrée", __privateGet(this, _plugboard)[value]);
      for (let index = 2; index >= 0; index--) {
        pass(`Rotor ${this.config.rotors[index]} · aller`, __privateMethod(this, _EnigmaMachine_instances, throughRotor_fn).call(this, value, index));
      }
      pass(`Réflecteur ${this.config.reflector}`, __privateGet(this, _reflector)[value]);
      for (let index = 0; index < 3; index++) {
        pass(`Rotor ${this.config.rotors[index]} · retour`, __privateMethod(this, _EnigmaMachine_instances, throughRotor_fn).call(this, value, index, true));
      }
      pass("Connexions · sortie", __privateGet(this, _plugboard)[value]);
      return { input, output: ALPHABET[value], before, after, trace };
    }
    /** Advances this machine through all normalized letters of the message. */
    process(raw) {
      return [...normalizeText(raw)].map((letter) => this.press(letter).output).join("");
    }
  };
  _positions = new WeakMap();
  _initialPositions = new WeakMap();
  _rotors = new WeakMap();
  _ringOffsets = new WeakMap();
  _plugboard = new WeakMap();
  _reflector = new WeakMap();
  _EnigmaMachine_instances = new WeakSet();
  step_fn = function() {
    const middleAtNotch = __privateGet(this, _positions)[1] === __privateGet(this, _rotors)[1].notch;
    const rightAtNotch = __privateGet(this, _positions)[2] === __privateGet(this, _rotors)[2].notch;
    if (middleAtNotch) __privateGet(this, _positions)[0] = mod26(__privateGet(this, _positions)[0] + 1);
    if (middleAtNotch || rightAtNotch) __privateGet(this, _positions)[1] = mod26(__privateGet(this, _positions)[1] + 1);
    __privateGet(this, _positions)[2] = mod26(__privateGet(this, _positions)[2] + 1);
  };
  throughRotor_fn = function(value, index, reverse = false) {
    const offset = __privateGet(this, _positions)[index] - __privateGet(this, _ringOffsets)[index];
    const mapping = reverse ? __privateGet(this, _rotors)[index].reverse : __privateGet(this, _rotors)[index].forward;
    return mod26(mapping[mod26(value + offset)] - offset);
  };
  function runMessage(config2, raw) {
    const machine = new EnigmaMachine(config2);
    const input = normalizeText(raw);
    const records = [...input].map((letter) => machine.press(letter));
    return {
      input,
      output: records.map((record) => record.output).join(""),
      positions: machine.getPositions(),
      records
    };
  }

  // ../../sites/enigma-atelier/public/atelier/machine-app.mjs
  var $ = (selector) => document.querySelector(selector);
  var $$ = (selector) => [...document.querySelectorAll(selector)];
  var clone = (value) => JSON.parse(JSON.stringify(value));
  var rows = ["QWERTZUIO", "ASDFGHJK", "PYXCVBNML"];
  var colors = ["#d5b978", "#91afa0", "#cc916d", "#8ba8c8", "#c78d9e", "#a99ac9", "#bdc481", "#71b7b1", "#e0a178", "#aab9cc", "#d2a8c3", "#99ba83", "#cebb9e"];
  var names = ["Gauche", "Centre", "Droite"];
  var config = clone(DEFAULT_CONFIG);
  var result = runMessage(config, "");
  var grouped = true;
  var soundEnabled = true;
  var selectedPlug = null;
  var toastTimer;
  var keyTimer;
  var resizeFrame;
  var icons = {
    "arrow-up-right": '<path d="M6 18 18 6M6 6h12v12"/>',
    spark: '<path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5"/>',
    volume: '<path d="m11 5-6 4H2v6h3l6 4V5Z"/><path d="m16 9 5 6m0-6-5 6"/>',
    book: '<path d="M12 6v15m0-15C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2Z"/>',
    sliders: '<path d="M4 4v5m0 4v7M12 4v9m0 4v3M20 4v1m0 4v11M1 9h6m2 8h6m2-12h6"/>',
    pencil: '<path d="m16 3 5 5M4 15 16 3l5 5L9 20l-6 1 1-6Z"/>',
    backspace: '<path d="m8 5-7 7 7 7h13V5H8Z"/><path d="m11 9 6 6m0-6-6 6"/>',
    cable: '<path d="M5 3v5m4-5v5M3 8h8v3a4 4 0 0 1-8 0V8Zm4 7v2a4 4 0 0 0 8 0v-1m2-13v5m4-5v5m-6 0h8v3a4 4 0 0 1-8 0V8Z"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 15h8"/>',
    "arrow-down": '<path d="M12 3v18m-6-6 6 6 6-6"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
    repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
    rotate: '<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
    download: '<path d="M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    upload: '<path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',
    key: '<circle cx="8" cy="8" r="5"/><path d="m12 12 9 9m-5-5 3-3m-1 5 3-3"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach((el) => {
      el.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[el.dataset.icon] || ""}</svg>`;
    });
  }
  function toast(message) {
    clearTimeout(toastTimer);
    $("#toast").textContent = message;
    $("#toast").classList.add("is-visible");
    toastTimer = setTimeout(() => $("#toast").classList.remove("is-visible"), 3600);
  }
  var nativeSound = { "historical": true, "down": ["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qP+3/8v/7f8SADAAUQB1AI0AlQCaAJ8AngCSAIgAfQBtAGAAXgBhAGsAfwCRAKYAwADQANIA0gDUANMAxwCuAJAAaQA/AB8ADgAGAA8AIwA2AFIAcQCLAKUAvwDOAMwAyQDMAM0A0wDhAPQA/gD9APcA6ADZANEA0gDbAOgA9AD6AAABEQEcAQ0B+ADoAM4AuQC4ALIApgCnAKwArQCyALoAvwDBALcAqQCeAI8AfwByAGUAUgA6ACUAIwArACoAJgApAC0AMgA2ADYAKAAOAOr/xf+c/4H/fP93/2r/Zv9q/2z/av9l/2T/Zv9p/3H/e/99/3r/a/9O/yv/Df/z/uf+7f74/gL/Cf8W/yr/O/9R/3P/j/+c/6P/pP+g/57/mP+L/37/b/9d/0r/Nv8n/xr/Ev8a/yj/M/9E/1b/Zf9v/3r/gf+D/4j/hv+A/3j/c/9x/3T/f/+J/4r/kP+Y/5T/jf+T/5v/pP+v/63/pf+i/6H/nv+f/6P/pf+e/5b/lf+V/5H/kv+X/6L/sv/A/8f/0//e/+f/6//l/9n/zP+5/6b/mv+I/3b/cP9k/03/Rf9S/2P/f/+q/9n/BQAdABoABADo/8z/sv+d/4z/hv+H/4P/hP+R/57/qv+1/77/xv/U/+T/7//4//T/4P/H/6//k/97/2z/bf+C/6P/yf/x/xoAPQBPAFQAWwBlAGUAWQBMADoAJAAZABwAJQA3AE0AZQCCAKMAwQDZAOcA7ADzAPQA3gC1AIsAaQBNAD4ARQBaAGsAewCRAKEApACmAK4AuAC+AMMAzQDaAOQA8AD6APYA8gDyAOsA6QDyAPkA/AAFAQYBAgH7AO0A2QDBAKkApgC1AMEA0QDoAPcACAEeASkBLAEvATUBOAE1ASkBGQEEAfIA7wD1APkA+QD4APQA7QDmAN0AygC0ALIAwADLANwA8gD/ABABKQE6AUoBWAFUAUYBOAEjAQ8BCAEDAfsA+ADvAN8A0AC+AKUAjQCDAIgAmQCqALAAswC3AK8AnQCRAIgAegBuAG4AdAB9AI8ApgC7AMgAzwDWANkA1ADNAMYArgCKAGQAPAAgAA0ACQAXACYAMQBAAEoARwBEAEUAQwBDAEQAOAAtAC8AMwAqABoADQADAPf/7//m/9v/1//b/97/4v/n/+P/2//a/97/4P/d/9T/z//M/8X/wv+//7n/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+f/2//T/7v/s/+z/6v/p/+j/4v/Y/9H/y//F/8H/vf+6/7r/wf/R/+T/9v8GABUAIAAlACUAIgAcABMABgD3/+f/3f/a/9X/0f/Q/87/zP/O/9L/2f/i/+v/9/8EAAwADgALAAUA/f/1/+v/4//c/9P/yf+9/7P/rP+o/6T/pf+n/6v/tf/D/8v/0f/V/9n/3f/g/9//3P/b/9n/1v/W/9f/1//b/+H/6f/x//j///8FAAYABQADAP3/9f/w/+z/6f/n/+f/6v/w//T/+f/+//3/+//7//v/+P/4//r/+//8//z//f////7//f/+////AAABAAEAAAD///z/9v/z//H/8P/0//n/+//+/wIAAgD///v/9//y/+//7f/t/+3/7v/w//X/+f/9/wEABAACAP3/+P/y/+z/5P/c/9T/zf/J/8f/xf/C/8D/v//A/8b/zv/W/93/5P/t//L/9P/y/+7/6f/k/+D/3P/Z/9X/1P/U/9P/0v/U/9j/3v/j/+f/6v/s/+r/5v/l/+P/3//d/9v/2f/Z/9r/2//c/9z/3P/a/9f/1v/V/9L/0P/Q/9D/0//Y/9z/4f/m/+r/7v/w//H/8//z//P/8v/x//D/8P/w//D/7//v/+//8P/z//f/+v/8////AQACAAQABAABAP///v/8//n/9f/y//H/8P/v//D/8//1//f/+v/8//z//P/8//v/+v/5//j/9//3//b/9v/3//j/+f/7//z//v8AAAEAAwAEAAYABwAHAAcACAAIAAcABgAFAAQAAgABAAAA///+//7//f/8//r/+f/4//j/+P/5//n/+f/5//r//P/8//z//f/9//z//P/8//v/+//8//3//v///wEAAgAEAAQABQAGAAYABgAGAAYABQAFAAQABAAEAAMAAwACAAIAAgADAAMABAADAAMAAwACAAIAAgACAAEAAQD///3//P/7//r/+v/5//r/+//8//7/AAABAAIAAgADAAQABAAEAAMAAwACAAEAAAD//////v/+//7//v/+//////8AAAEAAgADAAMABAAEAAMAAwACAAIAAQAAAAAAAAD/////////////AAAAAAEAAQABAAEAAgACAAIAAgACAAIAAgACAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"], "up": ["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IgAjACkALQAxADYANwA0ADIALAAiABkAEwAPAAoABAABAAIABgANABYAHgAeABkAFQAXABkAFQAQAAoABgABAP7//v/7//f/9v/2//j///8GAAgACwANAA4ADQAKAAwAEQAUABgAIgApACgAJgAjABwAGwAeACAAIQAjACYAJgAnACsAKwAkAB8AHAAXABUAGAAbACAAKQAxADcAOAA1ADIAMgAyAC4AKwAsACoAIgAeABwAGwAdAB4AHQAgACUAJwAnACUAIwAkACUAJQAeABYAEQAPAAwACgALAAwADAANAAwACQAHAAcADAANAAkABwAGAAIAAAD+//3///8BAP3/+P/2//L/8//0//P/8f/w//L/+P/7//r/9//2//X/9f/y/+7/7f/v//P/+P/5//v/AgAHAAcABgAGAAIA//8AAAIAAQD///7//v/+//7/+//3//f/+P/3//b/9f/0//b/9//7////AQAFAAkACQAJAAkABQACAAAA/f/7//z//f/8//7/AQADAAQABAAEAAIA/v/8//r/9//4//n/+f/6//r/9//1//T/9f/3//f/9f/0//X/9f/0//P/8v/y//L/8//z//H/8P/y//P/9P/1//X/8//0//f/+P/5//r/+v/6//r/+v/7//r/+v/7//z//P/8//3///////7//P/7//r/+f/4//f/9//3//f/+v/8//3//f/9//z//v///wEAAQABAAIABAAEAAMABAACAAAA//////7//f/9//7//v///wAAAQACAAIAAwAEAAUABQAEAAQABAAEAAQAAwADAAMAAwAEAAQABAAEAAQAAwADAAQABAADAAQABAAEAAQABAADAAMAAwACAAIAAgABAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAAAAAABAAEAAQABAAEAAQABAAEAAgACAAIAAgACAAIAAgACAAIAAgACAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"] };
  var soundContext;
  var soundBus;
  var defaultBank;
  var chosenBank;
  var soundGeneration = 0;
  var heldSounds = /* @__PURE__ */ new Map();
  var activeSources = /* @__PURE__ */ new Set();
  var clickedKey;
  function drawSoundSwitch() {
    $("#sound-toggle").setAttribute("aria-pressed", String(soundEnabled));
    $("#sound-toggle").setAttribute("aria-label", soundEnabled ? "Couper le son des touches" : "Activer le son des touches");
    $("#sound-label").textContent = soundEnabled ? "Son activé" : "Son coupé";
  }
  function getSoundContext() {
    if (!soundContext) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) throw new Error("Audio indisponible");
      soundContext = new Audio({ latencyHint: "interactive" });
      const compressor = soundContext.createDynamicsCompressor();
      compressor.threshold.value = -8;
      compressor.knee.value = 8;
      compressor.ratio.value = 4;
      compressor.attack.value = 3e-3;
      compressor.release.value = 0.055;
      soundBus = soundContext.createGain();
      soundBus.gain.value = 0.76;
      soundBus.connect(compressor);
      compressor.connect(soundContext.destination);
    }
    return soundContext;
  }
  async function decodeSound(base64) {
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return getSoundContext().decodeAudioData(bytes.buffer);
  }
  function loadSoundBank() {
    if (chosenBank) return Promise.resolve(chosenBank);
    if (!defaultBank) {
      defaultBank = Promise.all([
        Promise.all(nativeSound.down.map(decodeSound)),
        Promise.all(nativeSound.up.map(decodeSound))
      ]).then(([down, up]) => ({ down, up, historical: nativeSound.historical })).catch((err) => {
        defaultBank = void 0;
        throw err;
      });
    }
    return defaultBank;
  }
  function silenceSounds() {
    soundGeneration++;
    heldSounds.clear();
    for (const source of activeSources) {
      try {
        source.stop();
      } catch {
      }
    }
    activeSources.clear();
  }
  function soundFailed(generation) {
    if (generation !== soundGeneration) return;
    soundEnabled = false;
    silenceSounds();
    drawSoundSwitch();
    toast("Le son est indisponible. Tu peux toujours utiliser la machine.");
  }
  function playPhase(phase, startAfter) {
    if (!soundEnabled) return Promise.resolve(0);
    const generation = soundGeneration;
    try {
      const ctx = getSoundContext();
      const running = ctx.state === "running" ? void 0 : ctx.resume();
      return Promise.all([running, loadSoundBank(), startAfter]).then(([, bank, pressTime]) => {
        if (!soundEnabled || generation !== soundGeneration || !bank[phase].length) return 0;
        const choices = bank[phase];
        const source = ctx.createBufferSource();
        source.buffer = choices[Math.floor(Math.random() * choices.length)];
        if (!bank.historical) source.playbackRate.value = 0.965 + Math.random() * 0.07;
        source.connect(soundBus);
        activeSources.add(source);
        source.onended = () => {
          activeSources.delete(source);
          source.disconnect();
        };
        const time = Math.max(ctx.currentTime, pressTime === void 0 ? 0 : pressTime + 0.035);
        source.start(time);
        return time;
      }).catch(() => {
        soundFailed(generation);
        return 0;
      });
    } catch {
      soundFailed(generation);
      return Promise.resolve(0);
    }
  }
  function soundDown(id) {
    if (!soundEnabled || heldSounds.has(id)) return;
    heldSounds.set(id, playPhase("down"));
  }
  function soundUp(id) {
    if (!heldSounds.has(id)) return;
    const started = heldSounds.get(id);
    heldSounds.delete(id);
    playPhase("up", started);
  }
  function soundTap() {
    if (!soundEnabled) return;
    const id = /* @__PURE__ */ Symbol();
    soundDown(id);
    soundUp(id);
  }
  function physicalId(event) {
    return "key:" + (event.code || event.key.toUpperCase());
  }
  function keyInText(event) {
    return !event.isComposing && !event.altKey && !event.ctrlKey && !event.metaKey && typeof event.key === "string" && [...event.key].length === 1 && normalizeText(event.key).length === 1;
  }
  function bindMachineSound() {
    const input = $("#message-input");
    const keyboard = $("#keyboard");
    keyboard.addEventListener("pointerdown", (event) => {
      if (operatorMode) return;
      const key = event.target.closest(".key");
      if (!key || event.button !== 0 || input.value.length >= input.maxLength) return;
      clickedKey = key;
      soundDown("pointer:" + event.pointerId);
    });
    document.addEventListener("pointerup", (event) => soundUp("pointer:" + event.pointerId));
    document.addEventListener("pointercancel", (event) => {
      clickedKey = void 0;
      soundUp("pointer:" + event.pointerId);
    });
    document.addEventListener("keyup", (event) => soundUp(physicalId(event)));
    window.addEventListener("blur", () => {
      releaseOperatorKey();
      heldSounds.clear();
      clickedKey = void 0;
    });
    input.addEventListener("keydown", (event) => {
      if (operatorMode) return;
      if (keyInText(event) && !event.repeat && (input.value.length < input.maxLength || input.selectionStart !== input.selectionEnd)) {
        soundDown(physicalId(event));
      }
    });
    input.addEventListener("input", (event) => {
      if (operatorMode) return;
      if (event.inputType !== "insertText" || event.isComposing || !event.data || [...event.data].length !== 1 || normalizeText(event.data).length !== 1) return;
      if (![...heldSounds.keys()].some((id) => typeof id === "string" && id.startsWith("key:"))) soundTap();
    });
    $("#sound-toggle").addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      if (!soundEnabled) silenceSounds();
      drawSoundSwitch();
      if (soundEnabled) soundTap();
    });
    drawSoundSwitch();
    const fileInput = $("#sound-file");
    if (!fileInput) return;
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const status = $("#sound-file-status");
      try {
        const ctx = getSoundContext();
        if (ctx.state !== "running") await ctx.resume();
        if (!file.size || file.size > 4 * 1024 * 1024) throw new Error("Choisis un court extrait de moins de 4 Mo.");
        const audio = await ctx.decodeAudioData(await file.arrayBuffer());
        if (!audio.duration || audio.duration > 2) throw new Error("Choisis un extrait contenant une seule frappe et durant au plus deux secondes.");
        silenceSounds();
        chosenBank = { down: [audio], up: [], historical: true };
        soundEnabled = true;
        drawSoundSwitch();
        status.textContent = "Frappe personnelle chargée pour cette session : " + file.name;
        $("#sound-default").hidden = false;
        soundTap();
      } catch (err) {
        status.textContent = err instanceof Error && /Choisis/.test(err.message) ? err.message : "Ce fichier audio ne peut pas être lu.";
      } finally {
        fileInput.value = "";
      }
    });
    $("#sound-default").addEventListener("click", () => {
      silenceSounds();
      chosenBank = void 0;
      $("#sound-default").hidden = true;
      $("#sound-file-status").textContent = "Son intégré rétabli.";
      if (soundEnabled) soundTap();
    });
  }
  function bindCableGestures() {
    const sockets = $("#plug-sockets");
    const board = $("#plugboard");
    const preview = $("#drag-wire");
    let drag = null;
    let suppressClick = false;
    const connection = (letter) => config.plugboard.find((pair) => pair.includes(letter));
    const locate = (x, y) => document.elementFromPoint(x, y)?.closest("#plug-sockets .socket") || null;
    const center = (letter, box) => {
      const hole = $(`.socket[data-letter="${letter}"] .socket-hole`).getBoundingClientRect();
      return { x: hole.left + hole.width / 2 - box.left, y: hole.top + hole.height / 2 - box.top };
    };
    function endGesture() {
      if (!drag) return;
      const { source, id, over, moved, oldWire } = drag;
      drag = null;
      suppressClick = moved;
      source.classList.remove("cable-origin");
      over?.classList.remove("cable-target", "cable-occupied");
      oldWire?.classList.remove("cable-in-transit");
      preview.removeAttribute("d");
      if (source.hasPointerCapture?.(id)) source.releasePointerCapture(id);
    }
    function move(event) {
      if (!drag || event.pointerId !== drag.id) return;
      if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 5) return;
      drag.moved = true;
      if (event.cancelable) event.preventDefault();
      const box = board.getBoundingClientRect();
      const target = locate(event.clientX, event.clientY);
      if (drag.over !== target) drag.over?.classList.remove("cable-target", "cable-occupied");
      drag.over = target;
      const next = target?.dataset.letter;
      const valid = next && next !== drag.anchor && next !== drag.letter && !connection(next);
      target?.classList.toggle("cable-target", Boolean(valid));
      target?.classList.toggle("cable-occupied", Boolean(next && !valid && next !== drag.letter));
      drag.source.classList.add("cable-origin");
      drag.oldWire?.classList.add("cable-in-transit");
      const a = center(drag.anchor, box);
      const b = valid ? center(next, box) : {
        x: Math.max(0, Math.min(box.width, event.clientX - box.left)),
        y: Math.max(0, Math.min(box.height, event.clientY - box.top))
      };
      const slack = Math.min(box.height - 2, Math.max(a.y, b.y) + 12 + Math.abs(a.x - b.x) * 0.15);
      preview.setAttribute("stroke", drag.color);
      preview.setAttribute("d", `M ${a.x} ${a.y} C ${a.x} ${slack}, ${b.x} ${slack}, ${b.x} ${b.y}`);
    }
    sockets.addEventListener("pointerdown", (event) => {
      const source = event.target.closest(".socket");
      if (!source || drag || event.button !== 0 || event.isPrimary === false) return;
      suppressClick = false;
      const letter = source.dataset.letter;
      const pair = connection(letter);
      const index = pair ? config.plugboard.indexOf(pair) : config.plugboard.length;
      drag = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        source,
        letter,
        pair,
        anchor: pair ? pair.replace(letter, "") : letter,
        moved: false,
        over: null,
        color: colors[index % colors.length],
        oldWire: pair ? $("#plug-wires").children[index] : null
      };
      source.setPointerCapture?.(event.pointerId);
    });
    sockets.addEventListener("click", (event) => {
      if (suppressClick && event.detail !== 0) {
        suppressClick = false;
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);
    document.addEventListener("pointermove", move, { passive: false });
    document.addEventListener("pointerup", (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      move(event);
      const { letter, pair, anchor, moved, over } = drag;
      const next = over?.dataset.letter;
      endGesture();
      if (!moved || !next || next === letter || next === anchor) return;
      if (connection(letter) !== pair) return;
      if (connection(next)) {
        toast("Cette prise est déjà câblée. Choisis une prise libre.");
        return;
      }
      const wired = anchor + next;
      if (pair) config.plugboard[config.plugboard.indexOf(pair)] = wired;
      else config.plugboard.push(wired);
      selectedPlug = null;
      configChanged(`Câble ${wired} branché`);
    });
    const cancel = (event) => {
      if (drag?.id === event.pointerId) endGesture();
    };
    sockets.addEventListener("lostpointercapture", cancel);
    document.addEventListener("pointercancel", cancel);
    window.addEventListener("blur", endGesture);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drag) {
        endGesture();
        suppressClick = true;
      }
    });
  }
  var dailySheets = (() => {
    const format = "enigma-feuille-v1";
    const prefix = "enigma-feuille-v1:";
    const recent = "enigma-feuille-selection-v1";
    const sheetId = /^[A-F0-9]{4}(?:-[A-F0-9]{4}){3}$/;
    const sheets = /* @__PURE__ */ new Map();
    let selection = null;
    let applied = null;
    let requested = null;
    let persistenceIssue = false;
    function validDate(value) {
      if (typeof value !== "string" || !/^[1-9]\d{3}-\d\d-\d\d$/.test(value)) return false;
      const time = Date.parse(value + "T00:00:00Z");
      return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value;
    }
    function offsetDate(value, days) {
      const d = /* @__PURE__ */ new Date(value + "T00:00:00Z");
      d.setUTCDate(d.getUTCDate() + days);
      return d.toISOString().split("T")[0];
    }
    function daysInMonth(date) {
      const last = /* @__PURE__ */ new Date(date + "T00:00:00Z");
      last.setUTCMonth(last.getUTCMonth() + 1, 0);
      return last.getUTCDate();
    }
    function localDay() {
      const now = /* @__PURE__ */ new Date();
      return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
    }
    function labelDate(value, style) {
      return (/* @__PURE__ */ new Date(value + "T00:00:00Z")).toLocaleDateString("fr-FR", { ...style, timeZone: "UTC" });
    }
    function validRef(ref) {
      return ref && typeof ref.id === "string" && sheetId.test(ref.id) && validDate(ref.date);
    }
    function canonicalConfig(c) {
      validateConfig(c);
      return {
        rotors: [...c.rotors],
        rings: [...c.rings],
        positions: [...c.positions],
        reflector: c.reflector,
        plugboard: c.plugboard.map((pair) => [...pair].sort().join("")).sort()
      };
    }
    function validateSheet(raw) {
      if (!raw || raw.format !== format || typeof raw.id !== "string" || !sheetId.test(raw.id) || !Array.isArray(raw.days)) throw Error("Choisis une feuille de clés au format .enigma-cles.");
      const first = raw.days[0]?.date;
      if (!validDate(first)) throw Error("Le premier jour de cette feuille est invalide.");
      if (raw.days.length !== 7 && !(first.endsWith("-01") && raw.days.length === daysInMonth(first))) {
        throw Error("La feuille doit couvrir sept jours consécutifs ou un mois civil complet.");
      }
      const days = raw.days.map((entry, index) => {
        if (!entry || !validDate(entry.date) || entry.date !== offsetDate(first, index)) {
          throw Error("Les dates de la feuille doivent se suivre.");
        }
        return { date: entry.date, config: canonicalConfig(entry.config) };
      });
      return { format, id: raw.id, days };
    }
    function randomIndex(size) {
      const limit = 256 - 256 % size;
      const byte = new Uint8Array(1);
      do {
        crypto.getRandomValues(byte);
      } while (byte[0] >= limit);
      return byte[0] % size;
    }
    function shuffle(values) {
      const items = [...values];
      for (let i = items.length - 1; i > 0; i--) {
        const j = randomIndex(i + 1);
        [items[i], items[j]] = [items[j], items[i]];
      }
      return items;
    }
    function newSheet(date, monthly) {
      if (!validDate(date)) throw Error("Choisis une date valide pour la feuille.");
      if (!monthly && date > "9999-12-25") throw Error("Cette date dépasse la dernière semaine disponible.");
      const start = monthly ? date.slice(0, 8) + "01" : date;
      const length = monthly ? daysInMonth(start) : 7;
      const bytes = crypto.getRandomValues(new Uint8Array(8));
      const id = Array.from(bytes, (n) => n.toString(16).padStart(2, "0")).join("").toUpperCase().match(/.{4}/g).join("-");
      const days = Array.from({ length }, (_, index) => {
        const letters = shuffle(ALPHABET);
        const dayConfig = {
          rotors: shuffle(Object.keys(ROTORS)).slice(0, 3),
          rings: Array.from({ length: 3 }, () => randomIndex(26) + 1),
          positions: Array.from({ length: 3 }, () => ALPHABET[randomIndex(26)]),
          reflector: ["B", "C"][randomIndex(2)],
          plugboard: Array.from({ length: 10 }, (_2, i) => letters[2 * i] + letters[2 * i + 1])
        };
        return { date: offsetDate(start, index), config: canonicalConfig(dayConfig) };
      });
      return { format, id, days };
    }
    function readSaved(id) {
      if (typeof id !== "string" || !sheetId.test(id)) return null;
      if (sheets.has(id)) return sheets.get(id);
      try {
        const raw = localStorage.getItem(prefix + id);
        if (!raw || raw.length > 65536) return null;
        const sheet = validateSheet(JSON.parse(raw));
        if (sheet.id === id) {
          sheets.set(id, sheet);
          return sheet;
        }
      } catch {
      }
      return null;
    }
    function readSelection() {
      try {
        const ref = JSON.parse(localStorage.getItem(recent) || "null");
        if (validRef(ref) && readSaved(ref.id)?.days.some((day) => day.date === ref.date)) return ref;
      } catch {
      }
      return null;
    }
    function discover() {
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key?.startsWith(prefix)) readSaved(key.slice(prefix.length));
        }
      } catch {
      }
    }
    function remember(sheet) {
      const existing = readSaved(sheet.id);
      const serialized = JSON.stringify(sheet);
      if (existing && JSON.stringify(existing) !== serialized) throw Error("Une feuille différente utilise déjà ce numéro. Vérifie le fichier reçu.");
      sheets.set(sheet.id, sheet);
      try {
        localStorage.setItem(prefix + sheet.id, serialized);
        persistenceIssue = false;
      } catch {
        persistenceIssue = true;
      }
    }
    function choose(sheet, date) {
      const choices = sheet.days.map((day) => day.date);
      const today = localDay();
      selection = { id: sheet.id, date: choices.includes(date) ? date : choices.includes(today) ? today : choices[0] };
      try {
        localStorage.setItem(recent, JSON.stringify(selection));
      } catch {
        persistenceIssue = true;
      }
    }
    function resolve(ref) {
      if (!validRef(ref)) return null;
      return readSaved(ref.id)?.days.find((day) => day.date === ref.date) || null;
    }
    function active() {
      const day = resolve(applied);
      return day && JSON.stringify(day.config) === JSON.stringify(canonicalConfig(config)) ? { ...applied } : null;
    }
    function applyFor(ref) {
      const day = resolve(ref);
      if (!day) return false;
      config = clone(day.config);
      selectedPlug = null;
      applied = { id: ref.id, date: ref.date };
      choose(readSaved(ref.id), ref.date);
      configChanged("Clé du " + labelDate(day.date, { day: "numeric", month: "long" }) + " appliquée");
      return true;
    }
    function report(message) {
      const storage = persistenceIssue ? " Sauvegarde locale indisponible. Exporte la feuille pour la retrouver à la prochaine ouverture." : "";
      $("#daily-status").textContent = (message + storage).trim();
    }
    function showDay() {
      const entry = resolve(selection);
      if (!entry) return;
      const c = entry.config;
      $("#daily-day-title").textContent = labelDate(entry.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      $("#daily-rotors").textContent = c.rotors.join(" · ");
      $("#daily-rings").textContent = c.rings.map((n) => String(n).padStart(2, "0")).join(" · ");
      $("#daily-positions").textContent = c.positions.join(" · ");
      $("#daily-reflector").textContent = "UKW " + c.reflector;
      $("#daily-cables").textContent = c.plugboard.length ? c.plugboard.join("  ") : "Aucun câble";
      const matchesMission = !requested || requested.id === selection.id && requested.date === selection.date;
      $("#daily-apply").disabled = !matchesMission;
      if (requested && !matchesMission && resolve(requested)) {
        $("#daily-request").hidden = false;
        $("#daily-request").textContent = "Sélectionne la feuille " + requested.id + " et la clé du " + labelDate(requested.date, { day: "numeric", month: "long", year: "numeric" }) + " pour cette mission.";
      } else if (matchesMission) {
        $("#daily-request").hidden = true;
      }
      for (const button of $("#daily-dates").children) {
        button.setAttribute("aria-pressed", String(button.dataset.day === entry.date));
      }
    }
    function render() {
      const sheet = selection && readSaved(selection.id);
      const select = $("#daily-sheets");
      select.replaceChildren();
      const ordered = [...sheets.values()].sort((a, b) => b.days[0].date.localeCompare(a.days[0].date) || a.id.localeCompare(b.id));
      for (const s of ordered) {
        const opt = document.createElement("option");
        opt.value = s.id;
        const a = labelDate(s.days[0].date, { day: "2-digit", month: "2-digit", year: "numeric" });
        const b = labelDate(s.days[s.days.length - 1].date, { day: "2-digit", month: "2-digit", year: "numeric" });
        opt.textContent = a + " – " + b + " · " + s.id;
        select.append(opt);
      }
      $("#daily-library").hidden = !sheet;
      const needed = requested && !resolve(requested);
      $("#daily-request").hidden = !needed;
      $("#daily-request").textContent = needed ? "Cette mission utilise la feuille " + requested.id + " pour le " + labelDate(requested.date, { day: "numeric", month: "long", year: "numeric" }) + ". Importe la feuille correspondante." : "";
      if (!sheet) return;
      select.value = sheet.id;
      const dates = $("#daily-dates");
      dates.replaceChildren();
      dates.dataset.period = sheet.days.length === 7 ? "week" : "month";
      const firstColumn = ((/* @__PURE__ */ new Date(sheet.days[0].date + "T00:00:00Z")).getUTCDay() + 6) % 7 + 1;
      dates.style.setProperty("--first-day-column", String(firstColumn));
      for (const day of sheet.days) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "daily-date";
        button.dataset.day = day.date;
        button.setAttribute("aria-label", labelDate(day.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
        const short = document.createElement("span"), number = document.createElement("b");
        short.textContent = labelDate(day.date, { weekday: "short" }).replace(".", "");
        number.textContent = day.date.slice(-2);
        button.append(short, number);
        button.addEventListener("click", () => {
          choose(sheet, day.date);
          showDay();
          report("");
        });
        dates.append(button);
      }
      showDay();
    }
    function open(ref) {
      requested = validRef(ref) ? { id: ref.id, date: ref.date } : null;
      discover();
      const pref = resolve(requested) && requested || selection || readSelection();
      const sheet = pref ? readSaved(pref.id) : [...sheets.values()][0];
      if (sheet) choose(sheet, pref?.date);
      $("#daily-start").value = localDay();
      render();
      report("");
      const dlg = $("#daily-dialog");
      if (!dlg.open) dlg.showModal();
    }
    function loaded(sheet, message, date) {
      remember(sheet);
      const preferred = requested?.id === sheet.id ? requested.date : selection?.id === sheet.id ? selection.date : date;
      choose(sheet, preferred);
      render();
      report(message);
      $("#daily-apply").focus();
    }
    function bind() {
      $("#daily-open").addEventListener("click", () => open());
      $("#daily-sheets").addEventListener("change", (event) => {
        const sheet = readSaved(event.target.value);
        if (sheet) {
          choose(sheet);
          render();
          report("");
        }
      });
      function generate(monthly) {
        try {
          const date = $("#daily-start").value;
          const sheet = newSheet(date, monthly);
          loaded(sheet, "Feuille créée · " + sheet.days.length + " clés. Exporte-la pour la transmettre.", date);
        } catch (error) {
          report(error.message);
        }
      }
      $("#daily-generate").addEventListener("click", () => generate(false));
      $("#daily-generate-month").addEventListener("click", () => generate(true));
      $("#daily-import").addEventListener("click", () => $("#daily-file").click());
      $("#daily-file").addEventListener("change", async (event) => {
        const input = event.target, file = input.files?.[0];
        if (!file) return;
        try {
          if (file.size > 65536) throw Error("Ce fichier dépasse la taille d’une feuille de clés.");
          const sheet = validateSheet(JSON.parse(await file.text()));
          loaded(sheet, "Feuille importée.");
        } catch (error) {
          report(error instanceof SyntaxError ? "Ce fichier ne contient pas de feuille de clés lisible." : error.message);
        } finally {
          input.value = "";
        }
      });
      $("#daily-export").addEventListener("click", () => {
        const sheet = selection && readSaved(selection.id);
        if (!sheet) return;
        download("cles-" + sheet.days[0].date + "-" + sheet.id + ".enigma-cles", JSON.stringify(sheet, null, 2), "application/json");
        report("Feuille exportée.");
      });
      $("#daily-apply").addEventListener("click", () => {
        if (applyFor(selection)) $("#daily-dialog").close();
      });
    }
    return { bind, api: Object.freeze({ active, applyFor, open }) };
  })();
  globalThis.EnigmaDaily = dailySheets.api;
  function bindDailySheet() {
    dailySheets.bind();
  }
  function missionDigest(bytes) {
    const constants = new Uint32Array([
      1116352408,
      1899447441,
      3049323471,
      3921009573,
      961987163,
      1508970993,
      2453635748,
      2870763221,
      3624381080,
      310598401,
      607225278,
      1426881987,
      1925078388,
      2162078206,
      2614888103,
      3248222580,
      3835390401,
      4022224774,
      264347078,
      604807628,
      770255983,
      1249150122,
      1555081692,
      1996064986,
      2554220882,
      2821834349,
      2952996808,
      3210313671,
      3336571891,
      3584528711,
      113926993,
      338241895,
      666307205,
      773529912,
      1294757372,
      1396182291,
      1695183700,
      1986661051,
      2177026350,
      2456956037,
      2730485921,
      2820302411,
      3259730800,
      3345764771,
      3516065817,
      3600352804,
      4094571909,
      275423344,
      430227734,
      506948616,
      659060556,
      883997877,
      958139571,
      1322822218,
      1537002063,
      1747873779,
      1955562222,
      2024104815,
      2227730452,
      2361852424,
      2428436474,
      2756734187,
      3204031479,
      3329325298
    ]);
    const state = new Uint32Array([
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ]);
    const length = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(length);
    padded.set(bytes);
    padded[bytes.length] = 128;
    const data = new DataView(padded.buffer);
    data.setUint32(length - 8, Math.floor(bytes.length / 536870912));
    data.setUint32(length - 4, bytes.length * 8);
    const rotate = (n, bits) => n >>> bits | n << 32 - bits;
    const w = new Uint32Array(64);
    for (let block = 0; block < length; block += 64) {
      for (let i = 0; i < 16; i++) w[i] = data.getUint32(block + i * 4);
      for (let i = 16; i < 64; i++) {
        const x = w[i - 15], y = w[i - 2];
        w[i] = w[i - 16] + (rotate(x, 7) ^ rotate(x, 18) ^ x >>> 3) + w[i - 7] + (rotate(y, 17) ^ rotate(y, 19) ^ y >>> 10);
      }
      let [a, b, c, d, e, f, g, h] = state;
      for (let i = 0; i < 64; i++) {
        const t1 = h + (rotate(e, 6) ^ rotate(e, 11) ^ rotate(e, 25)) + (e & f ^ ~e & g) + constants[i] + w[i];
        const t2 = (rotate(a, 2) ^ rotate(a, 13) ^ rotate(a, 22)) + (a & b ^ a & c ^ b & c);
        h = g;
        g = f;
        f = e;
        e = d + t1 >>> 0;
        d = c;
        c = b;
        b = a;
        a = t1 + t2 >>> 0;
      }
      [a, b, c, d, e, f, g, h].forEach((word, i) => {
        state[i] += word;
      });
    }
    const result2 = new DataView(new ArrayBuffer(32));
    state.forEach((word, i) => result2.setUint32(i * 4, word));
    return result2.buffer;
  }
  function bindTelegramPrint(dialog, currentPacket) {
    const body = window.document.body;
    const sheet = document.getElementById("mission-print-paper");
    const fields = {};
    for (const key of ["number", "time", "from", "to", "subject", "parent", "briefing", "brief", "count", "cipher"]) {
      fields[key] = document.getElementById("tg-" + key);
    }
    body.append(sheet);
    const utcDate = new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", dateStyle: "medium", timeStyle: "short" });
    function prepare() {
      const packet = currentPacket();
      const ready = Boolean(dialog.open && !document.body.hidden && packet);
      body.classList.toggle("printing-telegram", ready);
      if (!ready) return false;
      fields.number.textContent = packet.number;
      fields.time.textContent = utcDate.format(new Date(packet.emitted));
      fields.from.textContent = packet.from;
      fields.to.textContent = packet.to;
      fields.subject.textContent = packet.subject;
      fields.parent.hidden = !packet.replyTo;
      fields.parent.textContent = packet.replyTo ? "En réponse à la mission " + packet.replyTo : "";
      fields.briefing.hidden = !packet.briefing;
      fields.brief.textContent = packet.briefing;
      const groups = packet.cipher.match(/.{1,5}/g);
      fields.count.textContent = groups.length + (groups.length === 1 ? " groupe" : " groupes");
      fields.cipher.textContent = groups.join(" ");
      return true;
    }
    window.addEventListener("beforeprint", prepare);
    dialog.addEventListener("close", () => body.classList.remove("printing-telegram"));
    return () => {
      if (!prepare()) return;
      if (typeof window.print === "function") window.print();
      else document.getElementById("mission-status").textContent = "Utilise la commande Imprimer du navigateur pour imprimer le télégramme ou créer un PDF.";
    };
  }
  function missionText(value, max, optional = false, multiline = false) {
    if (typeof value !== "string" || value.length > max) throw new Error("Un champ du dossier est trop long ou invalide.");
    const invalid = multiline ? /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/ : /[\u0000-\u001f\u007f]/;
    const text = value.trim();
    if (invalid.test(text) || !optional && !text) throw new Error("Vérifie les indicatifs, le numéro et le titre du dossier.");
    return text;
  }
  function parseMission(value) {
    if (!value || value.format !== "enigma-mission" || value.version !== 1) throw new Error("Ce fichier ne contient pas une mission Enigma reconnue.");
    if (typeof value.cipher !== "string" || !/^[A-Z]{1,10000}$/.test(value.cipher)) throw new Error("Le message chiffré doit contenir entre 1 et 10 000 lettres A à Z.");
    if (typeof value.check !== "string" || !/^[a-f0-9]{32}$/.test(value.check)) throw new Error("Le contrôle de réglage est invalide.");
    if (typeof value.emitted !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value.emitted) || !Number.isFinite(Date.parse(value.emitted)) || new Date(value.emitted).toISOString() !== value.emitted) throw new Error("La date d’émission est invalide.");
    let day = null;
    if (value.day !== null) {
      if (!value.day || typeof value.day.id !== "string" || !/^[0-9A-F]{4}(?:-[0-9A-F]{4}){3}$/.test(value.day.id) || typeof value.day.date !== "string" || !/^\d{4}-\d\d-\d\d$/.test(value.day.date)) throw new Error("La référence à la feuille de clés est invalide.");
      const midnight = Date.parse(value.day.date + "T00:00:00Z");
      if (!Number.isFinite(midnight) || new Date(midnight).toISOString().slice(0, 10) !== value.day.date) throw new Error("Le jour de la feuille de clés est invalide.");
      day = { id: value.day.id, date: value.day.date };
    }
    return {
      format: "enigma-mission",
      version: 1,
      number: missionText(value.number, 32),
      from: missionText(value.from, 40),
      to: missionText(value.to, 40),
      subject: missionText(value.subject, 96),
      briefing: missionText(value.briefing, 1600, true, true),
      replyTo: missionText(value.replyTo, 32, true),
      emitted: value.emitted,
      day,
      cipher: value.cipher,
      check: value.check
    };
  }
  function missionCheck(packet, settings) {
    const pairs = settings.plugboard.map((pair) => [...pair].sort().join("")).sort();
    const source = [
      packet.format,
      packet.version,
      packet.number,
      packet.from,
      packet.to,
      packet.subject,
      packet.briefing,
      packet.replyTo,
      packet.emitted,
      packet.day?.id || "",
      packet.day?.date || "",
      packet.cipher,
      settings.rotors,
      settings.rings,
      settings.positions,
      settings.reflector,
      pairs
    ];
    const digest = missionDigest(new TextEncoder().encode(JSON.stringify(source)));
    return [...new Uint8Array(digest, 0, 16)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function bindMissions() {
    const el = (name) => document.getElementById("mission-" + name);
    const dialog = el("dialog");
    const dateFormat = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });
    let incoming, sent, decoded, currentView = "compose", readAttempt = 0, actionAttempt = 0;
    let replyTo = "", nextReplacement = null;
    let draftKey = "";
    let captured = null, sending = false;
    const drafts = /* @__PURE__ */ new Map();
    const previousDrafts = [];
    const printTelegram = bindTelegramPrint(dialog, () => currentView === "receive" ? incoming : sent?.packet);
    function tell(message = "", error = false) {
      el("status").textContent = message;
      el("status").classList.toggle("is-error", error);
    }
    function conceal() {
      return Boolean(globalThis.EnigmaOperator?.isConcealed());
    }
    function requireFinished() {
      if (!conceal()) return true;
      const message = result.input ? "Ferme le dossier et termine la saisie sur la machine, ou désactive le mode opérateur, puis rouvre la mission." : "Ferme le dossier et désactive le mode opérateur sur la machine, puis rouvre la mission.";
      tell(message, true);
      return false;
    }
    function number() {
      const bytes = crypto.getRandomValues(new Uint8Array(5));
      return "TG-" + [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    }
    function keyHint(day) {
      return day ? "Feuille " + day.id + " · clé du " + day.date.split("-").reverse().join("/") : "Réglages manuels";
    }
    function paintCompose() {
      const active = captured ? captured.day : globalThis.EnigmaDaily?.active();
      const cipher = conceal() ? "" : captured?.cipher || "";
      el("body").textContent = cipher;
      el("body").hidden = !cipher;
      el("export").disabled = sending || !cipher;
      el("share").disabled = sending || !cipher;
      el("key-info").textContent = keyHint(active) + ". " + (active ? "Partage la feuille de clés séparément." : "Partage les réglages de la machine séparément.");
      el("archive-sent").hidden = !sent || conceal();
      el("print-sent").hidden = !sent || conceal();
      el("next").hidden = !sent;
      el("previous").hidden = !previousDrafts.length;
    }
    function paintReceived() {
      el("empty").hidden = !!incoming;
      el("paper").hidden = !incoming;
      el("read-controls").hidden = !incoming;
      if (!incoming) return;
      const m = incoming;
      for (const [field, text] of Object.entries({
        number: m.number,
        title: m.subject,
        from: m.from,
        to: m.to,
        time: dateFormat.format(new Date(m.emitted)),
        brief: m.briefing,
        cipher: m.cipher.match(/.{1,5}/g).join(" ")
      })) {
        el("read-" + field).textContent = text;
      }
      el("brief-block").hidden = !m.briefing;
      el("read-reply").hidden = !m.replyTo;
      el("read-reply").textContent = m.replyTo ? "Réponse à la mission " + m.replyTo : "";
      el("read-key").textContent = keyHint(m.day) + (m.day ? " · La feuille du correspondant permet de régler automatiquement la machine." : " · Utilise la même configuration que l’expéditeur.");
      el("config").textContent = m.day ? "Ouvrir la feuille de clés" : "Régler la machine";
      el("clear-block").hidden = !decoded || conceal();
      el("read-clear").textContent = conceal() ? "" : decoded || "";
      el("archive-received").hidden = !decoded || conceal();
    }
    function setView(view) {
      currentView = view;
      el("compose").hidden = view !== "compose";
      el("receive").hidden = view !== "receive";
      el("compose-tab").setAttribute("aria-pressed", String(view === "compose"));
      el("receive-tab").setAttribute("aria-pressed", String(view === "receive"));
      nextReplacement = null;
      tell();
      if (view === "compose") paintCompose();
      else paintReceived();
    }
    function open(view = currentView) {
      if (!el("number").value) el("number").value = number();
      setView(view);
      if (!dialog.open) dialog.showModal();
    }
    const fields = ["from", "to", "number", "subject", "brief"];
    function captureDraft() {
      return Object.fromEntries(fields.map((field) => [field, el(field).value]));
    }
    function switchDraft(key, create, keepPrevious = true) {
      if (draftKey !== key) {
        if (keepPrevious) previousDrafts.push(draftKey);
        drafts.set(draftKey, { fields: captureDraft(), replyTo, sent, captured });
        draftKey = key;
        const next = drafts.get(key) || create();
        for (const field of fields) el(field).value = next.fields[field] || "";
        replyTo = next.replyTo || "";
        sent = next.sent;
        captured = next.captured || null;
      }
      setView("compose");
    }
    function archive(m, clear, direction) {
      if (!requireFinished()) return;
      const received = direction === "received";
      const note = [
        "Mission " + m.number + " · " + m.subject,
        m.from + " → " + m.to,
        "Émission du " + dateFormat.format(new Date(m.emitted)),
        keyHint(m.day),
        m.replyTo ? "Réponse à " + m.replyTo : "",
        m.briefing
      ].filter(Boolean).join("\n");
      globalThis.EnigmaCarnet.openMachine({
        input: received ? m.cipher : clear,
        output: received ? clear : m.cipher,
        direction,
        contact: received ? m.from : m.to,
        note
      });
    }
    function filename(m) {
      const safe = m.number.normalize("NFKD").replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
      return "mission-" + (safe || "telegramme") + ".enigma-mission";
    }
    function outgoingMission() {
      const draft = captureDraft();
      const signature = JSON.stringify([draft, replyTo]);
      if (captured.prepared?.signature === signature) return captured.prepared;
      const { cipher, settings, day } = captured;
      const packet = parseMission({
        format: "enigma-mission",
        version: 1,
        ...draft,
        briefing: draft.brief,
        replyTo,
        emitted: (/* @__PURE__ */ new Date()).toISOString(),
        day,
        cipher,
        check: "0".repeat(32)
      });
      packet.check = missionCheck(packet, settings);
      captured.prepared = { signature, packet, settings, name: filename(packet), contents: JSON.stringify(packet, null, 2) };
      return captured.prepared;
    }
    function shareableFile(outgoing) {
      if (typeof navigator.share !== "function" || typeof navigator.canShare !== "function" || typeof File !== "function") return null;
      for (const [name, type] of [[outgoing.name, "application/json"], [outgoing.name + ".txt", "text/plain"]]) {
        const file = new File([outgoing.contents], name, { type });
        try {
          if (navigator.canShare({ files: [file] })) return file;
        } catch {
        }
      }
      return null;
    }
    async function send(event, share = false) {
      event.preventDefault();
      if (sending || !requireFinished()) return;
      if (!captured) return tell("Reprends d’abord la saisie de la machine pour joindre le message chiffré.", true);
      if (share && el("compose").reportValidity?.() === false) return;
      const originalDraftKey = draftKey;
      const stillHere = () => dialog.open && currentView === "compose" && draftKey === originalDraftKey;
      const fallback = "Partage direct indisponible. Enregistre le fichier mission, puis joins-le dans l’application de ton choix.";
      sending = true;
      try {
        const outgoing = outgoingMission();
        paintCompose();
        let message;
        if (share) {
          const file = shareableFile(outgoing);
          if (!file) return tell(fallback);
          message = file.name.endsWith(".txt") ? "Fichier transmis à l’application de partage. Ton correspondant peut ouvrir le fichier .enigma-mission.txt directement dans « Missions »." : "Fichier transmis à l’application de partage.";
          try {
            await navigator.share({ files: [file] });
          } catch (error) {
            if (error?.name !== "AbortError" && stillHere()) tell(fallback, true);
            return;
          }
        } else {
          download(outgoing.name, outgoing.contents, "application/json");
          message = "Fichier mission prêt à transmettre. Les indicatifs, le titre et le briefing sont lisibles. Le message est chiffré.";
        }
        if (draftKey === originalDraftKey) sent = outgoing;
        else if (drafts.has(originalDraftKey)) drafts.get(originalDraftKey).sent = outgoing;
        if (stillHere()) tell(message);
      } catch (error) {
        if (stillHere()) tell(error.message || "Le fichier mission n’a pas pu être préparé.", true);
      } finally {
        sending = false;
        paintCompose();
      }
    }
    async function readFile(file) {
      if (!file) return;
      const attempt = ++readAttempt;
      open("receive");
      try {
        if (!file.size || file.size > 1e5) throw new Error("Choisis un fichier mission de moins de 100 ko.");
        let value;
        try {
          value = JSON.parse(await file.text());
        } catch {
          throw new Error("Le fichier est illisible. Choisis un fichier .enigma-mission exporté depuis la machine.");
        }
        const next = parseMission(value);
        if (attempt !== readAttempt) return;
        actionAttempt++;
        incoming = next;
        decoded = "";
        setView("receive");
        tell("Dossier ouvert. Vérifie le briefing et les réglages avant de lire le message.");
      } catch (error) {
        if (attempt === readAttempt) tell((error.message || "Mission illisible.") + (incoming ? " Le dossier précédent reste ouvert." : ""), true);
      }
    }
    async function useIncoming(loadOnMachine) {
      const m = incoming;
      if (!m) return;
      if (!loadOnMachine && !requireFinished()) return;
      const field = $("#message-input");
      const previous = field.value;
      if (loadOnMachine && previous && previous !== m.cipher && !(nextReplacement?.packet === m && nextReplacement?.previous === previous)) {
        nextReplacement = { packet: m, previous };
        tell("Le chargement remplacera la saisie actuelle. Clique encore sur « Charger sur la machine » pour confirmer, ou utilise « Déchiffrer le message » pour la conserver.");
        return;
      }
      nextReplacement = null;
      const attempt = ++actionAttempt;
      try {
        const active = globalThis.EnigmaDaily?.active();
        if (m.day && !(active?.id === m.day.id && active.date === m.day.date) && !globalThis.EnigmaDaily?.applyFor(m.day)) {
          throw new Error("Importe la feuille " + m.day.id + " dans « Ouvrir la feuille de clés », puis réessaie.");
        }
        const settings = clone(config);
        const check = await missionCheck(m, settings);
        if (attempt !== actionAttempt || incoming !== m || !dialog.open || currentView !== "receive") return;
        if (check !== m.check) throw new Error("Le contrôle a échoué. Vérifie les réglages et la position de départ, puis utilise le fichier mission d’origine.");
        if (loadOnMachine) {
          if (await missionCheck(m, config) !== m.check || field.value !== previous || attempt !== actionAttempt || currentView !== "receive" || !dialog.open) {
            tell("La saisie ou les réglages ont changé. Relance le chargement.", true);
            return;
          }
          globalThis.EnigmaOperator?.prepareInput();
          field.value = m.cipher;
          renderMessage();
          dialog.close();
          toast("Mission " + m.number + " chargée sur la machine.");
        } else if (requireFinished()) {
          decoded = runMessage(settings, m.cipher).output;
          paintReceived();
          tell("Message déchiffré avec les réglages de l’expéditeur.");
        }
      } catch (error) {
        if (attempt === actionAttempt) tell(error.message || "Lecture impossible.", true);
      }
    }
    el("open").addEventListener("click", () => open());
    el("close").addEventListener("click", () => dialog.close());
    el("compose-tab").addEventListener("click", () => setView("compose"));
    el("receive-tab").addEventListener("click", () => setView("receive"));
    el("import").addEventListener("click", () => el("file").click());
    el("file").addEventListener("change", (event) => {
      const file = event.target.files?.[0];
      event.target.value = "";
      return readFile(file);
    });
    el("compose").addEventListener("submit", send);
    el("share").addEventListener("click", (event) => send(event, true));
    el("print-sent").addEventListener("click", () => {
      if (sent && requireFinished()) printTelegram();
    });
    el("print-received").addEventListener("click", () => {
      if (incoming) printTelegram();
    });
    el("use-input").addEventListener("click", () => {
      if (!requireFinished()) return;
      if (!result.output) return tell("Écris d’abord un message sur la machine.", true);
      if (result.output.length > 1e4) return tell("Une mission peut contenir jusqu’à 10 000 lettres chiffrées.", true);
      captured = { cipher: result.output, settings: clone(config), day: globalThis.EnigmaDaily?.active() || null };
      paintCompose();
      tell("Message chiffré repris de la machine.");
    });
    el("archive-sent").addEventListener("click", () => {
      if (sent && requireFinished()) archive(sent.packet, runMessage(sent.settings, sent.packet.cipher).output, "sent");
    });
    el("decode").addEventListener("click", () => useIncoming(false));
    el("load").addEventListener("click", () => useIncoming(true));
    el("config").addEventListener("click", () => {
      if (incoming?.day) globalThis.EnigmaDaily?.open(incoming.day);
      else openSettings();
    });
    el("reply").addEventListener("click", () => {
      if (!incoming) return;
      const m = incoming;
      switchDraft("reply-" + m.check, () => ({ replyTo: m.number, fields: {
        number: number(),
        from: m.to,
        to: m.from,
        subject: ("Réponse · " + m.subject).slice(0, 96)
      } }));
      tell("Réponse à la mission " + m.number + ".");
      el("use-input").focus();
    });
    el("next").addEventListener("click", () => {
      switchDraft("draft-" + number(), () => ({ fields: { number: number(), from: el("from").value } }));
      el("to").focus();
    });
    el("previous").addEventListener("click", () => {
      if (previousDrafts.length) switchDraft(previousDrafts.pop(), () => ({ fields: { number: number() } }), false);
    });
    el("archive-received").addEventListener("click", () => {
      if (incoming && decoded) archive(incoming, decoded, "received");
    });
    function filesIn(event) {
      return Array.from(event.dataTransfer?.types || []).includes("Files");
    }
    function dropState(on) {
      document.body.classList.toggle("mission-file-over", on);
      dialog.classList.toggle("mission-file-over", on);
    }
    document.addEventListener("dragover", (event) => {
      if (!filesIn(event)) return;
      event.preventDefault();
      dropState(true);
    });
    document.addEventListener("dragleave", (event) => {
      if (!event.relatedTarget) dropState(false);
    });
    document.addEventListener("drop", (event) => {
      if (!filesIn(event)) return;
      event.preventDefault();
      dropState(false);
      const files = event.dataTransfer.files;
      if (files.length !== 1 || !/\.enigma-mission(?:\.txt)?$/i.test(files[0].name)) {
        open("receive");
        tell("Dépose un fichier .enigma-mission ou .enigma-mission.txt dans le dossier. Pour une feuille .enigma-cles, utilise « Feuille de clés ».", true);
        return;
      }
      return readFile(files[0]);
    });
  }
  var operatorMode = false;
  var operatorReveal = null;
  var operatorStroke = null;
  var operatorPulseTimer;
  function operatorConcealed() {
    return operatorMode && operatorReveal === null;
  }
  function releaseOperatorKey(id) {
    if (!operatorStroke || id !== void 0 && operatorStroke.id !== id) return;
    const stroke = operatorStroke;
    operatorStroke = null;
    clearTimeout(operatorPulseTimer);
    soundUp(stroke.id);
    $(`.key[data-letter="${stroke.input}"]`).classList.remove("is-pressed");
    const lamp = $(`.lamp[data-letter="${stroke.output}"]`);
    lamp.classList.remove("is-lit");
    lamp.setAttribute("aria-label", "Voyant " + stroke.output);
    $("#operator-voice").textContent = "";
  }
  function prepareOperatorInput() {
    releaseOperatorKey();
    operatorReveal = null;
  }
  function lightOperatorKey(id, record) {
    if (!record) return;
    operatorStroke = { id, input: record.input, output: record.output };
    soundDown(id);
    $(`.key[data-letter="${record.input}"]`).classList.add("is-pressed");
    const lamp = $(`.lamp[data-letter="${record.output}"]`);
    lamp.classList.add("is-lit");
    lamp.setAttribute("aria-label", "Voyant " + record.output + ", allumé");
    $("#operator-voice").textContent = "Voyant " + record.output;
  }
  function pressOperatorLetter(id, letter, editSelection = false) {
    if (operatorStroke?.id === "operator:pulse") releaseOperatorKey();
    if (operatorStroke) return;
    const field = $("#message-input");
    const start = editSelection ? field.selectionStart : field.value.length;
    const end = editSelection ? field.selectionEnd : field.value.length;
    if (field.value.length - (end - start) >= field.maxLength) return;
    prepareOperatorInput();
    field.value = field.value.slice(0, start) + letter + field.value.slice(end);
    if (editSelection) field.setSelectionRange(start + 1, start + 1);
    renderMessage();
    const index = normalizeText(field.value.slice(0, start + 1)).length - 1;
    lightOperatorKey(id, result.records[index]);
  }
  function pulseOperatorLetter(letter) {
    pressOperatorLetter("operator:pulse", letter);
    if (operatorStroke?.id === "operator:pulse") {
      operatorPulseTimer = setTimeout(() => releaseOperatorKey("operator:pulse"), 220);
    }
  }
  function handleOperatorKeydown(event) {
    if (!operatorMode || event.isComposing || event.ctrlKey || event.metaKey || event.altKey || $("dialog[open]")) return false;
    const inMessage = event.target === $("#message-input");
    if (!inMessage && event.target.closest('textarea, input, select, [contenteditable="true"]')) return false;
    const virtualKey = event.target.closest(".key");
    const activation = virtualKey && (event.key === "Enter" || event.key === " ");
    const letter = activation ? virtualKey.dataset.letter : normalizeText(event.key);
    if (!activation && (event.key.length !== 1 || letter.length !== 1)) return false;
    event.preventDefault();
    if (!event.repeat) pressOperatorLetter(physicalId(event), letter, inMessage);
    return true;
  }
  function operatorTextInput(event) {
    const field = $("#message-input");
    renderMessage();
    if (event.inputType !== "insertText" || event.isComposing || !event.data || [...event.data].length !== 1 || normalizeText(event.data).length !== 1) return;
    const index = normalizeText(field.value.slice(0, field.selectionEnd)).length - 1;
    lightOperatorKey("operator:pulse", result.records[index]);
    operatorPulseTimer = setTimeout(() => releaseOperatorKey("operator:pulse"), 220);
  }
  function updateOperatorControls() {
    const hiddenOutput = operatorConcealed();
    $("#operator-strip").hidden = !operatorMode;
    $("#operator-finish").disabled = !hiddenOutput || !result.output;
    $("#operator-help").textContent = operatorReveal ? "Transmission terminée. « Nouveau message » prépare une feuille vierge." : "Appuie sur une touche à la fois et relève le voyant avant de la relâcher.";
    $("#trace-toggle").disabled = hiddenOutput;
    $(".signal-card").hidden = hiddenOutput;
    $("#group-toggle").disabled = hiddenOutput;
    $("#operator-toggle").setAttribute("aria-pressed", String(operatorMode));
  }
  function bindOperatorControls() {
    $("#operator-toggle").addEventListener("click", () => {
      if (operatorConcealed() && result.output) {
        toast("Clique sur « Terminer et révéler » pour terminer cette transmission.");
        $("#operator-finish").focus();
        return;
      }
      prepareOperatorInput();
      operatorMode = !operatorMode;
      clearTimeout(keyTimer);
      $$(".key.is-pressed").forEach((key) => key.classList.remove("is-pressed"));
      renderMessage();
    });
    $("#operator-finish").addEventListener("click", () => {
      if (!operatorConcealed() || !result.output) return;
      releaseOperatorKey();
      operatorReveal = { raw: $("#message-input").value, settings: JSON.stringify(config) };
      renderMessage();
      $("#message-output").focus();
    });
    $("#keyboard").addEventListener("pointerdown", (event) => {
      const key = event.target.closest(".key");
      if (!operatorMode || event.button !== 0 || !key) return;
      if (key.setPointerCapture) key.setPointerCapture(event.pointerId);
      pressOperatorLetter("pointer:" + event.pointerId, key.dataset.letter);
    });
    const releasePointer = (event) => releaseOperatorKey("pointer:" + event.pointerId);
    document.addEventListener("pointerup", releasePointer);
    document.addEventListener("pointercancel", releasePointer);
    $("#keyboard").addEventListener("lostpointercapture", releasePointer);
    document.addEventListener("keyup", (event) => {
      const id = physicalId(event);
      if (operatorStroke?.id !== id) return;
      if (event.key === " " || event.key === "Enter") event.preventDefault();
      releaseOperatorKey(id);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) releaseOperatorKey();
    });
    window.addEventListener("pagehide", () => releaseOperatorKey());
  }
  globalThis.EnigmaOperator = Object.freeze({
    isConcealed: operatorConcealed,
    prepareInput: prepareOperatorInput
  });
  (() => {
    const alphabet = Object.freeze({
      A: ".-",
      B: "-...",
      C: "-.-.",
      D: "-..",
      E: ".",
      F: "..-.",
      G: "--.",
      H: "....",
      I: "..",
      J: ".---",
      K: "-.-",
      L: ".-..",
      M: "--",
      N: "-.",
      O: "---",
      P: ".--.",
      Q: "--.-",
      R: ".-.",
      S: "...",
      T: "-",
      U: "..-",
      V: "...-",
      W: ".--",
      X: "-..-",
      Y: "-.--",
      Z: "--..",
      0: "-----",
      1: ".----",
      2: "..---",
      3: "...--",
      4: "....-",
      5: ".....",
      6: "-....",
      7: "--...",
      8: "---..",
      9: "----."
    });
    const letters = new Map(Object.entries(alphabet).map(([letter, code]) => [code, letter]));
    const frequency = 600;
    const maxSeconds = 300;
    const attack = 4e-3;
    function normalize(text) {
      return String(text ?? "").toUpperCase().replace(/Œ/g, "OE").replace(/Æ/g, "AE").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z0-9]+/g, " ").trim();
    }
    function encode(text) {
      return normalize(text).split(" ").map(
        (word) => Array.from(word, (char) => alphabet[char]).join(" ")
      ).join(" / ");
    }
    function decode(code) {
      const source = String(code ?? "").trim();
      if (!source) return "";
      return source.split(/\s*\/\s*/).filter(Boolean).map(
        (word) => word.trim().split(/\s+/).map((symbol) => letters.get(symbol) ?? "?").join("")
      ).join(" ");
    }
    function unitMs(wpm = 12) {
      const speed = Number(wpm);
      return 1200 / (Number.isFinite(speed) && speed > 0 ? speed : 12);
    }
    function classifyPress(ms, wpm) {
      return ms < 2 * unitMs(wpm) ? "." : "-";
    }
    function classifyGap(ms, wpm) {
      const gap = ms / unitMs(wpm);
      if (gap >= 5) return " / ";
      return gap >= 2 ? " " : "";
    }
    function makeSignal(text, wpm) {
      const clean = normalize(text);
      if (!clean) throw Error("Saisis une lettre ou un chiffre pour transmettre.");
      const unit = unitMs(wpm) / 1e3;
      let cursor = 0;
      const edges = [];
      for (let index = 0; index < clean.length; index++) {
        if (clean[index] === " ") continue;
        if (index > 0) cursor += clean[index - 1] === " " ? 7 : 3;
        const code = alphabet[clean[index]];
        for (let n = 0; n < code.length; n++) {
          if (n > 0) cursor++;
          edges.push(cursor * unit);
          cursor += code[n] === "." ? 1 : 3;
          if (cursor * unit > maxSeconds) {
            throw Error("Cette transmission dépasse cinq minutes. Raccourcis le texte ou augmente la vitesse.");
          }
          edges.push(cursor * unit);
        }
      }
      return edges;
    }
    function wav(text, wpm) {
      const edges = makeSignal(text, wpm);
      const rate = 12e3;
      const lead = Math.round(0.04 * rate);
      const samples = lead + Math.ceil((edges[edges.length - 1] + 0.1) * rate);
      const buffer = new ArrayBuffer(44 + 2 * samples);
      const view = new DataView(buffer);
      function tag(offset, value) {
        for (let i = 0; i < value.length; i++) view.setUint8(offset + i, value.charCodeAt(i));
      }
      tag(0, "RIFF");
      view.setUint32(4, buffer.byteLength - 8, true);
      tag(8, "WAVE");
      tag(12, "fmt ");
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, 1, true);
      view.setUint32(24, rate, true);
      view.setUint32(28, rate * 2, true);
      view.setUint16(32, 2, true);
      view.setUint16(34, 16, true);
      tag(36, "data");
      view.setUint32(40, samples * 2, true);
      const cycle = Array.from(
        { length: rate / frequency },
        (_, i) => 12e3 * Math.sin(2 * Math.PI * frequency * i / rate)
      );
      const fade = Math.round(attack * rate);
      for (let i = 0; i < edges.length; i += 2) {
        const start = lead + Math.round(edges[i] * rate);
        const end = lead + Math.round(edges[i + 1] * rate);
        for (let j = start; j < end; j++) {
          const level = Math.min(1, (j - start) / fade, (end - 1 - j) / fade);
          view.setInt16(44 + j * 2, Math.round(cycle[(j - start) % cycle.length] * level), true);
        }
      }
      return new Blob([buffer], { type: "audio/wav" });
    }
    function createAudio() {
      let context, master, voice, lamp, timer;
      let version = 0;
      let volume = 0.5;
      let keyPromise = null;
      function setVolume(value) {
        const next = Number(value);
        if (!Number.isFinite(next)) return;
        volume = Math.min(1, Math.max(0, next));
        if (master) master.gain.setTargetAtTime(volume * 0.35, context.currentTime, 5e-3);
      }
      function readyContext() {
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!Audio) return Promise.resolve(null);
        try {
          if (!context || context.state === "closed") {
            context = new Audio();
            master = context.createGain();
            master.gain.value = volume * 0.35;
            master.connect(context.destination);
          }
          if (context.state === "running") return Promise.resolve(context);
          const audio = context;
          return new Promise((resolve) => {
            const timeout = setTimeout(() => resolve(null), 500);
            const finish = (value) => {
              clearTimeout(timeout);
              resolve(value);
            };
            try {
              Promise.resolve(audio.resume()).then(() => finish(audio.state === "running" ? audio : null), () => finish(null));
            } catch {
              finish(null);
            }
          });
        } catch {
          return Promise.resolve(null);
        }
      }
      function createVoice(audio) {
        const osc = audio.createOscillator();
        const level = audio.createGain();
        level.gain.value = 0;
        osc.type = "sine";
        osc.frequency.value = frequency;
        osc.connect(level);
        level.connect(master);
        osc.onended = () => {
          osc.disconnect();
          level.disconnect();
        };
        return { osc, level };
      }
      function stop() {
        version++;
        keyPromise = null;
        clearTimeout(timer);
        if (lamp) lamp(false);
        lamp = null;
        if (voice) {
          const now = context.currentTime;
          const gain = voice.level.gain;
          if (gain.cancelAndHoldAtTime) gain.cancelAndHoldAtTime(now);
          else gain.cancelScheduledValues(now);
          gain.setTargetAtTime(0, now, 2e-3);
          voice.osc.stop(now + 0.014);
          voice = null;
        }
      }
      async function play(text, wpm, { onSignal, onEnd } = {}) {
        stop();
        const edges = makeSignal(text, wpm);
        const id = version;
        const audio = await readyContext();
        if (id !== version) return false;
        const clock = audio ? () => audio.currentTime : () => (globalThis.performance?.now() ?? Date.now()) / 1e3;
        const start = clock() + 0.018;
        if (audio) {
          voice = createVoice(audio);
          const gain = voice.level.gain;
          for (let i = 0; i < edges.length; i += 2) {
            const begin = start + edges[i];
            const end = start + edges[i + 1];
            const ramp = Math.min(attack, (end - begin) / 2);
            gain.setValueAtTime(0, begin);
            gain.linearRampToValueAtTime(1, begin + ramp);
            gain.setValueAtTime(1, end - ramp);
            gain.linearRampToValueAtTime(0, end);
          }
          voice.osc.start(start);
          voice.osc.stop(start + edges[edges.length - 1] + 5e-3);
        }
        lamp = onSignal;
        let edge = 0;
        function update() {
          if (id !== version) return;
          const elapsed = clock() - start;
          const previous = edge;
          while (edge < edges.length && edges[edge] <= elapsed) edge++;
          if (edge !== previous) onSignal?.(edge % 2 === 1);
          if (edge === edges.length) {
            lamp = null;
            voice = null;
            onEnd?.();
          } else {
            timer = setTimeout(update, Math.max(1, Math.ceil(1e3 * (edges[edge] - elapsed))));
          }
        }
        update();
        return Boolean(audio);
      }
      function keyDown() {
        if (keyPromise) return keyPromise;
        stop();
        const id = version;
        keyPromise = readyContext().then((audio) => {
          if (!audio || id !== version) return false;
          voice = createVoice(audio);
          const now = audio.currentTime;
          voice.level.gain.setValueAtTime(0, now);
          voice.level.gain.linearRampToValueAtTime(1, now + attack);
          voice.osc.start(now);
          return true;
        });
        return keyPromise;
      }
      function keyUp() {
        if (keyPromise) stop();
      }
      return { play, stop, keyDown, keyUp, setVolume };
    }
    globalThis.EnigmaMorse = Object.freeze({
      alphabet,
      normalize,
      encode,
      decode,
      unitMs,
      classifyPress,
      classifyGap,
      createAudio,
      wav
    });
  })();
  function bindMorseWorkshop() {
    const morse = globalThis.EnigmaMorse;
    const el = (name) => document.getElementById("morse-" + name);
    const dialog = el("dialog");
    const key = el("key");
    const audio = morse.createAudio();
    const modes = ["free", "learn", "send"];
    const lessons = [
      ["1 · Points et traits", ["E", "T", "EE", "TE", "ET"]],
      ["2 · Lettres courtes", ["I", "M", "A", "N", "ME", "AMI"]],
      ["3 · Trois signes", ["S", "O", "R", "K", "D", "U", "W", "G", "SOS"]],
      ["4 · Quatre signes", ["H", "V", "F", "L", "P", "J", "B", "X", "C", "Y", "Z", "Q"]],
      ["5 · Chiffres et appels", ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "2A2"]],
      ["6 · Messages courts", ["ICI 2A2", "BIEN RECU", "A DEMAIN", "FIN DE MESSAGE"]]
    ];
    const progressKey = "patcher-morse-lecons-v1";
    let progress = {};
    try {
      const saved = JSON.parse(localStorage.getItem(progressKey));
      if (saved && typeof saved === "object" && !Array.isArray(saved)) progress = saved;
    } catch {
    }
    for (const [index, lesson] of lessons.entries()) {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = lesson[0];
      el("lesson").append(option);
    }
    for (const char of "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789") {
      const item = document.createElement("button");
      const label = document.createElement("b");
      const code = document.createElement("span");
      const signal = morse.alphabet[char];
      item.type = "button";
      item.id = "morse-char-" + char;
      label.textContent = char;
      code.textContent = displayCode(signal);
      const spoken = Array.from(signal, (symbol) => symbol === "." ? "point" : "trait").join(", ");
      item.setAttribute("aria-label", "Écouter " + char + " : " + spoken);
      item.append(label, code);
      item.addEventListener("click", () => playText(char));
      el(/[0-9]/.test(char) ? "digits" : "alphabet").append(item);
    }
    el("memo-example-code").textContent = displayCode(morse.encode("2A2"));
    el("memo-example").addEventListener("click", () => playText("2A2"));
    let mode = "free";
    let freeBand = "", lessonBand = "";
    let lastRelease = null, held = null;
    let playing = false, playbackId = 0, sound = true;
    let problemIndex = 0, solved = false;
    el("speed").value = "12";
    el("drill").value = "listen";
    el("lesson").value = "0";
    function wpm() {
      return Number(el("speed").value) || 12;
    }
    function displayCode(code) {
      return code.replace(/\./g, "·").replace(/-/g, "−");
    }
    function say(message) {
      el("status").textContent = message;
    }
    function lamp(on) {
      el("contact").dataset.on = String(on);
    }
    function level() {
      return lessons[Number(el("lesson").value)] || lessons[0];
    }
    function isKeyLesson() {
      return mode === "learn" && el("drill").value === "key";
    }
    function band() {
      return mode === "free" ? freeBand : lessonBand;
    }
    function target() {
      return level()[1][problemIndex];
    }
    function progressId() {
      return el("lesson").value + "-" + el("drill").value;
    }
    function completed() {
      const value = progress[progressId()];
      return Number.isInteger(value) && value >= 0 ? Math.min(value, level()[1].length) : 0;
    }
    function refreshProgress() {
      el("progress").textContent = completed() + " / " + level()[1].length + " réussis";
    }
    function clock() {
      return globalThis.performance ? globalThis.performance.now() : Date.now();
    }
    function paintTape() {
      const code = band();
      const text = morse.decode(code);
      el("symbols").textContent = displayCode(code);
      el("decoded").textContent = text || "—";
      el("clear").disabled = !code;
      el("replay").disabled = !code || text.includes("?");
    }
    function stopPlayback() {
      playbackId++;
      playing = false;
      audio.stop();
      lamp(false);
      el("stop").hidden = true;
    }
    function releaseKey(id, commit = true) {
      if (!held || id !== null && id !== held.id) return;
      const started = held;
      held = null;
      audio.keyUp();
      key.dataset.down = "false";
      key.setAttribute("aria-pressed", "false");
      lamp(false);
      if (!commit) {
        lastRelease = null;
        return;
      }
      const end = clock();
      const duration = Math.max(1, end - started.time);
      const symbol = morse.classifyPress(duration, started.wpm);
      const current = band() + started.gap + symbol;
      if (mode === "free") freeBand = current;
      else lessonBand = current;
      lastRelease = end;
      paintTape();
      const ideal = morse.unitMs(started.wpm) * (symbol === "." ? 1 : 3);
      el("duration").textContent = (symbol === "." ? "Point" : "Trait") + " · " + Math.round(duration) + " ms";
      if (isKeyLesson() && duration > ideal * 1.85) say("Raccourcis cet appui. À cette vitesse, un trait dure environ " + Math.round(3 * morse.unitMs(started.wpm)) + " ms.");
    }
    function pressKey(id) {
      if (held || !dialog.open || mode !== "free" && !isKeyLesson() || isKeyLesson() && solved) return;
      if (band().length >= 12e3) {
        say("La bande est pleine. Efface-la pour recommencer.");
        return;
      }
      if (playing) stopPlayback();
      const time = clock(), speed = wpm();
      let gap = "";
      if (band()) gap = lastRelease === null ? " / " : morse.classifyGap(Math.max(0, time - lastRelease), speed);
      held = { id, time, wpm: speed, gap };
      const stroke = held;
      key.dataset.down = "true";
      key.setAttribute("aria-pressed", "true");
      lamp(true);
      audio.keyDown().then((ok) => {
        if (!ok && held === stroke && sound) say("Audio indisponible dans ce lecteur. Le voyant et la bande suivent la frappe.");
      });
    }
    async function playText(text, listeningExercise = false) {
      releaseKey(null, false);
      stopPlayback();
      const normalized = morse.normalize(text);
      if (!normalized) {
        say("Écris au moins une lettre ou un chiffre.");
        return;
      }
      const request = playbackId;
      playing = true;
      el("stop").hidden = false;
      say("Lecture en cours.");
      try {
        const audible = await audio.play(normalized, wpm(), {
          onSignal(on) {
            if (request === playbackId) lamp(on);
          },
          onEnd() {
            if (request !== playbackId) return;
            playing = false;
            lamp(false);
            el("stop").hidden = true;
            say(listeningExercise ? "À toi de reconnaître le signal." : "Lecture terminée.");
          }
        });
        if (request === playbackId && playing && !audible && sound) say("Audio indisponible dans ce lecteur. Suis les impulsions du voyant.");
      } catch (error) {
        if (request === playbackId) {
          stopPlayback();
          say(error.message || "Lecture impossible.");
        }
      }
    }
    function paintTask() {
      solved = false;
      lessonBand = "";
      lastRelease = null;
      el("duration").textContent = "";
      el("hint-text").hidden = true;
      el("answer").value = "";
      el("answer-label").hidden = isKeyLesson();
      el("next").hidden = true;
      el("check").disabled = false;
      key.disabled = !isKeyLesson();
      el("prompt").textContent = isKeyLesson() ? "À émettre : " + target() : "Quel signal entends-tu ?";
      el("example").textContent = isKeyLesson() ? "Écouter le modèle" : "Écouter le signal";
      refreshProgress();
      paintTape();
    }
    function startLesson() {
      problemIndex = completed() % level()[1].length;
      paintTask();
    }
    function setMode(value) {
      releaseKey(null, false);
      stopPlayback();
      lastRelease = null;
      mode = value;
      say("");
      for (const choice of modes) el("mode-" + choice).setAttribute("aria-pressed", String(choice === mode));
      el("lessons").hidden = el("exercise").hidden = mode !== "learn";
      const manual = mode === "free" || isKeyLesson();
      el("bench").hidden = el("tape").hidden = el("tape-tools").hidden = !manual;
      el("transmit").hidden = mode !== "send";
      el("duration").textContent = "";
      key.disabled = !manual;
      if (mode === "learn") startLesson();
      else if (mode === "free") paintTape();
      if (mode === "send") refreshTransmission();
    }
    function refreshSpeed() {
      const unit = Math.round(morse.unitMs(wpm()));
      el("unit").textContent = "À " + wpm() + " mots/min, vise " + unit + " ms pour un point et " + Math.round(3 * morse.unitMs(wpm())) + " ms pour un trait.";
    }
    function refreshTransmission() {
      const text = morse.normalize(el("transmission").value);
      const encoded = morse.encode(text);
      el("tx-code").textContent = displayCode(encoded);
      el("tx-play").disabled = el("wav").disabled = !text;
      el("copy-cipher").disabled = operatorConcealed() || !result.output;
      el("copy-band").hidden = !freeBand || morse.decode(freeBand).includes("?");
    }
    function cleanUp() {
      releaseKey(null, false);
      stopPlayback();
      lastRelease = null;
    }
    function close() {
      cleanUp();
      if (dialog.open) dialog.close();
    }
    el("open").addEventListener("click", () => {
      setMode("free");
      if (!dialog.open) dialog.showModal();
      key.focus({ preventScroll: true });
    });
    el("close").addEventListener("click", close);
    dialog.addEventListener("cancel", cleanUp);
    dialog.addEventListener("close", cleanUp);
    window.addEventListener("blur", cleanUp);
    window.addEventListener("pagehide", cleanUp);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cleanUp();
    });
    for (const choice of modes) el("mode-" + choice).addEventListener("click", () => setMode(choice));
    for (const control of ["lesson", "drill"]) el(control).addEventListener("change", () => setMode("learn"));
    el("speed").addEventListener("change", () => {
      releaseKey(null, false);
      stopPlayback();
      lastRelease = null;
      refreshSpeed();
      say("");
    });
    el("sound").addEventListener("click", () => {
      sound = !sound;
      audio.setVolume(sound ? 0.36 : 0);
      el("sound").setAttribute("aria-pressed", String(sound));
      el("sound").textContent = sound ? "Son activé" : "Son coupé";
    });
    el("stop").addEventListener("click", () => {
      stopPlayback();
      say("Lecture arrêtée.");
    });
    key.addEventListener("pointerdown", (event) => {
      if (held || event.isPrimary === false || event.button !== void 0 && event.button !== 0) return;
      event.preventDefault();
      key.focus({ preventScroll: true });
      try {
        key.setPointerCapture?.(event.pointerId);
      } catch {
      }
      pressKey("pointer:" + event.pointerId);
    });
    const pointerRelease = (event) => releaseKey("pointer:" + event.pointerId, event.type === "pointerup");
    window.addEventListener("pointerup", pointerRelease);
    key.addEventListener("pointerup", pointerRelease);
    key.addEventListener("pointercancel", pointerRelease);
    key.addEventListener("lostpointercapture", pointerRelease);
    key.addEventListener("contextmenu", (event) => event.preventDefault());
    function keyIdentity(event) {
      return event.code === "Space" || event.key === " " ? "space" : event.key === "Enter" ? "enter" : "";
    }
    dialog.addEventListener("keydown", (event) => {
      if (!dialog.open || mode !== "free" && !isKeyLesson() || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
      const id = keyIdentity(event);
      if (!id || event.target !== key && (id !== "space" || event.target.closest('input,textarea,select,button,summary,a,[contenteditable="true"]'))) return;
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat) pressKey(id);
    });
    window.addEventListener("keyup", (event) => {
      const id = keyIdentity(event);
      if (id && held?.id === id) {
        event.preventDefault();
        releaseKey(id);
      }
    });
    key.addEventListener("keyup", (event) => {
      const id = keyIdentity(event);
      if (id && held?.id === id) {
        event.preventDefault();
        releaseKey(id);
      }
    });
    el("clear").addEventListener("click", () => {
      cleanUp();
      if (mode === "free") freeBand = "";
      else lessonBand = "";
      el("duration").textContent = "";
      say("");
      paintTape();
      key.focus({ preventScroll: true });
    });
    el("replay").addEventListener("click", () => playText(morse.decode(band())));
    el("example").addEventListener("click", () => playText(target(), !isKeyLesson()));
    el("hint").addEventListener("click", () => {
      const hint = el("hint-text");
      hint.hidden = !hint.hidden;
      hint.textContent = "Signal attendu : " + displayCode(morse.encode(target()));
    });
    el("answer-form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (solved || mode !== "learn") return;
      const sending = isKeyLesson();
      const answer = sending ? morse.decode(lessonBand) : morse.normalize(el("answer").value);
      const expected = target();
      if (!answer) {
        say(sending ? "Frappe le signal au manipulateur avant de vérifier." : "Saisis la lettre ou le groupe que tu reconnais.");
        return;
      }
      cleanUp();
      if (answer !== expected) {
        const code = displayCode(morse.encode(expected));
        say(sending ? "Lecture de ta frappe : " + answer + ". Pour " + expected + ", vise " + code + ". Efface la bande puis réessaie." : "Le signal était " + expected + " (" + code + "). Réécoute-le puis réessaie.");
        return;
      }
      solved = true;
      if (completed() === problemIndex) {
        progress[progressId()] = completed() + 1;
        try {
          localStorage.setItem(progressKey, JSON.stringify(progress));
        } catch {
        }
      }
      refreshProgress();
      el("check").disabled = true;
      el("next").hidden = false;
      if (sending) key.disabled = true;
      say("Correct · " + expected + (completed() === level()[1].length ? ". Leçon terminée." : "."));
      el("next").focus({ preventScroll: true });
    });
    el("next").addEventListener("click", () => {
      cleanUp();
      say("");
      problemIndex = (problemIndex + 1) % level()[1].length;
      paintTask();
      if (isKeyLesson()) key.focus({ preventScroll: true });
      else el("example").focus({ preventScroll: true });
    });
    el("copy-cipher").addEventListener("click", () => {
      if (operatorConcealed() || !result.output) return;
      stopPlayback();
      el("transmission").value = result.output;
      refreshTransmission();
      say("Code chiffré repris de la machine.");
    });
    el("copy-band").addEventListener("click", () => {
      const text = morse.decode(freeBand);
      if (!text || text.includes("?")) return;
      stopPlayback();
      el("transmission").value = text;
      refreshTransmission();
      say("Texte décodé de ta bande repris pour la transmission.");
    });
    el("transmission").addEventListener("input", () => {
      stopPlayback();
      say("");
      refreshTransmission();
    });
    el("tx-play").addEventListener("click", () => playText(el("transmission").value));
    el("wav").addEventListener("click", () => {
      try {
        const blob = morse.wav(el("transmission").value, wpm());
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = "transmission-morse.wav";
        link.href = url;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 3e4);
        say("Fichier audio WAV prêt à transmettre.");
      } catch (error) {
        say(error.message || "Le fichier audio n’a pas pu être créé.");
      }
    });
    audio.setVolume(0.36);
    refreshSpeed();
    paintTape();
  }
  function makeMachine() {
    $("#rotor-bank").innerHTML = config.rotors.map((_, i) => `<div class="rotor-card"><div class="rotor-name"><span>${names[i]}</span><b id="rotor-name-${i}"></b></div><div class="rotor-window" aria-label="Position du rotor ${names[i].toLowerCase()}"><span class="rotor-side" id="rotor-prev-${i}" aria-hidden="true">Z</span><strong class="rotor-current" id="rotor-current-${i}">A</strong><span class="rotor-side" id="rotor-next-${i}" aria-hidden="true">B</span></div><div class="rotor-ring">BAGUE <span id="rotor-ring-${i}">01</span></div></div>`).join("");
    $("#lampboard").innerHTML = rows.map((row) => `<div class="lamp-row">${[...row].map((letter) => `<span class="lamp" data-letter="${letter}" aria-label="Voyant ${letter}">${letter}</span>`).join("")}</div>`).join("");
    $("#keyboard").innerHTML = rows.map((row) => `<div class="key-row">${[...row].map((letter) => `<button type="button" class="key" data-letter="${letter}" aria-label="Touche ${letter}">${letter}</button>`).join("")}</div>`).join("");
    $("#plug-sockets").innerHTML = rows.map((row) => `<div class="socket-row">${[...row].map((letter) => `<button type="button" class="socket" data-letter="${letter}" aria-label="Prise ${letter}"><span class="socket-hole" aria-hidden="true"></span><span class="socket-letter">${letter}</span></button>`).join("")}</div>`).join("");
    $("#keyboard").addEventListener("click", (event) => {
      const key = event.target.closest(".key");
      if (operatorMode && key) {
        if (event.detail === 0) pulseOperatorLetter(key.dataset.letter);
        return;
      }
      if (key) {
        if ((event.detail === 0 || clickedKey !== key) && $("#message-input").value.length < $("#message-input").maxLength) soundTap();
        appendLetter(key.dataset.letter);
      }
      clickedKey = void 0;
    });
    $("#plug-sockets").addEventListener("click", (event) => {
      const socket = event.target.closest(".socket");
      if (socket) usePlug(socket.dataset.letter);
    });
    $("#plug-pairs").addEventListener("click", (event) => {
      const pair = event.target.closest("[data-pair]");
      if (!pair) return;
      config.plugboard = config.plugboard.filter((item) => item !== pair.dataset.pair);
      selectedPlug = null;
      configChanged(`Câble ${pair.dataset.pair} retiré`);
    });
  }
  function updateRotors() {
    result.positions.forEach((position, i) => {
      const index = ALPHABET.indexOf(position);
      const current = $(`#rotor-current-${i}`);
      if (current.textContent !== position) {
        current.classList.remove("is-turning");
        requestAnimationFrame(() => current.classList.add("is-turning"));
      }
      current.textContent = position;
      $(`#rotor-prev-${i}`).textContent = ALPHABET[(index + 25) % 26];
      $(`#rotor-next-${i}`).textContent = ALPHABET[(index + 1) % 26];
      $(`#rotor-name-${i}`).textContent = config.rotors[i];
      $(`#rotor-ring-${i}`).textContent = String(config.rings[i]).padStart(2, "0");
    });
    $("#reflector-badge").textContent = `RÉFLECTEUR ${config.reflector}`;
  }
  function outputText() {
    if (operatorConcealed()) return "";
    return grouped ? (result.output.match(/.{1,5}/g) || []).join(" ") : result.output;
  }
  function updateOutput() {
    updateOperatorControls();
    const hiddenOutput = operatorConcealed();
    const hasOutput = Boolean(result.output) && !hiddenOutput;
    $("#message-output").textContent = hasOutput ? outputText() : "Les lettres chiffrées\napparaîtront ici.";
    if (hiddenOutput) $("#message-output").textContent = "Résultat masqué jusqu’à la fin de la transmission.";
    $("#message-output").classList.toggle("empty", !hasOutput);
    $("#output-counter").textContent = hasOutput ? `${result.output.length} LETTRE${result.output.length > 1 ? "S" : ""} · ${grouped ? "GROUPES DE 5" : "TEXTE CONTINU"}` : hiddenOutput ? "RELEVÉ MANUEL DES VOYANTS" : "EN ATTENTE D’UN MESSAGE";
    for (const id of ["copy-output", "decrypt-output", "download-message", "notebook-save"]) $(`#${id}`).disabled = !hasOutput;
  }
  function renderMessage({ feedback = false } = {}) {
    releaseOperatorKey();
    if (operatorReveal && (operatorReveal.raw !== $("#message-input").value || operatorReveal.settings !== JSON.stringify(config))) {
      operatorReveal = null;
    }
    const previous = result.input;
    result = runMessage(config, $("#message-input").value);
    const count = result.input.length;
    $("#input-counter").textContent = `${count} LETTRE${count > 1 ? "S" : ""}`;
    $("#machine-status").textContent = count ? `${count} LETTRE${count > 1 ? "S" : ""} TRAITÉE${count > 1 ? "S" : ""}` : "PRÊTE À CHIFFRER";
    $("#backspace").disabled = !$("#message-input").value.length;
    updateRotors();
    updateOutput();
    const last = operatorConcealed() ? void 0 : result.records.at(-1);
    $$(".lamp").forEach((lamp) => {
      const lit = !operatorMode && lamp.dataset.letter === last?.output;
      lamp.classList.toggle("is-lit", lit);
      lamp.setAttribute("aria-label", `Voyant ${lamp.dataset.letter}${lit ? ", allumé" : ""}`);
    });
    $("#signal-input").textContent = last?.input || "—";
    $("#signal-output").textContent = last?.output || "—";
    $("#signal-caption").textContent = last ? `${last.before} → ${last.after}` : "EN ATTENTE D’UNE FRAPPE";
    $(".signal-card").classList.toggle("has-signal", Boolean(last));
    $("#trace-steps").innerHTML = "";
    if (last) {
      $("#trace-explanation").textContent = `Dernière lettre : ${last.input} → ${last.output}. Rotors : ${last.before} → ${last.after}, avant le passage du courant.`;
      for (const step of last.trace) {
        const li = document.createElement("li");
        li.className = "trace-step";
        const label = document.createElement("span");
        label.textContent = step.stage;
        const letters = document.createElement("strong");
        letters.textContent = `${step.from} → ${step.to}`;
        li.append(label, letters);
        $("#trace-steps").append(li);
      }
    } else {
      $("#trace-explanation").textContent = "Tape une lettre pour suivre le courant à travers les rotors.";
    }
    if (!operatorMode && feedback && result.input !== previous && last) {
      clearTimeout(keyTimer);
      $$(".key.is-pressed").forEach((key) => key.classList.remove("is-pressed"));
      $(`.key[data-letter="${last.input}"]`).classList.add("is-pressed");
      keyTimer = setTimeout(() => $$(".key.is-pressed").forEach((key) => key.classList.remove("is-pressed")), 160);
    }
  }
  function appendLetter(letter) {
    const field = $("#message-input");
    if (field.value.length >= field.maxLength) {
      toast("Le carnet accepte 10 000 caractères par message.");
      return;
    }
    field.value += letter;
    renderMessage({ feedback: true });
  }
  function eraseLast() {
    const field = $("#message-input");
    field.value = [...field.value].slice(0, -1).join("");
    renderMessage();
  }
  function renderPlugboard() {
    $("#plug-count").textContent = `${config.plugboard.length} / 13`;
    $("#clear-plugs").disabled = config.plugboard.length === 0;
    $$(".socket").forEach((socket) => {
      const letter = socket.dataset.letter;
      const pairIndex = config.plugboard.findIndex((pair2) => pair2.includes(letter));
      const pair = config.plugboard[pairIndex];
      socket.classList.toggle("is-connected", pairIndex >= 0);
      socket.classList.toggle("is-selected", letter === selectedPlug);
      socket.style.setProperty("--wire-color", colors[pairIndex] || "#d5b978");
      socket.setAttribute("aria-pressed", String(letter === selectedPlug));
      socket.setAttribute("aria-label", pair ? `Prise ${letter}, reliée à ${pair.replace(letter, "")}. Débrancher.` : `Prise ${letter}${letter === selectedPlug ? ", sélectionnée. Choisis la seconde lettre." : ", libre."}`);
    });
    $("#plug-pairs").innerHTML = config.plugboard.length ? config.plugboard.map((pair, i) => `<button type="button" class="plug-pair" data-pair="${pair}" style="--wire-color:${colors[i]}" aria-label="Retirer le câble ${pair}">${pair[0]} ↔ ${pair[1]} <span aria-hidden="true">×</span></button>`).join("") : '<span class="subtle-note">Aucun câble branché.</span>';
    requestAnimationFrame(drawWires);
  }
  function drawWires() {
    const board = $("#plugboard").getBoundingClientRect();
    const svg = $("#plug-wires");
    svg.setAttribute("viewBox", `0 0 ${board.width} ${board.height}`);
    svg.innerHTML = "";
    config.plugboard.forEach((pair, i) => {
      const positions = [...pair].map((letter) => {
        const rect = $(`.socket[data-letter="${letter}"] .socket-hole`).getBoundingClientRect();
        return { x: rect.left + rect.width / 2 - board.left, y: rect.top + rect.height / 2 - board.top };
      });
      const [a, b] = positions;
      const curve = Math.min(board.height - 5, Math.max(a.y, b.y) + 18 + Math.abs(a.x - b.x) * 0.13);
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${a.x} ${a.y} C ${a.x} ${curve}, ${b.x} ${curve}, ${b.x} ${b.y}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", colors[i]);
      path.setAttribute("stroke-width", "2.5");
      path.setAttribute("stroke-linecap", "round");
      svg.append(path);
    });
  }
  function configChanged(message = "Réglages appliqués") {
    validateConfig(config);
    renderMessage();
    renderPlugboard();
    toast(`${message}${result.input ? " · message recalculé depuis le départ." : "."}`);
  }
  function usePlug(letter) {
    const existing = config.plugboard.find((pair) => pair.includes(letter));
    if (existing) {
      config.plugboard = config.plugboard.filter((pair) => pair !== existing);
      selectedPlug = null;
      configChanged(`Câble ${existing} retiré`);
    } else if (selectedPlug === letter) {
      selectedPlug = null;
      renderPlugboard();
    } else if (selectedPlug) {
      const pair = selectedPlug + letter;
      config.plugboard.push(pair);
      selectedPlug = null;
      configChanged(`Câble ${pair} branché`);
    } else {
      selectedPlug = letter;
      renderPlugboard();
      toast(`Prise ${letter} sélectionnée. Choisis la seconde lettre.`);
    }
  }
  function makeSettings() {
    $("#settings-rotors").innerHTML = names.map((name, i) => `<fieldset class="setting-rotor"><legend>${String(i + 1).padStart(2, "0")} / ${name}</legend><label class="field-label" for="cfg-rotor-${i}">Rotor<select id="cfg-rotor-${i}">${Object.keys(ROTORS).map((rotor) => `<option value="${rotor}">${rotor}</option>`).join("")}</select></label><label class="field-label" for="cfg-ring-${i}">Bague<select id="cfg-ring-${i}">${[...ALPHABET].map((letter, n) => `<option value="${n + 1}">${String(n + 1).padStart(2, "0")} · ${letter}</option>`).join("")}</select></label><label class="field-label" for="cfg-start-${i}">Départ<select id="cfg-start-${i}">${[...ALPHABET].map((letter) => `<option value="${letter}">${letter}</option>`).join("")}</select></label></fieldset>`).join("");
  }
  function fillSettings(value) {
    $("#settings-file-status").textContent = "";
    for (let i = 0; i < 3; i++) {
      $(`#cfg-rotor-${i}`).value = value.rotors[i];
      $(`#cfg-ring-${i}`).value = value.rings[i];
      $(`#cfg-start-${i}`).value = value.positions[i];
    }
    $("#settings-reflector").value = value.reflector;
    $("#settings-plugs").value = value.plugboard.join(" ");
    $("#settings-error").textContent = "";
  }
  function openSettings() {
    fillSettings(config);
    $("#settings-dialog").showModal();
  }
  function readSettings() {
    const plugs = $("#settings-plugs").value.trim().toUpperCase();
    return {
      rotors: names.map((_, i) => $(`#cfg-rotor-${i}`).value),
      rings: names.map((_, i) => Number($(`#cfg-ring-${i}`).value)),
      positions: names.map((_, i) => $(`#cfg-start-${i}`).value),
      reflector: $("#settings-reflector").value,
      plugboard: plugs ? plugs.split(/[\s,;]+/) : []
    };
  }
  function download(name, contents, type = "text/plain;charset=utf-8") {
    const url = URL.createObjectURL(new Blob([contents], { type }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = name;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e4);
  }
  function exportKey() {
    const status = $("#settings-file-status");
    status.textContent = "";
    $("#settings-error").textContent = "";
    try {
      const current = readSettings();
      validateConfig(current);
      download("enigma-cle.json", JSON.stringify({ format: "enigma-atelier-v1", model: "Enigma I", config: current }, null, 2), "application/json");
      status.textContent = "Clé exportée avec les réglages du formulaire et les câbles de connexion.";
    } catch (error) {
      $("#settings-error").textContent = error.message;
    }
  }
  function bindEvents() {
    bindMorseWorkshop();
    bindOperatorControls();
    bindMissions();
    $("#notebook-open").addEventListener("click", () => globalThis.EnigmaCarnet.open());
    $("#notebook-save").addEventListener("click", () => {
      if (operatorConcealed()) return;
      if (result.output) {
        globalThis.EnigmaCarnet.openMachine({ input: $("#message-input").value, output: result.output });
      }
    });
    $("#message-input").addEventListener("input", (event) => {
      if (operatorMode) operatorTextInput(event);
      else renderMessage({ feedback: true });
    });
    document.addEventListener("keydown", (event) => {
      if (handleOperatorKeydown(event)) return;
      if (event.isComposing || event.ctrlKey || event.metaKey || event.altKey || $("dialog[open]")) return;
      if (event.target.closest('textarea, input, select, [contenteditable="true"]')) return;
      if (event.key === "Escape" && selectedPlug) {
        selectedPlug = null;
        renderPlugboard();
      }
      if (event.key === "Backspace") {
        event.preventDefault();
        eraseLast();
        return;
      }
      const letter = normalizeText(event.key);
      if (event.key.length === 1 && letter.length === 1) {
        event.preventDefault();
        if (!event.repeat) {
          if ($("#message-input").value.length < $("#message-input").maxLength) soundDown(physicalId(event));
          appendLetter(letter);
        }
      }
    });
    $("#backspace").addEventListener("click", eraseLast);
    bindMachineSound();
    $("#group-toggle").addEventListener("click", () => {
      grouped = !grouped;
      $("#group-toggle").setAttribute("aria-pressed", String(grouped));
      updateOutput();
    });
    $("#reset-message").addEventListener("click", () => {
      prepareOperatorInput();
      $("#message-input").value = "";
      renderMessage();
      toast(`Nouveau message · retour au départ ${config.positions.join("")}.`);
    });
    $("#decrypt-output").addEventListener("click", () => {
      if (operatorConcealed()) return;
      if (!result.output) return;
      $("#message-input").value = result.output;
      renderMessage({ feedback: true });
      toast(`Message relu depuis ${config.positions.join("")}, avec la même clé.`);
    });
    $("#copy-output").addEventListener("click", async () => {
      if (operatorConcealed()) return;
      try {
        await navigator.clipboard.writeText(outputText());
        toast("Résultat copié.");
      } catch {
        const field = document.createElement("textarea");
        field.value = outputText();
        field.style.cssText = "position:fixed;left:-9999px;top:0";
        document.body.append(field);
        field.select();
        let success = false;
        try {
          success = document.execCommand("copy");
        } catch {
        }
        field.remove();
        if (success) toast("Résultat copié.");
        else {
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents($("#message-output"));
          selection.removeAllRanges();
          selection.addRange(range);
          toast("Résultat sélectionné : utilise la commande Copier de ton navigateur.");
        }
      }
    });
    $("#download-message").addEventListener("click", () => {
      if (operatorConcealed()) return;
      const text = ["ENIGMA I — CARNET DE TRANSMISSION", "", "RÉSULTAT", outputText(), "", "FICHE DE RÉGLAGES (gauche → droite)", `Rotors : ${config.rotors.join(" – ")}`, `Bagues : ${config.rings.map((v) => String(v).padStart(2, "0")).join(" – ")}`, `Départ : ${config.positions.join("")}`, `Réflecteur : ${config.reflector}`, `Câbles : ${config.plugboard.join(" ") || "aucun"}`, "", "Pour déchiffrer, rétablis ces réglages et la position de départ, puis saisis le résultat.", "Les accents ont été convertis. Les espaces, nombres et signes ont été ignorés.", ""].join("\n");
      download("enigma-transmission.txt", text);
      toast("Transmission exportée avec sa fiche de réglages.");
    });
    $("#export-key").addEventListener("click", exportKey);
    $("#open-settings").addEventListener("click", openSettings);
    $("#settings-form").addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        const next = readSettings();
        validateConfig(next);
        config = next;
        selectedPlug = null;
        $("#settings-dialog").close();
        configChanged();
      } catch (error) {
        $("#settings-error").textContent = error.message;
      }
    });
    $("#default-settings").addEventListener("click", () => fillSettings(DEFAULT_CONFIG));
    $("#import-key").addEventListener("click", () => $("#key-file").click());
    $("#key-file").addEventListener("change", async (event) => {
      const file = event.target.files[0];
      if (!file) return;
      try {
        if (file.size > 5e4) throw new Error("Ce fichier est trop volumineux pour une clé Enigma.");
        const value = JSON.parse(await file.text());
        const imported = value.config ?? value;
        validateConfig(imported);
        fillSettings(imported);
        $("#settings-file-status").textContent = "Clé importée. Applique les réglages pour l’utiliser.";
      } catch (error) {
        $("#settings-error").textContent = error instanceof SyntaxError ? "Ce fichier n’est pas une clé JSON valide." : error.message;
      } finally {
        event.target.value = "";
      }
    });
    function bindGuideTrace() {
      const panel = $("#guide-trace");
      const letter = $("#gt-letter");
      const play = $("#gt-play");
      const previous = $("#gt-prev");
      const next = $("#gt-next");
      const last = $("#gt-last");
      const area = ["k", "p1", "r1", "r2", "r3", "ukw", "r4", "r5", "r6", "p2", "lamp"];
      const steps = [];
      let record, current = 0, timer = null, practicePositions;
      for (const char of ALPHABET) {
        const option = document.createElement("option");
        option.value = char;
        option.textContent = char;
        letter.append(option);
      }
      letter.value = "A";
      for (const [index, position] of area.entries()) {
        const button = document.createElement("button");
        button.type = "button";
        button.style.gridArea = position;
        if (index < 5) button.className = "gt-out";
        if (index === 5) button.className = "gt-turn";
        if (index > 5 && index < 10) button.className = "gt-back";
        const title = document.createElement("span");
        const contacts = document.createElement("b");
        button.append(title, contacts);
        button.addEventListener("click", () => go(index));
        $("#gt-circuit").append(button);
        steps.push({ button, title, contacts });
      }
      function pause() {
        clearTimeout(timer);
        timer = null;
        play.textContent = current === 10 ? "Rejouer" : "Lire le trajet";
      }
      function go(index) {
        pause();
        current = index;
        for (const [i, step] of steps.entries()) {
          if (i === index) step.button.setAttribute("aria-current", "step");
          else step.button.removeAttribute("aria-current");
        }
        const contact = record.trace[index - 1];
        const title = steps[index].title.textContent;
        let message;
        if (index === 0) message = "La touche " + record.input + " fait avancer les rotors avant le passage du courant.";
        else if (index === 10) message = "Le courant ferme le circuit de la lampe " + record.output + ". Elle s’allume.";
        else if (index === 1 || index === 9) {
          message = contact.from === contact.to ? "La prise " + contact.from + " est libre. La lettre traverse le tableau sans changer." : "Le câble relie " + contact.from + " à " + contact.to + " et échange ces deux lettres.";
        } else if (index === 5) message = "Le courant arrive en " + contact.from + " et repart en " + contact.to + " vers les rotors.";
        else message = "Le courant entre en " + contact.from + " et sort en " + contact.to + (index < 5 ? " sur le trajet aller." : " sur le trajet retour.");
        $("#gt-heading").textContent = index + 1 + " / 11 · " + title;
        $("#gt-caption").textContent = message;
        previous.disabled = index === 0;
        next.disabled = index === 10;
        play.textContent = index === 10 ? "Rejouer" : "Lire le trajet";
      }
      function advance() {
        if (current === 10) return;
        play.textContent = "Pause";
        timer = setTimeout(() => {
          if (!panel.open || !guideDialog.open || $("#guide-full").hidden || document.hidden) return pause();
          go(current + 1);
          advance();
        }, 1e3);
      }
      function showStroke(stroke, animate = false) {
        record = stroke;
        const titles = ["Touche", ...record.trace.map((step) => step.stage.split(" · ")[0]), "Lampe"];
        for (const [i, step] of steps.entries()) {
          step.title.textContent = titles[i];
          const contact = record.trace[i - 1];
          step.contacts.textContent = i === 0 ? record.input : i === 10 ? record.output : contact.from + " → " + contact.to;
          step.button.setAttribute("aria-label", "Étape " + (i + 1) + ", " + (contact?.stage || titles[i]) + ", " + step.contacts.textContent);
        }
        $("#gt-positions").textContent = record.before + " → " + record.after;
        go(0);
        if (animate && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) advance();
      }
      function readMachine() {
        return !operatorConcealed() && result.records.at(-1);
      }
      function practice(char) {
        const stroke = runMessage({ ...config, positions: practicePositions }, char).records[0];
        practicePositions = [...stroke.after];
        showStroke(stroke, true);
      }
      $("#gt-press").addEventListener("click", () => practice(letter.value));
      panel.addEventListener("keydown", (event) => {
        if (event.target === letter || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || !/^[a-z]$/i.test(event.key) || !panel.open) return;
        event.preventDefault();
        if (event.repeat) return;
        letter.value = event.key.toUpperCase();
        practice(letter.value);
      });
      last.addEventListener("click", () => {
        const stroke = readMachine();
        if (stroke) showStroke(stroke, true);
      });
      play.addEventListener("click", () => {
        if (timer !== null) return pause();
        if (current === 10) go(0);
        advance();
      });
      previous.addEventListener("click", () => go(Math.max(0, current - 1)));
      next.addEventListener("click", () => go(Math.min(10, current + 1)));
      panel.addEventListener("toggle", () => {
        if (!panel.open) pause();
      });
      guideDialog.addEventListener("close", pause);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) pause();
      });
      return function reset(full) {
        pause();
        if (!full) return;
        practicePositions = [...config.positions];
        const stroke = readMachine();
        last.hidden = !stroke;
        showStroke(stroke || runMessage(config, letter.value).records[0]);
      };
    }
    const guideDialog = $("#guide-dialog");
    const guideTitle = $("#guide-title");
    const resetGuideTrace = bindGuideTrace();
    function showGuide(full) {
      $("#guide-quick").hidden = full;
      $("#guide-full").hidden = !full;
      guideTitle.textContent = full ? "Guide complet" : "Guide rapide";
      resetGuideTrace(full);
      if (!guideDialog.open) guideDialog.showModal();
      guideDialog.scrollTop = 0;
      guideTitle.focus({ preventScroll: true });
    }
    $("#open-guide").addEventListener("click", () => showGuide(false));
    $("#guide-full-open").addEventListener("click", () => showGuide(true));
    $("#guide-quick-open").addEventListener("click", () => showGuide(false));
    $$(".close-modal").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
    $$("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    }));
    $("#reference-test").addEventListener("click", () => {
      prepareOperatorInput();
      config = clone(DEFAULT_CONFIG);
      selectedPlug = null;
      $("#message-input").value = "AAAAA";
      $("#guide-dialog").close();
      renderMessage({ feedback: true });
      renderPlugboard();
      toast(operatorConcealed() ? "Essai de référence chargé." : "Essai chargé : AAAAA → BDZGO.");
    });
    $("#clear-plugs").addEventListener("click", () => {
      config.plugboard = [];
      selectedPlug = null;
      configChanged("Tous les câbles sont débranchés");
    });
    $("#trace-toggle").addEventListener("click", () => {
      if (operatorConcealed()) return;
      const open = $("#trace-details").hidden;
      $("#trace-details").hidden = !open;
      $("#trace-toggle").setAttribute("aria-expanded", String(open));
    });
    window.addEventListener("resize", () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(drawWires);
    });
  }
  function startLocalClock() {
    const time = $("#clock-time");
    const date = $("#clock-date");
    const tubes = Array.from({ length: 6 }, (_, i) => $("#clock-digit-" + i));
    const dateFormat = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const twoDigits = (n) => String(n).padStart(2, "0");
    let previousDay = "";
    function update() {
      const now = /* @__PURE__ */ new Date();
      const parts = [now.getHours(), now.getMinutes(), now.getSeconds()].map(twoDigits);
      const digits = parts.join("");
      tubes.forEach((tube, index) => {
        if (tube.textContent !== digits[index]) tube.textContent = digits[index];
      });
      const reading = parts.join(":");
      time.setAttribute("datetime", reading);
      time.setAttribute("aria-label", "Heure locale " + reading);
      const day = [now.getFullYear(), twoDigits(now.getMonth() + 1), twoDigits(now.getDate())].join("-");
      if (day !== previousDay) {
        date.setAttribute("datetime", day);
        date.textContent = dateFormat.format(now);
        previousDay = day;
      }
    }
    update();
    setInterval(() => {
      if (!document.hidden) update();
    }, 1e3);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) update();
    });
    window.addEventListener("pageshow", update);
  }
  makeMachine();
  bindCableGestures();
  startLocalClock();
  makeSettings();
  hydrateIcons();
  bindDailySheet();
  bindEvents();
  $("#mission-demo-file").addEventListener("click", () => {
    download("JURA-01.enigma-mission", '{\n  "format": "enigma-mission",\n  "version": 1,\n  "number": "JURA-01",\n  "from": "ÉCHO",\n  "to": "HERMINE",\n  "subject": "Le carnet du garde",\n  "briefing": "Le garde du refuge a laissé un rendez-vous dans son carnet. Déchiffre le télégramme, puis réponds avec le lieu. Pour cet exercice, utilise les réglages de référence de la machine.",\n  "replyTo": "",\n  "emitted": "2026-11-19T23:23:19.798Z",\n  "day": null,\n  "cipher": "PLXWCVKKNSGALNUCSYJBOPEMCFMBDA",\n  "check": "d2ed9b5d8c14bc8ac867dcff530651fe"\n}\n', "application/json");
    $("#mission-status").textContent = "Dépose le fichier JURA-01 dans la machine. Cette mission utilise les réglages de référence.";
  });
  try {
    const encoded = new URLSearchParams(window.location.hash.slice(1)).get("message");
    if (encoded) {
      if (encoded.length > 12e4 || !/^[A-Za-z0-9_-]+$/.test(encoded)) throw new Error("Le message transmis à la machine est invalide.");
      const received = JSON.parse(atob(encoded.replace(/-/g, "+").replace(/_/g, "/")));
      validateConfig(received.config);
      if (typeof received.ciphertext !== "string" || !/^[A-Z]{1,80000}$/.test(received.ciphertext)) throw new Error("Le texte Enigma reçu est invalide.");
      config = clone(received.config);
      $("#message-input").value = received.ciphertext;
      toast("Message reçu : les bons réglages sont chargés. Le résultat retrouve les lettres du message.");
      try {
        history.replaceState(null, "", window.location.href.split("#")[0]);
      } catch {
      }
    }
  } catch (error) {
    toast(error instanceof SyntaxError ? "Ce lien de message est incomplet ou invalide." : error.message);
  }
  renderMessage();
  renderPlugboard();
})();


  }
})();
