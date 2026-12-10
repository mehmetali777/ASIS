import "./style.css";

document.querySelector("#root").innerHTML = `
<main class="app">
  <header><div class="orb">A</div><div><h1>A.S.I.S.</h1><p>ADVANCED SMART INTELLIGENCE SYSTEM</p></div><span class="status">● ÇEVRİM İÇİ</span></header>
  <section class="welcome"><small>SİSTEM HAZIR</small><h2>Nasıl yardımcı olabilirim?</h2><p>Komutunu yaz veya mikrofonu kullan.</p></section>
  <section id="messages" class="messages"><div class="bubble bot">A.S.I.S. çevrimiçi. Size nasıl yardımcı olabilirim?</div></section>
  <form id="form"><input id="prompt" autocomplete="off" placeholder="A.S.I.S.'e bir şey sor..." required><button>Gönder</button></form>
  <footer>A.S.I.S. • Kişisel yapay zekâ asistanı</footer>
</main>`;
const form = document.querySelector("#form");
const input = document.querySelector("#prompt");
const messages = document.querySelector("#messages");
function add(text, who) { const el=document.createElement("div"); el.className="bubble "+who; el.textContent=text; messages.append(el); messages.scrollTop=messages.scrollHeight; return el; }
form.addEventListener("submit", async e => {
 e.preventDefault(); const prompt=input.value.trim(); if(!prompt)return;
 add(prompt,"user"); input.value=""; const wait=add("Yanıt hazırlanıyor...","bot");
 try { const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:prompt})}); const data=await r.json(); wait.textContent=data.reply || data.error || "Yanıt alınamadı."; }
 catch { wait.textContent="Sunucuya bağlanılamadı. Yayın ayarlarını kontrol edin."; }
});
if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(()=>{});
