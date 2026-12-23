import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Five full-window looks, switched with /look <name>. /look off brings Claude's normal look back.
// The last pick is kept in the mod's store, and every new chat opens with it.
// Messages are told apart by solid card colors, soft shadows and roomy
// padding instead of borders.

// ---------- Deccan Dusk: a Hyderabad evening ----------

const deccanColors = makeColors({
  label: 'Deccan Dusk',
  only: 'dark',
  roles: { accent: '#f2a33a', danger: '#e5534b', success: '#5fbf7f', warning: '#f0c24b', pro: '#b28cf0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#12102a',
        'surface-1': '#18153a',
        'surface-2': '#1e1a44',
        'surface-3': '#24204c',
        'text-primary': '#f6efe4',
        'text-secondary': '#dad0e2',
        'text-muted': '#b6abc8',
      },
    },
  },
  codeTheme: { dark: 'tokyo-night' },
})

const DECCAN_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0b0a24"/>
<stop offset="0.34" stop-color="#1c1746"/>
<stop offset="0.56" stop-color="#432458"/>
<stop offset="0.72" stop-color="#86384f"/>
<stop offset="0.85" stop-color="#cc623c"/>
<stop offset="1" stop-color="#f0a14e"/>
</linearGradient>
<radialGradient id="sun" cx="0.74" cy="0.9" r="0.42">
<stop offset="0" stop-color="#ffd58c" stop-opacity="0.85"/>
<stop offset="0.35" stop-color="#f28a3e" stop-opacity="0.35"/>
<stop offset="1" stop-color="#f28a3e" stop-opacity="0"/>
</radialGradient>
<radialGradient id="glow">
<stop offset="0" stop-color="#ffd27e" stop-opacity="0.9"/>
<stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/>
</radialGradient>
<linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#ffe39a"/>
<stop offset="1" stop-color="#f08a2e"/>
</linearGradient>
</defs>
<style>
.breathe { animation: breathe 18s ease-in-out infinite; }
@keyframes breathe { 0%, 100% { opacity: 1; } 50% { opacity: 0.78; } }
.star { fill: #fff6df; }
.t1 { animation: tw 7s ease-in-out infinite; }
.t2 { animation: tw 9s ease-in-out -3s infinite; }
.t3 { animation: tw 11s ease-in-out -6s infinite; }
@keyframes tw { 0%, 100% { opacity: 0.9; } 50% { opacity: 0.35; } }
.cloud { fill: #5a2f5c; opacity: 0.45; }
.drift1 { animation: drift 160s linear infinite; }
.drift2 { animation: drift 220s linear -90s infinite; }
@keyframes drift { from { transform: translateX(-500px); } to { transform: translateX(1900px); } }
.rise { animation: rise 46s linear infinite; }
.r2 { animation-duration: 58s; animation-delay: -20s; }
.r3 { animation-duration: 52s; animation-delay: -35s; }
.r4 { animation-duration: 64s; animation-delay: -8s; }
.r5 { animation-duration: 50s; animation-delay: -27s; }
.r6 { animation-duration: 60s; animation-delay: -44s; }
@keyframes rise {
0% { transform: translateY(520px); opacity: 0; }
8% { opacity: 1; }
85% { opacity: 1; }
100% { transform: translateY(-620px); opacity: 0; }
}
.sway { animation: sway 9s ease-in-out infinite; }
@keyframes sway { 0%, 100% { transform: translateX(-10px); } 50% { transform: translateX(10px); } }
.flick { animation: flick 5s ease-in-out infinite; }
@keyframes flick { 0%, 100% { opacity: 0.55; } 50% { opacity: 0.8; } }
</style>
<rect width="1600" height="1000" fill="url(#sky)"/>
<rect width="1600" height="1000" fill="url(#sun)" class="breathe"/>
<g class="star">
<circle class="t1" cx="80" cy="60" r="1.6"/><circle class="t2" cx="190" cy="140" r="1.2"/>
<circle class="t3" cx="260" cy="40" r="1.8"/><circle class="t1" cx="340" cy="210" r="1.1"/>
<circle class="t2" cx="420" cy="90" r="1.4"/><circle class="t3" cx="510" cy="30" r="1.2"/>
<circle class="t1" cx="600" cy="160" r="1.0"/><circle class="t2" cx="690" cy="70" r="1.6"/>
<circle class="t3" cx="780" cy="190" r="1.1"/><circle class="t1" cx="860" cy="50" r="1.3"/>
<circle class="t2" cx="950" cy="130" r="1.7"/><circle class="t3" cx="1040" cy="40" r="1.1"/>
<circle class="t1" cx="1120" cy="220" r="1.2"/><circle class="t2" cx="1200" cy="100" r="1.5"/>
<circle class="t3" cx="1290" cy="30" r="1.2"/><circle class="t1" cx="1370" cy="170" r="1.0"/>
<circle class="t2" cx="1450" cy="80" r="1.8"/><circle class="t3" cx="1540" cy="200" r="1.2"/>
<circle class="t1" cx="140" cy="280" r="1.0"/><circle class="t2" cx="470" cy="300" r="0.9"/>
<circle class="t3" cx="1010" cy="290" r="1.0"/><circle class="t1" cx="1500" cy="310" r="0.9"/>
<circle class="t2" cx="40" cy="190" r="1.1"/><circle class="t3" cx="1580" cy="60" r="1.3"/>
</g>
<g class="drift1"><ellipse class="cloud" cx="200" cy="420" rx="240" ry="16"/><ellipse class="cloud" cx="320" cy="438" rx="160" ry="10"/></g>
<g class="drift2"><ellipse class="cloud" cx="-100" cy="560" rx="300" ry="18"/><ellipse class="cloud" cx="60" cy="582" rx="190" ry="11"/></g>
<g transform="translate(150 520)"><g class="rise"><g class="sway">
<circle r="34" fill="url(#glow)" class="flick"/><path d="M-10 -13 Q0 -18 10 -13 L12 11 Q0 16 -12 11 Z" fill="url(#paper)"/><circle cy="12" r="2.2" fill="#fff3c8"/>
</g></g></g>
<g transform="translate(260 520)"><g class="rise r2"><g class="sway">
<circle r="26" fill="url(#glow)" class="flick"/><path d="M-8 -10 Q0 -14 8 -10 L9 9 Q0 12 -9 9 Z" fill="url(#paper)"/><circle cy="10" r="1.8" fill="#fff3c8"/>
</g></g></g>
<g transform="translate(90 520)"><g class="rise r3"><g class="sway">
<circle r="22" fill="url(#glow)" class="flick"/><path d="M-7 -9 Q0 -12 7 -9 L8 8 Q0 11 -8 8 Z" fill="url(#paper)"/><circle cy="9" r="1.6" fill="#fff3c8"/>
</g></g></g>
<g transform="translate(1380 520)"><g class="rise r4"><g class="sway">
<circle r="34" fill="url(#glow)" class="flick"/><path d="M-10 -13 Q0 -18 10 -13 L12 11 Q0 16 -12 11 Z" fill="url(#paper)"/><circle cy="12" r="2.2" fill="#fff3c8"/>
</g></g></g>
<g transform="translate(1500 520)"><g class="rise r5"><g class="sway">
<circle r="24" fill="url(#glow)" class="flick"/><path d="M-8 -10 Q0 -14 8 -10 L9 9 Q0 12 -9 9 Z" fill="url(#paper)"/><circle cy="10" r="1.8" fill="#fff3c8"/>
</g></g></g>
<g transform="translate(1290 520)"><g class="rise r6"><g class="sway">
<circle r="20" fill="url(#glow)" class="flick"/><path d="M-7 -9 Q0 -12 7 -9 L8 8 Q0 11 -8 8 Z" fill="url(#paper)"/><circle cy="9" r="1.6" fill="#fff3c8"/>
</g></g></g>
<path d="M0 880 Q120 842 240 864 Q330 824 430 858 Q560 838 700 872 Q860 852 1000 874 Q1130 840 1260 862 Q1400 832 1600 858 L1600 1000 L0 1000 Z" fill="#3a1f3f"/>
<g fill="#140c22">
<ellipse cx="90" cy="935" rx="150" ry="80"/><ellipse cx="250" cy="955" rx="125" ry="60"/>
<ellipse cx="150" cy="862" rx="72" ry="48"/><ellipse cx="178" cy="816" rx="38" ry="28"/>
<ellipse cx="1460" cy="928" rx="175" ry="85"/><ellipse cx="1300" cy="962" rx="135" ry="55"/>
<ellipse cx="1485" cy="848" rx="76" ry="50"/><ellipse cx="1458" cy="800" rx="40" ry="30"/>
<rect y="962" width="1600" height="38"/>
</g>
</svg>`

// ---------- Monsoon Garden: rain on dark leaves ----------

const monsoonColors = makeColors({
  label: 'Monsoon Garden',
  only: 'dark',
  roles: { accent: '#4fc3a1', danger: '#e5675b', success: '#7fc66b', warning: '#e8b84a', pro: '#9a8cf0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0e1a16',
        'surface-1': '#13221d',
        'surface-2': '#182a24',
        'surface-3': '#1d302a',
        'text-primary': '#eef5ef',
        'text-secondary': '#cfe0d4',
        'text-muted': '#a9bfb2',
      },
    },
  },
})

const MONSOON_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0a1612"/>
<stop offset="0.5" stop-color="#10241c"/>
<stop offset="1" stop-color="#0b1a14"/>
</linearGradient>
<radialGradient id="mist" cx="0.5" cy="0.5" r="0.5">
<stop offset="0" stop-color="#9fd8c2" stop-opacity="0.16"/>
<stop offset="1" stop-color="#9fd8c2" stop-opacity="0"/>
</radialGradient>
</defs>
<style>
.drop { stroke: #c4eadb; stroke-opacity: 0.22; stroke-width: 1.2; stroke-linecap: round; }
.fall { animation: fall 4s linear infinite; }
.f2 { animation-duration: 4.6s; animation-delay: -1.3s; }
.f3 { animation-duration: 5.2s; animation-delay: -2.6s; }
.f4 { animation-duration: 3.8s; animation-delay: -0.7s; }
@keyframes fall { from { transform: translate(0px, -300px); } to { transform: translate(-60px, 1100px); } }
.mist { animation: mist 90s ease-in-out infinite alternate; }
@keyframes mist { from { transform: translateX(-200px); } to { transform: translateX(200px); } }
.leafl { transform-box: fill-box; transform-origin: 0% 100%; animation: leaf 14s ease-in-out infinite; }
.leafr { transform-box: fill-box; transform-origin: 100% 0%; animation: leaf 17s ease-in-out -5s infinite; }
@keyframes leaf { 0%, 100% { transform: rotate(-1.5deg); } 50% { transform: rotate(1.5deg); } }
</style>
<rect width="1600" height="1000" fill="url(#bg)"/>
<ellipse class="mist" cx="800" cy="560" rx="900" ry="220" fill="url(#mist)"/>
<g class="drop">
<g class="fall"><line x1="120" y1="0" x2="110" y2="40"/><line x1="520" y1="300" x2="510" y2="340"/><line x1="930" y1="120" x2="920" y2="160"/><line x1="1340" y1="420" x2="1330" y2="460"/></g>
<g class="fall f2"><line x1="260" y1="200" x2="250" y2="240"/><line x1="700" y1="40" x2="690" y2="80"/><line x1="1100" y1="360" x2="1090" y2="400"/><line x1="1500" y1="100" x2="1490" y2="140"/></g>
<g class="fall f3"><line x1="40" y1="400" x2="30" y2="440"/><line x1="420" y1="120" x2="410" y2="160"/><line x1="820" y1="380" x2="810" y2="420"/><line x1="1220" y1="60" x2="1210" y2="100"/><line x1="1580" y1="320" x2="1570" y2="360"/></g>
<g class="fall f4"><line x1="340" y1="460" x2="330" y2="500"/><line x1="620" y1="220" x2="610" y2="260"/><line x1="1000" y1="20" x2="990" y2="60"/><line x1="1420" y1="240" x2="1410" y2="280"/></g>
</g>
<g class="leafl">
<path d="M0 1000 C 40 820 160 700 360 640 C 300 780 180 900 0 1000 Z" fill="#0f3324"/>
<path d="M0 1000 C 120 860 240 760 360 640" stroke="#1d5038" stroke-width="3" fill="none"/>
<path d="M0 940 C 120 900 260 900 420 950 C 280 990 140 1000 0 1000 Z" fill="#0c2a1e"/>
<path d="M60 1000 C 80 900 140 820 230 770 C 200 870 150 950 60 1000 Z" fill="#14402d"/>
</g>
<g class="leafr">
<path d="M1600 0 C 1560 160 1440 280 1240 330 C 1300 200 1420 80 1600 0 Z" fill="#0f3324"/>
<path d="M1600 0 C 1480 130 1360 230 1240 330" stroke="#1d5038" stroke-width="3" fill="none"/>
<path d="M1600 60 C 1480 90 1340 90 1190 50 C 1320 10 1460 0 1600 0 Z" fill="#0c2a1e"/>
</g>
</svg>`

// ---------- Golden Summit: moonlit mountains in champagne gold ----------

const summitColors = makeColors({
  label: 'Golden Summit',
  only: 'dark',
  roles: { accent: '#c6a66b', danger: '#d9645a', success: '#7fb38a', warning: '#d9b25f', pro: '#a993d6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b0b10',
        'surface-1': '#111118',
        'surface-2': '#16161f',
        'surface-3': '#1b1b25',
        'text-primary': '#ede6d6',
        'text-secondary': '#cfc6b4',
        'text-muted': '#aaa18f',
      },
    },
  },
})

