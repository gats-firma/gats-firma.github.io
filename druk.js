(()=>{
  const script = document.currentScript;
  const pdfUrl = (script && script.dataset.pdf) || "umowa.pdf";
  const fileName = (script && script.dataset.filename) || "GATS-umowa.pdf";
  const e = document.getElementById("printDoc");
  const i = document.getElementById("shareDoc");
  let n;
  async function c(){
    try{ await navigator.share({files:[n]}); }
    catch(t){ if(t.name !== "AbortError") location.href = pdfUrl; }
  }
  const a = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (e) {
    e.onclick = () => {
      if (a && n) return c();
      if (a || !window.print) { location.href = pdfUrl; return; }
      try { window.focus(); window.print(); }
      catch { location.href = pdfUrl; }
    };
  }
  Promise.all([...document.images].map(t => t.decode()))
    .then(() => { if (e) e.disabled = false; })
    .catch(() => { location.href = pdfUrl; });
  if (navigator.canShare) {
    fetch(pdfUrl)
      .then(t => t.blob())
      .then(t => {
        const o = new File([t], fileName, {type:"application/pdf"});
        if (t.type === "application/pdf" && navigator.canShare({files:[o]})) {
          n = o;
          if (i) { i.hidden = a; i.onclick = c; }
          if (a && e) e.textContent = "Udostępnij i drukuj";
        }
      })
      .catch(() => {});
  }
})();
