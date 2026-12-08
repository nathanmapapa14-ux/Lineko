(function(){
var K='lineko-lastbk',C={};
function $(i){return document.getElementById(i)}
window.LBK={
init:function(c){C=c;
 try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});},
days:function(){var t=+localStorage.getItem(K)||0;return t?Math.floor((Date.now()-t)/864e5):null},
banner:function(){var d=LBK.days();if(!C.has()||(d!==null&&d<7))return'';
 return'<div class="card" onclick="LBK.open()" style="border-color:var(--am)"><b class="am">💾 Sauvegarde conseillée</b><br><span class="mu">'+(d===null?'Aucune sauvegarde faite.':'Dernière sauvegarde il y a '+d+' jours.')+' Touchez ici.</span></div>'},
file:function(){return new File([JSON.stringify(C.get())],C.name+'-'+new Date().toISOString().slice(0,10)+'.json',{type:'application/json'})},
mark:function(){try{localStorage.setItem(K,Date.now())}catch(e){}},
save:function(){var f=LBK.file(),a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();LBK.mark();LBK.open()},
send:function(){var f=LBK.file();if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:f.name}).then(function(){LBK.mark();LBK.open()}).catch(function(){});else LBK.save()},
pick:function(e){var f=e.target.files[0],r=new FileReader();if(!f)return;
 r.onload=function(){try{var n=JSON.parse(r.result);if(!C.ok(n))throw 0;if(!confirm('Remplacer les données actuelles par cette sauvegarde ?'))return;C.set(n);$('sh').style.display='none'}catch(x){alert('Fichier de sauvegarde invalide')}};r.readAsText(f)},
status:function(){var d=LBK.days();return d===null?'Jamais sauvegardé':'Dernière sauvegarde : il y a '+d+' j'},
due:function(){return LBK.banner()!==''},
open:function(){var d=LBK.days();
 $('shc').innerHTML='<button class="x" onclick="document.getElementById(\'sh\').style.display=\'none\'" aria-label="Fermer">✕</button><h3 style="margin:0 0 8px">💾 Sauvegarde</h3><p class="mu">'+(d===null?'Jamais sauvegardé.':'Dernière sauvegarde : il y a '+d+' j.')+' Envoyez le fichier à vous-même sur WhatsApp : si le téléphone est perdu ou changé, vous retrouvez tout.</p>'
 +'<button class="btn" style="width:100%;margin-bottom:8px" onclick="LBK.send()">Envoyer / partager le fichier</button>'
 +'<button class="btn s" style="width:100%;margin-bottom:12px" onclick="LBK.save()">Télécharger le fichier</button>'
 +'<label class="mu">Restaurer depuis un fichier</label><input type="file" accept=".json,application/json" onchange="LBK.pick(event)">'
 +'<div class="acts"><button class="btn s" onclick="document.getElementById(\'sh\').style.display=\'none\'">Fermer</button></div>';
 $('sh').style.display='flex'}
};})();
