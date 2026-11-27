// Utilidades compartidas + Paquita reactiva. Imágenes en la carpeta img/
const $=id=>document.getElementById(id);
function shuf(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const PQ={n:"img/paquita_neutra.png",f:"img/paquita_feliz.png",e:"img/paquita_enfadada.png"};let pt;
// s = "n" neutra, "f" feliz, "e" enfadada. Vuelve sola a neutra a los 2,5 s salvo si fijo=true.
function paquita(s,fijo){const i=$("pq");if(!i)return;i.src=PQ[s];clearTimeout(pt);if(s!=="n"&&!fijo)pt=setTimeout(()=>paquita("n"),2500)}
function sello(ok){const s=$("s");s.className="sello "+(ok?"ok":"ko");s.textContent=ok?"APROBADO":"REVISAR";void s.offsetWidth;s.classList.add("on");paquita(ok?"f":"e",ok)}
function say(t){$("m").textContent=t}
const PAQ='<div class="paq"><img id="pq" src="img/paquita_neutra.png" alt="Paquita"><div id="m" aria-live="polite"></div></div>';
