/* Laboratorio del parcial 2 de Control por Computador:
   generador de ejercicios, modo examen, calculadora de la FT pulso y lugar de las raíces.
   Todo se calcula en el navegador; los polinomios van del coeficiente de mayor grado al de menor. */
(function(){
'use strict';
var $=function(id){return document.getElementById(id);};

/* ---------------- números ---------------- */
function fx(v,d){if(d===undefined)d=3;if(!isFinite(v))return '∞';var s=(Math.abs(v)<5*Math.pow(10,-d-1)?0:v).toFixed(d);
  if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',').replace('-','−');}
function tx(v,d){return fx(v,d).replace('−','-').replace(',','{,}');}           /* para TeX */
function rnd(a,b){return a+Math.random()*(b-a);}
function ri(a,b){return Math.floor(rnd(a,b+1));}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function r1(v){return Math.round(v*10)/10;}
function r2(v){return Math.round(v*100)/100;}

/* ---------------- polinomios ---------------- */
function polyMul(a,b){var r=new Array(a.length+b.length-1).fill(0);for(var i=0;i<a.length;i++)for(var j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r;}
function polyAdd(a,b){var n=Math.max(a.length,b.length),r=[];for(var i=0;i<n;i++){var x=a[a.length-n+i]||0,y=b[b.length-n+i]||0;r.push(x+y);}return r;}
function polyScale(a,k){return a.map(function(x){return x*k;});}
function fromRoots(rs){var p=[1];rs.forEach(function(r){p=polyMul(p,[1,-r]);});return p;}
function polyEval(p,z){var v=0;p.forEach(function(c){v=v*z+c;});return v;}
function roots(c){c=c.slice();while(c.length>1&&Math.abs(c[0])<1e-13)c.shift();var n=c.length-1;if(n<1)return [];
  var a=c.map(function(v){return v/c[0];}),z=[];for(var i=0;i<n;i++){var ang=2*Math.PI*i/n+0.4;z.push([0.9*Math.cos(ang)+0.05,0.9*Math.sin(ang)]);}
  function ev(x){var re=1,im=0;for(var k=1;k<=n;k++){var nr=re*x[0]-im*x[1]+a[k],ni=re*x[1]+im*x[0];re=nr;im=ni;}return [re,im];}
  for(var it=0;it<500;it++){var mv=0;for(var i2=0;i2<n;i2++){var num=ev(z[i2]),den=[1,0];
      for(var j=0;j<n;j++){if(j===i2)continue;var d=[z[i2][0]-z[j][0],z[i2][1]-z[j][1]];den=[den[0]*d[0]-den[1]*d[1],den[0]*d[1]+den[1]*d[0]];}
      var dd=den[0]*den[0]+den[1]*den[1]||1e-30,q=[(num[0]*den[0]+num[1]*den[1])/dd,(num[1]*den[0]-num[0]*den[1])/dd];
      z[i2]=[z[i2][0]-q[0],z[i2][1]-q[1]];mv=Math.max(mv,Math.hypot(q[0],q[1]));}
    if(mv<1e-13)break;}
  return z.map(function(x){return [Math.abs(x[0])<1e-10?0:x[0],Math.abs(x[1])<1e-9?0:x[1]];});}
function maxMod(rs){return rs.reduce(function(m,r){return Math.max(m,Math.hypot(r[0],r[1]));},0);}

/* polinomio a TeX: p(z)=… */
function ptex(p,v){v=v||'z';var n=p.length-1,s='';p.forEach(function(c,i){var e=n-i;if(Math.abs(c)<1e-12)return;var sg=c<0?'-':(s?'+':'');var a=Math.abs(c);
  var cs=(Math.abs(a-1)<1e-12&&e>0)?'':tx(a,4);s+=sg+cs+(e>1?v+'^{'+e+'}':(e===1?v:''));});return s||'0';}

/* Schur-Cohn: lista de pasos */
function schur(p){var st=[];p=p.slice();
  while(true){var an=p[0],a0=p[p.length-1],k=a0/an,row={p:p.slice(),k:k,ratio:Math.abs(k)};
    if(Math.abs(a0)>=Math.abs(an)-1e-12){row.end='inestable';st.push(row);return st;}
    if(p.length===2){row.end='estable';st.push(row);return st;}
    row.ps=p.slice().reverse();row.kps=row.ps.map(function(x){return k*x;});row.diff=p.map(function(x,i){return x-row.kps[i];});
    st.push(row);p=row.diff.slice(0,-1);}}
function schurHTML(p){var st=schur(p),h='',deg=['z^{3}','z^{2}','z','1'];
  st.forEach(function(s,i){var n=s.p.length-1,hd='';for(var e=n;e>=0;e--)hd+='<th>\\('+(e>1?'z^{'+e+'}':(e===1?'z':'1'))+'\\)</th>';
    var name=i===0?'p':'p_{'+i+'}';
    if(s.end){if(n===1&&s.end==='estable')h+='<p><b>Grado 1:</b> \\('+name+'='+ptex(s.p)+'\\). \\(|a_0/a_1|='+tx(s.ratio,4)+'<1\\) → <span class="pill">ESTABLE</span></p>';
      else h+='<p><b>'+(n===1?'Grado 1':'Filtro de \\('+name+'\\)')+':</b> \\(|a_0/a_n|='+tx(s.ratio,4)+'\\ge1\\) → <span class="pill bad">INESTABLE</span></p>';return;}
    h+='<p><b>'+(i===0?'Vuelta 1':'Vuelta '+(i+1))+'</b> con \\(k=a_0/a_n='+tx(s.k,4)+'\\) (filtro \\('+tx(s.ratio,4)+'<1\\), sigue):</p>';
    h+='<div class="tw"><table class="coef"><thead><tr><th></th>'+hd+'</tr></thead><tbody>';
    function row(lbl,arr,cls){return '<tr'+(cls?' class="'+cls+'"':'')+'><td>'+lbl+'</td>'+arr.map(function(x){return '<td>'+fx(x,4)+'</td>';}).join('')+'</tr>';}
    h+=row('\\('+name+'\\)',s.p)+row('\\('+name+'^*\\) (al revés)',s.ps)+row('\\(k\\,'+name+'^*\\)',s.kps)+row('resta',s.diff,'res')+'</tbody></table></div>';
    h+='<p>Quitas el 0 final (divides entre \\(z\\)): \\(p_{'+(i+1)+'}='+ptex(s.diff.slice(0,-1))+'\\)</p>';});
  return {html:h,stable:st[st.length-1].end==='estable'};}

/* ---------------- discretización con ZOH (exacta, por espacio de estados) ---------------- */
function matMul(A,B){var n=A.length,m=B[0].length,k=B.length,R=[];for(var i=0;i<n;i++){R.push([]);for(var j=0;j<m;j++){var s=0;for(var t=0;t<k;t++)s+=A[i][t]*B[t][j];R[i].push(s);}}return R;}
function eye(n){var I=[];for(var i=0;i<n;i++){I.push(new Array(n).fill(0));I[i][i]=1;}return I;}
function expm(M){var n=M.length,nrm=0;M.forEach(function(r){nrm=Math.max(nrm,r.reduce(function(s,x){return s+Math.abs(x);},0));});
  var sc=Math.max(0,Math.ceil(Math.log2(nrm||1))+2),A=M.map(function(r){return r.map(function(x){return x/Math.pow(2,sc);});});
  var E=eye(n),T=eye(n);for(var k=1;k<20;k++){T=matMul(T,A).map(function(r){return r.map(function(x){return x/k;});});E=E.map(function(r,i){return r.map(function(x,j){return x+T[i][j];});});}
  for(var s=0;s<sc;s++)E=matMul(E,E);return E;}
/* num, den en s (den mónico, grado(num)<grado(den)) → {num,den} en z */
function c2dZOH(num,den,T){den=polyScale(den,1/den[0]);num=polyScale(num,1/1);var n=den.length-1;while(num.length<n)num=[0].concat(num);
  /* forma canónica controlable */
  var A=[];for(var i=0;i<n;i++){A.push(new Array(n).fill(0));}for(i=0;i<n-1;i++)A[i][i+1]=1;for(var j=0;j<n;j++)A[n-1][j]=-den[n-j];
  var Cc=[];for(j=0;j<n;j++)Cc.push(num[n-1-j]);
  var M=[];for(i=0;i<=n;i++){M.push(new Array(n+1).fill(0));}for(i=0;i<n;i++){for(j=0;j<n;j++)M[i][j]=A[i][j]*T;}M[n-1][n]=T;
  var E=expm(M),Ad=[],Bd=[];for(i=0;i<n;i++){Ad.push(E[i].slice(0,n));Bd.push([E[i][n]]);}
  /* Faddeev-LeVerrier */
  var N=eye(n),cz=[1],nz=[];
  for(var k=1;k<=n;k++){var AN=matMul(Ad,N),tr=0;for(i=0;i<n;i++)tr+=AN[i][i];var ck=-tr/k;cz.push(ck);
    var v=matMul([Cc],matMul(N,Bd))[0][0];nz.push(v);N=AN.map(function(r,ii){return r.map(function(x,jj){return x+(ii===jj?ck:0);});});}
  return {num:nz,den:cz};}  /* num de grado n-1 */
var PLANTS={
  p1:{tex:'\\dfrac{a}{s+a}',name:'a/(s+a)',num:function(a){return [a];},den:function(a){return [1,a];},a:true},
  p2:{tex:'\\dfrac{1}{s(s+a)}',name:'1/(s(s+a))',num:function(){return [1];},den:function(a){return [1,a,0];},a:true},
  p3:{tex:'\\dfrac{1}{(s+1)(s+2)}',name:'1/((s+1)(s+2))',num:function(){return [1];},den:function(){return [1,3,2];}},
  p4:{tex:'\\dfrac{1}{s}',name:'1/s',num:function(){return [1];},den:function(){return [1,0];}},
  p5:{tex:'\\dfrac{1}{s^2}',name:'1/s²',num:function(){return [1];},den:function(){return [1,0,0];}}};
function plantZ(id,a,T){var P=PLANTS[id];return c2dZOH(P.num(a),P.den(a),T);}
/* polinomio característico de 1+K·N/D */
function charPoly(G,K){var num=G.num.slice();while(num.length<G.den.length)num=[0].concat(num);return G.den.map(function(d,i){return d+K*num[i];});}
function kCrit(G){var lo=0,step=0.02,K=0,prev=maxMod(roots(charPoly(G,1e-6)))<1;if(!prev)return {lo:0,hi:0};var Kmax=null;
  for(K=step;K<400;K*=1.02){var st=maxMod(roots(charPoly(G,K)))<1;if(!st){var a=K/1.02,b=K;for(var i=0;i<50;i++){var m=(a+b)/2;if(maxMod(roots(charPoly(G,m)))<1)a=m;else b=m;}Kmax=(a+b)/2;break;}}
  return {hi:Kmax};}

/* ---------------- generador de ejercicios ---------------- */
var MET={filtro:['Método 3 · filtro |a₀/aₙ|','metodos-p2.html#m3'],jury:['Método 4 · Jury grado 2','metodos-p2.html#m4'],schur:['Método 5 · Schur‑Cohn','metodos-p2.html#m5'],
  rango:['Método 6 · rango de K','metodos-p2.html#m6'],ft:['Método 1 · FT pulso con ZOH','metodos-p2.html#m1'],serie:['Método 1 · muestreadores en serie','metodos-p2.html#m1'],
  lazo:['Método 2 · lazo cerrado','metodos-p2.html#m2']};
var TYPES={
 filtro:function(){var n=pick([5,6,8,10,16,20]),an=pick([1,2,3,4,5]),a0s=pick([1,-1]),a0=a0s*pick([0.5,1,2,3,4,6,8].filter(function(x){return true;}));
   var mid=ri(2,n-2),cm=pick([-7,-3,2,5,-20,9]),c1=pick([1,-1,2,-2]);
   var tex=(an===1?'':an)+'z^{'+n+'}'+(cm<0?'-':'+')+Math.abs(cm)+'z^{'+mid+'}'+(c1<0?'-':'+')+(Math.abs(c1)===1?'':Math.abs(c1))+'z'+(a0<0?'-':'+')+tx(Math.abs(a0));
   var r=Math.abs(a0/an),ans=r>=1?0:1;
   return {m:'filtro',q:'Sin calcular raíces, ¿qué puedes decir de \\(D(z)='+tex+'\\)?',in:[{k:'c',o:['Inestable seguro','Candidato a estable (hay que seguir)'],a:ans}],
     sol:'<p>\\(\\left|\\dfrac{a_0}{a_n}\\right|=\\dfrac{'+tx(Math.abs(a0))+'}{'+an+'}='+tx(r,3)+'\\)'+(r>=1?' \\(\\ge1\\) → <span class="pill bad">INESTABLE seguro</span>. No hace falta más.':' \\(<1\\) → <span class="pill">solo candidato</span>: el filtro no basta para decir que es estable.')+'</p>'};},
 jury:function(){var mode=pick(['c','r','out','neg']),rs;
   if(mode==='c'){var m=r1(rnd(0.5,1.15)),th=rnd(0.4,2.6);var re=r1(m*Math.cos(th)),im=Math.max(0.1,r1(m*Math.sin(th)));rs=null;var a1=-2*re,a0=r2(re*re+im*im);var p=[1,r2(a1),a0];}
   else{var x1=mode==='out'?pick([1.2,1.3,1.5,-1.2,-1.4]):r1(rnd(-0.9,0.9)),x2=r1(rnd(-0.8,0.8));if(mode==='neg')x1=pick([-1.1,-1.2,-1.3]);if(Math.abs(x1*x2)>=0.95)x2=r1(x2/2);p=fromRoots([x1,x2]).map(r2);}
   var a1=p[1],a0=p[2],c1=Math.abs(a0)<1,P1=1+a1+a0,Pm=1-a1+a0,c2=P1>0,c3=Pm>0,st=c1&&c2&&c3,rr=roots(p);
   return {m:'jury',q:'¿Es estable el sistema con polinomio característico \\(P(z)='+ptex(p)+'\\)?',in:[{k:'c',o:['Estable','Inestable'],a:st?0:1}],
    sol:'<div class="tw"><table><tbody><tr><td>① \\(|a_0|<1\\)</td><td>\\(|'+tx(a0)+'|\\)'+(c1?'\\(<1\\) ✓':'\\(\\ge1\\) ✗')+'</td></tr>'+
     '<tr><td>② \\(P(1)=1+a_1+a_0\\)</td><td>\\(1'+(a1<0?'':'+')+tx(a1)+(a0<0?'':'+')+tx(a0)+'='+tx(P1)+'\\) '+(c2?'✓':'✗')+'</td></tr>'+
     '<tr><td>③ \\(P(-1)=1-a_1+a_0\\)</td><td>\\(1'+(-a1<0?'':'+')+tx(-a1)+(a0<0?'':'+')+tx(a0)+'='+tx(Pm)+'\\) '+(c3?'✓':'✗')+'</td></tr></tbody></table></div>'+
     '<p>'+(st?'<span class="pill">ESTABLE</span> se cumplen las tres.':'<span class="pill bad">INESTABLE</span> falla '+(!c1?'①':(!c2?'②':'③'))+'.')+' Comprobación: polos '+rr.map(function(r){return '\\('+tx(r[0])+(r[1]?(r[1]>0?'+':'-')+tx(Math.abs(r[1]))+'j':'')+'\\)';}).join(' y ')+', módulo máximo '+fx(maxMod(rr))+'.</p>'};},
 schur:function(){var bad=Math.random()<0.5,rs;
   for(var t=0;t<50;t++){rs=[r1(rnd(-0.8,0.8)),r1(rnd(-0.8,0.8)),r1(rnd(-0.8,0.8))];if(bad)rs[0]=pick([1.2,1.5,-1.3,1.4,2]);
     var pr=Math.abs(rs[0]*rs[1]*rs[2]);if(rs.every(function(x){return Math.abs(x)>0.05;})&&pr<0.6&&new Set(rs).size===3)break;}
   var p=fromRoots(rs).map(function(x){return Math.round(x*1000)/1000;}),S=schurHTML(p);
   return {m:'schur',q:'Aplica Schur‑Cohn: ¿es estable \\(p(z)='+ptex(p)+'\\)?',in:[{k:'c',o:['Estable','Inestable'],a:S.stable?0:1}],
     sol:'<p><b>Filtro:</b> \\(|a_0/a_n|='+tx(Math.abs(p[3]),4)+'<1\\) → candidato, hay que seguir.</p>'+S.html+'<p>Comprobación: raíces '+rs.map(function(x){return '\\('+tx(x)+'\\)';}).join(', ')+'.</p>'};},
 rango1:function(){var a=pick([1,2,0.5]),T=pick([0.2,0.5,1]),p=Math.exp(-a*T),b=1-p,Kmax=(1+p)/(1-p);
   return {m:'rango',q:'La planta \\(G_p(s)=\\dfrac{'+tx(a)+'}{s+'+tx(a)+'}\\) con ZOH y \\(T='+tx(T)+'\\) s se cierra con \\(G_c=K\\) y realimentación unitaria. ¿Cuál es el valor máximo de \\(K\\) para que sea estable?',
    in:[{k:'n',l:'K<sub>máx</sub> =',a:Kmax,tol:0.02}],
    sol:'<div class="tw"><table class="pasos"><tbody><tr><td>1</td><td>\\(G(z)=\\dfrac{1-p}{z-p}\\), \\(p=e^{-aT}=e^{-'+tx(a*T)+'}\\)</td><td>\\(p='+tx(p,4)+'\\)</td></tr>'+
    '<tr><td>2</td><td>\\(1+K\\,G=0\\Rightarrow z-p+K(1-p)=0\\)</td><td>polo \\(z=p-K(1-p)\\)</td></tr>'+
    '<tr><td>3</td><td>\\(-1<p-K(1-p)<1\\)</td><td>\\(-1<K<\\dfrac{1+p}{1-p}\\)</td></tr></tbody></table></div>'+
    '<div class="eqd">\\[K_{\\max}=\\frac{1+'+tx(p,4)+'}{1-'+tx(p,4)+'}='+tx(Kmax,3)+'\\]</div>'};},
 rango2:function(){var T=pick([0.5,1,2]),p=Math.exp(-T),b1=T-1+p,b0=1-p-T*p;
   var k1=(1-p)/b0,k3=b1>b0?2*(1+p)/(b1-b0):Infinity,Kmax=Math.min(k1,k3);
   return {m:'rango',q:'Planta \\(G_p(s)=\\dfrac{1}{s(s+1)}\\) con ZOH, \\(T='+tx(T)+'\\) s, \\(G_c=K\\) y realimentación unitaria. Calcula el \\(K\\) máximo estable.',
    in:[{k:'n',l:'K<sub>máx</sub> =',a:Kmax,tol:0.02}],
    sol:'<p>Con ZOH: \\(G(z)=\\dfrac{b_1z+b_0}{(z-1)(z-p)}\\) con \\(p=e^{-T}='+tx(p,4)+'\\), \\(b_1=T-1+p='+tx(b1,4)+'\\), \\(b_0=1-p-Tp='+tx(b0,4)+'\\).</p>'+
    '<div class="eqd">\\[P(z)=z^2+('+tx(b1,4)+'K-'+tx(1+p,4)+')\\,z+('+tx(p,4)+'+'+tx(b0,4)+'K)\\]</div>'+
    '<div class="tw"><table class="pasos"><tbody><tr><td>①</td><td>\\(|a_0|<1\\)</td><td>\\(K<\\dfrac{1-p}{b_0}='+tx(k1,3)+'\\)</td></tr>'+
    '<tr><td>②</td><td>\\(P(1)=(b_1+b_0)K>0\\)</td><td>\\(K>0\\)</td></tr>'+
    '<tr><td>③</td><td>\\(P(-1)=2(1+p)-(b_1-b_0)K>0\\)</td><td>\\(K<'+(isFinite(k3)?tx(k3,3):'\\infty')+'\\)</td></tr></tbody></table></div>'+
    '<p>Manda la más restrictiva: <b>\\(0<K<'+tx(Kmax,3)+'\\)</b>.</p>'};},
 ft:function(){var a=pick([1,2,4,0.5]),T=pick([0.1,0.2,0.5,1]),p=Math.exp(-a*T),b=1-p;
   return {m:'ft',q:'Calcula \\(G(z)=\\dfrac{b}{z-p}\\) para ZOH seguido de \\(G_p(s)=\\dfrac{'+tx(a)+'}{s+'+tx(a)+'}\\) con \\(T='+tx(T)+'\\) s.',
    in:[{k:'n',l:'p =',a:p,tol:0.01},{k:'n',l:'b =',a:b,tol:0.01}],
    sol:'<div class="tw"><table class="pasos"><tbody><tr><td>1</td><td>\\(\\dfrac{G_p}{s}=\\dfrac{a}{s(s+a)}=\\dfrac1s-\\dfrac1{s+a}\\)</td><td></td></tr>'+
    '<tr><td>2</td><td>Tabla y \\((1-z^{-1})\\)</td><td>\\(1-\\dfrac{z-1}{z-e^{-aT}}=\\dfrac{1-e^{-aT}}{z-e^{-aT}}\\)</td></tr>'+
    '<tr><td>3</td><td>\\(e^{-aT}=e^{-'+tx(a*T)+'}\\)</td><td>\\(p='+tx(p,4)+'\\), \\(b='+tx(b,4)+'\\)</td></tr></tbody></table></div>'};},
 lazo:function(){var p=pick([0.5,0.6,0.8,0.368,0.9]),b=r2(1-p),K=pick([0.5,1,2,3,5]),z=p-K*b;
   return {m:'lazo',q:'Con \\(G(z)=\\dfrac{'+tx(b)+'}{z-'+tx(p)+'}\\), \\(G_c=K='+tx(K)+'\\) y realimentación unitaria, ¿dónde está el polo de lazo cerrado? ¿Es estable?',
    in:[{k:'n',l:'polo z =',a:z,tol:0.01},{k:'c',o:['Estable','Inestable'],a:Math.abs(z)<1?0:1}],
    sol:'<p>\\(1+K\\,G=0\\Rightarrow z-'+tx(p)+'+'+tx(K)+'\\cdot'+tx(b)+'=0\\Rightarrow z='+tx(z,4)+'\\).</p><p>\\(|z|='+tx(Math.abs(z),4)+'\\)'+(Math.abs(z)<1?'\\(<1\\) → <span class="pill">ESTABLE</span>':'\\(\\ge1\\) → <span class="pill bad">INESTABLE</span>')+'</p>'};},
 serie:function(){var a=pick([1,2]),b=pick([3,4,5]),T=pick([0.5,1]),pa=Math.exp(-a*T),pb=Math.exp(-b*T),con=Math.random()<0.5;
   var c=1/(b-a),num1=c*(pa-pb);
   var A='\\dfrac{'+tx(num1,3)+'\\,z}{(z-'+tx(pa,3)+')(z-'+tx(pb,3)+')}',B='\\dfrac{z^2}{(z-'+tx(pa,3)+')(z-'+tx(pb,3)+')}',Cx='\\dfrac{'+tx(num1,3)+'}{(z-'+tx(pa,3)+')(z-'+tx(pb,3)+')}';
   var opts=[A,B,Cx],ans=con?1:0;
   return {m:'serie',q:'\\(x^*\\to\\dfrac{1}{s+'+a+'}\\to'+(con?'\\boxed{T}\\to':'')+'\\dfrac{1}{s+'+b+'}\\to y^*\\) con \\(T='+tx(T)+'\\) s '+(con?'(<b>con</b> muestreador en medio)':'(<b>sin</b> muestreador en medio)')+'. ¿Cuánto vale \\(Y(z)/X(z)\\)?',
    in:[{k:'c',o:opts.map(function(o){return '\\('+o+'\\)';}),a:ans}],
    sol:con?'<p>Hay muestreador en medio: cada bloque por separado. \\(\\dfrac{z}{z-'+tx(pa,3)+'}\\cdot\\dfrac{z}{z-'+tx(pb,3)+'}\\).</p>':
     '<p>Sin muestreador: se juntan. \\(\\dfrac{1}{(s+'+a+')(s+'+b+')}=\\dfrac{'+tx(c,3)+'}{s+'+a+'}-\\dfrac{'+tx(c,3)+'}{s+'+b+'}\\to\\dfrac{'+tx(c,3)+'z}{z-'+tx(pa,3)+'}-\\dfrac{'+tx(c,3)+'z}{z-'+tx(pb,3)+'}\\), y con denominador común queda el numerador \\('+tx(num1,3)+'z\\).</p>'};}
};
var TYPE_NAMES={filtro:'Filtro |a₀/aₙ|',jury:'Jury grado 2',schur:'Schur‑Cohn grado 3',rango1:'Rango de K (1.er orden)',rango2:'Rango de K (2.º orden)',ft:'FT pulso con ZOH',lazo:'Polo de lazo cerrado',serie:'Muestreadores en serie'};
function gen(t){if(!t||t==='all')t=pick(Object.keys(TYPES));var q=TYPES[t]();q.t=t;return q;}

function typeset(el){try{if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([el]);}catch(e){}}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}
function parseNum(s){s=String(s).trim().replace(/\s/g,'').replace('−','-').replace(',','.');if(!s)return NaN;return parseFloat(s);}
function inputsHTML(q,pre){return q.in.map(function(inp,i){var id=pre+'-'+i;
  if(inp.k==='c')return '<div class="p2-opts" role="radiogroup">'+inp.o.map(function(o,j){return '<label class="p2-opt"><input type="radio" name="'+id+'" value="'+j+'"> <span>'+o+'</span></label>';}).join('')+'</div>';
  return '<label class="p2-num">'+inp.l+' <input type="text" inputmode="decimal" id="'+id+'" autocomplete="off" placeholder="0,000"></label>';}).join('');}
function check(q,pre){return q.in.map(function(inp,i){var id=pre+'-'+i;
  if(inp.k==='c'){var s=document.querySelector('input[name="'+id+'"]:checked');return s?(+s.value===inp.a):false;}
  var v=parseNum(($(id)||{}).value);return isFinite(v)&&Math.abs(v-inp.a)<=Math.max(inp.tol*Math.abs(inp.a),0.006);});}
function ansText(q){return q.in.map(function(inp){return inp.k==='c'?inp.o[inp.a]:fx(inp.a,3);}).join(' · ');}

/* ---------------- 1 · entrenador ---------------- */
function trainer(){var root=$('p2-train');if(!root)return;var sel=$('p2-type'),cur=null,streak=0,best=store('cxc-p2-best')||0;
  sel.innerHTML='<option value="all">Todos los tipos, al azar</option>'+Object.keys(TYPES).map(function(k){return '<option value="'+k+'">'+TYPE_NAMES[k]+'</option>';}).join('');
  function nuevo(){cur=gen(sel.value);var m=MET[cur.m];
    $('p2-q').innerHTML='<p class="p2-tag"><span class="tag">'+TYPE_NAMES[cur.t]+'</span></p><p class="p2-stmt">'+cur.q+'</p><div class="p2-in">'+inputsHTML(cur,'tq')+'</div>';
    $('p2-fb').innerHTML='';$('p2-sol').hidden=true;$('p2-sol').innerHTML='<p class="ft">Solución paso a paso</p>'+cur.sol+'<p class="p2-rep">Repasa: <a href="'+m[1]+'">'+m[0]+'</a></p>';
    typeset($('p2-q'));typeset($('p2-sol'));}
  $('p2-new').onclick=nuevo;sel.onchange=nuevo;
  $('p2-check').onclick=function(){if(!cur)return;var r=check(cur,'tq'),ok=r.every(Boolean);
    streak=ok?streak+1:0;if(streak>best){best=streak;store('cxc-p2-best',best);}
    $('p2-fb').innerHTML=(ok?'<span class="pill">¡Correcto!</span>':'<span class="pill bad">Todavía no</span> '+(r.length>1?r.map(function(x,i){return (i+1)+': '+(x?'✓':'✗');}).join(' · '):''))+'<span class="p2-streak">Racha: <b>'+streak+'</b> · mejor: '+best+'</span>';
    if(ok)$('p2-sol').hidden=false;};
  $('p2-solbtn').onclick=function(){$('p2-sol').hidden=false;};
  nuevo();}

/* ---------------- 5 · modo examen ---------------- */
function exam(){var root=$('p2-exam');if(!root)return;var qs=[],timer=null,end=0,DUR=25*60,done=false;
  var ORDER=['filtro','jury','schur','serie','ft','lazo','rango1','rango2'];
  function fmtT(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);}
  function tick(){var left=(end-Date.now())/1000;$('ex-time').textContent=fmtT(left);$('ex-time').classList.toggle('low',left<180);if(left<=0)entregar();}
  function empezar(){done=false;qs=ORDER.map(function(t){return gen(t);});
    $('ex-list').innerHTML=qs.map(function(q,i){return '<li class="ex-q" id="exq'+i+'"><p class="p2-stmt"><b>'+(i+1)+'.</b> '+q.q+' <span class="ex-pts">(1,25 p)</span></p><div class="p2-in">'+inputsHTML(q,'ex'+i)+'</div><div class="ex-res"></div></li>';}).join('');
    $('ex-list').hidden=false;$('ex-send').hidden=false;$('ex-start').textContent='Empezar otro examen';$('ex-sum').innerHTML='';
    end=Date.now()+DUR*1000;clearInterval(timer);timer=setInterval(tick,500);tick();typeset($('ex-list'));
    $('ex-list').scrollIntoView({behavior:'smooth',block:'start'});}
  function entregar(){if(done)return;done=true;clearInterval(timer);var used=DUR-Math.max(0,(end-Date.now())/1000),nota=0,fails={};
    qs.forEach(function(q,i){var r=check(q,'ex'+i),part=r.filter(Boolean).length/r.length,ok=part===1;nota+=1.25*part;
      if(!ok)fails[q.m]=(fails[q.m]||0)+1;var li=$('exq'+i);li.classList.add(ok?'ok':'ko');
      li.querySelectorAll('input').forEach(function(x){x.disabled=true;});
      li.querySelector('.ex-res').innerHTML='<p>'+(ok?'<span class="pill">Bien</span>':(part>0?'<span class="pill">Medio</span>':'<span class="pill bad">Mal</span>')+' Respuesta correcta: <b>'+ansText(q)+'</b>')+'</p>'+
       '<details class="dem"><summary><span class="pn">✎</span>Solución paso a paso</summary><div class="inner">'+q.sol+'<p class="p2-rep">Repasa: <a href="'+MET[q.m][1]+'">'+MET[q.m][0]+'</a></p></div></details>';});
    var hist=store('cxc-p2-exams')||[];hist.push({n:Math.round(nota*100)/100,d:Date.now()});store('cxc-p2-exams',hist.slice(-20));
    var fl=Object.keys(fails);
    $('ex-sum').innerHTML='<div class="ex-score"><b>'+fx(nota,2)+'</b><span>/ 10</span></div><p>Tiempo: '+fmtT(used)+' de 25:00 · exámenes hechos: '+hist.length+(hist.length>1?' · media: '+fx(hist.reduce(function(s,h){return s+h.n;},0)/hist.length,2):'')+'</p>'+
      (fl.length?'<p><b>Repasa estos métodos:</b></p><ul>'+fl.map(function(m){return '<li><a href="'+MET[m][1]+'">'+MET[m][0]+'</a> ('+fails[m]+' fallo'+(fails[m]>1?'s':'')+')</li>';}).join('')+'</ul>':'<p><span class="pill">Todo bien</span> Prueba otro: los números cambian cada vez.</p>');
    $('ex-send').hidden=true;typeset($('ex-list'));$('ex-sum').scrollIntoView({behavior:'smooth',block:'center'});}
  $('ex-start').onclick=empezar;$('ex-send').onclick=function(){entregar();};}