const SUMMIT_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#04050a"/>
<stop offset="0.42" stop-color="#0a0d18"/>
<stop offset="0.6" stop-color="#151622"/>
<stop offset="0.7" stop-color="#2a2526"/>
<stop offset="1" stop-color="#0c0d14"/>
</linearGradient>
<radialGradient id="moonglow">
<stop offset="0" stop-color="#f3e7c8" stop-opacity="0.38"/>
<stop offset="0.4" stop-color="#c6a66b" stop-opacity="0.12"/>
<stop offset="1" stop-color="#c6a66b" stop-opacity="0"/>
</radialGradient>
<radialGradient id="horizon">
<stop offset="0" stop-color="#c6a66b" stop-opacity="0.32"/>
<stop offset="1" stop-color="#c6a66b" stop-opacity="0"/>
</radialGradient>
<radialGradient id="sweep">
<stop offset="0" stop-color="#e9d3a0" stop-opacity="0.1"/>
<stop offset="1" stop-color="#e9d3a0" stop-opacity="0"/>
</radialGradient>
<radialGradient id="mist">
<stop offset="0" stop-color="#9aa3b8" stop-opacity="0.14"/>
<stop offset="1" stop-color="#9aa3b8" stop-opacity="0"/>
</radialGradient>
<radialGradient id="spark">
<stop offset="0" stop-color="#fbeec9"/>
<stop offset="0.45" stop-color="#d9bb7e" stop-opacity="0.8"/>
<stop offset="1" stop-color="#c6a66b" stop-opacity="0"/>
</radialGradient>
</defs>
<style>
.breathe { animation: breathe 22s ease-in-out infinite; }
@keyframes breathe { 0%, 100% { opacity: 1; } 50% { opacity: 0.72; } }
.sweep { animation: sweep 80s ease-in-out infinite alternate; }
@keyframes sweep { from { transform: translateX(-220px); } to { transform: translateX(220px); } }
.mist1 { animation: mist 120s ease-in-out infinite alternate; }
.mist2 { animation: mist 150s ease-in-out -60s infinite alternate; }
@keyframes mist { from { transform: translateX(-160px); } to { transform: translateX(160px); } }
.star { fill: #f4ecd9; }
.s1 { animation: tw 9s ease-in-out infinite; }
.s2 { animation: tw 13s ease-in-out -5s infinite; }
@keyframes tw { 0%, 100% { opacity: 0.7; } 50% { opacity: 0.25; } }
.p { animation: float 52s linear infinite; }
.far .p { animation-duration: 78s; }
.near .p { animation-duration: 40s; }
.d1 { animation-delay: -4s; } .d2 { animation-delay: -13s; } .d3 { animation-delay: -22s; }
.d4 { animation-delay: -31s; } .d5 { animation-delay: -40s; } .d6 { animation-delay: -49s; }
.d7 { animation-delay: -58s; } .d8 { animation-delay: -67s; }
@keyframes float {
0% { transform: translate(0px, 80px); opacity: 0; }
18% { opacity: 1; }
82% { opacity: 1; }
100% { transform: translate(50px, -320px); opacity: 0; }
}
.rim { fill: none; stroke: #c6a66b; stroke-width: 1.4; stroke-linejoin: round; }
</style>
<rect width="1600" height="1000" fill="url(#sky)"/>
<g class="star">
<circle class="s1" cx="90" cy="70" r="1.2"/><circle class="s2" cx="260" cy="150" r="0.9"/>
<circle class="s1" cx="430" cy="60" r="1.1"/><circle class="s2" cx="610" cy="180" r="0.8"/>
<circle class="s1" cx="780" cy="90" r="1.0"/><circle class="s2" cx="930" cy="40" r="0.9"/>
<circle class="s1" cx="1380" cy="120" r="1.1"/><circle class="s2" cx="1530" cy="60" r="0.9"/>
<circle class="s1" cx="1490" cy="250" r="0.8"/><circle class="s2" cx="180" cy="290" r="0.8"/>
</g>
<circle class="breathe" cx="1150" cy="330" r="300" fill="url(#moonglow)"/>
<circle cx="1150" cy="330" r="34" fill="#f2ead6"/>
<circle cx="1150" cy="330" r="42" fill="none" stroke="#f2ead6" stroke-opacity="0.12" stroke-width="4"/>
<ellipse class="breathe" cx="820" cy="640" rx="980" ry="170" fill="url(#horizon)"/>
<ellipse class="sweep" cx="800" cy="520" rx="620" ry="300" fill="url(#sweep)"/>
<path d="M0 640 L120 592 L210 616 L330 540 L430 600 L560 562 L680 610 L790 520 L900 590 L1010 560 L1130 470 L1240 560 L1350 530 L1460 590 L1600 552 L1600 1000 L0 1000 Z" fill="#1b2030"/>
<path class="rim" stroke-opacity="0.45" d="M900 590 L1010 560 L1130 470 L1240 560 L1350 530 L1460 590 L1600 552"/>
<ellipse class="mist1" cx="700" cy="660" rx="760" ry="60" fill="url(#mist)"/>
<path d="M0 702 L140 642 L260 690 L380 612 L500 680 L640 640 L760 700 L880 630 L1000 690 L1110 650 L1220 600 L1340 670 L1470 630 L1600 680 L1600 1000 L0 1000 Z" fill="#131725"/>
<path class="rim" stroke-opacity="0.3" d="M880 630 L1000 690 L1110 650 L1220 600 L1340 670 L1470 630 L1600 680"/>
<ellipse class="mist2" cx="900" cy="760" rx="820" ry="70" fill="url(#mist)"/>
<path d="M0 790 L180 722 L300 770 L450 700 L600 780 L760 740 L900 800 L1060 730 L1200 790 L1350 720 L1500 780 L1600 750 L1600 1000 L0 1000 Z" fill="#0c0f18"/>
<path class="rim" stroke-opacity="0.22" d="M1060 730 L1200 790 L1350 720 L1500 780 L1600 750"/>
<path d="M0 882 L200 822 L380 870 L560 842 L760 900 L980 852 L1180 905 L1380 842 L1600 880 L1600 1000 L0 1000 Z" fill="#07080d"/>
<g class="far" opacity="0.45">
<circle class="p d1" cx="140" cy="560" r="2.5" fill="url(#spark)"/><circle class="p d3" cx="420" cy="620" r="2.2" fill="url(#spark)"/>
<circle class="p d5" cx="700" cy="580" r="2.4" fill="url(#spark)"/><circle class="p d7" cx="1000" cy="640" r="2.2" fill="url(#spark)"/>
<circle class="p d2" cx="1280" cy="600" r="2.5" fill="url(#spark)"/><circle class="p d6" cx="1520" cy="620" r="2.2" fill="url(#spark)"/>
</g>
<g opacity="0.7">
<circle class="p d2" cx="80" cy="720" r="4" fill="url(#spark)"/><circle class="p d4" cx="300" cy="780" r="3.6" fill="url(#spark)"/>
<circle class="p d6" cx="560" cy="740" r="4" fill="url(#spark)"/><circle class="p d8" cx="1060" cy="770" r="3.6" fill="url(#spark)"/>
<circle class="p d1" cx="1340" cy="740" r="4" fill="url(#spark)"/><circle class="p d5" cx="1560" cy="790" r="3.6" fill="url(#spark)"/>
<circle class="p d3" cx="230" cy="660" r="3.4" fill="url(#spark)"/><circle class="p d7" cx="1450" cy="680" r="3.4" fill="url(#spark)"/>
</g>
<g class="near" opacity="0.95">
<circle class="p d3" cx="120" cy="900" r="6" fill="url(#spark)"/><circle class="p d6" cx="360" cy="940" r="5.5" fill="url(#spark)"/>
<circle class="p d1" cx="1240" cy="920" r="6" fill="url(#spark)"/><circle class="p d4" cx="1500" cy="950" r="5.5" fill="url(#spark)"/>
<circle class="p d8" cx="40" cy="980" r="5" fill="url(#spark)"/><circle class="p d5" cx="1580" cy="870" r="5" fill="url(#spark)"/>
</g>
</svg>`

// ---------- Deep Work: a quiet near-black wall, small quotes at the edges, a little gold ----------

const focusColors = makeColors({
  label: 'Deep Work',
  only: 'dark',
  roles: { accent: '#d9b872', danger: '#e0675d', success: '#79b98a', warning: '#e0b35a', pro: '#ab9ad6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b0b0c',
        'surface-1': '#131312',
        'surface-2': '#1a1918',
        'surface-3': '#201f1d',
        'text-primary': '#f8f5ee',
        'text-secondary': '#e0dbcf',
        'text-muted': '#bab3a5',
      },
    },
  },
})

const FOCUS_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ecd49a"/><stop offset="1" stop-color="#b98f48"/></linearGradient><radialGradient id="h"><stop offset="0" stop-color="#e2ad5c" stop-opacity=".5"/><stop offset=".25" stop-color="#a8743a" stop-opacity=".27"/><stop offset=".6" stop-color="#4a3626" stop-opacity=".13"/><stop offset="1" stop-color="#0b0b0c" stop-opacity="0"/></radialGradient><linearGradient id="rim" x1="0" y1="0" x2="1" y2="0"><stop offset=".08" stop-color="#e9c684" stop-opacity="0"/><stop offset=".5" stop-color="#fff1cf"/><stop offset=".92" stop-color="#e9c684" stop-opacity="0"/></linearGradient></defs><style>
.br{animation:br 26s ease-in-out infinite}
@keyframes br{0%,100%{opacity:1}50%{opacity:.7}}
.dr{animation:dr 70s ease-in-out infinite alternate}
@keyframes dr{from{transform:translate(-14px,-8px)}to{transform:translate(16px,12px)}}
.tw{animation:tw 16s ease-in-out infinite}
@keyframes tw{0%,100%{opacity:1}50%{opacity:.35}}
.gm{animation:gm 42s linear infinite}
@keyframes gm{from{stroke-dashoffset:1400}to{stroke-dashoffset:-100}}
.ln{font-family:"Avenir Next","Avenir","Helvetica Neue",Arial,sans-serif;font-weight:600;letter-spacing:.2px;fill:#f7f4ec;text-rendering:geometricPrecision;animation:ln 135s cubic-bezier(.16,.8,.3,1) infinite both}
@keyframes ln{0%{opacity:0;transform:translateY(16px);letter-spacing:4.5px}1.93%,30.8%{opacity:1;transform:none;letter-spacing:.2px}32.1%,100%{opacity:0;transform:translateY(-16px);letter-spacing:.2px}}
.ba{transform-box:fill-box;transform-origin:0 50%;animation:ba 135s cubic-bezier(.16,.8,.3,1) infinite both}
@keyframes ba{0%{opacity:1;transform:scaleX(0)}1.04%{opacity:1;transform:scaleX(1)}31.1%{opacity:1;transform:scaleX(1)}32.3%,100%{opacity:0;transform:scaleX(0)}}
.e{text-anchor:end;transform-origin:100% 50%}
</style><rect width="1600" height="1000" fill="#0b0b0c"/><g fill="#fff"><g class="tw" style="animation-delay:-0s"><circle cx="625" cy="37" r="1.3" opacity="0.55"/><circle cx="828" cy="62" r="0.7" opacity="0.43"/><circle cx="409" cy="205" r="1.2" opacity="0.51"/><circle cx="1297" cy="97" r="0.6" opacity="0.67"/><circle cx="1007" cy="128" r="1.3" opacity="0.29"/><circle cx="544" cy="39" r="1.0" opacity="0.44"/><circle cx="597" cy="583" r="1.2" opacity="0.41"/><circle cx="1342" cy="82" r="0.8" opacity="0.49"/><circle cx="719" cy="357" r="1.4" opacity="0.30"/><circle cx="1255" cy="526" r="0.7" opacity="0.56"/><circle cx="1443" cy="30" r="1.3" opacity="0.51"/><circle cx="1094" cy="389" r="0.9" opacity="0.68"/><circle cx="968" cy="74" r="1.2" opacity="0.28"/><circle cx="926" cy="31" r="1.3" opacity="0.35"/><circle cx="1512" cy="534" r="0.8" opacity="0.67"/><circle cx="1021" cy="142" r="0.9" opacity="0.65"/><circle cx="1479" cy="319" r="0.7" opacity="0.69"/><circle cx="971" cy="213" r="0.7" opacity="0.32"/><circle cx="1086" cy="224" r="1.0" opacity="0.42"/><circle cx="1357" cy="13" r="1.0" opacity="0.70"/><circle cx="384" cy="357" r="1.2" opacity="0.25"/><circle cx="681" cy="293" r="0.8" opacity="0.52"/></g><g class="tw" style="animation-delay:-4s"><circle cx="923" cy="168" r="1.0" opacity="0.61"/><circle cx="849" cy="87" r="1.0" opacity="0.29"/><circle cx="1128" cy="128" r="0.8" opacity="0.67"/><circle cx="777" cy="444" r="0.9" opacity="0.63"/><circle cx="732" cy="309" r="1.4" opacity="0.56"/><circle cx="1473" cy="36" r="1.1" opacity="0.55"/><circle cx="1297" cy="349" r="0.9" opacity="0.71"/><circle cx="627" cy="161" r="1.0" opacity="0.71"/><circle cx="550" cy="242" r="0.8" opacity="0.68"/><circle cx="379" cy="408" r="1.2" opacity="0.56"/><circle cx="1463" cy="604" r="1.0" opacity="0.32"/><circle cx="1258" cy="608" r="1.2" opacity="0.43"/><circle cx="846" cy="595" r="1.1" opacity="0.32"/><circle cx="1113" cy="498" r="0.7" opacity="0.32"/><circle cx="698" cy="81" r="1.2" opacity="0.34"/><circle cx="889" cy="53" r="1.3" opacity="0.44"/><circle cx="810" cy="610" r="1.1" opacity="0.43"/><circle cx="746" cy="2" r="1.1" opacity="0.30"/><circle cx="382" cy="70" r="0.9" opacity="0.72"/><circle cx="1320" cy="180" r="0.7" opacity="0.58"/><circle cx="694" cy="35" r="0.9" opacity="0.40"/><circle cx="1572" cy="219" r="0.6" opacity="0.26"/></g><g class="tw" style="animation-delay:-8s"><circle cx="589" cy="19" r="1.4" opacity="0.66"/><circle cx="395" cy="69" r="1.2" opacity="0.65"/><circle cx="1185" cy="60" r="1.4" opacity="0.33"/><circle cx="377" cy="263" r="1.1" opacity="0.50"/><circle cx="641" cy="638" r="1.1" opacity="0.72"/><circle cx="480" cy="289" r="1.2" opacity="0.73"/><circle cx="1308" cy="210" r="0.7" opacity="0.58"/><circle cx="1579" cy="254" r="1.1" opacity="0.62"/><circle cx="632" cy="210" r="1.1" opacity="0.67"/><circle cx="372" cy="217" r="0.8" opacity="0.71"/><circle cx="641" cy="553" r="0.9" opacity="0.55"/><circle cx="1380" cy="268" r="1.3" opacity="0.60"/><circle cx="633" cy="90" r="0.8" opacity="0.37"/><circle cx="619" cy="538" r="0.9" opacity="0.56"/><circle cx="505" cy="16" r="1.4" opacity="0.70"/><circle cx="1504" cy="314" r="0.9" opacity="0.45"/><circle cx="1583" cy="205" r="1.3" opacity="0.39"/><circle cx="1469" cy="376" r="0.9" opacity="0.26"/><circle cx="1329" cy="443" r="0.7" opacity="0.52"/><circle cx="953" cy="33" r="1.2" opacity="0.56"/><circle cx="593" cy="541" r="0.9" opacity="0.73"/><circle cx="1468" cy="580" r="1.1" opacity="0.33"/></g><g class="tw" style="animation-delay:-12s"><circle cx="752" cy="378" r="0.7" opacity="0.74"/><circle cx="1340" cy="368" r="1.4" opacity="0.71"/><circle cx="1360" cy="288" r="1.1" opacity="0.41"/><circle cx="1157" cy="400" r="0.7" opacity="0.38"/><circle cx="666" cy="579" r="0.8" opacity="0.71"/><circle cx="1539" cy="25" r="1.3" opacity="0.64"/><circle cx="1558" cy="610" r="0.7" opacity="0.37"/><circle cx="1174" cy="13" r="0.8" opacity="0.72"/><circle cx="1467" cy="49" r="0.7" opacity="0.65"/><circle cx="1555" cy="386" r="1.1" opacity="0.52"/><circle cx="402" cy="68" r="1.4" opacity="0.38"/><circle cx="1132" cy="316" r="1.0" opacity="0.33"/><circle cx="1273" cy="583" r="0.7" opacity="0.27"/><circle cx="603" cy="1" r="0.9" opacity="0.31"/><circle cx="1496" cy="3" r="0.6" opacity="0.75"/><circle cx="1438" cy="43" r="0.8" opacity="0.70"/><circle cx="1440" cy="304" r="1.2" opacity="0.62"/><circle cx="1178" cy="160" r="1.1" opacity="0.73"/><circle cx="1458" cy="464" r="1.3" opacity="0.61"/><circle cx="924" cy="287" r="1.0" opacity="0.60"/><circle cx="359" cy="9" r="1.2" opacity="0.53"/><circle cx="1080" cy="262" r="1.0" opacity="0.33"/></g></g><ellipse class="br" cx="930" cy="930" rx="960" ry="620" fill="url(#h)"/><path d="M-200 1040Q930 800 2060 1040V1200H-200Z" fill="#070708"/><path class="br" d="M-200 1040Q930 800 2060 1040" fill="none" stroke="url(#rim)" stroke-width="30" stroke-opacity="0.05"/><path class="br" d="M-200 1040Q930 800 2060 1040" fill="none" stroke="url(#rim)" stroke-width="14" stroke-opacity="0.1"/><path class="br" d="M-200 1040Q930 800 2060 1040" fill="none" stroke="url(#rim)" stroke-width="6" stroke-opacity="0.24"/><path class="br" d="M-200 1040Q930 800 2060 1040" fill="none" stroke="url(#rim)" stroke-width="1.5" stroke-opacity="0.9"/><path class="gm" pathLength="1000" d="M-200 1040Q930 800 2060 1040" fill="none" stroke="#fff3d6" stroke-linecap="round" stroke-dasharray="150 1350" stroke-width="9" stroke-opacity="0.1"/><path class="gm" pathLength="1000" d="M-200 1040Q930 800 2060 1040" fill="none" stroke="#fff3d6" stroke-linecap="round" stroke-dasharray="0 30 90 1380" stroke-width="4" stroke-opacity="0.22"/><path class="gm" pathLength="1000" d="M-200 1040Q930 800 2060 1040" fill="none" stroke="#fff3d6" stroke-linecap="round" stroke-dasharray="0 60 30 1410" stroke-width="1.8" stroke-opacity="0.85"/><rect class="ba" opacity="1" style="animation-delay:-139s" x="346" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="1" style="animation-delay:-138.3s" font-size="17" x="346" y="112">Quiet mind,</text><text class="ln" opacity="1" style="animation-delay:-137.65s" font-size="17" x="346" y="136.14">loud results.</text><rect class="ba" opacity="0" style="animation-delay:-94s" x="346" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-93.3s" font-size="17" x="346" y="112">Begin.</text><text class="ln" opacity="0" style="animation-delay:-92.65s" font-size="17" x="346" y="136.14">The rest follows.</text><rect class="ba" opacity="0" style="animation-delay:-49s" x="346" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-48.3s" font-size="17" x="346" y="112">Do less.</text><text class="ln" opacity="0" style="animation-delay:-47.65s" font-size="17" x="346" y="136.14">Do it well.</text><rect class="ba e" opacity="1" style="animation-delay:-146.5s" x="1540" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="1" style="animation-delay:-145.8s" font-size="17" x="1570" y="112">Protect your</text><text class="ln e" opacity="1" style="animation-delay:-145.15s" font-size="17" x="1570" y="136.14">attention.</text><rect class="ba e" opacity="0" style="animation-delay:-101.5s" x="1540" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-100.8s" font-size="17" x="1570" y="112">Small steps,</text><text class="ln e" opacity="0" style="animation-delay:-100.15s" font-size="17" x="1570" y="136.14">every single day.</text><rect class="ba e" opacity="0" style="animation-delay:-56.5s" x="1540" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-55.8s" font-size="17" x="1570" y="112">Stay with</text><text class="ln e" opacity="0" style="animation-delay:-55.15s" font-size="17" x="1570" y="136.14">the hard part.</text><rect class="ba" opacity="1" style="animation-delay:-154s" x="346" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="1" style="animation-delay:-153.3s" font-size="14" x="346" y="500">Lock in.</text><rect class="ba" opacity="0" style="animation-delay:-109s" x="346" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-108.3s" font-size="14" x="346" y="500">One thing at a time.</text><rect class="ba" opacity="0" style="animation-delay:-64s" x="346" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-63.3s" font-size="14" x="346" y="500">Keep going.</text><rect class="ba e" opacity="1" style="animation-delay:-161.5s" x="1550" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="1" style="animation-delay:-160.8s" font-size="14" x="1570" y="500">Less noise, more progress.</text><rect class="ba e" opacity="0" style="animation-delay:-116.5s" x="1550" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-115.8s" font-size="14" x="1570" y="500">Discipline over mood.</text><rect class="ba e" opacity="0" style="animation-delay:-71.5s" x="1550" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-70.8s" font-size="14" x="1570" y="500">Trust the process.</text><rect class="ba" opacity="1" style="animation-delay:-169s" x="346" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="1" style="animation-delay:-168.3s" font-size="17" x="346" y="872">Do the hard</text><text class="ln" opacity="1" style="animation-delay:-167.65s" font-size="17" x="346" y="896.14">thing first.</text><rect class="ba" opacity="0" style="animation-delay:-124s" x="346" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-123.3s" font-size="17" x="346" y="872">Finish what</text><text class="ln" opacity="0" style="animation-delay:-122.65s" font-size="17" x="346" y="896.14">you start.</text><rect class="ba" opacity="0" style="animation-delay:-79s" x="346" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-78.3s" font-size="17" x="346" y="872">Clear goal,</text><text class="ln" opacity="0" style="animation-delay:-77.65s" font-size="17" x="346" y="896.14">calm mind.</text><rect class="ba e" opacity="1" style="animation-delay:-176.5s" x="1540" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="1" style="animation-delay:-175.8s" font-size="17" x="1570" y="872">Today’s work is</text><text class="ln e" opacity="1" style="animation-delay:-175.15s" font-size="17" x="1570" y="896.14">tomorrow’s freedom.</text><rect class="ba e" opacity="0" style="animation-delay:-131.5s" x="1540" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-130.8s" font-size="17" x="1570" y="872">Done is better</text><text class="ln e" opacity="0" style="animation-delay:-130.15s" font-size="17" x="1570" y="896.14">than perfect.</text><rect class="ba e" opacity="0" style="animation-delay:-86.5s" x="1540" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-85.8s" font-size="17" x="1570" y="872">Slow is fine.</text><text class="ln e" opacity="0" style="animation-delay:-85.15s" font-size="17" x="1570" y="896.14">Stopping is not.</text></svg>`

// Deep Work again, over a contour map with a gold trail to the summit.
const CONTOUR_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ecd49a"/><stop offset="1" stop-color="#b98f48"/></linearGradient><radialGradient id="h"><stop offset="0" stop-color="#c79a50" stop-opacity=".2"/><stop offset=".5" stop-color="#8a6632" stop-opacity=".08"/><stop offset="1" stop-color="#0b0b0c" stop-opacity="0"/></radialGradient><linearGradient id="mid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b0b0c" stop-opacity="0"/><stop offset=".13" stop-color="#0b0b0c" stop-opacity=".9"/><stop offset=".87" stop-color="#0b0b0c" stop-opacity=".9"/><stop offset="1" stop-color="#0b0b0c" stop-opacity="0"/></linearGradient><radialGradient id="pk"><stop offset="0" stop-color="#0b0b0c" stop-opacity=".92"/><stop offset=".55" stop-color="#0b0b0c" stop-opacity=".75"/><stop offset="1" stop-color="#0b0b0c" stop-opacity="0"/></radialGradient><radialGradient id="dt"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".9"/><stop offset=".3" stop-color="#e2b765" stop-opacity=".45"/><stop offset="1" stop-color="#d9a850" stop-opacity="0"/></radialGradient></defs><style>
.br{animation:br 26s ease-in-out infinite}
@keyframes br{0%,100%{opacity:1}50%{opacity:.7}}
.dr{animation:dr 70s ease-in-out infinite alternate}
@keyframes dr{from{transform:translate(-14px,-8px)}to{transform:translate(16px,12px)}}
.tw{animation:tw 16s ease-in-out infinite}
@keyframes tw{0%,100%{opacity:1}50%{opacity:.35}}
.gm{animation:gm 42s linear infinite}
@keyframes gm{from{stroke-dashoffset:1400}to{stroke-dashoffset:-100}}
.ct{stroke-opacity:.2;animation:ct 23s ease-in-out infinite}
@keyframes ct{0%,100%{stroke-opacity:.16}50%{stroke-opacity:.4}}
.wk{animation:wk 60s linear infinite}
@keyframes wk{from{stroke-dashoffset:1200}to{stroke-dashoffset:0}}
.ln{font-family:"Avenir Next","Avenir","Helvetica Neue",Arial,sans-serif;font-weight:600;letter-spacing:.2px;fill:#f7f4ec;text-rendering:geometricPrecision;animation:ln 135s cubic-bezier(.16,.8,.3,1) infinite both}
@keyframes ln{0%{opacity:0;transform:translateY(16px);letter-spacing:4.5px}1.93%,30.8%{opacity:1;transform:none;letter-spacing:.2px}32.1%,100%{opacity:0;transform:translateY(-16px);letter-spacing:.2px}}
.ba{transform-box:fill-box;transform-origin:0 50%;animation:ba 135s cubic-bezier(.16,.8,.3,1) infinite both}
@keyframes ba{0%{opacity:1;transform:scaleX(0)}1.04%{opacity:1;transform:scaleX(1)}31.1%{opacity:1;transform:scaleX(1)}32.3%,100%{opacity:0;transform:scaleX(0)}}
.e{text-anchor:end;transform-origin:100% 50%}
</style><rect width="1600" height="1000" fill="#0b0b0c"/><ellipse class="br" cx="1476" cy="330" rx="420" ry="400" fill="url(#h)"/><ellipse class="br" cx="430" cy="668" rx="360" ry="340" fill="url(#h)" style="animation-delay:-13s"/><g fill="none" stroke="#e8dfca" stroke-linejoin="round"><path class="ct" style="animation-delay:-21.8s" d="M312 -5C315 -2 327 6 329 16C332 26 330 42 327 52C325 62 317 71 315 76C312 81 312 79 312 80M960 459C953 460 942 462 936 466C930 470 925 477 924 484C922 491 925 498 927 508C929 518 934 534 936 544C937 554 937 558 939 568C941 578 942 594 945 604C948 614 953 622 957 628C962 634 965 637 972 641C979 645 990 650 1000 652C1010 654 1023 654 1032 653C1041 651 1049 648 1056 644C1063 640 1069 635 1074 628C1079 621 1083 614 1086 604C1088 594 1088 578 1087 568C1086 558 1083 551 1080 543C1077 534 1072 525 1068 517C1064 509 1060 503 1054 496C1048 489 1040 482 1032 477C1024 472 1017 469 1008 466C999 463 987 461 979 460C971 459 967 458 960 459Z" stroke-width="1.7" opacity="0.8"/><path class="ct" style="animation-delay:-20.7s" d="M526 -20C522 -18 514 -12 504 -8C494 -4 479 1 469 4C459 7 452 8 444 10C436 13 428 15 420 19C412 23 403 27 396 33C389 38 382 46 376 52C370 58 365 65 360 71C355 77 352 81 346 88C340 95 330 106 324 112C318 118 314 121 312 122M1116 387C1106 389 1100 394 1092 397C1084 400 1077 404 1068 406C1059 409 1048 411 1038 412C1028 413 1019 414 1008 414C997 414 982 413 972 413C962 412 958 412 948 412C938 412 922 411 912 412C902 413 898 412 888 415C878 419 860 427 852 433C844 439 842 440 840 449C838 457 838 475 840 484C842 493 848 499 852 505C856 512 860 517 864 523C868 530 872 536 876 545C880 555 884 569 886 580C888 591 887 601 888 611C889 621 890 632 894 640C898 648 905 655 912 661C919 666 928 669 936 672C944 676 950 677 960 679C970 681 984 684 996 684C1008 685 1021 685 1032 683C1043 682 1052 679 1060 676C1068 673 1074 670 1081 664C1088 658 1098 648 1103 640C1109 632 1112 624 1115 616C1118 608 1120 602 1122 592C1123 582 1124 568 1125 556C1126 544 1125 530 1125 520C1126 510 1126 505 1128 496C1131 487 1136 474 1140 465C1144 457 1148 454 1152 445C1156 436 1163 421 1163 412C1163 403 1159 392 1151 388C1143 384 1126 386 1116 387Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-19.5s" d="M578 -20C575 -18 570 -11 564 -6C558 -1 548 5 540 10C532 14 524 17 516 20C508 23 500 25 490 28C480 31 466 35 456 38C446 42 440 44 432 48C424 52 415 58 408 63C401 68 398 71 392 76C386 81 378 90 372 96C366 102 362 106 356 112C350 118 342 126 336 132C330 138 322 145 318 148C314 151 313 152 312 153M1492 -20C1496 -18 1511 -12 1521 -8C1530 -4 1539 0 1548 4C1556 8 1564 12 1572 16C1580 20 1589 25 1595 28C1601 31 1606 34 1608 35M1608 866C1606 870 1600 880 1596 887C1592 895 1588 903 1584 911C1580 919 1576 927 1572 934C1568 941 1566 946 1560 953C1554 960 1544 970 1536 976C1528 982 1522 984 1512 986C1502 988 1488 987 1476 987C1464 986 1452 984 1440 982C1428 981 1416 979 1404 978C1392 978 1379 978 1368 979C1357 981 1347 985 1338 988C1330 991 1324 996 1318 1000C1313 1004 1307 1010 1304 1012M1128 339C1119 340 1112 343 1104 347C1096 350 1088 354 1080 358C1072 362 1064 366 1056 369C1048 373 1042 375 1032 377C1022 380 1008 382 996 383C984 384 972 384 960 384C948 384 936 383 924 383C912 382 900 382 888 382C876 383 862 385 852 388C842 390 835 394 828 398C821 402 814 407 808 412C802 417 798 422 792 428C786 434 780 441 774 448C768 455 761 463 756 469C751 475 747 478 743 484C738 490 730 500 728 508C727 516 728 524 733 532C737 540 749 548 754 556C760 564 766 570 767 580C768 590 762 604 761 616C760 628 759 642 760 652C762 662 764 668 769 676C774 684 784 694 792 700C800 706 808 708 816 711C824 713 830 714 840 715C850 716 865 715 876 714C887 714 899 713 909 712C919 711 925 711 936 711C947 711 960 711 972 711C984 711 996 711 1008 710C1020 710 1034 708 1044 706C1054 704 1060 702 1068 699C1076 696 1084 692 1092 686C1100 680 1108 671 1114 664C1120 657 1124 651 1128 643C1132 636 1137 626 1140 618C1143 609 1146 600 1149 592C1151 584 1152 578 1155 568C1158 558 1161 543 1164 533C1167 523 1169 516 1173 508C1176 500 1180 492 1184 484C1188 476 1192 468 1195 460C1198 452 1201 446 1203 436C1204 426 1205 410 1204 400C1203 390 1202 384 1198 376C1194 368 1186 358 1180 352C1173 346 1166 342 1157 340C1148 338 1137 338 1128 339Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-18.4s" d="M620 -20C617 -16 606 -3 600 3C594 9 590 12 583 16C577 20 571 24 562 28C552 32 538 37 529 40C519 43 512 45 504 47C496 49 489 51 480 54C471 57 461 60 453 64C444 68 437 71 430 76C422 81 415 85 408 91C401 97 391 106 385 112C379 118 378 119 372 125C366 131 356 142 350 148C344 154 342 156 336 162C330 167 316 179 312 183M1286 -20C1292 -19 1308 -14 1320 -12C1332 -11 1344 -11 1356 -11C1368 -11 1380 -12 1392 -11C1404 -11 1418 -9 1428 -8C1438 -7 1443 -6 1452 -4C1461 -2 1472 1 1482 4C1492 7 1503 10 1512 13C1521 16 1528 19 1536 22C1544 25 1552 29 1560 32C1568 36 1576 40 1584 44C1592 48 1604 55 1608 57M1608 784C1604 788 1591 801 1585 808C1579 815 1576 819 1572 825C1568 832 1564 839 1560 848C1556 856 1552 868 1548 878C1544 887 1541 896 1537 904C1533 912 1530 917 1524 923C1518 929 1510 936 1502 940C1494 944 1486 947 1476 948C1466 950 1452 950 1440 950C1428 949 1416 948 1404 947C1392 947 1379 946 1368 947C1357 948 1345 949 1335 952C1326 955 1316 960 1310 964C1303 968 1301 970 1295 976C1289 982 1278 994 1273 1000C1267 1006 1264 1010 1262 1012M312 946C316 949 329 958 336 963C343 968 349 972 356 976C362 980 366 983 373 988C379 993 391 1002 396 1006C401 1010 403 1011 404 1012M1104 315C1096 318 1088 322 1080 326C1072 330 1064 335 1056 338C1048 342 1040 346 1032 349C1024 352 1018 354 1008 356C998 357 984 359 972 360C960 361 948 360 936 359C924 359 912 357 900 357C888 357 876 355 864 356C852 358 838 360 828 363C818 366 811 371 804 375C797 379 793 383 787 388C781 393 775 398 768 404C761 410 751 419 745 424C738 429 735 432 729 436C723 440 716 445 708 450C700 455 691 461 684 466C677 472 670 477 665 484C661 491 658 500 657 508C657 516 659 524 662 532C665 540 670 548 674 556C678 564 683 572 687 580C691 588 695 595 698 604C702 613 705 623 708 633C711 643 715 655 718 664C722 673 725 681 729 688C734 695 739 703 744 709C749 715 754 719 760 724C766 729 773 734 780 738C787 742 794 746 804 749C814 753 828 757 840 758C852 760 864 759 876 758C888 756 902 752 912 750C922 748 926 746 936 745C946 743 962 740 972 739C982 737 987 737 997 736C1007 735 1020 734 1032 732C1044 730 1057 727 1067 724C1077 721 1085 717 1092 713C1099 709 1104 706 1110 700C1116 694 1123 686 1128 680C1133 674 1136 669 1140 662C1144 656 1148 648 1152 640C1156 632 1160 623 1164 614C1168 605 1172 594 1176 585C1180 575 1184 565 1188 556C1192 547 1195 540 1198 532C1202 524 1206 516 1209 508C1213 500 1216 492 1219 484C1221 476 1224 470 1225 460C1227 450 1229 436 1229 424C1229 412 1228 398 1226 388C1224 378 1222 372 1218 364C1214 356 1209 347 1204 340C1199 333 1195 329 1188 324C1181 320 1174 314 1164 311C1154 309 1138 308 1128 308C1118 309 1112 312 1104 315Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-17.2s" d="M669 -20C666 -17 655 -7 648 -1C641 5 635 11 629 16C623 21 619 24 612 29C605 33 597 38 588 42C579 46 571 49 561 52C551 55 537 58 528 61C519 63 513 64 504 67C495 70 485 72 475 76C466 80 456 84 448 88C440 92 435 95 428 100C422 105 415 110 408 116C401 122 394 130 388 136C382 142 378 147 372 153C366 159 360 166 354 172C348 178 342 186 336 192C330 198 324 204 320 208C316 212 313 215 312 217M812 -20C817 -19 830 -15 840 -13C850 -11 862 -9 872 -8C882 -7 891 -6 900 -6C909 -7 914 -7 924 -8C934 -10 953 -15 960 -17C967 -19 966 -20 968 -20M1197 -20C1201 -18 1214 -12 1222 -8C1229 -4 1235 -0 1242 4C1248 8 1253 12 1260 17C1267 22 1276 29 1284 34C1292 38 1298 42 1308 44C1318 45 1334 45 1344 44C1354 43 1358 41 1368 39C1378 36 1394 31 1404 29C1414 27 1418 26 1428 26C1438 25 1454 25 1464 26C1474 26 1478 27 1488 29C1498 31 1514 35 1524 38C1534 41 1540 43 1548 46C1556 49 1564 53 1572 57C1580 60 1590 66 1596 69C1602 72 1606 75 1608 76M1608 738C1604 741 1592 754 1586 760C1580 766 1578 767 1572 773C1566 779 1557 789 1551 796C1545 803 1541 810 1536 817C1531 824 1528 830 1524 837C1520 844 1516 852 1512 859C1508 866 1505 873 1499 880C1493 887 1484 897 1476 903C1468 908 1461 910 1452 912C1443 915 1434 915 1424 916C1414 917 1401 916 1392 916C1383 916 1376 916 1368 916C1360 916 1354 915 1344 916C1334 917 1318 919 1308 922C1298 925 1291 930 1284 935C1277 940 1274 945 1269 952C1264 959 1258 968 1252 976C1247 984 1241 992 1236 998C1231 1004 1224 1010 1222 1012M312 923C316 926 327 935 334 940C340 945 345 948 351 952C358 956 365 961 372 966C379 971 388 976 396 981C404 986 412 991 420 996C428 1002 440 1009 444 1012M1128 279C1120 280 1112 282 1104 284C1096 287 1088 291 1080 295C1072 299 1064 304 1056 309C1048 313 1040 318 1032 321C1024 325 1018 328 1008 330C998 333 984 335 972 336C960 338 948 337 936 336C924 336 912 334 900 333C888 332 876 329 864 329C852 329 838 329 828 331C818 333 811 336 803 340C795 344 787 350 780 356C773 362 765 370 759 376C753 382 750 384 744 390C738 395 727 404 720 410C713 415 706 420 699 424C692 428 686 432 680 436C673 440 667 443 660 448C653 454 642 461 636 469C630 477 625 486 625 496C624 506 629 522 632 532C635 542 640 548 644 556C648 564 653 572 657 580C661 588 665 596 669 604C673 612 676 620 679 628C682 636 684 644 687 652C690 660 692 670 696 678C700 687 704 695 708 703C712 711 717 717 723 724C729 731 737 739 744 745C751 751 757 756 764 760C770 764 776 768 783 772C790 776 797 780 806 784C814 788 825 793 835 796C845 799 853 803 864 803C875 803 890 801 900 799C910 796 916 792 924 789C932 786 940 782 948 778C956 775 962 773 972 770C982 767 998 764 1008 762C1018 760 1022 760 1032 758C1042 756 1058 752 1068 750C1078 747 1084 745 1092 741C1100 737 1110 730 1116 725C1122 720 1124 718 1129 712C1134 706 1141 696 1146 688C1151 680 1156 672 1160 664C1164 656 1168 648 1172 640C1176 632 1180 624 1184 616C1188 608 1192 600 1197 592C1201 584 1205 576 1210 568C1214 560 1219 552 1223 544C1227 536 1231 528 1234 520C1237 512 1240 506 1242 496C1244 486 1247 470 1248 460C1249 450 1249 444 1249 436C1249 428 1249 422 1248 412C1246 402 1244 386 1241 376C1238 366 1236 360 1232 352C1229 344 1224 336 1219 328C1214 320 1206 312 1200 306C1194 300 1189 296 1181 292C1173 288 1161 283 1152 280C1143 278 1136 278 1128 279Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-16.1s" d="M1054 -20C1049 -19 1030 -14 1020 -11C1010 -8 1004 -5 996 -2C988 1 982 4 972 7C962 10 947 14 937 16C927 18 922 18 912 18C902 19 886 17 876 16C866 16 862 15 852 13C842 11 826 8 816 6C806 4 802 2 792 1C782 -1 768 -4 756 -5C744 -5 730 -4 720 -3C710 -1 704 2 696 6C688 10 680 15 672 21C664 26 656 32 648 38C640 43 633 48 624 52C615 56 604 61 594 64C584 67 573 70 564 72C555 74 550 75 540 77C530 79 514 83 504 86C494 88 488 90 480 93C472 96 464 100 456 104C448 108 439 114 432 120C425 125 419 130 413 136C407 142 402 147 396 153C390 159 386 165 380 172C374 179 365 189 360 196C355 202 353 204 348 210C343 217 337 224 331 232C325 240 317 251 314 256C311 261 312 259 312 260M1116 -20C1122 -19 1142 -14 1152 -11C1162 -8 1168 -5 1176 -1C1184 3 1193 8 1200 13C1207 18 1212 23 1218 28C1224 33 1230 40 1236 46C1242 52 1249 59 1255 64C1261 69 1265 73 1274 76C1283 79 1296 83 1308 83C1320 83 1334 80 1344 78C1354 76 1360 73 1368 71C1376 68 1382 66 1392 62C1402 59 1418 54 1428 52C1438 50 1442 49 1452 48C1462 48 1478 48 1488 49C1498 50 1502 50 1512 53C1522 55 1538 60 1548 63C1558 67 1564 69 1572 73C1580 77 1590 83 1596 86C1602 89 1606 92 1608 94M1608 686C1606 690 1600 702 1596 708C1592 714 1589 717 1584 724C1578 731 1567 742 1561 748C1555 754 1554 756 1548 762C1542 768 1534 777 1528 784C1522 791 1518 796 1512 804C1506 812 1497 824 1491 832C1485 840 1482 845 1476 851C1470 857 1464 863 1457 868C1449 873 1441 877 1432 880C1423 883 1415 884 1404 886C1393 887 1380 887 1368 887C1356 887 1344 886 1332 886C1320 886 1307 885 1296 886C1285 887 1274 889 1266 892C1258 895 1253 898 1248 904C1243 910 1239 919 1235 928C1231 937 1228 948 1224 956C1220 964 1217 971 1212 978C1207 985 1198 994 1192 1000C1185 1006 1176 1010 1173 1012M312 901C315 903 324 911 330 916C336 921 341 925 348 930C355 934 364 940 372 945C380 950 388 955 396 959C404 964 412 968 420 972C428 976 436 980 444 983C452 987 460 990 468 993C476 996 484 999 494 1000C504 1001 518 1002 528 1001C538 1001 544 998 552 996C560 994 566 991 576 988C586 985 602 980 612 978C622 976 626 975 636 975C646 974 662 975 672 976C682 976 687 978 696 980C705 982 715 985 724 988C733 991 742 996 750 1000C758 1004 768 1010 771 1012M1092 254C1082 257 1075 262 1068 266C1061 271 1054 276 1048 280C1041 284 1036 288 1029 292C1021 296 1012 301 1003 304C993 307 983 310 972 311C961 312 948 312 936 312C924 311 910 308 900 306C890 305 886 303 876 301C866 299 852 295 840 294C828 294 814 294 804 297C794 300 786 307 780 312C774 317 771 321 766 328C760 335 752 345 746 352C740 359 738 362 732 368C726 374 717 383 711 388C705 393 702 395 695 400C689 405 680 410 672 415C664 420 656 425 648 430C640 435 630 442 624 447C618 452 615 453 611 460C607 467 602 482 600 490C598 498 599 500 601 508C603 516 608 529 612 537C616 546 620 553 624 560C628 568 632 574 636 582C640 589 644 597 648 606C652 615 656 626 660 636C664 645 667 655 670 664C672 673 675 680 678 688C681 696 684 704 689 712C693 720 699 729 704 736C710 743 714 748 720 754C726 760 734 767 740 772C746 777 749 780 756 785C763 790 772 798 780 803C788 809 796 815 802 820C808 825 810 826 816 832C822 838 834 849 840 855C846 861 846 862 852 868C858 874 868 884 876 889C884 893 892 897 900 896C908 896 917 893 924 888C931 883 935 875 939 868C944 861 947 852 953 844C958 836 966 826 972 820C977 814 980 812 987 808C994 804 1002 800 1011 796C1021 792 1035 789 1044 787C1053 784 1059 784 1068 781C1077 779 1088 776 1096 772C1105 768 1110 766 1118 760C1125 754 1134 743 1140 736C1146 729 1148 724 1152 717C1156 710 1160 702 1164 695C1168 687 1172 678 1176 670C1180 663 1184 655 1188 647C1192 639 1196 632 1200 625C1204 618 1208 611 1212 604C1217 597 1223 588 1228 580C1233 572 1239 564 1244 556C1249 548 1253 540 1256 532C1260 524 1262 518 1263 508C1265 498 1266 484 1267 472C1267 460 1266 448 1266 436C1265 424 1263 410 1261 400C1260 390 1259 384 1256 376C1254 368 1251 358 1248 349C1245 340 1240 331 1236 323C1232 316 1229 311 1224 304C1218 297 1208 286 1202 280C1197 274 1194 272 1188 268C1182 263 1174 257 1164 254C1154 250 1140 246 1128 246C1116 246 1102 250 1092 254Z" stroke-width="1.7" opacity="0.8"/><path class="ct" style="animation-delay:-14.9s" d="M1608 110C1604 108 1592 99 1584 95C1576 90 1568 86 1560 83C1552 80 1546 77 1536 75C1526 72 1512 69 1500 67C1488 66 1476 66 1464 67C1452 68 1438 71 1428 73C1418 75 1412 78 1404 81C1396 83 1389 87 1380 90C1371 93 1362 97 1352 100C1342 103 1329 107 1320 109C1311 111 1305 112 1296 112C1287 113 1278 114 1268 112C1258 110 1244 105 1236 101C1228 97 1227 94 1221 88C1216 82 1208 71 1202 64C1197 57 1194 52 1188 46C1182 40 1175 33 1168 28C1162 23 1157 20 1148 16C1140 12 1125 8 1116 5C1107 3 1100 3 1092 3C1084 3 1078 2 1068 4C1058 6 1042 11 1032 14C1022 18 1016 21 1008 25C1000 28 992 33 984 36C976 39 970 41 960 43C950 45 936 47 924 47C912 47 898 45 888 44C878 43 874 42 864 40C854 38 839 35 828 33C817 31 810 29 800 28C790 27 779 25 768 25C757 25 744 26 734 28C724 30 716 34 708 37C700 41 692 47 684 51C676 55 670 60 662 64C655 68 645 73 637 76C629 79 620 81 612 84C604 86 598 86 588 88C578 90 564 92 552 94C540 96 528 98 518 100C508 102 500 105 492 108C484 110 476 114 468 118C460 122 451 128 444 133C437 138 432 142 426 148C420 154 413 161 408 167C403 173 399 177 394 184C389 191 382 200 376 208C370 216 365 224 360 230C355 237 352 242 348 248C344 254 339 261 335 268C330 275 325 285 322 292C318 299 314 309 312 313M1608 497C1606 502 1599 516 1596 526C1593 536 1590 545 1588 556C1587 567 1587 580 1587 592C1587 604 1589 616 1589 628C1589 640 1589 654 1587 664C1585 674 1582 680 1578 688C1574 696 1567 705 1562 712C1557 719 1553 723 1548 729C1543 735 1537 741 1531 748C1525 755 1517 763 1512 769C1507 775 1505 778 1499 784C1494 790 1484 801 1478 808C1473 815 1470 818 1464 823C1458 829 1448 838 1440 843C1432 848 1424 851 1416 854C1408 857 1402 858 1392 859C1382 860 1368 861 1356 861C1344 861 1330 859 1320 858C1310 857 1306 857 1296 856C1286 854 1272 852 1260 851C1248 850 1236 847 1224 847C1212 848 1195 847 1188 852C1181 858 1182 869 1182 880C1181 891 1186 904 1186 916C1186 928 1185 942 1182 952C1178 962 1172 970 1166 976C1161 982 1159 984 1150 988C1142 992 1126 997 1116 1000C1106 1002 1102 1002 1092 1002C1082 1002 1066 1002 1056 1001C1046 1001 1041 1000 1032 998C1023 996 1008 994 1001 988C994 982 990 973 989 964C988 955 993 943 996 933C999 923 1002 913 1005 904C1007 895 1009 888 1013 880C1016 872 1021 863 1026 856C1031 849 1037 844 1044 840C1051 836 1058 832 1068 830C1078 827 1094 825 1104 824C1114 822 1120 824 1128 820C1136 816 1147 807 1152 799C1157 791 1157 781 1159 772C1161 763 1163 757 1166 748C1168 739 1172 726 1176 716C1180 706 1183 697 1187 688C1190 679 1194 672 1198 664C1202 656 1206 647 1211 640C1215 633 1220 625 1224 619C1228 613 1231 609 1236 603C1241 596 1248 588 1254 580C1260 572 1266 564 1271 556C1276 548 1279 540 1282 532C1284 524 1285 518 1285 508C1286 498 1285 482 1284 472C1284 462 1283 458 1282 448C1281 438 1279 423 1277 412C1275 401 1274 394 1272 384C1270 374 1266 361 1263 352C1260 343 1258 336 1254 328C1251 320 1247 312 1243 304C1238 296 1233 288 1228 280C1223 272 1217 264 1212 258C1207 252 1206 250 1200 244C1194 238 1184 228 1176 222C1168 216 1160 212 1152 208C1144 205 1138 202 1128 201C1118 200 1102 200 1092 201C1082 203 1076 206 1068 211C1060 216 1051 225 1043 232C1035 239 1027 248 1020 254C1013 260 1008 264 1000 268C992 272 981 277 972 279C963 281 956 282 948 282C940 282 934 282 924 280C914 278 898 273 888 269C878 266 872 263 864 260C856 256 848 252 840 249C832 246 826 242 816 241C806 240 789 239 780 241C771 244 768 250 763 256C758 262 755 272 751 280C747 288 745 296 742 304C738 312 735 320 730 328C726 336 720 345 715 352C709 359 702 366 696 372C690 378 683 383 677 388C671 393 666 396 660 400C653 404 644 409 636 414C628 420 619 425 612 430C605 436 598 441 593 448C587 455 582 462 580 472C578 482 579 498 581 508C583 518 587 524 590 532C594 540 599 548 603 556C608 564 613 572 617 580C621 588 626 596 629 604C633 612 636 620 640 628C643 636 645 643 648 653C651 663 655 678 659 688C662 698 664 704 668 712C671 720 675 728 680 736C684 744 691 753 696 759C701 766 702 767 708 773C714 779 725 790 731 796C737 802 738 803 744 809C750 815 759 825 765 832C771 839 776 846 780 854C784 862 788 872 791 880C793 888 794 896 794 904C794 912 794 922 790 928C786 934 778 940 768 943C758 945 744 944 732 944C720 944 708 942 696 942C684 941 672 941 660 941C648 941 636 941 624 943C612 944 598 947 588 949C578 951 574 952 564 955C554 957 538 962 528 964C518 966 514 967 504 967C494 967 478 966 468 965C458 963 452 961 444 959C436 956 428 953 420 950C412 947 404 943 396 939C388 935 380 930 372 925C364 920 355 914 348 909C341 903 334 897 328 892C322 887 315 879 312 877" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-13.8s" d="M1608 127C1605 125 1595 117 1588 112C1581 107 1574 104 1566 100C1557 96 1545 92 1536 89C1527 86 1522 85 1512 84C1502 83 1488 81 1476 82C1464 83 1450 86 1440 88C1430 90 1424 92 1416 95C1408 98 1400 101 1392 104C1384 107 1377 110 1368 113C1359 117 1350 120 1340 124C1330 128 1317 132 1308 134C1299 137 1292 139 1284 141C1276 143 1268 145 1259 148C1249 151 1235 154 1227 160C1220 166 1214 174 1213 184C1212 194 1217 210 1220 220C1223 230 1227 236 1231 244C1234 252 1239 260 1242 268C1246 276 1250 284 1254 292C1258 300 1261 308 1264 316C1267 324 1270 330 1273 340C1276 350 1280 366 1283 376C1285 386 1286 390 1288 400C1290 410 1292 426 1294 436C1296 446 1297 450 1298 460C1300 470 1303 484 1304 496C1305 508 1307 521 1305 532C1304 543 1300 551 1296 559C1292 567 1287 573 1281 580C1275 587 1266 597 1260 603C1254 609 1253 611 1248 617C1243 623 1236 632 1231 640C1225 648 1221 656 1216 664C1212 672 1209 680 1206 688C1203 696 1200 702 1198 712C1196 722 1193 737 1194 748C1194 759 1196 768 1200 776C1204 784 1209 790 1215 796C1221 802 1228 807 1236 811C1244 815 1250 818 1260 821C1270 825 1286 829 1296 831C1306 834 1310 835 1320 836C1330 837 1344 839 1356 838C1368 838 1382 837 1392 835C1402 833 1408 831 1416 827C1424 824 1433 819 1440 813C1447 808 1454 802 1460 796C1466 790 1470 786 1476 780C1482 774 1488 767 1494 760C1500 753 1507 744 1512 738C1517 732 1519 730 1524 724C1529 717 1537 708 1542 700C1547 692 1552 684 1555 676C1559 668 1561 662 1562 652C1564 642 1564 628 1565 616C1565 604 1565 591 1566 580C1567 569 1569 559 1572 549C1575 539 1579 529 1582 520C1586 511 1590 504 1594 496C1598 488 1605 476 1607 472C1610 468 1608 471 1608 471M312 376C313 372 316 360 319 352C322 344 325 336 328 328C332 320 336 312 340 304C345 296 349 288 354 280C359 272 364 264 369 256C374 248 380 240 384 233C388 226 392 221 396 215C400 209 404 203 409 196C414 189 422 179 428 172C434 165 437 162 444 156C451 150 460 143 468 138C476 133 484 130 492 126C500 123 506 121 516 119C526 117 542 114 552 113C562 112 566 112 576 111C586 111 600 110 612 110C624 109 637 109 648 108C659 106 670 103 679 100C688 97 695 92 702 88C708 84 713 80 720 76C728 72 735 67 745 64C755 61 768 59 780 58C792 58 806 60 816 61C826 62 830 64 840 66C850 68 866 73 876 76C886 78 892 81 900 83C908 86 915 88 924 91C933 94 943 96 952 100C961 104 973 106 978 112C984 118 985 128 985 136C985 144 983 150 981 160C978 170 975 185 972 194C969 203 966 208 960 213C954 218 945 223 936 224C927 225 918 223 908 220C899 217 888 212 879 208C870 204 861 200 852 196C844 192 836 189 828 187C820 184 814 182 804 179C794 177 780 173 768 174C756 175 741 179 733 184C725 189 723 198 720 206C717 214 717 222 716 232C715 242 716 256 715 268C714 280 712 294 710 304C708 314 705 320 701 328C697 336 691 346 686 352C681 358 678 361 672 366C666 372 656 379 648 385C640 391 632 396 624 400C617 404 611 408 605 412C599 416 594 418 588 424C582 430 572 440 567 448C562 456 559 462 558 472C557 482 560 498 562 508C565 518 569 524 573 532C577 540 582 548 587 556C591 564 596 571 600 579C604 587 608 593 612 602C616 610 620 620 624 628C627 636 629 644 632 652C634 660 636 666 638 676C641 686 645 701 648 711C651 721 654 728 658 736C661 744 666 753 670 760C674 767 680 775 684 781C688 787 691 790 696 796C701 803 709 812 714 820C719 828 725 836 728 844C731 852 733 860 732 868C731 876 726 885 720 890C714 896 704 899 696 902C688 905 682 905 672 907C662 909 647 910 636 912C625 913 616 914 606 916C596 918 585 920 576 922C567 924 562 926 552 928C542 930 528 935 516 937C504 939 490 940 482 940C474 940 476 941 468 940C460 938 442 935 432 933C422 930 416 927 408 924C400 920 392 916 384 912C376 907 367 902 360 896C353 891 346 885 340 880C334 875 329 870 324 865C319 860 314 854 312 852M1056 51C1051 54 1045 58 1039 64C1034 70 1022 80 1022 88C1021 96 1028 107 1036 112C1043 117 1057 118 1068 120C1079 122 1092 124 1104 123C1116 123 1132 122 1140 116C1148 110 1151 97 1151 88C1151 79 1148 71 1140 63C1132 56 1116 46 1104 43C1092 40 1076 45 1068 46C1060 48 1061 48 1056 51Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-12.6s" d="M1608 145C1604 142 1592 130 1584 125C1576 119 1569 116 1561 112C1553 108 1544 105 1536 103C1528 100 1522 99 1512 98C1502 97 1486 96 1476 97C1466 97 1462 98 1452 100C1442 103 1426 108 1416 111C1406 114 1400 117 1392 120C1384 124 1376 127 1368 130C1360 134 1352 137 1344 141C1336 144 1328 147 1320 151C1312 155 1304 158 1296 162C1288 167 1278 173 1272 178C1266 184 1261 187 1257 196C1254 205 1252 221 1253 232C1253 243 1257 252 1260 262C1263 272 1267 283 1270 292C1273 301 1275 308 1278 316C1281 324 1283 330 1285 340C1288 350 1292 366 1294 376C1297 386 1297 390 1300 400C1302 410 1305 426 1307 436C1309 446 1311 451 1313 460C1315 469 1318 478 1320 488C1322 498 1326 509 1327 520C1328 531 1328 546 1325 556C1323 566 1316 574 1311 580C1306 586 1302 589 1296 595C1290 601 1280 610 1274 616C1268 622 1265 624 1260 630C1255 636 1248 644 1243 652C1238 660 1233 668 1230 676C1226 684 1223 690 1221 700C1219 710 1217 726 1217 736C1218 746 1220 752 1224 760C1229 768 1237 778 1244 784C1250 790 1254 792 1262 796C1269 800 1281 805 1290 808C1300 811 1309 814 1320 815C1331 817 1344 818 1356 818C1368 818 1382 815 1392 813C1402 810 1408 808 1416 803C1424 799 1433 792 1440 787C1447 782 1450 778 1456 772C1462 766 1471 757 1476 751C1481 745 1483 742 1488 736C1493 730 1501 720 1506 712C1512 704 1517 696 1521 688C1525 680 1529 672 1532 664C1534 656 1536 650 1537 640C1539 630 1539 616 1540 604C1542 592 1544 578 1547 568C1549 558 1552 552 1555 544C1558 536 1562 528 1566 520C1571 512 1575 504 1580 496C1584 488 1589 480 1594 472C1599 464 1606 452 1608 448M312 496C313 492 315 482 316 472C318 462 319 446 320 436C322 426 322 421 324 411C326 401 329 386 332 376C335 366 338 360 341 352C344 344 348 336 353 328C357 320 362 312 366 304C371 296 376 288 381 280C386 272 391 264 395 256C400 248 404 242 408 235C412 228 416 222 420 216C424 209 428 203 434 196C439 189 449 178 455 172C461 166 463 164 470 160C476 156 482 151 492 147C502 143 518 138 528 136C538 134 542 134 552 133C562 133 578 134 588 135C598 136 604 137 612 139C620 141 628 143 636 148C644 153 654 161 660 169C666 177 669 187 672 196C675 205 676 210 678 220C680 230 682 246 684 256C685 266 685 272 685 280C685 288 685 296 682 304C680 312 676 323 672 331C668 339 663 346 657 352C651 358 643 364 636 370C629 375 620 381 612 386C604 391 596 396 589 400C583 404 579 407 572 412C566 417 557 425 552 432C547 439 542 446 540 454C538 463 537 475 538 484C539 493 541 500 545 508C548 516 552 524 556 532C561 540 566 548 571 556C576 564 581 572 586 580C590 588 595 596 598 604C602 612 606 620 609 628C612 636 614 643 617 652C619 661 622 672 624 682C626 692 629 703 631 712C633 721 634 727 637 736C640 745 644 757 648 766C652 776 656 784 660 792C664 801 669 810 672 819C675 827 678 836 676 844C674 852 667 862 660 867C653 873 644 875 636 878C628 881 621 882 612 885C603 887 594 889 584 892C574 895 561 898 552 901C543 903 538 905 528 907C518 909 504 913 492 914C480 915 468 916 456 915C444 914 430 910 420 907C410 904 404 901 396 897C388 893 379 888 372 883C365 878 358 873 352 868C346 863 342 859 336 853C330 847 320 836 316 832C312 828 313 828 312 827" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-11.5s" d="M1608 165C1605 162 1599 153 1593 148C1587 143 1579 137 1572 132C1565 128 1557 124 1548 120C1539 117 1526 114 1516 112C1506 110 1497 110 1488 110C1479 110 1474 111 1464 112C1454 114 1438 119 1428 122C1418 125 1412 127 1404 131C1396 134 1388 138 1380 141C1372 145 1364 148 1356 152C1348 156 1340 160 1332 165C1324 169 1315 174 1308 180C1301 185 1295 189 1290 196C1285 203 1280 210 1278 220C1275 230 1275 244 1276 256C1278 268 1282 280 1284 290C1286 300 1289 308 1291 316C1293 324 1295 330 1297 340C1300 350 1304 366 1306 376C1308 386 1309 390 1311 400C1314 410 1317 426 1320 436C1322 446 1324 452 1327 460C1329 468 1332 476 1335 484C1338 492 1341 498 1344 508C1347 518 1354 532 1354 544C1354 556 1348 572 1344 580C1341 588 1338 588 1332 593C1326 598 1315 606 1308 612C1301 618 1294 623 1288 628C1282 633 1277 638 1272 644C1267 650 1261 657 1256 664C1252 671 1247 678 1244 688C1242 698 1238 713 1239 724C1240 735 1244 744 1248 752C1252 760 1260 767 1266 772C1272 777 1276 780 1285 784C1294 788 1310 793 1320 796C1330 798 1335 798 1344 798C1353 798 1365 798 1375 796C1385 794 1395 790 1404 786C1413 782 1421 776 1427 772C1433 768 1435 766 1441 760C1447 754 1457 743 1463 736C1469 729 1472 724 1476 718C1480 711 1484 706 1488 698C1492 690 1497 680 1500 671C1503 661 1505 651 1507 640C1509 629 1509 614 1511 604C1513 594 1514 588 1517 580C1520 572 1524 564 1528 556C1532 548 1537 540 1542 532C1547 524 1552 516 1557 508C1562 500 1568 492 1572 485C1576 478 1580 473 1584 466C1588 460 1592 453 1596 446C1600 440 1606 429 1608 426M312 545C314 541 319 528 322 520C325 512 327 506 329 496C332 486 334 473 336 463C338 453 338 446 340 436C342 426 345 410 348 400C350 390 352 384 355 376C359 368 362 360 366 352C370 344 375 336 380 328C384 320 390 312 394 304C399 296 404 288 408 281C412 274 416 267 420 260C424 253 428 245 432 238C436 231 439 226 444 218C449 211 455 203 461 196C467 189 473 184 480 179C487 174 496 168 504 165C512 162 518 159 528 158C538 157 554 156 564 157C574 158 580 159 588 162C596 165 605 169 612 175C619 180 627 188 632 196C638 204 641 212 645 220C648 228 650 234 652 244C655 254 658 268 658 280C658 292 655 306 652 316C648 326 642 334 637 340C632 346 630 348 624 353C618 358 608 365 600 370C592 376 584 380 576 385C568 390 560 396 554 400C548 404 545 406 540 412C534 418 526 428 522 436C518 444 516 452 516 460C515 468 516 476 518 484C520 492 524 502 528 510C532 518 536 524 540 532C545 540 551 548 556 556C561 564 566 572 571 580C576 588 580 596 584 604C588 612 592 620 595 628C598 636 600 642 602 652C605 662 608 678 610 688C612 698 612 702 614 712C615 722 618 738 619 748C621 758 622 763 624 773C626 783 629 798 629 808C628 818 627 825 623 832C618 839 608 847 600 852C592 857 584 860 576 863C568 866 560 869 552 872C544 875 537 877 527 880C517 883 504 887 492 888C480 890 468 891 456 891C444 890 430 887 420 884C410 881 404 878 396 874C388 870 379 865 372 860C365 855 358 849 352 844C346 839 342 835 336 829C330 823 321 812 317 808C313 804 313 804 312 803" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-10.3s" d="M1608 189C1606 186 1602 177 1596 170C1590 163 1580 154 1573 148C1565 142 1560 140 1552 136C1544 132 1533 129 1524 127C1515 125 1508 124 1500 124C1492 123 1486 123 1476 124C1466 126 1450 129 1440 132C1430 134 1424 137 1416 140C1408 143 1400 147 1392 150C1384 154 1376 158 1368 162C1360 167 1352 171 1344 176C1336 181 1326 189 1320 194C1314 199 1311 201 1307 208C1303 215 1298 224 1296 234C1294 244 1294 258 1295 268C1295 278 1296 282 1298 292C1300 302 1304 318 1306 328C1308 338 1309 342 1312 352C1314 362 1317 378 1320 388C1322 398 1323 404 1325 412C1327 420 1329 427 1332 436C1335 445 1340 459 1344 468C1348 478 1352 486 1356 494C1360 501 1364 508 1368 515C1372 523 1376 528 1380 537C1384 545 1390 560 1392 567C1394 574 1395 574 1391 580C1387 586 1376 596 1368 602C1360 608 1351 612 1344 616C1337 620 1330 624 1323 628C1317 632 1312 635 1305 640C1299 645 1290 654 1284 660C1278 666 1276 667 1272 676C1268 685 1262 701 1262 712C1262 723 1268 737 1272 745C1276 753 1281 755 1287 760C1294 765 1301 769 1311 772C1320 775 1332 778 1344 778C1356 779 1370 776 1380 774C1390 771 1397 767 1404 763C1411 759 1418 753 1424 748C1430 743 1435 736 1440 730C1445 724 1449 719 1453 712C1457 705 1461 698 1464 688C1467 678 1470 664 1471 652C1472 640 1468 627 1469 616C1469 605 1473 593 1476 585C1479 577 1483 575 1489 568C1494 561 1504 551 1510 544C1516 537 1519 535 1524 529C1529 523 1535 515 1540 508C1546 501 1553 491 1558 484C1563 477 1568 470 1572 464C1576 458 1580 452 1584 445C1588 438 1592 431 1596 424C1600 417 1606 405 1608 401M312 576C314 572 320 561 324 553C328 545 332 536 336 527C340 518 345 506 348 497C351 488 353 480 356 472C358 464 359 458 362 448C364 438 368 422 371 412C374 402 376 396 380 388C383 380 387 372 391 364C396 356 401 348 405 340C410 332 415 324 420 316C424 308 428 301 432 293C436 286 440 277 444 270C448 262 452 254 456 247C460 240 463 234 468 228C473 221 479 214 485 208C491 202 496 197 504 193C512 189 524 186 533 184C541 182 546 182 555 184C564 186 579 192 586 196C594 200 595 202 600 208C605 214 612 224 617 232C621 240 624 246 626 256C628 266 630 282 629 292C628 302 626 308 622 316C617 324 608 334 602 340C597 346 594 348 587 352C581 356 572 362 564 366C556 371 548 375 540 381C532 386 522 394 516 399C510 404 508 406 504 412C500 418 494 427 492 437C490 447 490 461 492 470C494 480 497 488 501 496C505 504 511 513 515 520C520 527 524 532 528 538C532 544 536 549 540 556C545 563 552 572 557 580C562 588 566 596 570 604C574 612 578 620 581 628C584 636 586 642 589 652C591 662 593 676 595 688C596 700 597 712 597 724C598 736 598 748 598 760C597 772 595 786 592 796C589 806 583 814 578 820C573 826 570 828 564 832C557 836 549 841 540 845C531 849 521 853 511 856C501 859 491 862 480 864C469 865 456 866 444 865C432 863 418 859 408 856C398 853 391 848 384 844C378 840 373 837 367 832C361 827 355 822 348 816C341 810 334 802 328 796C322 790 315 781 312 778" stroke-width="1.7" opacity="0.8"/><path class="ct" style="animation-delay:-9.2s" d="M1608 223C1606 218 1601 204 1597 196C1593 188 1589 182 1584 176C1579 170 1573 165 1567 160C1560 155 1556 152 1547 148C1538 144 1524 140 1512 138C1500 136 1488 136 1476 138C1464 139 1450 143 1440 145C1430 148 1424 151 1416 154C1408 158 1400 161 1392 165C1384 169 1376 173 1368 178C1360 183 1350 190 1344 195C1338 200 1335 202 1331 208C1326 214 1319 222 1316 232C1312 242 1310 256 1310 268C1310 280 1312 292 1314 304C1315 316 1318 328 1320 338C1322 348 1323 355 1325 364C1327 373 1329 383 1332 393C1335 403 1338 415 1341 424C1344 433 1346 440 1349 448C1353 456 1357 464 1361 472C1366 480 1371 489 1377 496C1382 503 1386 509 1392 515C1398 521 1404 527 1412 532C1419 537 1427 542 1436 544C1445 546 1455 546 1464 544C1473 543 1481 538 1488 534C1495 530 1501 525 1507 520C1513 515 1518 511 1524 505C1530 499 1537 491 1543 484C1549 477 1555 468 1560 462C1565 455 1568 450 1572 444C1576 437 1580 431 1584 424C1588 416 1592 409 1596 400C1600 391 1606 373 1608 368M312 604C314 600 321 588 325 580C329 572 334 564 339 556C343 548 348 540 352 532C357 524 361 516 365 508C370 500 374 492 378 484C383 476 387 468 392 460C396 452 402 443 406 436C411 429 415 423 420 419C425 415 430 409 434 412C439 415 442 428 445 436C449 444 452 454 456 462C460 470 464 476 469 484C474 492 480 500 486 508C492 516 499 524 504 530C509 537 511 539 516 545C521 552 528 560 533 568C539 576 545 584 550 592C555 600 559 608 562 616C566 624 569 632 572 640C574 648 576 654 577 664C579 674 580 688 580 700C580 712 579 726 578 736C577 746 575 752 573 760C570 768 568 776 563 784C557 792 548 802 542 808C535 814 531 816 523 820C515 824 503 829 494 832C485 835 478 837 468 838C458 839 442 839 432 837C422 836 416 834 408 831C400 828 392 824 384 819C376 815 368 809 360 803C352 797 345 790 339 784C333 778 328 773 324 768C320 763 314 755 312 753M516 228C507 231 503 237 497 244C492 251 486 260 482 268C478 276 475 284 472 292C469 300 466 307 464 316C461 325 457 336 456 346C455 356 450 373 456 376C462 379 482 368 492 365C502 361 508 359 516 355C524 352 532 349 540 345C548 341 557 336 564 331C571 327 576 323 581 316C586 309 592 302 593 292C594 282 592 265 589 256C586 247 582 243 576 237C570 231 562 224 552 222C542 221 525 224 516 228ZM1368 638C1360 640 1352 642 1344 645C1336 649 1327 653 1320 658C1313 664 1306 669 1301 676C1296 683 1290 691 1290 700C1289 709 1292 723 1296 731C1300 739 1308 744 1316 748C1324 752 1333 755 1344 755C1355 755 1370 752 1380 749C1390 746 1395 741 1401 736C1407 731 1412 727 1416 720C1420 714 1426 707 1428 698C1430 689 1432 673 1430 664C1428 655 1422 649 1416 644C1410 639 1400 637 1392 636C1384 635 1376 636 1368 638Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-8.0s" d="M312 636C314 632 320 618 324 610C328 602 332 595 336 588C340 581 344 575 348 568C353 561 359 552 365 544C371 536 378 526 384 520C389 514 388 512 396 508C404 504 422 497 432 497C442 497 448 504 456 509C464 514 473 523 480 529C487 534 490 538 496 544C502 550 511 560 516 566C521 573 524 576 528 582C532 588 538 596 542 604C547 612 550 618 554 628C557 638 561 654 563 664C565 674 565 680 565 688C565 696 565 702 563 712C561 722 556 738 552 748C549 758 544 763 540 769C536 775 532 779 526 784C520 789 512 794 504 798C496 802 490 806 480 808C470 810 455 813 444 813C433 813 424 811 414 808C404 805 393 800 385 796C377 792 373 789 367 784C360 779 354 775 348 769C342 763 335 755 329 748C323 741 316 728 313 724C310 720 312 722 312 721M1440 159C1434 161 1424 165 1416 168C1408 172 1400 176 1392 180C1384 185 1375 191 1368 195C1361 200 1358 202 1353 208C1347 214 1339 224 1335 232C1330 240 1328 246 1326 256C1325 266 1324 280 1325 292C1326 304 1328 318 1330 328C1331 338 1332 342 1334 352C1336 362 1339 378 1342 388C1344 398 1346 404 1349 412C1351 420 1354 428 1358 436C1361 444 1365 452 1370 460C1375 468 1381 477 1387 484C1393 491 1397 495 1404 500C1411 506 1418 512 1428 515C1438 518 1453 520 1464 519C1475 518 1486 512 1494 508C1502 504 1505 502 1512 496C1519 490 1530 479 1536 473C1542 467 1543 464 1548 458C1553 452 1559 444 1564 436C1569 428 1573 420 1578 412C1582 404 1586 396 1589 388C1592 380 1594 374 1597 364C1599 354 1602 340 1604 328C1605 316 1605 304 1605 292C1605 280 1604 267 1602 256C1601 245 1599 237 1596 228C1593 218 1588 207 1584 200C1580 193 1578 189 1572 183C1566 177 1556 169 1548 164C1540 159 1534 157 1524 154C1514 152 1500 150 1488 150C1476 150 1460 154 1452 156C1444 157 1446 157 1440 159ZM1356 685C1349 685 1336 695 1336 700C1336 705 1349 716 1356 716C1363 716 1376 705 1376 700C1376 695 1363 685 1356 685Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-6.9s" d="M1452 169C1444 171 1436 174 1428 178C1420 181 1412 184 1404 189C1396 194 1387 199 1380 205C1373 210 1368 213 1363 220C1357 227 1351 236 1347 244C1343 252 1341 258 1340 268C1339 278 1338 292 1339 304C1339 316 1342 330 1343 340C1345 350 1345 354 1348 364C1350 374 1353 388 1356 398C1359 408 1362 416 1365 424C1369 432 1373 441 1378 448C1382 455 1387 461 1392 467C1397 473 1404 479 1411 484C1418 489 1425 493 1434 496C1443 499 1455 500 1464 500C1473 499 1480 496 1488 493C1496 489 1505 483 1512 478C1519 472 1525 466 1531 460C1537 454 1543 445 1548 439C1553 432 1556 427 1560 420C1564 413 1568 407 1572 397C1576 388 1581 375 1584 365C1587 356 1588 350 1590 340C1591 330 1592 316 1593 304C1593 292 1592 280 1591 268C1589 256 1587 244 1584 234C1581 224 1576 215 1572 208C1568 201 1566 198 1560 192C1554 186 1544 179 1536 174C1528 170 1522 168 1512 166C1502 164 1486 164 1476 165C1466 165 1460 167 1452 169ZM420 528C414 530 403 534 396 539C389 544 384 550 378 556C372 562 365 571 360 578C355 585 352 590 348 596C344 603 340 609 336 618C332 626 327 638 324 648C321 658 320 667 320 676C320 685 321 695 324 704C327 713 331 721 336 728C341 736 346 742 352 748C358 754 365 759 372 764C379 770 388 775 396 778C404 782 410 784 420 786C430 787 446 788 456 787C466 786 472 784 480 781C488 778 496 774 504 769C512 763 520 755 526 748C532 741 537 732 540 724C543 716 546 710 547 700C548 690 549 676 548 664C547 652 543 640 540 630C537 620 532 612 528 605C524 598 521 594 516 588C511 582 505 574 499 568C493 562 487 556 480 551C473 546 464 539 456 535C448 531 438 529 432 528C426 527 426 527 420 528Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-5.8s" d="M1452 184C1446 186 1436 189 1428 192C1420 196 1411 201 1404 205C1397 210 1391 214 1385 220C1379 226 1373 232 1368 239C1363 247 1359 257 1356 266C1353 274 1352 282 1352 292C1352 302 1353 318 1354 328C1354 338 1355 342 1357 352C1359 362 1362 378 1365 388C1368 398 1370 404 1374 412C1377 420 1381 428 1386 436C1391 444 1398 453 1404 459C1410 465 1414 468 1422 472C1430 476 1441 481 1452 482C1463 482 1478 479 1488 475C1498 472 1506 465 1512 460C1518 455 1519 454 1525 448C1530 442 1538 432 1544 424C1549 416 1554 408 1558 400C1562 392 1565 384 1568 376C1571 368 1573 362 1574 352C1576 342 1579 328 1579 316C1580 304 1580 292 1579 280C1577 268 1575 254 1572 244C1569 234 1566 227 1562 220C1558 213 1554 208 1548 202C1542 196 1532 189 1524 186C1516 182 1510 180 1500 179C1490 179 1472 180 1464 181C1456 182 1458 182 1452 184ZM420 553C412 555 403 560 396 565C389 569 386 573 380 580C374 587 366 596 361 604C356 612 352 620 348 628C345 636 342 642 340 652C338 662 338 678 339 688C340 698 343 704 348 712C353 720 362 730 368 736C374 742 377 744 384 748C391 752 400 757 410 760C420 763 434 764 444 764C454 764 460 762 468 760C476 757 485 754 493 748C501 742 510 733 516 725C522 717 525 709 528 701C531 693 532 686 532 676C532 666 531 650 528 640C526 630 522 623 518 616C514 609 509 602 504 596C499 590 495 585 489 580C483 575 476 568 468 564C460 559 452 555 444 554C436 552 428 552 420 553Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-4.6s" d="M1476 195C1468 195 1460 197 1452 199C1444 202 1436 205 1428 209C1420 213 1411 218 1404 224C1397 230 1390 237 1384 244C1379 251 1375 260 1372 268C1369 276 1367 282 1366 292C1365 302 1366 318 1366 328C1367 338 1367 342 1369 352C1371 362 1375 378 1378 388C1381 398 1383 404 1388 412C1392 420 1398 430 1403 436C1408 442 1410 445 1416 449C1422 453 1430 460 1440 462C1450 464 1466 464 1476 462C1486 461 1493 455 1500 451C1507 447 1512 442 1518 436C1524 430 1531 421 1536 413C1541 406 1544 399 1548 391C1552 383 1556 373 1558 364C1561 355 1562 350 1563 340C1565 330 1566 316 1566 304C1566 292 1564 278 1562 268C1561 258 1559 252 1556 244C1552 236 1547 226 1541 220C1536 214 1531 209 1524 205C1517 201 1508 198 1500 196C1492 194 1484 194 1476 195ZM420 577C410 579 402 586 396 590C390 595 387 598 383 604C378 610 371 620 367 628C363 636 360 642 359 652C358 662 358 678 360 688C362 698 368 704 372 710C376 716 380 720 386 724C393 728 399 733 409 736C419 739 434 741 444 740C454 740 460 738 468 735C476 731 486 725 492 719C498 713 503 709 506 700C510 691 515 676 515 664C515 652 510 638 506 628C502 618 497 612 492 606C487 600 483 597 477 592C471 587 466 582 456 579C446 577 430 575 420 577Z" stroke-width="1.7" opacity="0.8"/><path class="ct" style="animation-delay:-3.4s" d="M1452 217C1444 219 1436 223 1428 228C1420 232 1413 238 1407 244C1401 250 1396 256 1392 264C1388 272 1384 283 1382 292C1380 301 1380 308 1380 316C1379 324 1379 330 1381 340C1382 350 1385 366 1388 376C1391 386 1393 392 1397 400C1401 408 1408 418 1413 424C1418 430 1419 434 1428 437C1437 441 1453 447 1464 447C1475 447 1486 440 1494 436C1502 432 1506 427 1512 421C1518 415 1523 408 1528 400C1533 392 1536 385 1540 376C1543 367 1546 356 1548 346C1550 336 1551 327 1551 316C1551 305 1550 290 1548 280C1547 270 1545 264 1542 256C1538 248 1532 238 1527 232C1522 226 1520 223 1512 220C1503 217 1486 213 1476 213C1466 212 1460 214 1452 217ZM420 603C415 605 407 610 401 616C395 622 389 632 385 640C382 648 380 656 381 664C381 672 383 681 387 688C392 695 401 703 408 708C415 712 424 714 432 715C440 715 448 715 456 712C464 708 474 702 480 695C486 688 490 676 492 669C494 661 494 659 492 651C490 644 486 632 480 624C474 616 464 608 456 604C448 600 438 600 432 600C426 600 425 600 420 603Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-2.3s" d="M1440 243C1431 247 1428 250 1422 256C1416 262 1409 272 1404 280C1400 288 1399 294 1397 304C1396 314 1395 328 1396 340C1397 352 1400 366 1404 376C1407 386 1411 394 1415 400C1419 406 1422 410 1428 414C1434 419 1444 425 1452 426C1460 428 1470 427 1478 424C1486 421 1493 416 1500 410C1507 404 1512 396 1517 388C1521 380 1525 374 1528 364C1530 354 1534 340 1534 328C1535 316 1534 302 1532 292C1531 282 1528 274 1524 266C1520 258 1515 249 1507 244C1499 239 1487 234 1476 234C1465 233 1449 239 1440 243ZM432 639C426 639 420 646 420 652C420 658 426 674 432 674C438 674 455 658 455 652C455 646 438 639 432 639Z" stroke-width="1" opacity="0.55"/><path class="ct" style="animation-delay:-1.1s" d="M1452 265C1443 267 1437 273 1432 280C1426 287 1421 296 1419 304C1416 312 1415 320 1415 328C1414 336 1414 343 1416 352C1419 361 1423 374 1428 382C1433 390 1441 397 1449 400C1457 403 1469 402 1476 400C1483 398 1487 394 1492 388C1497 382 1504 372 1507 364C1511 356 1513 350 1514 340C1515 330 1514 314 1513 304C1511 294 1507 286 1503 280C1499 274 1496 268 1488 265C1480 263 1461 262 1452 265Z" stroke-width="1" opacity="0.55"/></g><rect x="500" width="924" height="1000" fill="url(#mid)"/><path d="M1420 960C1360 905 1352 840 1366 770C1380 700 1352 640 1362 560C1370 500 1376 450 1410 418C1446 384 1424 352 1476 322" fill="none" stroke="#e0b768" stroke-width="2" stroke-linecap="round" stroke-dasharray=".1 9" opacity=".75"/><ellipse cx="410" cy="115" rx="150" ry="78" fill="url(#pk)"/><ellipse cx="1510" cy="115" rx="150" ry="78" fill="url(#pk)"/><ellipse cx="385" cy="495" rx="110" ry="46" fill="url(#pk)"/><ellipse cx="1482" cy="495" rx="150" ry="46" fill="url(#pk)"/><ellipse cx="410" cy="880" rx="150" ry="78" fill="url(#pk)"/><ellipse cx="1494" cy="880" rx="165" ry="78" fill="url(#pk)"/><path class="wk" pathLength="1000" d="M1420 960C1360 905 1352 840 1366 770C1380 700 1352 640 1362 560C1370 500 1376 450 1410 418C1446 384 1424 352 1476 322" fill="none" stroke="#ffe9b8" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="7 1193"/><circle class="br" cx="1476" cy="322" r="30" fill="url(#dt)"/><circle cx="1476" cy="322" r="3.4" fill="#fff1cf"/><circle cx="430" cy="668" r="16" fill="url(#dt)" opacity=".6"/><circle cx="430" cy="668" r="2.2" fill="#f0d9a4"/><rect class="ba" opacity="1" style="animation-delay:-139s" x="346" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="1" style="animation-delay:-138.3s" font-size="17" x="346" y="112">Quiet mind,</text><text class="ln" opacity="1" style="animation-delay:-137.65s" font-size="17" x="346" y="136.14">loud results.</text><rect class="ba" opacity="0" style="animation-delay:-94s" x="346" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-93.3s" font-size="17" x="346" y="112">Begin.</text><text class="ln" opacity="0" style="animation-delay:-92.65s" font-size="17" x="346" y="136.14">The rest follows.</text><rect class="ba" opacity="0" style="animation-delay:-49s" x="346" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-48.3s" font-size="17" x="346" y="112">Do less.</text><text class="ln" opacity="0" style="animation-delay:-47.65s" font-size="17" x="346" y="136.14">Do it well.</text><rect class="ba e" opacity="1" style="animation-delay:-146.5s" x="1540" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="1" style="animation-delay:-145.8s" font-size="17" x="1570" y="112">Protect your</text><text class="ln e" opacity="1" style="animation-delay:-145.15s" font-size="17" x="1570" y="136.14">attention.</text><rect class="ba e" opacity="0" style="animation-delay:-101.5s" x="1540" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-100.8s" font-size="17" x="1570" y="112">Small steps,</text><text class="ln e" opacity="0" style="animation-delay:-100.15s" font-size="17" x="1570" y="136.14">every single day.</text><rect class="ba e" opacity="0" style="animation-delay:-56.5s" x="1540" y="82.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-55.8s" font-size="17" x="1570" y="112">Stay with</text><text class="ln e" opacity="0" style="animation-delay:-55.15s" font-size="17" x="1570" y="136.14">the hard part.</text><rect class="ba" opacity="1" style="animation-delay:-154s" x="346" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="1" style="animation-delay:-153.3s" font-size="14" x="346" y="500">Lock in.</text><rect class="ba" opacity="0" style="animation-delay:-109s" x="346" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-108.3s" font-size="14" x="346" y="500">One thing at a time.</text><rect class="ba" opacity="0" style="animation-delay:-64s" x="346" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-63.3s" font-size="14" x="346" y="500">Keep going.</text><rect class="ba e" opacity="1" style="animation-delay:-161.5s" x="1550" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="1" style="animation-delay:-160.8s" font-size="14" x="1570" y="500">Less noise, more progress.</text><rect class="ba e" opacity="0" style="animation-delay:-116.5s" x="1550" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-115.8s" font-size="14" x="1570" y="500">Discipline over mood.</text><rect class="ba e" opacity="0" style="animation-delay:-71.5s" x="1550" y="475.5" width="20" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-70.8s" font-size="14" x="1570" y="500">Trust the process.</text><rect class="ba" opacity="1" style="animation-delay:-169s" x="346" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="1" style="animation-delay:-168.3s" font-size="17" x="346" y="872">Do the hard</text><text class="ln" opacity="1" style="animation-delay:-167.65s" font-size="17" x="346" y="896.14">thing first.</text><rect class="ba" opacity="0" style="animation-delay:-124s" x="346" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-123.3s" font-size="17" x="346" y="872">Finish what</text><text class="ln" opacity="0" style="animation-delay:-122.65s" font-size="17" x="346" y="896.14">you start.</text><rect class="ba" opacity="0" style="animation-delay:-79s" x="346" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln" opacity="0" style="animation-delay:-78.3s" font-size="17" x="346" y="872">Clear goal,</text><text class="ln" opacity="0" style="animation-delay:-77.65s" font-size="17" x="346" y="896.14">calm mind.</text><rect class="ba e" opacity="1" style="animation-delay:-176.5s" x="1540" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="1" style="animation-delay:-175.8s" font-size="17" x="1570" y="872">Today’s work is</text><text class="ln e" opacity="1" style="animation-delay:-175.15s" font-size="17" x="1570" y="896.14">tomorrow’s freedom.</text><rect class="ba e" opacity="0" style="animation-delay:-131.5s" x="1540" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-130.8s" font-size="17" x="1570" y="872">Done is better</text><text class="ln e" opacity="0" style="animation-delay:-130.15s" font-size="17" x="1570" y="896.14">than perfect.</text><rect class="ba e" opacity="0" style="animation-delay:-86.5s" x="1540" y="842.25" width="30" height="1.6" rx=".8" fill="url(#gl)"/><text class="ln e" opacity="0" style="animation-delay:-85.8s" font-size="17" x="1570" y="872">Slow is fine.</text><text class="ln e" opacity="0" style="animation-delay:-85.15s" font-size="17" x="1570" y="896.14">Stopping is not.</text></svg>`

// ---------- The looks ----------

type LookName = 'deccan' | 'monsoon' | 'summit' | 'focus' | 'contour'

const DARK_SHADOW = { y: 6, blur: 18, color: '#00000066' } as const

const LOOKS: Record<LookName, { title: string; problems: string[]; full: ThemeSetArgs; plain: ThemeSetArgs }> = {
  deccan: {
    title: 'Deccan Dusk',
    problems: deccanColors.problems,
    plain: {
      colors: deccanColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'deccan', glass: { blur: 18, tint: '#14112b', opacity: 0.72 } },
    },
    full: {
      colors: deccanColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'deccan', glass: { blur: 18, tint: '#14112b', opacity: 0.72 } },
      style: {
        Heading: { color: '#f6b55a' },
        UserMessage: { color: '#fff4e2', backgroundColor: '#43301f', radius: 18, paddingX: 18, paddingY: 14, shadow: DARK_SHADOW },
        AssistantMessage: { color: '#f3ece2', backgroundColor: '#1b1838f5', radius: 18, paddingX: 18, paddingY: 14, shadow: DARK_SHADOW },
        ToolUse: { color: '#dad0e2', backgroundColor: '#211d42f2', radius: 10, paddingX: 10 },
      },
      sound: {
        ambience: {
          layers: [
            { wave: 'brown', drone: true, gain: 0.16, filter: { type: 'lowpass', hz: 500, to: 800 } },
            { wave: 'sine', notes: ['A2', 'E3'], drone: true, gain: 0.05, tremolo: { hz: 0.1, depth: 0.5 } },
            { wave: 'bell', notes: ['A5', 'C#6', 'E6', 'B5'], scatter: 0.05, gain: 0.07, attack: 0.01, release: 2.5 },
          ],
          reverb: 0.4,
        },
        cues: {
          send: { layers: [{ wave: 'bell', notes: ['E5'], gain: 0.18, release: 0.6 }] },
          done: { layers: [{ wave: 'bell', notes: ['A4', 'C#5', 'E5'], step: 0.12, gain: 0.18, release: 1.2 }], reverb: 0.3 },
          ask: { layers: [{ wave: 'triangle', notes: ['E5', 'A5'], step: 0.1, gain: 0.14, release: 0.4 }] },
          error: { layers: [{ wave: 'triangle', notes: ['C4', 'A3'], step: 0.12, gain: 0.14, release: 0.5 }] },
        },
      },
    },
  },
  monsoon: {
    title: 'Monsoon Garden',
    problems: monsoonColors.problems,
    plain: {
      colors: monsoonColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'monsoon', glass: { blur: 16, tint: '#0d1915', opacity: 0.72 } },
    },
    full: {
      colors: monsoonColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'monsoon', glass: { blur: 16, tint: '#0d1915', opacity: 0.72 } },
      style: {
        Heading: { color: '#7fdcbc' },
        UserMessage: { color: '#f0faf3', backgroundColor: '#1f3a30', radius: 18, paddingX: 18, paddingY: 14, shadow: DARK_SHADOW },
        AssistantMessage: { color: '#eef5ef', backgroundColor: '#12211cf5', radius: 18, paddingX: 18, paddingY: 14, shadow: DARK_SHADOW },
        ToolUse: { color: '#cfe0d4', backgroundColor: '#182a24f2', radius: 10, paddingX: 10 },
      },
      sound: {
        ambience: {
          layers: [
            { wave: 'pink', drone: true, gain: 0.14, filter: { type: 'lowpass', hz: 1800 } },
            { wave: 'crackle', scatter: 3, gain: 0.05, release: 0.2, filter: { type: 'highpass', hz: 2000 } },
            { wave: 'bell', notes: ['D5', 'F#5', 'A5'], scatter: 0.04, gain: 0.05, release: 2 },
          ],
          reverb: 0.35,
        },
        cues: {
          send: { layers: [{ wave: 'bell', notes: ['D5'], gain: 0.16, release: 0.5 }] },
          done: { layers: [{ wave: 'bell', notes: ['D5', 'F#5', 'A5'], step: 0.12, gain: 0.16, release: 1.1 }], reverb: 0.3 },
        },
      },
    },
  },
  summit: {
    title: 'Golden Summit',
    problems: summitColors.problems,
    plain: {
      colors: summitColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'summit', glass: { blur: 20, tint: '#0b0b10', opacity: 0.8 } },
    },
    full: {
      colors: summitColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'summit', glass: { blur: 20, tint: '#0b0b10', opacity: 0.8 } },
      style: {
        Heading: { color: '#c6a66b', fontFamily: ['serif'], fontWeight: 'semibold' },
        UserMessage: { color: '#ede6d6', backgroundColor: '#1c1a1f', radius: 18, paddingX: 18, paddingY: 14, shadow: { y: 6, blur: 22, color: '#c6a66b2e' } },
        AssistantMessage: { color: '#ede6d6', backgroundColor: '#0f0f16f5', radius: 18, paddingX: 18, paddingY: 14, shadow: { y: 6, blur: 18, color: '#00000080' } },
        ToolUse: { color: '#cfc6b4', backgroundColor: '#15151df2', radius: 10, paddingX: 10 },
      },
      sound: {
        ambience: {
          layers: [
            { wave: 'pink', drone: true, gain: 0.12, filter: { type: 'bandpass', hz: 400, to: 900 } },
            { wave: 'sine', notes: ['D2', 'A2'], drone: true, gain: 0.04 },
            { wave: 'bell', notes: ['D6', 'A5', 'F#6'], scatter: 0.02, gain: 0.05, release: 3 },
          ],
          reverb: 0.5,
        },
        cues: {
          send: { layers: [{ wave: 'bell', notes: ['A5'], gain: 0.15, release: 0.7 }] },
          done: { layers: [{ wave: 'bell', notes: ['D5', 'F#5', 'A5'], step: 0.14, gain: 0.15, release: 1.4 }], reverb: 0.4 },
        },
      },
    },
  },
  focus: {
    title: 'Deep Work',
    problems: focusColors.problems,
    plain: {
      colors: focusColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'focus', glass: { blur: 0, tint: '#0b0b0c', opacity: 0.05 } },
    },
    full: {
      colors: focusColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'focus', glass: { blur: 0, tint: '#0b0b0c', opacity: 0.05 } },
      style: {
        Heading: { color: '#e2c480', fontWeight: 'semibold' },
        UserMessage: { color: '#fffdf7', backgroundColor: '#2b2925', radius: 16, paddingX: 18, paddingY: 14, shadow: DARK_SHADOW },
        AssistantMessage: { color: '#f8f5ee', backgroundColor: '#141414', radius: 16, paddingX: 18, paddingY: 14, shadow: DARK_SHADOW },
        ToolUse: { color: '#e4dfd3', backgroundColor: '#1a1918', radius: 10, paddingX: 10 },
      },
      sound: {
        ambience: {
          layers: [
            { wave: 'brown', drone: true, gain: 0.13, filter: { type: 'lowpass', hz: 260 } },
            { wave: 'sine', notes: ['C2', 'G2'], drone: true, gain: 0.04 },
          ],
          reverb: 0.2,
        },
      },
    },
  },
  contour: {
    title: 'Deep Work, Contour Map',
    problems: focusColors.problems,
    plain: {
      colors: focusColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'contour', glass: { blur: 0, tint: '#0b0b0c', opacity: 0.05 } },
    },
    full: {
      colors: focusColors.theme,
      overrideColorScheme: 'dark',
      backdrop: { scene: 'contour', glass: { blur: 0, tint: '#0b0b0c', opacity: 0.05 } },
      style: {
        Heading: { color: '#e2c480', fontWeight: 'semibold' },
        UserMessage: { color: '#fffdf7', backgroundColor: '#2b2925', radius: 16, paddingX: 18, paddingY: 14, shadow: DARK_SHADOW },
        AssistantMessage: { color: '#f8f5ee', backgroundColor: '#141414', radius: 16, paddingX: 18, paddingY: 14, shadow: DARK_SHADOW },
        ToolUse: { color: '#e4dfd3', backgroundColor: '#1a1918', radius: 10, paddingX: 10 },
      },
      sound: {
        ambience: {
          layers: [
            { wave: 'brown', drone: true, gain: 0.13, filter: { type: 'lowpass', hz: 260 } },
            { wave: 'sine', notes: ['C2', 'G2'], drone: true, gain: 0.04 },
          ],
          reverb: 0.2,
        },
      },
    },
  },
}

