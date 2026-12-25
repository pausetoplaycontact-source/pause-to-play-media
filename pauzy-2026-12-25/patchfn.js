function ptpPatch6(s,D){
 function rep(s,start,endTok,fn){var a=s.indexOf(start);if(a<0)throw 'no '+start;a+=start.length;var b=s.indexOf(endTok,a);if(b<0)throw 'noend '+start;return s.slice(0,a)+fn(s.slice(a,b))+s.slice(b);}
 if(s.indexOf(D.SL[70])>=0||s.indexOf(D.NEWSEQ)>=0)throw 'ALREADY';
 var n={};
 s=rep(s,'var PZ=','\n];',function(t){var A=JSON.parse(t+'\n]');for(var k in D.PZ)A[+k]=D.PZ[k];n.pz=A.length;return '[\n '+A.map(function(x){return JSON.stringify(x)}).join(',\n ');});
 s=rep(s,'var JR=',']];',function(t){var A=JSON.parse(t+']]');for(var k in D.JR)A[+k]=D.JR[k];n.jr=A.length;var u=JSON.stringify(A);return u.slice(0,-2);});
 if(s.split(D.OLDSEQ).length!==2)throw 'SEQ';s=s.replace(D.OLDSEQ,function(){return D.NEWSEQ;});
 var re=/S=\["thirty-minutes-before-bed-dim"/g,m,pos=[];while(m=re.exec(s))pos.push(m.index);
 for(var i=pos.length-1;i>=0;i--){var a=pos[i]+2,b=s.indexOf(']',a)+1;var A=JSON.parse(s.slice(a,b));for(var k in D.SL)A[+k]=D.SL[k];s=s.slice(0,a)+JSON.stringify(A)+s.slice(b);}
 n.sl=pos.length;
 function obj(s,key,add){var a=s.indexOf(key);if(a<0)return s;a+=key.length;var t=s.slice(a);var depth=0,inS=false,esc=false,b=-1;for(var i=0;i<t.length;i++){var c=t[i];if(inS){if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')inS=false;continue;}if(c==='"')inS=true;else if(c==='{')depth++;else if(c==='}'){depth--;if(!depth){b=i+1;break;}}}
  var O=JSON.parse(t.slice(0,b));for(var k in add)O[k]=add[k];n[key]=Object.keys(O).length;return s.slice(0,a)+JSON.stringify(O)+t.slice(b);}
 s=obj(s,'var PR=',D.PR);s=obj(s,'var PX=',D.PX);
 return {s:s,n:n};}