/* ---------------- 2 · calculadora de la FT pulso ---------------- */
function ftcalc(){var root=$('ftc');if(!root)return;
  function v(n){var s=document.querySelector('input[name="'+n+'"]:checked');return s?s.value:'';}
  function draw(o){/* diagrama SVG */
    var y=70,yb=150,s='',x=10;
    function L(x1,y1,x2,y2,ar){s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="var(--fg)" stroke-width="2"'+(ar?' marker-end="url(#fa)"':'')+'/>';}
    function Tx(x1,y1,t,c,a){s+='<text x="'+x1+'" y="'+y1+'" fill="'+(c||'var(--fg)')+'" text-anchor="'+(a||'middle')+'" font-size="14">'+t+'</text>';}
    function samp(x1,y1){s+='<line x1="'+x1+'" y1="'+y1+'" x2="'+(x1+12)+'" y2="'+y1+'" stroke="var(--fg)" stroke-width="2"/><line x1="'+(x1+12)+'" y1="'+y1+'" x2="'+(x1+30)+'" y2="'+(y1-14)+'" stroke="var(--c5)" stroke-width="3"/><circle cx="'+(x1+12)+'" cy="'+y1+'" r="3" fill="var(--c5)"/><circle cx="'+(x1+32)+'" cy="'+y1+'" r="3" fill="var(--c5)"/>';Tx(x1+22,y1-20,'T','var(--c5)');return x1+34;}
    function blk(x1,y1,w,t,c){s+='<rect x="'+x1+'" y="'+(y1-20)+'" width="'+w+'" height="40" rx="7" fill="var(--surface)" stroke="'+(c||'var(--fg)')+'" stroke-width="2"/>';Tx(x1+w/2,y1+5,t);return x1+w;}
    function sig(x1,y1,t){L(x1,y1,x1+40,y1,1);if(t)Tx(x1+18,y1-9,t);return x1+40;}
    if(o.est==='abierto'){x=sig(x,y,'x');x=samp(x,y);x=sig(x,y,'x*');x=blk(x,y,80,'G₁(s)');if(o.mid==='si'){x=sig(x,y,'');x=samp(x,y);x=sig(x,y,'');}else x=sig(x,y,'');x=blk(x,y,80,'G₂(s)');x=sig(x,y,'y');x=samp(x,y);x=sig(x,y,'y*');
      return '<svg viewBox="0 0 '+(x+10)+' 110" width="100%" style="max-width:'+(x+10)+'px">'+DEF+s+'</svg>';}
    Tx(20,y-10,'r');L(6,y,58,y,1);s+='<circle cx="72" cy="'+y+'" r="14" fill="var(--surface)" stroke="var(--fg)" stroke-width="2"/>';Tx(72,y+5,'Σ');Tx(62,y+34,'−');x=86;
    var fbOnly=o.mu==='fb';
    if(!fbOnly){x=sig(x,y,'e');x=samp(x,y);x=sig(x,y,'e*');if(o.gc==='si'){x=blk(x,y,74,'Gc(z)','var(--c6)');x=sig(x,y,'u*');}if(o.zoh==='si')x=blk(x,y,60,'ZOH','var(--c4)');}
    else x=sig(x,y,'e');
    x=blk(x,y,74,'Gp(s)');var xo=x+20;x=sig(x,y,'y');if(o.fb!=='hz'&&!fbOnly){x=samp(x,y);x=sig(x,y,'y*');}else{x=samp(x,y);x=sig(x,y,'y*');}
    var tap=(o.fb==='hz'||fbOnly)?x-20:xo;
    if(o.fb==='u'){s+='<polyline points="'+tap+','+y+' '+tap+','+yb+' 72,'+yb+' 72,'+(y+14)+'" fill="none" stroke="var(--fg)" stroke-width="2" marker-end="url(#fa)"/>';}
    else{var cx=(tap+72)/2;s+='<polyline points="'+tap+','+y+' '+tap+','+yb+' '+(cx+44)+','+yb+'" fill="none" stroke="var(--fg)" stroke-width="2" marker-end="url(#fa)"/>';
      blk(cx-44,yb,88,o.fb==='hz'?'H(z)':'H(s)','var(--c3)');s+='<polyline points="'+(cx-44)+','+yb+' 72,'+yb+' 72,'+(y+14)+'" fill="none" stroke="var(--fg)" stroke-width="2" marker-end="url(#fa)"/>';}
    return '<svg viewBox="0 0 '+(x+10)+' '+(yb+30)+'" width="100%" style="max-width:'+(x+10)+'px">'+DEF+s+'</svg>';}
  var DEF='<defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--fg)"/></marker></defs>';
  function upd(){var o={est:v('ftc-est'),mid:v('ftc-mid'),gc:v('ftc-gc'),zoh:v('ftc-zoh'),fb:v('ftc-fb'),mu:v('ftc-mu')};
    root.querySelectorAll('[data-show]').forEach(function(el){var c=el.getAttribute('data-show').split('=');el.hidden=o[c[0]]!==c[1];});
    root.querySelectorAll('[data-hide]').forEach(function(el){var c=el.getAttribute('data-hide').split('=');el.hidden=o[c[0]]===c[1]||o.est==='abierto';});
    $('ftc-svg').innerHTML=draw(o);var eq=[],res='',note='';
    if(o.est==='abierto'){if(o.mid==='si'){eq=['X^*\\ \\text{entra en }G_1:\\quad U^*=G_1(z)\\,X^*','U^*\\ \\text{entra en }G_2:\\quad Y^*=G_2(z)\\,U^*'];res='\\frac{Y(z)}{X(z)}=G_1(z)\\,G_2(z)';note='Hay muestreador entre los bloques: cada uno se pasa a z por separado.';}
      else{eq=['Y^*=(G_1G_2)^*\\,X^*'];res='\\frac{Y(z)}{X(z)}=(G_1G_2)(z)';note='Sin muestreador entre los bloques: se multiplican en s y luego se pasa a z. Ojo: (G₁G₂)(z) ≠ G₁(z)·G₂(z).';}}
    else if(o.mu==='fb'){var GH='(G_pH)';if(o.fb==='u')GH='G_p';
      eq=['E=R-'+(o.fb==='u'?'':'H\\,')+'Y^*\\quad(\\text{la }r\\text{ no se muestrea})','Y=G_p\\,E=G_p\\,R-'+(o.fb==='u'?'G_p':'G_pH')+'\\,Y^*','Y^*=(G_pR)^*-'+GH+'^*\\,Y^*'];
      res='Y(z)=\\frac{(G_pR)(z)}{1+'+GH+'(z)}';note='<b>No existe función de transferencia pulso</b>: la entrada R va pegada a G<sub>p</sub> dentro del asterisco, así que solo puedes dar Y(z) para una entrada concreta.';}
    else{var P=o.zoh==='si'?'G_{ZOH}G_p':'G_p',Gc=o.gc==='si'?'G_c(z)\\,':'',Gcs=o.gc==='si'?'G_c\\,':'';
      var fbE=o.fb==='u'?'Y^*':(o.fb==='hz'?'H(z)\\,Y^*':'('+P+'H)^*\\,'+(o.gc==='si'?'U^*':'E^*'));
      eq.push('E^*=R^*-'+fbE);if(o.gc==='si')eq.push('U^*='+Gcs+'E^*');eq.push('Y^*=('+P+')^*\\,'+(o.gc==='si'?'U^*':'E^*'));
      var den=o.fb==='u'?Gc+'('+P+')(z)':(o.fb==='hz'?Gc+'('+P+')(z)\\,H(z)':Gc+'('+P+'H)(z)');
      res='\\frac{Y(z)}{R(z)}=\\frac{'+Gc+'('+P+')(z)}{1+'+den+'}';
      note=o.fb==='hs'?'El sensor H(s) es continuo y no hay muestreador entre G<sub>p</sub> y H: abajo va <b>todo junto</b>, ('+(o.zoh==='si'?'G<sub>ZOH</sub>':'')+'G<sub>p</sub>H)(z), no G(z)·H(z).':(o.fb==='hz'?'Se muestrea y antes del sensor: H es digital y multiplica tal cual.':'Realimentación unitaria: «directa / (1 + lazo)».');
      if(o.zoh==='si')note+=' Recuerda: \\((G_{ZOH}G_p)(z)=(1-z^{-1})\\,\\mathcal Z\\{G_p(s)/s\\}\\).';}
    $('ftc-eq').innerHTML='<ol class="ftc-ol">'+eq.map(function(e){return '<li>\\('+e+'\\)</li>';}).join('')+'</ol><div class="eqd">\\['+res+'\\]</div><p class="ftc-note">'+note+'</p>';
    typeset($('ftc-eq'));
    var numOK=o.est==='cerrado'&&o.mu==='err'&&o.zoh==='si'&&o.fb==='u';$('ftc-numwrap').hidden=!numOK;if(numOK)num();}
  function num(){var id=$('ftc-pl').value,a=+$('ftc-a').value,T=+$('ftc-T').value,K=+$('ftc-K').value;$('ftc-aw').hidden=!PLANTS[id].a;
    $('ftc-ao').textContent=fx(a,2);$('ftc-To').textContent=fx(T,2)+' s';$('ftc-Ko').textContent=fx(K,2);
    var G=plantZ(id,a,T),cp=charPoly(G,K),rs=roots(cp),mx=maxMod(rs),kc=kCrit(G);
    var gn=G.num.slice();while(gn.length>1&&Math.abs(gn[0])<1e-10)gn.shift();
    $('ftc-num').innerHTML='<div class="eqd">\\[G(z)=\\frac{'+ptex(gn)+'}{'+ptex(G.den)+'}\\]</div><div class="eqd">\\[1+K\\,G=0\\;\\Rightarrow\\;'+ptex(cp)+'=0\\]</div>'+
      '<p>Polos de lazo cerrado: '+rs.map(function(r){return '\\('+tx(r[0])+(r[1]?(r[1]>0?'+':'-')+tx(Math.abs(r[1]))+'j':'')+'\\)';}).join(', ')+' · módulo máximo <b>'+fx(mx)+'</b> → '+(mx<1?'<span class="pill">ESTABLE</span>':'<span class="pill bad">INESTABLE</span>')+'</p>'+
      '<p>Estable para \\(0<K<'+(kc.hi?tx(kc.hi,3):'\\infty')+'\\) (calculado barriendo K).</p>';typeset($('ftc-num'));}
  root.querySelectorAll('input[type=radio]').forEach(function(r){r.onchange=upd;});
  ['ftc-pl','ftc-a','ftc-T','ftc-K'].forEach(function(id){$(id).addEventListener('input',function(){clearTimeout(num.t);num.t=setTimeout(num,120);});});
  upd();}

/* ---------------- 6 · lugar de las raíces interactivo ---------------- */
function rlocus(){var root=$('rl');if(!root)return;var W=340,c=W/2,R=W*0.32;
  function upd(){var id=$('rl-pl').value,a=+$('rl-a').value,T=+$('rl-T').value,K=+$('rl-K').value;$('rl-aw').hidden=!PLANTS[id].a;
    $('rl-ao').textContent=fx(a,2);$('rl-To').textContent=fx(T,2)+' s';$('rl-Ko').textContent=fx(K,2);
    var G=plantZ(id,a,T),kc=kCrit(G),Ktop=Math.max(1,(kc.hi||5)*1.6);$('rl-K').max=Ktop.toFixed(2);
    var s='<circle cx="'+c+'" cy="'+c+'" r="'+R+'" fill="color-mix(in srgb,var(--c6) 10%,transparent)" stroke="var(--c6)" stroke-width="2"/>'+
      '<line x1="6" y1="'+c+'" x2="'+(W-6)+'" y2="'+c+'" stroke="var(--muted)" stroke-width="1"/><line x1="'+c+'" y1="6" x2="'+c+'" y2="'+(W-6)+'" stroke="var(--muted)" stroke-width="1"/>'+
      '<text x="'+(c+R+3)+'" y="'+(c+14)+'" fill="var(--muted)" font-size="12">1</text><text x="'+(c-R-16)+'" y="'+(c+14)+'" fill="var(--muted)" font-size="12">−1</text>';
    function X(p){return c+p[0]*R;}function Y(p){return c-p[1]*R;}
    function inb(p){return Math.abs(p[0])<1.6&&Math.abs(p[1])<1.6;}
    for(var i=1;i<=220;i++){var k=Ktop*Math.pow(i/220,1.6),rs=roots(charPoly(G,k));rs.forEach(function(p){if(inb(p))s+='<circle cx="'+X(p).toFixed(1)+'" cy="'+Y(p).toFixed(1)+'" r="1.6" fill="var(--c3)" opacity=".55"/>';});}
    roots(G.den).forEach(function(p){s+='<g stroke="var(--fg)" stroke-width="2.2"><line x1="'+(X(p)-6)+'" y1="'+(Y(p)-6)+'" x2="'+(X(p)+6)+'" y2="'+(Y(p)+6)+'"/><line x1="'+(X(p)-6)+'" y1="'+(Y(p)+6)+'" x2="'+(X(p)+6)+'" y2="'+(Y(p)-6)+'"/></g>';});
    var nz=G.num.slice();while(nz.length>1&&Math.abs(nz[0])<1e-10)nz.shift();roots(nz).forEach(function(p){if(inb(p))s+='<circle cx="'+X(p)+'" cy="'+Y(p)+'" r="6" fill="var(--surface)" stroke="var(--fg)" stroke-width="2"/>';});
    var cur=roots(charPoly(G,K)),mx=maxMod(cur);
    cur.forEach(function(p){var q=[Math.max(-1.55,Math.min(1.55,p[0])),Math.max(-1.55,Math.min(1.55,p[1]))];s+='<circle cx="'+X(q)+'" cy="'+Y(q)+'" r="7.5" fill="'+(Math.hypot(p[0],p[1])<1?'var(--c6)':'var(--warn)')+'" stroke="var(--surface)" stroke-width="2"/>';});
    $('rl-svg').innerHTML=s;
    /* respuesta al escalón */
    var num=G.num.slice(),den=G.den.slice();while(num.length<den.length)num=[0].concat(num);var cp=charPoly(G,K),N=30,y=[],r=1;
    var bn=num.map(function(x){return K*x;});for(var n=0;n<N;n++){var v=0;for(var j=0;j<bn.length;j++){if(n-j>=0)v+=bn[j]*1;}for(j=1;j<cp.length;j++){if(n-j>=0)v-=cp[j]*y[n-j];}y.push(v/cp[0]);}
    var ym=Math.max(1.6,Math.min(4,Math.max.apply(null,y.map(Math.abs))*1.1)),H=150,Ww=340,s2='<line x1="30" y1="'+(H/2)+'" x2="'+(Ww-4)+'" y2="'+(H/2)+'" stroke="var(--muted)"/>'+
      '<line x1="30" y1="'+(H/2-H*0.45/ym)+'" x2="'+(Ww-4)+'" y2="'+(H/2-H*0.45/ym)+'" stroke="var(--muted)" stroke-dasharray="4 4" opacity=".6"/><text x="26" y="'+(H/2-H*0.45/ym+4)+'" fill="var(--muted)" font-size="11" text-anchor="end">1</text><text x="26" y="'+(H/2+4)+'" fill="var(--muted)" font-size="11" text-anchor="end">0</text>';
    y.forEach(function(v,k){var xx=34+k*(Ww-40)/N,yy=H/2-Math.max(-ym,Math.min(ym,v))*H*0.45/ym;s2+='<line x1="'+xx+'" y1="'+(H/2)+'" x2="'+xx+'" y2="'+yy+'" stroke="var(--c2)" stroke-width="1.6"/><circle cx="'+xx+'" cy="'+yy+'" r="2.6" fill="var(--c2)"/>';});
    $('rl-step').innerHTML=s2;
    $('rl-ro').innerHTML='<b>G(z)</b> = \\(\\dfrac{'+ptex(nz)+'}{'+ptex(G.den)+'}\\) · <b>K crítico</b> ≈ '+(kc.hi?fx(kc.hi,3):'∞ (siempre estable)')+' · ahora |polo|<sub>máx</sub> = '+fx(mx)+' '+(mx<1?'<span class="pill">ESTABLE</span>':'<span class="pill bad">INESTABLE</span>');
    typeset($('rl-ro'));}
  ['rl-pl','rl-a','rl-T','rl-K'].forEach(function(id){$(id).addEventListener('input',function(){clearTimeout(upd.t);upd.t=setTimeout(upd,40);});});
  upd();}

window.P2LAB={schur:schur,roots:roots,plantZ:plantZ,kCrit:kCrit,gen:gen,charPoly:charPoly,maxMod:maxMod};
function boot(){trainer();exam();ftcalc();rlocus();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
