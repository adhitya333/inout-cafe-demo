const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/motion-D_7QfLpi.js","assets/motion-BO1YPkXf.js"])))=>i.map(i=>d[i]);
true              &&(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
}());

const scriptRel = 'modulepreload';const assetsURL = function(dep) { return "/inout-cafe-demo/"+dep };const seen = {};const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (true               && deps && deps.length > 0) {
    let allSettled2 = function(promises) {
      return Promise.all(
        promises.map(
          (p) => Promise.resolve(p).then(
            (value) => ({ status: "fulfilled", value }),
            (reason) => ({ status: "rejected", reason })
          )
        )
      );
    };
    document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
    promise = allSettled2(
      deps.map((dep) => {
        dep = assetsURL(dep);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e = new Event("vite:preloadError", {
      cancelable: true
    });
    e.payload = err;
    window.dispatchEvent(e);
    if (!e.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function safeUrl(value, local = false) {
  if (typeof value !== 'string' || !value.trim()) return '';
  if (local && /^\/(?!\/)/.test(value)) return value;
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : ''; } catch { return ''; }
}
function menuGroups(content) {return (Array.isArray(content.menu) ? content.menu : []).map(group => ({ ...group, items: (Array.isArray(group.items) ? group.items : []).filter(item => typeof item.name === 'string' && item.name.trim()) })).filter(group => group.category && group.items.length);}
function reviewsOf(content) {return (Array.isArray(content.reviews) ? content.reviews : []).filter(review => review.text?.trim() && review.author?.trim());}
function contactOf(content) {
  const contact = content.contact || {};
  const result = Object.fromEntries(['address', 'hours', 'phone'].map(key => [key, typeof contact[key] === 'string' ? contact[key].trim() : '']));
  for (const key of ['whatsapp', 'instagram', 'reservationLink']) result[key] = safeUrl(contact[key]);
  result.mapEmbed = safeUrl(contact.mapEmbed);
  if (result.mapEmbed) {const u = new URL(result.mapEmbed);if (!['www.google.com', 'maps.google.com'].includes(u.hostname) || !u.pathname.startsWith('/maps')) result.mapEmbed = '';}
  return result;
}
function schemaFor(content) {
  const contact = contactOf(content), groups = menuGroups(content), reviews = reviewsOf(content);
  const origin = safeUrl(content.siteUrl).replace(/\/$/, ''), graph = [];
  if (Object.values(contact).some(Boolean)) {
    const business = {'@type':'CafeOrCoffeeShop', '@id':origin+'/#cafe', name:content.name};
    if(origin) business.url=origin;
    if(contact.address) business.address=contact.address;
    if(contact.phone) business.telephone=contact.phone;
    if(contact.instagram) business.sameAs=[contact.instagram];
    if(groups.length) business.hasMenu={'@id':origin+'/menu#menu'};
    if(reviews.length) business.review=reviews.map(r=>({'@type':'Review',author:{'@type':'Person',name:r.author},reviewBody:r.text,...(Number(r.rating)>=1&&Number(r.rating)<=5?{reviewRating:{'@type':'Rating',ratingValue:Number(r.rating),bestRating:5,worstRating:1}}:{})}));
    graph.push(business);
  }
  if(groups.length) graph.push({'@type':'Menu','@id':origin+'/menu#menu',name:content.name+' menu',hasMenuSection:groups.map(g=>({'@type':'MenuSection',name:g.category,hasMenuItem:g.items.map(item=>({'@type':'MenuItem',name:item.name,...(item.description?{description:item.description}:{}),...(item.image&&safeUrl(item.image,true)?{image:item.image.startsWith('/')?origin+item.image:item.image}:{}),...(item.price!==undefined&&item.currency?{offers:{'@type':'Offer',price:item.price,priceCurrency:item.currency}}:{})}))}))});
  return graph.length ? {'@context':'https://schema.org','@graph':graph} : null;
}

const app=document.querySelector('#app'),reduced=matchMedia('(prefers-reduced-motion: reduce)'),coarse=matchMedia('(pointer: coarse)');
const here=import.meta.url,base=new URL('..',here).pathname.replace(/\/$/,''); // '' at a domain root, '/repo' on GitHub Pages
let content,shots,motion,cleanup=()=>{},routeToken=0,navigating=false;
const positions=new Map();
try{[content,shots]=await Promise.all(['/content.json','/assets/manifest.json'].map(async url=>{const r=await fetch(base+url);if(!r.ok)throw new Error(url);return r.json();}));for(const s of Object.values(shots)){s.src=base+s.src;s.srcset=s.srcset.replaceAll('/assets/',base+'/assets/');}await start();}catch(error){console.error(error);app.innerHTML=`<main class="load-error"><h1>In-Out Cafe</h1><p>The café is taking a moment to load.</p><a href="${base}/">Try again ↗︎</a></main>`;}
function logo(cls='',sizes='140px'){return `<img class="brand ${cls}" src="${base}/assets/logo-light.webp" srcset="${base}/assets/logo-light-360.webp 360w, ${base}/assets/logo-light-720.webp 720w, ${base}/assets/logo-light.webp 1400w" sizes="${sizes}" alt="${escape(content.name)}" width="1400" height="315" decoding="async">`;}
function photo(id,cls='',eager=false,sizes='(max-width:700px) 90vw, 45vw'){const s=shots[id];return `<img class="${cls}" src="${s.src}" srcset="${s.srcset}" sizes="${sizes}" width="${s.width}" height="${s.height}" alt="${escape(s.alt)}" loading="${eager?'eager':'lazy'}" decoding="async" ${eager?'fetchpriority="high"':''} style="background-image:url('${s.lqip}');background-size:cover">`;}
function lines(items){return items.map(l=>`<span class="line-wrap"><span class="reveal-line">${escape(l)}</span></span>`).join('');}
function roundLink(href,text,extra=''){return `<a class="round-link ${extra}" href="${escape(href)}"><span class="circle" aria-hidden="true">↗︎</span><span>${escape(text)}</span></a>`;}
function onMenu(){return location.pathname.replace(/\/$/,'')===base+'/menu';}
function header(){const nav=content.navigation,contact=contactOf(content),c=content.copy,prefix=onMenu()?base+'/':'';return `<a class="brand-link" href="${base}/" aria-label="${escape(content.name)} home">${logo()}</a><nav aria-label="Main navigation"><a href="${prefix}#space">${escape(nav.space)}</a><a href="${prefix}#moments">${escape(nav.moments)}</a>${reviewsOf(content).length?`<a href="${prefix}#reviews">${escape(nav.reviews)}</a>`:''}${Object.values(contact).some(Boolean)?`<a href="${prefix}#visit">${escape(nav.visit)}</a>`:''}<a class="menu-link" href="${base}/menu" ${onMenu()?'aria-current="page"':''}>${escape(nav.menu)} <span aria-hidden="true">↗︎</span></a>${contact.reservationLink?`<a class="reservation-link" href="${escape(contact.reservationLink)}" target="_blank" rel="noopener noreferrer">${escape(c.reservationCta)} ↗︎</a>`:''}</nav>`;}
function home(){const c=content.copy;return `
<section class="hero" id="entrance" data-background="cafe-counter"><div class="hero-content"><p class="eyebrow reveal"><i></i>${escape(c.heroEyebrow)}</p><h1 aria-label="${escape(content.tagline)}">${c.heroLines.map((l,i)=>`<span class="line-wrap"><span class="hero-line ${i?'soft':''}">${i?`<em>${escape(l)}</em>`:escape(l)}</span></span>`).join('')}</h1><p class="hero-note reveal">${escape(c.heroNote)}</p><div class="hero-actions reveal"><a class="pill-link" href="${base}/menu">${escape(c.menuCta)} <span aria-hidden="true">↗︎</span></a>${roundLink('#space',c.heroCta)}</div></div><figure class="hero-card reveal">${photo('coffee-art','',true,'260px')}<figcaption class="micro">${escape(c.heroCardCaption)}</figcaption></figure><div class="hero-footer"><a class="scroll-cue" href="#space"><span class="scroll-line" aria-hidden="true"></span>${escape(c.scrollCue)}</a><span class="hero-coordinate">${escape(c.heroCoordinate)}</span><span class="hero-index">01 <span>/ 04</span></span></div></section>
${marquee()}
<section class="space-section section-pad" id="space" data-background="cafe-space"><div class="space-copy"><p class="eyebrow">${escape(c.spaceEyebrow)}</p><h2>${lines(c.spaceLines)}</h2><p class="section-note reveal">${escape(c.spaceNote)}</p><span class="small-rule reveal"></span><p class="micro reveal">${escape(c.spaceCaption)}</p></div><div class="space-composition"><figure class="portrait-panel reveal-panel" data-tilt>${photo('cafe-space','',false,'(max-width:700px) 80vw, 37vw')}<figcaption><span>${escape(c.spaceImageCaption)}</span><span>01 — 03</span></figcaption></figure><figure class="detail-panel reveal-panel" data-tilt>${photo('cafe-detail','',false,'(max-width:700px) 48vw, 23vw')}<span class="photo-corner" aria-hidden="true">↗︎</span></figure><span class="composition-outline" aria-hidden="true"></span></div></section>
${signature()}
<section class="moment-section" id="moments" data-background="cafe-detail"><div class="moment-image">${photo('cafe-detail','moment-photo',false,'100vw')}</div><div class="moment-shade"></div><div class="moment-copy"><p class="eyebrow">${escape(c.momentEyebrow)}</p><h2>${lines(c.momentLines)}</h2><p class="section-note reveal">${escape(c.momentNote)}</p></div><span class="moment-side micro">${escape(c.momentSide)}</span></section>
<section class="food-section section-pad" id="bites"><div class="section-heading"><div><p class="eyebrow">${escape(c.foodEyebrow)}</p><h2>${lines(c.foodLines)}</h2></div><div class="section-heading-aside"><p class="section-note">${escape(c.foodNote)}</p>${roundLink(base+'/menu',c.menuCta)}</div></div><div class="bento" role="group" aria-label="${escape(c.foodGalleryLabel)}">${['food-display','coffee-art','coffee-gold','coffee-cream','pastries','iced-latte'].map((id,i)=>`<a class="bento-item reveal" href="${base}/menu" data-cursor="view" aria-label="${escape(c.menuCta)} — ${escape(shots[id].alt)}">${photo(id,'',false,i===0?'(max-width:700px) 100vw, 50vw':'(max-width:700px) 50vw, 25vw')}<span class="card-arrow" aria-hidden="true">↗︎</span></a>`).join('')}</div></section>
${reviewsSection()}${visitSection()}
<section class="closing-section" data-background="cafe-counter"><p class="eyebrow reveal">${escape(c.closingEyebrow)}</p><h2 class="reveal">${escape(c.closingTitle)}</h2><a class="closing-brand reveal" href="#entrance" aria-label="${escape(c.backToTop)}">${logo('', '(max-width:700px) 90vw, 760px')}</a>${roundLink('#entrance',c.backToTop,'reveal')}</section>`;}
function marquee(){const items=content.copy.marquee||[];return items.length?`<div class="marquee" aria-hidden="true"><div class="marquee-track">${[...items,...items].map(t=>`<span>${escape(t)}</span><i>✦</i>`).join('')}</div></div>`:'';}
function signature(){const c=content.copy,keys=c.signatureKeys||[],items=menuGroups(content).flatMap(g=>g.items.filter(i=>keys.includes(i.imageKey)&&shots[i.imageKey]).map(i=>({...i,category:g.category})));return items.length?`<section class="signature-section section-pad" id="signature"><div class="section-heading"><div><p class="eyebrow">${escape(c.signatureEyebrow)}</p><h2>${lines(c.signatureLines)}</h2></div><div class="section-heading-aside"><p class="section-note">${escape(c.signatureNote)}</p>${roundLink(base+'/menu',c.menuCta)}</div></div><div class="signature-grid">${items.map(item=>`<a class="signature-card reveal" href="${base}/menu" data-cursor="view"><div class="signature-photo">${photo(item.imageKey,'',false,'(max-width:700px) 72vw, 30vw')}</div><div class="signature-meta"><div><span class="micro">${escape(item.category)}</span><h3>${escape(item.name)}</h3></div><span class="signature-arrow" aria-hidden="true">↗︎</span></div></a>`).join('')}</div></section>`:'';}
function menu(){const c=content.copy,groups=menuGroups(content);return `<section class="menu-page section-pad" data-background="cafe-counter"><a class="back-link" href="${base}/">←︎ <span>${escape(c.menuBack)}</span></a><p class="eyebrow">${escape(c.menuEyebrow)}</p><h1>${escape(c.menuTitle)}</h1>${groups.length?`<div class="category-tabs" role="group" aria-label="${escape(c.categoryLabel)}"><button class="category-tab active" data-category="all" aria-pressed="true">${escape(c.allCategories)}</button>${groups.map((g,i)=>`<button class="category-tab" data-category="${i}" aria-pressed="false">${escape(g.category)}</button>`).join('')}</div><div class="menu-grid" aria-live="polite"></div>`:`<div class="menu-empty"><div class="menu-empty-copy">${logo('', '110px')}<h2>${escape(c.menuEmptyTitle)}</h2><p class="section-note">${escape(c.menuEmptyText)}</p>${roundLink(base+'/',c.menuBack)}</div><figure class="menu-empty-photo">${photo('iced-latte','',true,'(max-width:700px) 85vw, 45vw')}<figcaption>${escape(c.menuPhotoCaption)}</figcaption></figure></div>`}</section>`;}
function renderMenuItems(category='all'){
  const container=document.querySelector('.menu-grid');
  if(!container)return;
  const c=content.copy;
  container.innerHTML=menuGroups(content).flatMap((group,index)=>(category==='all'||Number(category)===index)?group.items.map(item=>{
    const src=safeUrl(item.image,true);
    const image=item.imageKey&&shots[item.imageKey]
      ?photo(item.imageKey,'',false,'(max-width:700px) calc(100vw - 56px), 45vw')
      :src?`<img src="${escape(src)}" alt="${escape(item.alt||item.name)}" loading="lazy" decoding="async">`
      :`<span class="item-placeholder">${escape(c.imageFallback)}</span>`;
    return `<article class="menu-item"><div class="menu-item-photo">${image}</div><div class="menu-item-copy"><p class="micro">${escape(group.category)}</p><div class="menu-item-heading"><h2>${escape(item.name)}</h2>${item.price!==undefined&&item.price!==''?`<span class="price">${escape(item.currency||'')} ${escape(item.price)}</span>`:''}</div>${item.description?`<p>${escape(item.description)}</p>`:''}${Array.isArray(item.tags)&&item.tags.length?`<div class="tags">${item.tags.map(t=>`<span>${escape(t)}</span>`).join('')}</div>`:''}</div></article>`;
  }):[]).join('');
  container.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>img.replaceWith(Object.assign(document.createElement('span'),{className:'item-placeholder',textContent:c.imageFallback})),{once:true}));
}
function reviewsSection(){const reviews=reviewsOf(content);return reviews.length?`<section class="reviews-section section-pad" id="reviews"><p class="eyebrow">${escape(content.navigation.reviews)}</p><h2>${escape(content.copy.reviewsTitle)}</h2><div class="reviews-grid">${reviews.map(r=>`<figure class="review-card">${Number(r.rating)>=1&&Number(r.rating)<=5?`<span class="review-rating" aria-label="${Number(r.rating)} / 5">${'★'.repeat(Math.round(Number(r.rating)))}</span>`:''}<blockquote>${escape(r.text)}</blockquote><figcaption>${escape(r.author)}</figcaption></figure>`).join('')}</div></section>`:'';}
function visitSection(){const contact=contactOf(content),c=content.copy;return Object.values(contact).some(Boolean)?`<section class="visit-section section-pad" id="visit"><p class="eyebrow">${escape(content.navigation.visit)}</p><h2>${escape(c.visitTitle)}</h2><div class="visit-grid"><div>${contact.address?`<address>${escape(contact.address)}</address>`:''}${contact.hours?`<p class="contact-hours">${escape(contact.hours)}</p>`:''}${contact.phone?`<a class="contact-link" href="tel:${escape(contact.phone.replace(/[^+\d]/g,''))}">${escape(contact.phone)}</a>`:''}${contact.instagram?`<a class="contact-link" href="${escape(contact.instagram)}" target="_blank" rel="noopener noreferrer">Instagram ↗︎</a>`:''}${contact.whatsapp?roundLink(contact.whatsapp,c.whatsappCta):''}${contact.reservationLink?roundLink(contact.reservationLink,c.reservationCta):''}</div>${contact.mapEmbed?`<iframe src="${escape(contact.mapEmbed)}" title="${escape(content.name)} location" loading="lazy" referrerpolicy="no-referrer" allowfullscreen></iframe>`:''}</div></section>`:'';}
function footer(){return `<footer class="site-footer"><span>${escape(content.name)}</span><span>${escape(content.copy.footerNote)}</span><a href="${base}/menu">${escape(content.navigation.menu)} ↗︎</a>${content.copy.demoNote?`<p class="demo-note">${escape(content.copy.demoNote)}</p>`:''}</footer>`;}
function metadata(){document.title=`${onMenu()?content.copy.menuTitle+' · ':''}${content.name} — ${content.tagline}`;document.querySelector('meta[name="description"]').content=content.description;const origin=safeUrl(content.siteUrl).replace(/\/$/,'');for(const [kind,name,value]of [['property','og:title',document.title],['property','og:description',content.description],['property','og:image',origin+'/assets/og.jpg'],['property','og:url',origin+(onMenu()?'/menu':'/')],['name','twitter:title',document.title],['name','twitter:description',content.description],['name','twitter:image',origin+'/assets/og.jpg']]){let tag=document.head.querySelector(`meta[${kind}="${name}"]`);if(!tag){tag=document.createElement('meta');tag.setAttribute(kind,name);document.head.append(tag);}tag.content=value;}document.querySelector('#business-schema')?.remove();const schema=schemaFor(content);if(schema){const el=document.createElement('script');el.type='application/ld+json';el.id='business-schema';el.textContent=JSON.stringify(schema);document.head.append(el);}}
async function start(){app.innerHTML=`<div class="preloader" aria-hidden="true">${logo('', '200px')}<div class="loader-track"><span></span></div></div><div class="ambient" aria-hidden="true">${photo('cafe-counter','ambient-photo is-active',true,'100vw')}<img class="ambient-photo" alt="" decoding="async"><div class="ambient-shade"></div></div><div class="grain" aria-hidden="true"></div><div class="scroll-progress" aria-hidden="true"></div><div class="page-curtain" aria-hidden="true"></div><div class="custom-cursor" aria-hidden="true"><span></span></div><header class="site-header"></header><main id="main" tabindex="-1"></main><div id="footer-root"></div>`;await render();let loaded=0;await Promise.race([new Promise(r=>setTimeout(r,900)),Promise.all([document.querySelector('.ambient-photo'),document.querySelector('.preloader .brand')].map(async img=>{try{await img.decode();}catch{}loaded++;(document.querySelector('.loader-track span')||{style:{}}).style.transform=`scaleX(${loaded/2})`;}))]);document.querySelector('.preloader')?.classList.add('loaded');setTimeout(()=>document.querySelector('.preloader')?.remove(),650);
document.addEventListener('click',async event=>{const link=event.target.closest('a');if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==='_blank')return;const url=new URL(link.href,location.href);if(url.origin!==location.origin||![base+'/',base+'/menu',base+'/menu/'].includes(url.pathname))return;event.preventDefault();if(url.pathname.replace(/\/$/,'')===location.pathname.replace(/\/$/,'')){const target=url.hash&&document.getElementById(decodeURIComponent(url.hash.slice(1)));if(target){history.replaceState(null,'',url.pathname+url.hash);if(motion?.lenis)motion.lenis.scrollTo(target,{offset:-90});else target.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});}else if(!url.hash)window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});return;}await navigate(url.pathname+url.hash,true);});window.addEventListener('popstate',()=>navigate(location.pathname+location.hash,false));}
async function render(){const token=++routeToken;cleanup();motion=null;document.querySelector('.site-header').innerHTML=header();document.querySelector('.site-header').classList.remove('header-hidden');document.querySelector('#main').innerHTML=onMenu()?menu():home();document.querySelector('#footer-root').innerHTML=footer();document.body.classList.toggle('is-menu',onMenu());metadata();renderMenuItems();document.querySelectorAll('[data-category]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-category]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderMenuItems(button.dataset.category);}));try{const {setupMotion}=await __vitePreload(async () => { const {setupMotion} = await import('./motion-D_7QfLpi.js');return {setupMotion}},true              ?__vite__mapDeps([0,1]):void 0);if(token!==routeToken)return;const instance=await setupMotion({shots,reduced:reduced.matches,coarse:coarse.matches,menu:onMenu(),copy:content.copy});if(token!==routeToken){instance.destroy();return;}motion=instance;cleanup=()=>instance.destroy();}catch(error){console.warn('Using static presentation',error);}}
async function navigate(url,push){if(navigating)return;navigating=true;positions.set(location.pathname,window.scrollY);const curtain=document.querySelector('.page-curtain');curtain.classList.add('active');if(!reduced.matches)await new Promise(r=>setTimeout(r,360));if(push)history.pushState(null,'',url);await render();const hash=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)));const y=hash?hash.getBoundingClientRect().top+window.scrollY-90:push?0:positions.get(location.pathname)||0;if(motion?.lenis)motion.lenis.scrollTo(y,{immediate:true});else window.scrollTo(0,y);document.querySelector('#main').focus({preventScroll:true});curtain.classList.remove('active');navigating=false;}