const SCENES: Record<string, string> = {
  deccan: DECCAN_SCENE,
  monsoon: MONSOON_SCENE,
  summit: SUMMIT_SCENE,
  focus: FOCUS_SCENE,
  contour: CONTOUR_SCENE,
}

const SCENE_ALT: Record<string, string> = {
  deccan: 'A Hyderabad dusk sky with slow stars, drifting cloud and paper lanterns rising over granite boulders',
  monsoon: 'Soft rain falling past dark monsoon leaves in a misty garden',
  summit: 'Moonlit mountain ridges with a champagne gold horizon and slow golden particles rising',
  focus: 'The first light of dawn along a gold horizon, a few faint stars, and six small work quotes at the edges',
  contour: 'A dark contour map with two softly lit peaks, a dotted gold trail to the summit, and six small work quotes at the edges',
}

const NAMES = Object.keys(LOOKS) as LookName[]

function isLookName(name: string): name is LookName {
  return (NAMES as string[]).includes(name)
}

// The look the last /look left, or undefined for Claude's normal look (never picked, or off).
async function savedLook($: EngineInterface): Promise<LookName | undefined> {
  const saved = await $.store.get('look')

  return typeof saved === 'string' && isLookName(saved) ? saved : undefined
}

async function apply($: EngineInterface, name: LookName) {
  const look = LOOKS[name]
  const unpainted = look.problems.find(line => line.startsWith("Desktop won't paint"))
  if (unpainted !== undefined) {
    $.ui.toast(unpainted)
  }
  let set
  try {
    set = await $.theme.set(look.full)
  } catch (error) {
    $.ui.log(`looks: ${look.title} full look refused, setting colors and scene only: ${String(error)}`)
    set = await $.theme.set(look.plain)
  }
  $.ui.status(set.isDrawn ? undefined : set.reason)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'look',
      description: "Switch the look: focus, contour, deccan, monsoon or summit, or off for Claude's normal look",
    })
    // With no look saved, the theme is left alone, so another mod's theme stands.
    const name = await savedLook($)
    if (name !== undefined) {
      await apply($, name)
    }

    return next(e)
  })

  on('command.run', { command: 'look' }, async ($, e) => {
    const name = e.args.trim().toLowerCase().split(/\s+/)[0] ?? ''
    if (name === 'off') {
      await $.store.set('look', 'off')
      await $.theme.clear()
      $.ui.status(undefined)

      return { text: "Back to Claude's normal look, here and in new chats. Type /look for the list." }
    }
    if (!isLookName(name)) {
      const current = await savedLook($)
      const list = NAMES.map(one => `/look ${one}: ${LOOKS[one].title}${one === current ? ' (new chats open with this)' : ''}`)

      return { text: [...list, `/look off: Claude's normal look${current === undefined ? ' (new chats open with this)' : ''}`].join('\n') }
    }
    await $.store.set('look', name)
    await apply($, name)

    return { text: `Switched to ${LOOKS[name].title}, here and in new chats. /look off brings Claude's normal look back.` }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const scene = SCENES[e.props.scene]
    if (scene === undefined) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={scene} alt={SCENE_ALT[e.props.scene] ?? 'A slow moving scene'} />
  })
}
