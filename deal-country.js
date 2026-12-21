window.DealCountry = (() => {
  const codes = 'AD AL AM AT AZ BA BE BG BY CH CY CZ DE DK EE ES FI FR GB GE HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS RU SE SI SK SM TR UA VA XK'.split(' ');
  const names = new Intl.DisplayNames(['el'], {type:'region'});
  const name = code => code === 'CZ' ? 'Τσεχία' : names.of(code);
  function resolve(row) {
    if (codes.includes(row.country_code)) return row.country_code;
    try {
      const suffix = new URL(row.listing_url).hostname.split('.').pop().toUpperCase();
      if (suffix === 'UK') return 'GB';
      if (codes.includes(suffix)) return suffix;
    } catch {}
    return 'DE';
  }
  function paint(node, code) {
    node.title = name(code);
    if (code === 'CZ') {
      node.style.background = 'linear-gradient(white 50%,#d7141a 50%)';
      const wedge = document.createElement('span');
      wedge.style.cssText='display:block;width:54%;height:100%;background:#11457e;clip-path:polygon(0 0,100% 50%,0 100%)';
      node.append(wedge);
    } else if (code !== 'DE' && !(node.classList.contains('home-pick-flag') && ['FR','IT','NL','BE','AT','CH'].includes(code))) {
      const img = new Image();
      img.alt = code;
      img.referrerPolicy = 'no-referrer';
      img.style.cssText = 'display:block;width:100%;height:100%;object-fit:fill';
      img.onerror = () => {node.textContent=code;node.style.font='bold 9px/12px sans-serif'};
      img.src = 'https://flagcdn.com/w40/'+code.toLowerCase()+'.png';
      node.append(img);
    }
    return node;
  }
  return {codes,name,resolve,paint};
})();
