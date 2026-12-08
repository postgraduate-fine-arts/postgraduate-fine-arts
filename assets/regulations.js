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
function run(){
  var en=(typeof LANG==='undefined'||LANG!=='ar');
  q.placeholder=en?'Search the regulations, e.g. attendance, thesis, credit hours':'ابحث في اللائحة، مثل: الحضور، الرسالة، الساعات المعتمدة';
  q.dir=en?'ltr':'rtl';
  var raw=q.value.trim(),words=norm(raw).split(/\s+/).filter(Boolean);
  clr.hidden=!raw;
  unmark(document.getElementById('regulations'));
  if(!words.length){
    det.forEach(function(d,i){d.hidden=false;d.open=DEF[i];[].forEach.call(d.querySelectorAll('li'),function(li){li.hidden=false})});
    cnt.textContent='';return}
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
  cnt.textContent=total===0?(en?'No results. Try another word.':'لا توجد نتائج. جرّب كلمة أخرى.'):(en?(total+(total===1?' result':' results')):(total+(total===1?' نتيجة':' نتائج')));
}
q.addEventListener('input',run);
q.addEventListener('keydown',function(e){if(e.key==='Escape'){q.value='';run()}});
clr.addEventListener('click',function(){q.value='';run();q.focus()});
PAGE_HOOKS.push(run);
})();
