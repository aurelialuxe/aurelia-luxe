/* Aurelia Luxe — app.js */
(function(){
"use strict";
var ARTICLES = window.ARTICLES || [];
var $ = function(s){ return document.querySelector(s); };
var FALLBACK_IMG = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80";

var CATEGORIES = {
  "Fashion":        {theme:{accent:"#C5A059",accent2:"#8C6D2F",soft:"#F5EEDD",bg:"#FAF8F5",navy:"#0F172A"},
    desc:"Editorial black, ivory and champagne gold — runway trends, capsule wardrobes and styling that actually works in real American life.",
    img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
    banner:"Fashion, but make it timeless"},
  "Reddit Story":   {theme:{accent:"#B91C1C",accent2:"#7F1D1D",soft:"#FDECEC",bg:"#F7F3EF",navy:"#1E293B"},
    desc:"Moody midnight slate, deep crimson and soft cream — dramatic, gripping confession and relationship stories America can't stop reading.",
    img:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    banner:"Stories that keep you up at night"},
  "Games":          {theme:{accent:"#7C3AED",accent2:"#5B21B6",soft:"#EFE7FD",bg:"#F5F3FA",navy:"#0F172A"},
    desc:"Sleek obsidian, electric royal violet and neon gold — the biggest games, honest reviews and pro tips for US players.",
    img:"https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
    banner:"Play bigger, play smarter"},
  "Home Decor":     {theme:{accent:"#C2703D",accent2:"#8A5A2B",soft:"#F7E9DC",bg:"#FBF6F0",navy:"#1A1A1A"},
    desc:"Warm terracotta, sage green and cream — viral makeover hacks, cozy corners and homes that feel expensive without the price tag.",
    img:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    banner:"A home that feels like you"},
  "Wedding Dress":  {theme:{accent:"#D4A373",accent2:"#B07D5A",soft:"#FBEFF0",bg:"#FDF9F7",navy:"#0F172A"},
    desc:"Bridal pearl white, soft blush rose and gold — the wedding dress trends US brides are falling in love with right now.",
    img:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    banner:"The dress of your dreams"},
  "Viral Nails Ideas":{theme:{accent:"#C08497",accent2:"#9D5C73",soft:"#FBEFF2",bg:"#FDF7F8",navy:"#0F172A"},
    desc:"Chic rose quartz, glossy mauve and nude pink — nail art designs going viral across the USA, from salon to DIY.",
    img:"https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
    banner:"Nails that steal the spotlight"},
  "Hair Tips":      {theme:{accent:"#D97706",accent2:"#92400E",soft:"#FDF0D5",bg:"#FBF7F0",navy:"#1A1A1A"},
    desc:"Warm amber, espresso brown and honey gold — hair care, cuts and color that keep your hair healthy, shiny and full of life.",
    img:"https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80",
    banner:"Healthy hair, every single day"},
  "Skin Glow":      {theme:{accent:"#FB7185",accent2:"#BE123C",soft:"#FDEDEF",bg:"#FDF9F6",navy:"#0F172A"},
    desc:"Dewy peach, soft coral and pearl white — glass-skin routines, glow tips and skincare that actually delivers.",
    img:"https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    banner:"Glow from within"},
  "Lose Weight":    {theme:{accent:"#059669",accent2:"#065F46",soft:"#E6F7F0",bg:"#F7FBF9",navy:"#0F172A"},
    desc:"Fresh emerald mint, crisp white and slate — sustainable, healthy weight-loss habits that fit real American life.",
    img:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
    banner:"Strong, healthy, sustainable"}
};
var CAT_ORDER = Object.keys(CATEGORIES);

function imgTag(src, alt, cls){
  return '<img src="'+src+'" alt="'+(alt||"")+'" loading="lazy"'+(cls?' class="'+cls+'"':"")+' onerror="this.onerror=null;this.src=\''+FALLBACK_IMG+'\'">';
}
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

function applyTheme(cat){
  var t = cat ? CATEGORIES[cat].theme : {accent:"#C5A059",accent2:"#8C6D2F",soft:"#F5EEDD",bg:"#FAF8F5",navy:"#0F172A"};
  var r = document.documentElement.style;
  r.setProperty("--accent", t.accent); r.setProperty("--accent-2", t.accent2);
  r.setProperty("--accent-soft", t.soft); r.setProperty("--bg", t.bg); r.setProperty("--navy", t.navy);
  document.body.setAttribute("data-theme", cat || "default");
}
function setBanner(eyebrow, title, sub){
  $("#bannerEyebrow").textContent = eyebrow; $("#bannerTitle").textContent = title; $("#bannerSub").textContent = sub;
}
function showView(id){
  ["homeView","categoryView","searchView","articleView"].forEach(function(v){ $("#"+v).hidden = (v!==id); });
  window.scrollTo({top:0, behavior:"smooth"});
}
function cardHTML(a){
  return '<article class="card" data-article="'+a.id+'" tabindex="0" role="button" aria-label="'+esc(a.title)+'">'
    + '<div class="card-img-wrap">'+imgTag(a.image, a.title)+'</div>'
    + '<div class="card-body"><span class="pill">'+esc(a.category)+'</span><h3>'+esc(a.title)+'</h3>'
    + '<p>'+esc(a.excerpt)+'</p>'
    + '<div class="card-meta"><span>'+esc(a.date)+' · '+a.sections.length+' sections</span><span class="read-time">'+esc(a.readTime)+'</span></div>'
    + '<span class="read-more">Read More →</span></div></article>';
}
function bindCards(container){
  container.querySelectorAll("[data-article]").forEach(function(el){
    el.addEventListener("click", function(){ openArticle(+el.getAttribute("data-article")); });
    el.addEventListener("keydown", function(e){ if(e.key==="Enter") openArticle(+el.getAttribute("data-article")); });
  });
}
function renderGrid(el, list){ el.innerHTML = list.map(cardHTML).join(""); bindCards(el); }

/* Shareable per-article URLs: ?article=N opens that article, and opening
   an article updates the URL (replaceState, no reload). Category and home
   views keep the plain homepage URL. */
function syncArticleURL(id){
  try{
    var u = id ? (location.pathname + "?article=" + id) : location.pathname;
    history.replaceState(null, "", u);
  }catch(e){ /* file:// or restricted contexts: URL sync is best-effort */ }
}
function openArticleFromURL(){
  try{
    var m = /[?&]article=(\d+)/.exec(location.search || "");
    if(m){
      var id = +m[1];
      if(ARTICLES.some(function(x){ return x.id === id; })){ openArticle(id); return true; }
    }
  }catch(e){}
  return false;
}

/* Adsterra sidebar ad (300x250) — ONE element, ONE container id, moved
   between two homes, never cloned or re-injected:
   - Home / category / search views: docked under the theme banner (its
     original position in index.html).
   - Article view: moved into the middle of #artBody, before the middle
     section heading, so the reader meets it while scrolling.
   The invoke.js script stays where it is in index.html and runs only once;
   moving the aside node does not re-run it. */
var sidebarAdHome = null; /* {parent, next} captured on first DOMContentLoaded */
function captureSidebarAdHome(){
  var aside = document.querySelector(".ad-sidebar");
  if(aside && !sidebarAdHome){
    sidebarAdHome = {parent: aside.parentNode, next: aside.nextSibling};
  }
}
function dockSidebarAd(){
  var aside = document.querySelector(".ad-sidebar");
  if(!aside || !sidebarAdHome) return;
  aside.classList.remove("ad-in-article");
  sidebarAdHome.parent.insertBefore(aside, sidebarAdHome.next);
}
function moveSidebarAdIntoArticle(){
  var aside = document.querySelector(".ad-sidebar");
  var body = $("#artBody");
  if(!aside || !body) return;
  aside.classList.add("ad-in-article");
  var heads = body.querySelectorAll("h2");
  if(heads.length){
    /* Insert before the middle section heading: reader has scrolled
       through roughly half the article when the ad appears. */
    body.insertBefore(aside, heads[Math.floor(heads.length / 2)]);
  }else{
    body.appendChild(aside);
  }
}
function renderHome(){
  dockSidebarAd();
  syncArticleURL(null);
  applyTheme(null);
  setBanner("The Royal Editorial","Luxury, Stories & Trends — Curated for You","Fashion, beauty, home, games and the stories America is talking about — all in one elegant place.");
  var featured = ARTICLES.slice(0,3);
  var f = featured[0];
  $("#heroSection").innerHTML =
    '<div class="hero-feature" data-article="'+f.id+'">'+imgTag(f.image, f.title)
    + '<div class="hero-text"><span class="pill">'+esc(f.category)+' · Featured</span><h2>'+esc(f.title)+'</h2><p>'+esc(f.excerpt)+'</p><span class="read-more">Read the story →</span></div></div>'
    + '<div class="hero-side">' + featured.slice(1).map(function(a){
        return '<div class="hero-mini" data-article="'+a.id+'">'+imgTag(a.image, a.title)+'<div><span class="pill">'+esc(a.category)+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.date)+' · '+esc(a.readTime)+'</p></div></div>';
      }).join("") + '</div>';
  bindCards($("#heroSection"));
  $("#categoryGrid").innerHTML = CAT_ORDER.map(function(c){
    var n = ARTICLES.filter(function(a){ return a.category===c; }).length;
    return '<button class="cat-card" data-cat="'+esc(c)+'">'+imgTag(CATEGORIES[c].img, c)
      + '<span class="cat-info"><span class="cat-count">'+n+' stories</span><h3>'+esc(c)+'</h3><p>'+esc(CATEGORIES[c].desc)+'</p></span></button>';
  }).join("");
  $("#categoryGrid").querySelectorAll("[data-cat]").forEach(function(el){
    el.addEventListener("click", function(){ openCategory(el.getAttribute("data-cat")); });
  });
  var trending = ARTICLES.slice().sort(function(a,b){ return b.id - a.id; });
  renderGrid($("#trendingGrid"), trending);
  $("#feedCount").textContent = ARTICLES.length + " editor-picked stories across " + CAT_ORDER.length + " categories.";
  var foot = $("#footerCats"); foot.innerHTML = CAT_ORDER.map(function(c){ return '<li><a href="#" data-cat="'+esc(c)+'">'+esc(c)+'</a></li>'; }).join("");
  foot.querySelectorAll("[data-cat]").forEach(function(el){ el.addEventListener("click", function(e){ e.preventDefault(); openCategory(el.getAttribute("data-cat")); }); });
}

function openCategory(cat){
  dockSidebarAd();
  syncArticleURL(null);
  applyTheme(cat);
  setBanner(cat, CATEGORIES[cat].banner, CATEGORIES[cat].desc);
  $("#catEyebrow").textContent = cat + " · " + CATEGORIES[cat].banner;
  $("#catTitle").textContent = cat;
  $("#catDesc").textContent = CATEGORIES[cat].desc;
  renderGrid($("#categoryGridArticles"), ARTICLES.filter(function(a){ return a.category===cat; }));
  showView("categoryView");
  document.querySelectorAll(".main-nav a").forEach(function(a){ a.classList.toggle("active", a.getAttribute("data-cat")===cat); });
}

function openArticle(id){
  var a = ARTICLES.find(function(x){ return x.id===id; }); if(!a) return;
  applyTheme(a.category);
  setBanner(a.category, CATEGORIES[a.category].banner, CATEGORIES[a.category].desc);
  $("#artCat").textContent = a.category;
  $("#artTitle").textContent = a.title;
  $("#artDate").textContent = a.date; $("#artRead").textContent = a.readTime;
  var im = $("#artImage"); im.src = a.image; im.alt = a.title;
  im.onerror = function(){ this.onerror=null; this.src=FALLBACK_IMG; };
  var html = '<p class="lead"><strong>'+esc(a.excerpt)+'</strong></p><p>'+esc(a.intro||"")+'</p>';
  a.sections.forEach(function(s, i){
    html += '<h2>'+esc(s.h)+'</h2>';
    if(s.image){ html += '<figure>'+imgTag(s.image, s.h)+'<figcaption>'+esc(s.caption||s.h)+'</figcaption></figure>'; }
    html += '<p>'+esc(s.text)+'</p>';
    if(s.bullets && s.bullets.length){ html += '<ul>' + s.bullets.map(function(b){ return '<li>'+esc(b)+'</li>'; }).join("") + '</ul>'; }
  });
  /* Dock the ad out of the article first: setting innerHTML below would
     destroy it if it is still inside #artBody from a previous article. */
  dockSidebarAd();
  $("#artBody").innerHTML = html;
  /* Then move the same single ad node into the middle of this article. */
  moveSidebarAdIntoArticle();
  var related = ARTICLES.filter(function(x){ return x.category===a.category && x.id!==a.id; }).slice(0,3);
  if(related.length < 3){ related = related.concat(ARTICLES.filter(function(x){ return x.category!==a.category; }).slice(0, 3-related.length)); }
  renderGrid($("#relatedGrid"), related);
  showView("articleView");
  syncArticleURL(id);
}

function doSearch(q){
  dockSidebarAd();
  q = q.trim().toLowerCase();
  if(!q){ renderHome(); showView("homeView"); return; }
  var hits = ARTICLES.filter(function(a){
    return (a.title+" "+a.excerpt+" "+a.category+" "+a.intro).toLowerCase().indexOf(q) !== -1;
  });
  $("#searchTitle").textContent = 'Results for "' + q + '"';
  $("#searchMeta").textContent = hits.length + (hits.length===1 ? " story found" : " stories found");
  renderGrid($("#searchGrid"), hits);
  showView("searchView");
}

/* Modal pages */
var PAGES = {
  contact: '<h2>Contact Us</h2><p>We love hearing from our readers. Send us a story tip, a collaboration idea or a correction — the Editorial Team replies within a few business days.</p><p><strong>Editorial email:</strong> <a href="mailto:hello@aurelialuxe.com">hello@aurelialuxe.com</a></p><form class="contact-form" onsubmit="event.preventDefault(); this.innerHTML=\'<p><strong>Thank you!</strong> Your message has been noted. The Editorial Team will get back to you soon.</p>\';"><input type="text" placeholder="Your name" required><input type="email" placeholder="Your email" required><input type="text" placeholder="Subject"><textarea rows="5" placeholder="Your message…" required></textarea><button class="btn" type="submit">Send Message</button></form><p class="form-note">This form is a demo layout for GitHub Pages (static hosting). Connect it to a form service such as Formspree to receive real messages.</p>',
  privacy: '<h2>Privacy Policy</h2><p><em>Last updated: December 2026</em></p><p>Aurelia Luxe ("we", "us") respects your privacy. This policy explains what information we collect and how we use it.</p><h3>Information We Collect</h3><ul><li>Information you provide directly, such as your name and email when you contact us.</li><li>Automatically collected data, such as pages visited, browser type and approximate location, collected through analytics and cookies.</li></ul><h3>Cookies &amp; Advertising</h3><p>We may use cookies to remember your preferences and to measure traffic. Third-party vendors, including Google, may use cookies to serve ads based on your prior visits to this or other websites. Google\'s use of advertising cookies enables it and its partners to serve ads to you based on your visit. You may opt out of personalized advertising by visiting Google Ads Settings (adssettings.google.com) or www.aboutads.info/choices. We do not sell your personal information.</p><h3>Third-Party Services</h3><p>We may embed content or links from third parties (for example, image providers). Those services have their own privacy policies.</p><h3>Children\'s Privacy</h3><p>Our content is intended for readers aged 16 and older. We do not knowingly collect personal information from children under 13.</p><h3>Your Rights</h3><p>You may request access to, correction of, or deletion of your personal information by emailing hello@aurelialuxe.com.</p><h3>Changes</h3><p>We may update this policy from time to time; the updated date above will change accordingly.</p>',
  disclaimer: '<h2>Disclaimer</h2><p><em>Last updated: December 2026</em></p><h3>Editorial Content</h3><p>Articles on Aurelia Luxe are written for general information and entertainment. Reddit story articles are paraphrased from popular community discussions, with names and identifying details changed to protect privacy.</p><h3>Affiliate Disclosure</h3><p>Some links on this site may be affiliate links. If you buy through them, we may earn a small commission at no extra cost to you. This does not affect our editorial opinions.</p><h3>Health, Beauty &amp; Wellness</h3><p>Beauty, skincare, hair and weight-loss content is general information only and is not medical advice. Always consult a qualified professional before starting a new skincare routine, diet, supplement or exercise program, especially if you have a medical condition, are pregnant, or take medication. Results vary from person to person.</p><h3>Entertainment &amp; Games</h3><p>Game reviews and rankings reflect the Editorial Team\'s opinions at the time of writing and may change with updates and patches.</p><h3>No Guarantees</h3><p>We make no guarantees about results, earnings or outcomes from following any advice on this site. Use the information at your own discretion.</p>'
};
function openPage(name){
  $("#modalContent").innerHTML = PAGES[name] || "";
  $("#pageModal").hidden = false; document.body.style.overflow = "hidden";
}
function closeModal(){ $("#pageModal").hidden = true; document.body.style.overflow = ""; }

document.addEventListener("DOMContentLoaded", function(){
    var deepLink = /[?&]article=(\d+)/.exec(location.search || "");
  captureSidebarAdHome();
  renderHome();
  if(deepLink){ openArticle(+deepLink[1]); } // deep link: ?article=N opens that article
  document.querySelectorAll("[data-nav='home']").forEach(function(el){
    el.addEventListener("click", function(e){ e.preventDefault(); renderHome(); showView("homeView"); });
  });
  document.querySelectorAll(".main-nav [data-cat]").forEach(function(el){
    el.addEventListener("click", function(e){ e.preventDefault(); openCategory(el.getAttribute("data-cat")); });
  });
  $("#backHomeBtn").addEventListener("click", function(){ renderHome(); showView("homeView"); });
  $("#backFromArticleBtn").addEventListener("click", function(){ renderHome(); showView("homeView"); });
  $("#clearSearchBtn").addEventListener("click", function(){ $("#searchInput").value=""; renderHome(); showView("homeView"); });
  $("#searchInput").addEventListener("input", function(e){ doSearch(e.target.value); });
  document.querySelectorAll("[data-page]").forEach(function(el){
    el.addEventListener("click", function(e){ e.preventDefault(); openPage(el.getAttribute("data-page")); });
  });
  $("#modalClose").addEventListener("click", closeModal);
  $("#pageModal").addEventListener("click", function(e){ if(e.target.id==="pageModal") closeModal(); });
  document.addEventListener("keydown", function(e){ if(e.key==="Escape") closeModal(); });
  $("#menuToggle").addEventListener("click", function(){
    var nav = $("#mainNav"); nav.classList.toggle("open");
    this.setAttribute("aria-expanded", nav.classList.contains("open"));
  });
  // Close the mobile menu whenever a nav link is tapped, so the menu does not stay open over the content
  document.querySelectorAll(".main-nav a").forEach(function(el){
    el.addEventListener("click", function(){
      $("#mainNav").classList.remove("open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
    });
  });
});
})();
