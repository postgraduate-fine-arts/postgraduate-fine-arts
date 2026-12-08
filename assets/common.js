var LANG='en',EL=[],PAGE_HOOKS=[];
function ar(){return LANG==='ar'}
function applyEn(root){var en=(typeof LANG!=='undefined'&&LANG==='en');(root||document).querySelectorAll('[data-xen]').forEach(function(e){if(e.dataset.ar0===undefined)e.dataset.ar0=e.innerHTML;e.innerHTML=en?e.dataset.xen:e.dataset.ar0})}
function langUI(){var en=(typeof LANG!=='undefined'&&LANG==='en');applyEn(document);if(typeof FS!=='undefined')for(var k in FS){if(!document.contains(FS[k]))applyEn(FS[k])}
document.querySelectorAll('.links').forEach(function(l){l.lang=en?'en':'ar';l.dir=en?'ltr':'rtl'});
var fb=document.getElementById('fmodal');if(fb)fb.setAttribute('aria-label',en?'Degree conferral papers':'أوراق منح الدرجة');
var nt=document.getElementById('navtoggle');if(nt)nt.setAttribute('aria-label',en?'Menu':'القائمة');var iq=document.querySelector('#international .intl-qr');if(iq){iq.setAttribute('aria-label',en?'International Relations Unit website':'موقع وحدة العلاقات الدولية');var qi=iq.querySelector('img');if(qi)qi.alt=en?'QR code linking to the International Relations Unit website':'رمز QR يؤدي إلى موقع وحدة العلاقات الدولية'}var dm2=document.getElementById('dmodal');if(dm2)dm2.setAttribute('aria-label',en?'Postgraduate Admission Declaration Form':'نموذج إقرار الالتحاق بالدراسات العليا')}
function tE(s){if(typeof LANG==='undefined'||LANG!=='en')return s;var m={'الاسم الرباعي مطلوب (3 كلمات على الأقل)':'Full name is required (at least 3 words)','رقم الهاتف يجب أن يكون 11 رقماً':'Phone number must be 11 digits','البريد الإلكتروني غير صحيح':'Email address is not valid','الرقم القومي يجب أن يكون 14 رقماً':'National ID must be 14 digits','يرجى اختيار المرحلة الدراسية':'Please choose the study stage','يرجى اختيار القسم العلمي':'Please choose the department','يرجى اختيار نوع الدراسة':'Please choose the type of study','يرجى اختيار التخصص الدقيق':'Please choose the specialization','يرجى كتابة التخصص الدقيق':'Please write the specialization','يرجى إدخال رقم جواز السفر':'Please enter the passport number','يجب الموافقة على الإقرار القانوني':'You must accept the legal declaration','يرجى تصحيح الأخطاء التالية:':'Please correct the following errors:'};if(m[s])return m[s];var r=s.match(/يوجد (\d+) إقرار/);return r?r[1]+' declaration(s) not yet accepted':s}


function setLang(l){LANG=l;var d=document.documentElement;d.lang=l;d.dir=ar()?'rtl':'ltr';
EL.forEach(function(e){e.innerHTML=ar()?AR[e.dataset.en.trim()]:e.dataset.en});
document.getElementById('lang').textContent=ar()?'EN':'العربية';
var bd=document.body;document.title=ar()?bd.dataset.tar:bd.dataset.ten;
var im=document.querySelector('.hero img.bg');if(im)im.alt=ar()?'مبنى القصر الرئيسي للكلية في جليم بالإسكندرية والبحر خلفه':'The faculty’s main palace building in Gleem, Alexandria, with the sea behind it';
PAGE_HOOKS.forEach(function(f){f()});langUI();try{localStorage.setItem('lang',l)}catch(x){}}
function initLang(){
document.querySelectorAll('body *').forEach(function(e){if(['SCRIPT','STYLE','TABLE'].indexOf(e.tagName)>-1||e.closest('table'))return;var k=e.innerHTML.trim();if(Object.prototype.hasOwnProperty.call(AR,k)){e.dataset.en=e.innerHTML;EL.push(e)}});
document.getElementById('lang').onclick=function(){setLang(ar()?'en':'ar')};
var st=null;try{st=localStorage.getItem('lang')}catch(x){}
if(!st)st=(navigator.language||'').slice(0,2)==='ar'?'ar':'en';
if(st==='ar')setLang('ar');else{PAGE_HOOKS.forEach(function(f){f()});langUI()}
}
(function(){var hd=document.querySelector('header.top'),sub=document.body.classList.contains('inner');
if(!sub){var sc=function(){hd.classList.toggle('solid',window.scrollY>40)};window.addEventListener('scroll',sc);sc()}
var bt=document.getElementById('navtoggle'),nv=document.getElementById('mainnav');
function set(o){hd.classList.toggle('menuopen',o);bt.setAttribute('aria-expanded',String(o))}
bt.addEventListener('click',function(){set(!hd.classList.contains('menuopen'))});
nv.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
window.addEventListener('resize',function(){if(window.innerWidth>960)set(false)});
document.addEventListener('click',function(e){if(hd.classList.contains('menuopen')&&!e.target.closest('header.top'))set(false)})})();
