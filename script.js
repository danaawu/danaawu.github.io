/* Dana Wu portfolio — accessible navigation, carousel, editable copy. */
(() => {
  'use strict';
  const page = document.body.dataset.page;
  const config = window.DANA_SITE_CONFIG || {};
  const prefersLessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-current-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  document.querySelectorAll(`[data-nav="${page}"]`).forEach(el => { el.classList.add('is-current'); el.setAttribute('aria-current', 'page'); });

  const menu = document.getElementById('site-nav');
  const menuButton = document.querySelector('.mobile-menu-toggle');
  menuButton?.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  const workWrap = document.querySelector('.nav-work');
  const workButton = document.querySelector('.work-dropdown-toggle');
  workButton?.addEventListener('click', () => {
    const isOpen = workWrap.classList.toggle('is-open');
    workButton.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('click', ev => {
    if (workWrap && !workWrap.contains(ev.target)) {workWrap.classList.remove('is-open');workButton?.setAttribute('aria-expanded','false');}
    if (menu && menuButton && !menu.contains(ev.target) && !menuButton.contains(ev.target)) { menu.classList.remove('is-open'); menuButton.setAttribute('aria-expanded','false'); }
  });
  document.addEventListener('keydown', ev => {
    if(ev.key === 'Escape') {
      workWrap?.classList.remove('is-open'); workButton?.setAttribute('aria-expanded','false');
      menu?.classList.remove('is-open'); menuButton?.setAttribute('aria-expanded','false');
    }
  });

  // Editing: edits autosave in this browser; "SAVE PAGE FILE" exports a publishable HTML page.
  const editables = [...document.querySelectorAll('[data-edit-id]')];
  const editPrefix='dana-wu-draft-v2:';
  editables.forEach(el => {
    const key = editPrefix + el.dataset.editId;
    try { const text = window.localStorage.getItem(key); if (text !== null) el.textContent = text; } catch (_) {}
    el.addEventListener('input', () => { try { localStorage.setItem(key, el.textContent); } catch (_){} });
  });
  let editMode = false;
  const editButton = document.getElementById('edit-text-toggle');
  const notice = document.getElementById('editor-notice');
  let noticeTimeout;
  function flashNotice(text) {
    if(!notice) return;
    notice.textContent=text;notice.hidden=false;
    clearTimeout(noticeTimeout);
    noticeTimeout=setTimeout(() => {notice.hidden=true;}, 6500);
  }
  editButton?.addEventListener('click', () => {
    editMode = !editMode; document.body.classList.toggle('editing-mode',editMode);
    editables.forEach(el => { el.contentEditable = String(editMode); el.spellcheck = editMode; });
    editButton.setAttribute('aria-pressed',String(editMode));
    editButton.textContent = editMode ? '✓ FINISH EDITING' : '✎ EDIT TEXT';
    flashNotice(editMode ? 'Click any outlined text to edit it. Your changes save in this browser; choose SAVE PAGE FILE to download a publishable HTML copy.' : 'Text editing is off. Your changes are still saved in this browser.');
  });
  document.getElementById('export-page-button')?.addEventListener('click', () => {
    const clone = document.documentElement.cloneNode(true);
    clone.querySelector('body')?.classList.remove('editing-mode');
    clone.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
    // Persist user-visible edited text rather than only its localStorage value.
    clone.querySelectorAll('[data-edit-id]').forEach(el => {
      const live = document.querySelector(`[data-edit-id="${el.dataset.editId}"]`);
      if(live) el.textContent=live.textContent;
    });
    // Export About Me photo if one was uploaded as a browser preview.
    const photo = document.getElementById('about-photo');
    if(photo && photo.getAttribute('src')?.startsWith('data:')) {
      const inClone=clone.querySelector('#about-photo');
      if (inClone) {inClone.setAttribute('src',photo.getAttribute('src'));inClone.removeAttribute('onerror');inClone.removeAttribute('style');}
    }
    let markup = '<!doctype html>\n' + clone.outerHTML;
    const blob = new Blob([markup], {type:'text/html;charset=utf-8'});
    const url=URL.createObjectURL(blob), a=document.createElement('a');
    a.href=url; a.download=(location.pathname.split('/').pop()||'index.html');document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
    flashNotice('Saved this page as HTML. Replace the corresponding HTML file in your website folder before publishing. Keep the assets, styles.css, script.js and site-config.js files together.');
  });

  // Homepage orbit: one front card, two behind it on the same rotating ring.
  if(page === 'home') {
    const cards=[...document.querySelectorAll('.orbit-card')];
    const dots=[...document.querySelectorAll('.orbit-dot')];
    const orbit=document.querySelector('.orbit-wrap');
    let front=0, timer;
    function drawCarousel() {
      cards.forEach((card,i) => {
        card.classList.remove('is-front','is-right','is-left');
        const slot=(i-front+3)%3;
        card.classList.add(slot===0?'is-front':slot===1?'is-right':'is-left');
        card.tabIndex=slot===0?0:-1;
        card.setAttribute('aria-hidden',slot===0?'false':'true');
      });
      dots.forEach((dot,i) => {dot.classList.toggle('is-active',i===front);dot.setAttribute('aria-current',String(i===front));});
    }
    function changeCarousel(next){front=(next+cards.length)%cards.length;drawCarousel();}
    function stopAuto(){clearInterval(timer);}
    function startAuto(){stopAuto();if(!prefersLessMotion) timer=setInterval(()=>changeCarousel(front+1),5000);}
    drawCarousel();startAuto();
    orbit?.addEventListener('mouseenter',stopAuto);
    orbit?.addEventListener('mouseleave',startAuto);
    orbit?.addEventListener('focusin',stopAuto);
    orbit?.addEventListener('focusout',e=>{if(!orbit.contains(e.relatedTarget))startAuto();});
    document.querySelectorAll('[data-orbit-direction]').forEach(btn => btn.addEventListener('click',()=>{changeCarousel(front+(btn.dataset.orbitDirection==='next'?1:-1));startAuto();}));
    dots.forEach((dot,i)=>dot.addEventListener('click',()=>{changeCarousel(i);startAuto();}));
    let startX=null;
    orbit?.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;stopAuto();},{passive:true});
    orbit?.addEventListener('touchend',e=>{if(startX!==null){const delta=e.changedTouches[0].clientX-startX;if(Math.abs(delta)>45)changeCarousel(front+(delta<0?1:-1));startX=null;}startAuto();},{passive:true});
    orbit?.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){changeCarousel(front+1);e.preventDefault();}if(e.key==='ArrowLeft'){changeCarousel(front-1);e.preventDefault();}});


  }

  // About Me photo carousel: keep all five images inside the existing Polaroid.
  if (page === 'about') {
    const gallery = document.getElementById('about-photo-holder');
    const slides = [...document.querySelectorAll('[data-about-slide]')];
    const dots = [...document.querySelectorAll('[data-about-dot]')];
    let current = 0;
    let timer;
    const goTo = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === current);
        dot.setAttribute('aria-current', String(i === current));
      });
    };
    const stop = () => { window.clearInterval(timer); timer = undefined; };
    const play = () => {
      stop();
      if (!prefersLessMotion && !document.hidden && !gallery.matches(':hover') && !gallery.contains(document.activeElement)) {
        timer = window.setInterval(() => goTo(current + 1), 5200);
      }
    };
    gallery.querySelectorAll('[data-about-direction]').forEach(button => {
      button.addEventListener('click', () => {
        goTo(current + (button.dataset.aboutDirection === 'next' ? 1 : -1));
        play();
      });
    });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); play(); }));
    gallery.addEventListener('mouseenter', stop);
    gallery.addEventListener('mouseleave', play);
    gallery.addEventListener('focusin', stop);
    gallery.addEventListener('focusout', event => { if (!gallery.contains(event.relatedTarget)) play(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else play(); });
    gallery.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(current + (event.key === 'ArrowRight' ? 1 : -1));
        play();
      }
    });
    let touchX = null;
    gallery.addEventListener('touchstart', event => { touchX = event.touches[0].clientX; stop(); }, {passive:true});
    gallery.addEventListener('touchend', event => {
      if (touchX !== null) {
        const diff = event.changedTouches[0].clientX - touchX;
        if (Math.abs(diff) > 42) goTo(current + (diff < 0 ? 1 : -1));
      }
      touchX = null;
      play();
    }, {passive:true});
    goTo(0);
    play();
  }

  // The Work tabs use normal links and URLs, so they can be shared and reloaded.
  if(page === 'work') {
    const overview=document.getElementById('work-overview');
    const detailViews=[...document.querySelectorAll('[data-detail-view]')];
    function changeWorkRoute(){
      const slug=location.hash.slice(1).toLowerCase();
      const match=detailViews.find(s=>s.dataset.detailView===slug);
      overview.hidden=!!match;
      if(slug!=='class-montage')document.querySelector('#videography-video-frame video')?.pause();
      detailViews.forEach(s=>{s.hidden=s!==match;});
      if(match)document.title=`${match.querySelector('h2')?.textContent||'Work'} · Dana Wu`;
      else document.title='My Work · Dana Wu';
      window.scrollTo({top:0,behavior:'instant'});
    }
    window.addEventListener('hashchange',changeWorkRoute);changeWorkRoute();

    // Photography lightbox: every photograph is viewable full-size without cropping.
    const photoLinks=[...document.querySelectorAll('[data-photo-full]')];
    const photoDialog=document.getElementById('photography-lightbox');
    const photoLarge=document.getElementById('photography-lightbox-image');
    const photoCounter=document.getElementById('photography-lightbox-count');
    let activePhoto=0;
    function showPhoto(index){
      if(!photoLinks.length||!photoLarge)return;
      activePhoto=(index+photoLinks.length)%photoLinks.length;
      const target=photoLinks[activePhoto];
      photoLarge.src=target.dataset.photoFull;
      photoLarge.alt=target.dataset.photoAlt || target.querySelector('img')?.alt || 'Enlarged photograph';
      if(photoCounter)photoCounter.textContent=`${String(activePhoto+1).padStart(2,'0')} / ${String(photoLinks.length).padStart(2,'0')}`;
    }
    photoLinks.forEach((link,index)=>link.addEventListener('click',event=>{
      if(!photoDialog || typeof photoDialog.showModal!=='function')return; // ordinary image links remain a fallback
      event.preventDefault();showPhoto(index);
      if(!photoDialog.open)photoDialog.showModal();
    }));
    document.getElementById('photography-lightbox-close')?.addEventListener('click',()=>photoDialog?.close());
    photoDialog?.querySelectorAll('[data-photo-direction]').forEach(button=>button.addEventListener('click',()=>showPhoto(activePhoto+(button.dataset.photoDirection==='next'?1:-1))));
    photoDialog?.addEventListener('click',event=>{if(event.target===photoDialog)photoDialog.close();});
    document.addEventListener('keydown',event=>{
      if(!photoDialog?.open)return;
      if(event.key==='ArrowRight'){showPhoto(activePhoto+1);event.preventDefault();}
      else if(event.key==='ArrowLeft'){showPhoto(activePhoto-1);event.preventDefault();}
    });

    // Class montage in the Videography tab; configured separately from Digital Story.
    const montageFrame=document.getElementById('videography-video-frame');
    const montagePlaceholder=document.getElementById('videography-video-placeholder');
    const montageUrl=String(config.videographyVideoUrl||'').trim();
    if(montageFrame && montageUrl && !/^javascript:/i.test(montageUrl)) {
      const vid=document.createElement('video');
      vid.controls=true;vid.playsInline=true;vid.preload='metadata';
      vid.src=montageUrl;vid.poster='assets/videography/class-montage-poster.jpg';
      vid.addEventListener('loadedmetadata',()=>{if(montagePlaceholder)montagePlaceholder.hidden=true;});
      vid.addEventListener('error',()=>{vid.remove();if(montagePlaceholder)montagePlaceholder.hidden=false;});
      montageFrame.appendChild(vid);
    }

    // Optional media URLs are configured in site-config.js; no upload forms are
    // exposed to visitors. Empty URLs leave clear, presentable placeholders.
    const frame=document.getElementById('story-video-frame');
    const videoPlaceholder=document.getElementById('story-video-placeholder');
    const videoUrl=String(config.digitalStoryVideoUrl||'').trim();
    function youtubeId(input) {
      try {
        const url=new URL(input,window.location.href);
        const host=url.hostname.toLowerCase();
        if(host==='youtu.be'||host==='www.youtu.be') return url.pathname.split('/')[1]||'';
        if(['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(host)) {
          return url.searchParams.get('v')||(url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)||[])[1]||'';
        }
      } catch(_) {}
      return '';
    }
    if(frame&&videoUrl) {
      const id=youtubeId(videoUrl);
      const safeId=/^[A-Za-z0-9_-]{11}$/.test(id)?id:null;
      if(safeId) {
        const iframe=document.createElement('iframe');
        iframe.src=`https://www.youtube-nocookie.com/embed/${safeId}`;
        iframe.title='Digital story video'; iframe.loading='lazy';
        iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.setAttribute('allowfullscreen','');
        frame.appendChild(iframe);
        videoPlaceholder.hidden=true;
      }else if(!/^javascript:/i.test(videoUrl)){
        const video=document.createElement('video');
        video.controls=true;video.playsInline=true;video.preload='metadata';
        video.poster='assets/organza-placeholder.webp';
        video.src=videoUrl;
        video.addEventListener('loadedmetadata',()=>{videoPlaceholder.hidden=true;});
        video.addEventListener('error',()=>{video.remove();videoPlaceholder.hidden=false;});
        frame.appendChild(video);
      }
    }
    [1,2].forEach(index=>{
      const card=document.getElementById(`story-infographic-${index}`);
      if(!card)return;
      if(index===2&&config.showSecondInfographic===false){card.hidden=true;return;}
      const asset=String(config[`digitalStoryInfographic${index}`]||'').trim();
      if(!asset||/^javascript:/i.test(asset))return;
      const stage=card.querySelector('.story-infographic-image');
      const img=document.createElement('img');
      img.alt=index===1?'The Journey to Motherhood infographic on infertility prevalence, fertility treatment, and preterm twin births':`Digital story infographic ${index}`;
      img.loading='lazy';
      img.addEventListener('load',()=>{stage.querySelector('.story-infographic-placeholder').hidden=true;});
      img.addEventListener('error',()=>{img.remove();});
      stage.appendChild(img);img.src=asset;
    });
    if(config.showSecondInfographic===false)document.getElementById('story-infographic-grid')?.classList.add('is-single');
  }
  if(page === 'contact') {
    const form = document.getElementById('contact-form');
    const message = document.getElementById('form-message');
    const linkedIn=document.getElementById('linkedin-link');
    if(config.linkedInUrl && /^https:\/\//.test(config.linkedInUrl)) {
      linkedIn.href=config.linkedInUrl;linkedIn.target='_blank';linkedIn.rel='noopener noreferrer';
    }else{
      linkedIn?.addEventListener('click',ev=>{ev.preventDefault();message.textContent='LinkedIn profile link is not set yet. Add your URL to site-config.js.';});
    }
    form?.addEventListener('submit', async ev=>{
      ev.preventDefault();
      if(!form.reportValidity()) return;
      const endpoint=String(config.formspreeEndpoint||form.action||'').trim();
      if(!/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint)) {
        message.textContent='The contact form has not been configured yet.';
        return;
      }
      const button=form.querySelector('[type="submit"]');
      if(button) button.disabled=true;
      message.textContent='Sending your message…';
      try {
        const response=await fetch(endpoint,{
          method:'POST',
          body:new FormData(form),
          headers:{'Accept':'application/json'}
        });
        if(!response.ok) throw new Error('Unable to submit the form');
        message.textContent='Thank you! Your message was sent.';
        form.reset();
      } catch(error) {
        message.textContent='Your message could not be sent. Please try again shortly.';
      } finally {
        if(button) button.disabled=false;
      }
    });
  }
})();
