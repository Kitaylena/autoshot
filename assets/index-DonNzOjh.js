(function(){const re=document.createElement("link").relList;if(re&&re.supports&&re.supports("modulepreload"))return;for(const de of document.querySelectorAll('link[rel="modulepreload"]'))he(de);new MutationObserver(de=>{for(const ne of de)if(ne.type==="childList")for(const ye of ne.addedNodes)ye.tagName==="LINK"&&ye.rel==="modulepreload"&&he(ye)}).observe(document,{childList:!0,subtree:!0});function ue(de){const ne={};return de.integrity&&(ne.integrity=de.integrity),de.referrerPolicy&&(ne.referrerPolicy=de.referrerPolicy),de.crossOrigin==="use-credentials"?ne.credentials="include":de.crossOrigin==="anonymous"?ne.credentials="omit":ne.credentials="same-origin",ne}function he(de){if(de.ep)return;de.ep=!0;const ne=ue(de);fetch(de.href,ne)}})();let e=Symbol,t=Array,[l,r,n,s,i,f,o,a,u,c,_]=t.from(t(11),e),h=e.toPrimitive,g=Object.assign,p=globalThis,w=M=>new Map(M),d=w(),I=!1,y=new WeakMap,v=M=>y.get(M),m=(M,re)=>{v(M).t.push(re)},S=M=>{let re={l:M,t:[],i:{}},ue=new Proxy(M,{get(he,de,ne){if(I){let ye=e(),ve={o:ue,u:[de]};return d.set(ye,ve),new Proxy({},{get(Fe,xe,Pe){return xe===h?()=>ye:(ve.u.push(xe),Pe)}})}return re.i[de]?re.i[de].value:Reflect.get(he,de,ne)},set(he,de,ne,ye){return(re.i[de]?re.i[de]._(ne):Reflect.set(he,de,ne,ye))&&re.t.map(ve=>ve(de,ue)),!0}});return y.set(ue,re),ue},b=(M,re)=>{m(M,(ue,he)=>re(he[ue],ue))},P=(M,re,ue)=>{v(M).i[re]=ue,ue.listen(he=>v(M).t.map(de=>de(re,he)))},$=M=>!!v(M),A=new WeakMap,C=M=>j(M.h),x=(M,re)=>re.reduce((ue,he)=>ue[C(he)],M),k=(M,re)=>{let ue=M.get(re);return O(ue)?ue:ue?new E({t:[],p:0,o:ue.o,u:ue.u.map(he=>({h:k(M,he)}))}):re};class E{I=e();m;get S(){return A.get(this)}P(re,ue,he){he.o&&((ne,ye)=>{let ve=v(ne);ve.t=ve.t.filter(Fe=>Fe!==ye)})(he.o,he.A);let de=ue.u.slice(0,re);he.C=x(ue.o,de)[C(he)],he.o=de.reverse().find(ne=>$(ne.C))?.C||ue.o,m(he.o,he.A)}k(re,ue){let he=this.S;if(!ue||ue===C(he.u[re])){for(;re<he.u.length;re++)this.P(re,he,he.u[re]);this.M()}}M(){this.S.t.map(re=>re(this.value))}constructor(re){A.set(this,re),re.p==0?re.u.map((ue,he)=>{ue.A=this.k.bind(this,he),O(ue.h)&&ue.h.listen(de=>ue.A()),this.P(he,re,ue)}):re.p==1?re.S.listen(ue=>this.M()):re.p==2&&re.O.map(ue=>ue.listen(he=>this.M()))}get value(){let re=this.S;return re.p==0?x(re.o,re.u):re.p==1?re.j(re.S.value):re.p==2?re.O.map(ue=>ue.value):void 0}_(re){let ue,he=this.S;return he.p==0?(x(he.o,he.u.slice(0,-1))[C(he.u[he.u.length-1])]=re,!0):!(he.p!=1||!he.T||(ue=he.T(re))===r||(he.S.value=ue,0))}set value(re){this._(re)}[l](){return this.S.O||null}[h](){return I&&d.set(this.I,this),this.I}listen(re){this.S.t.push(re)}zip(...re){return new E({t:[],p:2,O:[this,...re]})}andThen(re,ue){return this.map(he=>{let de=he?re:ue;return typeof de=="function"?de(he):de})}map(re,ue){return new E({t:[],p:1,S:this,j:re,T:ue})}mapEach(re){return this.map(ue=>t.from(ue).map(re))}}let O=M=>M instanceof E,j=M=>O(M)?M.value:M,T=(M,re,ue)=>{O(M)&&(ue?.(),M.listen(re)),re(j(M))},N=M=>M instanceof Y,R=M=>M instanceof Array,W=M=>M instanceof E,J=()=>{throw Error("dl")},L=w([[c,/\[\s*(?:(?<ns>\*|[-\w\P{ASCII}]*)\|)?(?<nm>[-\w\P{ASCII}]+)\s*(?:(?<op>\W?=)\s*(?<val>.+?)\s*(\s(?<case>[iIsS]))?\s*)?\]/gu],[i,/#(?<nm>[-\w\P{ASCII}]+)/gu],[f,/\.(?<nm>[-\w\P{ASCII}]+)/gu],[n,/\s*,\s*/g],[s,/\s*[\s>+~]\s*/g],[o,/::(?<nm>[-\w\P{ASCII}]+)(?:\((?<arg>¶*)\))?/gu],[a,/:(?<nm>[-\w\P{ASCII}]+)(?:\((?<arg>¶*)\))?/gu],[u,/(?:(?<ns>\*|[-\w\P{ASCII}]*)\|)?\*/gu],[_,/(?:(?<ns>\*|[-\w\P{ASCII}]*)\|)?(?<nm>[-\w\P{ASCII}]+)/gu]]),z=M=>M==a||M==o?RegExp(L.get(M).source.replace("¶","."),"gu"):L.get(M),q=(M,re)=>{let ue=0,he="";for(;re<M.length;re++){let de=M[re];if(de=="("?++ue:de==")"&&--ue,he+=de,ue===0)return he}return he},B=/(['"])([^\\\n]*?)\1/g,D=M=>{if((M=M.trim())==="")return[];let re=[];M=(M=M.replace(/\\./g,(de,ne)=>(re.push({N:de,R:ne}),"".repeat(de.length)))).replace(B,(de,ne,ye,ve)=>(re.push({N:de,R:ve}),`${ne}${"".repeat(ye.length)}${ne}`));{let de,ne=0;for(;(de=M.indexOf("(",ne))>-1;){let ye=q(M,de);re.push({N:ye,R:de}),M=`${M.substring(0,de)}(${"¶".repeat(ye.length-2)})${M.substring(de+ye.length)}`,ne=de+ye.length}}let ue=(de=>{if(!de)return[];let ne=[de];for(let[ve,Fe]of L.entries())for(let xe=0;xe<ne.length;xe++){let Pe=ne[xe];if(typeof Pe!="string")continue;Fe.lastIndex=0;let ke=Fe.exec(Pe);if(!ke)continue;let be=ke.index-1,me=[],Ce=ke[0],Se=Pe.slice(0,be+1);Se&&me.push(Se),me.push({...ke.groups,p:ve,W:Ce});let Ae=Pe.slice(be+Ce.length+1);Ae&&me.push(Ae),ne.splice(xe,1,...me)}let ye=0;for(let ve of ne)typeof ve=="string"?J():(ve.J=[ye,ye+=ve.W.length],ve.p!=s&&ve.p!=n||(ve.W=ve.W.trim()||" "));return ne})(M),he=[];for(let de of re.reverse())for(let ne of ue){let{R:ye,N:ve}=de;if(ne.J[0]>ye||ye+ve.length>ne.J[1])continue;let{W:Fe}=ne,xe=ye-ne.J[0];ne.W=Fe.slice(0,xe)+ve+Fe.slice(xe+ve.length),ne.W!==Fe&&he.push(ne)}for(let de of he){let ne=z(de.p);ne||J(),ne.lastIndex=0;let ye=ne.exec(de.W);ye||J(),g(de,ye.groups)}return ue},F=M=>M.map(re=>re.W).join(""),G=(M,...re)=>({L:M,q:re,B:U}),H="dlc",K=()=>[...t(16)].reduce(M=>M+Math.random().toString(36)[2],""),Q=":global(",U=(M,re,ue)=>{let he=D(`:where(.${ue})`),de=`:where(._${K()} `,ne=(ve,Fe)=>{for(let xe=0;xe<ve.length;xe++){let Pe,ke,be,me=ve[xe];if(me.p==a&&me.arg){let Ce=me.nm=="global",Se=ne(D(me.arg),Ce||Fe);Ce?(Pe=xe,ke=1,be=Se):(me.arg=F(Se),me.W=`:${me.nm}(${me.arg})`)}else if(!Fe&&(xe===ve.length-1||[s,n].includes(ve[xe+1].p))){for(Pe=xe;Pe>0&&ve[Pe].p==o;)Pe--;Pe++,ke=0,be=he}be&&(ve.splice(Pe,ke,...be),xe+=be.length)}return ve},ye=ve=>[...ve].map(Fe=>(Fe.selectorText&&(Fe.selectorText=F(ne(D(Fe.selectorText.replaceAll(de,Q)))).replace(/:scope/g,`.${ue}.${H}`)),Fe.cssRules&&ye(Fe.cssRules),Fe));M.innerText=re.replaceAll(Q,de),ye(M.sheet.cssRules)},V="dlcss-",X=p.document,Y=p.Node,Z=M=>new Text(M),ee=M=>new Comment(M),te=()=>V+K(),le=()=>!1,se=null,ie=(M,re,ue,he)=>{if(M==null)return[ee()];if(W(M)){let de=ee("["),ne=ee("]"),ye=null;return T(M,ve=>{if(ye&&!de.parentNode)return;let Fe=ie(ve,re,ue,M.m);if(ye){let xe=w(ye.map((me,Ce)=>[me,Ce])),Pe=Fe.filter(me=>xe.has(me)).map(me=>xe.get(me)),ke=w((me=>{let Ce,Se=[0],Ae=[],Me=1,Te=[];for(let Oe in me){let Ee,We,Ge=1,He=Me+1;for(;He>Ge;)Ee=Ge+Math.floor((He-Ge)/2),me[Se[Ee]]<me[Oe]?Ge=Ee+1:He=Ee;We=Ge,Ae[Oe]=Se[We-1],Se[We]=Oe,We>Me&&(Me=We)}Ce=Se[Me];for(let Oe=Me-1;Oe>=0;Oe--)Te[Oe]=me[Ce],Ce=Ae[Ce];return Te})(Pe).map(me=>[ye[me],,])),be=de;Fe.map(me=>{xe.has(me)&&ke.has(me)||re.insertBefore(me,be.nextSibling),be=me}),ye.filter(me=>!Fe.includes(me)&&me.parentNode===re).map(me=>re.removeChild(me))}ye=Fe}),[de,...ye,ne]}if(N(M)){let de,ne=ye=>{if(de=ye.classList){let ve=[...de],Fe=ve.find(xe=>xe.startsWith(V));if(ve.find(xe=>xe==H))return;Fe?he&&Fe!==he&&(de.remove(Fe),de.add(he)):de.add(he||ue),[...ye.childNodes].map(ne)}};return(he||ue)&&ne(M),[M]}return R(M)?M.flatMap(de=>ie(de,re,ue,he)):[Z(M)]},fe="createElement",oe=w(),ae=[],ce=(M,re,ue)=>{let{children:he,...de}=re;ue&&(de.key=ue),he||=[];let ne,ye=R(he)?he:[he];if(typeof M=="function"){let ve=S({});for(let ke in de){let be=de[ke];W(be)?P(ve,ke,be):ve[ke]=be}for(let ke of ye)W(ke)&&(ke.m||=se);let Fe=oe.get(M);if(M.style){let ke=M.style,be=X[fe]("style");if(!Fe){Fe={I:te(),D:[]};let me="";for(let Ce=0;Ce<ke.L.length;Ce++)if(me+=ke.L[Ce],Ce+1<ke.L.length){let Se=ke.q[Ce];if(typeof Se=="string")me+=Se;else{let Ae=K();me+=`var(--${Ae})`,Fe.D.push([Ae,Se])}}be.setAttribute(H,M.name),be.setAttribute(V+"id",Fe.I),X.head.append(be),ke.B(be,me,Fe.I),oe.set(M,Fe)}}let xe={state:ve,children:ye,id:Fe?.I},Pe=se;if(se=Fe?.I,ne=M.call(ve,xe),se=Pe,xe.root=ne,N(ne)&&(ne.$=xe,ne.classList.add(H),Fe))for(let[ke,be]of Fe.D){let me="--"+ke,Ce=ne.style;T(be(xe.state),Se=>{Se===void 0?Ce.removeProperty(me):Ce.setProperty(me,Se)})}xe.init?.(),N(ne)&&le?.()?ae.push(xe):le&&xe.mount?.()}else{let ve=de?.xmlns;ne=X[fe+(ve?"NS":"")](ve||M,ve&&M,de,ye);let Fe=(Pe,ke)=>{ke===void 0||ke===!1?ne.removeAttribute(Pe):ne.setAttribute(Pe,ke)};for(let Pe of ye)ie(Pe,ne,se).map(ke=>{ke.parentNode!==ne&&ne.appendChild(ke)});let xe=ne.classList;for(let Pe in de){let ke=de[Pe];if(Pe==="this")ke.value=ne;else if(Pe==="value"||Pe==="checked")T(ke,be=>{Fe(Pe,be),ne.value=be},()=>{ne.addEventListener("input",()=>ke.value=ne[Pe])});else if(Pe==="class"){let be=[];T(ke,me=>{let Ce=me.split(" ").filter(Se=>Se.length);be.length&&xe.remove(...be),Ce.length&&xe.add(...Ce),be=Ce})}else if(Pe.startsWith("on:"))ne.addEventListener(Pe.substring(3),be=>ke(be));else if(Pe.startsWith("class:")){let be=Pe.substring(6);T(ke,me=>{me?xe.add(be):xe.remove(be)})}else if(Pe.startsWith("attr:")){let be=Pe.substring(5);T(ke,me=>{ne[be]=me})}else if(Pe!="style"||typeof ke!="object"||W(ke))T(ke,be=>Fe(Pe,be));else for(let be in ke)T(ke[be],me=>{ne.style.setProperty(be,me)})}se&&![...xe].find(Pe=>Pe.startsWith(V))&&xe.add(se),ve&&(ne.innerHTML=ne.innerHTML)}return ne},_e=M=>M.children,ge=p.localStorage||{},pe="__dls_ty",we=(M,re)=>{let{ident:ue,backing:he,autosave:de}=re;ue="dls-"+ue;let ne=de==="auto";he==="localstorage"&&(he={read:be=>ge[be]||null,write:(be,me)=>ge[be]=me});let ye=Promise.all([]),ve=()=>{ye=(async()=>{await ye;let be=JSON.stringify(M,(me,Ce)=>{return $(Ce)?{[pe]:"s",v:(Se=Ce,v(Se).l)}:Ce;var Se});be!==""&&await he.write(ue,be)})()},Fe=be=>{$(be)&&b(be,Fe),ve()},xe=(be,me)=>{for(let Ce in me){let Se=me[Ce];$(Se)&&ne&&b(Se,Fe),Se instanceof Object&&Ce in be&&g(Se,xe(be[Ce],Se))}g(be,me)},Pe=be=>{be&&xe(M,JSON.parse(be,(Ce,Se)=>Se&&Se[pe]==="s"?S(Se.v):Se));let me=S(M);return b(me,Fe),me},ke=he.read(ue);return ke instanceof Promise?ke.then(Pe):Pe(ke)},Ie=()=>{let M=[],re=ue=>((he,de)=>de.map(ne=>{let ye=se;se=ne.m,ne.A(he),se=ye}))(ue,M);return re.listen=ue=>{M.push({A:ue,m:se})},re};Object.defineProperty(globalThis,"use",{get:()=>(I=!0,(M,...re)=>{I=!1;let ue=d;if(d=w(),M instanceof Array&&"raw"in M)return((de,ne,ye)=>{let ve=S({}),Fe=[];for(let xe in ne)if(Fe.push(ne[xe]),ye[xe]){let Pe=ye[xe],ke=k(de,Pe[h]());if(O(ke)){let be=Fe.length;ke.listen(me=>{Fe[be]=me,ve.F=Fe.join("")}),Fe.push(ke.value)}else Fe.push(Pe)}return ve.F=Fe.join(""),use(ve.F)})(ue,M,re);let he=de=>k(ue,de[h]());return M=he(M),re.length?M.zip(...re.map(he)):M}),configurable:!0}),ce[l]=()=>oe=w(),ce[r]=()=>ae.splice(0,ae.length);let settings=we({name:""},{backing:"localstorage",autosave:"auto",ident:"oneshot-wasm"});globalThis.settings=settings;let SteamJS={GetAchievement(M){return console.debug("[Steamworks] GetAchievement",M),!1},SetAchievement(M){console.debug("[Steamworks] SetAchievement",M)},GetStat(M){return console.debug("[Steamworks] GetStat",M),0},SetStat(M,re){console.debug("[Steamworks] SetStat",M,re)},GetPersonaName(){return console.debug("[Steamworks] GetPersonaName"),settings.name},GetLanguage(){console.debug("[Steamworks] GetLanguage");const M={"zh-CN":"schinese","zh-SG":"schinese","zh-TW":"tchinese","zh-HK":"tchinese","pt-BR":"brazilian","pt-PT":"portuguese","es-419":"latam","es-ES":"spanish",de:"german",fr:"french",it:"italian",ja:"japanese",ko:"korean",ru:"russian"};return M[navigator.language]||M[navigator.language.split("-")[0]]||"english"}};const SEAMLESSCOUNT=10,gameState=S({ready:!1,assetsReady:!1,diskInserted:!1,initting:!1,playing:!1}),loglisteners=[];function proxyConsole(M,re){const ue=console[M].bind(console);return console[M]=(...he)=>{let de;try{de=he.join(" ")}catch{de="<failed to render>"}ue(...he);for(const ne of loglisteners)ne({color:re,log:de})},ue}proxyConsole("error","var(--error)");proxyConsole("warn","var(--warning)");proxyConsole("log","var(--fg)");proxyConsole("info","var(--info)");proxyConsole("debug","var(--fg4)");let wasm,dotnet,exports$1;function getDlls(){const M=wasm.dotnet.instance.config;return[...M.resources?.coreAssembly||[],...M.resources?.assembly||[]].map(ue=>[ue.name,ue.virtualPath])}async function preInit(){if(console.log("preinit"),gameState.ready)return;let url="../_framework/dotnet.js";wasm=await eval(`import("${url}")`),dotnet=wasm.dotnet,console.debug("initializing dotnet");const runtime=await dotnet.withConfig({}).withRuntimeOptions(["--jiterpreter-minimum-trace-hit-count=500","--jiterpreter-trace-monitoring-period=100","--jiterpreter-trace-monitoring-max-average-penalty=150",`--jiterpreter-wasm-bytes-limit=${64*1024*1024}`,`--jiterpreter-table-size=${32*1024}`,"--jiterpreter-stats-enabled"]).create(),config=runtime.getConfig();exports$1=await runtime.getAssemblyExports(config.mainAssemblyName),console.log(exports$1),runtime.setModuleImports("SteamJS",SteamJS),self.wasm={Module:runtime.Module,FS:runtime.Module.FS,dotnet,runtime,config,exports:exports$1};const dlls=getDlls(),loc=location.pathname;await runtime.runMain(),await exports$1.OneshotLoader.PreInit(loc,dlls.map(M=>`${M[0]}|${M[1]}`)),console.debug("dotnet initialized"),gameState.ready=!0}async function patch(){console.log(exports$1),await exports$1.OneshotPatcher.Patch()}async function run(){gameState.playing=!0,gameState.initting=!0,console.log("Init..."),console.time("Init "),await exports$1.OneshotLoader.Init(),console.timeLog("Init ");for(let M=0;M<SEAMLESSCOUNT;M++)if(console.debug(`SeamlessInit${M}...`),!await exports$1.OneshotLoader.RunOneFrame())throw new Error("RunOneFrame() Failed!");console.timeEnd("Init "),gameState.initting=!1,await exports$1.OneshotLoader.MainLoop(),console.debug("Cleanup..."),await exports$1.OneshotLoader.Cleanup(),gameState.playing=!1}function getDefaultExportFromCjs(M){return M&&M.__esModule&&Object.prototype.hasOwnProperty.call(M,"default")?M.default:M}var untar$2={exports:{}},untar$1=untar$2.exports,hasRequiredUntar;function requireUntar(){return hasRequiredUntar||(hasRequiredUntar=1,(function(M,re){(function(ue,he){M.exports=he()})(untar$1,function(){function ue(xe){function Pe(Se){for(var Ae=0,Me=ke.length;Ae<Me;++Ae)ke[Ae](Se);be.push(Se)}if(typeof Promise!="function")throw new Error("Promise implementation not available in this environment.");var ke=[],be=[],me=new Promise(function(Se,Ae){xe(Se,Ae,Pe)});me.progress=function(Se){if(typeof Se!="function")throw new Error("cb is not a function.");for(var Ae=0,Me=be.length;Ae<Me;++Ae)Se(be[Ae]);return ke.push(Se),me};var Ce=me.then;return me.then=function(Se,Ae,Me){return Ce.call(me,Se,Ae),Me!==void 0&&me.progress(Me),me},me}function he(xe){if(!(xe instanceof ArrayBuffer))throw new TypeError("arrayBuffer is not an instance of ArrayBuffer.");if(!ye.Worker)throw new Error("Worker implementation is not available in this environment.");return new ue(function(Pe,ke,be){var me=new Worker(ne),Ce=[];me.onerror=function(Se){ke(Se)},me.onmessage=function(Se){switch(Se=Se.data,Se.type){case"log":console[Se.data.level]("Worker: "+Se.data.msg);break;case"extract":var Ae=de(Se.data);Ce.push(Ae),be(Ae);break;case"complete":me.terminate(),Pe(Ce);break;case"error":me.terminate(),ke(new Error(Se.data.message));break;default:me.terminate(),ke(new Error("Unknown message from worker: "+Se.type))}},me.postMessage({type:"extract",buffer:xe},[xe])})}function de(xe){return Object.defineProperties(xe,Fe),xe}var ne,ye=window||this,ve=ye.URL||ye.webkitURL,Fe={blob:{get:function(){return this._blob||(this._blob=new Blob([this.buffer]))}},getBlobUrl:{value:function(){return this._blobUrl||(this._blobUrl=ve.createObjectURL(this.blob))}},readAsString:{value:function(){for(var xe=this.buffer,Pe=xe.byteLength,ke=1,be=new DataView(xe),me=[],Ce=0;Ce<Pe;++Ce){var Se=be.getUint8(Ce*ke,!0);me.push(Se)}return this._string=String.fromCharCode.apply(null,me)}},readAsJSON:{value:function(){return JSON.parse(this.readAsString())}}};return ne=(window||this).URL.createObjectURL(new Blob(['"use strict";function UntarWorker(){}function decodeUTF8(e){for(var r="",t=0;t<e.length;){var a=e[t++];if(a>127){if(a>191&&a<224){if(t>=e.length)throw"UTF-8 decode: incomplete 2-byte sequence";a=(31&a)<<6|63&e[t]}else if(a>223&&a<240){if(t+1>=e.length)throw"UTF-8 decode: incomplete 3-byte sequence";a=(15&a)<<12|(63&e[t])<<6|63&e[++t]}else{if(!(a>239&&a<248))throw"UTF-8 decode: unknown multibyte start 0x"+a.toString(16)+" at index "+(t-1);if(t+2>=e.length)throw"UTF-8 decode: incomplete 4-byte sequence";a=(7&a)<<18|(63&e[t])<<12|(63&e[++t])<<6|63&e[++t]}++t}if(a<=65535)r+=String.fromCharCode(a);else{if(!(a<=1114111))throw"UTF-8 decode: code point 0x"+a.toString(16)+" exceeds UTF-16 reach";a-=65536,r+=String.fromCharCode(a>>10|55296),r+=String.fromCharCode(1023&a|56320)}}return r}function PaxHeader(e){this._fields=e}function TarFile(){}function UntarStream(e){this._bufferView=new DataView(e),this._position=0}function UntarFileStream(e){this._stream=new UntarStream(e),this._globalPaxHeader=null}if(UntarWorker.prototype={onmessage:function(e){try{if("extract"!==e.data.type)throw new Error("Unknown message type: "+e.data.type);this.untarBuffer(e.data.buffer)}catch(r){this.postError(r)}},postError:function(e){this.postMessage({type:"error",data:{message:e.message}})},postLog:function(e,r){this.postMessage({type:"log",data:{level:e,msg:r}})},untarBuffer:function(e){try{for(var r=new UntarFileStream(e);r.hasNext();){var t=r.next();this.postMessage({type:"extract",data:t},[t.buffer])}this.postMessage({type:"complete"})}catch(a){this.postError(a)}},postMessage:function(e,r){self.postMessage(e,r)}},"undefined"!=typeof self){var worker=new UntarWorker;self.onmessage=function(e){worker.onmessage(e)}}PaxHeader.parse=function(e){for(var r=new Uint8Array(e),t=[];r.length>0;){var a=parseInt(decodeUTF8(r.subarray(0,r.indexOf(32)))),n=decodeUTF8(r.subarray(0,a)),i=n.match(/^\\d+ ([^=]+)=(.*)\\n$/);if(null===i)throw new Error("Invalid PAX header data format.");var s=i[1],o=i[2];0===o.length?o=null:null!==o.match(/^\\d+$/)&&(o=parseInt(o));var f={name:s,value:o};t.push(f),r=r.subarray(a)}return new PaxHeader(t)},PaxHeader.prototype={applyHeader:function(e){this._fields.forEach(function(r){var t=r.name,a=r.value;"path"===t?(t="name",void 0!==e.prefix&&delete e.prefix):"linkpath"===t&&(t="linkname"),null===a?delete e[t]:e[t]=a})}},UntarStream.prototype={readString:function(e){for(var r=1,t=e*r,a=[],n=0;n<e;++n){var i=this._bufferView.getUint8(this.position()+n*r,!0);if(0===i)break;a.push(i)}return this.seek(t),String.fromCharCode.apply(null,a)},readBuffer:function(e){var r;if("function"==typeof ArrayBuffer.prototype.slice)r=this._bufferView.buffer.slice(this.position(),this.position()+e);else{r=new ArrayBuffer(e);var t=new Uint8Array(r),a=new Uint8Array(this._bufferView.buffer,this.position(),e);t.set(a)}return this.seek(e),r},seek:function(e){this._position+=e},peekUint32:function(){return this._bufferView.getUint32(this.position(),!0)},position:function(e){return void 0===e?this._position:void(this._position=e)},size:function(){return this._bufferView.byteLength}},UntarFileStream.prototype={hasNext:function(){return this._stream.position()+4<this._stream.size()&&0!==this._stream.peekUint32()},next:function(){return this._readNextFile()},_readNextFile:function(){var e=this._stream,r=new TarFile,t=!1,a=null,n=e.position(),i=n+512;switch(r.name=e.readString(100),r.mode=e.readString(8),r.uid=parseInt(e.readString(8)),r.gid=parseInt(e.readString(8)),r.size=parseInt(e.readString(12),8),r.mtime=parseInt(e.readString(12),8),r.checksum=parseInt(e.readString(8)),r.type=e.readString(1),r.linkname=e.readString(100),r.ustarFormat=e.readString(6),r.ustarFormat.indexOf("ustar")>-1&&(r.version=e.readString(2),r.uname=e.readString(32),r.gname=e.readString(32),r.devmajor=parseInt(e.readString(8)),r.devminor=parseInt(e.readString(8)),r.namePrefix=e.readString(155),r.namePrefix.length>0&&(r.name=r.namePrefix+"/"+r.name)),e.position(i),r.type){case"0":case"":r.buffer=e.readBuffer(r.size);break;case"1":break;case"2":break;case"3":break;case"4":break;case"5":break;case"6":break;case"7":break;case"g":t=!0,this._globalPaxHeader=PaxHeader.parse(e.readBuffer(r.size));break;case"x":t=!0,a=PaxHeader.parse(e.readBuffer(r.size))}void 0===r.buffer&&(r.buffer=new ArrayBuffer(0));var s=i+r.size;return r.size%512!==0&&(s+=512-r.size%512),e.position(s),t&&(r=this._readNextFile()),null!==this._globalPaxHeader&&this._globalPaxHeader.applyHeader(r),null!==a&&a.applyHeader(r),r}};'])),he})})(untar$2)),untar$2.exports}var untarExports=requireUntar();const untar=getDefaultExportFromCjs(untarExports),rootFolder=await navigator.storage.getDirectory();let sourceFolder=null;function setSourceFolder(M){sourceFolder=M,gameState.diskInserted=!0}function getSourceFolder(){return sourceFolder}async function copyFile(M,re){const ue=await M.getFile().then(ne=>ne.stream()),de=await(await re.getFileHandle(M.name,{create:!0})).createWritable();await ue.pipeTo(de)}async function countFolder(M){let re=0;async function ue(he){for await(const[de,ne]of he)ne.kind==="file"?re++:await ue(ne)}return await ue(M),re}async function copyFolder(M,re,ue){async function he(ne,ye){for await(const[ve,Fe]of ne)if(Fe.kind==="file")await copyFile(Fe,ye),ue&&ue(ve);else{const xe=await ye.getDirectoryHandle(ve,{create:!0});await he(Fe,xe)}}const de=await re.getDirectoryHandle(M.name,{create:!0});await he(M,de)}let GAMEDATA_FOLDERS=["autotiles","loc","maps","music","music_effects","sfx","tilesets","twm","txt"],CONTENT_FOLDERS=["autotiles","facepics","fogs","footprints","glyphs","item_icons","lightmaps","npc","panoramas","partner_logos","pictures","shaders","the_world_machine","tilesets","titles","transitions","ui"];async function verifyGameFolder(M){try{try{console.debug("[verifyGameFolder] verifying OneShotMGMac.dll"),await M.getFileHandle("OneShotMGMac.dll")}catch{console.debug("[verifyGameFoler] Uploaded game is not the Mac version, checking for Windows version"),console.debug("[verifyGameFolder] verifying OneShotMG.exe"),await M.getFileHandle("OneShotMG.exe")}console.debug("[verifyGameFolder] verifying content");let re=await M.getDirectoryHandle("content");console.debug("[verifyGameFolder] verifying gamedata");let ue=await M.getDirectoryHandle("gamedata");for(let he of CONTENT_FOLDERS)console.debug("[verifyGameFolder] verifying content/"+he),await re.getDirectoryHandle(he);for(let he of GAMEDATA_FOLDERS)console.debug("[verifyGameFolder] verifying gamedata/"+he),await ue.getDirectoryHandle(he);return!0}catch{return!1}}async function downloadAndExtractTarParts(M){const re=Ce=>{const Se=String.fromCharCode(97+Math.floor(Ce/26)),Ae=String.fromCharCode(97+Ce%26);return Se+Ae},he=[];for(let Ce=0;Ce<18;Ce++){const Ae=`oneshot.tar.part${re(Ce)}`;M(Ce/19,`Downloading part (THIS MAY TAKE AWHILE) ${Ce+1}/18...`);const Me=await fetch(Ae);if(!Me.ok)throw new Error(`Failed to download ${Ae}`);const Te=await Me.arrayBuffer();he.push(Te)}M(18/19,"Combining parts...");const de=he.reduce((Ce,Se)=>Ce+Se.byteLength,0),ne=new Uint8Array(de);let ye=0;for(const Ce of he)ne.set(new Uint8Array(Ce),ye),ye+=Ce.byteLength;M(1,"Extracting archive... (this part caused me so much pain)");const ve=new DecompressionStream("gzip"),Fe=new Blob([ne]).stream().pipeThrough(ve),xe=await new Response(Fe).arrayBuffer(),Pe=await untar(xe),ke=await rootFolder.getDirectoryHandle("OneShot",{create:!0});let be=0;const me=Pe.length;for(const Ce of Pe){M(be/me,Ce.name),be++;const Se=Ce.name.split("/").filter(Me=>Me&&Me!==".");if(Se.length===0)continue;let Ae=ke;for(let Me=0;Me<Se.length-1;Me++)Ae=await Ae.getDirectoryHandle(Se[Me],{create:!0});if(Ce.buffer.byteLength>0){const Me=Se[Se.length-1],Oe=await(await Ae.getFileHandle(Me,{create:!0})).createWritable();await Oe.write(Ce.buffer),await Oe.close()}}}async function copyGame(M,re){if(!await verifyGameFolder(M))throw new Error("Invalid game folder");let ue=await rootFolder.getDirectoryHandle("OneShot",{create:!0}),he=await M.getDirectoryHandle("content"),de=await M.getDirectoryHandle("gamedata"),ne=-1,ye=1+await countFolder(he)+await countFolder(de),ve=Fe=>{ne++,re(ne/ye,Fe)};ve("");try{await M.getFileHandle("OneShotMGMac.dll"),await copyFile(await M.getFileHandle("OneShotMGMac.dll"),ue)}catch{await copyFile(await M.getFileHandle("OneShotMG.exe"),ue)}ve("OneShotMG"),await copyFolder(he,ue,ve),await copyFolder(de,ue,ve)}async function wasGameCopied(){let M;try{M=await rootFolder.getDirectoryHandle("OneShot")}catch{return!1}return await verifyGameFolder(M)}async function wasPatched(){try{return await rootFolder.getFileHandle("OneShot.dll"),!0}catch{return!1}}gameState.assetsReady=await wasGameCopied()&&await wasPatched();gameState.diskInserted=gameState.assetsReady;let Header=function(){return ce("div",{class:"header",children:this.text})};Header.style=G`
	:scope {
		border-bottom: 4px double var(--oneshot);
		padding: .25rem;
		padding-left: 1rem;
		padding-top: .5rem;
		width: max-content;
	}
`;let GenericFooter=function(){return ce("div",{class:"footer",children:use(this.status)})};GenericFooter.style=G`
	:scope {
		border-top: 1px solid var(--oneshot);
		padding: 0.25rem;
		padding-inline: 0.5rem;
		width: 100%;
		min-height: 2rem;
	}
`;let CopyFooter=function(){return ce("div",{class:"footer",children:ce("div",{class:"message",children:use(this.status)})})};CopyFooter.style=G`
	:scope {
		border-top: 1px solid var(--oneshot);
		width: 100%;
		min-height: 2rem;
		padding: .25rem;
		display: flex;
		justify-content: flex-end;
	}

	.message {
		border-left: 1px solid var(--oneshot);
		padding-inline: 0.5rem;
	}
`;let InsertDiskScreen=function(){return ce("div",{class:"setup-screen",children:[ce(Header,{text:"World Machine Setup"}),ce("div",{class:"setup-content",children:ce("p",{children:"Please insert the World Machine OS disk into Drive A:"})}),ce(GenericFooter,{status:"Waiting for disk"})]})};InsertDiskScreen.style=G`
	p {
		max-width: 15rem;
		text-align: center;
	}

	.setup-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}
`;let WelcomeScreen=function(){return ce("div",{class:"setup-screen",children:[ce(Header,{text:"World Machine Setup"}),ce("div",{class:"setup-content",children:[ce("b",{children:"Welcome to Setup."}),ce("p",{children:"The Setup program for the TWM Labs World Machine operating system prepares World Machine to run on your computer."}),ce("ul",{children:[ce("li",{children:"To learn more about Setup before continuing, refer to the attached notes."}),ce("li",{children:"To set up World Machine now, click the Continue button."}),ce("li",{children:"To quit Setup without installing World Machine, press Ctrl+W."})]}),ce("br",{}),ce("button",{class:"setup-button","on:click":this.next,children:"Continue"})]}),ce(GenericFooter,{status:"Ctrl+W=Exit"})]})},NameEntryScreen=function(){this.nameInput="";let M=()=>{this.nameInput.trim()&&(settings.name=this.nameInput.trim(),this.next()),document.querySelector("#sticky-note-widget")?.classList.add("hint"),setTimeout(()=>{document.querySelector("#sticky-note-widget")?.classList.remove("hint")},1400)};return ce("div",{class:"setup-screen",children:[ce(Header,{text:"World Machine Setup"}),ce("div",{class:"setup-content",children:[ce("b",{children:"Owner Registration"}),ce("br",{}),ce("p",{children:"Enter the first name of this machine's owner:"}),ce("input",{class:"name-input",placeholder:"Your name...",value:use(this.nameInput),"on:keydown":re=>re.key==="Enter"&&M()}),ce("br",{}),ce("br",{}),ce("button",{class:"setup-button","on:click":M,disabled:use(this.nameInput).map(re=>!re.trim()),children:"Continue"})]}),ce(GenericFooter,{status:""})]})},CopyingScreen=function(){return ce("div",{class:"setup-screen",children:[ce(Header,{text:"World Machine Setup"}),ce("div",{class:"setup-content",children:ce("div",{class:"inner-content",children:[ce("p",{children:["Please wait while Setup copies files to the World Machine installation folders.",ce("br",{}),"Please do not exit this screen until the process is complete."]}),ce("br",{}),ce("div",{class:"box",children:use(this.patching).andThen(ce("p",{children:"Preparing..."}),ce(_e,{children:[ce("span",{children:"Setup is copying files..."}),ce("p",{children:[use(this.progress).map(M=>Math.floor(M*100)),"%"]}),ce("div",{class:"progress-bar",children:ce("div",{class:"progress-fill",style:{width:use`calc(${this.progress}*100%)`}})})]}))})]})}),use(this.patching).andThen(ce(CopyFooter,{status:"Applying patches..."}),ce(CopyFooter,{status:use`Copying: ${this.currentFile}`}))]})};CopyingScreen.style=G`
	p {
		text-align: center;
		margin: .5rem;
	}
	.setup-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 1rem;
	}
	.inner-content {
		max-width: 40rem;
	}

	.box {
		border: 4px double var(--oneshot);
		padding: 1rem;
	}

	.progress-bar {
		width: 100%;
		height: 2rem;
		border: 2px solid var(--oneshot);
		background: #000;
		margin-top: 0.25rem;

		display: flex;
		align-items: center;
		justify-content: flex-start;
	}

	.progress-fill {
		height: 100%;
		background: var(--oneshot);
	}
`;let SetupOverlay=function(){return ce("div",{class:"setup-overlay",children:[use(this.step).map(M=>M==="welcome").andThen(ce(WelcomeScreen,{next:this.onWelcomeNext})),use(this.step).map(M=>M==="insert-disk").andThen(ce(InsertDiskScreen,{})),use(this.step).map(M=>M==="copying").andThen(ce(CopyingScreen,{progress:use(this.progress),patching:use(this.patching),currentFile:use(this.currentFile)})),use(this.step).map(M=>M==="name").andThen(ce(NameEntryScreen,{next:this.onNameNext}))]})};SetupOverlay.style=G`
	:scope {
		position: absolute;
		inset: 0;
		background: #000;
		color: var(--oneshot);
		font-size: 1.25rem;
		display: flex;
		z-index: 10;
	}
`;let PlayButton=function(){return ce("button",{"on:click":this.onPower,disabled:use(gameState.playing),"class:ready":use(gameState.ready).map(M=>M),children:ce("svg",{xmlns:"http://www.w3.org/2000/svg",height:"24px",viewBox:"0 -960 960 960",width:"24px",fill:"currentcolor",children:ce("path",{d:"M480-46q-91 0-169.99-34.08-78.98-34.09-137.41-92.52-58.43-58.43-92.52-137.41Q46-389 46-480q0-91.34 33.5-170.17Q113-729 172-788l90 89q-42 42-66 98.17t-24 121.06Q172-350 261-261t219 89q130 0 219-89t89-218.77q0-64.89-23.5-121.06T699-699l89-89q59 59 92.5 137.83Q914-571.34 914-480q0 91-34.08 169.99-34.09 78.98-92.52 137.41-58.43 58.43-137.41 92.52Q571-46 480-46Zm-63-371v-497h126v497H417Z"})})})};PlayButton.style=G`
	:scope {
		height: 100%;
		aspect-ratio: 1 / 1;
		
		border: none;
		border-radius: 50%;

		cursor: not-allowed;

		--led-color: var(--play-led-not-ready);

		background: color-mix(in srgb, var(--button-bg), var(--led-color) 60%);
		color: var(--button-fg);

		transition: background 0.15s linear;

		display: flex;
		align-items: center;
		justify-content: center;
	}

	:scope.ready {
		cursor: auto;
		--led-color: var(--play-led-ready);
	}

	:scope:disabled {
		cursor: not-allowed;
		--led-color: var(--button-bg);
	}
`;let CopyAssetsSlot=function(){return ce("button",{"on:click":this.insertDisk,disabled:use(gameState.playing),children:[use(gameState.diskInserted).map(M=>M?"Disk Inserted":"Insert a Disk"),ce("div",{class:"led","class:blinking":use(gameState.diskInserted).map(M=>!M)})]})};CopyAssetsSlot.style=G`
	:scope {
		background: var(--button-bg);
		color: var(--button-fg);
		border: none;
		border-radius: 8px;

		cursor: pointer;

		display: flex;
		gap: 0.5rem;
		align-items: center;
		padding: 0.5rem;

		font-size: 1.5rem;
	}
	:scope:disabled {
		cursor: not-allowed;
	}

	.led {
		align-self: start;
		width: 12px;
		border-radius: 100%;
		aspect-ratio: 1 / 1;
		background: var(--led-ok);
	}
	.led.blinking {
		animation: 1s ease assets-led infinite;
	}

	@keyframes assets-led {
		from, to { background: #000; }
		50% {
			background: var(--led-error);
		}
	}
`;let MONOMOD_WASM="https://github.com/r58Playz/MonoMod",GITHUB="https://github.com/MercuryWorkshop/webshot",StickyNote=function(){let M=re=>{re.stopPropagation(),this.done()};return ce("div",{children:[ce("div",{class:"headline",children:"WebShot – README"}),ce("p",{class:"info",children:["Machine Owned By:",ce("input",{type:"text",value:use(settings.name),style:"font-family: var(--font-script); font-style: italic;"})]}),ce("p",{children:["This is a port of OneShot: World Machine Edition to the browser using dotnet and FNA's threaded WebAssembly support. It also technically supports hotpatching the game through ",ce("a",{href:MONOMOD_WASM,target:"_blank",children:"MonoMod.WASM"})," but there's no modloader yet!"]}),ce("p",{children:["You will need to own the game and have it downloaded to play this port. The source is available on ",ce("a",{href:GITHUB,target:"_blank",children:"GitHub"}),"."]}),ce("div",{class:"exit",children:ce("button",{"on:click":M,children:[ce("span",{children:"["})," CLOSE ",ce("span",{children:"]"})]})})]})};StickyNote.style=G`
	:scope {
		background: var(--sticky-note);
		color: #000;
		aspect-ratio: 1 / 1;
		height: 100%;
		overflow: hidden;
		
		padding: 2rem;
		font-size: 1.25rem;
	}

	.headline {
		font-size: 1.6rem;
		/* text-align: center; */
		/* margin-bottom: .5rem; */
	}

	.info {
		margin-bottom: .5rem;
		margin-top: .5rem;
	}

	input, button {
		background: none;
		outline: none;
		border: none;
		padding: 0 0.25rem;
		font-size: 1.25rem;
	}

	input {
		border: none;
	}

	.exit {
		display: flex;
		justify-content: center;
	}

	button {
		font-size: 1.4rem;
	}
	button span {
		visibility: hidden;
	}
	button:hover span {
		visibility: visible;
	}
`;let StickyNoteWidget=function(){return this.expanded=!1,ce("div",{"class:expanded":use(this.expanded),id:"sticky-note-widget",class:"sticky-note-widget",children:[ce("div",{class:"placeholder"}),ce("div",{class:"backdrop","on:click":()=>this.expanded=!1}),ce("div",{class:"sticky-note","on:click":()=>this.expanded=!this.expanded,children:ce(StickyNote,{done:()=>{this.expanded=!1}})})]})};StickyNoteWidget.style=G`
	:scope {
		align-self: flex-end;
		overflow: visible;
	}

	.placeholder {
		width: 16rem;
		height: 2.25rem;
		transition: height 0.2s linear;
	}

	:scope:hover:not(.expanded) .placeholder {
		height: 3rem;
	}

	.backdrop {
		position: fixed;
		inset: 0;
		z-index: 99;
		backdrop-filter: blur(0px);
		background: transparent;
		pointer-events: none;
		transition: backdrop-filter 0.4s ease, background 0.4s ease;
	}

	:scope.expanded .backdrop {
		pointer-events: auto;
		backdrop-filter: blur(1px);
		background: rgba(0, 0, 0, 0.15);
	}

	.sticky-note {
		position: fixed;
		bottom: 1rem;
		left: 17rem;
		width: 30rem;
		height: 30rem;
		cursor: pointer;
		transform: rotate(2deg) translateY(calc(100% - 2.75rem));
		transform-origin: top right;
		transition: transform 0.4s, bottom 0.4s, left 0.4s;
		z-index: 100;
	}

	:scope:hover:not(.expanded) .sticky-note {
		transform: rotate(0deg) translateY(calc(100% - 5rem));
	}

	:scope.hint:not(.expanded) .sticky-note {
		transform: rotate(0deg) translateY(calc(100% - 7rem));
	}

	.sticky-note > * {
		width: 100%;
		height: 100%;
	}

	:scope.expanded .sticky-note {
		bottom: 50%;
		left: 50%;
		transform: rotate(0deg) translate(-50%, 50%);
	}
`;let GameView=function(){this.preinit.listen(async()=>{await preInit()}),this.setupStep="none",this.copyProgress=0,this.patching=!1,this.currentFile="";let M=async()=>{let ne=await showDirectoryPicker();if(!await verifyGameFolder(ne)){alert("Invalid game folder");return}setSourceFolder(ne),this.setupStep==="insert-disk"&&await re()},re=async()=>{this.setupStep="copying",this.copyProgress=0,this.currentFile="";let ne=getSourceFolder();try{await copyGame(ne,(ye,ve)=>{this.copyProgress=ye,this.currentFile=ve})}catch(ye){alert("There was an error while copying: "+ye.message),this.setupStep="none";return}this.patching=!0,this.copyProgress=0,await patch(),gameState.assetsReady=await wasGameCopied()&&await wasPatched(),this.patching=!1,this.setupStep="none",run()},ue=async()=>{if(gameState.assetsReady&&settings.name){run();return}this.setupStep="welcome"},he=()=>{this.setupStep="name"},de=async()=>{this.setupStep="copying",this.copyProgress=0,this.currentFile="";try{await downloadAndExtractTarParts((ne,ye)=>{this.copyProgress=ne,this.currentFile=ye})}catch(ne){alert("There was an error while downloading: "+ne.message),this.setupStep="none";return}this.patching=!0,this.copyProgress=0,await patch(),gameState.assetsReady=await wasGameCopied()&&await wasPatched(),this.patching=!1,this.setupStep="none",run()};return ce("div",{children:[ce("div",{class:"screen",children:[use(this.setupStep).map(ne=>ne!=="none").andThen(ce(SetupOverlay,{step:use(this.setupStep),progress:use(this.copyProgress),patching:use(this.patching),currentFile:use(this.currentFile),onWelcomeNext:he,onNameNext:de})),ce("div",{class:"canvas-wrapper","on:contextmenu":ne=>ne.preventDefault(),children:ce("canvas",{id:"canvas",class:"canvas"})})]}),ce("div",{class:"buttons",children:[ce(CopyAssetsSlot,{insertDisk:M}),ce(StickyNoteWidget,{}),ce("div",{class:"expand"}),ce(PlayButton,{onPower:ue})]})]})};GameView.style=G`
	:scope {
		width: 100%;
		height: 100%;
		overflow: hidden;
		background: var(--monitor-bg);

		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding: 1rem;
	}

	.screen {
		background: #000;
		flex: 1;

		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		border-radius: 4px;
		overflow: hidden;
		position: relative;
	}
	.canvas-wrapper {
		--height: min(calc(calc(100vw - 2rem) * 9 / 16), calc(100vh - 6rem));
		--width: calc(var(--height) * 16 / 9);
		height: var(--height);
		aspect-ratio: 16 / 9;
		cursor: none;
		position: relative;
	}
	.canvas-wrapper > * {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
	}

	.copying-overlay {
		display: flex;
		flex-direction: column;
		gap: calc(var(--height) * 0.02);
		align-items: center;
		justify-content: center;

		color: var(--oneshot);
		font-size: calc(var(--height) * 0.07);
	}
	.copying-overlay .progress {
		border: calc(var(--height) * 0.01) solid var(--oneshot);
		width: calc(var(--width) * 0.5);
		height: calc(var(--height) * 0.1);
		padding: calc(var(--height) * 0.0075);
	}

	.copying-overlay .progress-inner {
		width: 100%;
		height: 100%;

		position: relative;
		overflow: hidden;
	}
	.copying-overlay .bar {
		background: var(--oneshot);
		width: calc(100% * var(--progress));
		height: 100%;
	}
	.copying-overlay .bar.patching {
		position: absolute;
		width: 40%;
		animation: 3s linear progress-indeterminate infinite;
	}
	.copying-overlay .tiny {
		font-size: calc(var(--height) * 0.03);
	}

	.buttons {
		height: 3rem;
		display: flex;
		gap: 2rem;
	}

	.expand { flex: 1; }

	@keyframes progress-indeterminate {
		0% { left: -40%; }
		100% { left: 100%; }
	}
`;let App=function(){let M=Ie();return setTimeout(()=>M(),0),ce("div",{id:"app",children:ce(GameView,{preinit:M})})};App.style=G`
	:scope {
		width: 100%;
		height: 100%;

		position: relative;
		overflow: hidden;
	}
`;document.querySelector("#app")?.replaceWith(ce(App,{}));
