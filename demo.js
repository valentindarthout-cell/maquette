(function(){
var q=new URLSearchParams(location.search);
function g(k){return (q.get(k)||'').trim().slice(0,120)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var N=g('n')||'Votre plombier',V=g('v')||'votre ville';
var host=document.querySelector('#maquette .stage');
if(!host)return;
var css=document.createElement('style');
css.textContent='\
.dm-h{display:flex;align-items:center;gap:10px;margin:34px 0 12px}.dm-h b{width:30px;height:30px;border-radius:50%;background:#12304F;color:#fff;display:grid;place-items:center;font-size:14px;flex:none}.dm-h h3{margin:0;font-size:20px}.dm-h span{font-size:13px;color:#5b6675}\
.dm-hint{background:#fff7e0;border:1px solid #f0e2b0;color:#6a5200;border-radius:12px;padding:10px 14px;font-size:14px;margin:0 0 16px}\
.dm-form select,.dm-form input[type=text],.dm-form input[type=tel]{padding:10px;border:1px solid #cfd9e6;border-radius:9px;font:inherit;font-size:14px;width:100%;background:#fff}\
.dm-form label.u{display:flex;gap:8px;align-items:center;font-size:14px}\
.dm-phone{background:#0e1a2f;border-radius:28px;padding:12px;max-width:310px;margin:0 auto;box-shadow:0 18px 44px #12203a33}\
.dm-screen{background:#e9eef5;border-radius:18px;padding:14px;min-height:300px;font-size:13px}\
.dm-lock{text-align:center;color:#5b6675;padding-top:70px;font-size:13px}.dm-lock big{display:block;font-size:34px;color:#1b2430;font-weight:300}\
.dm-n{background:#fff;border-radius:14px;padding:11px 12px;box-shadow:0 6px 16px #12203a22;margin-bottom:10px;animation:dmin .35s ease}\
@keyframes dmin{from{transform:translateY(-14px);opacity:0}to{transform:none;opacity:1}}\
.dm-n .t{font-weight:700;display:flex;justify-content:space-between;gap:8px}.dm-n .t em{font-style:normal;color:#8a95a3;font-weight:400;font-size:11px}\
.dm-n.wa{border-left:4px solid #25d366}.dm-n .u{display:inline-block;background:#fde8e8;color:#b42318;border-radius:10px;padding:1px 7px;font-size:11px;font-weight:700;margin-left:4px}\
.dm-n .b{display:flex;gap:6px;margin-top:8px}.dm-n .b button{flex:1}\
.dm-btn{border:0;border-radius:9px;padding:8px 10px;font-weight:700;font-size:13px;cursor:pointer;background:#12304F;color:#fff;font-family:inherit}.dm-btn.g{background:#25d366}.dm-btn.o{background:#FFC61A;color:#0B1F36}.dm-btn.l{background:#e8edf2;color:#0B1F36}.dm-btn:disabled{opacity:.5;cursor:default}\
.dm-card{background:#fff;border:1px solid #dfe6ef;border-radius:18px;padding:18px;box-shadow:0 8px 24px #12203a10}\
.dm-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}.dm-stats div{background:#f4f7fb;border-radius:12px;padding:10px;text-align:center}.dm-stats b{display:block;font-size:22px}.dm-stats span{font-size:12px;color:#5b6675}\
.dm-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid #eef2f7;font-size:14px}.dm-row:last-child{border:0}.dm-row small{display:block;color:#5b6675}\
.dm-row.new{background:#f0f8ff;border-radius:10px;animation:dmin .4s ease}\
.dm-st{font-size:12px;font-weight:700;border-radius:999px;padding:3px 10px;white-space:nowrap}.dm-st.a{background:#fff1e3;color:#b85300}.dm-st.b{background:#e5effa;color:#12304F}.dm-st.c{background:#e8f7ef;color:#14935c}\
.dm-chat{background:#f4f7fb;border-radius:14px;padding:12px;min-height:150px;max-height:340px;overflow:auto;display:grid;gap:8px;align-content:start}\
.dm-m{max-width:86%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.4;animation:dmin .3s ease}.dm-m.ai{background:#fff;border:1px solid #dfe6ef;justify-self:start}.dm-m.cl{background:#12304F;color:#fff;justify-self:end}.dm-m small{display:block;font-size:11px;opacity:.7;margin-bottom:2px}\
.dm-two{display:grid;grid-template-columns:1.2fr 1fr;gap:18px;align-items:start}@media(max-width:860px){.dm-two{grid-template-columns:1fr}}\
.dm-ag{background:#e8f7ef;border:1px solid #bfe6d1;border-radius:14px;padding:12px;font-size:14px;animation:dmin .4s ease}\
.dm-prem{display:inline-block;background:#fff1e3;color:#b85300;font-size:11px;font-weight:700;border-radius:999px;padding:2px 9px;margin-left:6px}\
.dm-toast{position:fixed;left:50%;bottom:76px;transform:translateX(-50%);background:#12203a;color:#fff;padding:10px 16px;border-radius:12px;font-size:14px;z-index:50;max-width:90%}';
document.head.appendChild(css);

/* ---- step 1 : formulaire ---- */
var needs=['Fuite ou dépannage urgent','Chauffe-eau','Chaudière / chauffage','Salle de bain','Autre'];
var f=document.getElementById('f');
f.className='dm-form';
f.innerHTML='<select id="dmNeed">'+needs.map(function(x){return '<option>'+esc(x)+'</option>'}).join('')+'</select>\
<input type="text" id="dmName" value="Mme Dupuy" aria-label="Nom">\
<input type="tel" id="dmTel" value="06 12 34 56 78" aria-label="Téléphone">\
<label class="u"><input type="checkbox" id="dmUrg"> C\'est urgent</label>\
<button class="btn b3" type="submit" style="padding:11px">Envoyer ma demande</button>\
<div class="ok" id="ok">Demande envoyée ! Regardez le téléphone à droite.</div>';
var lead=document.querySelector('#maquette .lead');
if(lead){var hint=document.createElement('div');hint.className='dm-hint';hint.innerHTML='<b>Étape 1 · Essayez vous-même :</b> vous jouez le client. Envoyez la demande de devis sur le site à gauche et voyez ce que vous recevez à droite, puis dans votre tableau de bord.';lead.insertAdjacentElement('afterend',hint)}

/* ---- phone ---- */
var side=document.querySelector('#maquette .side');
side.innerHTML='<div class="dm-phone"><div class="dm-screen" id="dmScr"></div></div><div class="cap">Votre téléphone (simulation)</div>';
var scr=document.getElementById('dmScr');
function idle(){scr.innerHTML='<div class="dm-lock"><big>'+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})+'</big>Aucune nouvelle demande.<br>Envoyez le formulaire du site à gauche.</div>'}
idle();

/* ---- step 2/3 : dashboard ---- */
var wrap=host.parentNode;
var dash=document.createElement('div');
dash.innerHTML='<div class="dm-h"><b>2</b><h3>Vous suivez toutes vos demandes</h3><span>Tableau de bord (exemple)</span></div>\
<div class="dm-card"><div class="dm-stats"><div><b id="dmS1">12</b><span>demandes ce mois-ci</span></div><div><b id="dmS2">3</b><span>à rappeler</span></div><div><b id="dmS3">5</b><span>chantiers gagnés</span></div></div><div id="dmList"></div></div>';
wrap.appendChild(dash);
var rows=[{n:'M. Faure',d:'Chaudière · '+V,s:1},{n:'Mme Roux',d:'Salle de bain · '+V,s:2}];
var counts={tot:12};
var STL=[['À rappeler','a','J\'ai rappelé le client'],['Devis envoyé','b','Devis accepté'],['Chantier gagné','c','']];
function renderList(){
  var h='';rows.forEach(function(r,i){h+='<div class="dm-row'+(r.nw?' new':'')+'"><div><b>'+esc(r.n)+'</b><small>'+esc(r.d)+'</small></div><div style="display:flex;gap:8px;align-items:center"><span class="dm-st '+STL[r.s][1]+'">'+STL[r.s][0]+(r.s===2?' 🎉':'')+'</span>'+(STL[r.s][2]?'<button class="dm-btn l" data-i="'+i+'">'+STL[r.s][2]+'</button>':'')+'</div></div>'});
  document.getElementById('dmList').innerHTML=h;
  var rap=2,won=4;rows.forEach(function(r){if(r.s===0)rap++;if(r.s===2)won++});
  document.getElementById('dmS1').textContent=counts.tot;document.getElementById('dmS2').textContent=rap;document.getElementById('dmS3').textContent=won;
}
document.getElementById('dmList').addEventListener('click',function(e){var b=e.target.closest('button[data-i]');if(!b)return;var r=rows[+b.dataset.i];if(r.s<2){r.s++;r.nw=false;renderList();if(r.s===2)toast('Chantier gagné : la demande est passée en « gagné ».')}});
function toast(t){var d=document.createElement('div');d.className='dm-toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}
renderList();

/* ---- submit ---- */
f.addEventListener('submit',function(ev){
  ev.preventDefault();
  var need=document.getElementById('dmNeed').value,name=document.getElementById('dmName').value.trim()||'Client',tel=document.getElementById('dmTel').value.trim()||'06 00 00 00 00',urg=document.getElementById('dmUrg').checked;
  scr.innerHTML='<div class="dm-lock" style="padding-top:110px">Réception…</div>';
  setTimeout(function(){
    scr.innerHTML='<div class="dm-n wa"><div class="t"><span>💬 WhatsApp · Nouvelle demande'+(urg?'<span class="u">URGENT</span>':'')+'</span><em>maintenant</em></div><div style="margin-top:6px"><b>'+esc(name)+'</b> · '+esc(V)+'<br>'+esc(need)+'<br>📞 '+esc(tel)+'</div><div class="b"><button class="dm-btn g" data-a="wa">Répondre</button><button class="dm-btn" data-a="call">Rappeler</button></div></div><div class="dm-n"><div class="t"><span>✅ Reçu dans votre tableau de bord</span></div><div style="color:#5b6675;margin-top:4px">Voir plus bas (étape 2).</div></div>';
    rows.unshift({n:name,d:need+' · '+V+(urg?' · urgent':''),s:0,nw:true});counts.tot++;renderList();
    dash.scrollIntoView({behavior:'smooth',block:'nearest'});
  },900);
});
scr.addEventListener('click',function(e){var b=e.target.closest('button[data-a]');if(!b)return;toast(b.dataset.a==='wa'?'Dans la vraie vie : ça ouvre WhatsApp avec le client.':'Dans la vraie vie : ça lance l\'appel vers le client.')});

/* ---- step 3 : assistant ---- */
var ai=document.createElement('div');
ai.innerHTML='<div class="dm-h"><b>3</b><h3>Même vos appels manqués sont traités <span class="dm-prem">Premium · sur demande</span></h3></div>\
<div class="dm-two"><div class="dm-card"><p style="margin:0 0 10px;color:#5b6675;font-size:14px">Vous êtes sous un évier, le téléphone sonne. L\'assistant répond à votre place, prend le besoin et propose un créneau.</p><div class="dm-chat" id="dmChat"><div style="color:#8a95a3;font-size:13px">La conversation apparaîtra ici.</div></div><div style="margin-top:12px"><button class="dm-btn o" id="dmGo">▶ Lancer la démo de l\'appel</button></div><p style="margin:10px 0 0;font-size:12px;color:#8a95a3">Exemple simulé. Dans la réalité, l\'assistant précise qu\'il est un assistant virtuel.</p></div>\
<div class="dm-card" id="dmAg"><b>📅 Votre agenda</b><p style="margin:8px 0 0;color:#5b6675;font-size:14px">Le rendez-vous pris par l\'assistant apparaîtra ici, avec un résumé envoyé sur votre téléphone.</p></div></div>';
wrap.appendChild(ai);
var script=[['ai','Bonjour, vous êtes bien chez '+N+'. Je suis l\'assistant virtuel : l\'équipe est en intervention. Comment puis-je vous aider ?'],['cl','J\'ai une fuite sous mon évier, ça coule beaucoup.'],['ai','Je comprends, c\'est noté comme urgent. Quelle est votre adresse ?'],['cl','12 rue des Lilas, à '+V+'.'],['ai','Merci. Je peux proposer demain à 9 h ou à 14 h.'],['cl','9 h, c\'est parfait.'],['ai','C\'est noté : demain 9 h, 12 rue des Lilas. Vous recevrez un SMS de confirmation. Bonne journée !']];
var go=document.getElementById('dmGo'),chat=document.getElementById('dmChat');
go.addEventListener('click',function(){
  go.disabled=true;chat.innerHTML='';document.getElementById('dmAg').innerHTML='<b>📅 Votre agenda</b><p style="margin:8px 0 0;color:#5b6675;font-size:14px">En attente…</p>';
  var i=0;(function step(){
    if(i>=script.length){
      document.getElementById('dmAg').innerHTML='<b>📅 Votre agenda</b><div class="dm-ag" style="margin-top:10px"><b>Demain · 9 h 00</b><br>Fuite sous évier (urgent)<br>12 rue des Lilas, '+esc(V)+'<br><span style="color:#14935c;font-weight:700">✔ Confirmé par l\'assistant</span></div><p style="margin:10px 0 0;font-size:13px;color:#5b6675">📲 Résumé envoyé sur votre téléphone : « Fuite sous évier, 12 rue des Lilas, demain 9 h. »</p>';
      go.disabled=false;go.textContent='↻ Rejouer la démo';return}
    var s=script[i++],d=document.createElement('div');d.className='dm-m '+s[0];d.innerHTML='<small>'+(s[0]==='ai'?'Assistant':'Client')+'</small>'+esc(s[1]);chat.appendChild(d);chat.scrollTop=chat.scrollHeight;setTimeout(step,1300);
  })();
});
})();
