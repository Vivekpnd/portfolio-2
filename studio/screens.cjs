const { chromium } = require("@playwright/test"),
  fs = require("node:fs");
const scene = (i) =>
  "url(data:image/webp;base64," +
  fs.readFileSync("public/media/scene" + i + ".webp").toString("base64") +
  ") center/cover";
const brand = [
  "Mark Day",
  "Construct Ability",
  "FastResponse",
  "Inner Harmony",
  "Athratech",
  "TestTube",
  "MealEats",
  "WowRx Medicine",
  "SankalpSetu",
];
const colors = [
  "#ec5427",
  "#ff6230",
  "#2359df",
  "#576844",
  "#f0441f",
  "#6258f7",
  "#83b625",
  "#067578",
  "#c64213",
];
const chart = Array.from(
  { length: 26 },
  (_, i) => '<i style="height:' + (18 + ((i * 39) % 51) + i * 1.25) + '%"></i>',
).join("");
const calendar = Array.from(
  { length: 30 },
  (_, i) => "<span>" + (i + 1) + "</span>",
).join("");
const map = `<svg viewBox="0 0 360 340" width="100%" style="background:#e3e7ed;border-radius:18px"><path d="M30 30h145v92H30zM235 230h100v80H235z" fill="#b3d5b3"/><path stroke="white" stroke-width="11" fill="none" d="M0 50L350 185M0 210L360 55M-10 130L360 310M100 -5L48 360M295 0L150 340M0 310L360 140M260 0L390 270"/><path stroke="#225bf0" stroke-width="7" d="M68 174L210 241L273 156L173 117" fill="none"/><circle cx="68" cy="174" r="11"/><circle cx="173" cy="117" r="17" fill="#225bf0" stroke="white" stroke-width="6"/></svg>`;
const ui = [
  [
    '<div class="dark"><small>TODAY　 /　 MONDAY 16</small><div class="dial"><strong>09:41</strong>AM<br><small>START TIME　10:00</small></div><center>Office location verified</center><button>Check in　 ↗</button></div>',
    '<h2>June 2025</h2><div class="calendar">' +
      calendar +
      "</div><h3>Monthly report</h3>Present　 21 days<hr>On leave　 02 days<button>Request leave</button>",
  ],
  [
    '<aside>Overview<br>Inventory<br>Projects<br>Suppliers<br>Reports</aside><section><h2>Materials</h2><div class="row">In stock <b>1,248</b> In transit <b>86</b> Sites <b>12</b></div><br>Stock movement<div class="bars">' +
      chart +
      "</div>Steel beams　　　Site 04　　　　　Available　　　 120 pcs</section>",
  ],
  [
    "<h2>Track your<br>booking.</h2>" +
      map +
      "<h3>Arriving in 6 min</h3>Electrical repair　 /　 10:30<button>Contact provider</button>",
    '<h2>What needs<br>fixing?</h2><div class="list">01　 Electrical<hr>02　 Plumbing<hr>03　 Cleaning<hr>04　 Carpentry</div><button>Choose a time</button>',
  ],
  [
    '<div class="well"><article style="background:' +
      scene(3) +
      ';border-radius:51% 51% 0 0"></article><small>FUNCTIONAL MEDICINE</small><h1>Time to feel<br>well again.</h1><button>Book a visit　 ↗</button></div>',
  ],
  [
    '<div class="agency"><article style="background:' +
      scene(4) +
      '"></article><small>TECHNOLOGY　 /　 CONSULTING</small><h1>Software<br>for real<br>business.</h1><button>Explore projects　 ↗</button></div>',
  ],
  [
    "<aside>Workspace<br>My tests<br>Results<br>Settings</aside><section><small>TEST LIBRARY　 /　 04</small><h2>Checkout test</h2>" +
      ["Open storefront", "Choose an item", "Add to basket", "Open checkout"]
        .map(
          (x, i) =>
            '<div class="step"><b style="float:right;color:#157556">✓ Passed</b>0' +
            (i + 1) +
            "　　 " +
            x +
            "</div>",
        )
        .join("") +
      "<button>Run again　 ▶</button></section>",
  ],
  [
    '<h2>What’s for<br>dinner?</h2><div style="height:320px;border-radius:28px;background:' +
      scene(6) +
      '"></div><h3>Tomato & basil pasta</h3>Fresh basil　 /　 25 min<button>Ask MealEats AI　 ↗</button>',
    '<h2>MealEats AI</h2><div style="background:white;padding:22px;border-radius:24px"><h3>What’s in your kitchen?</h3>Tell me what you have and I’ll suggest a dish.</div><div class="list">Pasta<hr>Tomatoes<hr>Fresh basil</div><button>Find a meal</button>',
  ],
  [
    '<div class="well"><article style="background:' +
      scene(7) +
      ';border-radius:120px 0 120px 0"></article><small>SHOP BY CATEGORY</small><h1>Everyday<br>health.</h1><button>Browse products　 ↗</button></div>',
  ],
  [
    '<div class="cause"><article><div class="sun"></div><div class="hill"></div></article><small>EDUCATION　 /　 HEALTH　 /　 SKILLS</small><h1>Room to<br>grow.</h1><button>Our programmes　 ↗</button></div>',
  ],
];
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM,
  });
  for (const [i, parts] of ui.entries()) {
    const phone = parts.length === 2;
    const p = await browser.newPage({
      viewport: phone
        ? { width: 400, height: 844 }
        : { width: 1200, height: 780 },
      deviceScaleFactor: 2,
    });
    for (const [j, part] of parts.entries()) {
      await p.setContent(`<style>
*{box-sizing:border-box}body{--a:${colors[i]};margin:0;background:${["#16171a", "#f7f7f5", "#f7faff", "#f9f5ea", "#111", "#f5f5fb", "#f2f5e8", "#eefafa", "#fffaef"][i]};color:${["#fff", "#151922", "#151632", "#384733", "white", "#242135", "#19250d", "#103943", "#241915"][i]};padding:0 54px;font:24px Arial}nav{display:flex;align-items:center;justify-content:space-between;height:116px;border-bottom:1px solid #8885}em{display:inline-block;width:25px;height:25px;border-radius:50% 50% 0 50%;background:var(--a);margin-right:9px}nav b{font-size:32px;letter-spacing:-1px}small{font:600 15px Arial;letter-spacing:2px}h1,h2,h3{letter-spacing:-.055em;line-height:.96}h1{font-size:92px;margin:55px 0}h2{font-size:62px;margin:28px 0}h3{font-size:30px}
button{border:none;background:var(--a);padding:20px 36px;border-radius:50px;color:white;font:bold 21px Arial;margin-top:28px}
aside{float:left;width:22%;height:590px;padding:45px 28px;line-height:3.3;background:#19212a;color:white}section{margin-left:26%;padding-top:33px}.row,.step{background:white;padding:22px;border-bottom:1px solid #2222}.row b{font-size:46px;margin:0 24px 0 6px}.bars{height:245px;display:flex;gap:9px;align-items:end;margin-bottom:22px;border-bottom:1px solid}.bars i{flex:1;background:var(--a)}article{width:49%;height:550px;float:right;position:relative;overflow:hidden}.well,.cause,.agency{padding-top:55px}.well h1,.cause h1{font-family:Georgia;font-weight:400}.agency h1{font-size:97px}.cause article{background:#ffd24e;border-radius:55% 55% 0 0}.sun{background:#f5632e;width:230px;height:230px;border-radius:50%;margin:90px auto}.hill{background:#386044;border-radius:50%;height:430px;width:740px;position:absolute;bottom:-175px;left:-90px;transform:rotate(-16deg);box-shadow:170px -10px 0 #a0bb59}
@media(max-width:500px){body{padding:14px 22px;font-size:18px}nav{height:102px;margin-bottom:26px}nav b{font-size:26px}small{font-size:12px}h2{font-size:45px}button{width:100%;font-size:18px}.dial{text-align:center;margin:44px 4px;border:16px solid #ff663c;border-left-color:#4b332a;border-radius:50%;height:348px;padding-top:101px}.dial strong{font-size:75px;letter-spacing:-5px}.calendar{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;text-align:center}.calendar span{padding:16px 0;background:#34383f;border-radius:7px}.calendar span:nth-child(7n),.calendar span:nth-child(16){background:var(--a)}.list{font-size:25px;line-height:2.8;margin-top:34px}hr{opacity:.23}body:has(h3) button{margin-top:25px}}
</style>${phone ? "<small>　9:41　　　　　　　　　　　 　▴　 ▰</small>" : ""}<nav><b><em></em>${brand[i]}</b><small>${phone ? "☰" : "Overview　　　 Services　　　 About　　　 Contact　 ↗"}</small></nav>${part}`);
      await p.screenshot({ path: "public/screens/" + i + "-" + j + ".png" });
    }
    await p.close();
  }
  await browser.close();
})();
