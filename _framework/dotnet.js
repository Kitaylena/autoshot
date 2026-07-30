//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

var e=!0;const t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,8,1,6,0,6,64,25,11,11])),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),n=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),r=Symbol.for("wasm promise_control");function i(e,t){let o=null;const n=new Promise((function(n,r){o={isDone:!1,promise:null,resolve:t=>{o.isDone||(o.isDone=!0,n(t),e&&e())},reject:e=>{o.isDone||(o.isDone=!0,r(e),t&&t())}}}));o.promise=n;const i=n;return i[r]=o,{promise:i,promise_control:o}}function s(e){return e[r]}function a(e){e&&function(e){return void 0!==e[r]}(e)||qe(!1,"Promise is not controllable")}const l="__mono_message__",c=["debug","log","trace","warn","info","error"],d="MONO_WASM: ";let u,f,m,g;function p(e){g=e}function h(e){if(Ne.diagnosticTracing){const t="function"==typeof e?e():e;console.debug(d+t)}}function w(e,...t){console.info(d+e,...t)}function b(e,...t){console.info(e,...t)}function y(e,...t){console.warn(d+e,...t)}function v(e,...t){if(t&&t.length>0&&t[0]&&"object"==typeof t[0]){if(t[0].silent)return;if(t[0].toString)return void console.error(d+e,t[0].toString())}console.error(d+e,...t)}let _,E,T="",x=(new Date).valueOf();function j(t,o,n){return function(...r){try{let i=r[0];if(void 0===i)i="undefined";else if(null===i)i="null";else if("function"==typeof i)i=i.toString();else if("string"!=typeof i)try{i=JSON.stringify(i)}catch(e){i=i.toString()}if("string"==typeof i&&e){if(Pe&&-1!==i.indexOf("keeping the worker alive for asynchronous operation"))return;if(0===i.indexOf("MONO_WASM: ")||0===i.indexOf("[MONO]")){const e=new Date;x!==e.valueOf()&&(T=e.toISOString().substring(11,23),x=e.valueOf()),i=`[${g} ${T}] ${i}`}}o(n?JSON.stringify({method:t,payload:i,arguments:r.slice(1)}):[t+i,...r.slice(1)])}catch(e){m.error(`proxyConsole failed: ${e}`)}}}function R(e,t,o){f=t,g=e,m={...t};const n=`${o}/console`.replace("https://","wss://").replace("http://","ws://");u=new WebSocket(n),u.addEventListener("error",O),u.addEventListener("close",D),function(){for(const e of c)f[e]=j(`console.${e}`,A,!0)}()}function S(e){let t=30;const o=()=>{u?0==u.bufferedAmount||0==t?(e&&b(e),function(){for(const e of c)f[e]=j(`console.${e}`,m.log,!1)}(),u.removeEventListener("error",O),u.removeEventListener("close",D),u.close(1e3,e),u=void 0):(t--,globalThis.setTimeout(o,100)):e&&m&&m.log(e)};o()}function A(e){u&&u.readyState===WebSocket.OPEN?u.send(e):m.log(e)}function O(e){m.error(`[${g}] proxy console websocket error: ${e}`,e)}function D(e){m.debug(`[${g}] proxy console websocket closed: ${e}`,e)}function k(){Ne.preferredIcuAsset=I(Ne.config);let e="invariant"==Ne.config.globalizationMode;if(!e)if(Ne.preferredIcuAsset)Ne.diagnosticTracing&&h("ICU data archive(s) available, disabling invariant mode");else{if("custom"===Ne.config.globalizationMode||"all"===Ne.config.globalizationMode||"sharded"===Ne.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw v(`ERROR: ${e}`),new Error(e)}Ne.diagnosticTracing&&h("ICU data archive(s) not available, using invariant globalization mode"),e=!0,Ne.preferredIcuAsset=null}const t="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",o=Ne.config.environmentVariables;if(void 0===o[t]&&e&&(o[t]="1"),void 0===o.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(o.TZ=e)}catch(e){w("failed to detect timezone, will fallback to UTC")}}function I(e){var t;if((null===(t=e.resources)||void 0===t?void 0:t.icu)&&"invariant"!=e.globalizationMode){const t=e.applicationCulture||(Ce?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale),o=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(o.length>=1)return o[0].name}else t&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const t=e.split("-")[0];return"en"===t||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(t)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(t)):n="icudt.dat";if(n)for(let e=0;e<o.length;e++){const t=o[e];if(t.virtualPath===n)return t.name}}return e.globalizationMode="invariant",null}const P=class{constructor(e){this.url=e}toString(){return this.url}};async function C(e,t){try{const o="function"==typeof globalThis.fetch;if(De){const n=e.startsWith("file://");if(!n&&o)return globalThis.fetch(e,t||{credentials:"same-origin"});_||(E=ze.require("url"),_=ze.require("fs")),n&&(e=E.fileURLToPath(e));const r=await _.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(o)return globalThis.fetch(e,t||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(t){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+t,arrayBuffer:()=>{throw t},json:()=>{throw t},text:()=>{throw t}}}throw new Error("No fetch implementation available")}function M(e){return"string"!=typeof e&&qe(!1,"url must be a string"),!L(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}const U=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,N=/[a-zA-Z]:[\\/]/;function L(e){return De||Me?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||N.test(e):U.test(e)}let $,z=0;const W=[],F=[],B=new Map,V={"js-module-threads":!0,"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},q={...V,"js-module-library-initializer":!0},J={...V,dotnetwasm:!0,heap:!0,manifest:!0},H={...q,manifest:!0},Z={...q,dotnetwasm:!0},Q={dotnetwasm:!0,symbols:!0},G={...q,dotnetwasm:!0,symbols:!0},K={symbols:!0};function X(e){return!("icu"==e.behavior&&e.name!=Ne.preferredIcuAsset)}function Y(e,t,o){null!=t||(t=[]),qe(1==t.length,`Expect to have one ${o} asset in resources`);const n=t[0];return n.behavior=o,ee(n),e.push(n),n}function ee(e){J[e.behavior]&&B.set(e.behavior,e)}function te(e){qe(J[e],`Unknown single asset behavior ${e}`);const t=B.get(e);if(t&&!t.resolvedUrl)if(t.resolvedUrl=Ne.locateFile(t.name),V[t.behavior]){const e=he(t);e?("string"!=typeof e&&qe(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),t.resolvedUrl=e):t.resolvedUrl=ue(t.resolvedUrl,t.behavior)}else if("dotnetwasm"!==t.behavior)throw new Error(`Unknown single asset behavior ${e}`);return t}function oe(e){const t=te(e);return qe(t,`Single asset for ${e} not found`),t}let ne=!1;async function re(){if(!ne){ne=!0,Ne.diagnosticTracing&&h("mono_download_assets");try{const e=[],t=[],o=(e,t)=>{!G[e.behavior]&&X(e)&&Ne.expected_instantiated_assets_count++,!Z[e.behavior]&&X(e)&&(Ne.expected_downloaded_assets_count++,t.push(le(e)))};for(const t of W)o(t,e);for(const e of F)o(e,t);Ne.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...t]).then((()=>{Ne.allDownloadsFinished.promise_control.resolve()})).catch((e=>{throw Ne.err("Error in mono_download_assets: "+e),et(1,e),e})),await Ne.runtimeModuleLoaded.promise;const n=async e=>{const t=await e;if(t.buffer){if(!G[t.behavior]){t.buffer&&"object"==typeof t.buffer||qe(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof t.resolvedUrl&&qe(!1,"resolvedUrl must be string");const e=t.resolvedUrl,o=await t.buffer,n=new Uint8Array(o);we(t),await Ue.beforeOnRuntimeInitialized.promise,Ue.instantiate_asset(t,e,n)}}else Q[t.behavior]?("symbols"===t.behavior&&(await Ue.instantiate_symbols_asset(t),we(t)),Q[t.behavior]&&++Ne.actual_downloaded_assets_count):(t.isOptional||qe(!1,"Expected asset to have the downloaded buffer"),!Z[t.behavior]&&X(t)&&Ne.expected_downloaded_assets_count--,!G[t.behavior]&&X(t)&&Ne.expected_instantiated_assets_count--)},r=[],i=[];for(const t of e)r.push(n(t));for(const e of t)i.push(n(e));Promise.all(r).then((()=>{Pe||Ue.coreAssetsInMemory.promise_control.resolve()})).catch((e=>{throw Ne.err("Error in mono_download_assets: "+e),et(1,e),e})),Promise.all(i).then((async()=>{Pe||(await Ue.coreAssetsInMemory.promise,Ue.allAssetsInMemory.promise_control.resolve())})).catch((e=>{throw Ne.err("Error in mono_download_assets: "+e),et(1,e),e}))}catch(e){throw Ne.err("Error in mono_download_assets: "+e),e}}}let ie=!1;function se(){if(ie)return;ie=!0;const e=Ne.config,t=[];if(e.assets)for(const t of e.assets)"object"!=typeof t&&qe(!1,`asset must be object, it was ${typeof t} : ${t}`),"string"!=typeof t.behavior&&qe(!1,"asset behavior must be known string"),"string"!=typeof t.name&&qe(!1,"asset name must be string"),t.resolvedUrl&&"string"!=typeof t.resolvedUrl&&qe(!1,"asset resolvedUrl could be string"),t.hash&&"string"!=typeof t.hash&&qe(!1,"asset resolvedUrl could be string"),t.pendingDownload&&"object"!=typeof t.pendingDownload&&qe(!1,"asset pendingDownload could be object"),t.isCore?W.push(t):F.push(t),ee(t);else if(e.resources){const o=e.resources;o.wasmNative||qe(!1,"resources.wasmNative must be defined"),o.jsModuleNative||qe(!1,"resources.jsModuleNative must be defined"),o.jsModuleRuntime||qe(!1,"resources.jsModuleRuntime must be defined"),o.jsModuleWorker||qe(!1,"resources.jsModuleWorker must be defined"),Y(F,o.wasmNative,"dotnetwasm"),Y(t,o.jsModuleNative,"js-module-native"),Y(t,o.jsModuleRuntime,"js-module-runtime"),o.jsModuleDiagnostics&&Y(t,o.jsModuleDiagnostics,"js-module-diagnostics"),Y(t,o.jsModuleWorker,"js-module-threads");const n=(e,t,o)=>{const n=e;n.behavior=t,o?(n.isCore=!0,W.push(n)):F.push(n)};if(o.coreAssembly)for(let e=0;e<o.coreAssembly.length;e++)n(o.coreAssembly[e],"assembly",!0);if(o.assembly)for(let e=0;e<o.assembly.length;e++)n(o.assembly[e],"assembly",!o.coreAssembly);if(0!=e.debugLevel&&Ne.isDebuggingSupported()){if(o.corePdb)for(let e=0;e<o.corePdb.length;e++)n(o.corePdb[e],"pdb",!0);if(o.pdb)for(let e=0;e<o.pdb.length;e++)n(o.pdb[e],"pdb",!o.corePdb)}if(e.loadAllSatelliteResources&&o.satelliteResources)for(const e in o.satelliteResources)for(let t=0;t<o.satelliteResources[e].length;t++){const r=o.satelliteResources[e][t];r.culture=e,n(r,"resource",!o.coreAssembly)}if(o.coreVfs)for(let e=0;e<o.coreVfs.length;e++)n(o.coreVfs[e],"vfs",!0);if(o.vfs)for(let e=0;e<o.vfs.length;e++)n(o.vfs[e],"vfs",!o.coreVfs);const r=I(e);if(r&&o.icu)for(let e=0;e<o.icu.length;e++){const t=o.icu[e];t.name===r&&n(t,"icu",!1)}if(o.wasmSymbols)for(let e=0;e<o.wasmSymbols.length;e++)n(o.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let t=0;t<e.appsettings.length;t++){const o=e.appsettings[t],n=be(o);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||F.push({name:o,behavior:"vfs",noCache:!0,useCredentials:!0})}e.assets=[...W,...F,...t]}async function ae(e){const t=await le(e);return await t.pendingDownloadInternal.response,t.buffer}async function le(e){try{return await ce(e)}catch(t){if(!Ne.enableDownloadRetry)throw t;if(Me||De)throw t;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw t;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw t;if(t&&404==t.status)throw t;e.pendingDownloadInternal=void 0,await Ne.allDownloadsQueued.promise;try{return Ne.diagnosticTracing&&h(`Retrying download '${e.name}'`),await ce(e)}catch(t){return e.pendingDownloadInternal=void 0,await new Promise((e=>globalThis.setTimeout(e,100))),Ne.diagnosticTracing&&h(`Retrying download (2) '${e.name}' after delay`),await ce(e)}}}async function ce(e){for(;$;)await $.promise;try{++z,z==Ne.maxParallelDownloads&&(Ne.diagnosticTracing&&h("Throttling further parallel downloads"),$=i());const t=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const t=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>t,json:()=>JSON.parse(new TextDecoder("utf-8").decode(t)),text:()=>{throw new Error("NotImplementedException")},headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const t=e.loadRemote&&Ne.config.remoteSources?Ne.config.remoteSources:[""];let o;for(let n of t){n=n.trim(),"./"===n&&(n="");const t=de(e,n);e.name===t?Ne.diagnosticTracing&&h(`Attempting to download '${t}'`):Ne.diagnosticTracing&&h(`Attempting to download '${t}' for ${e.name}`);try{e.resolvedUrl=t;const n=ge(e);if(e.pendingDownloadInternal=n,o=await n.response,!o||!o.ok)continue;return o}catch(e){o||(o={ok:!1,url:t,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&Ne.config.ignorePdbLoadErrors;if(o||qe(!1,`Response undefined ${e.name}`),!n){const t=new Error(`download '${o.url}' for ${e.name} failed ${o.status} ${o.statusText}`);throw t.status=o.status,t}w(`optional download '${o.url}' for ${e.name} failed ${o.status} ${o.statusText}`)}(e);return t?(Q[e.behavior]||(e.buffer=await t.arrayBuffer(),++Ne.actual_downloaded_assets_count),e):e}finally{if(--z,$&&z==Ne.maxParallelDownloads-1){Ne.diagnosticTracing&&h("Resuming more parallel downloads");const e=$;$=void 0,e.promise_control.resolve()}}}function de(e,t){let o;return null==t&&qe(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?o=e.resolvedUrl:(o=""===t?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:t+e.name,o=ue(Ne.locateFile(o),e.behavior)),o&&"string"==typeof o||qe(!1,"attemptUrl need to be path or url string"),o}function ue(e,t){return Ne.modulesUniqueQuery&&H[t]&&(e+=Ne.modulesUniqueQuery),e}let fe=0;const me=new Set;function ge(e){try{e.resolvedUrl||qe(!1,"Request's resolvedUrl must be set");const t=function(e){let t=e.resolvedUrl;if(Ne.loadBootResource){const o=he(e);if(o instanceof Promise)return o;"string"==typeof o&&(t=o)}const o={};return Ne.config.disableNoCacheFetch||(o.cache="no-cache"),e.useCredentials?o.credentials="include":!Ne.config.disableIntegrityCheck&&e.hash&&(o.integrity=e.hash),Ne.fetch_like(t,o)}(e),o={name:e.name,url:e.resolvedUrl,response:t};return me.add(e.name),o.response.then((()=>{"assembly"==e.behavior&&Ne.loadedAssemblies.push(e.name),fe++,Ne.onDownloadResourceProgress&&Ne.onDownloadResourceProgress(fe,me.size)})),o}catch(t){const o={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+t,arrayBuffer:()=>{throw t},json:()=>{throw t}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(o)}}}const pe={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs","js-module-threads":"dotnetjs"};function he(e){var t;if(Ne.loadBootResource){const o=null!==(t=e.hash)&&void 0!==t?t:"",n=e.resolvedUrl,r=pe[e.behavior];if(r){const t=Ne.loadBootResource(r,e.name,n,o,e.behavior);return"string"==typeof t?M(t):t}}}function we(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function be(e){let t=e.lastIndexOf("/");return t>=0&&t++,e.substring(t)}async function ye(e){e&&await Promise.all((null!=e?e:[]).map((e=>async function(e){try{const t=e.name;if(!e.moduleExports){const o=ue(Ne.locateFile(t),"js-module-library-initializer");Ne.diagnosticTracing&&h(`Attempting to import '${o}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */o)}Ne.libraryInitializers.push({scriptName:t,exports:e.moduleExports})}catch(t){y(`Failed to import library initializer '${e}': ${t}`)}}(e))))}async function ve(e,t){if(!Ne.libraryInitializers)return;const o=[];for(let n=0;n<Ne.libraryInitializers.length;n++){const r=Ne.libraryInitializers[n];r.exports[e]&&o.push(_e(r.scriptName,e,(()=>r.exports[e](...t))))}await Promise.all(o)}async function _e(e,t,o){try{await o()}catch(o){throw y(`Failed to invoke '${t}' on library initializer '${e}': ${o}`),et(1,o),o}}function Ee(e,t){if(e===t)return e;const o={...t};return void 0!==o.assets&&o.assets!==e.assets&&(o.assets=[...e.assets||[],...o.assets||[]]),void 0!==o.resources&&(o.resources=xe(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},o.resources)),void 0!==o.environmentVariables&&(o.environmentVariables={...e.environmentVariables||{},...o.environmentVariables||{}}),void 0!==o.runtimeOptions&&o.runtimeOptions!==e.runtimeOptions&&(o.runtimeOptions=[...e.runtimeOptions||[],...o.runtimeOptions||[]]),Object.assign(e,o)}function Te(e,t){if(e===t)return e;const o={...t};return o.config&&(e.config||(e.config={}),o.config=Ee(e.config,o.config)),Object.assign(e,o)}function xe(e,t){if(e===t)return e;const o={...t};return void 0!==o.coreAssembly&&(o.coreAssembly=[...e.coreAssembly||[],...o.coreAssembly||[]]),void 0!==o.assembly&&(o.assembly=[...e.assembly||[],...o.assembly||[]]),void 0!==o.lazyAssembly&&(o.lazyAssembly=[...e.lazyAssembly||[],...o.lazyAssembly||[]]),void 0!==o.corePdb&&(o.corePdb=[...e.corePdb||[],...o.corePdb||[]]),void 0!==o.pdb&&(o.pdb=[...e.pdb||[],...o.pdb||[]]),void 0!==o.jsModuleWorker&&(o.jsModuleWorker=[...e.jsModuleWorker||[],...o.jsModuleWorker||[]]),void 0!==o.jsModuleNative&&(o.jsModuleNative=[...e.jsModuleNative||[],...o.jsModuleNative||[]]),void 0!==o.jsModuleDiagnostics&&(o.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...o.jsModuleDiagnostics||[]]),void 0!==o.jsModuleRuntime&&(o.jsModuleRuntime=[...e.jsModuleRuntime||[],...o.jsModuleRuntime||[]]),void 0!==o.wasmSymbols&&(o.wasmSymbols=[...e.wasmSymbols||[],...o.wasmSymbols||[]]),void 0!==o.wasmNative&&(o.wasmNative=[...e.wasmNative||[],...o.wasmNative||[]]),void 0!==o.icu&&(o.icu=[...e.icu||[],...o.icu||[]]),void 0!==o.satelliteResources&&(o.satelliteResources=function(e,t){if(e===t)return e;for(const o in t)e[o]=[...e[o]||[],...t[o]||[]];return e}(e.satelliteResources||{},o.satelliteResources||{})),void 0!==o.modulesAfterConfigLoaded&&(o.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...o.modulesAfterConfigLoaded||[]]),void 0!==o.modulesAfterRuntimeReady&&(o.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...o.modulesAfterRuntimeReady||[]]),void 0!==o.extensions&&(o.extensions={...e.extensions||{},...o.extensions||{}}),void 0!==o.vfs&&(o.vfs=[...e.vfs||[],...o.vfs||[]]),Object.assign(e,o)}function je(){const e=Ne.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleWorker:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){Ne.diagnosticTracing&&h("config.assets is deprecated, use config.resources instead");for(const t of e.assets){const o={};switch(t.behavior){case"assembly":o.assembly=[t];break;case"pdb":o.pdb=[t];break;case"resource":o.satelliteResources={},o.satelliteResources[t.culture]=[t];break;case"icu":o.icu=[t];break;case"symbols":o.wasmSymbols=[t];break;case"vfs":o.vfs=[t];break;case"dotnetwasm":o.wasmNative=[t];break;case"js-module-threads":o.jsModuleWorker=[t];break;case"js-module-runtime":o.jsModuleRuntime=[t];break;case"js-module-native":o.jsModuleNative=[t];break;case"js-module-diagnostics":o.jsModuleDiagnostics=[t];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${t.behavior} of asset ${t.name}`)}xe(e.resources,o)}}e.debugLevel,e.applicationEnvironment||(e.applicationEnvironment="Production"),Number.isInteger(e.pthreadPoolInitialSize)||(e.pthreadPoolInitialSize=5),Number.isInteger(e.pthreadPoolUnusedSize)||(e.pthreadPoolUnusedSize=1),null==e.jsThreadBlockingMode&&(e.jsThreadBlockingMode="PreventSynchronousJSExport"),void 0===e.environmentVariables.MONO_SLEEP_ABORT_LIMIT&&(e.environmentVariables.MONO_SLEEP_ABORT_LIMIT="5000"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Ue.diagnosticTracing=Ne.diagnosticTracing=!!e.diagnosticTracing,Ue.waitForDebugger=e.waitForDebugger,Ne.maxParallelDownloads=e.maxParallelDownloads||Ne.maxParallelDownloads,Ne.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:Ne.enableDownloadRetry}let Re=!1;async function Se(e){var t;if(Re)return void await Ne.afterConfigLoaded.promise;let o;try{if(e.configSrc||Ne.config&&0!==Object.keys(Ne.config).length&&(Ne.config.assets||Ne.config.resources)||(e.configSrc="dotnet.boot.js"),o=e.configSrc,Re=!0,o&&(Ne.diagnosticTracing&&h("mono_wasm_load_config"),await async function(e){const t=e.configSrc,o=Ne.locateFile(t);let n=null;void 0!==Ne.loadBootResource&&(n=Ne.loadBootResource("manifest",t,o,"","manifest"));let r,i=null;if(n)if("string"==typeof n)n.includes(".json")?(i=await s(M(n)),r=await Oe(i)):r=(await import(M(n))).config;else{const e=await n;"function"==typeof e.json?(i=e,r=await Oe(i)):r=e.config}else o.includes(".json")?(i=await s(ue(o,"manifest")),r=await Oe(i)):r=(await import(ue(o,"manifest"))).config;function s(e){return Ne.fetch_like(e,{method:"GET",credentials:"include",cache:"no-cache"})}Ne.config.applicationEnvironment&&(r.applicationEnvironment=Ne.config.applicationEnvironment),Ee(Ne.config,r)}(e)),je(),await ye(null===(t=Ne.config.resources)||void 0===t?void 0:t.modulesAfterConfigLoaded),await ve("onRuntimeConfigLoaded",[Ne.config]),e.onConfigLoaded)try{await e.onConfigLoaded(Ne.config,$e),je()}catch(e){throw v("onConfigLoaded() failed",e),e}je(),Ne.afterConfigLoaded.promise_control.resolve(Ne.config)}catch(t){const n=`Failed to load config file ${o} ${t} ${null==t?void 0:t.stack}`;throw Ne.config=e.config=Object.assign(Ne.config,{message:n,error:t,isError:!0}),et(1,new Error(n)),t}}function Ae(){return!!globalThis.navigator&&(Ne.isChromium||Ne.isFirefox)}async function Oe(e){const t=Ne.config,o=await e.json();t.applicationEnvironment||o.applicationEnvironment||(o.applicationEnvironment=e.headers.get("Blazor-Environment")||e.headers.get("DotNet-Environment")||void 0),o.environmentVariables||(o.environmentVariables={});const n=e.headers.get("DOTNET-MODIFIABLE-ASSEMBLIES");n&&(o.environmentVariables.DOTNET_MODIFIABLE_ASSEMBLIES=n);const r=e.headers.get("ASPNETCORE-BROWSER-TOOLS");return r&&(o.environmentVariables.__ASPNETCORE_BROWSER_TOOLS=r),o}"function"!=typeof importScripts||globalThis.onmessage||(globalThis.dotnetSidecar=!0);const De="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,ke="function"==typeof importScripts,Ie=ke&&"undefined"!=typeof dotnetSidecar,Pe=ke&&!Ie,Ce="object"==typeof window||ke&&!De,Me=!Ce&&!De;let Ue={},Ne={},Le={},$e={},ze={},We=!1;const Fe={},Be={config:Fe},Ve={mono:{},binding:{},internal:ze,module:Be,loaderHelpers:Ne,runtimeHelpers:Ue,diagnosticHelpers:Le,api:$e};function qe(e,t){if(e)return;const o="Assert failed: "+("function"==typeof t?t():t),n=new Error(o);v(o,n),Ue.nativeAbort(n)}function Je(){return void 0!==Ne.exitCode}function He(){return Ue.runtimeReady&&!Je()}function Ze(){Je()&&qe(!1,`.NET runtime already exited with ${Ne.exitCode} ${Ne.exitReason}. You can use runtime.runMain() which doesn't exit the runtime.`),Pe?Ue.runtimeReady||qe(!1,"The WebWorker is not attached to the runtime. See https://github.com/dotnet/runtime/blob/main/src/mono/wasm/threads.md#JS-interop-on-dedicated-threads"):Ue.runtimeReady||qe(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function Qe(){Ce&&(globalThis.addEventListener("unhandledrejection",ot),globalThis.addEventListener("error",nt))}let Ge,Ke;function Xe(e){Ke&&Ke(e),et(e,Ne.exitReason)}function Ye(e){var t;if(Ge&&Ge(e||Ne.exitReason),(null===(t=Ne.config)||void 0===t?void 0:t.dumpThreadsOnNonZeroExit)&&Ue.mono_wasm_print_thread_dump&&void 0===Ne.exitCode)try{Ue.mono_wasm_print_thread_dump()}catch(e){}et(1,e||Ne.exitReason)}function et(t,o){var n,r;const i=o&&"object"==typeof o;t=i&&"number"==typeof o.status?o.status:void 0===t?-1:t;const s=i&&"string"==typeof o.message?o.message:""+o;(o=i?o:Ue.ExitStatus?function(e,t){const o=new Ue.ExitStatus(e);return o.message=t,o.toString=()=>t,o}(t,s):new Error("Exit with code "+t+" "+s)).status=t,o.message||(o.message=s);const a=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>a})}catch(e){}const l=!!o.silent;if(o.silent=!0,Je())Ne.diagnosticTracing&&h("mono_exit called after exit");else{try{Be.onAbort==Ye&&(Be.onAbort=Ge),Be.onExit==Xe&&(Be.onExit=Ke),Ce&&(globalThis.removeEventListener("unhandledrejection",ot),globalThis.removeEventListener("error",nt)),Ue.runtimeReady?(Ue.jiterpreter_dump_stats&&Ue.jiterpreter_dump_stats(!1),0===t&&(null===(n=Ne.config)||void 0===n?void 0:n.interopCleanupOnExit)&&Ue.forceDisposeProxies(!0,!0),e&&0!==t&&(null===(r=Ne.config)||void 0===r?void 0:r.dumpThreadsOnNonZeroExit)&&Ue.dumpThreads()):(Ne.diagnosticTracing&&h(`abort_startup, reason: ${o}`),function(e){Ne.allDownloadsQueued.promise_control.reject(e),Ne.allDownloadsFinished.promise_control.reject(e),Ne.afterConfigLoaded.promise_control.reject(e),Ne.wasmCompilePromise.promise_control.reject(e),Ne.runtimeModuleLoaded.promise_control.reject(e),Ue.dotnetReady&&(Ue.dotnetReady.promise_control.reject(e),Ue.afterInstantiateWasm.promise_control.reject(e),Ue.beforePreInit.promise_control.reject(e),Ue.afterPreInit.promise_control.reject(e),Ue.afterPreRun.promise_control.reject(e),Ue.beforeOnRuntimeInitialized.promise_control.reject(e),Ue.afterOnRuntimeInitialized.promise_control.reject(e),Ue.afterPostRun.promise_control.reject(e))}(o))}catch(e){y("mono_exit A failed",e)}try{l||(function(e,t){if(0!==e&&t){const e=Ue.ExitStatus&&t instanceof Ue.ExitStatus?h:v;"string"==typeof t?e(t):(void 0===t.stack&&(t.stack=(new Error).stack+""),t.message?e(Ue.stringify_as_error_with_stack?Ue.stringify_as_error_with_stack(t.message+"\n"+t.stack):t.message+"\n"+t.stack):e(JSON.stringify(t)))}!Pe&&Ne.config&&(Ne.config.logExitCode?Ne.config.forwardConsoleLogsToWS?S("WASM EXIT "+e):b("WASM EXIT "+e):Ne.config.forwardConsoleLogsToWS&&S())}(t,o),function(e){if(Ce&&!Pe&&Ne.config&&Ne.config.appendElementOnExit&&document){const t=document.createElement("label");t.id="tests_done",0!==e&&(t.style.background="red"),t.innerHTML=""+e,document.body.appendChild(t)}}(t))}catch(e){y("mono_exit B failed",e)}Ne.exitCode=t,Ne.exitReason||(Ne.exitReason=o),!Pe&&Ue.runtimeReady&&Be.runtimeKeepalivePop()}if(Ne.config&&Ne.config.asyncFlushOnExit&&0===t)throw(async()=>{try{await async function(){try{const e=await import(/*! webpackIgnore: true */"process"),t=e=>new Promise(((t,o)=>{e.on("error",o),e.end("","utf8",t)})),o=t(e.stderr),n=t(e.stdout);let r;const i=new Promise((e=>{r=setTimeout((()=>e("timeout")),1e3)}));await Promise.race([Promise.all([n,o]),i]),clearTimeout(r)}catch(e){v(`flushing std* streams failed: ${e}`)}}()}finally{tt(t,o)}})(),o;tt(t,o)}function tt(e,t){if(Pe&&Ue.runtimeReady&&Ue.nativeAbort)throw Ue.nativeAbort(t),t;if(Ue.runtimeReady&&Ue.nativeExit)try{Ue.nativeExit(e)}catch(e){!Ue.ExitStatus||e instanceof Ue.ExitStatus||y("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!Ce)throw De&&ze.process?ze.process.exit(e):Ue.quit&&Ue.quit(e,t),t}function ot(e){rt(e,e.reason,"rejection")}function nt(e){rt(e,e.error,"error")}function rt(e,t,o){e.preventDefault();try{t||(t=new Error("Unhandled "+o)),void 0===t.stack&&(t.stack=(new Error).stack),t.stack=t.stack+"",t.silent||(v("Unhandled error:",t),et(1,t))}catch(e){}}!function(e){if(We)throw new Error("Loader module already loaded");We=!0,Ue=e.runtimeHelpers,Ne=e.loaderHelpers,Le=e.diagnosticHelpers,$e=e.api,ze=e.internal,Object.assign($e,{INTERNAL:ze,invokeLibraryInitializers:ve}),Object.assign(e.module,{config:Ee(Fe,{environmentVariables:{}})});const r={mono_wasm_bindings_is_ready:!1,config:e.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"60629d14374c56f1cb51819049ad1fa529307f8d",config:e.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:i(),allDownloadsQueued:i(),allDownloadsFinished:i(),wasmCompilePromise:i(),runtimeModuleLoaded:i(),loadingWorkers:i(),is_exited:Je,is_runtime_running:He,assert_runtime_running:Ze,mono_exit:et,createPromiseController:i,getPromiseController:s,assertIsControllablePromise:a,mono_download_assets:re,resolve_single_asset_path:oe,setup_proxy_console:R,set_thread_prefix:p,installUnhandledErrorHandler:Qe,retrieve_asset_download:ae,invokeLibraryInitializers:ve,isDebuggingSupported:Ae,exceptions:t,simd:n,relaxedSimd:o};Object.assign(Ue,r),Object.assign(Ne,l)}(Ve);let it,st,at,lt=!1,ct=!1;async function dt(e){if(!ct){if(ct=!0,Ce&&Ne.config.forwardConsoleLogsToWS&&void 0!==globalThis.WebSocket&&R("main",globalThis.console,globalThis.location.origin),Be||qe(!1,"Null moduleConfig"),Ne.config||qe(!1,"Null moduleConfig.config"),"function"==typeof e){const t=e(Ve.api);if(t.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(Be,t),Te(Be,t)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");Te(Be,e)}await async function(e){if(De){const e=await import(/*! webpackIgnore: true */"process"),t=14;if(e.versions.node.split(".")[0]<t)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${t}. See also https://aka.ms/dotnet-wasm-features`)}const t=/*! webpackIgnore: true */import.meta.url,o=t.indexOf("?");var n;if(o>0&&(Ne.modulesUniqueQuery=t.substring(o)),Ne.scriptUrl=t.replace(/\\/g,"/").replace(/[?#].*/,""),Ne.scriptDirectory=(n=Ne.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",Ne.locateFile=e=>"URL"in globalThis&&globalThis.URL!==P?new URL(e,Ne.scriptDirectory).toString():L(e)?e:Ne.scriptDirectory+e,Ne.fetch_like=C,Ne.out=console.log,Ne.err=console.error,Ne.onDownloadResourceProgress=e.onDownloadResourceProgress,Ce&&globalThis.navigator){const e=globalThis.navigator,t=e.userAgentData&&e.userAgentData.brands;t&&t.length>0?Ne.isChromium=t.some((e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand)):e.userAgent&&(Ne.isChromium=e.userAgent.includes("Chrome"),Ne.isFirefox=e.userAgent.includes("Firefox"))}ze.require=De?await import(/*! webpackIgnore: true */"module").then((e=>e.createRequire(/*! webpackIgnore: true */import.meta.url))):Promise.resolve((()=>{throw new Error("require not supported")})),void 0===globalThis.URL&&(globalThis.URL=P)}(Be)}}async function ut(e){return await dt(e),Ge=Be.onAbort,Ke=Be.onExit,Be.onAbort=Ye,Be.onExit=Xe,Be.ENVIRONMENT_IS_PTHREAD?async function(){(function(){const e=new MessageChannel,t=e.port1,o=e.port2;t.addEventListener("message",(e=>{var n,r;n=JSON.parse(e.data.config),r=JSON.parse(e.data.monoThreadInfo),lt?Ne.diagnosticTracing&&h("mono config already received"):(Ee(Ne.config,n),Ue.monoThreadInfo=r,je(),Ne.diagnosticTracing&&h("mono config received"),lt=!0,Ne.afterConfigLoaded.promise_control.resolve(Ne.config),Ce&&n.forwardConsoleLogsToWS&&void 0!==globalThis.WebSocket&&Ne.setup_proxy_console("worker-idle",console,globalThis.location.origin)),t.close(),o.close()}),{once:!0}),t.start(),self.postMessage({[l]:{monoCmd:"preload",port:o}},[o])})(),await Ne.afterConfigLoaded.promise,function(){const e=Ne.config;e.assets||qe(!1,"config.assets must be defined");for(const t of e.assets)ee(t),K[t.behavior]&&F.push(t)}(),setTimeout((async()=>{try{await re()}catch(e){et(1,e)}}),0);const e=ft(),t=await Promise.all(e);return await mt(t),Be}():async function(){var e;await Se(Be),se();const t=ft();(async function(){try{const e=oe("dotnetwasm");await le(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||qe(!1,"Can't load dotnet.native.wasm");const t=await e.pendingDownloadInternal.response,o=t.headers&&t.headers.get?t.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===o)n=await WebAssembly.compileStreaming(t);else{Ce&&"application/wasm"!==o&&y('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await t.arrayBuffer();Ne.diagnosticTracing&&h("instantiate_wasm_module buffered"),n=Me?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,Ne.wasmCompilePromise.promise_control.resolve(n)}catch(e){Ne.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout((async()=>{try{k(),function(){const e=oe("js-module-threads"),t=[];for(let o=0;o<Ne.config.pthreadPoolInitialSize;o++){const o=Ne.workerNextNumber++,n=new Worker(e.resolvedUrl,{name:"dotnet-worker-"+o.toString().padStart(3,"0"),type:"module"});n.info={workerNumber:o,pthreadId:0,reuseCount:0,updateCount:0,threadPrefix:"          -    ",threadName:"emscripten-pool"},t.push(n)}Ne.loadingWorkers.promise_control.resolve(t)}(),await re()}catch(e){et(1,e)}}),0);const o=await Promise.all(t);return await mt(o),await Ue.dotnetReady.promise,await ye(null===(e=Ne.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await ve("onRuntimeReady",[Ve.api]),$e}()}function ft(){const e=oe("js-module-runtime"),t=oe("js-module-native");if(it&&st)return[it,st,at];"object"==typeof e.moduleExports?it=e.moduleExports:(Ne.diagnosticTracing&&h(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),it=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof t.moduleExports?st=t.moduleExports:(Ne.diagnosticTracing&&h(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),st=import(/*! webpackIgnore: true */t.resolvedUrl));const o=te("js-module-diagnostics");return o&&("object"==typeof o.moduleExports?at=o.moduleExports:(Ne.diagnosticTracing&&h(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),at=import(/*! webpackIgnore: true */o.resolvedUrl))),[it,st,at]}async function mt(e){const{initializeExports:t,initializeReplacements:o,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:i,setRuntimeGlobals:s,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];s(Ve),t(Ve),c&&c.setRuntimeGlobals(Ve),await n(Be),Ne.runtimeModuleLoaded.promise_control.resolve(),l((e=>(Object.assign(Be,{ready:e.ready,__dotnet_runtime:{initializeReplacements:o,configureEmscriptenStartup:r,configureWorkerStartup:i,passEmscriptenInternals:a}}),Be))).catch((e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize. See also https://aka.ms/dotnet-wasm-features");throw e}))}const gt=new class{withModuleConfig(e){try{return Te(Be,e),this}catch(e){throw et(1,e),e}}withOnConfigLoaded(e){try{return Te(Be,{onConfigLoaded:e}),this}catch(e){throw et(1,e),e}}withConsoleForwarding(){try{return Ee(Fe,{forwardConsoleLogsToWS:!0}),this}catch(e){throw et(1,e),e}}withExitOnUnhandledError(){try{return Ee(Fe,{exitOnUnhandledError:!0}),Qe(),this}catch(e){throw et(1,e),e}}withAsyncFlushOnExit(){try{return Ee(Fe,{asyncFlushOnExit:!0}),this}catch(e){throw et(1,e),e}}withExitCodeLogging(){try{return Ee(Fe,{logExitCode:!0}),this}catch(e){throw et(1,e),e}}withElementOnExit(){try{return Ee(Fe,{appendElementOnExit:!0}),this}catch(e){throw et(1,e),e}}withInteropCleanupOnExit(){try{return Ee(Fe,{interopCleanupOnExit:!0}),this}catch(e){throw et(1,e),e}}withDumpThreadsOnNonZeroExit(){try{return Ee(Fe,{dumpThreadsOnNonZeroExit:!0}),this}catch(e){throw et(1,e),e}}withWaitingForDebugger(e){try{return Ee(Fe,{waitForDebugger:e}),this}catch(e){throw et(1,e),e}}withInterpreterPgo(e,t){try{return Ee(Fe,{interpreterPgo:e,interpreterPgoSaveDelay:t}),Fe.runtimeOptions?Fe.runtimeOptions.push("--interp-pgo-recording"):Fe.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw et(1,e),e}}withConfig(e){try{return Ee(Fe,e),this}catch(e){throw et(1,e),e}}withConfigSrc(e){try{return e&&"string"==typeof e||qe(!1,"must be file path or URL"),Te(Be,{configSrc:e}),this}catch(e){throw et(1,e),e}}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||qe(!1,"must be directory path"),Ee(Fe,{virtualWorkingDirectory:e}),this}catch(e){throw et(1,e),e}}withEnvironmentVariable(e,t){try{const o={};return o[e]=t,Ee(Fe,{environmentVariables:o}),this}catch(e){throw et(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||qe(!1,"must be dictionary object"),Ee(Fe,{environmentVariables:e}),this}catch(e){throw et(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&qe(!1,"must be boolean"),Ee(Fe,{diagnosticTracing:e}),this}catch(e){throw et(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||qe(!1,"must be number"),Ee(Fe,{debugLevel:e}),this}catch(e){throw et(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||qe(!1,"must be array of strings"),Ee(Fe,{applicationArguments:e}),this}catch(e){throw et(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||qe(!1,"must be array of strings"),Fe.runtimeOptions?Fe.runtimeOptions.push(...e):Fe.runtimeOptions=e,this}catch(e){throw et(1,e),e}}withMainAssembly(e){try{return Ee(Fe,{mainAssemblyName:e}),this}catch(e){throw et(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw et(1,e),e}}withApplicationEnvironment(e){try{return Ee(Fe,{applicationEnvironment:e}),this}catch(e){throw et(1,e),e}}withApplicationCulture(e){try{return Ee(Fe,{applicationCulture:e}),this}catch(e){throw et(1,e),e}}withResourceLoader(e){try{return Ne.loadBootResource=e,this}catch(e){throw et(1,e),e}}async download(){try{await async function(){dt(Be),await Se(Be),se(),k(),re(),await Ne.allDownloadsFinished.promise}()}catch(e){throw et(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await ut(Be),Ve.api}()),this.instance}catch(e){throw et(1,e),e}}async run(){try{return Be.config||qe(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw et(1,e),e}}},pt=et,ht=ut;Me||"function"==typeof globalThis.URL||qe(!1,"This browser/engine doesn't support URL API. Please use a modern version. See also https://aka.ms/dotnet-wasm-features"),"function"!=typeof globalThis.BigInt64Array&&qe(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://aka.ms/dotnet-wasm-features"),(Me||De)&&qe(!1,"This build of dotnet is multi-threaded, it doesn't support shell environments like V8 or NodeJS. See also https://aka.ms/dotnet-wasm-features"),void 0===globalThis.SharedArrayBuffer&&qe(!1,"SharedArrayBuffer is not enabled on this page. Please use a modern browser and set Cross-Origin-Opener-Policy and Cross-Origin-Embedder-Policy http headers. See also https://aka.ms/dotnet-wasm-features"),"function"!=typeof globalThis.EventTarget&&qe(!1,"This browser/engine doesn't support EventTarget API. Please use a modern version. See also https://aka.ms/dotnet-wasm-features"),gt.withConfig(/*json-start*/{
  "mainAssemblyName": "OneshotLoader",
  "resources": {
    "hash": "sha256-5jbLufFp1mf9e3/Ey53oxj09SGgvDPqDCJRupo8o0Go=",
    "jsModuleWorker": [
      {
        "name": "dotnet.native.worker.ratb5i3t1q.mjs"
      }
    ],
    "jsModuleNative": [
      {
        "name": "dotnet.native.8iqswm139o.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.oux9q2t004.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.3mxo9p2cqr.wasm",
        "integrity": "sha256-K42BFnTCwhUKQKc4F45Zibm6fCi5kpNGtAcYY0fmfCE="
      }
    ],
    "icu": [
      {
        "virtualPath": "icudt_CJK.dat",
        "name": "icudt_CJK.tjcz0u77k5.dat",
        "integrity": "sha256-SZLtQnRc0JkwqHab0VUVP7T3uBPSeYzxzDnpxPpUnHk="
      },
      {
        "virtualPath": "icudt_EFIGS.dat",
        "name": "icudt_EFIGS.tptq2av103.dat",
        "integrity": "sha256-8fItetYY8kQ0ww6oxwTLiT3oXlBwHKumbeP2pRF4yTc="
      },
      {
        "virtualPath": "icudt_no_CJK.dat",
        "name": "icudt_no_CJK.lfu7j35m59.dat",
        "integrity": "sha256-L7sV7NEYP37/Qr2FPCePo5cJqRgTXRwGHuwF5Q+0Nfs="
      }
    ],
    "coreAssembly": [
      {
        "virtualPath": "System.Collections.Concurrent.dll",
        "name": "System.Collections.Concurrent.wnwdp5b3p4.dll",
        "integrity": "sha256-ZLymanw24s2f7KcAmT9V5lzdgAK4pOaGOu/ZIUk6EJ4="
      },
      {
        "virtualPath": "System.Collections.dll",
        "name": "System.Collections.rterk6q7cr.dll",
        "integrity": "sha256-z0/3BsRkZlRlpHbM7PXyZ9nqSZ7IKftfns8cKoDW0aw="
      },
      {
        "virtualPath": "System.Private.CoreLib.dll",
        "name": "System.Private.CoreLib.k63ku852jt.dll",
        "integrity": "sha256-HBuDbOrfWjBzBHzwdwdbe7Qo9eGWFxDTuSnnkX5i2HY="
      },
      {
        "virtualPath": "System.Runtime.InteropServices.JavaScript.dll",
        "name": "System.Runtime.InteropServices.JavaScript.qaq16hdnc8.dll",
        "integrity": "sha256-YnVH2UCbATQ0N77RTGbbsXAfBjCOUOkdUQSlXLaUo5U="
      },
      {
        "virtualPath": "System.Threading.Channels.dll",
        "name": "System.Threading.Channels.pkxwmjuxcc.dll",
        "integrity": "sha256-+ZOrTpBudW81Pc6qrb2Xwe9AsxNWB/TUw1ALbS0JI+Q="
      },
      {
        "virtualPath": "System.Threading.ThreadPool.dll",
        "name": "System.Threading.ThreadPool.zpldcux9f2.dll",
        "integrity": "sha256-N8N0fdiv0ZJt9KX42WTJVf3utHZyf31dYIDU2l/gP9g="
      },
      {
        "virtualPath": "System.Threading.dll",
        "name": "System.Threading.agcmhnxigt.dll",
        "integrity": "sha256-dhqS9Wj5a9fgEstvkDHyOBgR0AMkIU/Y97o3CFoVTjc="
      }
    ],
    "assembly": [
      {
        "virtualPath": "INIFileParser.dll",
        "name": "INIFileParser.w6kfgma57z.dll",
        "integrity": "sha256-+Bug3Zh9RqZ7GHnvTuEcFPMpQP8hHqzjR6aOQr8nJVQ="
      },
      {
        "virtualPath": "Microsoft.CSharp.dll",
        "name": "Microsoft.CSharp.uohakx4t1g.dll",
        "integrity": "sha256-DrCReZAyN99iiiGERoCVxAZh+wvnjgj6sVwoZl2o7ds="
      },
      {
        "virtualPath": "Microsoft.VisualBasic.Core.dll",
        "name": "Microsoft.VisualBasic.Core.d1218ivqm3.dll",
        "integrity": "sha256-kcDk8cHgaJ8qNUt53U4cV0Bkiz5HESaVcK4hJ5fEvMw="
      },
      {
        "virtualPath": "Microsoft.VisualBasic.dll",
        "name": "Microsoft.VisualBasic.hioismlyl3.dll",
        "integrity": "sha256-Zy8ZOHbDwA2HNnXjHkAgyd9a6l22akIV0r/DX2iUZiY="
      },
      {
        "virtualPath": "Microsoft.Win32.Primitives.dll",
        "name": "Microsoft.Win32.Primitives.dpd92o7svs.dll",
        "integrity": "sha256-X0APJr4gYNq5tBU2j6YOfcQVOxAyeb40kuKaG1P61pk="
      },
      {
        "virtualPath": "Microsoft.Win32.Registry.dll",
        "name": "Microsoft.Win32.Registry.j049857xoj.dll",
        "integrity": "sha256-k2isafYXt0FOj0UpMZV2abvfFazdUGvWrPl+zRgAkck="
      },
      {
        "virtualPath": "Mono.Cecil.dll",
        "name": "Mono.Cecil.7r7tpqbd1c.dll",
        "integrity": "sha256-gx3Kd0cNhctv++owctqno99bfJ/P2cP0NnSpvpnUv88="
      },
      {
        "virtualPath": "Mono.Cecil.Mdb.dll",
        "name": "Mono.Cecil.Mdb.4lzcss0sz9.dll",
        "integrity": "sha256-KMs2eXK9wc1D5ABjBq8v2W039O1LI57pDh3HI3qTr38="
      },
      {
        "virtualPath": "Mono.Cecil.Pdb.dll",
        "name": "Mono.Cecil.Pdb.p9wkptuf3z.dll",
        "integrity": "sha256-ozIzJjP7yyDo1Q5JtNt70VV3IUFxIs8MX0xC8jMjkdA="
      },
      {
        "virtualPath": "Mono.Cecil.Rocks.dll",
        "name": "Mono.Cecil.Rocks.143a4x1ehj.dll",
        "integrity": "sha256-v5kvPc42TrzDIA+ngy7wfiC04tvDqKYhPOROPSOduYQ="
      },
      {
        "virtualPath": "MonoGame.Framework.dll",
        "name": "MonoGame.Framework.rs61y5k3dn.dll",
        "integrity": "sha256-VZHRfmaivIb42Eks2DzRwY88WmyADapxj0wJNNpJ91M="
      },
      {
        "virtualPath": "MonoMod.Backports.dll",
        "name": "MonoMod.Backports.ejh8goec7e.dll",
        "integrity": "sha256-NqUj5wmqsAmJMMKj8ttjU5XYqIEaTU8OTRN7Ey/J16Q="
      },
      {
        "virtualPath": "MonoMod.Core.dll",
        "name": "MonoMod.Core.zs2fstf1yc.dll",
        "integrity": "sha256-DeQg6ZmijQ7rMhrQINr2yB4A4vj/SO1YM+SRKEkKe3M="
      },
      {
        "virtualPath": "MonoMod.ILHelpers.dll",
        "name": "MonoMod.ILHelpers.5pd1jipzgs.dll",
        "integrity": "sha256-mcYyI1MGxr85nDeeZa0nKH41Qna96SMIHRFENSMotX0="
      },
      {
        "virtualPath": "MonoMod.Iced.dll",
        "name": "MonoMod.Iced.yyjga4v258.dll",
        "integrity": "sha256-5uwUrjVleXzJGdb1Iu0mR+1S54MHEIYQrV/KvGcwPeg="
      },
      {
        "virtualPath": "MonoMod.Patcher.dll",
        "name": "MonoMod.Patcher.5fui7gv5by.dll",
        "integrity": "sha256-gUHYAuytaHsZUijyX2hVlbCTkgQ6Ir1RyJtxxo6LHdQ="
      },
      {
        "virtualPath": "MonoMod.RuntimeDetour.dll",
        "name": "MonoMod.RuntimeDetour.3hn7s3kjpu.dll",
        "integrity": "sha256-l/ofXEnEEXwRUKEtqaK0zD4oaLGcHakvXAWUnDb0haQ="
      },
      {
        "virtualPath": "MonoMod.RuntimeDetour.HookGen.dll",
        "name": "MonoMod.RuntimeDetour.HookGen.p3bvjeey0u.dll",
        "integrity": "sha256-C2t+sfB7CKGvbqxjQu6EPnj2pqgizFD34QX6G17viyA="
      },
      {
        "virtualPath": "MonoMod.Utils.dll",
        "name": "MonoMod.Utils.ldil4aap4o.dll",
        "integrity": "sha256-t+OQNcsM+ticD2eGNrA4yKfzdCHk5AY9UCQQ+IEVmRM="
      },
      {
        "virtualPath": "NVorbis.dll",
        "name": "NVorbis.7t5xxrjhn7.dll",
        "integrity": "sha256-VedHfe6zQQWNVUNRXtNxV1pBXY7c+dDpM6Qcot7lStQ="
      },
      {
        "virtualPath": "Newtonsoft.Json.dll",
        "name": "Newtonsoft.Json.a56zs13vug.dll",
        "integrity": "sha256-IsZJ91/OW+fHzNqIgEc7Y072ns8z9dGritiSyvR9Wgc="
      },
      {
        "virtualPath": "Oneshot.Wasm.mm.dll",
        "name": "Oneshot.Wasm.mm.kvohvl4r46.dll",
        "integrity": "sha256-0HQgNrRc1irJ4kZoagMjmgaq8NhVdRTYOA2uU8D5clo="
      },
      {
        "virtualPath": "OneshotLoader.dll",
        "name": "OneshotLoader.m44kquble7.dll",
        "integrity": "sha256-5tNyRfKpJiog4mLJEH3ku67r5f/pNTYdAlqa32STjg8="
      },
      {
        "virtualPath": "Steamworks.NET.dll",
        "name": "Steamworks.NET.hngjjuh201.dll",
        "integrity": "sha256-82kb73R46P2eM0C6RsapU49sBRUf+Tx08ZA42MWAUsI="
      },
      {
        "virtualPath": "System.dll",
        "name": "System.0m77l1b38g.dll",
        "integrity": "sha256-uJTt9WsJam/MOGIcXyLsPwL42/zu4t/H4XGBsF3qH20="
      },
      {
        "virtualPath": "System.AppContext.dll",
        "name": "System.AppContext.66indd0hlh.dll",
        "integrity": "sha256-QoP8AKLZVvXDweGCBGQ+bhbWebpFuKg6s92Yvo45+0k="
      },
      {
        "virtualPath": "System.Buffers.dll",
        "name": "System.Buffers.25clhnro8w.dll",
        "integrity": "sha256-SrIT8hnkpb6ocjvrRLzkZeSw5dGKGAJzRqzQ98Z34hs="
      },
      {
        "virtualPath": "System.Collections.Immutable.dll",
        "name": "System.Collections.Immutable.wdbfdveg0j.dll",
        "integrity": "sha256-nC9bJYmKXHG+bgBfLF3lW7yo5mZ2cLnv/HxML9GxCQg="
      },
      {
        "virtualPath": "System.Collections.NonGeneric.dll",
        "name": "System.Collections.NonGeneric.y892rnv5ai.dll",
        "integrity": "sha256-UoK2clhBjSozBK08CeaMS9mQzC91Thq+/8zqO9Oze9U="
      },
      {
        "virtualPath": "System.Collections.Specialized.dll",
        "name": "System.Collections.Specialized.zynoroo6hk.dll",
        "integrity": "sha256-pRWL9935tbOg/DxA8VpSZMmvGJppb/qfYrDz6psrclc="
      },
      {
        "virtualPath": "System.ComponentModel.Annotations.dll",
        "name": "System.ComponentModel.Annotations.cy0vszgfif.dll",
        "integrity": "sha256-lN5MywHEFZJqFjiW4o965abOcSgMiOZ4lKDtCwEcIKc="
      },
      {
        "virtualPath": "System.ComponentModel.DataAnnotations.dll",
        "name": "System.ComponentModel.DataAnnotations.96mx9i6anp.dll",
        "integrity": "sha256-fwDupZAwjBT0VwpUHabsydgpt8++1aJtIQi+kDTjDFo="
      },
      {
        "virtualPath": "System.ComponentModel.EventBasedAsync.dll",
        "name": "System.ComponentModel.EventBasedAsync.iz3qqqzhan.dll",
        "integrity": "sha256-Uvf27+CAhLrddPfN/FgMlYkMx5lFPCIVef+bZSl/ELg="
      },
      {
        "virtualPath": "System.ComponentModel.Primitives.dll",
        "name": "System.ComponentModel.Primitives.zru0nlwm0o.dll",
        "integrity": "sha256-MfkWe7LGpKj/UUMnP26kiY9JQrKi6foFzg9OYTLu6og="
      },
      {
        "virtualPath": "System.ComponentModel.TypeConverter.dll",
        "name": "System.ComponentModel.TypeConverter.v6wbe9tf89.dll",
        "integrity": "sha256-SWb6/Y64ArSzaEtsxK0838lPldGM837tUVBWvO/R4Fs="
      },
      {
        "virtualPath": "System.ComponentModel.dll",
        "name": "System.ComponentModel.opah0mwo9v.dll",
        "integrity": "sha256-fGgjoWTzMD9bO8+IOMXMsijyfKoDGFSfiHTv6vEBHb8="
      },
      {
        "virtualPath": "System.Configuration.dll",
        "name": "System.Configuration.dgrckivb2r.dll",
        "integrity": "sha256-/eHG8DtMvQEg/qwtiKB7LMDmDd+fknwAxhYoRSPRFIs="
      },
      {
        "virtualPath": "System.Console.dll",
        "name": "System.Console.2xh2sg55zb.dll",
        "integrity": "sha256-yswkdBa2qMTZ0kEaiPozkof+CMmri9Z6HkdNbtPzLug="
      },
      {
        "virtualPath": "System.Core.dll",
        "name": "System.Core.gi47f27icb.dll",
        "integrity": "sha256-mLlMUoLHNIUS/5Eve2FhLSd+Qn5UPnBDA/KB255yUi0="
      },
      {
        "virtualPath": "System.Data.dll",
        "name": "System.Data.1nsz6ub2e0.dll",
        "integrity": "sha256-vanSUoNOqQNcatqF+naxgckOTxLLtZPLybe8HHs/lxw="
      },
      {
        "virtualPath": "System.Data.Common.dll",
        "name": "System.Data.Common.nep73kz8sc.dll",
        "integrity": "sha256-X1+EGm2X0rJfPESeBFpGJyL9aZULjPu2LGTJIpYfVCk="
      },
      {
        "virtualPath": "System.Data.DataSetExtensions.dll",
        "name": "System.Data.DataSetExtensions.8wiu2bhov2.dll",
        "integrity": "sha256-2OYk1i0FSDGtx8FhrEVIcmqjtNC4Wyir4dX7hqK7C2k="
      },
      {
        "virtualPath": "System.Diagnostics.Contracts.dll",
        "name": "System.Diagnostics.Contracts.ia4dm7bof4.dll",
        "integrity": "sha256-+liCk5btrJZo7FZ5rXWH2Stc93eTYkxGzlLDuA8cHq4="
      },
      {
        "virtualPath": "System.Diagnostics.Debug.dll",
        "name": "System.Diagnostics.Debug.ghwnpbkakr.dll",
        "integrity": "sha256-zHYdTfrwWe+PwBNmXuSKlV254qCdx7HrJCfsELFsU+w="
      },
      {
        "virtualPath": "System.Diagnostics.DiagnosticSource.dll",
        "name": "System.Diagnostics.DiagnosticSource.d9za9qsgt6.dll",
        "integrity": "sha256-AeJRPFeKSnU/+HMZE8nBExfTdIfzfxVv/MeiaWDVxDg="
      },
      {
        "virtualPath": "System.Diagnostics.FileVersionInfo.dll",
        "name": "System.Diagnostics.FileVersionInfo.21tughfi17.dll",
        "integrity": "sha256-iq1bMJFno8LwmzDG2xbvalBeomP3AS5Tpv9DHsE+nAM="
      },
      {
        "virtualPath": "System.Diagnostics.Process.dll",
        "name": "System.Diagnostics.Process.a9rn38uwvr.dll",
        "integrity": "sha256-vszpYNsO1dlMCePdceq6CFn1jSp7+U/MpVl832SEIDE="
      },
      {
        "virtualPath": "System.Diagnostics.StackTrace.dll",
        "name": "System.Diagnostics.StackTrace.j4a04ohs2n.dll",
        "integrity": "sha256-vdgc/sukoAecJimHrnT6fiNtZv4+kt0ZYrhqhI7N2+M="
      },
      {
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.dll",
        "name": "System.Diagnostics.TextWriterTraceListener.gyet0btj9i.dll",
        "integrity": "sha256-CHPBUp1GH0iF9INuhgVDacrJS843UnFH0tScAuL7jo8="
      },
      {
        "virtualPath": "System.Diagnostics.Tools.dll",
        "name": "System.Diagnostics.Tools.902kcfxyj0.dll",
        "integrity": "sha256-1wBmWpLuPcrk1xCs9egED7BxAHUYjmr8JB1/ujut6wY="
      },
      {
        "virtualPath": "System.Diagnostics.TraceSource.dll",
        "name": "System.Diagnostics.TraceSource.6i13rzei3j.dll",
        "integrity": "sha256-og5D2a3Zmf3dYnhfC7Iiet/slqWbTyfaJK4jB3SJ+nI="
      },
      {
        "virtualPath": "System.Diagnostics.Tracing.dll",
        "name": "System.Diagnostics.Tracing.bfb0vn3aqb.dll",
        "integrity": "sha256-Kds+FKaE7UG5sBwZMEWcbR1RcZzpwYT0eFCDoZPHgSE="
      },
      {
        "virtualPath": "System.Drawing.Primitives.dll",
        "name": "System.Drawing.Primitives.k944habhhj.dll",
        "integrity": "sha256-mPflCVWHP8hADqk/IVC6e4ITnOnh+4RSa/Ejt4CP708="
      },
      {
        "virtualPath": "System.Drawing.dll",
        "name": "System.Drawing.dponwxlpxn.dll",
        "integrity": "sha256-0bBxKbT87D5/nse0+7FnEiguEhhz1DGo4Qc/GuuAP6w="
      },
      {
        "virtualPath": "System.Dynamic.Runtime.dll",
        "name": "System.Dynamic.Runtime.qhcmg5851t.dll",
        "integrity": "sha256-vuzTpbJgyowk2Bid31Mgml0r/pVMucXFGZ/y+ug+/vQ="
      },
      {
        "virtualPath": "System.Formats.Asn1.dll",
        "name": "System.Formats.Asn1.fyi1qlyk17.dll",
        "integrity": "sha256-yfv6YSWlpEbgvPLxGK9mLVcxOpHxLhGC1/CRSAp5Okw="
      },
      {
        "virtualPath": "System.Formats.Tar.dll",
        "name": "System.Formats.Tar.8mzo7t41ii.dll",
        "integrity": "sha256-sLqxKToykSiPaKk1v6XUEpECRxGj5ceIOF018PmG1Rw="
      },
      {
        "virtualPath": "System.Globalization.Calendars.dll",
        "name": "System.Globalization.Calendars.1xit9dc54t.dll",
        "integrity": "sha256-+/2lK5LCPdepHyC/ge+Co9Pjr8gSo0aWf8Px2dxXmq4="
      },
      {
        "virtualPath": "System.Globalization.Extensions.dll",
        "name": "System.Globalization.Extensions.0e05qn9ci5.dll",
        "integrity": "sha256-ODdrOJJjWxxG1n9JieK1Er5YZshsaFrJPhEY1eKlxnU="
      },
      {
        "virtualPath": "System.Globalization.dll",
        "name": "System.Globalization.jxnwpjr979.dll",
        "integrity": "sha256-2embcytJtZq/guBsgnoh80KabkZATIacD6FQ1NnJc6Y="
      },
      {
        "virtualPath": "System.IO.Compression.Brotli.dll",
        "name": "System.IO.Compression.Brotli.xwsiwjl7qr.dll",
        "integrity": "sha256-H0EOVBiToVT5ZHvOxsMxybPPPAPRxiPRjqhKLTGz34E="
      },
      {
        "virtualPath": "System.IO.Compression.FileSystem.dll",
        "name": "System.IO.Compression.FileSystem.brc7jxwxzf.dll",
        "integrity": "sha256-V5OSD401BcxEjrB9rumgkVCBcD4jTOdWkbrR0pKdlX8="
      },
      {
        "virtualPath": "System.IO.Compression.ZipFile.dll",
        "name": "System.IO.Compression.ZipFile.3kura6sk6l.dll",
        "integrity": "sha256-jUq/sO+nDz/JzHsCn7goDZlsmIf6+vkekHi0w7ICm9M="
      },
      {
        "virtualPath": "System.IO.Compression.dll",
        "name": "System.IO.Compression.c1kqxzgvh2.dll",
        "integrity": "sha256-8NRotnpUBJNj+61alzsKxJ93mcMJ3uGzKQXwND7uveA="
      },
      {
        "virtualPath": "System.IO.FileSystem.AccessControl.dll",
        "name": "System.IO.FileSystem.AccessControl.k3pvcga561.dll",
        "integrity": "sha256-0Dx8HRpW241dPs8aZT9BJVPWrk7FEB8vKgivUr3TvX0="
      },
      {
        "virtualPath": "System.IO.FileSystem.DriveInfo.dll",
        "name": "System.IO.FileSystem.DriveInfo.4q4vou2ahg.dll",
        "integrity": "sha256-rBlaIVpIrU0EI+p6V/RTz5o7wiCwJRty66UUb1RLuvU="
      },
      {
        "virtualPath": "System.IO.FileSystem.Primitives.dll",
        "name": "System.IO.FileSystem.Primitives.gqvykovemw.dll",
        "integrity": "sha256-KDk5pA/TlYFkp3SHQdSzG/K0rp97MGnQoclTrDqFYcY="
      },
      {
        "virtualPath": "System.IO.FileSystem.Watcher.dll",
        "name": "System.IO.FileSystem.Watcher.ugrub6z15p.dll",
        "integrity": "sha256-cua59XIErDaMchAzf3eZn89Zn90rPYhuklZ6eq3MOHA="
      },
      {
        "virtualPath": "System.IO.FileSystem.dll",
        "name": "System.IO.FileSystem.h269b678r4.dll",
        "integrity": "sha256-B0YpLzDhgF/WTAx93rq7FxvJ0NMFxoOp8MFnARzsFbE="
      },
      {
        "virtualPath": "System.IO.IsolatedStorage.dll",
        "name": "System.IO.IsolatedStorage.xqnubn1jlk.dll",
        "integrity": "sha256-R7WY2w/pQ4S/v8eiIgE+m6xFz1CpxX0KKdFkzY/c7Ag="
      },
      {
        "virtualPath": "System.IO.MemoryMappedFiles.dll",
        "name": "System.IO.MemoryMappedFiles.sg42her75o.dll",
        "integrity": "sha256-5GPWHLJdGGrLMKlEnYcj1F4mjyC17fMwPkWUxT/B554="
      },
      {
        "virtualPath": "System.IO.Pipelines.dll",
        "name": "System.IO.Pipelines.z4i9werioe.dll",
        "integrity": "sha256-EwyXJSMvGSklGK/k25YKYJwRIiIhHLzbjOaywL1WNdY="
      },
      {
        "virtualPath": "System.IO.Pipes.AccessControl.dll",
        "name": "System.IO.Pipes.AccessControl.xreumwt5gw.dll",
        "integrity": "sha256-TQw6ZAGfomMQY8GDI4ggmssL7a0C4GYAnKQHzo6Ln2Y="
      },
      {
        "virtualPath": "System.IO.Pipes.dll",
        "name": "System.IO.Pipes.pnrc68hnyt.dll",
        "integrity": "sha256-Bc2FLB9fAYQn4PCIsZFhDVULwUj02eNu1WIGqfPdXRg="
      },
      {
        "virtualPath": "System.IO.UnmanagedMemoryStream.dll",
        "name": "System.IO.UnmanagedMemoryStream.igk6ct3zk1.dll",
        "integrity": "sha256-Er204HHpU1dAUmz4GR3pRG+l6CSnUKobGEfcDGplGjg="
      },
      {
        "virtualPath": "System.IO.dll",
        "name": "System.IO.nt699awvmx.dll",
        "integrity": "sha256-y1u9wr/MFkFVci/WheVUJrIaslqnDYpLEkvM+RUOMYI="
      },
      {
        "virtualPath": "System.Linq.AsyncEnumerable.dll",
        "name": "System.Linq.AsyncEnumerable.ta1ifc4zz9.dll",
        "integrity": "sha256-6wk9euygu9WQK4j1mq0+e5BN3+INp+iCXQUyJsDZBpo="
      },
      {
        "virtualPath": "System.Linq.Expressions.dll",
        "name": "System.Linq.Expressions.oyne94mwvw.dll",
        "integrity": "sha256-0Ak+eIatxtVr18Gjab/Eb0Wr6AkzklinHNKpNO/cJ3Q="
      },
      {
        "virtualPath": "System.Linq.Parallel.dll",
        "name": "System.Linq.Parallel.u6h5qxvhjy.dll",
        "integrity": "sha256-RpQ9lhvbwfoKSWkqtnhUpKg29wTj124lNGkusgNtqmA="
      },
      {
        "virtualPath": "System.Linq.Queryable.dll",
        "name": "System.Linq.Queryable.qjdmk8dy4m.dll",
        "integrity": "sha256-FvK59lqafb0kpLa60qbBZlGMi4fYi5rkidl+mzolQIQ="
      },
      {
        "virtualPath": "System.Linq.dll",
        "name": "System.Linq.kq0c6m0vve.dll",
        "integrity": "sha256-RNNyyBWLHQONTF3PxCvX0mIda9YBTON8RbnBWD+bhjU="
      },
      {
        "virtualPath": "System.Memory.dll",
        "name": "System.Memory.5xopmyfijm.dll",
        "integrity": "sha256-l6ciAvYRyNmx09oiC3hWXvnqvE3aYarYGzsyPIKXCKQ="
      },
      {
        "virtualPath": "System.Net.Http.dll",
        "name": "System.Net.Http.9n9s9h8ynm.dll",
        "integrity": "sha256-K1P0/QN9uZXO1j69LVJMUjDW6a65vzEMbKM3LEAxcvQ="
      },
      {
        "virtualPath": "System.Net.Http.Json.dll",
        "name": "System.Net.Http.Json.6i1p05e5ms.dll",
        "integrity": "sha256-ItgoZQiAUbmHbWvP3/62MYsoIS93MJCHcYeUYkv175A="
      },
      {
        "virtualPath": "System.Net.HttpListener.dll",
        "name": "System.Net.HttpListener.rcbv72e3os.dll",
        "integrity": "sha256-xWX7vu8F5gbVux5xz8bGSogTc5n9tLoQeRtwQfuApck="
      },
      {
        "virtualPath": "System.Net.Mail.dll",
        "name": "System.Net.Mail.2pgohndmnh.dll",
        "integrity": "sha256-hidyh298a5sB0LVK28yVFKiq1P18IdC2lEukXcw98fw="
      },
      {
        "virtualPath": "System.Net.NameResolution.dll",
        "name": "System.Net.NameResolution.zo7wztkpgn.dll",
        "integrity": "sha256-DfplqHPRhtPTOuIQd2fau2qV15Hmu0QUsHIfIhrb0vo="
      },
      {
        "virtualPath": "System.Net.NetworkInformation.dll",
        "name": "System.Net.NetworkInformation.e6le9lyotl.dll",
        "integrity": "sha256-SmCY2ObdV+b6LufiSvhse1SDYECqBJB8jw1VS5C8PuI="
      },
      {
        "virtualPath": "System.Net.Ping.dll",
        "name": "System.Net.Ping.petd1on2qz.dll",
        "integrity": "sha256-3ziATCW/m02GsYcwJ3F8OdvFvbmD7xTGvIVWptIftUQ="
      },
      {
        "virtualPath": "System.Net.Primitives.dll",
        "name": "System.Net.Primitives.9nmaf4kro5.dll",
        "integrity": "sha256-JZAcOgpZWhtarGpjuMQnVIJ7+6Yvl9tmpIqsidsvS6g="
      },
      {
        "virtualPath": "System.Net.Quic.dll",
        "name": "System.Net.Quic.edn6455xii.dll",
        "integrity": "sha256-LvzjgyZsZKnFFKK6pWUVE8rCT9oLM9rGyaFEVL2bcwg="
      },
      {
        "virtualPath": "System.Net.Requests.dll",
        "name": "System.Net.Requests.iodv631kgr.dll",
        "integrity": "sha256-/uancazYr2bqIV5Gl7DaiAzLIBqJLazXDwj3Pqec8NQ="
      },
      {
        "virtualPath": "System.Net.Security.dll",
        "name": "System.Net.Security.2kpiixn7ew.dll",
        "integrity": "sha256-4vf16DTJbIZjpJRweMu8PFJZ6NYete9swwj/YC0oY34="
      },
      {
        "virtualPath": "System.Net.ServerSentEvents.dll",
        "name": "System.Net.ServerSentEvents.rdot5oz2p5.dll",
        "integrity": "sha256-UaqCeiK0al7XO6xcXZ2NZe9VnD/+6t7UnHlLZ55OCzs="
      },
      {
        "virtualPath": "System.Net.ServicePoint.dll",
        "name": "System.Net.ServicePoint.j0yofxs5xp.dll",
        "integrity": "sha256-zapsdWvrIr/nKM5l+rI1ATLDponzG/FIvVcwMJ0+5Rc="
      },
      {
        "virtualPath": "System.Net.Sockets.dll",
        "name": "System.Net.Sockets.j4vhcqjqet.dll",
        "integrity": "sha256-LWQ4eFR6k3Wm/oz6H0yPkVAKEt2agEUiHBJKhQ7UOYE="
      },
      {
        "virtualPath": "System.Net.WebClient.dll",
        "name": "System.Net.WebClient.nkqlumw4p1.dll",
        "integrity": "sha256-x2/iwBEcm1Qo1lTIe3jR1+Ta8O9b53PcKujjoLJRDmM="
      },
      {
        "virtualPath": "System.Net.WebHeaderCollection.dll",
        "name": "System.Net.WebHeaderCollection.9toynf0dn4.dll",
        "integrity": "sha256-HQW25aNPOktEsYVxVpvPklKciXChiqIRD3Fz0zVq9LU="
      },
      {
        "virtualPath": "System.Net.WebProxy.dll",
        "name": "System.Net.WebProxy.eurstd6mr9.dll",
        "integrity": "sha256-ChPXl42Plyfq8c1+ItxQL/Y6VgSHjdWAegIcFFfEjRY="
      },
      {
        "virtualPath": "System.Net.WebSockets.Client.dll",
        "name": "System.Net.WebSockets.Client.esacn8plhi.dll",
        "integrity": "sha256-nijoFRftn5FbqH+xXAYh6IiVSvgCEsAJzK0lIwr1IAw="
      },
      {
        "virtualPath": "System.Net.WebSockets.dll",
        "name": "System.Net.WebSockets.kg5zntei66.dll",
        "integrity": "sha256-nI4z457eiRuXvPxYwz8Rzdo/FC3PtmvBX33DEO2qJBI="
      },
      {
        "virtualPath": "System.Net.dll",
        "name": "System.Net.vka4s9fj5b.dll",
        "integrity": "sha256-ceG9BQh30BuB9yDLztkDj0BPj8hfcH98vjphamp2AkA="
      },
      {
        "virtualPath": "System.Numerics.Vectors.dll",
        "name": "System.Numerics.Vectors.hfguqkauq0.dll",
        "integrity": "sha256-UwcPWQJr0d2sisFkx0orm4CPACdZ7p6uDOdRad7Z+ho="
      },
      {
        "virtualPath": "System.Numerics.dll",
        "name": "System.Numerics.btditg5grv.dll",
        "integrity": "sha256-kRwruRn1eRbf6xFUa/VjxplWFi4vXyYWN4Gj1MgBTaU="
      },
      {
        "virtualPath": "System.ObjectModel.dll",
        "name": "System.ObjectModel.h6lvatua61.dll",
        "integrity": "sha256-B0UYEfUX1TXFy+5MjD8cDq/arkzEAdb464oVH9gwP7U="
      },
      {
        "virtualPath": "System.Private.DataContractSerialization.dll",
        "name": "System.Private.DataContractSerialization.mardm4vy1z.dll",
        "integrity": "sha256-bqHsbLJtX+47hwOdeG9kFX7JAlbNsxRQL+12nnwCIQg="
      },
      {
        "virtualPath": "System.Private.Uri.dll",
        "name": "System.Private.Uri.7hyzuf2gtr.dll",
        "integrity": "sha256-tcxqWqFMrZ7zZ75UMLLbkrvhAhHALrH+w2h22byhC9M="
      },
      {
        "virtualPath": "System.Private.Xml.dll",
        "name": "System.Private.Xml.6j8ztw4pif.dll",
        "integrity": "sha256-Dq0sZp62LAu5C0oxHzxir02hB7zWbvabGg5p7a/PeeY="
      },
      {
        "virtualPath": "System.Private.Xml.Linq.dll",
        "name": "System.Private.Xml.Linq.0g22ltfdi6.dll",
        "integrity": "sha256-4HHVLS5/6ER+Kz1Vja9zKV194qfgYYDi6AMAv1M7PO0="
      },
      {
        "virtualPath": "System.Reflection.dll",
        "name": "System.Reflection.42s1zjt1q9.dll",
        "integrity": "sha256-tHwiSEnFHCnTtRKK8dHQ8nXITtZB7s6uR2ppfTZHfpg="
      },
      {
        "virtualPath": "System.Reflection.DispatchProxy.dll",
        "name": "System.Reflection.DispatchProxy.m2psrnn6gk.dll",
        "integrity": "sha256-EuuSUIIpcGaT01KFYq1No8x43ff+jDD1xpCpn7kDJXY="
      },
      {
        "virtualPath": "System.Reflection.Emit.ILGeneration.dll",
        "name": "System.Reflection.Emit.ILGeneration.410ckiuajc.dll",
        "integrity": "sha256-2PhhdZBxXMqLGkuO5NbCLlbLP4s35LmHgdvFdXBluFM="
      },
      {
        "virtualPath": "System.Reflection.Emit.Lightweight.dll",
        "name": "System.Reflection.Emit.Lightweight.01tuc5j5pl.dll",
        "integrity": "sha256-jOGOEp9y3VOlPYTXOi4hzm1I+7uDRboVARtoQgMZ2gM="
      },
      {
        "virtualPath": "System.Reflection.Emit.dll",
        "name": "System.Reflection.Emit.faeeilc8vj.dll",
        "integrity": "sha256-18WonwiQRqRpI65duwehE6gaynd+kMrM72LzM4GLC1Y="
      },
      {
        "virtualPath": "System.Reflection.Extensions.dll",
        "name": "System.Reflection.Extensions.qbbo10k92u.dll",
        "integrity": "sha256-qo9tObYRWUTNOTG9wU83SOcwGysH4mhEIccZRSOlWOM="
      },
      {
        "virtualPath": "System.Reflection.Metadata.dll",
        "name": "System.Reflection.Metadata.dqsslfjo22.dll",
        "integrity": "sha256-i34zsfdEOPLfNmzXDlR2rpZgrrulyHRXBJG6TFN/mAM="
      },
      {
        "virtualPath": "System.Reflection.Primitives.dll",
        "name": "System.Reflection.Primitives.7eknbmispl.dll",
        "integrity": "sha256-/+kfdTRQGxRBoBZY/psFRgkktTLBZ38dcQ6+U1VYHsc="
      },
      {
        "virtualPath": "System.Reflection.TypeExtensions.dll",
        "name": "System.Reflection.TypeExtensions.b3sthdc1pi.dll",
        "integrity": "sha256-icdoGO/GJf+92D5u0IyhlK+sHLpylldwILFiK2T40Yg="
      },
      {
        "virtualPath": "System.Resources.Reader.dll",
        "name": "System.Resources.Reader.vd5us5vjkn.dll",
        "integrity": "sha256-PQnWKLLODaPHIxISEV1xE4kdVFPkwq05DfhiunFnAYk="
      },
      {
        "virtualPath": "System.Resources.ResourceManager.dll",
        "name": "System.Resources.ResourceManager.69j4fdc1pn.dll",
        "integrity": "sha256-hgIqTkPcAPbc1Z/1cagmVYUnOAnmNJgqJwezFHSSQY8="
      },
      {
        "virtualPath": "System.Resources.Writer.dll",
        "name": "System.Resources.Writer.agm7e9zy8t.dll",
        "integrity": "sha256-aq+7O/CocfEdfCwCUOkm2I9ErJtlE7DaE4kq6cey8Gs="
      },
      {
        "virtualPath": "System.Runtime.CompilerServices.Unsafe.dll",
        "name": "System.Runtime.CompilerServices.Unsafe.8eiuylcf3k.dll",
        "integrity": "sha256-YPFlfT515SqK4bhLzlKsakTbJtwyyWTIPOsqvJxgWxQ="
      },
      {
        "virtualPath": "System.Runtime.CompilerServices.VisualC.dll",
        "name": "System.Runtime.CompilerServices.VisualC.z9xex6hzn6.dll",
        "integrity": "sha256-9wh6FpV0In5vLdX9GxyqJYY9pLYL0UH+TM6StEsNZc0="
      },
      {
        "virtualPath": "System.Runtime.Extensions.dll",
        "name": "System.Runtime.Extensions.1842xkw3n3.dll",
        "integrity": "sha256-Hy3cfN3BSDv3gdZ+LM/xSc/rzVIACTeLsLKjVhOt43o="
      },
      {
        "virtualPath": "System.Runtime.Handles.dll",
        "name": "System.Runtime.Handles.9hrfrqkd2o.dll",
        "integrity": "sha256-3Vt8Jr+/viRtekvnA9Q5nkJo9GslxoHoWdP1hsx2iqw="
      },
      {
        "virtualPath": "System.Runtime.InteropServices.RuntimeInformation.dll",
        "name": "System.Runtime.InteropServices.RuntimeInformation.ocpsordvod.dll",
        "integrity": "sha256-WGMUm1AtZZ97/4a2It2nx+AjmfgtQRKgtziQzVXmLIw="
      },
      {
        "virtualPath": "System.Runtime.InteropServices.dll",
        "name": "System.Runtime.InteropServices.x57ubwn97o.dll",
        "integrity": "sha256-O2Wqo8kI+rSljNoAzN+4L9xJRaWLvnmw/dz+127VWS4="
      },
      {
        "virtualPath": "System.Runtime.Intrinsics.dll",
        "name": "System.Runtime.Intrinsics.rptf7medzi.dll",
        "integrity": "sha256-L+PvtXIVRGx4O4+b4HxT7SFMFdAX2ZHzCH2klkh9IDQ="
      },
      {
        "virtualPath": "System.Runtime.Loader.dll",
        "name": "System.Runtime.Loader.odcnzvm88v.dll",
        "integrity": "sha256-bN3MVllm6NFF7AoovdlNN+6dLGuxhmdPW3te5PLR4rU="
      },
      {
        "virtualPath": "System.Runtime.Numerics.dll",
        "name": "System.Runtime.Numerics.4ll4mi9s6h.dll",
        "integrity": "sha256-SDQHHZOdKnYoKfNN6grBCdlHVjXKoVOXkuECwh23saQ="
      },
      {
        "virtualPath": "System.Runtime.Serialization.Formatters.dll",
        "name": "System.Runtime.Serialization.Formatters.fwh4namdvy.dll",
        "integrity": "sha256-n7LWUDTi1Sg+c/YWllT7gwIAqfUddiHIsEnlo4ssVn8="
      },
      {
        "virtualPath": "System.Runtime.Serialization.Json.dll",
        "name": "System.Runtime.Serialization.Json.l35v4sbu8y.dll",
        "integrity": "sha256-kc83ZzXYdK5HLf+8jsRsMgd47o/V8HP5/1OQAxvi36g="
      },
      {
        "virtualPath": "System.Runtime.Serialization.Primitives.dll",
        "name": "System.Runtime.Serialization.Primitives.vf9cq2b3n8.dll",
        "integrity": "sha256-y8w/ORxgcOIOo4f/+3qwE975fTcRh6Sdp3jLLI5vzj0="
      },
      {
        "virtualPath": "System.Runtime.Serialization.Xml.dll",
        "name": "System.Runtime.Serialization.Xml.cvaif570mv.dll",
        "integrity": "sha256-iBpux8my8ZVr/ZmQhBaj7ovkodXedlWbYHwKfpU1GNM="
      },
      {
        "virtualPath": "System.Runtime.Serialization.dll",
        "name": "System.Runtime.Serialization.nqwx0r3m8b.dll",
        "integrity": "sha256-AeA9w8qK/G/tOze4SwYFXACzMnMLlkiZkcy4sLnnPY0="
      },
      {
        "virtualPath": "System.Runtime.dll",
        "name": "System.Runtime.uattsztxvk.dll",
        "integrity": "sha256-llHBBpKe+Pt1k3ZhtDIOtZqOwMqJQnxXkLzmcL+Rr9I="
      },
      {
        "virtualPath": "System.Security.AccessControl.dll",
        "name": "System.Security.AccessControl.30hsl68k4y.dll",
        "integrity": "sha256-7S3gQBT233afpCqrm2CReOuczT5ZVhOh+pAcCumIGwI="
      },
      {
        "virtualPath": "System.Security.Claims.dll",
        "name": "System.Security.Claims.crbd8yylaz.dll",
        "integrity": "sha256-OFMuwP98z1vJ/9L6TFkhAwo7jJln2Kv3ov1/AAdeUYs="
      },
      {
        "virtualPath": "System.Security.Cryptography.dll",
        "name": "System.Security.Cryptography.697qv8l3df.dll",
        "integrity": "sha256-OlYSwASflGxbZlUc90Can98Y73P9r20TMdL7ys4TpVM="
      },
      {
        "virtualPath": "System.Security.Cryptography.Algorithms.dll",
        "name": "System.Security.Cryptography.Algorithms.5lof9l0fy5.dll",
        "integrity": "sha256-OQft13vyBCYhtihmlr494m4+FBE9EbjEGYKqj9Svy90="
      },
      {
        "virtualPath": "System.Security.Cryptography.Cng.dll",
        "name": "System.Security.Cryptography.Cng.s3wijt9b7r.dll",
        "integrity": "sha256-+LU/Oci8Y3n9cKX6sE0vMVYLWK429wtcJffEaV5okUY="
      },
      {
        "virtualPath": "System.Security.Cryptography.Csp.dll",
        "name": "System.Security.Cryptography.Csp.b0p2w59hbl.dll",
        "integrity": "sha256-Gw/kQBdBzLlPxvUpU2nrMSkkwTlxNEKvIvbiWs5h3IM="
      },
      {
        "virtualPath": "System.Security.Cryptography.Encoding.dll",
        "name": "System.Security.Cryptography.Encoding.1qayebslic.dll",
        "integrity": "sha256-N7soylkRZlXJPxYUSTZXRlm5LTyjdYKhKMnA71cA7xg="
      },
      {
        "virtualPath": "System.Security.Cryptography.OpenSsl.dll",
        "name": "System.Security.Cryptography.OpenSsl.nhl07enest.dll",
        "integrity": "sha256-y7taQRtfieAtH38t5OfmivsDV/hUTgw4vzJEK3e7MRE="
      },
      {
        "virtualPath": "System.Security.Cryptography.Primitives.dll",
        "name": "System.Security.Cryptography.Primitives.g2qy7dziwj.dll",
        "integrity": "sha256-iNydB38P11qAupplIBPAu3vhMSzhlzdRIBbB33IQzRA="
      },
      {
        "virtualPath": "System.Security.Cryptography.X509Certificates.dll",
        "name": "System.Security.Cryptography.X509Certificates.lgsktc3m7f.dll",
        "integrity": "sha256-FWpvd8vOXJo+XAgYwyy3WJY1vWJI6KegwKgm4khjrUw="
      },
      {
        "virtualPath": "System.Security.Principal.Windows.dll",
        "name": "System.Security.Principal.Windows.95e5y3op8c.dll",
        "integrity": "sha256-3eRwpIFJ4WhqAfcVMiHbj7KYwsmrakWsd62UQgeyBWw="
      },
      {
        "virtualPath": "System.Security.Principal.dll",
        "name": "System.Security.Principal.iy0dxnyq9f.dll",
        "integrity": "sha256-GmNz8vuz2WV+oD/QjBIlGEVboaBZaSEeYG+mFGFRvdc="
      },
      {
        "virtualPath": "System.Security.SecureString.dll",
        "name": "System.Security.SecureString.9d39x37gut.dll",
        "integrity": "sha256-s2kMjj+wgfb4gosDdO3npHoSjSwFGtbD4Ms9XMmDtWE="
      },
      {
        "virtualPath": "System.Security.dll",
        "name": "System.Security.wc82as3x28.dll",
        "integrity": "sha256-0EDxlkSFXEhsd/R5edelvfnhN0yY9+Zxya96GzlCh8g="
      },
      {
        "virtualPath": "System.ServiceModel.Web.dll",
        "name": "System.ServiceModel.Web.zslrazlwn0.dll",
        "integrity": "sha256-I60Tm2nqR4Yt9jj7EkEp/luqPg5ETGGFfogS6iaSXRI="
      },
      {
        "virtualPath": "System.ServiceProcess.dll",
        "name": "System.ServiceProcess.3poxkxgibb.dll",
        "integrity": "sha256-RzOQzMisJ2Vr4778I/Fa5y/gU8WD7FmB2I2TYMK/h0M="
      },
      {
        "virtualPath": "System.Text.Encoding.CodePages.dll",
        "name": "System.Text.Encoding.CodePages.tghnn6bso5.dll",
        "integrity": "sha256-LbdeXRCzqld3Dg+/p3TRpyZlHwrlHf4uWm/7zcolLaY="
      },
      {
        "virtualPath": "System.Text.Encoding.Extensions.dll",
        "name": "System.Text.Encoding.Extensions.h9axouo5b4.dll",
        "integrity": "sha256-yz12X4aj+4mvZ3tmlDf3/MHjVGRy12ZsiVKixiFwTj8="
      },
      {
        "virtualPath": "System.Text.Encoding.dll",
        "name": "System.Text.Encoding.cp5soubaup.dll",
        "integrity": "sha256-IHR/mvCUiy64pBIa6DP/4BquLVp99wGaVRuHm9ciUT4="
      },
      {
        "virtualPath": "System.Text.Encodings.Web.dll",
        "name": "System.Text.Encodings.Web.61xp4svy6t.dll",
        "integrity": "sha256-hqiriDm6OGXnNDQrhHkKaVJiBUOv0+ggWR/IujVyADc="
      },
      {
        "virtualPath": "System.Text.Json.dll",
        "name": "System.Text.Json.xlarlz0yzz.dll",
        "integrity": "sha256-dY9VKjnjLTxSA+QHNIXpntalYpXWVsqa9oXQkS5yMnA="
      },
      {
        "virtualPath": "System.Text.RegularExpressions.dll",
        "name": "System.Text.RegularExpressions.pk4cdk0ifl.dll",
        "integrity": "sha256-KR++Aq+K1TIHvPWxzFilbVIKKU8NM4xay9/Sxg+q6qo="
      },
      {
        "virtualPath": "System.Threading.AccessControl.dll",
        "name": "System.Threading.AccessControl.21t6vj4kyn.dll",
        "integrity": "sha256-ijw/5bCx+hXx+oZSZVE0kWkX7ZM9R53qtFGQFzYr5bM="
      },
      {
        "virtualPath": "System.Threading.Overlapped.dll",
        "name": "System.Threading.Overlapped.lf7o28ql3m.dll",
        "integrity": "sha256-oX13A+12DqAa6kCESQQTWprBG5cnXAjqGiETNsF8E/s="
      },
      {
        "virtualPath": "System.Threading.Tasks.Dataflow.dll",
        "name": "System.Threading.Tasks.Dataflow.braeq011bq.dll",
        "integrity": "sha256-99cUh64FW9s/qOOcMg8wzf+WCcivM//MYVvcIHmyqfM="
      },
      {
        "virtualPath": "System.Threading.Tasks.Extensions.dll",
        "name": "System.Threading.Tasks.Extensions.f5xo7vonmg.dll",
        "integrity": "sha256-00DGwtpeDQA30eZRWTrolLRd+GPr/RA0y/8kfGTlxp4="
      },
      {
        "virtualPath": "System.Threading.Tasks.Parallel.dll",
        "name": "System.Threading.Tasks.Parallel.2i4g05yxz1.dll",
        "integrity": "sha256-NvHxyQvcsmLMmYotnyS9r6B9OxqLyvQZ8+IN2J5h5Ew="
      },
      {
        "virtualPath": "System.Threading.Tasks.dll",
        "name": "System.Threading.Tasks.jmogrqsduo.dll",
        "integrity": "sha256-VXx+VslMi6aPvcCVLFqZrQ4xvImMH+H4H4si92Bu0vI="
      },
      {
        "virtualPath": "System.Threading.Thread.dll",
        "name": "System.Threading.Thread.o9g7s1yi8k.dll",
        "integrity": "sha256-HC5W9KqAl8o9wjElId0YC3OjVBhkAx/q9YY94plHwMI="
      },
      {
        "virtualPath": "System.Threading.Timer.dll",
        "name": "System.Threading.Timer.hbs1zni8bm.dll",
        "integrity": "sha256-Y9vEctVkhQKWwolxb8xKPBT0glh3KBahOB1Q6luBBdM="
      },
      {
        "virtualPath": "System.Transactions.Local.dll",
        "name": "System.Transactions.Local.pwrrzuiylq.dll",
        "integrity": "sha256-9177QQ7DmkLbeZbd2ey27sGMZRbpieKJRcG2tGBwvn8="
      },
      {
        "virtualPath": "System.Transactions.dll",
        "name": "System.Transactions.yv83hvz8lh.dll",
        "integrity": "sha256-vgwKR0ymiLNnrdzMp0IdrVr8zcMOZj7tstPUIVJQRlE="
      },
      {
        "virtualPath": "System.ValueTuple.dll",
        "name": "System.ValueTuple.a499gq9b3f.dll",
        "integrity": "sha256-lmEX5iHvXWyw972wc/IE0LIr00dB2inq0Qsntj3WdZY="
      },
      {
        "virtualPath": "System.Web.HttpUtility.dll",
        "name": "System.Web.HttpUtility.wq229qlq4h.dll",
        "integrity": "sha256-aJtzRXb7jtRvNXZqf10S+qIBV0zfJcPVzeVRY6E87DA="
      },
      {
        "virtualPath": "System.Web.dll",
        "name": "System.Web.vsqbh0bqeo.dll",
        "integrity": "sha256-kcId2K+gBN3vwGQaRL6mNMSRle2Kkwc3G3WSY+x9B8Q="
      },
      {
        "virtualPath": "System.Windows.dll",
        "name": "System.Windows.cfjw4g29on.dll",
        "integrity": "sha256-WE7aKffeGcZ30aYp5e/h5j0QB7m07aSnQM2OLWCxiMo="
      },
      {
        "virtualPath": "System.Xml.Linq.dll",
        "name": "System.Xml.Linq.mqd6c5psc9.dll",
        "integrity": "sha256-Dts0Ob1R2xwtt9FMiuKtOSgetCmTRWedHbKp9Wyypow="
      },
      {
        "virtualPath": "System.Xml.ReaderWriter.dll",
        "name": "System.Xml.ReaderWriter.p63w5lye8c.dll",
        "integrity": "sha256-3+7JY5dXr4axpIwVVUdDgOT3yIJMkA9K7OWG2uclcek="
      },
      {
        "virtualPath": "System.Xml.Serialization.dll",
        "name": "System.Xml.Serialization.jbryroum1e.dll",
        "integrity": "sha256-MYbNs+uLepTiUlCITl3qNn4clkqBGLQPvV/+UoOcmx0="
      },
      {
        "virtualPath": "System.Xml.XDocument.dll",
        "name": "System.Xml.XDocument.z1fnjmpfyx.dll",
        "integrity": "sha256-Cfmpwh6JwBv2CMaDCuJdjIjqMatel4lbqiz1YBL/P2k="
      },
      {
        "virtualPath": "System.Xml.XPath.XDocument.dll",
        "name": "System.Xml.XPath.XDocument.3qk04wvjcc.dll",
        "integrity": "sha256-6xz5d4Sw1d511Fc0OGumMpA+yDbNMT/VHPN9xYCLqok="
      },
      {
        "virtualPath": "System.Xml.XPath.dll",
        "name": "System.Xml.XPath.yctite1k26.dll",
        "integrity": "sha256-3lWwyKRp7oOtkFrvPjGaL0aQQEt81ZhsIVDci7HjjB8="
      },
      {
        "virtualPath": "System.Xml.XmlDocument.dll",
        "name": "System.Xml.XmlDocument.ygkf7ggg5o.dll",
        "integrity": "sha256-YrxyZJuYP9s67Aup4QvvkbExLRGI9jU8Vi9XteaJEtk="
      },
      {
        "virtualPath": "System.Xml.XmlSerializer.dll",
        "name": "System.Xml.XmlSerializer.zqpdwl69wj.dll",
        "integrity": "sha256-ZQjc8KE35QXndT7tjh9tqNfXCo0yuZoIRg9tiLQWYqQ="
      },
      {
        "virtualPath": "System.Xml.dll",
        "name": "System.Xml.mciirws1z9.dll",
        "integrity": "sha256-mle/rnQO3+/sptiWsiiXz4IVc5rV7PmehBGbhxYfw+4="
      },
      {
        "virtualPath": "WindowsBase.dll",
        "name": "WindowsBase.xq930fbs5x.dll",
        "integrity": "sha256-GaDPn9WXoFNm71Q5jzo4fo7DUrlc0vXI3e+ynJL/3wo="
      },
      {
        "virtualPath": "mscorlib.dll",
        "name": "mscorlib.heabvab2d7.dll",
        "integrity": "sha256-l99XGHQDb0mTJ/bXDZL+PtRT+a6mTcE/xJ5SXA7bcwk="
      },
      {
        "virtualPath": "netstandard.dll",
        "name": "netstandard.nn7wj3fekc.dll",
        "integrity": "sha256-wz3LsGQ3tMA3+jRhkKdh+YHyMRlGl3faQwHsW6qNrYQ="
      }
    ]
  },
  "debugLevel": 0,
  "globalizationMode": "sharded",
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": false,
        "System.Diagnostics.Tracing.EventSource.IsSupported": false,
        "System.Globalization.Invariant": false,
        "System.TimeZoneInfo.Invariant": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": false,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.UseSystemResourceKeys": true,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": true,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false
      }
    }
  }
}/*json-end*/);export{ht as default,gt as dotnet,pt as exit};
