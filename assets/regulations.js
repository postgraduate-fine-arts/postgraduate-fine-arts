(function(){
var q=document.getElementById('rq'),clr=document.getElementById('rclear'),cnt=document.getElementById('rcount');
if(!q)return;
var det=[].slice.call(document.querySelectorAll('#regulations details'));
var DEF=det.map(function(d){return d.open});
var DIAC=/[ً-ٰٟـ]/;
function nmap(s){var o='',m=[];for(var i=0;i<s.length;i++){var c=s.charAt(i);if(DIAC.test(c))continue;c=c.toLowerCase().replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,function(d){return String(d.charCodeAt(0)-1632)}).replace(/[۰-۹]/g,function(d){return String(d.charCodeAt(0)-1776)});for(var k=0;k<c.length;k++){o+=c.charAt(k);m.push(i)}}return{s:o,m:m}}
function norm(s){return nmap(s).s}
function unmark(root){[].slice.call(root.querySelectorAll('mark.hit')).forEach(function(m){var p=m.parentNode;p.replaceChild(document.createTextNode(m.textContent),m);p.normalize()})}
function mark(root,words){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n,nodes=[];while(n=w.nextNode())nodes.push(n);
  nodes.forEach(function(node){
    var nm=nmap(node.nodeValue),r=[];
    words.forEach(function(wd){var from=0,i;while((i=nm.s.indexOf(wd,from))>-1){r.push([nm.m[i],nm.m[i+wd.length-1]+1]);from=i+wd.length}});
    if(!r.length)return;
    r.sort(function(a,b){return a[0]-b[0]});
    var merged=[r[0]];for(var j=1;j<r.length;j++){var l=merged[merged.length-1];if(r[j][0]<=l[1])l[1]=Math.max(l[1],r[j][1]);else merged.push(r[j])}
    for(var k=merged.length-1;k>=0;k--){var a=merged[k][0],b=merged[k][1];var mid=node.splitText(a);mid.splitText(b-a);var mk=document.createElement('mark');mk.className='hit';mid.parentNode.replaceChild(mk,mid);mk.appendChild(mid)}
  })
}

function arN(n,s1,s2,s3,s4){return n+' '+(n===1?s1:n===2?s2:(n>=3&&n<=10)?s3:s4)}
var fr=document.getElementById('fullres'),fl=document.getElementById('fulllist'),fm=document.getElementById('fullmore'),fn=document.getElementById('fullnote');
var BN=null,CN=null,BST=0,HITS=[],SHOWN=0,CUR=[];
function loadByl(){
  if(BST!==0)return;BST=1;
  var s=document.createElement('script');s.src='assets/bylaws-data.js';
  s.onload=function(){BN=BYL.b.map(function(b){return norm(b[1])});BST=2;run()};
  s.onerror=function(){BST=0;fn.textContent=(typeof LANG!=='undefined'&&LANG==='ar')?'تعذّر تحميل اللائحة الكاملة.':'Could not load the full bylaws.'};
  document.head.appendChild(s)}
function snippet(text,words){
  if(text.length<=420)return text;
  var nm=nmap(text),pos=-1;
  for(var i=0;i<words.length;i++){var p=nm.s.indexOf(words[i]);if(p>-1&&(pos<0||p<pos))pos=p}
  var o=pos<0?0:nm.m[pos],a=Math.max(0,o-140),b=Math.min(text.length,a+420);
  return(a>0?'… ':'')+text.slice(a,b)+(b<text.length?' …':'')}
function showMore(){
  var end=Math.min(HITS.length,SHOWN+30);
  for(var k=SHOWN;k<end;k++){
    var h=HITS[k],b=BYL.b[h],li=document.createElement('li'),c=document.createElement('span'),p=document.createElement('p');
    c.className='ctx';c.lang='ar';c.dir='rtl';c.textContent=BYL.c[b[0]];
    p.lang='ar';p.dir='rtl';p.textContent=snippet(b[1],CUR);
    li.appendChild(c);li.appendChild(p);fl.appendChild(li);mark(p,CUR)}
  SHOWN=end;fm.hidden=SHOWN>=HITS.length}
function runFull(words,raw,en){
  if(!words.length){fr.hidden=true;fl.innerHTML='';fm.hidden=true;return}
  fr.hidden=false;fl.innerHTML='';fm.hidden=true;CUR=words;
  if(BST!==2){fn.textContent=en?'Searching the full bylaws…':'جارٍ البحث في اللائحة الكاملة…';loadByl();return}
  var ph=norm(raw).replace(/\s+/g,' ');HITS=[];
  var sc=[];
  for(var i=0;i<BN.length;i++){var tn=BN[i];if(words.every(function(w){return tn.indexOf(w)>-1}))sc.push([i,tn.indexOf(ph)>-1?1:0])}
  sc.sort(function(a,b){return b[1]-a[1]||a[0]-b[0]});
  HITS=sc.map(function(x){return x[0]});SHOWN=0;
  var n=HITS.length;
  fn.textContent=n===0?(en?'No passages found in the full bylaws. The bylaws are written in Arabic, so try Arabic words.':'لم يتم العثور على فقرات في اللائحة الكاملة.'):
    (en?(n+(n===1?' passage':' passages')+' in the full bylaws (Arabic text).'):(arN(n,'فقرة واحدة','فقرتان','فقرات','فقرة')+' في اللائحة الكاملة.'));
  showMore()}
fm.addEventListener('click',showMore);
function run(){
  var en=(typeof LANG==='undefined'||LANG!=='ar');
  q.placeholder=en?'Search the regulations, e.g. attendance, thesis, credit hours':'ابحث في اللائحة، مثل: الحضور، الرسالة، الساعات المعتمدة';
  q.dir=en?'ltr':'rtl';
  var raw=q.value.trim(),words=norm(raw).split(/\s+/).filter(Boolean).map(function(w){return w.length>=5&&w.indexOf('ال')===0?w.slice(2):w});
  clr.hidden=!raw;
  unmark(document.getElementById('regulations'));
  if(!words.length){
    det.forEach(function(d,i){d.hidden=false;d.open=DEF[i];[].forEach.call(d.querySelectorAll('li'),function(li){li.hidden=false})});
    cnt.textContent='';runFull([],'',en);return}
  var total=0;
  det.forEach(function(d){
    var sm=d.querySelector('summary'),sn=norm(sm.textContent),lis=[].slice.call(d.querySelectorAll('li'));
    var all=words.every(function(w){return sn.indexOf(w)>-1}),vis=0;
    lis.forEach(function(li){
      var tn=norm(li.textContent)+' '+sn;
      var ok=all||words.every(function(w){return tn.indexOf(w)>-1});
      li.hidden=!ok;if(ok)vis++;
    });
    d.hidden=vis===0;d.open=vis>0;total+=vis;
    if(vis){mark(sm,words);lis.forEach(function(li){if(!li.hidden)mark(li,words)})}
  });
  cnt.textContent=total===0?(en?'Nothing in the summary below.':'لا شيء في الملخص أدناه.'):(en?(total+(total===1?' result in the summary':' results in the summary')):(arN(total,'نتيجة واحدة','نتيجتان','نتائج','نتيجة')+' في الملخص'));
  runFull(words,raw,en);
}
q.addEventListener('input',run);
q.addEventListener('keydown',function(e){if(e.key==='Escape'){q.value='';run()}});
clr.addEventListener('click',function(){q.value='';run();q.focus()});
PAGE_HOOKS.push(run);
})();
