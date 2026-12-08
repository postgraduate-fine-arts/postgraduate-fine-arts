var FLOGO='assets/logo.jpg';

var fM=document.getElementById('fmodal'),fB=document.getElementById('fbody'),FS={},fCur=-1,fMSG='',fT={};
function fA(s){return [].slice.call(fB.querySelectorAll(s))}
function fbind(){fA('[data-src]').forEach(function(e){var x=document.getElementById(e.dataset.src);if(e.dataset.d)return;e.value=x?x.value:''})}
function fcalc(){fA('[data-wc]').forEach(function(t){var n=(t.value.trim().match(/\S+/g)||[]).length,o=document.getElementById(t.dataset.wc);if(!o)return;o.textContent=n;o.style.color=n>+t.dataset.max*1.1?'#c0392b':''});if(fA('.s').length){var tt=document.getElementById('tot');if(tt)tt.value=fA('.s').reduce(function(a,x){return a+(+x.value||0)},0)}}
document.addEventListener('input',function(ev){if(fCur<0||!fB.contains(ev.target))return;if(ev.target.dataset&&ev.target.dataset.src)ev.target.dataset.d=1;fbind();fcalc()});
function fadd(id){var n=fT[id].cloneNode(true);n.querySelectorAll('input,textarea').forEach(function(x){x.value=''});document.getElementById(id).appendChild(n)}
function frem(id){var c=document.getElementById(id);if(c.children.length>1)c.lastElementChild.remove()}
function frst(){if(confirm((typeof LANG!=='undefined'&&LANG==='en')?'Clear all data?':fMSG)){var f=document.getElementById('fm');if(f)f.reset();fA('[data-src]').forEach(function(e){delete e.dataset.d});setTimeout(function(){fbind();fcalc()},0)}}
function openForm(i){var d=FS[i];
if(!d){var tp=document.getElementById('ftpl'+i);d=document.createElement('div');d.className='fb';d.setAttribute('dir',tp.dataset.dir);d.dataset.msg=tp.dataset.msg;d.appendChild(tp.content.cloneNode(true));d.querySelectorAll('table').forEach(function(t){var w=document.createElement('div');w.className='tw2';t.parentNode.insertBefore(w,t);w.appendChild(t)});d.querySelectorAll('img[data-logo]').forEach(function(im){im.src=FLOGO});
d.querySelectorAll('[data-clone]').forEach(function(c){c.__t=c.firstElementChild.cloneNode(true)});if(tp.hasAttribute('data-nodeg'))d.__deg=[];else fcollect(d);FS[i]=d}
fB.innerHTML='';fB.appendChild(d);fCur=i;fMSG=d.dataset.msg;fT={};fA('[data-clone]').forEach(function(c){fT[c.id]=c.__t});
fbind();fcalc();applyDeg(d);applyEn(d);var fg=fM.querySelector('.fdeg');if(fg)fg.style.display=(d.__deg&&d.__deg.length)?'':'none';fM.hidden=false;document.body.style.overflow='hidden';fM.scrollTop=0;document.getElementById('fclose').focus()}
function closeForm(){fM.hidden=true;document.body.style.overflow='';var b=document.querySelector('.fcard[data-f="'+fCur+'"]');fCur=-1;if(b)b.focus()}
document.querySelectorAll('.fcard').forEach(function(b){b.addEventListener('click',function(){openForm(+b.dataset.f)})});
document.querySelectorAll('.open-papers').forEach(function(a){a.addEventListener('click',function(){if(a.dataset.deg)setDeg(a.dataset.deg);var s=document.querySelector(a.getAttribute('href'));if(s)s.scrollIntoView()})});
document.getElementById('fclose').addEventListener('click',closeForm);
var fDeg='ma',CARDL=[];
function renderCards(){var en=(typeof LANG!=='undefined'&&LANG==='en');document.querySelectorAll('.fcard').forEach(function(c){var t=c.querySelector('span'),s=c.querySelector('small');t.textContent=swapDeg(en?c.dataset.te:c.dataset.ta);s.textContent=swapDeg(en?c.dataset.se:c.dataset.sa);var dir=en?'ltr':'rtl',lg=en?'en':'ar';t.dir=dir;t.lang=lg;s.dir=dir;s.lang=lg})}
function swapDeg(s){var P=fDeg==='phd';s=s.replace(/الماجستير\s*[–\/-]\s*الدكتوراه/g,P?'الدكتوراه':'الماجستير').replace(/Master[’']s\s*[–\/-]\s*PhD/g,P?'PhD':'Master’s');if(!P)return s;return s.replace(/Master of Science/g,'Doctor of Philosophy').replace(/Master[’']s/g,'PhD').replace(/\bMaster\b/g,'PhD').replace(/ماجيستير/g,'دكتوراه').replace(/ماجستير/g,'دكتوراه')}
function fcollect(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,L=[];while(n=w.nextNode()){if(/ماجست|ماجيست|Master/.test(n.nodeValue))L.push([n,n.nodeValue])}root.__deg=L}
function applyList(L){L.forEach(function(x){x[0].nodeValue=swapDeg(x[1])})}
function applyDeg(d){applyList(d.__deg||[])}
function setDeg(g){fDeg=g;document.querySelectorAll('.degbtn').forEach(function(b){b.setAttribute('aria-selected',String(b.dataset.deg===g))});renderCards();for(var k in FS)applyDeg(FS[k])}
document.querySelectorAll('.degbtn').forEach(function(b){b.addEventListener('click',function(){setDeg(b.dataset.deg)})});

document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!fM.hidden)closeForm()});

(function(){var m=/[?&]deg=(ma|phd)/.exec(location.search);if(m)setDeg(m[1])})();
PAGE_HOOKS.push(renderCards);
