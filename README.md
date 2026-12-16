<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#05090b">
<title>FARANO | Global Atlas</title>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">

<style>
:root{
  --bg:#05090b;
  --panel:rgba(9,20,23,.88);
  --panel2:rgba(14,29,32,.82);
  --gold:#e9b949;
  --gold2:#f6d98b;
  --teal:#00c9b7;
  --text:#eaf5f4;
  --muted:#82999a;
  --line:rgba(201,222,215,.12);
}
*{margin:0;padding:0;box-sizing:border-box}
html,body{
  width:100%;height:100%;overflow:hidden;
  background:var(--bg);color:var(--text);
  font-family:'Vazirmatn',sans-serif;
}
button,input{font:inherit}
button{cursor:pointer}
#canvas-container{position:fixed;inset:0;z-index:0}
canvas{display:block}
body:after{
  content:"";position:fixed;inset:0;z-index:1;
  pointer-events:none;
  background:
    radial-gradient(ellipse at 50% 45%,transparent 35%,rgba(0,0,0,.4) 100%),
    linear-gradient(90deg,rgba(0,201,183,.025),transparent 40%,rgba(233,185,73,.025));
}
.grain{
  position:fixed;inset:0;z-index:2;pointer-events:none;
  opacity:.025;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
.app{position:relative;z-index:3;width:100%;height:100%;pointer-events:none}
.topbar{
  position:absolute;top:18px;left:22px;right:22px;
  height:66px;padding:0 22px;
  display:flex;align-items:center;justify-content:space-between;
  background:rgba(5,13,15,.78);
  border:1px solid var(--line);border-radius:16px;
  backdrop-filter:blur(18px);pointer-events:auto;
}
.brand{display:flex;align-items:center;gap:12px}
.brand-icon{
  width:38px;height:38px;border-radius:12px;
  display:grid;place-items:center;
  color:var(--gold);font-size:21px;
  border:1px solid rgba(233,185,73,.4);
  background:rgba(233,185,73,.08);
}
.brand-name{font-weight:800;letter-spacing:3px;font-size:17px}
.brand-sub{font-size:9px;color:var(--muted);letter-spacing:2px}
.top-center{font-size:12px;color:#a8bbbb;letter-spacing:1px}
.top-actions{display:flex;gap:8px}
.ui-btn{
  border:1px solid var(--line);color:var(--text);
  background:rgba(255,255,255,.035);
  border-radius:10px;padding:9px 13px;font-size:11px;
  transition:.2s;
}
.ui-btn:hover{border-color:var(--gold);color:var(--gold)}
.live-dot{
  display:inline-block;width:7px;height:7px;border-radius:50%;
  background:var(--teal);margin-left:7px;
  box-shadow:0 0 10px var(--teal);
}
.panel{
  position:absolute;top:105px;bottom:110px;
  width:280px;padding:17px;
  background:var(--panel);
  border:1px solid var(--line);border-radius:17px;
  backdrop-filter:blur(18px);
  pointer-events:auto;overflow:auto;
  scrollbar-width:thin;scrollbar-color:#345052 transparent;
}
.right-panel{right:22px}
.left-panel{left:22px}
.panel-heading{
  display:flex;align-items:center;justify-content:space-between;
  margin-bottom:15px;
}
.panel-title{font-size:13px;font-weight:700}
.eyebrow{font-size:9px;color:var(--muted);letter-spacing:1px}
.gold{color:var(--gold)}
.divider{height:1px;background:var(--line);margin:15px 0}
.search-box{position:relative;margin:12px 0}
.search-box input{
  width:100%;padding:12px 36px 12px 12px;
  color:white;background:rgba(255,255,255,.045);
  border:1px solid var(--line);border-radius:10px;
  outline:none;font-size:11px;
}
.search-box input:focus{border-color:var(--teal)}
.search-icon{position:absolute;right:12px;top:10px;color:var(--muted)}
.country-list{display:flex;flex-direction:column;gap:5px}
.country-item{
  width:100%;display:flex;align-items:center;justify-content:space-between;
  padding:9px 10px;border:1px solid transparent;
  background:transparent;color:var(--text);
  border-radius:9px;text-align:right;font-size:11px;
}
.country-item:hover,.country-item.active{
  background:rgba(0,201,183,.08);
  border-color:rgba(0,201,183,.25);
}
.country-item .country-meta{display:flex;align-items:center;gap:9px}
.country-item .flag{font-size:17px}
.country-item .country-value{color:var(--gold);font-size:10px}
.selected-country{
  padding:14px;border:1px solid rgba(233,185,73,.25);
  border-radius:13px;background:rgba(233,185,73,.045);
}
.selected-head{display:flex;align-items:center;gap:12px}
.selected-flag{font-size:32px}
.selected-name{font-size:16px;font-weight:700}
.selected-label{font-size:9px;color:var(--muted);margin-top:3px}
.selected-stat{
  margin-top:15px;display:grid;grid-template-columns:1fr 1fr;gap:8px
}
.mini-stat{
  padding:10px;background:rgba(255,255,255,.035);
  border-radius:9px;
}
.mini-stat span{display:block;font-size:9px;color:var(--muted)}
.mini-stat strong{display:block;font-size:14px;margin-top:5px;color:var(--gold)}
.section-label{
  font-size:10px;color:var(--muted);margin-bottom:10px;
  display:flex;justify-content:space-between;
}
.metric{
  padding:12px 0;border-bottom:1px solid var(--line);
  display:flex;align-items:center;justify-content:space-between;
}
.metric:last-child{border:0}
.metric-label{font-size:10px;color:#a8bbbb}
.metric-value{font-size:16px;font-weight:700;color:var(--gold)}
.metric-value.teal{color:var(--teal)}
.bar-row{margin:12px 0}
.bar-top{display:flex;justify-content:space-between;font-size:10px;margin-bottom:7px}
.bar-top span:last-child{color:var(--gold)}
.bar-track{height:5px;border-radius:10px;background:#1a3032;overflow:hidden}
.bar-fill{
  height:100%;border-radius:10px;
  background:linear-gradient(90deg,var(--teal),var(--gold));
  transition:width .5s;
}
.bottom-panel{
  position:absolute;left:22px;right:22px;bottom:18px;
  height:76px;padding:12px 18px;
  display:flex;align-items:center;justify-content:space-between;gap:15px;
  background:var(--panel);border:1px solid var(--line);
  border-radius:15px;backdrop-filter:blur(18px);
  pointer-events:auto;
}
.bottom-info{min-width:145px}
.bottom-title{font-size:11px;font-weight:700}
.bottom-sub{font-size:9px;color:var(--muted);margin-top:4px}
.legend{display:flex;gap:17px;flex-wrap:wrap}
.legend-item{font-size:9px;color:#a8bbbb;display:flex;align-items:center;gap:6px}
.legend-dot{width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 8px currentColor}
.legend-dot.teal{background:var(--teal)}
.legend-dot.blue{background:#62a8ff}
.bottom-controls{display:flex;gap:7px}
.icon-btn{
  width:36px;height:36px;border:1px solid var(--line);
  border-radius:9px;background:rgba(255,255,255,.04);
  color:var(--text);font-size:15px;
}
.icon-btn:hover{color:var(--gold);border-color:var(--gold)}
.tooltip{
  position:fixed;z-index:10;display:none;
  padding:10px 13px;min-width:155px;
  background:rgba(4,13,15,.96);
  border:1px solid rgba(233,185,73,.45);
  border-radius:10px;box-shadow:0 12px 35px #0009;
  pointer-events:none;font-size:11px;
}
.tooltip.show{display:block}
.tooltip strong{display:block;margin-bottom:4px}
.tooltip span{color:var(--gold);font-size:10px}
.status{
  position:absolute;top:96px;left:50%;transform:translateX(-50%);
  color:#90aaa8;font-size:9px;letter-spacing:1px;
  background:rgba(4,13,15,.55);padding:7px 12px;
  border:1px solid var(--line);border-radius:20px;
}
.source-note{font-size:9px;color:#789092;line-height:1.9;margin-top:12px}
.empty{font-size:10px;color:var(--muted);padding:12px;text-align:center}
@media(max-width:850px){
  .topbar{left:10px;right:10px;top:10px;height:55px;padding:0 12px}
  .top-center{display:none}
  .brand-name{font-size:14px}
  .panel{top:78px;bottom:100px;width:230px;padding:12px}
  .right-panel{right:10px}
  .left-panel{left:10px}
  .bottom-panel{left:10px;right:10px;bottom:10px;height:68px;padding:9px}
  .status{top:73px}
}
@media(max-width:600px){
  .panel{width:calc(50% - 15px);top:82px;bottom:95px;padding:10px}
  .right-panel{right:10px}
  .left-panel{left:10px}
  .panel-title{font-size:11px}
  .top-actions .ui-btn{padding:7px 9px;font-size:9px}
  .brand-sub{display:none}
  .brand-icon{width:32px;height:32px}
  .brand{gap:7px}
  .bottom-info{min-width:0}
  .bottom-title{font-size:9px}
  .bottom-sub{font-size:8px}
  .legend{display:none}
  .bottom-panel{justify-content:space-between}
  .metric-value{font-size:13px}
  .country-item{font-size:9px;padding:8px 5px}
  .selected-name{font-size:12px}
  .selected-flag{font-size:24px}
  .mini-stat strong{font-size:12px}
  .mini-stat{padding:7px}
  .search-box input{font-size:10px}
}
@media(max-width:380px){
  .panel{width:calc(50% - 13px)}
  .right-panel{right:7px}
  .left-panel{left:7px}
  .panel{padding:8px}
}
</style>
</head>

<body>
<div id="canvas-container"></div>
<div class="grain"></div>

<div class="app">

  <header class="topbar">
    <div class="brand">
      <div class="brand-icon">◈</div>
      <div>
        <div class="brand-name">FARANO</div>
        <div class="brand-sub">GLOBAL SCIENCE ATLAS</div>
      </div>
    </div>

    <div class="top-center">
      <span class="live-dot"></span>
      اطلس جهانی انرژی هسته‌ای
    </div>

    <div class="top-actions">
      <button class="ui-btn" id="homeView">نمای اولیه</button>
      <button class="ui-btn" id="fullscreen">⛶ تمام‌صفحه</button>
    </div>
  </header>

  <div class="status">INTERACTIVE 3D GLOBAL ATLAS</div>

  <!-- پنل سمت راست -->
  <aside class="panel right-panel">
    <div class="panel-heading">
      <div>
        <div class="panel-title">اطلاعات کشورها</div>
        <div class="eyebrow">COUNTRY EXPLORER</div>
      </div>
      <span class="gold">◈</span>
    </div>

    <div class="search-box">
      <span class="search-icon">⌕</span>
      <input id="countrySearch" type="text" placeholder="جست‌وجوی کشور...">
    </div>

    <div class="section-label">
      <span>کشورهای منتخب</span>
      <span id="countryCount">۲۱ کشور</span>
    </div>

    <div class="country-list" id="countryList"></div>

    <div class="divider"></div>

    <div class="section-label">
      <span>راهنمای نقشه</span>
      <span class="gold">MAP KEY</span>
    </div>
    <div class="legend-item"><i class="legend-dot"></i> نشانگر کشور</div>
    <div class="legend-item" style="margin-top:9px"><i class="legend-dot teal"></i> شاخص‌های انرژی</div>

    <p class="source-note">
      برای مشاهده اطلاعات هر کشور، روی نشانگر آن روی کره یا نام آن در فهرست کلیک کن.
    </p>
  </aside>

  <!-- پنل سمت چپ -->
  <aside class="panel left-panel">
    <div class="panel-heading">
      <div>
        <div class="panel-title">نمای کلی جهانی</div>
        <div class="eyebrow">GLOBAL OVERVIEW</div>
      </div>
      <span class="gold">◉</span>
    </div>

    <div class="metric">
      <span class="metric-label">کشورهای فهرست‌شده</span>
      <strong class="metric-value">۲۱</strong>
    </div>
    <div class="metric">
      <span class="metric-label">قاره‌های قابل بررسی</span>
      <strong class="metric-value teal">۶</strong>
    </div>
    <div class="metric">
      <span class="metric-label">موضوع اطلس</span>
      <strong class="metric-value">انرژی</strong>
    </div>

    <div class="divider"></div>

    <div class="panel-heading">
      <div>
        <div class="panel-title">کشور انتخاب‌شده</div>
        <div class="eyebrow">SELECTED COUNTRY</div>
      </div>
      <span class="gold">✦</span>
    </div>

    <div class="selected-country">
      <div class="selected-head">
        <div class="selected-flag" id="selectedFlag">🇫🇷</div>
        <div>
          <div class="selected-name" id="selectedName">فرانسه</div>
          <div class="selected-label">اطلاعات نمایشی کشور</div>
        </div>
      </div>

      <div class="selected-stat">
        <div class="mini-stat">
          <span>سهم برق هسته‌ای</span>
          <strong id="selectedShare">۷۰٪</strong>
        </div>
        <div class="mini-stat">
          <span>وضعیت داده</span>
          <strong style="font-size:11px">نمونه</strong>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="section-label">
      <span>مقایسه نمایشی کشورها</span>
      <span class="gold">COMPARISON</span>
    </div>
    <div id="comparisonBars"></div>

    <p class="source-note">
      ارقام این نسخه برای آزمایش رابط کاربری هستند. برای انتشار علمی، داده‌ها باید با منبع و سال مرجع معتبر جایگزین شوند.
    </p>
  </aside>

  <!-- نوار پایین -->
  <footer class="bottom-panel">
    <div class="bottom-info">
      <div class="bottom-title">FARANO GLOBAL ATLAS</div>
      <div class="bottom-sub">Explore the science of our world</div>
    </div>

    <div class="legend">
      <div class="legend-item"><i class="legend-dot"></i> کشور منتخب</div>
      <div class="legend-item"><i class="legend-dot teal"></i> نقاط تعاملی</div>
      <div class="legend-item"><i class="legend-dot blue"></i> جو زمین</div>
    </div>

    <div class="bottom-controls">
      <button class="icon-btn" id="zoomIn" title="بزرگ‌نمایی">＋</button>
      <button class="icon-btn" id="zoomOut" title="کوچک‌نمایی">－</button>
      <button class="icon-btn" id="rotateToggle" title="توقف یا شروع چرخش">Ⅱ</button>
    </div>
  </footer>

</div>

<div class="tooltip" id="tooltip">
  <strong id="tipName">کشور</strong>
  <span id="tipShare">اطلاعات نمایشی</span>
</div>

<script type="importmap">
{
  "imports": {
    "three": "https://unpkg.com/three@0.160.0/build/three.module.js",
    "three/addons/": "https://unpkg.com/three@0.160.0/examples/jsm/"
  }
}
</script>

<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

/* =========================================
   داده‌های نمونه رابط کاربری
   قبل از انتشار با داده معتبر جایگزین شوند.
========================================= */

const countries = [
 {name:'ایران',flag:'🇮🇷',lat:32.4,lon:53.7,share:2},
 {name:'فرانسه',flag:'🇫🇷',lat:46.6,lon:1.9,share:70},
 {name:'آمریکا',flag:'🇺🇸',lat:37.1,lon:-95.7,share:20},
 {name:'روسیه',flag:'🇷🇺',lat:61.5,lon:105.3,share:20},
 {name:'چین',flag:'🇨🇳',lat:35.9,lon:104.2,share:5},
 {name:'انگلستان',flag:'🇬🇧',lat:55.4,lon:-3.4,share:15},
 {name:'آلمان',flag:'🇩🇪',lat:51.2,lon:10.4,share:12},
 {name:'ژاپن',flag:'🇯🇵',lat:36.2,lon:138.3,share:6},
 {name:'کره جنوبی',flag:'🇰🇷',lat:35.9,lon:127.8,share:30},
 {name:'هند',flag:'🇮🇳',lat:20.6,lon:79,share:3},
 {name:'کانادا',flag:'🇨🇦',lat:56.1,lon:-106.3,share:15},
 {name:'سوئد',flag:'🇸🇪',lat:60.1,lon:18.6,share:40},
 {name:'فنلاند',flag:'🇫🇮',lat:61.9,lon:25.7,share:35},
 {name:'اسپانیا',flag:'🇪🇸',lat:40.4,lon:-3.7,share:22},
 {name:'برزیل',flag:'🇧🇷',lat:-14.2,lon:-51.9,share:2},
 {name:'اوکراین',flag:'🇺🇦',lat:48.4,lon:31.2,share:55},
 {name:'بلژیک',flag:'🇧🇪',lat:50.5,lon:4.5,share:50},
 {name:'سوئیس',flag:'🇨🇭',lat:46.8,lon:8.2,share:35},
 {name:'پاکستان',flag:'🇵🇰',lat:30.4,lon:69.3,share:6},
 {name:'آفریقای جنوبی',flag:'🇿🇦',lat:-30.6,lon:22.9,share:6},
 {name:'امارات',flag:'🇦🇪',lat:23.4,lon:53.8,share:25}
];

/* =========================================
   ابزارهای رابط کاربری
========================================= */

const $ = id => document.getElementById(id);
let selectedCountry = countries[1];

function selectCountry(country){
  selectedCountry = country;

  $('selectedFlag').textContent = country.flag;
  $('selectedName').textContent = country.name;
  $('selectedShare').textContent = country.share + '٪';

  document.querySelectorAll('.country-item').forEach(item=>{
    item.classList.toggle(
      'active',
      item.dataset.name === country.name
    );
  });

  updateComparison();
  focusCountry(country);
}

function renderCountryList(query=''){
  const list = $('countryList');
  list.innerHTML = '';

  const filtered = countries.filter(c =>
    c.name.includes(query.trim())
  );

  $('countryCount').textContent = filtered.length + ' کشور';

  if(!filtered.length){
    list.innerHTML = '<div class="empty">کشوری پیدا نشد.</div>';
    return;
  }

  filtered.forEach(c=>{
    const button = document.createElement('button');
    button.className = 'country-item';
    button.dataset.name = c.name;

    button.innerHTML = `
      <span class="country-meta">
        <span class="flag">${c.flag}</span>
        <span>${c.name}</span>
      </span>
      <span class="country-value">${c.share}٪</span>
    `;

    button.addEventListener('click',()=>selectCountry(c));
    list.appendChild(button);
  });

  selectCountry(selectedCountry);
}

function updateComparison(){
  const sorted = [...countries]
    .sort((a,b)=>b.share-a.share)
    .slice(0,5);

  $('comparisonBars').innerHTML = sorted.map(c=>`
    <div class="bar-row">
      <div class="bar-top">
        <span>${c.flag} ${c.name}</span>
        <span>${c.share}٪</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${c.share}%"></div>
      </div>
    </div>
  `).join('');
}

$('countrySearch').addEventListener('input',e=>{
  renderCountryList(e.target.value);
});

renderCountryList();
updateComparison();

/* =========================================
   صحنه سه‌بعدی
========================================= */

const container = $('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x03080b);
scene.fog = new THREE.FogExp2(0x03080b,.008);

const camera = new THREE.PerspectiveCamera(
  42,window.innerWidth/window.innerHeight,.1,1000
);
camera.position.set(0,1.3,15);

const renderer = new THREE.WebGLRenderer({
  antialias:true,
  alpha:false,
  powerPreference:'high-performance'
});
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.7));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
container.appendChild(renderer.domElement);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene,camera));

const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth,window.innerHeight),
  .7,.45,.2
);
composer.addPass(bloom);

const controls = new OrbitControls(camera,renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = .055;
controls.autoRotate = true;
controls.autoRotateSpeed = .45;
controls.minDistance = 7;
controls.maxDistance = 23;
controls.enablePan = false;

scene.add(new THREE.AmbientLight(0xffffff,1.15));

const keyLight = new THREE.DirectionalLight(0xc9f5ff,2.1);
keyLight.position.set(8,5,10);
scene.add(keyLight);

const goldLight = new THREE.PointLight(0xe9b949,24,35);
goldLight.position.set(-7,2,5);
scene.add(goldLight);

const blueLight = new THREE.PointLight(0x008caa,18,35);
blueLight.position.set(5,-5,-5);
scene.add(blueLight);

/* =========================================
   کره زمین
========================================= */

const globeGroup = new THREE.Group();
scene.add(globeGroup);

const R = 5;

const textureLoader = new THREE.TextureLoader();
textureLoader.setCrossOrigin('anonymous');

const earthTexture =
 'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg';

const earthGeometry = new THREE.SphereGeometry(R,96,96);

const earthMaterial = new THREE.MeshStandardMaterial({
  color:0xffffff,
  roughness:1,
  metalness:.02
});

const earth = new THREE.Mesh(earthGeometry,earthMaterial);
globeGroup.add(earth);

textureLoader.load(
  earthTexture,
  texture=>{
    texture.colorSpace = THREE.SRGBColorSpace;
    earthMaterial.map = texture;
    earthMaterial.needsUpdate = true;
  },
  undefined,
  ()=>{
    console.warn('Earth texture could not be loaded.');
  }
);

/* هاله بیرونی */

const atmosphere = new THREE.Mesh(
  new THREE.SphereGeometry(R+0.22,64,64),
  new THREE.MeshBasicMaterial({
    color:0x00aebc,
    transparent:true,
    opacity:.12,
    side:THREE.BackSide
  })
);
globeGroup.add(atmosphere);

/* حلقه‌های ظریف اطراف زمین */

function addOrbitalRing(radius,color,opacity,rotation){
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(radius,.008,8,180),
    new THREE.MeshBasicMaterial({
      color,transparent:true,opacity
    })
  );
  ring.rotation.set(rotation.x,rotation.y,rotation.z);
  globeGroup.add(ring);
}

addOrbitalRing(5.65,0xe9b949,.38,{x:1.2,y:.2,z:.3});
addOrbitalRing(5.85,0x00c9b7,.22,{x:.9,y:.8,z:0});

/* =========================================
   خطوط عرض جغرافیایی
========================================= */

function latLonToVector3(lat,lon,radius){
  const phi=(90-lat)*Math.PI/180;
  const theta=(lon+180)*Math.PI/180;

  return new THREE.Vector3(
    -radius*Math.sin(phi)*Math.cos(theta),
    radius*Math.cos(phi),
    radius*Math.sin(phi)*Math.sin(theta)
  );
}

[-60,-30,0,30,60].forEach(lat=>{
  const points=[];

  for(let lon=-180;lon<=180;lon+=2){
    points.push(latLonToVector3(lat,lon,R+.015));
  }

  const geometry=new THREE.BufferGeometry().setFromPoints(points);

  const line=new THREE.Line(
    geometry,
    new THREE.LineBasicMaterial({
      color:lat===0?0xe9b949:0x5b9c9b,
      transparent:true,
      opacity:lat===0?.34:.12
    })
  );

  globeGroup.add(line);
});

/* =========================================
   نشانگرهای کشورها
========================================= */

const markerObjects=[];
const markerGroups=[];

function createMarker(country){
  const position=latLonToVector3(
    country.lat,country.lon,R+.055
  );

  const group=new THREE.Group();
  group.position.copy(position);
  group.lookAt(position.clone().multiplyScalar(2));

  const dot=new THREE.Mesh(
    new THREE.SphereGeometry(.075,12,12),
    new THREE.MeshBasicMaterial({color:0xe9b949})
  );

  dot.userData.country=country;
  group.add(dot);

  const halo=new THREE.Mesh(
    new THREE.RingGeometry(.105,.16,32),
    new THREE.MeshBasicMaterial({
      color:0x00c9b7,
      transparent:true,
      opacity:.8,
      side:THREE.DoubleSide
    })
  );
  group.add(halo);

  const pulse=new THREE.Mesh(
    new THREE.RingGeometry(.16,.19,32),
    new THREE.MeshBasicMaterial({
      color:0xe9b949,
      transparent:true,
      opacity:.35,
      side:THREE.DoubleSide
    })
  );
  group.add(pulse);

  group.userData.country=country;
  group.userData.pulse=pulse;
  group.userData.dot=dot;

  globeGroup.add(group);
  markerGroups.push(group);
  markerObjects.push(dot);
}

countries.forEach(createMarker);

/* =========================================
   ستاره‌های پس‌زمینه
========================================= */

const starPositions=new Float32Array(2200*3);

for(let i=0;i<2200;i++){
  starPositions[i*3]=(Math.random()-.5)*180;
  starPositions[i*3+1]=(Math.random()-.5)*120;
  starPositions[i*3+2]=(Math.random()-.5)*180;
}

const starGeometry=new THREE.BufferGeometry();
starGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(starPositions,3)
);

const starField=new THREE.Points(
  starGeometry,
  new THREE.PointsMaterial({
    color:0xb8e6e5,
    size:.075,
    transparent:true,
    opacity:.65
  })
);
scene.add(starField);

/* =========================================
   انتخاب کشور با ماوس و لمس
========================================= */

const raycaster=new THREE.Raycaster();
const pointer=new THREE.Vector2();
const tooltip=$('tooltip');

function setPointer(event){
  const rect=renderer.domElement.getBoundingClientRect();

  pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
}

function pickCountry(event){
  setPointer(event);
  raycaster.setFromCamera(pointer,camera);

  const hits=raycaster.intersectObjects(markerObjects,false);

  if(hits.length){
    const country=hits[0].object.userData.country;
    selectCountry(country);
  }
}

renderer.domElement.addEventListener('pointerdown',pickCountry);

renderer.domElement.addEventListener('pointermove',event=>{
  setPointer(event);
  raycaster.setFromCamera(pointer,camera);

  const hits=raycaster.intersectObjects(markerObjects,false);

  if(hits.length){
    const c=hits[0].object.userData.country;
    $('tipName').textContent=c.flag+' '+c.name;
    $('tipShare').textContent='سهم نمایشی: '+c.share+'٪';

    tooltip.classList.add('show');
    tooltip.style.left=Math.min(event.clientX+14,window.innerWidth-180)+'px';
    tooltip.style.top=Math.min(event.clientY+14,window.innerHeight-75)+'px';
    renderer.domElement.style.cursor='pointer';
  }else{
    tooltip.classList.remove('show');
    renderer.domElement.style.cursor='grab';
  }
});

renderer.domElement.addEventListener('pointerleave',()=>{
  tooltip.classList.remove('show');
});

/* =========================================
   فوکوس روی کشور
========================================= */

function focusCountry(country){
  const target=latLonToVector3(country.lat,country.lon,1).normalize();

  const desired=target.clone().multiplyScalar(12);
  desired.y+=1.3;

  camera.position.lerp(desired,.35);
  controls.target.set(0,0,0);
  controls.update();
}

/* =========================================
   دکمه‌های کنترل
========================================= */

$('homeView').addEventListener('click',()=>{
  camera.position.set(0,1.3,15);
  controls.target.set(0,0,0);
  controls.autoRotate=true;
  controls.update();
});

$('zoomIn').addEventListener('click',()=>{
  camera.position.multiplyScalar(.88);
  camera.position.clampLength(7,23);
});

$('zoomOut').addEventListener('click',()=>{
  camera.position.multiplyScalar(1.12);
  camera.position.clampLength(7,23);
});

$('rotateToggle').addEventListener('click',()=>{
  controls.autoRotate=!controls.autoRotate;
  $('rotateToggle').textContent=controls.autoRotate?'Ⅱ':'▶';
});

$('fullscreen').addEventListener('click',()=>{
  if(!document.fullscreenElement){
    document.documentElement.requestFullscreen?.();
  }else{
    document.exitFullscreen?.();
  }
});

/* =========================================
   انیمیشن
========================================= */

const clock=new THREE.Clock();

function animate(){
  requestAnimationFrame(animate);

  const t=clock.getElapsedTime();

  markerGroups.forEach((group,index)=>{
    const pulse=group.userData.pulse;
    const scale=1+Math.sin(t*2.1+index*.5)*.24;
    pulse.scale.setScalar(scale);
    pulse.material.opacity=.35+(Math.sin(t*2.1+index*.5)+1)*.12;
  });

  starField.rotation.y+=.00008;

  controls.update();
  composer.render();
}

animate();

/* =========================================
   تغییر اندازه صفحه
========================================= */

window.addEventListener('resize',()=>{
  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth,window.innerHeight);
  composer.setSize(window.innerWidth,window.innerHeight);
});
</script>
</body>
</html>
