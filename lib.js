(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BoundsLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[٫،]/g,'.').replace(/[−–]/g,'-');if(!/^-?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا، مثل 4.7 أو 0.1.');return +s;}
function bounds(value,step){const v=num(value,'القيمة'),s=num(step,'درجة الدقة');if(!(s>0))throw Error('درجة الدقة يجب أن تكون أكبر من صفر، مثل 0.1 أو 1 أو 10.');if(Math.abs(v)>1e9||s>1e9)throw Error('هذه الأداة حتى مليار.');const half=s/2;return {value:v,step:s,lo:v-half,hi:v+half};}
const OPS={'+':1,'-':1,'*':1,'/':1};
function combine(v1,s1,v2,s2,op){if(!OPS[op])throw Error('اختر العملية من الجمع أو الطرح أو الضرب أو القسمة.');const a=bounds(v1,s1),b=bounds(v2,s2);let vals;if(op==='+')vals=[a.lo+b.lo,a.hi+b.hi];else if(op==='-')vals=[a.lo-b.hi,a.hi-b.lo];else if(op==='*')vals=[a.lo*b.lo,a.lo*b.hi,a.hi*b.lo,a.hi*b.hi];else{if(b.lo<=0&&b.hi>=0)throw Error('المقسوم عليه يقترب من الصفر، فلا يمكن تحديد أكبر قيمة وأصغر قيمة.');vals=[a.lo/b.lo,a.lo/b.hi,a.hi/b.lo,a.hi/b.hi];}return {op,a,b,min:Math.min(...vals),max:Math.max(...vals)};}
return {bounds,combine};
}));
